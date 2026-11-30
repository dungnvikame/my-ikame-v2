import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Bug,
  Calendar,
  CheckCheck,
  CheckCircle2,
  Copy,
  ExternalLink,
  FileCheck2,
  Heart,
  Lightbulb,
  Maximize2,
  MessageSquarePlus,
  RotateCcw,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { AppIconGlyph, Drawer, Modal, RichInlineText } from './UI';
import { ActionProposalCard } from './ActionProposalCard';
import { OFFICIAL_WORKSPACE_APPS, OfficialAppGlyph } from '../lib/workspaceApps';

function getPageContextLabel(pathname: string): { label: string; prompts: string[] } {
  if (pathname.startsWith('/icheck') || pathname.startsWith('/my-requests')) {
    return {
      label: 'Đề xuất & iCheck',
      prompts: ['Số dư phép năm của tôi', 'Xin nghỉ phép ngày thứ 6', 'Đăng ký WFH tuần sau', 'Chính sách nghỉ phép thế nào?'],
    };
  }
  if (pathname.startsWith('/igoal')) {
    return {
      label: 'Mục tiêu iGoal',
      prompts: ['Viết nháp báo cáo tuần 48', 'Check-in OKR tuần 48', 'Quy trình Checkpoint trên iGoal thế nào?'],
    };
  }
  if (pathname.startsWith('/iwiki')) {
    return {
      label: 'Tri thức iWiki',
      prompts: ['Chính sách bảo hiểm iKame 2027', 'Quy định nghỉ phép và bảo lưu phép', 'Soạn nháp bài viết iWiki mới'],
    };
  }
  if (pathname.startsWith('/calendar')) {
    return {
      label: 'Lịch & Phòng họp',
      prompts: ['Đặt phòng họp chiều nay', 'Hôm nay tôi cần làm gì?', 'Sự kiện sắp tới tại iKame'],
    };
  }
  if (pathname.startsWith('/icom')) {
    return {
      label: 'Truyền thông iCom',
      prompts: ['Thông báo nào tôi chưa xác nhận?', 'Sự kiện sắp tới tại iKame', 'Chính sách bảo hiểm iKame 2027'],
    };
  }
  return {
    label: 'Trang chủ My iKame',
    prompts: ['Hôm nay tôi cần làm gì?', 'Xin nghỉ phép ngày thứ 6', 'Chính sách bảo hiểm iKame 2027', 'Viết nháp báo cáo tuần 48'],
  };
}

function getFollowUps(lastText: string): string[] {
  const lower = lastText.toLowerCase();
  if (lower.includes('quỹ phép') || lower.includes('phép năm')) {
    return ['Xin nghỉ phép ngày thứ 6', 'Quy định bảo lưu phép năm thế nào?'];
  }
  if (lower.includes('bảo hiểm') || lower.includes('chính sách')) {
    return ['Thông báo nào tôi chưa xác nhận?', 'Hôm nay tôi cần làm gì?'];
  }
  if (lower.includes('báo cáo tuần') || lower.includes('eks')) {
    return ['Check-in OKR tuần 48', 'Quy trình Checkpoint trên iGoal thế nào?'];
  }
  if (lower.includes('ưu tiên')) {
    return ['Đặt phòng họp chiều nay', 'Số dư phép năm của tôi', 'Viết nháp báo cáo tuần 48'];
  }
  return ['Hôm nay tôi cần làm gì?', 'Đặt phòng họp chiều nay', 'Tạo ticket ITPlatform'];
}

export const NotificationDrawer: React.FC = () => {
  const { notifDrawerOpen, setNotifDrawerOpen, notifications, unreadCount, markNotificationRead, markAllNotificationsRead } =
    useApp();
  const navigate = useNavigate();

  return (
    <Drawer
      open={notifDrawerOpen}
      onClose={() => setNotifDrawerOpen(false)}
      title="Thông báo"
      subtitle={unreadCount > 0 ? `${unreadCount} tin chưa đọc · Hệ sinh thái My iKame` : 'Bạn đã cập nhật toàn bộ thông báo'}
      headerActions={
        <>
          {unreadCount > 0 && (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={markAllNotificationsRead}
              title="Đánh dấu đọc tất cả"
            >
              <CheckCheck size={15} />
            </button>
          )}
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            onClick={() => {
              setNotifDrawerOpen(false);
              navigate('/notifications?tab=settings');
            }}
            title="Cài đặt thông báo"
          >
            <Settings size={15} />
          </button>
        </>
      }
    >
      <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        {notifications.length === 0 ? (
          <div className="empty-state">
            <div className="empty-state-icon">
              <Bell size={20} />
            </div>
            <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>Chưa có thông báo mới</div>
          </div>
        ) : (
          notifications.map((n) => (
            <button
              key={n.id}
              type="button"
              onClick={() => {
                markNotificationRead(n.id);
                setNotifDrawerOpen(false);
                navigate(n.actionRoute);
              }}
              style={{
                width: '100%',
                textAlign: 'left',
                padding: '12px 14px',
                borderRadius: 'var(--r-10)',
                border: `1px solid ${n.priority === 'critical' && !n.read ? 'var(--error-border)' : 'var(--border-primary)'}`,
                background: !n.read
                  ? n.priority === 'critical'
                    ? 'var(--error-bg)'
                    : 'var(--bg-subtle)'
                  : 'var(--bg-surface)',
                display: 'flex',
                flexDirection: 'column',
                gap: 5,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span className="source-chip">{n.source} · {n.eventType}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  {n.timeLabel}
                  {!n.read && (
                    <span
                      style={{
                        width: 7,
                        height: 7,
                        borderRadius: 'var(--r-full)',
                        background: n.priority === 'critical' ? 'var(--error-solid)' : 'var(--brand-primary)',
                      }}
                    />
                  )}
                </span>
              </div>
              <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{n.title}</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>{n.body}</div>
            </button>
          ))
        )}
      </div>
      <div style={{ padding: 12, borderTop: '1px solid var(--border-primary)' }}>
        <button
          type="button"
          className="btn btn-secondary"
          style={{ width: '100%' }}
          onClick={() => {
            setNotifDrawerOpen(false);
            navigate('/notifications');
          }}
        >
          Mở trung tâm thông báo & Bản tin sáng
        </button>
      </div>
    </Drawer>
  );
};

/**
 * Centered Floating AI Spotlight Dialog (replaces cramped right sidebar drawer!)
 * Seamless handoff to full-page Gemini Workspace (/assistant) keeping exact conversation state.
 */
export const QuickAskDrawer: React.FC = () => {
  const {
    quickAskOpen,
    setQuickAskOpen,
    aiMessages,
    sendAiMessage,
    approveAiProposal,
    cancelAiProposal,
    resetAiChat,
    currentPerson,
    lens,
    pushToast,
  } = useApp();

  const [draft, setDraft] = useState('');
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const location = useLocation();

  const pageCtx = getPageContextLabel(location.pathname);
  const firstName = currentPerson.name.split(' ').slice(-1)[0];

  // Auto-focus input when Spotlight opens & close on Escape
  useEffect(() => {
    if (!quickAskOpen) return;
    const t = window.setTimeout(() => inputRef.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickAskOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [quickAskOpen, setQuickAskOpen]);

  // Smooth scroll to bottom on new messages
  useEffect(() => {
    if (quickAskOpen && scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [aiMessages.length, quickAskOpen]);

  if (!quickAskOpen) return null;

  const isFresh = aiMessages.length <= 1;
  const lastAiMsg = [...aiMessages].reverse().find((m) => m.role === 'assistant');
  const followUps = lastAiMsg ? getFollowUps(lastAiMsg.text) : pageCtx.prompts;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    sendAiMessage(draft.trim());
    setDraft('');
  };

  const quickCards =
    lens === 'manager'
      ? [
          { icon: Sun, title: 'Tình hình team tuần này', desc: 'Tóm tắt nhịp làm việc, báo cáo iGoal & nhân sự mới', prompt: 'Tình hình team tuần này' },
          { icon: FileCheck2, title: 'Xem đơn đang chờ duyệt', desc: 'Tổng hợp đề xuất iCheck & ITPlatform cần xử lý', prompt: 'Đơn chờ duyệt' },
          { icon: Calendar, title: 'Đặt phòng họp nhanh', desc: 'Tìm phòng trống theo lịch Google Calendar', prompt: 'Đặt phòng họp chiều nay' },
          { icon: BookOpen, title: 'Tra cứu chính sách P&OD', desc: 'Hỏi quy định bảo hiểm, nghỉ phép trích nguồn iWiki', prompt: 'Chính sách bảo hiểm iKame 2027' },
        ]
      : [
          { icon: Sun, title: 'Tổng hợp việc hôm nay', desc: 'Gom việc ưu tiên, chấm công, lịch họp & tin COM', prompt: 'Hôm nay tôi cần làm gì?' },
          { icon: FileCheck2, title: 'Tạo đơn iCheck / ITPlatform', desc: 'Xin nghỉ phép, WFH, đi muộn hoặc gửi ticket IT', prompt: 'Xin nghỉ phép ngày thứ 6' },
          { icon: BookOpen, title: 'Hỏi đáp tri thức iWiki', desc: 'Tra cứu chính sách phúc lợi, Checkpoint, quy trình', prompt: 'Chính sách bảo hiểm iKame 2027' },
          { icon: Calendar, title: 'Viết nháp báo cáo tuần', desc: 'Tự tổng hợp tiến độ mục tiêu EKS từ iGoal', prompt: 'Viết nháp báo cáo tuần 48' },
        ];

  return (
    <div
      className="gai-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Trợ lý AI My iKame"
      onClick={() => setQuickAskOpen(false)}
    >
      <div className="gai-spotlight" onClick={(e) => e.stopPropagation()}>
        {/* Clean Single-Row Spotlight Header */}
        <header className="gai-spotlight-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
            <span className="gai-brand-mark">
              <img src={ikameMascot} alt="" style={{ width: 20, height: 20, objectFit: 'contain' }} />
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15.5, color: 'var(--text-strong)' }}>
                Trợ lý AI My iKame
              </span>
              <span className="gai-context-chip">
                Đang xem: {pageCtx.label}
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
            {!isFresh && (
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={resetAiChat}
                title="Cuộc trò chuyện mới"
              >
                <RotateCcw size={14} /> Mới
              </button>
            )}
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              title="Mở không gian AI toàn màn hình"
              onClick={() => {
                setQuickAskOpen(false);
                navigate('/assistant');
              }}
            >
              <Maximize2 size={14} /> Toàn màn hình
            </button>
            <button
              type="button"
              className="btn-icon"
              aria-label="Đóng Trợ lý AI"
              onClick={() => setQuickAskOpen(false)}
            >
              <X size={18} />
            </button>
          </div>
        </header>

        {/* Airy Conversation Canvas */}
        <div className="gai-scroll" ref={scrollRef}>
          {isFresh ? (
            <div style={{ margin: 'auto 0', padding: '12px 6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <Sparkles size={20} style={{ color: 'var(--brand-primary-fg)' }} />
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
                  Kết nối iCheck · iGoal · iWiki · ITPlatform · Google Calendar
                </span>
              </div>
              <h2 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)', fontSize: 25, fontWeight: 600, letterSpacing: '-0.02em', color: 'var(--text-strong)' }}>
                Chào {firstName}, mình giúp gì cho bạn lúc này?
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                Hỏi tự nhiên bằng tiếng Việt — mình trả lời kèm nguồn iWiki và luôn chờ bạn xác nhận trước khi gửi đơn.
              </p>

              <div className="gai-starter-grid">
                {quickCards.map((c) => {
                  const Icon = c.icon;
                  return (
                    <button
                      key={c.title}
                      type="button"
                      className="gai-starter-card"
                      onClick={() => sendAiMessage(c.prompt)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        <Icon size={17} style={{ color: 'var(--brand-primary-fg)' }} />
                        <ArrowRight size={14} style={{ color: 'var(--text-tertiary)' }} />
                      </div>
                      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{c.title}</div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>{c.desc}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            aiMessages.map((m, idx) => {
              const isLast = idx === aiMessages.length - 1;
              if (m.role === 'user') {
                return (
                  <div key={m.id} className="gai-msg-user">
                    {m.text}
                  </div>
                );
              }
              return (
                <div key={m.id} className="gai-msg-ai">
                  <span className="gai-ai-avatar">
                    <Sparkles size={15} />
                  </span>
                  <div className="gai-ai-content">
                    <RichInlineText text={m.text} />

                    {m.todayItems && m.todayItems.length > 0 && (
                      <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                        {m.todayItems.map((it) => (
                          <div
                            key={it.id}
                            style={{
                              padding: '10px 14px',
                              borderRadius: 14,
                              background: 'var(--bg-subtle)',
                              border: '1px solid var(--border-primary)',
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              gap: 12,
                            }}
                          >
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{it.title}</div>
                              <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                                {it.source} · {it.urgencyLabel}
                              </div>
                            </div>
                            {it.actionRoute && (
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => {
                                  setQuickAskOpen(false);
                                  navigate(it.actionRoute!);
                                }}
                              >
                                {it.actionLabel}
                              </button>
                            )}
                          </div>
                        ))}
                      </div>
                    )}

                    {m.actionProposal && (
                      <ActionProposalCard
                        proposal={m.actionProposal}
                        onApprove={(fields) => approveAiProposal(m.id, fields)}
                        onCancel={() => cancelAiProposal(m.id)}
                      />
                    )}

                    <div className="gai-sources">
                      {m.sources?.map((src) => (
                        <span key={src} className="gai-source-link">
                          {src}
                        </span>
                      ))}
                      <button
                        type="button"
                        className="btn-icon"
                        style={{ width: 28, height: 28 }}
                        title="Sao chép câu trả lời"
                        onClick={() => {
                          navigator.clipboard?.writeText(m.text.replace(/\*\*/g, ''));
                          pushToast({ title: 'Đã sao chép nội dung', tone: 'info' });
                        }}
                      >
                        <Copy size={13} />
                      </button>
                    </div>

                    {isLast && (
                      <div className="gai-followups">
                        {followUps.map((f) => (
                          <button
                            key={f}
                            type="button"
                            className="gai-followup-btn"
                            onClick={() => sendAiMessage(f)}
                          >
                            <Sparkles size={12} style={{ color: 'var(--brand-primary-fg)' }} />
                            <span>{f}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Clean Gemini Pill Composer */}
        <div className="gai-composer-wrap">
          <form onSubmit={handleSend} className="gai-composer-shell">
            <input
              ref={inputRef}
              className="gai-composer-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Hỏi chính sách trên iWiki, tổng hợp việc hôm nay hoặc tạo đơn iCheck..."
            />
            <button
              type="submit"
              className="gai-send-btn"
              disabled={!draft.trim()}
              aria-label="Gửi câu hỏi"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export const SsoHandoffModal: React.FC = () => {
  const { handoffApp, closeHandoff, currentPerson, pushToast } = useApp();
  if (!handoffApp) return null;

  return (
    <Modal
      open={Boolean(handoffApp)}
      onClose={closeHandoff}
      title={`Mở ${handoffApp.name} bằng tài khoản iKame`}
      subtitle="Đăng nhập một lần (SSO) — chuyển trực tiếp sang hệ thống chuyên sâu"
      maxWidth={460}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={closeHandoff}>
            Đóng
          </button>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => {
              pushToast({
                title: `Đang mở ${handoffApp.name} với tài khoản ${currentPerson.email}`,
                tone: 'success',
              });
              closeHandoff();
            }}
          >
            Tiếp tục sang {handoffApp.name} <ExternalLink size={14} />
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
        {(() => {
          const official = OFFICIAL_WORKSPACE_APPS.find((a) => a.id === handoffApp.id);
          if (official) {
            return (
              <span className="m3-logo-tile" style={{ width: 50, height: 50, borderRadius: 14 }}>
                <OfficialAppGlyph brandId={official.brandId} size={35} />
              </span>
            );
          }
          return (
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 'var(--r-12)',
                background: handoffApp.accentBg,
                color: handoffApp.accentFg,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <AppIconGlyph iconKey={handoffApp.iconKey} size={22} />
            </div>
          );
        })()}
        <div>
          <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15.5, color: 'var(--text-strong)' }}>{handoffApp.name}</div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>{handoffApp.shortDesc}</div>
        </div>
      </div>

      <div className="card-sunk" style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ color: 'var(--text-secondary)' }}>Tài khoản đăng nhập</span>
          <span style={{ fontWeight: 600, color: 'var(--success-fg)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <ShieldCheck size={14} /> {currentPerson.email}
          </span>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ color: 'var(--text-secondary)' }}>Địa chỉ hệ thống</span>
          <code style={{ fontSize: 12 }}>{handoffApp.ssoUrl}</code>
        </div>
      </div>
    </Modal>
  );
};

interface ReleaseEntry {
  version: string;
  date: string;
  latest?: boolean;
  items: {
    tag: 'Mới' | 'AI' | 'Cải tiến';
    title: string;
    desc: string;
    to?: string;
    cta?: string;
  }[];
}

const RELEASE_NOTES: ReleaseEntry[] = [
  {
    version: 'Phiên bản 2.4',
    date: '29/11/2026',
    latest: true,
    items: [
      {
        tag: 'AI',
        title: 'Trợ lý AI toàn màn hình với bảng thao tác trực tiếp',
        desc: 'Tự động thu gọn menu bên trái và mở bảng thao tác ngay cạnh khung chat cho đơn iCheck, phòng họp Calendar, báo cáo tuần iGoal và trích dẫn iWiki.',
        to: '/assistant',
        cta: 'Mở Trợ lý AI',
      },
      {
        tag: 'Mới',
        title: 'Không gian riêng cho từng Câu lạc bộ trên iCom',
        desc: 'Mỗi CLB nay có tường sinh hoạt, lịch buổi tập sắp tới, ảnh kỷ niệm và nút giữ chỗ 1 chạm riêng biệt.',
        to: '/icom/clubs',
        cta: 'Khám phá CLB',
      },
      {
        tag: 'Cải tiến',
        title: 'Trang Tổng quan & 5 trang Hướng dẫn kết nối sâu tới iWiki',
        desc: 'Cập nhật khu vực giới thiệu AI trực quan cùng hệ thống trang con dẫn thẳng tới các bài guideline gốc trên iWiki.',
        to: '/support',
        cta: 'Xem Tổng quan',
      },
    ],
  },
  {
    version: 'Phiên bản 2.3',
    date: '20/11/2026',
    items: [
      {
        tag: 'Mới',
        title: 'iKame Feed đa định dạng & Sinh nhật · Kỷ niệm trên Trang chủ',
        desc: 'Hỗ trợ bài viết kèm ảnh, album, video recap, bình chọn Poll và thẻ chúc mừng sinh nhật – kỷ niệm đồng đội gọn gàng.',
        to: '/icom/feed',
        cta: 'Mở iKame Feed',
      },
      {
        tag: 'Cải tiến',
        title: 'Đề xuất hợp nhất & Tìm phòng họp trống thông minh',
        desc: 'Gộp đơn nghỉ phép, WFH, ticket ITPlatform và đặt phòng họp kèm thanh khung giờ trống 09:00–17:00 vào cùng một luồng.',
        to: '/my-requests',
        cta: 'Mở Đề xuất',
      },
    ],
  },
  {
    version: 'Phiên bản 2.2',
    date: '08/11/2026',
    items: [
      {
        tag: 'Cải tiến',
        title: 'Thanh ứng dụng Topbar cá nhân hoá & iWiki AI 3 chế độ',
        desc: 'Ghim tối đa 4 ứng dụng hay dùng lên Topbar và tra cứu iWiki AI theo 3 chế độ Nhanh · Tư duy · Pro.',
        to: '/iwiki/ai',
        cta: 'Thử iWiki AI',
      },
    ],
  },
];

export const WhatsNewModal: React.FC = () => {
  const { whatsNewOpen, setWhatsNewOpen, setFeedbackOpen } = useApp();
  const navigate = useNavigate();

  return (
    <Modal
      open={whatsNewOpen}
      onClose={() => setWhatsNewOpen(false)}
      title="Có gì mới trên My iKame"
      subtitle="Nhật ký cập nhật sản phẩm từ đội ngũ BM Platform"
      maxWidth={640}
      footer={
        <>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => {
              setWhatsNewOpen(false);
              setFeedbackOpen(true);
            }}
          >
            <MessageSquarePlus size={14} /> Góp ý cho bản tiếp theo
          </button>
          <button type="button" className="btn btn-primary" onClick={() => setWhatsNewOpen(false)}>
            Đã hiểu
          </button>
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
        {RELEASE_NOTES.map((rel) => (
          <div key={rel.version} className="wn-release-block">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: 15, color: 'var(--text-strong)' }}>
                {rel.version}
              </strong>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>· {rel.date}</span>
              {rel.latest && (
                <span className="badge badge-info" style={{ height: 20, fontSize: 11 }}>
                  Mới nhất
                </span>
              )}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {rel.items.map((item) => (
                <div key={item.title} className="wn-item-row">
                  <span
                    className={`wn-tag-pill ${
                      item.tag === 'AI' ? 'ai' : item.tag === 'Mới' ? 'new' : 'imp'
                    }`}
                  >
                    {item.tag}
                  </span>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5, marginTop: 2 }}>
                      {item.desc}
                    </div>
                    {item.to && item.cta && (
                      <button
                        type="button"
                        className="gprod-link-open"
                        style={{
                          marginTop: 6,
                          fontSize: 12.5,
                          border: 'none',
                          background: 'transparent',
                          padding: 0,
                          cursor: 'pointer',
                        }}
                        onClick={() => {
                          setWhatsNewOpen(false);
                          navigate(item.to!);
                        }}
                      >
                        {item.cta} <ArrowRight size={12.5} />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Modal>
  );
};

interface SubmittedFeedback {
  id: string;
  category: string;
  pageLabel: string;
  content: string;
  rating: number;
  createdAt: string;
}

const FEEDBACK_STORAGE_KEY = 'my-ikame-product-feedback-v1';

export const ProductFeedbackModal: React.FC = () => {
  const { feedbackOpen, setFeedbackOpen, currentPerson, pushToast } = useApp();
  const location = useLocation();
  const pageCtx = getPageContextLabel(location.pathname);

  const [category, setCategory] = useState<'idea' | 'ux' | 'bug' | 'praise'>('idea');
  const [rating, setRating] = useState<number>(5);
  const [content, setContent] = useState('');
  const [allowSlackContact, setAllowSlackContact] = useState(true);
  const [submittedList, setSubmittedList] = useState<SubmittedFeedback[]>(() => {
    try {
      const raw = localStorage.getItem(FEEDBACK_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const categories = [
    { id: 'idea' as const, label: 'Ý tưởng mới', icon: Lightbulb },
    { id: 'ux' as const, label: 'Cải thiện trải nghiệm', icon: Sparkles },
    { id: 'bug' as const, label: 'Báo lỗi hiển thị', icon: Bug },
    { id: 'praise' as const, label: 'Khen ngợi team', icon: Heart },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = content.trim();
    if (!clean) return;
    const catLabel = categories.find((c) => c.id === category)?.label || 'Góp ý';
    const receipt = `FB-${Math.floor(1000 + Math.random() * 8999)}`;
    const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    const entry: SubmittedFeedback = {
      id: receipt,
      category: catLabel,
      pageLabel: pageCtx.label,
      content: clean,
      rating,
      createdAt: `Hôm nay · ${nowStr}`,
    };
    const next = [entry, ...submittedList].slice(0, 6);
    setSubmittedList(next);
    try {
      localStorage.setItem(FEEDBACK_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
    pushToast({
      title: `Đã gửi góp ý (${receipt}) tới team My iKame`,
      description: allowSlackContact
        ? `Cảm ơn ${currentPerson.name.split(' ').slice(-1)[0]}! Team BM Platform sẽ phản hồi bạn qua Slack.`
        : 'Cảm ơn bạn đã đóng góp để My iKame tốt hơn mỗi ngày.',
      tone: 'success',
    });
    setContent('');
    setFeedbackOpen(false);
  };

  return (
    <Modal
      open={feedbackOpen}
      onClose={() => setFeedbackOpen(false)}
      title="Góp ý cải tiến My iKame"
      subtitle="Mọi góp ý của bạn được gửi thẳng tới đội ngũ sản phẩm BM Platform"
      maxWidth={540}
      footer={
        <>
          <button type="button" className="btn btn-secondary" onClick={() => setFeedbackOpen(false)}>
            Huỷ
          </button>
          <button
            type="submit"
            form="product-feedback-form"
            className="btn btn-primary"
            disabled={!content.trim()}
          >
            <Send size={14} /> Gửi góp ý
          </button>
        </>
      }
    >
      <form id="product-feedback-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 15 }}>
        {/* Auto-detected current screen context */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            padding: '9px 13px',
            borderRadius: 12,
            background: 'var(--bg-subtle)',
            border: '1px solid var(--border-subtle)',
            fontSize: 12.5,
          }}
        >
          <span style={{ color: 'var(--text-secondary)' }}>Trang đang trải nghiệm</span>
          <strong style={{ color: 'var(--text-strong)' }}>{pageCtx.label}</strong>
        </div>

        {/* Category Pills */}
        <div>
          <label className="field-label">Bạn muốn góp ý về điều gì?</label>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, minmax(0, 1fr))', gap: 8 }}>
            {categories.map((cat) => {
              const Icon = cat.icon;
              const active = category === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategory(cat.id)}
                  className={`fb-cat-card ${active ? 'active' : ''}`}
                >
                  <Icon size={15} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Quick 1-5 Experience Rating */}
        <div>
          <label className="field-label">Mức độ hài lòng hiện tại của bạn</label>
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { val: 1, label: '1 · Chưa ổn' },
              { val: 2, label: '2' },
              { val: 3, label: '3 · Ổn' },
              { val: 4, label: '4' },
              { val: 5, label: '5 · Rất thích' },
            ].map((r) => (
              <button
                key={r.val}
                type="button"
                className={`gfeed-format-chip ${rating === r.val ? 'active' : ''}`}
                style={{ flex: r.val === 1 || r.val === 5 ? 1.4 : 1, justifyContent: 'center', height: 32, fontSize: 12 }}
                onClick={() => setRating(r.val)}
              >
                {r.label}
              </button>
            ))}
          </div>
        </div>

        {/* Feedback Textarea */}
        <div>
          <label className="field-label">Chi tiết góp ý hoặc đề xuất</label>
          <textarea
            className="textarea"
            rows={4}
            required
            autoFocus
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Ví dụ: Mình muốn thêm lọc theo phòng ban ở lịch họp, hoặc nút tạo đơn WFH có sẵn gợi ý ngày thứ 2..."
          />
        </div>

        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-secondary)', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={allowSlackContact}
            onChange={(e) => setAllowSlackContact(e.target.checked)}
          />
          <span>Cho phép team BM Platform nhắn trao đổi thêm qua Slack ({currentPerson.slack})</span>
        </label>

        {submittedList.length > 0 && (
          <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 6 }}>
            <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              Góp ý gần đây của bạn ({submittedList.length})
            </div>
            {submittedList.slice(0, 2).map((item) => (
              <div
                key={item.id}
                style={{
                  padding: '8px 11px',
                  borderRadius: 10,
                  background: 'var(--bg-subtle)',
                  fontSize: 12,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {item.category} · {item.content}
                  </div>
                  <div style={{ color: 'var(--text-tertiary)', marginTop: 1 }}>
                    {item.id} · {item.pageLabel} · {item.createdAt}
                  </div>
                </div>
                <span style={{ color: 'var(--success-fg)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 4, flexShrink: 0 }}>
                  <CheckCircle2 size={12} /> Đã nhận
                </span>
              </div>
            ))}
          </div>
        )}
      </form>
    </Modal>
  );
};
