import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Hash,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Pin,
  Plus,
  Search,
  Send,
  Share2,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { FEED_COMPOSER_PHOTO_PRESETS } from '../lib/feedMedia';
import { Avatar } from '../components/UI';

type ClubTab = 'feed' | 'schedule' | 'gallery' | 'members';

export const ClubDetailPage: React.FC = () => {
  const { clubId } = useParams();
  const {
    clubs,
    people,
    currentPerson,
    joinedClubIds,
    rsvpedClubSessionIds,
    toggleJoinClub,
    toggleClubSessionRsvp,
    addClubPost,
    toggleClubPostLike,
    addClubPostComment,
    pushToast,
  } = useApp();

  const [tab, setTab] = useState<ClubTab>('feed');
  const [memberQuery, setMemberQuery] = useState('');

  // Inline Member Post Composer
  const [composerOpen, setComposerOpen] = useState(false);
  const [postTitle, setPostTitle] = useState('');
  const [postBody, setPostBody] = useState('');
  const [postImageUrl, setPostImageUrl] = useState<string | null>(null);
  const [postImageCap, setPostImageCap] = useState<string>('');
  const composerRef = useRef<HTMLDivElement>(null);

  // Comments toggle & drafts
  const [openComments, setOpenComments] = useState<Record<string, boolean>>({});
  const [commentDrafts, setCommentDrafts] = useState<Record<string, string>>({});

  // Lightbox for Gallery & Post Images
  const [lightbox, setLightbox] = useState<{ photos: { url: string; caption?: string }[]; index: number } | null>(null);

  const club = clubs.find((c) => c.id === clubId);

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
          prev
            ? { ...prev, index: (prev.index - 1 + prev.photos.length) % prev.photos.length }
            : null
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox]);

  const membersResolved = useMemo(() => {
    if (!club) return [];
    const base = club.memberRoles
      .map((mr) => {
        const p = people.find((item) => item.id === mr.personId);
        return p ? { person: p, clubRole: mr.clubRole, joinedLabel: mr.joinedLabel } : null;
      })
      .filter(Boolean) as { person: (typeof people)[number]; clubRole: string; joinedLabel: string }[];

    const q = memberQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (m) =>
        m.person.name.toLowerCase().includes(q) ||
        m.clubRole.toLowerCase().includes(q) ||
        m.person.team.toLowerCase().includes(q)
    );
  }, [club, people, memberQuery]);

  if (!club) {
    return (
      <div className="gclub-page">
        <div className="gev-section-card" style={{ alignItems: 'center', textAlign: 'center', padding: '52px 24px' }}>
          <h2 style={{ margin: 0 }}>Không tìm thấy câu lạc bộ</h2>
          <Link to="/icom/clubs" className="btn btn-secondary">
            Quay lại danh sách CLB
          </Link>
        </div>
      </div>
    );
  }

  const joined = joinedClubIds.includes(club.id);
  const upcomingSessions = club.sessions.filter((s) => s.status === 'upcoming');
  const pastSessions = club.sessions.filter((s) => s.status === 'past');
  const nextSession = upcomingSessions[0] || club.sessions[0];
  const leadPerson = club.leadId ? people.find((p) => p.id === club.leadId) : undefined;
  const otherClubs = clubs.filter((c) => c.id !== club.id).slice(0, 3);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postBody.trim()) return;
    addClubPost(club.id, {
      title: postTitle.trim() || undefined,
      content: postBody.trim(),
      imageUrl: postImageUrl || undefined,
      imageCaption: postImageUrl ? postImageCap || undefined : undefined,
    });
    setPostTitle('');
    setPostBody('');
    setPostImageUrl(null);
    setPostImageCap('');
    setComposerOpen(false);
  };

  return (
    <div className="gclub-page">
      {/* Top Breadcrumb Bar */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
        <Link to="/icom/clubs" className="btn btn-ghost btn-sm">
          <ArrowLeft size={15} /> Tất cả Câu lạc bộ
        </Link>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={() => {
            navigator.clipboard?.writeText(window.location.href);
            pushToast({ title: `Đã sao chép đường dẫn ${club.name}`, tone: 'info' });
          }}
        >
          <Share2 size={14} /> Chia sẻ CLB
        </button>
      </div>

      {/* Dedicated Club Space Header Shell */}
      <section className="gclub-space-shell">
        <div className="gclub-space-cover">
          <img src={club.coverImage} alt={club.name} />
          <div className="gclub-space-cover-scrim" />
          <span className="gclub-cat-pill" style={{ top: 18, left: 22 }}>
            {club.category}
          </span>
        </div>

        <div className="gclub-space-identity">
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
              Không gian thành viên · {club.slackChannel}
            </div>
            <h1 className="gclub-space-title">{club.name}</h1>
            <p className="gclub-space-slogan">{club.slogan}</p>
            <div className="gclub-space-meta">
              <span>
                <Users size={14} /> <strong style={{ color: 'var(--text-strong)' }}>{club.members}</strong> thành viên
              </span>
              <span>
                <Clock size={14} /> {club.schedule}
              </span>
              <span>
                <MapPin size={14} /> {club.location}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            {joined && (
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setTab('feed');
                  setComposerOpen(true);
                  setTimeout(() => composerRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 60);
                }}
              >
                <Plus size={15} /> Đăng bài trong CLB
              </button>
            )}
            <button
              type="button"
              className={`btn ${joined ? 'btn-secondary' : 'btn-primary'}`}
              onClick={() => toggleJoinClub(club.id)}
            >
              {joined ? (
                <>
                  <Check size={15} /> Đang là thành viên
                </>
              ) : (
                <>
                  <Plus size={15} /> Tham gia CLB
                </>
              )}
            </button>
          </div>
        </div>

        {/* Clean Material 3 Space Tabs */}
        <div className="gclub-space-tabs">
          <div className="tabs-bar" role="tablist">
            {(
              [
                { id: 'feed', label: 'Bảng tin CLB', count: club.posts.length },
                { id: 'schedule', label: 'Lịch sinh hoạt', count: club.sessions.length },
                { id: 'gallery', label: 'Thư viện ảnh', count: club.gallery.length },
                { id: 'members', label: 'Thành viên', count: club.members },
              ] as { id: ClubTab; label: string; count: number }[]
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={tab === t.id}
                className={`tab-btn ${tab === t.id ? 'active' : ''}`}
                onClick={() => setTab(t.id)}
              >
                {t.label} <span className="tab-count">{t.count}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* TAB 1: BẢNG TIN CLB (Member Feed + Sticky Club Rail) */}
      {tab === 'feed' && (
        <div className="gfeed-grid">
          <div className="gfeed-main">
            {/* Inline Member Composer */}
            <div ref={composerRef} className="gfeed-composer">
              {!composerOpen ? (
                <div className="gfeed-composer-top">
                  <Avatar person={currentPerson} size={40} />
                  <button
                    type="button"
                    className="gfeed-composer-trigger"
                    onClick={() => {
                      if (!joined) {
                        toggleJoinClub(club.id);
                      }
                      setComposerOpen(true);
                    }}
                  >
                    {joined
                      ? `Chia sẻ khoảnh khắc, hỏi đáp hoặc kinh nghiệm cùng ${club.name}...`
                      : `Tham gia ${club.name} để bắt đầu chia sẻ cùng đồng đội...`}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar person={currentPerson} size={34} />
                      <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                        Đăng bài trong {club.name}
                      </span>
                    </div>
                    <button type="button" className="btn btn-ghost btn-sm" onClick={() => setComposerOpen(false)}>
                      Đóng
                    </button>
                  </div>
                  <input
                    className="input"
                    value={postTitle}
                    onChange={(e) => setPostTitle(e.target.value)}
                    placeholder="Tiêu đề ngắn (tuỳ chọn)..."
                  />
                  <textarea
                    className="textarea"
                    rows={3}
                    value={postBody}
                    onChange={(e) => setPostBody(e.target.value)}
                    placeholder="Viết nội dung chia sẻ tới thành viên CLB..."
                  />
                  {/* Quick Photo Attachment Presets */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <ImageIcon size={13} /> Đính kèm ảnh minh hoạ (tuỳ chọn)
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {FEED_COMPOSER_PHOTO_PRESETS.map((preset) => {
                        const active = postImageUrl === preset.url;
                        return (
                          <button
                            key={preset.id}
                            type="button"
                            onClick={() => {
                              setPostImageUrl(active ? null : preset.url);
                              setPostImageCap(active ? '' : preset.label);
                            }}
                            style={{
                              width: 72,
                              height: 50,
                              padding: 0,
                              borderRadius: 10,
                              overflow: 'hidden',
                              border: active ? '2px solid var(--primary-text)' : '1px solid var(--border-primary)',
                            }}
                          >
                            <img src={preset.url} alt={preset.label} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => setComposerOpen(false)}>
                      Huỷ
                    </button>
                    <button type="submit" className="btn btn-primary btn-sm" disabled={!postBody.trim()}>
                      <Send size={13} /> Đăng lên CLB
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Club Posts Stream */}
            <div className="gfeed-stream">
              {club.posts.map((post) => {
                const author = people.find((p) => p.id === post.authorId);
                const liked = post.likedBy.includes(currentPerson.id);
                const commentsVisible = Boolean(openComments[post.id]);
                return (
                  <article key={post.id} className="gfeed-card">
                    <div className="gfeed-card-head">
                      <div className="gfeed-author">
                        <Avatar
                          person={author}
                          initials={post.authorName.slice(0, 2).toUpperCase()}
                          size={40}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div className="gfeed-author-name">
                            <span>{post.authorName}</span>
                            <span className="gfeed-author-tag official">· {post.authorRole}</span>
                          </div>
                          <div className="gfeed-author-meta">{post.timeLabel}</div>
                        </div>
                      </div>
                      {post.pinned && (
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
                          <Pin size={13} /> Ghim CLB
                        </span>
                      )}
                    </div>

                    <div className="gfeed-card-body">
                      {post.title && <h3 className="gfeed-post-title">{post.title}</h3>}
                      <p className="gfeed-post-text">{post.content}</p>
                    </div>

                    {post.imageUrl && (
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
                          <img src={post.imageUrl} alt={post.imageCaption || ''} loading="lazy" />
                        </button>
                        {post.imageCaption && <div className="gfeed-media-caption">{post.imageCaption}</div>}
                      </div>
                    )}

                    <div className="gfeed-card-foot">
                      <div className="gfeed-action-group">
                        <button
                          type="button"
                          className={`gfeed-action-btn ${liked ? 'active' : ''}`}
                          onClick={() => toggleClubPostLike(club.id, post.id)}
                        >
                          <Heart size={15} fill={liked ? 'currentColor' : 'none'} />
                          <span className="tabular">{post.likedBy.length}</span>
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
                            {post.comments.length > 0 ? `${post.comments.length} bình luận` : 'Bình luận'}
                          </span>
                        </button>
                      </div>
                    </div>

                    {commentsVisible && (
                      <div className="gfeed-comments">
                        {post.comments.map((c) => {
                          const commenter = people.find((p) => p.id === c.authorId);
                          return (
                            <div key={c.id} className="gfeed-comment-item">
                              <Avatar person={commenter} initials={c.authorName.slice(0, 2).toUpperCase()} size={30} />
                              <div className="gfeed-comment-bubble">
                                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 2 }}>
                                  <strong style={{ color: 'var(--text-strong)' }}>{c.authorName}</strong>
                                  <span style={{ color: 'var(--text-tertiary)' }}>{c.timeLabel}</span>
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
                            addClubPostComment(club.id, post.id, val);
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
                            placeholder="Viết bình luận trong CLB..."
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
          </div>

          {/* Right Sticky Club Member Rail */}
          <aside className="gfeed-rail">
            {/* Next Session Spotlight */}
            {nextSession && (() => {
              const isGoing = rsvpedClubSessionIds.includes(nextSession.id);
              return (
                <div className="gfeed-rail-card">
                  <div className="gfeed-rail-head">
                    <h2 className="gfeed-rail-title">
                      <Calendar size={16} style={{ color: 'var(--brand-primary-fg)' }} />
                      Buổi sinh hoạt sắp tới
                    </h2>
                  </div>

                  <div style={{ display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                    <div className="date-tile">
                      <span className="date-tile-month">{nextSession.dayTile.month}</span>
                      <span className="date-tile-day">{nextSession.dayTile.day}</span>
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)', lineHeight: 1.35 }}>
                        {nextSession.title}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 4 }}>
                        {nextSession.timeLabel}
                      </div>
                    </div>
                  </div>

                  <div className="gev-meta-list" style={{ gap: 6, fontSize: 12.5 }}>
                    <div className="gev-meta-row">
                      <MapPin size={13.5} /> <span>{nextSession.location}</span>
                    </div>
                    <div className="gev-meta-row">
                      <Users size={13.5} />{' '}
                      <span className="tabular">
                        {nextSession.goingCount + (isGoing ? 1 : 0)} thành viên dự kiến đi
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`btn ${isGoing ? 'btn-secondary' : 'btn-primary'}`}
                    style={{ width: '100%' }}
                    onClick={() => toggleClubSessionRsvp(club.id, nextSession.id)}
                  >
                    {isGoing ? (
                      <>
                        <CheckCircle2 size={15} style={{ color: 'var(--success-fg)' }} /> Đã giữ chỗ buổi này
                      </>
                    ) : (
                      'Giữ chỗ buổi này'
                    )}
                  </button>
                </div>
              );
            })()}

            {/* About & Member Perks */}
            <div className="gfeed-rail-card">
              <h2 className="gfeed-rail-title">
                <Sparkles size={16} style={{ color: 'var(--primary-text)' }} />
                Giới thiệu & Quyền lợi
              </h2>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                {club.fullDesc}
              </p>
              <div
                style={{
                  padding: '12px 14px',
                  borderRadius: 12,
                  background: 'var(--bg-subtle)',
                  fontSize: 12.5,
                  color: 'var(--text-primary)',
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: 'var(--brand-primary-fg)' }}>Hỗ trợ từ iKame: </strong>
                {club.supportPolicy}
              </div>
              <div className="gfeed-rail-row" style={{ paddingTop: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <Avatar
                    person={leadPerson}
                    initials={club.leadName.slice(0, 2).toUpperCase()}
                    size={34}
                  />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                      {club.leadName}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      Chủ nhiệm · {club.slackChannel}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Explore Other Clubs */}
            <div className="gfeed-rail-card">
              <div className="gfeed-rail-head">
                <h2 className="gfeed-rail-title">CLB khác tại iKame</h2>
                <Link to="/icom/clubs" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--primary-text)' }}>
                  Tất cả
                </Link>
              </div>
              <div className="gfeed-rail-list">
                {otherClubs.map((oc) => (
                  <Link key={oc.id} to={`/icom/clubs/${oc.id}`} className="gfeed-rail-row">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                      <img
                        src={oc.coverImage}
                        alt={oc.name}
                        style={{ width: 44, height: 34, borderRadius: 8, objectFit: 'cover', flexShrink: 0 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {oc.name}
                        </div>
                        <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                          {oc.category} · {oc.members} thành viên
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}

      {/* TAB 2: LỊCH SINH HOẠT */}
      {tab === 'schedule' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div className="gfeed-section-label">
            <Calendar size={14} style={{ color: 'var(--brand-primary-fg)' }} />
            <span>Buổi sinh hoạt sắp diễn ra ({upcomingSessions.length})</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {upcomingSessions.map((ses) => {
              const isGoing = rsvpedClubSessionIds.includes(ses.id);
              return (
                <div key={ses.id} className="gev-section-card">
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 18, flexWrap: 'wrap' }}>
                    <div style={{ display: 'flex', gap: 16, flex: 1, minWidth: 260 }}>
                      <div className="date-tile" style={{ width: 50, height: 54 }}>
                        <span className="date-tile-month">{ses.dayTile.month}</span>
                        <span className="date-tile-day" style={{ fontSize: 18 }}>
                          {ses.dayTile.day}
                        </span>
                      </div>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <h3 style={{ margin: '0 0 6px', fontSize: 17.5, fontWeight: 600, color: 'var(--text-strong)', lineHeight: 1.35 }}>
                          {ses.title}
                        </h3>
                        <div className="gev-meta-list" style={{ gap: 5, fontSize: 13.5 }}>
                          <div className="gev-meta-row">
                            <Clock size={14} /> <span>{ses.timeLabel}</span>
                          </div>
                          <div className="gev-meta-row">
                            <MapPin size={14} /> <span>{ses.location}</span>
                          </div>
                          <div className="gev-meta-row">
                            <Users size={14} />{' '}
                            <span>
                              Host: {ses.hostName} ·{' '}
                              <strong className="tabular">{ses.goingCount + (isGoing ? 1 : 0)}</strong> người dự kiến tham gia
                            </span>
                          </div>
                        </div>
                        {ses.highlights && ses.highlights.length > 0 && (
                          <ul style={{ margin: '12px 0 0', paddingLeft: 18, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>
                            {ses.highlights.map((h, i) => (
                              <li key={i}>{h}</li>
                            ))}
                          </ul>
                        )}
                      </div>
                    </div>

                    <button
                      type="button"
                      className={`btn ${isGoing ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => toggleClubSessionRsvp(club.id, ses.id)}
                    >
                      {isGoing ? (
                        <>
                          <CheckCircle2 size={15} style={{ color: 'var(--success-fg)' }} /> Đã giữ chỗ
                        </>
                      ) : (
                        'Giữ chỗ buổi này'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {pastSessions.length > 0 && (
            <>
              <div className="gfeed-section-label" style={{ marginTop: 8 }}>
                <span>Hoạt động đã diễn ra ({pastSessions.length})</span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {pastSessions.map((ses) => (
                  <div key={ses.id} className="gev-section-card" style={{ opacity: 0.85 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div className="date-tile">
                          <span className="date-tile-month">{ses.dayTile.month}</span>
                          <span className="date-tile-day">{ses.dayTile.day}</span>
                        </div>
                        <div>
                          <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-strong)' }}>{ses.title}</div>
                          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                            {ses.timeLabel} · {ses.location} · {ses.goingCount} người tham dự
                          </div>
                        </div>
                      </div>
                      <button type="button" className="btn btn-secondary btn-sm" onClick={() => setTab('gallery')}>
                        Xem ảnh kỷ niệm
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB 3: THƯ VIỆN ẢNH */}
      {tab === 'gallery' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div className="gfeed-section-label">
              <ImageIcon size={14} style={{ color: 'var(--brand-primary-fg)' }} />
              <span>Khoảnh khắc đáng nhớ của {club.name} ({club.gallery.length} ảnh)</span>
            </div>
          </div>
          <div className="gclub-gallery-grid">
            {club.gallery.map((ph, idx) => (
              <button
                key={ph.id}
                type="button"
                className="gclub-gallery-card"
                onClick={() =>
                  setLightbox({
                    photos: club.gallery.map((g) => ({ url: g.url, caption: `${g.caption} (${g.dateLabel})` })),
                    index: idx,
                  })
                }
              >
                <img src={ph.url} alt={ph.caption} loading="lazy" />
                <div style={{ padding: '14px 16px', display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text-strong)', lineHeight: 1.4 }}>
                    {ph.caption}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{ph.dateLabel}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: THÀNH VIÊN */}
      {tab === 'members' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 14, flexWrap: 'wrap' }}>
            <div className="gfeed-section-label">
              <Hash size={14} style={{ color: 'var(--brand-primary-fg)' }} />
              <span>Danh sách thành viên tiêu biểu · Tổng cộng {club.members} thành viên</span>
            </div>
            <div className="gev-search-wrap">
              <Search size={15} />
              <input
                className="gev-search-input"
                value={memberQuery}
                onChange={(e) => setMemberQuery(e.target.value)}
                placeholder="Tìm thành viên, vai trò..."
              />
            </div>
          </div>

          <div className="gclub-member-grid">
            {membersResolved.map(({ person, clubRole, joinedLabel }) => (
              <div key={person.id} className="gclub-member-card">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                  <Avatar person={person} size={42} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                      {person.name}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--brand-primary-fg)', fontWeight: 500, marginTop: 1 }}>
                      {clubRole}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                      {person.title} · {person.team} · {joinedLabel}
                    </div>
                  </div>
                </div>
                {person.id !== currentPerson.id && (
                  <Link
                    to={`/icom/feed?compose=kudos&to=${person.id}`}
                    className="btn btn-secondary btn-sm"
                    style={{ flexShrink: 0 }}
                  >
                    <Award size={13} /> Kudos
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full-Screen Photo Lightbox */}
      {lightbox && (
        <div
          className="gfeed-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh CLB"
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
            <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>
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
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {lightbox.photos[lightbox.index].caption}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
