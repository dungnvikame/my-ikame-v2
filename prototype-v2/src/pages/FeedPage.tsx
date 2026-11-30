import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  AlertCircle,
  Award,
  BarChart2,
  Bookmark,
  Cake,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  Heart,
  Image as ImageIcon,
  Images,
  MapPin,
  MessageCircle,
  Pause,
  Pin,
  PinOff,
  Play,
  Plus,
  Send,
  Share2,
  ShieldAlert,
  Sparkles,
  Trash2,
  Upload,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { moderateVietnameseContent, ModerationResult } from '../lib/moderation';
import { FEED_COMPOSER_PHOTO_PRESETS } from '../lib/feedMedia';
import { FeedAlbumPhoto, FeedPost } from '../types';
import { Avatar, Modal } from '../components/UI';

type FeedTab = 'all' | 'team' | 'official' | 'saved';
type FormatFilter = 'all' | 'photo' | 'video' | 'poll' | 'event' | 'kudos';
type ComposeMode = 'share' | 'photo' | 'poll' | 'kudos';

function parseDateTile(dateLabel: string): { day: string; month: string } {
  const m = dateLabel.match(/(\d{1,2})\/(\d{1,2})/);
  if (!m) return { day: '18', month: 'TH12' };
  return { day: m[1].padStart(2, '0'), month: `TH${m[2]}` };
}

function parseDurationToSeconds(dur: string): number {
  const parts = dur.split(':').map((n) => parseInt(n, 10));
  if (parts.length === 2 && !Number.isNaN(parts[0]) && !Number.isNaN(parts[1])) {
    return parts[0] * 60 + parts[1];
  }
  return 138;
}

function formatSeconds(sec: number): string {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export const FeedPage: React.FC = () => {
  const {
    posts,
    events,
    people,
    currentPerson,
    lens,
    acknowledgePost,
    toggleReaction,
    toggleSavePost,
    addComment,
    votePoll,
    createPost,
    togglePinPost,
    toggleEventRsvp,
    wishBirthday,
    pushToast,
  } = useApp();

  const [searchParams, setSearchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState<FeedTab>('all');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');

  // Rich Composer Modal state
  const [composerOpen, setComposerOpen] = useState(false);
  const [composeMode, setComposeMode] = useState<ComposeMode>('share');
  const [draftTitle, setDraftTitle] = useState('');
  const [draftContent, setDraftContent] = useState('');
  const [draftAudience, setDraftAudience] = useState<string>('all');
  const [draftPhotos, setDraftPhotos] = useState<FeedAlbumPhoto[]>([]);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);
  const [pollDeadline, setPollDeadline] = useState('17:00 ngày 03/12');
  const [kudosRecipientId, setKudosRecipientId] = useState<string>('');
  const [kudosTag, setKudosTag] = useState<string>('Chủ động & Tinh gọn');
  const [moderationBlock, setModerationBlock] = useState<ModerationResult | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Comments state (collapsed by default for clean Google airy feed!)
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});

  // Lightbox state for Photo & Album viewing
  const [lightbox, setLightbox] = useState<{ photos: FeedAlbumPhoto[]; index: number } | null>(null);

  // Video Preview Modal state
  const [activeVideoPost, setActiveVideoPost] = useState<FeedPost | null>(null);
  const [videoPlaying, setVideoPlaying] = useState(true);
  const [videoMuted, setVideoMuted] = useState(false);
  const [videoElapsed, setVideoElapsed] = useState(0);

  // COM CMS modal state (FD-13)
  const [showComModal, setShowComModal] = useState(false);
  const [comTitle, setComTitle] = useState('');
  const [comBody, setComBody] = useState('');
  const [comAudience, setComAudience] = useState('all');
  const [comMandatory, setComMandatory] = useState(true);
  const [comDeadline, setComDeadline] = useState('05/12/2026');
  const [comPinned, setComPinned] = useState(true);

  // Deep-link ?compose=kudos&to=...
  useEffect(() => {
    const mode = searchParams.get('compose');
    const to = searchParams.get('to');
    if (mode === 'kudos') {
      setComposeMode('kudos');
      setComposerOpen(true);
      if (to && to !== currentPerson.id) {
        setKudosRecipientId(to);
      }
    }
  }, [searchParams, currentPerson.id]);

  // Lightbox keyboard navigation
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightbox(null);
      if (e.key === 'ArrowRight') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightbox((prev) =>
          prev ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length } : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  // Simulated Video Playback Timer
  useEffect(() => {
    if (!activeVideoPost?.video || !videoPlaying) return;
    const total = parseDurationToSeconds(activeVideoPost.video.duration);
    const id = window.setInterval(() => {
      setVideoElapsed((prev) => (prev + 1 >= total ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(id);
  }, [activeVideoPost, videoPlaying]);

  const openVideoModal = (post: FeedPost) => {
    setActiveVideoPost(post);
    setVideoElapsed(0);
    setVideoPlaying(true);
    setVideoMuted(false);
  };

  // Audience-filtered posts
  const visiblePosts = useMemo(
    () =>
      posts.filter(
        (p) => p.audience === 'all' || p.audience === currentPerson.team || lens === 'com_admin'
      ),
    [posts, currentPerson.team, lens]
  );

  // Pinned carousel items
  const pinnedPosts = useMemo(() => visiblePosts.filter((p) => p.pinned), [visiblePosts]);

  // Mention notification banner
  const mentionedPost = useMemo(
    () =>
      visiblePosts.find((p) => p.comments.some((c) => c.mentions?.includes(currentPerson.id))),
    [visiblePosts, currentPerson.id]
  );

  // Filtered feed list (scope + rich format)
  const filteredPosts = useMemo(() => {
    let list = visiblePosts;
    if (activeTab === 'team') {
      list = list.filter(
        (p) => p.audience === currentPerson.team || p.authorTeam === currentPerson.team
      );
    } else if (activeTab === 'official') {
      list = list.filter((p) => p.kind === 'official');
    } else if (activeTab === 'saved') {
      list = list.filter((p) => p.savedBy.includes(currentPerson.id));
    }

    if (formatFilter === 'photo') {
      list = list.filter((p) => p.mediaType === 'photo' || p.mediaType === 'album' || Boolean(p.imageUrl) || Boolean(p.album?.length));
    } else if (formatFilter === 'video') {
      list = list.filter((p) => p.mediaType === 'video' || Boolean(p.video));
    } else if (formatFilter === 'poll') {
      list = list.filter((p) => p.mediaType === 'poll' || Boolean(p.poll));
    } else if (formatFilter === 'event') {
      list = list.filter((p) => p.mediaType === 'event' || Boolean(p.eventId));
    } else if (formatFilter === 'kudos') {
      list = list.filter((p) => p.kind === 'kudos');
    }

    return [...list].sort((a, b) => {
      const aUnacked =
        lens !== 'com_admin' && a.mandatoryAck && !a.ackedBy[currentPerson.id] ? 1 : 0;
      const bUnacked =
        lens !== 'com_admin' && b.mandatoryAck && !b.ackedBy[currentPerson.id] ? 1 : 0;
      if (aUnacked !== bUnacked) return bUnacked - aUnacked;
      return b.createdAt.localeCompare(a.createdAt);
    });
  }, [visiblePosts, activeTab, formatFilter, currentPerson, lens]);

  const eligibleRecipients = people.filter((p) => p.id !== currentPerson.id);

  const openComposerWithMode = (mode: ComposeMode) => {
    setComposeMode(mode);
    setModerationBlock(null);
    setComposerOpen(true);
  };

  const resetComposer = () => {
    setDraftTitle('');
    setDraftContent('');
    setDraftPhotos([]);
    setPollQuestion('');
    setPollOptions(['', '']);
    setKudosRecipientId('');
    setModerationBlock(null);
    setComposerOpen(false);
    if (searchParams.get('compose')) {
      setSearchParams({});
    }
  };

  const handleTogglePresetPhoto = (url: string, label: string) => {
    setDraftPhotos((prev) => {
      const exists = prev.some((p) => p.url === url);
      if (exists) return prev.filter((p) => p.url !== url);
      return [...prev, { url, caption: label }].slice(0, 6);
    });
  };

  const handleUploadFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    const added: FeedAlbumPhoto[] = Array.from(files)
      .slice(0, 6)
      .map((f) => ({
        url: URL.createObjectURL(f),
        caption: f.name.replace(/\.[^.]+$/, ''),
      }));
    setDraftPhotos((prev) => [...prev, ...added].slice(0, 6));
    e.target.value = '';
  };

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    const textToCheck = `${draftTitle} ${draftContent} ${pollQuestion}`.trim();
    if (!draftContent.trim() && composeMode !== 'poll') return;

    if (composeMode === 'kudos' && !kudosRecipientId) {
      pushToast({ title: 'Vui lòng chọn đồng nghiệp nhận Kudos', tone: 'warning' });
      return;
    }

    const cleanedPollOpts = pollOptions.map((o) => o.trim()).filter(Boolean);
    if (composeMode === 'poll' && (!pollQuestion.trim() || cleanedPollOpts.length < 2)) {
      pushToast({ title: 'Nhập câu hỏi và ít nhất 2 lựa chọn bình chọn', tone: 'warning' });
      return;
    }

    const mod = moderateVietnameseContent(textToCheck);
    if (!mod.allowed) {
      setModerationBlock(mod);
      return;
    }

    setModerationBlock(null);

    if (composeMode === 'poll') {
      createPost({
        kind: 'community',
        mediaType: 'poll',
        title: draftTitle.trim() || pollQuestion.trim(),
        content: draftContent.trim() || 'Mời cả nhà cùng bình chọn nhanh bên dưới nhé!',
        audience: draftAudience,
        poll: {
          question: pollQuestion.trim(),
          closesAt: pollDeadline.trim() || '17:00 ngày 03/12',
          options: cleanedPollOpts.map((label, idx) => ({
            id: `opt-${Date.now()}-${idx}`,
            label,
            baseVotes: 0,
            votedBy: [],
          })),
        },
      });
    } else if (composeMode === 'photo' && draftPhotos.length > 0) {
      const isAlbum = draftPhotos.length > 1;
      createPost({
        kind: 'community',
        mediaType: isAlbum ? 'album' : 'photo',
        title: draftTitle.trim() || undefined,
        content: draftContent.trim(),
        audience: draftAudience,
        imageUrl: isAlbum ? undefined : draftPhotos[0].url,
        imageCaption: isAlbum ? undefined : draftPhotos[0].caption,
        album: isAlbum ? draftPhotos : undefined,
      });
    } else {
      createPost({
        kind: composeMode === 'kudos' ? 'kudos' : 'community',
        title: draftTitle.trim() || undefined,
        content: draftContent.trim(),
        audience: composeMode === 'kudos' ? 'all' : draftAudience,
        kudosRecipientId: composeMode === 'kudos' ? kudosRecipientId : undefined,
        kudosTag: composeMode === 'kudos' ? kudosTag : undefined,
      });
    }

    resetComposer();
  };

  const handlePublishCom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!comTitle.trim() || !comBody.trim()) return;
    createPost({
      kind: 'official',
      title: comTitle.trim(),
      content: comBody.trim(),
      audience: comAudience,
      mandatoryAck: comMandatory,
      ackDeadline: comDeadline,
      pinned: comPinned,
    });
    setComTitle('');
    setComBody('');
    setShowComModal(false);
  };

  const upcomingEvents = events
    .filter((e) => e.status === 'upcoming' || e.status === 'ongoing')
    .slice(0, 3);

  return (
    <div className="gfeed-page">
      {/* Clean Google Editorial Header */}
      <header className="gfeed-header">
        <div>
          <h1 className="gfeed-title">iKame Feed</h1>
          <p className="gfeed-subtitle">
            Bản tin chính thống, khoảnh khắc văn hoá, bình chọn và sự kiện của đại gia đình iKame.
          </p>
        </div>
        {lens === 'com_admin' && (
          <button type="button" className="btn btn-primary" onClick={() => setShowComModal(true)}>
            <Plus size={15} /> Soạn thông báo
          </button>
        )}
      </header>

      {/* Subtle Mention Notice */}
      {mentionedPost && (
        <div className="gfeed-notice">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <MessageCircle size={16} style={{ color: 'var(--primary-text)', flexShrink: 0 }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              Có bình luận mới nhắc tên bạn trong <strong>"{mentionedPost.title}"</strong>
            </span>
          </div>
          <Link to={`/feed/article/${mentionedPost.id}`} className="btn btn-ghost btn-sm">
            Xem bình luận
          </Link>
        </div>
      )}

      {/* Pinned Official Strip — Clean White Cards with Subtle Accent */}
      {pinnedPosts.length > 0 && (
        <section className="gfeed-pinned-section" aria-label="Thông báo được ghim">
          <div className="gfeed-section-label">
            <Pin size={13} style={{ color: 'var(--brand-primary-fg)' }} />
            <span>Đang ghim · {pinnedPosts.length} thông báo chính thức</span>
          </div>
          <div className="gfeed-pinned-grid">
            {pinnedPosts.map((p) => {
              const isAcked = Boolean(p.ackedBy[currentPerson.id]);
              const isUnacked = lens !== 'com_admin' && p.mandatoryAck && !isAcked;
              return (
                <div
                  key={p.id}
                  className={`gfeed-pinned-card ${isUnacked && p.ackOverdue ? 'urgent' : ''}`}
                >
                  <div className="gfeed-pinned-meta">
                    <span
                      style={{
                        fontWeight: 600,
                        color: isUnacked
                          ? p.ackOverdue
                            ? 'var(--error-fg)'
                            : 'var(--warning-fg)'
                          : 'var(--text-secondary)',
                      }}
                    >
                      {lens === 'com_admin'
                        ? `COM · ${Math.round((p.readCount / p.totalAudienceCount) * 100)}% đã đọc`
                        : !p.mandatoryAck
                          ? 'Thông báo chính thức'
                          : isAcked
                            ? 'Đã xác nhận đã đọc'
                            : p.ackOverdue
                              ? `Cần xác nhận · Quá hạn (${p.ackDeadline})`
                              : `Cần xác nhận · Hạn ${p.ackDeadline}`}
                    </span>
                    {lens === 'com_admin' && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ height: 26, padding: '0 8px' }}
                        onClick={() => togglePinPost(p.id)}
                      >
                        <PinOff size={13} /> Bỏ ghim
                      </button>
                    )}
                  </div>
                  <Link to={`/feed/article/${p.id}`} className="gfeed-pinned-title">
                    {p.title}
                  </Link>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 2 }}>
                    <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      {p.authorName} · {p.timeLabel}
                    </span>
                    <Link
                      to={`/feed/article/${p.id}`}
                      style={{
                        fontSize: 12.5,
                        fontWeight: 600,
                        color: isUnacked ? 'var(--brand-primary-fg)' : 'var(--primary-text)',
                      }}
                    >
                      {isUnacked ? 'Đọc & xác nhận →' : 'Xem chi tiết →'}
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Main 2-Column Editorial Layout */}
      <div className="gfeed-grid">
        <div className="gfeed-main">
          {/* Clean Google Composer Card */}
          <div className="gfeed-composer">
            <div className="gfeed-composer-top">
              <Avatar person={currentPerson} size={40} />
              <button
                type="button"
                className="gfeed-composer-trigger"
                onClick={() => openComposerWithMode('share')}
              >
                Chia sẻ khoảnh khắc, đặt bình chọn hoặc gửi lời cảm ơn...
              </button>
            </div>
            <div className="gfeed-composer-actions">
              <button
                type="button"
                className="gfeed-composer-btn"
                onClick={() => openComposerWithMode('photo')}
              >
                <ImageIcon size={16} style={{ color: '#0f9d58' }} />
                <span>Ảnh / Album</span>
              </button>
              <button
                type="button"
                className="gfeed-composer-btn"
                onClick={() => openComposerWithMode('poll')}
              >
                <BarChart2 size={16} style={{ color: 'var(--primary-text)' }} />
                <span>Tạo bình chọn</span>
              </button>
              <button
                type="button"
                className="gfeed-composer-btn"
                onClick={() => openComposerWithMode('kudos')}
              >
                <Award size={16} style={{ color: 'var(--brand-primary-fg)' }} />
                <span>Gửi Kudos</span>
              </button>
            </div>
          </div>

          {/* Scope Tabs + Format Filter Chips */}
          <div className="gfeed-nav-wrap">
            <div className="tabs-bar" role="tablist">
              {(
                [
                  { id: 'all', label: 'Toàn công ty', count: visiblePosts.length },
                  {
                    id: 'team',
                    label: `Team ${currentPerson.team}`,
                    count: visiblePosts.filter(
                      (p) => p.audience === currentPerson.team || p.authorTeam === currentPerson.team
                    ).length,
                  },
                  {
                    id: 'official',
                    label: 'Thông báo',
                    count: visiblePosts.filter((p) => p.kind === 'official').length,
                  },
                  {
                    id: 'saved',
                    label: 'Đã lưu',
                    count: visiblePosts.filter((p) => p.savedBy.includes(currentPerson.id)).length,
                  },
                ] as { id: FeedTab; label: string; count: number }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`tab-btn ${activeTab === t.id ? 'active' : ''}`}
                  onClick={() => setActiveTab(t.id)}
                >
                  {t.label} <span className="tab-count">{t.count}</span>
                </button>
              ))}
            </div>

            <div className="gfeed-format-bar" role="group" aria-label="Lọc theo định dạng bài viết">
              {(
                [
                  { id: 'all', label: 'Tất cả định dạng', icon: null },
                  { id: 'photo', label: 'Ảnh & Album', icon: <Images size={13} /> },
                  { id: 'video', label: 'Video', icon: <Video size={13} /> },
                  { id: 'poll', label: 'Bình chọn', icon: <BarChart2 size={13} /> },
                  { id: 'event', label: 'Sự kiện', icon: <Calendar size={13} /> },
                  { id: 'kudos', label: 'Kudos', icon: <Award size={13} /> },
                ] as { id: FormatFilter; label: string; icon: React.ReactNode }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`gfeed-format-chip ${formatFilter === f.id ? 'active' : ''}`}
                  onClick={() => setFormatFilter(f.id)}
                >
                  {f.icon}
                  <span>{f.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Spacious Posts Stream */}
          {filteredPosts.length === 0 ? (
            <div className="gfeed-card" style={{ alignItems: 'center', textAlign: 'center', padding: '44px 28px' }}>
              <div style={{ fontWeight: 600, fontSize: 15.5, color: 'var(--text-strong)' }}>
                Chưa có bài viết phù hợp bộ lọc
              </div>
              <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', maxWidth: 380 }}>
                Thử chuyển lại "Tất cả định dạng" hoặc tạo ngay một bài chia sẻ, album ảnh hay bình chọn mới.
              </div>
              {formatFilter !== 'all' && (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ marginTop: 6 }}
                  onClick={() => setFormatFilter('all')}
                >
                  Hiện tất cả định dạng
                </button>
              )}
            </div>
          ) : (
            <div className="gfeed-stream">
              {filteredPosts.map((post) => {
                const isAcked = Boolean(post.ackedBy[currentPerson.id]);
                const isSaved = post.savedBy.includes(currentPerson.id);
                const hearted = post.reactions.heart.includes(currentPerson.id);
                const clapped = post.reactions.clap.includes(currentPerson.id);
                const commentsVisible = Boolean(openComments[post.id]);
                const linkedEvent = post.eventId
                  ? events.find((ev) => ev.id === post.eventId)
                  : undefined;
                const kudosRecipient = post.kudosRecipientId
                  ? people.find((p) => p.id === post.kudosRecipientId)
                  : undefined;

                // Subtle quiet role label (no badge soup!)
                const quietKindLabel =
                  post.kind === 'official'
                    ? 'Thông báo COM'
                    : post.kind === 'kudos'
                      ? 'Ghi nhận Kudos'
                      : post.kind === 'lifecycle'
                        ? post.lifecycleSource || 'Nhịp sống HRIS'
                        : post.audience !== 'all'
                          ? `Team ${post.audience}`
                          : null;

                // Poll totals
                const pollTotalVotes = post.poll
                  ? post.poll.options.reduce((sum, o) => sum + o.baseVotes + o.votedBy.length, 0)
                  : 0;
                const userVotedOptionId = post.poll?.options.find((o) =>
                  o.votedBy.includes(currentPerson.id)
                )?.id;

                return (
                  <article key={post.id} className="gfeed-card">
                    {/* Clean Post Header */}
                    <div className="gfeed-card-head">
                      <div className="gfeed-author">
                        <Avatar
                          person={people.find((p) => p.id === post.authorId)}
                          initials={
                            post.kind === 'lifecycle'
                              ? 'HR'
                              : post.authorName.slice(0, 2).toUpperCase()
                          }
                          size={40}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div className="gfeed-author-name">
                            <span>{post.authorName}</span>
                            {quietKindLabel && (
                              <span
                                className={`gfeed-author-tag ${post.kind === 'official' ? 'official' : ''}`}
                              >
                                · {quietKindLabel}
                              </span>
                            )}
                          </div>
                          <div className="gfeed-author-meta">
                            {post.authorTitle} · {post.timeLabel}
                          </div>
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                        {lens === 'com_admin' && post.kind === 'official' && (
                          <button
                            type="button"
                            className="btn-icon"
                            title={post.pinned ? 'Bỏ ghim' : 'Ghim bài viết'}
                            onClick={() => togglePinPost(post.id)}
                          >
                            {post.pinned ? <PinOff size={16} /> : <Pin size={16} />}
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn-icon"
                          onClick={() => toggleSavePost(post.id)}
                          title={isSaved ? 'Bỏ lưu' : 'Lưu bài viết'}
                          aria-label={isSaved ? 'Bỏ lưu' : 'Lưu bài viết'}
                        >
                          <Bookmark
                            size={16}
                            fill={isSaved ? 'currentColor' : 'none'}
                            style={{ color: isSaved ? 'var(--brand-primary-fg)' : undefined }}
                          />
                        </button>
                      </div>
                    </div>

                    {/* Restrained Kudos Callout */}
                    {post.kind === 'kudos' && post.kudosRecipientName && (
                      <div className="gfeed-kudos-box">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                          <Avatar
                            person={kudosRecipient}
                            initials={post.kudosRecipientName.slice(0, 2).toUpperCase()}
                            size={34}
                          />
                          <div>
                            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                              Gửi lời khen tới {post.kudosRecipientName}
                            </div>
                            <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 1 }}>
                              {kudosRecipient?.title || 'Thành viên iKame'}
                            </div>
                          </div>
                        </div>
                        {post.kudosTag && (
                          <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--brand-primary-fg)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                            <Award size={14} /> {post.kudosTag}
                          </span>
                        )}
                      </div>
                    )}

                    {/* Title & Body Copy */}
                    <div className="gfeed-card-body">
                      {post.title && (
                        <h3 className="gfeed-post-title">
                          {post.kind === 'official' ? (
                            <Link to={`/feed/article/${post.id}`}>{post.title}</Link>
                          ) : (
                            post.title
                          )}
                        </h3>
                      )}
                      <p className="gfeed-post-text">
                        {post.kind === 'official' && post.summary && !post.video && !linkedEvent
                          ? post.summary
                          : post.content}
                      </p>
                    </div>

                    {/* FORMAT 1: Single Photo */}
                    {post.imageUrl && !linkedEvent && !post.album?.length && (
                      <div className="gfeed-photo-wrap">
                        <button
                          type="button"
                          className="gfeed-photo-btn"
                          onClick={() =>
                            setLightbox({
                              photos: [{ url: post.imageUrl!, caption: post.imageCaption || post.title }],
                              index: 0,
                            })
                          }
                          aria-label="Phóng to ảnh"
                        >
                          <img src={post.imageUrl} alt={post.imageCaption || post.title || ''} loading="lazy" />
                        </button>
                        {post.imageCaption && (
                          <div className="gfeed-media-caption">{post.imageCaption}</div>
                        )}
                      </div>
                    )}

                    {/* FORMAT 2: Photo Album Collage */}
                    {post.album && post.album.length > 0 && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                        <div className={`gfeed-album-grid ${post.album.length === 3 ? 'count-3' : ''}`}>
                          {post.album.slice(0, 4).map((photo, idx) => {
                            const remaining = post.album!.length - 4;
                            const showMore = idx === 3 && remaining > 0;
                            return (
                              <button
                                key={`${post.id}-img-${idx}`}
                                type="button"
                                className="gfeed-album-tile"
                                onClick={() => setLightbox({ photos: post.album!, index: idx })}
                                aria-label={photo.caption || `Xem ảnh ${idx + 1}`}
                              >
                                <img src={photo.url} alt={photo.caption || ''} loading="lazy" />
                                {showMore && (
                                  <span className="gfeed-album-more">+{remaining}</span>
                                )}
                              </button>
                            );
                          })}
                        </div>
                        <div className="gfeed-album-footer">
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <Images size={13} /> Album {post.album.length} ảnh
                          </span>
                          <span>Bấm vào ảnh để xem toàn màn hình</span>
                        </div>
                      </div>
                    )}

                    {/* FORMAT 3: Video Recap Card */}
                    {post.video && (
                      <div className="gfeed-video-card">
                        <button
                          type="button"
                          className="gfeed-video-stage"
                          onClick={() => openVideoModal(post)}
                          aria-label={`Phát video ${post.video.title}`}
                        >
                          <img src={post.video.posterUrl} alt={post.video.title} loading="lazy" />
                          <div className="gfeed-video-scrim" />
                          <span className="gfeed-video-play">
                            <Play size={24} fill="currentColor" style={{ marginLeft: 3 }} />
                          </span>
                          <span className="gfeed-video-duration">{post.video.duration}</span>
                        </button>
                        <div className="gfeed-video-info">
                          <div style={{ minWidth: 0 }}>
                            <div className="gfeed-video-title">{post.video.title}</div>
                            <div className="gfeed-video-meta">
                              Video recap · {post.video.views} lượt xem
                              {post.video.chapters?.length
                                ? ` · ${post.video.chapters.length} phân đoạn`
                                : ''}
                            </div>
                          </div>
                          <button
                            type="button"
                            className="btn btn-secondary btn-sm"
                            onClick={() => openVideoModal(post)}
                          >
                            <Play size={13} /> Xem nhanh
                          </button>
                        </div>
                      </div>
                    )}

                    {/* FORMAT 4: Interactive Poll */}
                    {post.poll && (
                      <div className="gfeed-poll">
                        {post.poll.question && (
                          <div className="gfeed-poll-q">
                            <BarChart2 size={15} style={{ color: 'var(--primary-text)', flexShrink: 0 }} />
                            <span>{post.poll.question}</span>
                          </div>
                        )}
                        <div className="gfeed-poll-options">
                          {post.poll.options.map((opt) => {
                            const count = opt.baseVotes + opt.votedBy.length;
                            const pct =
                              pollTotalVotes > 0 ? Math.round((count / pollTotalVotes) * 100) : 0;
                            const selected = opt.id === userVotedOptionId;
                            return (
                              <button
                                key={opt.id}
                                type="button"
                                className={`gfeed-poll-opt ${selected ? 'selected' : ''}`}
                                onClick={() => votePoll(post.id, opt.id)}
                                aria-pressed={selected}
                              >
                                <span
                                  className="gfeed-poll-bar"
                                  style={{ width: `${pollTotalVotes > 0 ? pct : 0}%` }}
                                />
                                <span className="gfeed-poll-label">
                                  {selected && <Check size={15} strokeWidth={2.5} />}
                                  <span>{opt.label}</span>
                                </span>
                                <span className="gfeed-poll-stat">
                                  {pct}% · {count}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                        <div className="gfeed-poll-foot">
                          <span className="tabular">{pollTotalVotes} lượt bình chọn</span>
                          <span>
                            {userVotedOptionId ? 'Đã ghi nhận lựa chọn · Bấm lại để đổi' : `Đóng lúc ${post.poll.closesAt}`}
                          </span>
                        </div>
                      </div>
                    )}

                    {/* FORMAT 5: Embedded Event Card with Live 1-Click RSVP */}
                    {linkedEvent && (() => {
                      const tile = parseDateTile(linkedEvent.dateLabel);
                      const isRegistered = linkedEvent.registeredIds.includes(currentPerson.id);
                      const isWaitlisted = linkedEvent.waitlistIds.includes(currentPerson.id);
                      const totalAttendees = 157 + linkedEvent.registeredIds.length;
                      return (
                        <div className="gfeed-event-card">
                          {post.imageUrl && (
                            <div className="gfeed-event-cover">
                              <img src={post.imageUrl} alt={linkedEvent.title} loading="lazy" />
                            </div>
                          )}
                          <div className="gfeed-event-body">
                            <div className="gfeed-event-main">
                              <div className="date-tile">
                                <span className="date-tile-month">{tile.month}</span>
                                <span className="date-tile-day">{tile.day}</span>
                              </div>
                              <div style={{ minWidth: 0 }}>
                                <Link to={`/events/${linkedEvent.id}`} className="gfeed-event-title">
                                  {linkedEvent.title}
                                </Link>
                                <div className="gfeed-event-meta">
                                  <span>
                                    <Clock size={13} /> {linkedEvent.dateLabel} · {linkedEvent.timeLabel}
                                  </span>
                                  <span>
                                    <MapPin size={13} /> {linkedEvent.location}
                                  </span>
                                  <span>
                                    <Users size={13} /> {totalAttendees}/{linkedEvent.capacity} tham dự
                                  </span>
                                </div>
                              </div>
                            </div>
                            <div className="gfeed-event-cta">
                              <Link to={`/events/${linkedEvent.id}`} className="btn btn-ghost btn-sm">
                                Chi tiết
                              </Link>
                              <button
                                type="button"
                                className={`btn btn-sm ${isRegistered ? 'btn-secondary' : 'btn-primary'}`}
                                onClick={() => toggleEventRsvp(linkedEvent.id)}
                              >
                                {isRegistered ? (
                                  <>
                                    <CheckCircle2 size={14} style={{ color: 'var(--success-fg)' }} /> Đã đăng ký
                                  </>
                                ) : isWaitlisted ? (
                                  'Trong danh sách chờ'
                                ) : (
                                  'Đăng ký tham gia'
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })()}

                    {/* Mandatory Ack Strip */}
                    {post.mandatoryAck && (
                      <div
                        className={`gfeed-ack-strip ${
                          isAcked ? 'acked' : post.ackOverdue && lens !== 'com_admin' ? 'overdue' : ''
                        }`}
                      >
                        <div style={{ fontSize: 13 }}>
                          {lens === 'com_admin' ? (
                            <span style={{ color: 'var(--text-strong)', fontWeight: 600 }}>
                              Phân phối COM: {post.readCount}/{post.totalAudienceCount} đã đọc · Nhắc {post.reminderCount}/3 lần
                            </span>
                          ) : isAcked ? (
                            <span style={{ color: 'var(--success-fg)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                              <CheckCircle2 size={15} /> Bạn đã xác nhận lúc {post.ackedBy[currentPerson.id]}
                            </span>
                          ) : (
                            <span
                              style={{
                                color: post.ackOverdue ? 'var(--error-fg)' : 'var(--warning-fg)',
                                fontWeight: 600,
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <AlertCircle size={15} /> {post.ackReason} ·{' '}
                              {post.ackOverdue ? 'Quá hạn' : `Hạn ${post.ackDeadline}`}
                            </span>
                          )}
                        </div>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <Link to={`/feed/article/${post.id}`} className="btn btn-secondary btn-sm">
                            Đọc toàn văn
                          </Link>
                          {lens !== 'com_admin' && !isAcked && (
                            <button
                              type="button"
                              className="btn btn-primary btn-sm"
                              onClick={() => acknowledgePost(post.id)}
                            >
                              Xác nhận đã đọc
                            </button>
                          )}
                        </div>
                      </div>
                    )}

                    {/* Quiet Action Footer */}
                    <div className="gfeed-card-foot">
                      <div className="gfeed-action-group">
                        <button
                          type="button"
                          className={`gfeed-action-btn ${hearted ? 'active' : ''}`}
                          onClick={() => toggleReaction(post.id, 'heart')}
                        >
                          <Heart
                            size={15}
                            fill={hearted ? 'currentColor' : 'none'}
                          />
                          <span className="tabular">{post.reactions.heart.length}</span>
                        </button>
                        <button
                          type="button"
                          className={`gfeed-action-btn ${clapped ? 'active' : ''}`}
                          onClick={() => toggleReaction(post.id, 'clap')}
                        >
                          <span>👏</span>
                          <span className="tabular">{post.reactions.clap.length}</span>
                        </button>
                        <button
                          type="button"
                          className={`gfeed-action-btn ${commentsVisible ? 'active' : ''}`}
                          onClick={() =>
                            setOpenComments((prev) => ({ ...prev, [post.id]: !commentsVisible }))
                          }
                        >
                          <MessageCircle size={15} />
                          <span className="tabular">
                            {post.comments.length > 0
                              ? `${post.comments.length} bình luận`
                              : 'Bình luận'}
                          </span>
                        </button>
                      </div>

                      <button
                        type="button"
                        className="gfeed-action-btn"
                        onClick={() => {
                          navigator.clipboard?.writeText(
                            `${window.location.origin}/feed/article/${post.id}`
                          );
                          pushToast({ title: 'Đã sao chép đường dẫn bài viết', tone: 'info' });
                        }}
                      >
                        <Share2 size={14} />
                        <span>Chia sẻ</span>
                      </button>
                    </div>

                    {/* Comments Drawer (Expanded on demand — keeps feed clean & airy!) */}
                    {commentsVisible && (
                      <div className="gfeed-comments">
                        {post.comments.map((c) => {
                          const commenter = people.find((p) => p.id === c.authorId);
                          return (
                            <div key={c.id} className="gfeed-comment-item">
                              <Avatar
                                person={commenter}
                                initials={c.authorName.slice(0, 2).toUpperCase()}
                                size={30}
                              />
                              <div className="gfeed-comment-bubble">
                                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8, fontSize: 12.5, marginBottom: 3 }}>
                                  <strong style={{ color: 'var(--text-strong)' }}>{c.authorName}</strong>
                                  <span style={{ color: 'var(--text-tertiary)' }}>{c.createdAt}</span>
                                </div>
                                <div style={{ fontSize: 13.5, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                                  {c.content}
                                </div>
                              </div>
                            </div>
                          );
                        })}
                        <form
                          style={{ display: 'flex', alignItems: 'center', gap: 10 }}
                          onSubmit={(e) => {
                            e.preventDefault();
                            const val = commentDrafts[post.id] || '';
                            if (!val.trim()) return;
                            addComment(post.id, val);
                            setCommentDrafts((prev) => ({ ...prev, [post.id]: '' }));
                          }}
                        >
                          <Avatar person={currentPerson} size={30} />
                          <input
                            className="input"
                            style={{ borderRadius: 'var(--r-full)', padding: '8px 14px', fontSize: 13.5 }}
                            value={commentDrafts[post.id] || ''}
                            onChange={(e) =>
                              setCommentDrafts((prev) => ({ ...prev, [post.id]: e.target.value }))
                            }
                            placeholder="Viết bình luận..."
                          />
                          <button type="submit" className="btn btn-secondary btn-sm">
                            Gửi
                          </button>
                        </form>
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Clean, Uncluttered Right Rail (3 Airy Cards, Zero Double-Nested Boxes) */}
        <aside className="gfeed-rail">
          {/* 1. Sự kiện sắp tới */}
          <div className="gfeed-rail-card">
            <div className="gfeed-rail-head">
              <h2 className="gfeed-rail-title">
                <Calendar size={16} style={{ color: 'var(--brand-primary-fg)' }} />
                Sự kiện sắp tới
              </h2>
              <Link to="/events" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--primary-text)' }}>
                Xem tất cả
              </Link>
            </div>
            <div className="gfeed-rail-list">
              {upcomingEvents.map((ev) => {
                const tile = parseDateTile(ev.dateLabel);
                const rsvped = ev.registeredIds.includes(currentPerson.id);
                return (
                  <div key={ev.id} className="gfeed-rail-row" style={{ alignItems: 'flex-start' }}>
                    <div style={{ display: 'flex', gap: 12, minWidth: 0, flex: 1 }}>
                      <div className="date-tile" style={{ width: 38, height: 40 }}>
                        <span className="date-tile-month">{tile.month}</span>
                        <span className="date-tile-day" style={{ fontSize: 14 }}>
                          {tile.day}
                        </span>
                      </div>
                      <div style={{ minWidth: 0 }}>
                        <Link
                          to={`/events/${ev.id}`}
                          style={{
                            display: 'block',
                            fontWeight: 600,
                            fontSize: 13.5,
                            color: 'var(--text-strong)',
                            lineHeight: 1.35,
                          }}
                        >
                          {ev.title}
                        </Link>
                        <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 3 }}>
                          {ev.timeLabel} · {ev.format}
                        </div>
                      </div>
                    </div>
                    {rsvped && (
                      <CheckCircle2
                        size={16}
                        style={{ color: 'var(--success-fg)', flexShrink: 0, marginTop: 2 }}
                        aria-label="Đã đăng ký"
                      />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* 2. Nhịp sống hôm nay (Sinh nhật + Cột mốc thâm niên gộp gọn) */}
          <div className="gfeed-rail-card">
            <div className="gfeed-rail-head">
              <h2 className="gfeed-rail-title">
                <Sparkles size={16} style={{ color: 'var(--primary-text)' }} />
                Nhịp sống hôm nay
              </h2>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>27/11</span>
            </div>
            <div className="gfeed-rail-list">
              <div className="gfeed-rail-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
                  <Avatar person={people[0]} size={34} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-strong)', lineHeight: 1.3 }}>
                      {people[0].name}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                      <Cake size={12} style={{ color: 'var(--brand-primary-fg)', flexShrink: 0 }} />
                      <span>Sinh nhật · {people[0].team}</span>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ flexShrink: 0, padding: '0 11px' }}
                  onClick={() => wishBirthday(people[0].name)}
                >
                  Chúc mừng
                </button>
              </div>

              <div className="gfeed-rail-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <Avatar person={people[6] || people[1]} size={34} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-strong)' }}>
                      Ngô Minh Khoa
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      Tròn 2 năm · Product Engineering
                    </div>
                  </div>
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--primary-text)', whiteSpace: 'nowrap' }}>
                  2 năm
                </span>
              </div>
            </div>
          </div>

          {/* 3. Gương mặt nổi bật tuần 48 */}
          <div className="gfeed-rail-card">
            <div className="gfeed-rail-head">
              <h2 className="gfeed-rail-title">
                <Flame size={16} style={{ color: 'var(--brand-primary-fg)' }} />
                Nổi bật tuần 48
              </h2>
            </div>
            <div className="gfeed-rail-list">
              {[
                { name: people[0].name, stat: '3 Kudos · 2 chia sẻ', p: people[0] },
                { name: 'Ngô Minh Khoa', stat: '2 Kudos · 100% đúng hạn', p: people[6] || people[1] },
                { name: 'Vũ Khánh Linh', stat: '1 Kudos · 4 bình luận', p: people[5] || people[2] },
              ].map((fan, i) => (
                <div key={fan.name} className="gfeed-rail-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                    <span
                      className="tabular"
                      style={{
                        width: 20,
                        fontSize: 12.5,
                        fontWeight: 700,
                        color: i === 0 ? 'var(--brand-primary-fg)' : 'var(--text-tertiary)',
                      }}
                    >
                      #{i + 1}
                    </span>
                    <Avatar person={fan.p} size={32} />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                        {fan.name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{fan.stat}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Rich Multi-Format Composer Modal */}
      <Modal
        open={composerOpen}
        onClose={resetComposer}
        title="Tạo bài viết mới"
        subtitle="Chọn định dạng phù hợp: bài viết, ảnh / album, bình chọn hoặc gửi Kudos."
        maxWidth={620}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={resetComposer}>
              Huỷ
            </button>
            <button
              type="submit"
              form="gfeed-compose-form"
              className="btn btn-primary"
              disabled={
                composeMode === 'poll'
                  ? !pollQuestion.trim() || pollOptions.filter((o) => o.trim()).length < 2
                  : !draftContent.trim()
              }
            >
              <Send size={14} />{' '}
              {composeMode === 'kudos'
                ? 'Gửi Kudos'
                : composeMode === 'poll'
                  ? 'Đăng bình chọn'
                  : 'Đăng lên Feed'}
            </button>
          </>
        }
      >
        <form
          id="gfeed-compose-form"
          onSubmit={handleSubmitPost}
          style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
        >
          {/* Format Mode Selector */}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {(
              [
                { id: 'share', label: 'Bài viết', icon: <MessageCircle size={14} /> },
                { id: 'photo', label: 'Ảnh / Album', icon: <Images size={14} /> },
                { id: 'poll', label: 'Bình chọn', icon: <BarChart2 size={14} /> },
                { id: 'kudos', label: 'Gửi Kudos', icon: <Award size={14} /> },
              ] as { id: ComposeMode; label: string; icon: React.ReactNode }[]
            ).map((m) => (
              <button
                key={m.id}
                type="button"
                className={`gfeed-format-chip ${composeMode === m.id ? 'active' : ''}`}
                onClick={() => {
                  setComposeMode(m.id);
                  setModerationBlock(null);
                }}
              >
                {m.icon}
                <span>{m.label}</span>
              </button>
            ))}
          </div>

          {composeMode === 'kudos' && (
            <div className="grid-2" style={{ gap: 12 }}>
              <div>
                <label className="field-label">Người nhận Kudos</label>
                <select
                  className="select"
                  value={kudosRecipientId}
                  onChange={(e) => setKudosRecipientId(e.target.value)}
                >
                  <option value="">— Chọn đồng nghiệp iKame —</option>
                  {eligibleRecipients.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} · {p.team}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="field-label">Giá trị cốt lõi</label>
                <select
                  className="select"
                  value={kudosTag}
                  onChange={(e) => setKudosTag(e.target.value)}
                >
                  <option value="Chủ động & Tinh gọn">Chủ động & Tinh gọn</option>
                  <option value="Đồng đội tuyệt vời">Đồng đội tuyệt vời</option>
                  <option value="Tư duy AI-Native">Tư duy AI-Native</option>
                  <option value="Tận tâm với người dùng">Tận tâm với người dùng</option>
                </select>
              </div>
            </div>
          )}

          {composeMode !== 'kudos' && (
            <div>
              <label className="field-label">Tiêu đề (tuỳ chọn)</label>
              <input
                className="input"
                value={draftTitle}
                onChange={(e) => setDraftTitle(e.target.value)}
                placeholder={
                  composeMode === 'poll'
                    ? 'VD: Chọn địa điểm Team Building tháng 12'
                    : 'Tiêu đề ngắn gọn giúp mọi người dễ lướt nhanh...'
                }
              />
            </div>
          )}

          <div>
            <label className="field-label">
              {composeMode === 'kudos' ? 'Lời cảm ơn / ghi nhận' : 'Nội dung'}
            </label>
            <textarea
              className="textarea"
              value={draftContent}
              onChange={(e) => {
                setDraftContent(e.target.value);
                if (moderationBlock) setModerationBlock(null);
              }}
              placeholder={
                composeMode === 'kudos'
                  ? 'Chia sẻ điều khiến bạn trân trọng ở đồng nghiệp...'
                  : composeMode === 'poll'
                    ? 'Mô tả ngắn bối cảnh bình chọn...'
                    : 'Chia sẻ cập nhật, bài học hoặc khoảnh khắc cùng iKamer...'
              }
            />
          </div>

          {/* Photo / Album Picker */}
          {composeMode === 'photo' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span className="field-label" style={{ margin: 0 }}>
                  Chọn ảnh đính kèm ({draftPhotos.length} đã chọn — chọn từ 2 ảnh để tạo Album)
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={13} /> Tải ảnh từ máy
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  hidden
                  onChange={handleUploadFiles}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gap: 8 }}>
                {FEED_COMPOSER_PHOTO_PRESETS.map((preset) => {
                  const active = draftPhotos.some((p) => p.url === preset.url);
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleTogglePresetPhoto(preset.url, preset.label)}
                      style={{
                        position: 'relative',
                        padding: 0,
                        borderRadius: 10,
                        overflow: 'hidden',
                        aspectRatio: '4 / 3',
                        border: active ? '2px solid var(--primary-text)' : '1px solid var(--border-primary)',
                        background: 'var(--bg-subtle)',
                      }}
                    >
                      <img
                        src={preset.url}
                        alt={preset.label}
                        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                      />
                      {active && (
                        <span
                          style={{
                            position: 'absolute',
                            top: 6,
                            right: 6,
                            width: 20,
                            height: 20,
                            borderRadius: 999,
                            background: 'var(--primary-text)',
                            color: '#ffffff',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                          }}
                        >
                          <Check size={12} strokeWidth={3} />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {draftPhotos.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {draftPhotos.map((p, idx) => (
                    <span
                      key={`${p.url}-${idx}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '4px 10px',
                        borderRadius: 'var(--r-full)',
                        background: 'var(--bg-subtle)',
                        fontSize: 12,
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {p.caption || `Ảnh ${idx + 1}`}
                      <button
                        type="button"
                        onClick={() =>
                          setDraftPhotos((prev) => prev.filter((_, i) => i !== idx))
                        }
                        style={{ border: 'none', background: 'transparent', padding: 0, color: 'inherit', display: 'inline-flex' }}
                        aria-label="Gỡ ảnh"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* Poll Builder */}
          {composeMode === 'poll' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: 14, borderRadius: 14, background: 'var(--bg-subtle)' }}>
              <div>
                <label className="field-label">Câu hỏi bình chọn *</label>
                <input
                  className="input"
                  value={pollQuestion}
                  onChange={(e) => setPollQuestion(e.target.value)}
                  placeholder="VD: Bạn thích khung giờ tổ chức Workshop AI nào nhất?"
                />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <label className="field-label" style={{ marginBottom: 0 }}>
                  Các lựa chọn (2–4 phương án)
                </label>
                {pollOptions.map((opt, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: 6 }}>
                    <input
                      className="input"
                      value={opt}
                      onChange={(e) =>
                        setPollOptions((prev) =>
                          prev.map((v, i) => (i === idx ? e.target.value : v))
                        )
                      }
                      placeholder={`Lựa chọn ${idx + 1}`}
                    />
                    {pollOptions.length > 2 && (
                      <button
                        type="button"
                        className="btn-icon"
                        onClick={() =>
                          setPollOptions((prev) => prev.filter((_, i) => i !== idx))
                        }
                        aria-label="Xoá lựa chọn"
                      >
                        <Trash2 size={15} />
                      </button>
                    )}
                  </div>
                ))}
                {pollOptions.length < 4 && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ alignSelf: 'flex-start' }}
                    onClick={() => setPollOptions((prev) => [...prev, ''])}
                  >
                    <Plus size={14} /> Thêm lựa chọn
                  </button>
                )}
              </div>
              <div>
                <label className="field-label">Thời hạn đóng bình chọn</label>
                <input
                  className="input"
                  value={pollDeadline}
                  onChange={(e) => setPollDeadline(e.target.value)}
                />
              </div>
            </div>
          )}

          {/* Moderation Warning */}
          {moderationBlock && !moderationBlock.allowed && (
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 12,
                background: 'var(--error-bg)',
                border: '1px solid var(--error-border)',
                display: 'flex',
                gap: 10,
              }}
            >
              <ShieldAlert size={18} style={{ color: 'var(--error-fg)', flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 13 }}>
                <div style={{ fontWeight: 700, color: 'var(--error-fg)' }}>
                  Chưa thể đăng — {moderationBlock.categoryLabel}
                </div>
                <div style={{ color: 'var(--text-primary)', marginTop: 2 }}>{moderationBlock.reason}</div>
                <div style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
                  <strong>Gợi ý:</strong> {moderationBlock.suggestion}
                </div>
              </div>
            </div>
          )}

          {/* Audience selector */}
          {composeMode !== 'kudos' && (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>Phạm vi hiển thị</span>
              <select
                className="select"
                style={{ width: 'auto', padding: '6px 12px', fontSize: 13 }}
                value={draftAudience}
                onChange={(e) => setDraftAudience(e.target.value)}
              >
                <option value="all">Toàn công ty</option>
                <option value={currentPerson.team}>Chỉ Team {currentPerson.team}</option>
              </select>
            </div>
          )}
        </form>
      </Modal>

      {/* Interactive Photo / Album Lightbox */}
      {lightbox && (
        <div
          className="gfeed-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
          onClick={() => setLightbox(null)}
        >
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 24,
              right: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#ffffff',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600, opacity: 0.9 }}>
              {lightbox.index + 1} / {lightbox.photos.length}
            </span>
            <button
              type="button"
              onClick={() => setLightbox(null)}
              style={{
                width: 38,
                height: 38,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Đóng"
            >
              <X size={18} />
            </button>
          </div>

          <div className="gfeed-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            {lightbox.photos.length > 1 && (
              <button
                type="button"
                className="gfeed-lightbox-nav prev"
                onClick={() =>
                  setLightbox((prev) =>
                    prev
                      ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
                      : null
                  )
                }
                aria-label="Ảnh trước"
              >
                <ChevronLeft size={22} />
              </button>
            )}
            <img
              src={lightbox.photos[lightbox.index].url}
              alt={lightbox.photos[lightbox.index].caption || ''}
              className="gfeed-lightbox-img"
            />
            {lightbox.photos.length > 1 && (
              <button
                type="button"
                className="gfeed-lightbox-nav next"
                onClick={() =>
                  setLightbox((prev) =>
                    prev ? { ...prev, index: (prev.index + 1) % prev.photos.length } : null
                  )
                }
                aria-label="Ảnh tiếp theo"
              >
                <ChevronRight size={22} />
              </button>
            )}
          </div>

          {lightbox.photos[lightbox.index].caption && (
            <div
              style={{
                marginTop: 16,
                maxWidth: 720,
                textAlign: 'center',
                color: 'rgba(255,255,255,0.9)',
                fontSize: 14,
                lineHeight: 1.5,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.photos[lightbox.index].caption}
            </div>
          )}
        </div>
      )}

      {/* Interactive Video Preview Player Modal */}
      <Modal
        open={Boolean(activeVideoPost?.video)}
        onClose={() => setActiveVideoPost(null)}
        title={activeVideoPost?.video?.title || 'Video Recap'}
        subtitle={`${activeVideoPost?.authorName || ''} · ${activeVideoPost?.video?.views || 0} lượt xem`}
        maxWidth={740}
      >
        {activeVideoPost?.video && (() => {
          const v = activeVideoPost.video;
          const totalSec = parseDurationToSeconds(v.duration);
          const pct = Math.min(100, (videoElapsed / totalSec) * 100);
          return (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="gfeed-vplayer-screen">
                <img
                  src={v.posterUrl}
                  alt={v.title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transform: videoPlaying ? 'scale(1.03)' : 'scale(1)',
                    transition: 'transform 12s linear',
                  }}
                />
                <div className="gfeed-vplayer-controls">
                  <div
                    className="gfeed-vplayer-bar"
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                      setVideoElapsed(Math.floor(ratio * totalSec));
                    }}
                  >
                    <div className="gfeed-vplayer-fill" style={{ width: `${pct}%` }} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <button
                        type="button"
                        onClick={() => setVideoPlaying((p) => !p)}
                        style={{
                          width: 34,
                          height: 34,
                          borderRadius: 999,
                          border: 'none',
                          background: 'rgba(255,255,255,0.2)',
                          color: '#ffffff',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                        aria-label={videoPlaying ? 'Tạm dừng' : 'Phát'}
                      >
                        {videoPlaying ? <Pause size={16} /> : <Play size={16} />}
                      </button>
                      <button
                        type="button"
                        onClick={() => setVideoMuted((m) => !m)}
                        style={{
                          border: 'none',
                          background: 'transparent',
                          color: '#ffffff',
                          display: 'inline-flex',
                          alignItems: 'center',
                        }}
                        aria-label={videoMuted ? 'Bật tiếng' : 'Tắt tiếng'}
                      >
                        {videoMuted ? <VolumeX size={17} /> : <Volume2 size={17} />}
                      </button>
                      <span className="tabular" style={{ fontSize: 12.5, opacity: 0.92 }}>
                        {formatSeconds(videoElapsed)} / {v.duration}
                      </span>
                    </div>
                    <span style={{ fontSize: 12, opacity: 0.8 }}>HD 1080p · Bản xem trước</span>
                  </div>
                </div>
              </div>

              {v.summary && (
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {v.summary}
                </p>
              )}

              {v.chapters && v.chapters.length > 0 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>
                    Phân đoạn nổi bật (bấm để chuyển nhanh)
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    {v.chapters.map((ch) => (
                      <button
                        key={ch.time}
                        type="button"
                        onClick={() => {
                          setVideoElapsed(parseDurationToSeconds(ch.time));
                          setVideoPlaying(true);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 12,
                          padding: '9px 12px',
                          borderRadius: 10,
                          border: '1px solid var(--border-primary)',
                          background: 'var(--bg-subtle)',
                          textAlign: 'left',
                          fontSize: 13.5,
                          color: 'var(--text-strong)',
                        }}
                      >
                        <span className="tabular" style={{ fontWeight: 700, color: 'var(--primary-text)', fontSize: 12.5 }}>
                          {ch.time}
                        </span>
                        <span>{ch.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          );
        })()}
      </Modal>

      {/* COM Official Announcement CMS Modal */}
      <Modal
        open={showComModal}
        onClose={() => setShowComModal(false)}
        title="Soạn thông báo chính thức (COM CMS)"
        subtitle="Xuất bản trực tiếp lên iKame Feed với phân quyền đối tượng & yêu cầu xác nhận"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setShowComModal(false)}>
              Huỷ
            </button>
            <button type="submit" form="com-publish-form" className="btn btn-primary">
              Xuất bản thông báo
            </button>
          </>
        }
      >
        <form
          id="com-publish-form"
          onSubmit={handlePublishCom}
          style={{ display: 'flex', flexDirection: 'column', gap: 12 }}
        >
          <div>
            <label className="field-label">Tiêu đề thông báo</label>
            <input
              className="input"
              required
              value={comTitle}
              onChange={(e) => setComTitle(e.target.value)}
              placeholder="VD: Lịch nghỉ Tết Dương lịch 2027 & quy định trực vận hành"
            />
          </div>
          <div>
            <label className="field-label">Nội dung chi tiết</label>
            <textarea
              className="textarea"
              required
              value={comBody}
              onChange={(e) => setComBody(e.target.value)}
              placeholder="Nhập nội dung chính thức từ COM..."
            />
          </div>
          <div className="grid-2">
            <div>
              <label className="field-label">Đối tượng nhận</label>
              <select
                className="select"
                value={comAudience}
                onChange={(e) => setComAudience(e.target.value)}
              >
                <option value="all">Toàn công ty (184 iKamer)</option>
                <option value="Product Design">Team Product Design</option>
                <option value="Product Engineering">Team Product Engineering</option>
              </select>
            </div>
            <div>
              <label className="field-label">Hạn xác nhận</label>
              <input
                className="input"
                value={comDeadline}
                onChange={(e) => setComDeadline(e.target.value)}
              />
            </div>
          </div>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
            <input
              type="checkbox"
              checked={comMandatory}
              onChange={(e) => setComMandatory(e.target.checked)}
            />
            Đánh dấu <strong>Bắt buộc xác nhận đã đọc</strong>
          </label>
          <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
            <input
              type="checkbox"
              checked={comPinned}
              onChange={(e) => setComPinned(e.target.checked)}
            />
            Ghim lên đầu trang iKame Feed
          </label>
        </form>
      </Modal>
    </div>
  );
};
