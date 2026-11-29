import React, { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bell,
  BookOpen,
  Calendar,
  CheckCheck,
  Copy,
  ExternalLink,
  FileCheck2,
  Maximize2,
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
