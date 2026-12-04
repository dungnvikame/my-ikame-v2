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
  Pin,
  RotateCcw,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Sun,
  ThumbsDown,
  ThumbsUp,
  X,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { AppIconGlyph, Avatar, Drawer, Modal, RichInlineText } from './UI';
import {
  ActionProposalCard,
  AiClarificationChips,
  AiMultiStepPlanCard,
  AiStepsCollapsible,
  AiThinkingBanner,
} from './ActionProposalCard';
import {
  CustomAppGlyph,
  OFFICIAL_WORKSPACE_APPS,
  OfficialAppGlyph,
  PRESET_COLORS,
} from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';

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
      label: 'Truyền thông iNews',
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
    aiThinking,
    stopAiThinking,
    sendAiMessage,
    approveAiProposal,
    cancelAiProposal,
    withdrawAiProposal,
    rateAiMessage,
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

  // Smooth scroll to bottom on new messages or thinking updates
  useEffect(() => {
    if (quickAskOpen && scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [aiMessages.length, aiThinking.active, quickAskOpen]);

  if (!quickAskOpen) return null;

  const isFresh = aiMessages.length <= 1 && !aiThinking.active;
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
              <>
                {aiMessages.map((m, idx) => {
                  const isLast = idx === aiMessages.length - 1;
                  if (m.role === 'user') {
                    return (
                      <div key={m.id} className="gai-msg-user">
                        {m.text}
                      </div>
                    );
                  }
                  const isHeavyDoc =
                    m.text.toLowerCase().includes('bản nháp báo cáo tuần') ||
                    m.actionProposal?.server === 'Google Calendar';
                  return (
                    <div key={m.id} className="gai-msg-ai">
                      <span className="gai-ai-avatar">
                        <Sparkles size={15} />
                      </span>
                      <div className="gai-ai-content">
                        {m.steps && m.steps.length > 0 && (
                          <AiStepsCollapsible steps={m.steps} durationLabel={m.durationLabel} />
                        )}

                        <RichInlineText text={m.text} />

                        {m.multiStepPlan && m.multiStepPlan.length > 0 && (
                          <AiMultiStepPlanCard plan={m.multiStepPlan} />
                        )}

                        {m.clarification && (
                          <AiClarificationChips
                            clarification={m.clarification}
                            onSelect={(p) => sendAiMessage(p)}
                          />
                        )}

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
                            onWithdraw={() => withdrawAiProposal(m.id)}
                            onTriggerPrompt={(p) => sendAiMessage(p)}
                            onNavigateClose={() => setQuickAskOpen(false)}
                          />
                        )}

                        {isHeavyDoc && (
                          <div style={{ marginTop: 10 }}>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              onClick={() => {
                                setQuickAskOpen(false);
                                navigate('/assistant');
                              }}
                            >
                              <Maximize2 size={13} /> Mở không gian chỉnh sửa đầy đủ <ArrowRight size={13} />
                            </button>
                          </div>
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
                          <button
                            type="button"
                            className="btn-icon"
                            style={{
                              width: 28,
                              height: 28,
                              color: m.feedback === 'up' ? 'var(--success-fg)' : undefined,
                              background: m.feedback === 'up' ? 'var(--success-bg)' : undefined,
                            }}
                            title="Hữu ích"
                            onClick={() => rateAiMessage(m.id, 'up')}
                          >
                            <ThumbsUp size={12.5} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{
                              width: 28,
                              height: 28,
                              color: m.feedback === 'down' ? 'var(--error-fg)' : undefined,
                              background: m.feedback === 'down' ? 'var(--error-bg)' : undefined,
                            }}
                            title="Chưa chính xác"
                            onClick={() => rateAiMessage(m.id, 'down')}
                          >
                            <ThumbsDown size={12.5} />
                          </button>
                        </div>

                        {isLast && !aiThinking.active && !m.clarification && (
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
                })}

                {aiThinking.active && (
                  <AiThinkingBanner steps={aiThinking.steps} onStop={stopAiThinking} />
                )}
              </>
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

const QUICKLINK_HIGHLIGHTS: Record<string, string[]> = {
  'app-itplatform': [
    'Gửi yêu cầu cấp máy, nâng cấp thiết bị, cấp quyền tài khoản tập trung 1 nơi',
    'Theo dõi trạng thái xử lý theo từng bước cùng đội ngũ IT & Vận hành',
    'Đồng bộ trực tiếp vào mục Đề xuất của tôi trên My iKame',
  ],
  'app-irefer': [
    'Giới thiệu ứng viên phù hợp cho các vị trí Hot Jobs đang tuyển tại iKame',
    'Theo dõi minh bạch tiến trình phỏng vấn & hạng thưởng Đại sứ góp lửa',
    'Nhận thông báo tự động khi ứng viên vượt qua các vòng đánh giá',
  ],
  'app-ifinance': [
    'Tạo và xử lý đề nghị thanh toán chi phí chuẩn quy trình Finance & Accounting',
    'Phiên bản nâng cấp ra mắt ngày 13/11/2026 tại ifinance.ikameglobal.com',
    'Đăng nhập đồng bộ SSO cùng tài khoản iKame Workspace của bạn',
  ],
  'app-ihiring': [
    'Quản lý nghiệp vụ tuyển dụng, JD & hồ sơ ứng viên tập trung cùng đội ngũ TA',
    'Hỗ trợ đánh giá ứng viên qua các vòng phỏng vấn và phối hợp chốt Offer',
    'Đồng bộ quy trình tuyển dụng dành cho Hiring Manager & TA',
  ],
  'app-hris': [
    'Quản trị thông tin nhân sự gốc, cập nhật hồ sơ cá nhân & dữ liệu C&B',
    'Bảo vệ thông tin nhạy cảm bằng lớp xác thực riêng ngay trên My iKame',
    'Đồng bộ tự động phân quyền & dữ liệu nền cho toàn bộ hệ sinh thái',
  ],
  'capp-imarket': [
    'Chợ online nội bộ do team DEV iKame Apps (Chung Hoàng Anh, Thọ, Duy Vương Văn, CườngNV) phát triển',
    'Mua bán, thanh lý đồ cũ, đặc sản, handmade và tạo shop riêng — đăng nhập bằng email công ty',
    'Ra mắt 06/10/2026, thay thế việc đăng mua bán trên #ikame-global (kết nối kênh #ikame-market)',
  ],
  'capp-ikamera': [
    'AI Agent hỗ trợ nhà sản xuất phim iKame sau 2 tháng R&D của AI App Team (công bố 09/11/2026)',
    'Hỗ trợ từ phim ngắn đến tác phẩm dài, liên tục tối ưu sản xuất quy mô lớn',
    'Đang trong giai đoạn R&D và sản xuất thử nghiệm nội bộ',
  ],
  'capp-nms': [
    'Hệ thống quản lý & tạo campaign dữ liệu real-time do Platform – BS Team phát triển',
    '100% team UA đã chuyển sang tạo campaign trực tiếp trên NMS thay thao tác thủ công trên Meta',
    'Chuẩn hoá quy trình vận hành quảng cáo tập trung tại iKame',
  ],
  'capp-bi-platform': [
    'Dashboard tập trung do Data Team xây dựng với phân quyền dữ liệu theo đơn vị',
    'Proactive Insight tự phát hiện biến động bất thường và gợi ý hành động',
    'Explorer cho phép khám phá dữ liệu không cần viết code & phân nhóm Segmentation',
  ],
  'capp-iqa-triage': [
    'AI học trực tiếp từ bộ test case có sẵn để tự động mở rộng các case tương tự',
    'Tích hợp Auto Click hoạt động ổn định giúp tester và BE phối hợp kiểm thử nhanh hơn',
    'Phát triển và duy trì bởi Platform – BS Team',
  ],
  'capp-ai-prompts': [
    'Thư viện mẫu prompt AI giúp viết báo cáo tuần, review tài liệu và tóm tắt họp nhanh',
    'Áp dụng ngay nguyên tắc bảo mật IT: không dán API key, secret token, file .env hay PII',
    'Chia sẻ mở cho toàn bộ iKamers ghim lên Topbar dùng mỗi ngày',
  ],
  'capp-mentors-day-app': [
    'Mini-app xây bằng Google Apps Script để gửi lời tri ân tới Mentor, Trainer và đồng đội',
    'Phục vụ sự kiện Mentor’s Day 20/11/2026 tại sân khấu tầng 9 PeakView',
    'Đợt gửi lời tri ân năm 2026 đã chốt lúc 12:00 ngày 20/11/2026 (lưu trữ tham khảo)',
  ],
};

export const SsoHandoffModal: React.FC = () => {
  const {
    handoffApp,
    closeHandoff,
    currentPerson,
    people,
    customApps,
    pinnedAppIds,
    pinnedAppsByPerson,
    togglePinApp,
    topbarPinnedIds,
    maxTopbarPins,
    toggleTopbarPin,
    pushToast,
  } = useApp();
  const navigate = useNavigate();

  if (!handoffApp) return null;

  const official = OFFICIAL_WORKSPACE_APPS.find((a) => a.id === handoffApp.id);
  const custom = customApps.find((c) => c.id === handoffApp.id);
  const maker = custom ? people.find((p) => p.id === custom.createdBy) : undefined;
  const media = official ? PRODUCT_MEDIA[official.brandId] : undefined;

  const baseStars = official?.baseStars ?? custom?.baseStars ?? 24;
  let extraStars = 0;
  for (const list of Object.values(pinnedAppsByPerson)) {
    if (list.includes(handoffApp.id)) extraStars++;
  }
  const starCount = baseStars + extraStars;
  const isStarred = pinnedAppIds.includes(handoffApp.id);
  const isTopbarPinned = topbarPinnedIds.includes(handoffApp.id);

  const auraBg = official
    ? official.auraSoft
    : custom
      ? PRESET_COLORS[custom.presetColor].auraSoft
      : 'radial-gradient(260px 120px at 85% 0%, rgba(247, 98, 38, 0.16), transparent 72%)';

  const highlights = QUICKLINK_HIGHLIGHTS[handoffApp.id] || [
    handoffApp.shortDesc,
    'Ghim thành Quick Link trên thanh Topbar để mở nhanh từ bất kỳ màn hình nào',
    'Tự động giữ kết nối an toàn với tài khoản iKame Workspace của bạn',
  ];

  const shortHost = (handoffApp.ssoUrl || 'my.ikame.vn').replace(/^https?:\/\//, '').split('/')[0];

  return (
    <Modal
      open={Boolean(handoffApp)}
      onClose={closeHandoff}
      title={official ? 'Xem trước hệ thống iKame' : 'Xem trước Quick Link'}
      maxWidth={560}
      footer={
        <div style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <ShieldCheck size={14} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
            <span>SSO · {currentPerson.email}</span>
          </span>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            {official && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  closeHandoff();
                  navigate(`/product/${official.brandId}`);
                }}
              >
                Xem chi tiết
              </button>
            )}
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                pushToast({
                  title: `Đang mở ${handoffApp.name}`,
                  description: `Đã tự động xác thực bằng tài khoản ${currentPerson.email}`,
                  tone: 'success',
                });
                closeHandoff();
              }}
            >
              Mở ngay {handoffApp.name} <ExternalLink size={14} />
            </button>
          </div>
        </div>
      }
    >
      <div className="ql-preview-sheet">
        {/* 1. Branded Visual Header */}
        <div className="ql-preview-hero" style={{ backgroundImage: auraBg }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0, flex: 1 }}>
            {official ? (
              <span className="m3-logo-tile" style={{ width: 56, height: 56, borderRadius: 16, flexShrink: 0 }}>
                <OfficialAppGlyph brandId={official.brandId} size={38} />
              </span>
            ) : custom ? (
              <CustomAppGlyph app={custom} size={56} />
            ) : (
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 16,
                  background: handoffApp.accentBg,
                  color: handoffApp.accentFg,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <AppIconGlyph iconKey={handoffApp.iconKey} size={24} />
              </div>
            )}

            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.2 }}>
                  {handoffApp.name}
                </h2>
                {custom?.builtWithAI && <span className="gapp-ai-tag">AI</span>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap', marginTop: 5 }}>
                <span className="ql-meta-pill">
                  {official ? 'Đồng bộ SSO' : 'Quick Link'} · {handoffApp.category}
                </span>
                {custom?.impactTag && (
                  <span className="ql-impact-pill">
                    <Sparkles size={11} /> {custom.impactTag}
                  </span>
                )}
              </div>
            </div>
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
            <button
              type="button"
              className={`m3-pin-btn ${isTopbarPinned ? 'pinned' : ''}`}
              title={
                isTopbarPinned
                  ? 'Gỡ khỏi thanh Topbar'
                  : `Ghim lên thanh Topbar (${topbarPinnedIds.length}/${maxTopbarPins})`
              }
              onClick={() => toggleTopbarPin(handoffApp.id, handoffApp.name)}
            >
              <Pin size={13} fill={isTopbarPinned ? 'currentColor' : 'none'} />
            </button>
            <button
              type="button"
              className={`m3-star-pill ${isStarred ? 'starred' : ''}`}
              onClick={() => togglePinApp(handoffApp.id, handoffApp.name)}
            >
              <Star size={12} fill={isStarred ? 'currentColor' : 'none'} />
              <span>{starCount}</span>
            </button>
          </div>
        </div>

        {/* 2. Real Visual Preview Frame (Screenshot for Official SSO Apps, Crisp Impact Card for Community Quick Links) */}
        {media ? (
          <div className="ql-preview-browser">
            <div className="gp-browser-chrome" aria-hidden="true">
              <span />
              <span />
              <span />
              <div className="gp-browser-url">{shortHost}</div>
            </div>
            <img src={media.heroImage} alt={handoffApp.name} className="ql-preview-shot" />
          </div>
        ) : (
          <div className="ql-maker-showcase">
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: 'var(--text-primary)' }}>
              {handoffApp.shortDesc}
            </p>
            <div className="ql-maker-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, minWidth: 0 }}>
                {maker && <Avatar person={maker} size={28} />}
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                    {custom ? custom.createdByName : 'Đội ngũ iKame'}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>
                    {maker ? `${maker.title} · ` : ''}Cập nhật {custom?.createdAt || 'gần đây'}
                  </div>
                </div>
              </div>
              <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', fontFamily: 'var(--font-mono, monospace)' }}>
                {shortHost}
              </span>
            </div>
          </div>
        )}

        {/* 3. Exciting "What You Can Do" Highlights */}
        <div className="ql-highlights">
          <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
            Điểm nổi bật khi sử dụng
          </div>
          <ul className="ql-highlights-list">
            {highlights.map((item) => (
              <li key={item}>
                <CheckCircle2 size={14} style={{ color: 'var(--success-fg)', flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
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
    version: 'Phiên bản 2.5',
    date: '04/12/2026',
    latest: true,
    items: [
      {
        tag: 'Mới',
        title: 'Hỗ trợ & Cẩm nang 2 tầng dễ hiểu cho người mới',
        desc: 'Tái cấu trúc 4 mảng Mục tiêu, Tri thức, Học tập & phát triển, Chính sách & phúc lợi với bức tranh tổng thể 4 bước và các trang bài viết chi tiết theo từng câu hỏi thực tế; giữ nguyên trang Tổng quan My iKame gốc.',
        to: '/support',
        cta: 'Mở Hỗ trợ & Cẩm nang',
      },
      {
        tag: 'Cải tiến',
        title: 'Trang chủ Quiet Hub mở rộng & Mục Khám phá My iKame',
        desc: 'Mở rộng không gian hiển thị Trang chủ, thêm 3 thẻ định hướng cho giai đoạn đầu public, tối ưu Sidebar 4 mục cốt lõi và đưa Hành trình 60 ngày lên Topbar.',
        to: '/home',
        cta: 'Xem Trang chủ',
      },
      {
        tag: 'Mới',
        title: 'Bộ chuyển đổi 4 Phase phát hành (P1 → P4)',
        desc: 'Hỗ trợ xem trước và kiểm thử trực tiếp từng giai đoạn ra mắt từ Core Workplace Suite (P1) đến Tri thức (P2), AI & COM (P3) và Manager Suite (P4).',
        to: '/my-tasks',
        cta: 'Xem Việc cần bạn xử lý',
      },
    ],
  },
  {
    version: 'Phiên bản 2.4',
    date: '29/11/2026',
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
        title: 'Không gian riêng cho từng Câu lạc bộ trên iNews',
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
