import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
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
  ThumbsDown,
  ThumbsUp,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { AiCanvasPane, CanvasDescriptor, detectCanvasFromMessage } from '../components/AiCanvasPane';
import {
  ActionProposalCard,
  AiClarificationChips,
  AiMultiStepPlanCard,
  AiStepsCollapsible,
  AiThinkingBanner,
} from '../components/ActionProposalCard';
import { RichInlineText } from '../components/UI';

const SAVED_THREADS = [
  { id: 'hist-1', title: 'Kiểm tra ngày thiếu công tháng này', meta: 'iCheck · Tra cứu công', prompt: 'Kiểm tra xem tháng này tôi có ngày nào thiếu công không' },
  { id: 'hist-2', title: 'Viết báo cáo tuần từ kết quả công việc', meta: 'iGoal · 4 hạng mục', prompt: 'Giúp tôi viết báo cáo tuần dựa trên kết quả công việc' },
  { id: 'hist-3', title: 'Hướng dẫn Tự đánh giá & Feedback 360', meta: 'iWiki · Checkpoint EARN', prompt: 'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360' },
  { id: 'hist-4', title: 'Chính sách FortiClient VPN & Bảo mật IT', meta: 'IT · 06/11/2026', prompt: 'Công ty có cho phép sử dụng Tailscale hoặc AnyDesk không?' },
  { id: 'hist-5', title: 'Lịch đào tạo AI & Learn & Share 2026', meta: 'L&D · 09 & 11/12', prompt: 'Sắp tới công ty có chương trình đào tạo AI nào không?' },
];

const CONNECTED_TOOLS: { brandId: 'icheck' | 'igoal' | 'iwiki' | 'icom' | 'itplatform' | 'hris'; label: string }[] = [
  { brandId: 'icheck', label: 'iCheck' },
  { brandId: 'igoal', label: 'iGoal' },
  { brandId: 'iwiki', label: 'iWiki' },
  { brandId: 'icom', label: 'iNews' },
  { brandId: 'itplatform', label: 'ITPlatform' },
  { brandId: 'hris', label: 'HRIS' },
];

function getFollowUpChips(lastText: string, hasCanvas: boolean): string[] {
  const lower = lastText.toLowerCase();
  if (lower.includes('ikamehow') || lower.includes('giá trị cốt lõi')) {
    return [
      'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360',
      'Chính sách tài trợ học phí và chương trình Learning Pioneer của iKame ra sao?',
      'Hướng dẫn không gian văn phòng Peak View 4 tầng và 8 phòng họp',
    ];
  }
  if (lower.includes('hội nhập 60 ngày') || lower.includes('orientation')) {
    return [
      '6 Giá trị cốt lõi của iKame được áp dụng trong đánh giá iKameHOW thế nào?',
      'Hướng dẫn không gian văn phòng Peak View 4 tầng và 8 phòng họp',
      'Công ty có cho phép sử dụng Tailscale hoặc AnyDesk không?',
    ];
  }
  if (lower.includes('learning pioneer') || lower.includes('learn & share') || lower.includes('học phí')) {
    return [
      '6 Giá trị cốt lõi của iKame được áp dụng trong đánh giá iKameHOW thế nào?',
      'Phúc lợi và bảo hiểm sức khoẻ iKame 2026 gồm những gì?',
      'Hôm nay tôi cần làm gì?',
    ];
  }
  if (lower.includes('peak view')) {
    return [
      'Đặt phòng họp chiều nay lúc 15:00',
      'Thành viên mới gia nhập iKame sẽ trải qua những cột mốc gì trong 60 ngày đầu?',
      'Hôm nay tôi cần làm gì?',
    ];
  }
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
    aiThinking,
    stopAiThinking,
    sendAiMessage,
    approveAiProposal,
    cancelAiProposal,
    withdrawAiProposal,
    rateAiMessage,
    resetAiChat,
    pushToast,
  } = useApp();

  const navigate = useNavigate();
  const [draft, setDraft] = useState('');
  const [historyCollapsed, setHistoryCollapsed] = useState(false);
  const [activeThreadId, setActiveThreadId] = useState<string>('current');
  const [activeCanvasMsgId, setActiveCanvasMsgId] = useState<string | null>(null);
  const [liveOverrides, setLiveOverrides] = useState<Record<string, Record<string, string>>>({});
  const scrollRef = useRef<HTMLDivElement>(null);
  const lastSeenMsgCount = useRef<number>(aiMessages.length);
  const [searchParams, setSearchParams] = useSearchParams();
  const handledUrlPromptRef = useRef<string | null>(null);

  // Support deep-link /assistant?prompt=...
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
  const isFresh = aiMessages.length <= 1 && !aiThinking.active;

  // Map assistant messages to their optional right-pane descriptor
  const canvasMap = useMemo(() => {
    const map = new Map<string, CanvasDescriptor>();
    for (const m of aiMessages) {
      const desc = detectCanvasFromMessage(m);
      if (desc) map.set(m.id, desc);
    }
    return map;
  }, [aiMessages]);

  // Only Tier-3 heavy workspaces (Room Timeline Picker & Document Editor) auto-open the right split pane.
  // Tier-1 (Read/Q&A) and Tier-2 (Short Write Forms) stay clean & focused inline inside the chat stream!
  const isHeavySidePane = (desc?: CanvasDescriptor | null) =>
    desc?.kind === 'room' || desc?.kind === 'document';

  const didAutoInitRef = useRef<boolean>(false);

  useEffect(() => {
    const latestHeavy = [...aiMessages]
      .reverse()
      .find((m) => isHeavySidePane(canvasMap.get(m.id)));
    if (aiMessages.length !== lastSeenMsgCount.current) {
      lastSeenMsgCount.current = aiMessages.length;
      const newest = aiMessages[aiMessages.length - 1];
      if (newest && isHeavySidePane(canvasMap.get(newest.id))) {
        setActiveCanvasMsgId(newest.id);
        setHistoryCollapsed(true);
      } else if (newest?.role === 'assistant') {
        // Keep Tier 1 & Tier 2 focused in single column without lingering unrelated side pane
        setActiveCanvasMsgId(null);
      }
    } else if (!didAutoInitRef.current && aiMessages.length > 1 && latestHeavy) {
      didAutoInitRef.current = true;
      setActiveCanvasMsgId(latestHeavy.id);
      setHistoryCollapsed(true);
    }
  }, [aiMessages, canvasMap]);

  // Smooth scroll chat to bottom on new messages or thinking updates
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, [aiMessages.length, aiThinking.active, aiThinking.steps.length]);

  const activeCanvasDesc = activeCanvasMsgId ? canvasMap.get(activeCanvasMsgId) || null : null;
  const activeCanvasMsg = activeCanvasMsgId
    ? aiMessages.find((m) => m.id === activeCanvasMsgId) || null
    : null;
  const hasOpenCanvas = Boolean(activeCanvasDesc && activeCanvasMsg);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;

    // Two-way live Chat -> Form editing for the latest pending proposal (works for BOTH inline & side-pane!)
    const latestPendingMsg = [...aiMessages]
      .reverse()
      .find((m) => m.role === 'assistant' && m.actionProposal?.status === 'pending');

    if (
      latestPendingMsg &&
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
          [latestPendingMsg.id]: { ...(prev[latestPendingMsg.id] || {}), ...patch },
        }));
        pushToast({
          title: 'Đã cập nhật trực tiếp bản nháp đang mở',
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
            tag: 'Hỏi chốt thông minh · iCheck',
            title: 'Xin nghỉ phép (kiểm tra quỹ phép & lịch trùng)',
            desc: 'AI kiểm tra ngày phép, đối chiếu lịch họp trùng rồi dựng thẻ duyệt 1 chạm',
            prompt: 'Xin nghỉ phép',
          },
          {
            icon: Calendar,
            tag: 'Tìm phòng thông minh · Calendar',
            title: 'Đặt phòng họp trống PeakView',
            desc: 'Chọn khung giờ nhanh và xem phòng trống trực quan 09:00 – 17:00',
            prompt: 'Đặt phòng họp',
          },
          {
            icon: Target,
            tag: 'Soạn thảo sâu · iGoal',
            title: 'Viết nháp báo cáo tuần 48',
            desc: 'Tự gom tiến độ EKS & chỉnh trực tiếp với các nút rút gọn / bổ sung số liệu',
            prompt: 'Viết nháp báo cáo tuần 48',
          },
          {
            icon: Sun,
            tag: 'Điều phối đội ngũ',
            title: 'Tổng hợp tình hình team tuần này',
            desc: 'Rà soát nhịp làm việc, báo cáo iGoal và đơn đang chờ bạn phê duyệt',
            prompt: 'Tình hình team tuần này',
          },
        ]
      : [
          {
            icon: FileCheck2,
            tag: 'Hỏi chốt 1 chạm · iCheck',
            title: 'Xin nghỉ phép',
            desc: 'Hỏi nhanh thời gian bằng chip, kiểm tra quỹ phép & cảnh báo trùng lịch họp',
            prompt: 'Xin nghỉ phép',
          },
          {
            icon: Sparkles,
            tag: 'Xử lý gộp đa bước',
            title: 'Nghỉ chiều thứ 6 & kiểm tra lịch họp',
            desc: 'Chạy kế hoạch 3 bước: kiểm tra phép, tạo đơn iCheck và soạn sẵn tin xin vắng',
            prompt: 'Xin nghỉ phép chiều thứ 6 và kiểm tra lịch họp giúp tôi',
          },
          {
            icon: Target,
            tag: 'Soạn thảo sâu · iGoal',
            title: 'Viết nháp báo cáo tuần 48',
            desc: 'Mở khung biên tập bên phải — rút gọn hoặc bổ sung số liệu EKS chỉ 1 chạm',
            prompt: 'Viết nháp báo cáo tuần 48',
          },
          {
            icon: Calendar,
            tag: 'Tìm phòng thông minh · Calendar',
            title: 'Đặt phòng họp',
            desc: 'Hỏi nhanh khung giờ và lọc sẵn phòng trống tốt nhất trên Google Calendar',
            prompt: 'Đặt phòng họp',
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
                <PanelRightOpen size={14} /> Mở lại chi tiết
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
                  <span>Trợ lý AI đồng hành công việc hàng ngày</span>
                </div>
                <h1 style={{ margin: '0 0 10px', fontFamily: 'var(--font-display)', fontSize: 34, fontWeight: 600, letterSpacing: '-0.028em', lineHeight: 1.18, color: 'var(--text-strong)' }}>
                  Chào {firstName}, hôm nay bạn muốn làm gì cùng AI?
                </h1>
                <p style={{ margin: 0, fontSize: 15, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 660 }}>
                  Nhắn yêu cầu tạo đơn, đặt phòng họp, viết báo cáo tuần hay tra cứu chính sách — Trợ lý AI sẽ chuẩn bị sẵn ngay bên cạnh để bạn kiểm tra và hoàn tất trong vài giây.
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

                  const canvasDesc = canvasMap.get(m.id);
                  const isHeavy = isHeavySidePane(canvasDesc);
                  const isThisCanvasOpen = activeCanvasMsgId === m.id;
                  const isApproved = m.actionProposal?.status === 'approved';
                  const displayChatText =
                    canvasDesc?.kind === 'document'
                      ? `Mình đã soạn sẵn **${canvasDesc.title}** ngay bên phải. Bạn có thể sửa trực tiếp từng dòng, bấm các nút tinh chỉnh nhanh (Rút gọn, Bổ sung số liệu EKS, Văn phong quản lý) hoặc nhắn yêu cầu chỉnh tại đây nhé.`
                      : isHeavy && canvasDesc
                        ? m.text
                        : m.text;

                  return (
                    <div key={m.id} className="gai-msg-ai">
                      <span className="gai-ai-avatar">
                        <Sparkles size={15} />
                      </span>
                      <div className="gai-ai-content">
                        {/* Collapsible Live Steps Transparency Summary */}
                        {m.steps && m.steps.length > 0 && (
                          <AiStepsCollapsible steps={m.steps} durationLabel={m.durationLabel} />
                        )}

                        <RichInlineText text={displayChatText} />

                        {/* Compound Multi-Step Orchestration Plan */}
                        {m.multiStepPlan && m.multiStepPlan.length > 0 && (
                          <AiMultiStepPlanCard plan={m.multiStepPlan} />
                        )}

                        {/* Smart 1-Tap Clarification Chips (when missing core info) */}
                        {m.clarification && (
                          <AiClarificationChips
                            clarification={m.clarification}
                            onSelect={(p) => sendAiMessage(p)}
                          />
                        )}

                        {/* Tier 1: Inline Today Items */}
                        {m.todayItems && m.todayItems.length > 0 && (
                          <div style={{ marginTop: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                            {m.todayItems.map((it) => (
                              <div
                                key={it.id}
                                style={{
                                  padding: '10px 14px',
                                  borderRadius: 12,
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
                                    onClick={() => navigate(it.actionRoute!)}
                                  >
                                    {it.actionLabel}
                                  </button>
                                )}
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Tier 2: Inline ActionProposalCard (Leave, WFH, Late, Forgot, IT Ticket, OKR) */}
                        {m.actionProposal && !isHeavy && (
                          <ActionProposalCard
                            proposal={m.actionProposal}
                            liveFieldOverride={liveOverrides[m.id]}
                            onApprove={(fields) => approveAiProposal(m.id, fields)}
                            onCancel={() => cancelAiProposal(m.id)}
                            onWithdraw={() => withdrawAiProposal(m.id)}
                            onTriggerPrompt={(p) => sendAiMessage(p)}
                            onExpandSide={
                              canvasDesc
                                ? () => {
                                    setActiveCanvasMsgId(m.id);
                                    setHistoryCollapsed(true);
                                  }
                                : undefined
                            }
                          />
                        )}

                        {/* Tier 3: Heavy Workspace Launcher Card (Room Timeline & Document Editor) */}
                        {isHeavy && canvasDesc && (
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
                                    <span style={{ color: 'var(--primary-text)', fontWeight: 600 }}>● Đang mở bên phải</span>
                                  ) : (
                                    <span>{canvasDesc.appLabel} · Bấm để mở bảng chỉnh sửa bên phải</span>
                                  )}
                                </div>
                              </div>
                            </div>
                            <ArrowRight size={16} style={{ color: isThisCanvasOpen ? 'var(--primary-text)' : 'var(--text-tertiary)', flexShrink: 0 }} />
                          </button>
                        )}

                        {/* Sources + Copy + 👍/👎 Feedback */}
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
                            aria-pressed={m.feedback === 'up'}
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
                            aria-pressed={m.feedback === 'down'}
                            onClick={() => rateAiMessage(m.id, 'down')}
                          >
                            <ThumbsDown size={12.5} />
                          </button>
                        </div>

                        {isLast && !aiThinking.active && !m.clarification && followUps.length > 0 && (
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
                    ? 'Nhắn để AI chỉnh nội dung bên phải hoặc hỏi tiếp...'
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
