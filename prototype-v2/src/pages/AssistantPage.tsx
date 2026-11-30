import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Copy,
  FileCheck2,
  FileText,
  Flame,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  PanelRightOpen,
  Plus,
  Send,
  Sparkles,
  Sun,
  Target,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { AiCanvasPane, CanvasDescriptor, detectCanvasFromMessage } from '../components/AiCanvasPane';
import { RichInlineText } from '../components/UI';

const SAVED_THREADS = [
  { id: 'hist-1', title: 'Xin nghỉ phép ngày thứ 6', meta: 'iCheck · Form Canvas', prompt: 'Xin nghỉ phép ngày thứ 6' },
  { id: 'hist-2', title: 'Viết nháp báo cáo tuần 48', meta: 'iGoal · Trình soạn thảo', prompt: 'Viết nháp báo cáo tuần 48' },
  { id: 'hist-3', title: 'Đặt phòng họp chiều nay', meta: 'Calendar · Tìm phòng', prompt: 'Đặt phòng họp chiều nay' },
  { id: 'hist-4', title: 'Tổng hợp việc hôm nay', meta: 'Bảng ưu tiên · 27/11', prompt: 'Hôm nay tôi cần làm gì?' },
  { id: 'hist-5', title: 'Chính sách bảo hiểm 2027', meta: 'iWiki · Trích dẫn', prompt: 'Chính sách bảo hiểm iKame 2027' },
];

const CONNECTED_TOOLS: { brandId: 'icheck' | 'igoal' | 'iwiki' | 'icom' | 'itplatform' | 'hris'; label: string }[] = [
  { brandId: 'icheck', label: 'iCheck' },
  { brandId: 'igoal', label: 'iGoal' },
  { brandId: 'iwiki', label: 'iWiki' },
  { brandId: 'icom', label: 'iCom' },
  { brandId: 'itplatform', label: 'ITPlatform' },
  { brandId: 'hris', label: 'HRIS' },
];

function getFollowUpChips(lastText: string, hasCanvas: boolean): string[] {
  const lower = lastText.toLowerCase();
  if (lower.includes('nghỉ phép')) {
    return ['Đổi sang nửa ngày sáng thứ 6', 'Viết nháp báo cáo tuần 48', 'Đặt phòng họp chiều nay'];
  }
  if (lower.includes('báo cáo tuần') || lower.includes('eks')) {
    return ['Check-in OKR tuần 48', 'Quy trình Checkpoint trên iGoal thế nào?'];
  }
  if (lower.includes('phòng họp')) {
    return ['Hôm nay tôi cần làm gì?', 'Xin nghỉ phép ngày thứ 6'];
  }
  if (lower.includes('bảo hiểm') || lower.includes('chính sách')) {
    return ['Xin nghỉ phép ngày thứ 6', 'Số dư phép năm của tôi'];
  }
  if (hasCanvas) {
    return ['Đặt phòng họp chiều nay', 'Viết nháp báo cáo tuần 48', 'Chính sách bảo hiểm iKame 2027'];
  }
  return ['Hôm nay tôi cần làm gì?', 'Xin nghỉ phép ngày thứ 6', 'Đặt phòng họp chiều nay', 'Viết nháp báo cáo tuần 48'];
}

export const AssistantPage: React.FC = () => {
  const {
    lens,
    currentPerson,
    aiMessages,
    sendAiMessage,
    resetAiChat,
    pushToast,
  } = useApp();

  const [draft, setDraft] = useState('');
  const [historyCollapsed, setHistoryCollapsed] = useState(false);
  const [activeThreadId, setActiveThreadId] = useState<string>('current');
  const [activeCanvasMsgId, setActiveCanvasMsgId] = useState<string | null>(null);
  const [liveOverrides, setLiveOverrides] = useState<Record<string, Record<string, string>>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastSeenMsgCount = useRef<number>(aiMessages.length);
  const [searchParams, setSearchParams] = useSearchParams();
  const handledUrlPromptRef = useRef<string | null>(null);

  // Support deep-link /assistant?prompt=... (auto-runs prompt & opens Split Canvas cleanly)
  useEffect(() => {
    const q = searchParams.get('prompt')?.trim();
    if (q && handledUrlPromptRef.current !== q) {
      handledUrlPromptRef.current = q;
      sendAiMessage(q);
      const next = new URLSearchParams(searchParams);
      next.delete('prompt');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, sendAiMessage, setSearchParams]);

  const firstName = currentPerson.name.split(' ').slice(-1)[0];
  const isFresh = aiMessages.length <= 1;

  // Map every assistant message to its optional interactive Canvas descriptor
  const canvasMap = useMemo(() => {
    const map = new Map<string, CanvasDescriptor>();
    for (const m of aiMessages) {
      const desc = detectCanvasFromMessage(m);
      if (desc) map.set(m.id, desc);
    }
    return map;
  }, [aiMessages]);

  const didAutoInitRef = useRef<boolean>(false);

  // Auto-open the latest Canvas whenever a new AI reply arrives (or once when landing from Spotlight with an active session)
  useEffect(() => {
    const latestWithCanvas = [...aiMessages].reverse().find((m) => canvasMap.has(m.id));
    if (aiMessages.length !== lastSeenMsgCount.current) {
      lastSeenMsgCount.current = aiMessages.length;
      if (latestWithCanvas) {
        setActiveCanvasMsgId(latestWithCanvas.id);
        // Automatically collapse left AI history rail so Chat + Canvas get maximum clean width!
        setHistoryCollapsed(true);
      }
    } else if (!didAutoInitRef.current && aiMessages.length > 1 && latestWithCanvas) {
      didAutoInitRef.current = true;
      setActiveCanvasMsgId(latestWithCanvas.id);
      setHistoryCollapsed(true);
    }
  }, [aiMessages, canvasMap]);

  // Smooth scroll chat to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [aiMessages.length]);

  const activeCanvasDesc = activeCanvasMsgId ? canvasMap.get(activeCanvasMsgId) || null : null;
  const activeCanvasMsg = activeCanvasMsgId
    ? aiMessages.find((m) => m.id === activeCanvasMsgId) || null
    : null;
  const hasOpenCanvas = Boolean(activeCanvasDesc && activeCanvasMsg);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    // Two-way live Chat -> Canvas editing when a pending Request Canvas is currently open!
    if (
      activeCanvasDesc?.kind === 'request' &&
      activeCanvasMsg?.actionProposal?.status === 'pending' &&
      (text.toLowerCase().includes('đổi sang') ||
        text.toLowerCase().includes('nửa ngày') ||
        text.toLowerCase().includes('thứ 2') ||
        text.toLowerCase().includes('lý do'))
    ) {
      const patch: Record<string, string> = {};
      if (text.toLowerCase().includes('nửa ngày sáng')) {
        patch.dateRange = 'Thứ 6, 28/11/2026 (Nửa ngày sáng)';
      } else if (text.toLowerCase().includes('nửa ngày chiều')) {
        patch.dateRange = 'Thứ 6, 28/11/2026 (Nửa ngày chiều)';
      } else if (text.toLowerCase().includes('thứ 2')) {
        patch.dateRange = 'Thứ 2, 30/11/2026 (Cả ngày)';
      }
      if (text.toLowerCase().includes('lý do')) {
        patch.reason = text.replace(/^.*lý do[:\s]*/i, '').trim() || 'Giải quyết việc cá nhân';
      }
      if (Object.keys(patch).length > 0) {
        setLiveOverrides((prev) => ({
          ...prev,
          [activeCanvasMsg.id]: { ...(prev[activeCanvasMsg.id] || {}), ...patch },
        }));
        pushToast({
          title: 'Đã cập nhật trực tiếp lên khung Canvas bên phải',
          description: Object.values(patch).join(' · '),
          tone: 'success',
        });
        setDraft('');
        return;
      }
    }

    sendAiMessage(text);
    setActiveThreadId('current');
    setDraft('');
  };

  const starterCards =
    lens === 'manager'
      ? [
          {
            icon: FileCheck2,
            tag: 'Form Canvas · iCheck',
            title: 'Xin nghỉ phép hoặc tạo đề xuất nhanh',
            desc: 'Mở bảng đơn điền sẵn ngay bên cạnh khung chat để chỉnh & gửi 1 chạm',
            prompt: 'Xin nghỉ phép ngày thứ 6',
          },
          {
            icon: Calendar,
            tag: 'Smart Room · Calendar',
            title: 'Đặt phòng họp & tìm giờ trống',
            desc: 'Mở lưới phòng họp trực quan theo khung giờ 09:00 – 17:00 bên cạnh',
            prompt: 'Đặt phòng họp chiều nay',
          },
          {
            icon: Target,
            tag: 'Trình soạn thảo · iGoal',
            title: 'Viết nháp báo cáo tuần 48',
            desc: 'Soạn và chỉnh trực tiếp văn bản báo cáo trên Canvas rồi gửi sang iGoal',
            prompt: 'Viết nháp báo cáo tuần 48',
          },
          {
            icon: Sun,
            tag: 'Bảng điều phối',
            title: 'Tổng hợp việc ưu tiên hôm nay',
            desc: 'Mở danh sách chấm công, tin cần xác nhận & lịch họp thao tác trực tiếp',
            prompt: 'Hôm nay tôi cần làm gì?',
          },
        ]
      : [
          {
            icon: FileCheck2,
            tag: 'Form Canvas · iCheck',
            title: 'Xin nghỉ phép hoặc đăng ký WFH',
            desc: 'Mở form đơn điền sẵn bên cạnh chat — xem quỹ phép & xác nhận gửi ngay',
            prompt: 'Xin nghỉ phép ngày thứ 6',
          },
          {
            icon: Target,
            tag: 'Trình soạn thảo · iGoal',
            title: 'Viết nháp báo cáo tuần 48',
            desc: 'Mở trình soạn thảo Canvas bên cạnh để chỉnh sửa & rút gọn 1 chạm',
            prompt: 'Viết nháp báo cáo tuần 48',
          },
          {
            icon: Calendar,
            tag: 'Smart Room · Calendar',
            title: 'Đặt phòng họp trống chiều nay',
            desc: 'Mở trình chọn phòng trực quan kèm thanh giờ rảnh/bận Google Calendar',
            prompt: 'Đặt phòng họp chiều nay',
          },
          {
            icon: BookOpen,
            tag: 'Trình đọc · iWiki',
            title: 'Tra cứu bảo hiểm iKame Care 2027',
            desc: 'Đọc bảng quyền lợi tóm tắt có trích nguồn chuẩn iWiki ngay bên cạnh',
            prompt: 'Chính sách bảo hiểm iKame 2027',
          },
        ];

  const lastAiMsg = [...aiMessages].reverse().find((m) => m.role === 'assistant');
  const followUps = lastAiMsg ? getFollowUpChips(lastAiMsg.text, hasOpenCanvas) : [];

  return (
    <div className={`gcanvas-shell ${hasOpenCanvas ? 'has-canvas' : ''}`}>
      {/* ZONE 1: Collapsible Left AI History Sidebar */}
      <aside
        className={`gcanvas-history ${historyCollapsed ? 'collapsed' : ''}`}
        aria-label="Lịch sử trò chuyện AI"
      >
        {historyCollapsed ? (
          <>
            <button
              type="button"
              className="btn-icon"
              title="Mở lịch sử trò chuyện"
              onClick={() => setHistoryCollapsed(false)}
            >
              <PanelLeftOpen size={18} />
            </button>
            <button
              type="button"
              className="btn-icon"
              style={{ background: 'var(--brand-primary-subtle)', color: 'var(--brand-primary-fg)' }}
              title="Cuộc trò chuyện mới"
              onClick={() => {
                resetAiChat();
                setActiveCanvasMsgId(null);
                setActiveThreadId('current');
              }}
            >
              <Plus size={18} />
            </button>
          </>
        ) : (
          <>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ flex: 1, height: 36 }}
                onClick={() => {
                  resetAiChat();
                  setActiveCanvasMsgId(null);
                  setActiveThreadId('current');
                }}
              >
                <Plus size={15} /> Trò chuyện mới
              </button>
              <button
                type="button"
                className="btn-icon"
                title="Thu gọn danh sách phiên"
                onClick={() => setHistoryCollapsed(true)}
              >
                <PanelLeftClose size={17} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1, overflowY: 'auto' }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)', padding: '6px 8px 2px', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Gần đây
              </div>

              <button
                type="button"
                className={`gai-thread-btn ${activeThreadId === 'current' ? 'active' : ''}`}
                onClick={() => setActiveThreadId('current')}
              >
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', display: 'flex', alignItems: 'center', gap: 7 }}>
                  <MessageSquare size={13} style={{ color: 'var(--brand-primary-fg)', flexShrink: 0 }} />
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {aiMessages.find((m) => m.role === 'user')?.text || 'Phiên hiện tại'}
                  </span>
                </span>
                <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', paddingLeft: 20 }}>
                  Đang mở · {aiMessages.length} tin nhắn
                </span>
              </button>

              {SAVED_THREADS.map((th) => (
                <button
                  key={th.id}
                  type="button"
                  className={`gai-thread-btn ${activeThreadId === th.id ? 'active' : ''}`}
                  onClick={() => {
                    setActiveThreadId(th.id);
                    sendAiMessage(th.prompt);
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {th.title}
                  </span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{th.meta}</span>
                </button>
              ))}
            </div>

            <div style={{ paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)' }}>
                Ứng dụng kết nối
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
                {CONNECTED_TOOLS.map((t) => (
                  <span
                    key={t.brandId}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '3px 7px',
                      borderRadius: 7,
                      background: 'var(--bg-surface)',
                      border: '1px solid var(--border-subtle)',
                      fontSize: 11,
                      fontWeight: 500,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <OfficialAppGlyph brandId={t.brandId} size={12} />
                    {t.label}
                  </span>
                ))}
              </div>
            </div>
          </>
        )}
      </aside>

      {/* ZONE 2: Full-Width / Split Chat Column */}
      <section className="gcanvas-chat">
        <header className="gcanvas-chat-topbar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
            <img src={ikameMascot} alt="" style={{ width: 22, height: 22, objectFit: 'contain' }} />
            <span style={{ fontFamily: 'var(--font-display)', fontWeight: 600, fontSize: 15, color: 'var(--text-strong)' }}>
              Trợ lý AI My iKame
            </span>
            <span className="gai-context-chip">Canvas Tương tác</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            {!hasOpenCanvas && canvasMap.size > 0 && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  const lastId = Array.from(canvasMap.keys()).pop() || null;
                  setActiveCanvasMsgId(lastId);
                }}
              >
                <PanelRightOpen size={14} /> Mở lại Canvas
              </button>
            )}
          </div>
        </header>

        <div className="gcanvas-chat-scroll" ref={scrollRef}>
          <div className="gcanvas-chat-col">
            {isFresh ? (
              <div style={{ padding: '26px 0 8px' }}>
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginBottom: 12, fontSize: 13, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
                  <Sparkles size={16} />
                  <span>Vừa trò chuyện, vừa thao tác trực tiếp trên Canvas bên cạnh</span>
                </div>
                <h1 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 600, letterSpacing: '-0.028em', lineHeight: 1.18, color: 'var(--text-strong)' }}>
                  Chào {firstName}, hôm nay bạn muốn làm gì cùng AI?
                </h1>
                <p style={{ margin: 0, fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 660 }}>
                  Khi bạn yêu cầu tạo đơn, đặt phòng họp, viết báo cáo tuần hay tra cứu chính sách, My iKame sẽ tự mở không gian thao tác chuyên biệt ngay bên cạnh để bạn chỉnh sửa linh hoạt.
                </p>

                <div className="gai-starter-grid">
                  {starterCards.map((card) => {
                    const Icon = card.icon;
                    return (
                      <button
                        key={card.title}
                        type="button"
                        className="gai-starter-card"
                        onClick={() => sendAiMessage(card.prompt)}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 11.5, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
                            <Icon size={15} /> {card.tag}
                          </span>
                          <ArrowRight size={14} style={{ color: 'var(--text-tertiary)' }} />
                        </div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-strong)', marginTop: 2 }}>
                          {card.title}
                        </div>
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                          {card.desc}
                        </div>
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

                const canvasDesc = canvasMap.get(m.id);
                const isThisCanvasOpen = activeCanvasMsgId === m.id;
                const isApproved = m.actionProposal?.status === 'approved';
                const displayChatText =
                  canvasDesc?.kind === 'document'
                    ? `Mình đã soạn sẵn **${canvasDesc.title}** và mở ngay trên trình soạn thảo Canvas bên phải. Bạn có thể sửa trực tiếp từng dòng, bấm các nút tinh chỉnh nhanh (Rút gọn, Bổ sung số liệu EKS, Văn phong quản lý) hoặc nhắn yêu cầu chỉnh tại đây nhé.`
                    : canvasDesc
                      ? m.text.replace(/bên dưới/gi, 'ở khung Canvas bên phải')
                      : m.text;

                return (
                  <div key={m.id} className="gai-msg-ai">
                    <span className="gai-ai-avatar">
                      <Sparkles size={15} />
                    </span>
                    <div className="gai-ai-content">
                      <RichInlineText text={displayChatText} />

                      {/* Sleek Claude Artifacts / ChatGPT Canvas Launcher Card (Replaces bloated inline form!) */}
                      {canvasDesc && (
                        <button
                          type="button"
                          className={`gcanvas-artifact-pill ${isThisCanvasOpen ? 'active' : ''} ${isApproved ? 'done' : ''}`}
                          onClick={() => setActiveCanvasMsgId(m.id)}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                            {canvasDesc.brandId ? (
                              <span className="m3-logo-tile" style={{ width: 36, height: 36, borderRadius: 10, flexShrink: 0 }}>
                                <OfficialAppGlyph brandId={canvasDesc.brandId} size={22} />
                              </span>
                            ) : (
                              <span className="gai-brand-mark" style={{ width: 36, height: 36 }}>
                                {canvasDesc.kind === 'room' ? (
                                  <Calendar size={17} />
                                ) : canvasDesc.kind === 'today' ? (
                                  <Flame size={17} />
                                ) : (
                                  <FileText size={17} />
                                )}
                              </span>
                            )}
                            <div style={{ minWidth: 0 }}>
                              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {canvasDesc.title}
                              </div>
                              <div style={{ fontSize: 12, color: isApproved ? 'var(--success-fg)' : 'var(--text-secondary)', marginTop: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
                                {isApproved ? (
                                  <>
                                    <CheckCircle2 size={13} /> Đã gửi sang {canvasDesc.appLabel} · Mã {m.actionProposal?.receiptId}
                                  </>
                                ) : isThisCanvasOpen ? (
                                  <span style={{ color: 'var(--primary-text)', fontWeight: 600 }}>● Đang mở trong Canvas bên phải</span>
                                ) : (
                                  <span>{canvasDesc.appLabel} · Bấm để mở thao tác bên cạnh</span>
                                )}
                              </div>
                            </div>
                          </div>
                          <ArrowRight size={16} style={{ color: isThisCanvasOpen ? '#1a73e8' : 'var(--text-tertiary)', flexShrink: 0 }} />
                        </button>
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
                            pushToast({ title: 'Đã sao chép câu trả lời', tone: 'info' });
                          }}
                        >
                          <Copy size={13} />
                        </button>
                      </div>

                      {isLast && followUps.length > 0 && (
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
        </div>

        {/* Anchored Bottom Gemini Pill Composer */}
        <div className="gai-composer-wrap">
          <div className="gcanvas-chat-col" style={{ gap: 10 }}>
            <form onSubmit={handleSubmit} className="gai-composer-shell">
              <input
                className="gai-composer-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  hasOpenCanvas
                    ? 'Nhắn để AI chỉnh nội dung Canvas bên phải hoặc hỏi tiếp...'
                    : 'Nhập câu hỏi chính sách, tạo đơn iCheck, đặt phòng họp hay viết báo cáo tuần...'
                }
              />
              <button
                type="submit"
                className="gai-send-btn"
                disabled={!draft.trim()}
                aria-label="Gửi tin nhắn"
              >
                <Send size={16} />
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ZONE 3: Dedicated Side-by-Side Live Interactive Canvas Workbench */}
      {hasOpenCanvas && activeCanvasDesc && activeCanvasMsg && (
        <AiCanvasPane
          descriptor={activeCanvasDesc}
          message={activeCanvasMsg}
          liveFieldOverride={liveOverrides[activeCanvasMsg.id]}
          onClose={() => setActiveCanvasMsgId(null)}
          onTriggerPrompt={(p) => sendAiMessage(p)}
        />
      )}
    </div>
  );
};
