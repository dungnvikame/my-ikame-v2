import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Calendar,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Link2,
  Mail,
  Maximize2,
  Minimize2,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  Type,
  X,
} from 'lucide-react';
import { AppTheme } from '../context/AppContext';
import { getWikiCoverAsset } from '../lib/iwikiCovers';

export interface WikiReaderArticle {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  topic: string;
  space: string;
  spaceLabel: string;
  readMinutes: number;
  updatedAt: string;
  summary: string;
  takeaways: string[];
  body: string[];
  relevanceLabel?: string;
}

export type ReaderSurface = 'light' | 'paper' | 'sepia' | 'dark';
type FontScale = 'sm' | 'md' | 'lg';
type FontFamilyMode = 'sans' | 'serif';

interface SurfaceTokens {
  id: ReaderSurface;
  label: string;
  swatchBg: string;
  swatchFg: string;
  bg: string;
  surface2: string;
  ink: string;
  inkMuted: string;
  inkSubtle: string;
  border: string;
  accent: string;
  accentSoft: string;
  accentBorder: string;
  headerBg: string;
}

const SURFACE_MAP: Record<ReaderSurface, SurfaceTokens> = {
  light: {
    id: 'light',
    label: 'Sáng',
    swatchBg: '#FFFFFF',
    swatchFg: '#1F2328',
    bg: '#FFFFFF',
    surface2: '#F6F8FA',
    ink: '#1F2328',
    inkMuted: '#4B5563',
    inkSubtle: '#6B7280',
    border: '#E5E7EB',
    accent: '#C2410C',
    accentSoft: '#FFF4ED',
    accentBorder: '#FDBA74',
    headerBg: 'rgba(255, 255, 255, 0.92)',
  },
  paper: {
    id: 'paper',
    label: 'Giấy ấm',
    swatchBg: '#FAF7F2',
    swatchFg: '#2C2620',
    bg: '#FAF7F2',
    surface2: '#F2ECE1',
    ink: '#2C2620',
    inkMuted: '#574E44',
    inkSubtle: '#786D61',
    border: '#E5DCCD',
    accent: '#C2410C',
    accentSoft: 'rgba(242, 101, 34, 0.09)',
    accentBorder: 'rgba(242, 101, 34, 0.34)',
    headerBg: 'rgba(250, 247, 242, 0.93)',
  },
  sepia: {
    id: 'sepia',
    label: 'Sepia',
    swatchBg: '#F3EAD8',
    swatchFg: '#3F3222',
    bg: '#F3EAD8',
    surface2: '#EAE0CA',
    ink: '#3F3222',
    inkMuted: '#63523C',
    inkSubtle: '#826E55',
    border: '#DDD0B6',
    accent: '#B43D0C',
    accentSoft: 'rgba(210, 88, 28, 0.1)',
    accentBorder: 'rgba(194, 65, 12, 0.35)',
    headerBg: 'rgba(243, 234, 216, 0.94)',
  },
  dark: {
    id: 'dark',
    label: 'Tối',
    swatchBg: '#16181D',
    swatchFg: '#E6E8EC',
    bg: '#16181D',
    surface2: '#1F222A',
    ink: '#ECEEF2',
    inkMuted: '#B8BEC9',
    inkSubtle: '#8B93A1',
    border: '#2A2E38',
    accent: '#FF8A4C',
    accentSoft: 'rgba(242, 101, 34, 0.12)',
    accentBorder: 'rgba(255, 138, 76, 0.32)',
    headerBg: 'rgba(22, 24, 29, 0.92)',
  },
};

const FONT_SIZE_PX: Record<FontScale, number> = {
  sm: 14.5,
  md: 16,
  lg: 18,
};

function parseAuthorMeta(author: string, rawRole: string): { cleanRole: string; email: string | null; initials: string } {
  const emailMatch = rawRole.match(/([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/);
  const email = emailMatch ? emailMatch[1] : null;
  const cleanRole = rawRole
    .replace(/\([^)]*@[^)]*\)/g, '')
    .replace(/[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g, '')
    .replace(/\(\s*\)/g, '')
    .replace(/\s*·\s*$/, '')
    .trim();

  const parts = author.trim().split(/\s+/);
  const initials =
    parts.length >= 2
      ? `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase()
      : author.slice(0, 2).toUpperCase();

  return { cleanRole, email, initials };
}

function buildQuickAiQuestions(doc: WikiReaderArticle): string[] {
  const lower = doc.title.toLowerCase();
  if (lower.includes('checkpoint') || lower.includes('feedback 360')) {
    return [
      'Điều kiện đạt mức 4–5 sao trong kỳ Checkpoint là gì?',
      'Cách viết Feedback 360 theo mẫu EARN sao cho hiệu quả?',
      'Các mốc thời gian quan trọng của Checkpoint 5 bước?',
    ];
  }
  if (lower.includes('vpn') || lower.includes('bảo mật')) {
    return [
      'Những dữ liệu nào tuyệt đối không được dán vào công cụ AI?',
      'Cần xin ngoại lệ VPN thì tạo ticket ở đâu và ghi gì?',
      'Quy định xác thực 2FA trên các hệ thống nội bộ?',
    ];
  }
  if (lower.includes('phép') || lower.includes('chấm công') || lower.includes('phúc lợi')) {
    return [
      'Phép năm còn dư được bảo lưu đến thời điểm nào?',
      'Đi muộn quá mấy tiếng sẽ tính là nghỉ nửa ngày?',
      'Các quyền lợi bảo hiểm sức khỏe và trợ cấp hiện tại?',
    ];
  }
  if (lower.includes('peakview') || lower.includes('peak view') || lower.includes('văn phòng')) {
    return [
      'Danh sách phòng họp ở các tầng Peak View gồm những phòng nào?',
      'Quên đồ tại văn phòng thì báo Lost & Found ở đâu?',
    ];
  }
  return [
    `Tóm tắt ngắn gọn các điểm quan trọng nhất từ "${doc.title}"`,
    `Ai là đầu mối liên hệ khi cần hỗ trợ thêm về nội dung này?`,
  ];
}

export interface WikiArticleReaderProps {
  article: WikiReaderArticle | null;
  allArticles: WikiReaderArticle[];
  appTheme: AppTheme;
  isSaved: boolean;
  onClose: () => void;
  onSelectArticle: (article: WikiReaderArticle) => void;
  onToggleSave: (article: WikiReaderArticle) => void;
  onAskAi: (prompt: string) => void;
  onCopyLink: (article: WikiReaderArticle) => void;
  onNotify: (title: string, description?: string) => void;
}

export const WikiArticleReader: React.FC<WikiArticleReaderProps> = ({
  article,
  allArticles,
  appTheme,
  isSaved,
  onClose,
  onSelectArticle,
  onToggleSave,
  onAskAi,
  onCopyLink,
  onNotify,
}) => {
  const defaultSurface: ReaderSurface = appTheme === 'light' ? 'light' : 'dark';
  const [surfaceOverride, setSurfaceOverride] = useState<ReaderSurface | null>(null);
  const [fontScale, setFontScale] = useState<FontScale>('md');
  const [fontFamily, setFontFamily] = useState<FontFamilyMode>('sans');
  const [expanded, setExpanded] = useState<boolean>(false);
  const [aaOpen, setAaOpen] = useState<boolean>(false);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [copiedEmail, setCopiedEmail] = useState<boolean>(false);
  const [readProgress, setReadProgress] = useState<number>(0);
  const [feedbackByDoc, setFeedbackByDoc] = useState<Record<string, 'up' | 'down'>>({});

  const scrollRef = useRef<HTMLDivElement>(null);
  const aaMenuRef = useRef<HTMLDivElement>(null);

  const activeSurface = surfaceOverride ?? defaultSurface;
  const tok = SURFACE_MAP[activeSurface];

  // Reset scroll & progress whenever switching articles
  useEffect(() => {
    if (!article) return;
    setReadProgress(0);
    setAaOpen(false);
    setCopiedLink(false);
    setCopiedEmail(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [article?.id]);

  // Lock body scroll & Escape handler
  useEffect(() => {
    if (!article) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (aaOpen) setAaOpen(false);
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [article, aaOpen, onClose]);

  // Close Aa popover on outside click
  useEffect(() => {
    if (!aaOpen) return;
    const onClick = (e: MouseEvent) => {
      if (aaMenuRef.current && !aaMenuRef.current.contains(e.target as Node)) {
        setAaOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [aaOpen]);

  const relatedArticles = useMemo(() => {
    if (!article) return [];
    const sameSpaceOrTopic = allArticles.filter(
      (a) => a.id !== article.id && (a.space === article.space || a.topic === article.topic)
    );
    const fallback = allArticles.filter((a) => a.id !== article.id && !sameSpaceOrTopic.includes(a));
    return [...sameSpaceOrTopic, ...fallback].slice(0, 2);
  }, [article, allArticles]);

  if (!article) return null;

  const { cleanRole, email, initials } = parseAuthorMeta(article.author, article.authorRole);
  const aiQuestions = buildQuickAiQuestions(article);
  const docFeedback = feedbackByDoc[article.id];
  const coverAsset = getWikiCoverAsset(article.id, article.topic);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollHeight - el.clientHeight;
    if (max <= 0) {
      setReadProgress(100);
      return;
    }
    setReadProgress(Math.min(100, Math.max(0, Math.round((el.scrollTop / max) * 100))));
  };

  const scrollToAnchor = (sectionId: string) => {
    const container = scrollRef.current;
    const target = container?.querySelector(`#${sectionId}`) as HTMLElement | null;
    if (container && target) {
      container.scrollTo({ top: Math.max(0, target.offsetTop - 24), behavior: 'smooth' });
    }
  };

  const handleCopyEmail = () => {
    if (!email) return;
    navigator.clipboard?.writeText(email);
    setCopiedEmail(true);
    onNotify(`Đã sao chép email ${email}`);
    window.setTimeout(() => setCopiedEmail(false), 1800);
  };

  const handleCopyArticleLink = () => {
    onCopyLink(article);
    setCopiedLink(true);
    window.setTimeout(() => setCopiedLink(false), 1800);
  };

  const readerVars = {
    '--wr-bg': tok.bg,
    '--wr-surface-2': tok.surface2,
    '--wr-ink': tok.ink,
    '--wr-ink-muted': tok.inkMuted,
    '--wr-ink-subtle': tok.inkSubtle,
    '--wr-border': tok.border,
    '--wr-accent': tok.accent,
    '--wr-accent-soft': tok.accentSoft,
    '--wr-accent-border': tok.accentBorder,
    '--wr-header-bg': tok.headerBg,
    '--wr-font-size': `${FONT_SIZE_PX[fontScale]}px`,
    '--wr-font-family':
      fontFamily === 'serif'
        ? 'Georgia, "Times New Roman", Cambria, serif'
        : 'var(--font-sans)',
  } as React.CSSProperties;

  return (
    <div
      className="wr-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      onClick={onClose}
    >
      <div
        className={`wr-shell ${expanded ? 'expanded' : ''}`}
        data-surface={activeSurface}
        style={readerVars}
        onClick={(e) => e.stopPropagation()}
      >
        {/* 1. Whisper-Quiet Sticky Top Bar + Live Reading Progress Hairline */}
        <header className="wr-topbar">
          <nav className="wr-breadcrumb" aria-label="Vị trí tài liệu">
            <span className="wr-crumb-root">
              <BookOpen size={14} style={{ color: 'var(--wr-accent)' }} />
              iWiki
            </span>
            <ChevronRight size={13} className="wr-crumb-sep" />
            <span className="wr-crumb-space">{article.spaceLabel}</span>
            <ChevronRight size={13} className="wr-crumb-sep hide-mobile" />
            <span className="wr-crumb-topic hide-mobile">{article.topic}</span>
          </nav>

          <div className="wr-top-actions">
            {/* Clean Aa Reading Preferences Popover */}
            <div className="wr-aa-wrap" ref={aaMenuRef}>
              <button
                type="button"
                className={`wr-icon-btn ${aaOpen ? 'active' : ''}`}
                title="Tuỳ chỉnh cỡ chữ & nền đọc"
                aria-expanded={aaOpen}
                onClick={() => setAaOpen((v) => !v)}
              >
                <Type size={15} />
                <span className="wr-icon-label">Aa</span>
              </button>

              {aaOpen && (
                <div className="wr-aa-popover" role="menu">
                  <div className="wr-aa-group">
                    <div className="wr-aa-label">Nền đọc</div>
                    <div className="wr-surface-row">
                      {(['light', 'paper', 'sepia', 'dark'] as ReaderSurface[]).map((sKey) => {
                        const s = SURFACE_MAP[sKey];
                        const isPicked = activeSurface === sKey;
                        return (
                          <button
                            key={sKey}
                            type="button"
                            className={`wr-surface-btn ${isPicked ? 'active' : ''}`}
                            onClick={() => setSurfaceOverride(sKey)}
                          >
                            <span
                              className="wr-surface-dot"
                              style={{ background: s.swatchBg, color: s.swatchFg }}
                            >
                              Aa
                            </span>
                            <span>{s.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="wr-aa-group">
                    <div className="wr-aa-label">Cỡ chữ</div>
                    <div className="wr-seg-row">
                      {[
                        { id: 'sm' as FontScale, label: 'Nhỏ' },
                        { id: 'md' as FontScale, label: 'Vừa' },
                        { id: 'lg' as FontScale, label: 'Lớn' },
                      ].map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className={`wr-seg-btn ${fontScale === opt.id ? 'active' : ''}`}
                          onClick={() => setFontScale(opt.id)}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="wr-aa-group">
                    <div className="wr-aa-label">Kiểu chữ</div>
                    <div className="wr-seg-row">
                      <button
                        type="button"
                        className={`wr-seg-btn ${fontFamily === 'sans' ? 'active' : ''}`}
                        onClick={() => setFontFamily('sans')}
                      >
                        Hiện đại
                      </button>
                      <button
                        type="button"
                        className={`wr-seg-btn ${fontFamily === 'serif' ? 'active' : ''}`}
                        style={{ fontFamily: 'Georgia, serif' }}
                        onClick={() => setFontFamily('serif')}
                      >
                        Tạp chí
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              className={`wr-icon-btn ${isSaved ? 'saved' : ''}`}
              title={isSaved ? 'Bỏ lưu bài viết' : 'Lưu bài viết'}
              onClick={() => onToggleSave(article)}
            >
              <Bookmark size={14.5} fill={isSaved ? 'currentColor' : 'none'} />
              <span className="wr-icon-label hide-mobile">{isSaved ? 'Đã lưu' : 'Lưu'}</span>
            </button>

            <button
              type="button"
              className="wr-icon-btn"
              title="Sao chép đường dẫn bài viết"
              onClick={handleCopyArticleLink}
            >
              {copiedLink ? <Check size={14.5} style={{ color: 'var(--success-fg)' }} /> : <Link2 size={14.5} />}
              <span className="wr-icon-label hide-mobile">{copiedLink ? 'Đã chép' : 'Link'}</span>
            </button>

            <button
              type="button"
              className="wr-icon-btn hide-mobile"
              title={expanded ? 'Thu gọn khung đọc' : 'Mở rộng toàn màn hình'}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? <Minimize2 size={14.5} /> : <Maximize2 size={14.5} />}
            </button>

            <span className="wr-top-divider" aria-hidden="true" />

            <button
              type="button"
              className="wr-close-btn"
              title="Đóng (Esc)"
              aria-label="Đóng bài viết"
              onClick={onClose}
            >
              <X size={17} />
            </button>
          </div>

          {/* 2px Live Reading Progress Hairline */}
          <div className="wr-progress-track" aria-hidden="true">
            <div className="wr-progress-fill" style={{ width: `${readProgress}%` }} />
          </div>
        </header>

        {/* 2. Scrollable Editorial Canvas (Main Article + Quiet Contextual Right Rail) */}
        <div className="wr-scroll" ref={scrollRef} onScroll={handleScroll}>
          <div className="wr-layout">
            {/* Main Editorial Column */}
            <article className="wr-article">
              {/* Top Meta Pills */}
              <div id="wr-sec-overview" className="wr-meta-pills">
                <span className="wr-pill-brand">{article.spaceLabel}</span>
                <span className="wr-pill-soft">{article.topic}</span>
                {article.relevanceLabel && (
                  <span className="wr-pill-soft">{article.relevanceLabel}</span>
                )}
              </div>

              {/* Authoritative Editorial Headline */}
              <h1 className="wr-title">{article.title}</h1>

              {/* Clean Author & Reading Meta Strip */}
              <div className="wr-author-strip">
                <div className="wr-author-left">
                  <span className="wr-author-avatar">{initials}</span>
                  <div style={{ minWidth: 0 }}>
                    <div className="wr-author-name">{article.author}</div>
                    <div className="wr-author-role">{cleanRole || article.spaceLabel}</div>
                  </div>
                </div>

                <div className="wr-author-right">
                  <span className="wr-meta-chip">
                    <Clock size={12.5} /> {article.readMinutes} phút đọc
                  </span>
                  <span className="wr-meta-chip">
                    <Calendar size={12.5} /> {article.updatedAt}
                  </span>
                  {email && (
                    <button
                      type="button"
                      className="wr-email-chip"
                      title="Bấm để sao chép email đầu mối"
                      onClick={handleCopyEmail}
                    >
                      {copiedEmail ? <Check size={12} /> : <Mail size={12} />}
                      <span>{email}</span>
                      {!copiedEmail && <Copy size={11} style={{ opacity: 0.65 }} />}
                    </button>
                  )}
                </div>
              </div>

              {/* Editorial AI Hero Illustration */}
              {coverAsset && (
                <figure className="wr-cover-figure">
                  <div className="wr-cover-frame">
                    <img
                      src={coverAsset.src}
                      alt={coverAsset.alt}
                      className="wr-cover-img"
                    />
                  </div>
                  <figcaption className="wr-cover-caption">
                    <Sparkles size={11.5} style={{ color: 'var(--wr-accent)', flexShrink: 0 }} />
                    <span>{coverAsset.caption}</span>
                  </figcaption>
                </figure>
              )}

              {/* Standfirst / Editorial Lead Summary */}
              <p className="wr-lead">{article.summary}</p>

              {/* Warm Cam iKame Executive Brief (TL;DR 15s) */}
              <section id="wr-sec-tldr" className="wr-tldr-card" aria-label="Tóm tắt ý chính">
                <div className="wr-tldr-head">
                  <span className="wr-tldr-title">
                    <Sparkles size={14} /> Tóm tắt nhanh · Đọc trong 15 giây
                  </span>
                  <span className="wr-tldr-count tabular">{article.takeaways.length} điểm chính</span>
                </div>

                <ol className="wr-tldr-list">
                  {article.takeaways.map((tk, idx) => (
                    <li key={idx} className="wr-tldr-item">
                      <span className="wr-tldr-num tabular">{String(idx + 1).padStart(2, '0')}</span>
                      <span className="wr-tldr-text">{tk}</span>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Main Reading Body */}
              <section id="wr-sec-body" className="wr-body">
                <h2 className="wr-body-heading">Nội dung chi tiết</h2>
                {article.body.map((para, idx) => (
                  <p key={idx} className="wr-paragraph">
                    {para}
                  </p>
                ))}
              </section>

              {/* Helpful Feedback Strip */}
              <section className="wr-feedback-bar" aria-label="Đánh giá mức độ hữu ích">
                <div>
                  <div className="wr-feedback-title">Bài viết này có giải đáp đúng điều bạn cần không?</div>
                  <div className="wr-feedback-sub">
                    Phản hồi của bạn giúp {article.spaceLabel} cập nhật tài liệu iWiki chính xác hơn.
                  </div>
                </div>
                <div className="wr-feedback-actions">
                  <button
                    type="button"
                    className={`wr-fb-btn ${docFeedback === 'up' ? 'active-up' : ''}`}
                    onClick={() => {
                      setFeedbackByDoc((prev) => ({ ...prev, [article.id]: 'up' }));
                      onNotify('Cảm ơn đánh giá của bạn!', 'Tín hiệu hữu ích đã được ghi nhận cho tác giả.');
                    }}
                  >
                    <ThumbsUp size={13.5} /> Hữu ích
                  </button>
                  <button
                    type="button"
                    className={`wr-fb-btn ${docFeedback === 'down' ? 'active-down' : ''}`}
                    onClick={() => {
                      setFeedbackByDoc((prev) => ({ ...prev, [article.id]: 'down' }));
                      onNotify('Đã ghi nhận góp ý cập nhật', `Đầu mối ${article.spaceLabel} sẽ rà soát bổ sung bài viết.`);
                    }}
                  >
                    <ThumbsDown size={13.5} /> Cần cập nhật
                  </button>
                </div>
              </section>

              {/* Related Articles — Seamless Next Reading */}
              {relatedArticles.length > 0 && (
                <section id="wr-sec-related" className="wr-related">
                  <div className="wr-related-head">Đọc tiếp cùng chủ đề</div>
                  <div className="wr-related-grid">
                    {relatedArticles.map((rel) => {
                      const relCover = getWikiCoverAsset(rel.id, rel.topic);
                      return (
                        <button
                          key={rel.id}
                          type="button"
                          className="wr-related-card"
                          onClick={() => onSelectArticle(rel)}
                        >
                          <div className="wr-related-thumb-wrap">
                            <img
                              src={relCover.src}
                              alt={relCover.alt}
                              className="wr-related-thumb"
                              loading="lazy"
                            />
                          </div>
                          <div className="wr-related-body">
                            <div className="wr-related-meta">
                              <span>{rel.spaceLabel}</span>
                              <span>·</span>
                              <span>{rel.readMinutes} phút đọc</span>
                            </div>
                            <div className="wr-related-title">{rel.title}</div>
                            <span className="wr-related-cta">
                              Đọc bài này <ArrowRight size={13} />
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}
            </article>

            {/* Right Quiet Contextual Rail */}
            <aside className="wr-rail" aria-label="Mục lục và Hỏi iWiki AI">
              {/* Quick Outline */}
              <div className="wr-rail-block">
                <div className="wr-rail-label">Trong bài viết này</div>
                <nav className="wr-toc">
                  <button type="button" className="wr-toc-link" onClick={() => scrollToAnchor('wr-sec-overview')}>
                    Tổng quan &amp; Tác giả
                  </button>
                  <button type="button" className="wr-toc-link" onClick={() => scrollToAnchor('wr-sec-tldr')}>
                    Tóm tắt nhanh ({article.takeaways.length} ý)
                  </button>
                  <button type="button" className="wr-toc-link" onClick={() => scrollToAnchor('wr-sec-body')}>
                    Nội dung chi tiết
                  </button>
                  {relatedArticles.length > 0 && (
                    <button type="button" className="wr-toc-link" onClick={() => scrollToAnchor('wr-sec-related')}>
                      Bài viết liên quan
                    </button>
                  )}
                </nav>
              </div>

              {/* Contextual iWiki AI Companion */}
              <div className="wr-rail-ai">
                <div className="wr-rail-ai-head">
                  <Sparkles size={14} style={{ color: 'var(--wr-accent)' }} />
                  <span>Hỏi nhanh iWiki AI</span>
                </div>
                <p className="wr-rail-ai-desc">
                  Hỏi sâu hơn hoặc đối chiếu tình huống cụ thể của bạn từ tài liệu này:
                </p>
                <div className="wr-rail-chips">
                  {aiQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      className="wr-rail-chip"
                      onClick={() => {
                        onClose();
                        onAskAi(q);
                      }}
                    >
                      <span>{q}</span>
                      <ArrowRight size={12} style={{ flexShrink: 0, opacity: 0.7 }} />
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className="wr-rail-ai-cta"
                  onClick={() => {
                    onClose();
                    onAskAi(`Tóm tắt những điểm quan trọng nhất từ bài viết "${article.title}"`);
                  }}
                >
                  <Sparkles size={13.5} /> Mở Trợ lý AI về bài này
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
};
