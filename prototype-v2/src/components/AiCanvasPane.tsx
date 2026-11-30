import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  DoorOpen,
  FileText,
  Flame,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  Video,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { AiMessage } from '../types';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { Avatar } from './UI';

export type CanvasKind = 'request' | 'room' | 'document' | 'today' | 'policy';

export interface CanvasDescriptor {
  messageId: string;
  kind: CanvasKind;
  title: string;
  subtitle: string;
  appLabel: string;
  brandId?: 'icheck' | 'igoal' | 'iwiki' | 'icom' | 'itplatform' | 'hris';
}

export function detectCanvasFromMessage(msg: AiMessage): CanvasDescriptor | null {
  if (msg.role !== 'assistant') return null;

  if (msg.actionProposal) {
    const srv = msg.actionProposal.server;
    const isRoom =
      srv === 'Google Calendar' ||
      msg.actionProposal.title.toLowerCase().includes('phòng họp');
    if (isRoom) {
      return {
        messageId: msg.id,
        kind: 'room',
        title: msg.actionProposal.title,
        subtitle: 'Tìm nhanh phòng trống & đồng bộ Google Calendar',
        appLabel: 'Google Calendar',
      };
    }
    const isWikiDoc = srv === 'iWiki';
    if (isWikiDoc) {
      return {
        messageId: msg.id,
        kind: 'document',
        title: msg.actionProposal.fields.find((f) => f.key === 'title')?.value || msg.actionProposal.title,
        subtitle: 'Trình soạn thảo trực tiếp · Lưu nháp sang iWiki',
        appLabel: 'iWiki',
        brandId: 'iwiki',
      };
    }
    const brandMap: Record<string, CanvasDescriptor['brandId']> = {
      iCheck: 'icheck',
      iGoal: 'igoal',
      ITPlatform: 'itplatform',
      iRequest: 'itplatform',
      iWiki: 'iwiki',
      HRIS: 'hris',
    };
    return {
      messageId: msg.id,
      kind: 'request',
      title: msg.actionProposal.title,
      subtitle: `Chỉnh sửa trực tiếp và gửi sang ${srv}`,
      appLabel: srv,
      brandId: brandMap[srv],
    };
  }

  if (msg.todayItems && msg.todayItems.length > 0) {
    return {
      messageId: msg.id,
      kind: 'today',
      title: 'Bảng điều phối Việc hôm nay',
      subtitle: `${msg.todayItems.length} đầu việc ưu tiên · Chấm công & Lịch họp`,
      appLabel: 'My iKame',
    };
  }

  const lower = msg.text.toLowerCase();
  if (lower.includes('bản nháp báo cáo tuần') || lower.includes('lời nhắn nhẹ nhàng')) {
    return {
      messageId: msg.id,
      kind: 'document',
      title: lower.includes('báo cáo tuần') ? 'Báo cáo tuần 48 — My iKame & iGoal' : 'Tin nhắn nhắc tiến độ tuần 48',
      subtitle: 'Trình soạn thảo trực tiếp · Chỉnh tay hoặc nhờ AI tinh chỉnh',
      appLabel: 'iGoal',
      brandId: 'igoal',
    };
  }

  if (
    lower.includes('bảo hiểm sức khoẻ ikame 2027') ||
    lower.includes('performance checkpoint') ||
    lower.includes('theo tài liệu')
  ) {
    return {
      messageId: msg.id,
      kind: 'policy',
      title: lower.includes('bảo hiểm')
        ? 'Chính sách Phúc lợi & Bảo hiểm iKame 2027'
        : lower.includes('checkpoint')
          ? 'Sổ tay Performance Checkpoint trên iGoal'
          : 'Tài liệu quy định nội bộ iWiki',
      subtitle: 'Trích dẫn chuẩn từ iWiki · Đọc chi tiết bên cạnh khung chat',
      appLabel: 'iWiki',
      brandId: 'iwiki',
    };
  }

  return null;
}

const SMART_ROOMS = [
  { id: 'rm-mars', name: 'Phòng Sao Hoả', floor: 'Tầng 5', seats: 8, gear: 'TV 4K · Bảng kính', busy: [9, 10, 14] },
  { id: 'rm-booth', name: 'Focus Booth B2', floor: 'Tầng 5', seats: 2, gear: 'Cách âm · 1:1', busy: [10, 11] },
  { id: 'rm-seagull', name: 'Phòng Hải Âu', floor: 'Tầng 6', seats: 12, gear: 'Camera họp · Mic', busy: [13, 14, 15] },
  { id: 'rm-moon', name: 'Phòng Mặt Trăng', floor: 'Tầng 4', seats: 6, gear: 'TV 65" · Meet Box', busy: [11, 15] },
];

interface AiCanvasPaneProps {
  descriptor: CanvasDescriptor;
  message: AiMessage;
  liveFieldOverride?: Record<string, string>;
  onClose: () => void;
  onTriggerPrompt: (prompt: string) => void;
}

export const AiCanvasPane: React.FC<AiCanvasPaneProps> = ({
  descriptor,
  message,
  liveFieldOverride,
  onClose,
  onTriggerPrompt,
}) => {
  const {
    currentPerson,
    people,
    isCheckedInToday,
    performCheckIn,
    acknowledgePost,
    approveAiProposal,
    cancelAiProposal,
    pushToast,
  } = useApp();
  const navigate = useNavigate();

  // State for Request Workbench (Canvas A)
  const proposal = message.actionProposal;
  const [formValues, setFormValues] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!proposal) return;
    const init: Record<string, string> = {};
    for (const f of proposal.fields) init[f.key] = f.value;
    setFormValues({ ...init, ...(liveFieldOverride || {}) });
  }, [proposal?.id, liveFieldOverride]);

  // State for Smart Room Canvas (Canvas B)
  const [roomTitle, setRoomTitle] = useState('Trao đổi tiến độ sản phẩm My iKame');
  const [roomDate, setRoomDate] = useState('Thứ 6, 27/11/2026');
  const [roomStart, setRoomStart] = useState(15);
  const [roomDur, setRoomDur] = useState(1);
  const [roomMinSeats, setRoomMinSeats] = useState(2);
  const [roomSelectedId, setRoomSelectedId] = useState('rm-mars');
  const [roomMeet, setRoomMeet] = useState(true);

  useEffect(() => {
    if (descriptor.kind === 'room' && proposal) {
      const reasonField = proposal.fields.find((f) => f.key === 'reason')?.value;
      if (reasonField) setRoomTitle(reasonField);
    }
  }, [descriptor.kind, proposal?.id]);

  // State for Live Document Canvas (Canvas C)
  const [docTitle, setDocTitle] = useState(descriptor.title);
  const [docBody, setDocBody] = useState('');
  const [docSent, setDocSent] = useState(false);

  useEffect(() => {
    if (descriptor.kind === 'document') {
      setDocTitle(descriptor.title);
      setDocSent(false);
      if (proposal) {
        const summary = proposal.fields.find((f) => f.key === 'reason')?.value || '';
        setDocBody(
          `# ${descriptor.title}\n\n## 1. Bối cảnh & Mục tiêu\n${summary}\n\n## 2. Hướng dẫn thực hiện nhanh\n- Đăng nhập một lần (SSO) qua My iKame để truy cập liền mạch iCheck, iGoal, iWiki và ITPlatform.\n- Bật thông báo cho các tin chính thống từ COM và lịch họp Google Calendar.\n\n## 3. Lưu ý quan trọng\n- Mọi câu hỏi chi tiết có thể tra cứu trực tiếp qua Trợ lý AI hoặc iWiki AI.`
        );
      } else {
        setDocBody(
          message.text
            .replace(/\*\*|\*/g, '')
            .replace(/^\s*Bản nháp Báo cáo Tuần 48[^\n]*\n+/i, '')
            .trim()
        );
      }
    }
  }, [descriptor.messageId, descriptor.kind, descriptor.title, message.text, proposal]);

  const managerPerson = people.find((p) => p.name === currentPerson.managerName);

  const applyDocRefine = (mode: 'concise' | 'metrics' | 'formal') => {
    if (mode === 'concise') {
      setDocBody(
        `1. Kết quả chính tuần 48\n• Hoàn thiện giao diện & luồng trải nghiệm My iKame (Trang chủ, Đề xuất hợp nhất, iKame Feed đa định dạng, Sự kiện & Không gian CLB).\n• Tiến độ EKS trọng tâm đạt 76% (+8% so với tuần 47).\n\n2. Kế hoạch tuần tới\n• Rà soát vận hành thực tế cùng P&OD, COM & ITPlatform trước đợt mở rộng.\n\n3. Cần hỗ trợ: Không có.`
      );
      pushToast({ title: 'AI đã rút gọn văn bản súc tích hơn', tone: 'info' });
    } else if (mode === 'metrics') {
      setDocBody(
        (prev) =>
          `${prev}\n\nSố liệu nổi bật bổ sung từ iGoal & iCheck:\n• Tỷ lệ hoàn thành đầu việc tuần 48: 92% (11/12 mục).\n• Tiến độ EKS: E1 đạt 76%, E2 đạt 64%.\n• Chuỗi chấm công đúng giờ: 12 ngày liên tiếp.`
      );
      pushToast({ title: 'Đã bổ sung số liệu thực tế từ iGoal & iCheck', tone: 'success' });
    } else {
      setDocBody(
        `Kính gửi anh ${currentPerson.managerName},\n\nEm xin gửi tổng hợp kết quả công việc Tuần 48:\n\n1. Các đầu mục đã hoàn thành\n• Hoàn thiện toàn bộ luồng trải nghiệm cốt lõi cho My iKame gồm: Trang chủ thông minh, Đề xuất hợp nhất, iKame Feed đa định dạng, Sự kiện, Không gian Câu lạc bộ và Trợ lý AI Canvas.\n• Tiến độ mục tiêu EKS đạt 76%, bám sát kế hoạch H2/2026.\n\n2. Trọng tâm tuần tới\n• Phối hợp P&OD, COM và ITPlatform rà soát nội dung chuẩn hoá trước khi triển khai diện rộng.\n\nTrân trọng,\n${currentPerson.name}`
      );
      pushToast({ title: 'Đã chuyển sang văn phong báo cáo chuyên nghiệp', tone: 'info' });
    }
  };

  return (
    <section className="gcanvas-pane" aria-label={descriptor.title}>
      {/* Crisp Canvas Top Bar */}
      <header className="gcanvas-pane-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
          {descriptor.brandId ? (
            <span className="m3-logo-tile" style={{ width: 32, height: 32, borderRadius: 9 }}>
              <OfficialAppGlyph brandId={descriptor.brandId} size={20} />
            </span>
          ) : (
            <span className="gai-brand-mark">
              {descriptor.kind === 'room' ? (
                <Calendar size={16} />
              ) : descriptor.kind === 'today' ? (
                <Flame size={16} />
              ) : (
                <FileText size={16} />
              )}
            </span>
          )}
          <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {descriptor.title}
            </div>
            <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>
              {descriptor.appLabel} · {descriptor.subtitle}
            </div>
          </div>
        </div>

        <button
          type="button"
          className="btn-icon"
          title="Đóng không gian thao tác"
          aria-label="Đóng Canvas"
          onClick={onClose}
        >
          <X size={17} />
        </button>
      </header>

      {/* Canvas Body */}
      <div className="gcanvas-pane-body">
        <div className="gcanvas-pane-inner">
          {/* ==========================================================
              WORKBENCH A: iCheck / ITPlatform / iGoal Interactive Form
             ========================================================== */}
          {descriptor.kind === 'request' && proposal && (() => {
            const isPending = proposal.status === 'pending';
            const isApproved = proposal.status === 'approved';
            const isCancelled = proposal.status === 'cancelled';
            const isLeave = proposal.title.toLowerCase().includes('nghỉ phép');

            return (
              <>
                {isLeave && (
                  <div className="gcanvas-kpi-row">
                    <div className="gcanvas-kpi-tile">
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Phép năm hiện tại</span>
                      <strong className="tabular" style={{ fontSize: 20, color: 'var(--text-strong)' }}>
                        {currentPerson.leaveBalance.annualRemaining} ngày
                      </strong>
                    </div>
                    <div className="gcanvas-kpi-tile">
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Dự kiến trừ</span>
                      <strong className="tabular" style={{ fontSize: 20, color: 'var(--brand-primary-fg)' }}>
                        {formValues.dateRange?.toLowerCase().includes('nửa') ? '0.5 ngày' : '1.0 ngày'}
                      </strong>
                    </div>
                    <div className="gcanvas-kpi-tile">
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Còn lại sau đơn</span>
                      <strong className="tabular" style={{ fontSize: 20, color: 'var(--success-fg)' }}>
                        {Math.max(
                          0,
                          currentPerson.leaveBalance.annualRemaining -
                            (formValues.dateRange?.toLowerCase().includes('nửa') ? 0.5 : 1)
                        ).toFixed(1)}{' '}
                        ngày
                      </strong>
                    </div>
                  </div>
                )}

                <div className="gcanvas-doc-sheet">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <ShieldCheck size={17} style={{ color: isApproved ? 'var(--success-fg)' : 'var(--primary-text)' }} />
                      <span style={{ fontSize: 15.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                        {proposal.title}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: isApproved
                          ? 'var(--success-fg)'
                          : isCancelled
                            ? 'var(--text-tertiary)'
                            : 'var(--primary-text)',
                      }}
                    >
                      {isApproved ? '✓ Đã gửi thành công' : isCancelled ? 'Đã huỷ nháp' : '● Đang soạn nháp'}
                    </span>
                  </div>

                  <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                    {proposal.description}
                  </p>

                  {isPending && isLeave && (
                    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                      {[
                        { label: 'Cả ngày Thứ 6 (28/11)', val: 'Thứ 6, 28/11/2026 (Cả ngày)' },
                        { label: 'Nửa ngày sáng', val: 'Thứ 6, 28/11/2026 (Nửa ngày sáng)' },
                        { label: 'Nửa ngày chiều', val: 'Thứ 6, 28/11/2026 (Nửa ngày chiều)' },
                      ].map((opt) => (
                        <button
                          key={opt.label}
                          type="button"
                          className={`gfeed-format-chip ${formValues.dateRange === opt.val ? 'active' : ''}`}
                          style={{ height: 30, fontSize: 12 }}
                          onClick={() => setFormValues((prev) => ({ ...prev, dateRange: opt.val }))}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  )}

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginTop: 4 }}>
                    {proposal.fields.map((field) => (
                      <div key={field.key}>
                        <label className="field-label">{field.label}</label>
                        {isPending ? (
                          field.type === 'select' && field.options ? (
                            <select
                              className="select"
                              value={formValues[field.key] ?? field.value}
                              onChange={(e) =>
                                setFormValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                              }
                            >
                              {field.options.map((opt) => (
                                <option key={opt} value={opt}>
                                  {opt}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <input
                              className="input"
                              value={formValues[field.key] ?? field.value}
                              onChange={(e) =>
                                setFormValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                              }
                            />
                          )
                        ) : (
                          <div style={{ padding: '9px 12px', borderRadius: 10, background: 'var(--bg-subtle)', fontSize: 14, color: 'var(--text-strong)' }}>
                            {formValues[field.key] ?? field.value}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  {/* Approver Row */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <Avatar
                        person={managerPerson}
                        initials={currentPerson.managerName.slice(0, 2).toUpperCase()}
                        size={32}
                      />
                      <div>
                        <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Người phê duyệt</div>
                        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                          {currentPerson.managerName} · Duyệt qua My iKame &amp; Slack
                        </div>
                      </div>
                    </div>
                  </div>

                  {isApproved && (
                    <div className="gfeed-ack-strip acked" style={{ marginTop: 6 }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 600, color: 'var(--success-fg)' }}>
                        <CheckCircle2 size={16} /> Đã gửi sang {proposal.server} lúc {proposal.executedAt} · Mã {proposal.receiptId}
                      </span>
                      <Link to="/my-requests" className="btn btn-secondary btn-sm">
                        Theo dõi đơn <ArrowRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>

                {isPending && (
                  <div className="gcanvas-refine-bar">
                    <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Gợi ý chỉnh nhanh:</span>
                    <button
                      type="button"
                      className="gcanvas-refine-chip"
                      onClick={() =>
                        setFormValues((prev) => ({
                          ...prev,
                          reason: 'Giải quyết công việc gia đình, đã bàn giao các đầu việc cần thiết cho team.',
                        }))
                      }
                    >
                      <Sparkles size={12} style={{ color: 'var(--brand-primary-fg)' }} /> Viết lý do lịch sự hơn
                    </button>
                    <button
                      type="button"
                      className="gcanvas-refine-chip"
                      onClick={() =>
                        setFormValues((prev) => ({
                          ...prev,
                          dateRange: 'Thứ 2, 30/11/2026 (Cả ngày)',
                        }))
                      }
                    >
                      Đổi sang Thứ 2 tuần sau
                    </button>
                  </div>
                )}
              </>
            );
          })()}

          {/* ==========================================================
              WORKBENCH B: Google Calendar Smart Room & Meeting Canvas
             ========================================================== */}
          {descriptor.kind === 'room' && proposal && (() => {
            const isPending = proposal.status === 'pending';
            const isApproved = proposal.status === 'approved';
            const candidateRooms = SMART_ROOMS.filter((r) => r.seats >= roomMinSeats);
            const chosenRoom = SMART_ROOMS.find((r) => r.id === roomSelectedId) || SMART_ROOMS[0];

            return (
              <div className="gcanvas-doc-sheet">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--primary-text)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <Calendar size={14} /> Google Calendar · Tìm phòng trống
                  </span>
                  {isApproved && (
                    <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--success-fg)' }}>
                      ✓ Đã đặt thành công ({proposal.receiptId})
                    </span>
                  )}
                </div>

                <input
                  className="gcanvas-doc-title"
                  disabled={!isPending}
                  value={roomTitle}
                  onChange={(e) => setRoomTitle(e.target.value)}
                  placeholder="Nhập tiêu đề cuộc họp..."
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <select
                    className="select"
                    style={{ width: 'auto' }}
                    disabled={!isPending}
                    value={roomDate}
                    onChange={(e) => setRoomDate(e.target.value)}
                  >
                    <option value="Thứ 6, 27/11/2026">Thứ 6, 27/11/2026 (Hôm nay)</option>
                    <option value="Thứ 2, 30/11/2026">Thứ 2, 30/11/2026</option>
                    <option value="Thứ 3, 01/12/2026">Thứ 3, 01/12/2026</option>
                  </select>

                  <select
                    className="select"
                    style={{ width: 'auto' }}
                    disabled={!isPending}
                    value={roomStart}
                    onChange={(e) => setRoomStart(Number(e.target.value))}
                  >
                    {[9, 10, 11, 13, 14, 15, 16, 17].map((h) => (
                      <option key={h} value={h}>
                        {String(h).padStart(2, '0')}:00
                      </option>
                    ))}
                  </select>

                  <div style={{ display: 'inline-flex', gap: 6 }}>
                    {[
                      { v: 0.5, l: '30p' },
                      { v: 1, l: '60p' },
                      { v: 1.5, l: '90p' },
                    ].map((d) => (
                      <button
                        key={d.v}
                        type="button"
                        disabled={!isPending}
                        className={`gfeed-format-chip ${roomDur === d.v ? 'active' : ''}`}
                        style={{ height: 32, padding: '0 12px' }}
                        onClick={() => setRoomDur(d.v)}
                      >
                        {d.l}
                      </button>
                    ))}
                  </div>
                </div>

                <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 13.5, color: 'var(--text-primary)' }}>
                  <input
                    type="checkbox"
                    disabled={!isPending}
                    checked={roomMeet}
                    onChange={(e) => setRoomMeet(e.target.checked)}
                  />
                  <Video size={14} style={{ color: 'var(--primary-text)' }} /> Tự động gắn link Google Meet
                </label>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <DoorOpen size={15} style={{ color: 'var(--brand-primary-fg)' }} /> Chọn phòng họp trống
                    </span>
                    <div style={{ display: 'inline-flex', gap: 6 }}>
                      {[2, 6, 10].map((cap) => (
                        <button
                          key={cap}
                          type="button"
                          className={`gfeed-format-chip ${roomMinSeats === cap ? 'active' : ''}`}
                          style={{ height: 26, fontSize: 11.5, padding: '0 10px' }}
                          onClick={() => setRoomMinSeats(cap)}
                        >
                          {cap}+ chỗ
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="gcal-room-grid">
                    {candidateRooms.map((r) => {
                      const busyNow = r.busy.includes(roomStart);
                      const nextFree = [9, 10, 11, 13, 14, 15, 16, 17].find((h) => h >= roomStart && !r.busy.includes(h));
                      const active = roomSelectedId === r.id;
                      return (
                        <button
                          key={r.id}
                          type="button"
                          disabled={!isPending}
                          className={`gcal-room-card ${active ? 'selected' : ''}`}
                          onClick={() => {
                            setRoomSelectedId(r.id);
                            if (busyNow && nextFree) setRoomStart(nextFree);
                          }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%' }}>
                            <strong style={{ fontSize: 14, color: 'var(--text-strong)' }}>{r.name}</strong>
                            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{r.floor} · {r.seats} chỗ</span>
                          </div>
                          <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{r.gear}</span>
                          <span style={{ fontSize: 12, fontWeight: 600, color: busyNow ? 'var(--warning-fg)' : 'var(--success-fg)' }}>
                            {busyNow && nextFree
                              ? `Bận ${String(roomStart).padStart(2, '0')}:00 · Bấm đổi sang ${String(nextFree).padStart(2, '0')}:00`
                              : `● Trống lúc ${String(roomStart).padStart(2, '0')}:00`}
                          </span>
                          <div className="gcal-room-bar">
                            {[9, 10, 11, 12, 13, 14, 15, 16, 17].map((h) => (
                              <span
                                key={h}
                                style={{
                                  borderRadius: 3,
                                  background:
                                    h === roomStart
                                      ? 'var(--primary-text)'
                                      : r.busy.includes(h)
                                        ? 'var(--border-strong)'
                                        : 'rgba(24, 128, 56, 0.28)',
                                }}
                              />
                            ))}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {isApproved && (
                  <div className="gfeed-ack-strip acked">
                    <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--success-fg)' }}>
                      Đã đặt {chosenRoom.name} ({roomDate} · {String(roomStart).padStart(2, '0')}:00) trên Google Calendar.
                    </span>
                    <Link to="/calendar" className="btn btn-secondary btn-sm">
                      Mở Lịch <ArrowRight size={13} />
                    </Link>
                  </div>
                )}
              </div>
            );
          })()}

          {/* ==========================================================
              WORKBENCH C: Live Document Canvas (ChatGPT / Gemini Canvas!)
             ========================================================== */}
          {descriptor.kind === 'document' && (
            <>
              <div className="gcanvas-refine-bar">
                <button type="button" className="gcanvas-refine-chip" onClick={() => applyDocRefine('concise')}>
                  <Sparkles size={12} style={{ color: 'var(--brand-primary-fg)' }} /> Rút gọn súc tích
                </button>
                <button type="button" className="gcanvas-refine-chip" onClick={() => applyDocRefine('metrics')}>
                  <Target size={12} style={{ color: 'var(--primary-text)' }} /> Bổ sung số liệu EKS
                </button>
                <button type="button" className="gcanvas-refine-chip" onClick={() => applyDocRefine('formal')}>
                  <FileText size={12} style={{ color: '#188038' }} /> Văn phong báo cáo quản lý
                </button>
                <button
                  type="button"
                  className="gcanvas-refine-chip"
                  onClick={() => {
                    navigator.clipboard?.writeText(`${docTitle}\n\n${docBody}`);
                    pushToast({ title: 'Đã sao chép toàn bộ tài liệu', tone: 'info' });
                  }}
                >
                  <Copy size={12} /> Sao chép
                </button>
              </div>

              <div className="gcanvas-doc-sheet">
                <input
                  className="gcanvas-doc-title"
                  value={docTitle}
                  onChange={(e) => setDocTitle(e.target.value)}
                  placeholder="Tiêu đề tài liệu..."
                />
                <div style={{ height: 1, background: 'var(--border-subtle)' }} />
                <textarea
                  className="gcanvas-doc-editor"
                  value={docBody}
                  onChange={(e) => setDocBody(e.target.value)}
                  placeholder="Chỉnh sửa trực tiếp nội dung tại đây..."
                />
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text-tertiary)', paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
                  <span>Chỉnh sửa trực tiếp trên Canvas · Đồng bộ theo thời gian thực</span>
                  <span className="tabular">{docBody.trim().split(/\s+/).filter(Boolean).length} từ</span>
                </div>
              </div>

              {docSent && (
                <div className="gfeed-ack-strip acked">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 600, color: 'var(--success-fg)' }}>
                    <CheckCircle2 size={16} /> Đã lưu bản nháp sang {descriptor.appLabel} thành công!
                  </span>
                  <Link to={descriptor.appLabel === 'iWiki' ? '/iwiki/my-docs' : '/igoal/my-eks'} className="btn btn-secondary btn-sm">
                    Mở {descriptor.appLabel} <ArrowRight size={13} />
                  </Link>
                </div>
              )}
            </>
          )}

          {/* ==========================================================
              WORKBENCH D: Daily Focus & Action Board Canvas
             ========================================================== */}
          {descriptor.kind === 'today' && message.todayItems && (
            <>
              <div className="gcanvas-doc-sheet" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap' }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-primary-fg)', textTransform: 'uppercase' }}>
                    Trạng thái chấm công hôm nay · iCheck
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--text-strong)', marginTop: 3 }}>
                    {isCheckedInToday ? 'Bạn đã chấm công đầy đủ hôm nay' : 'Bạn chưa chấm công buổi sáng'}
                  </div>
                </div>
                <button
                  type="button"
                  className={`btn btn-sm ${isCheckedInToday ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={performCheckIn}
                  disabled={isCheckedInToday}
                >
                  {isCheckedInToday ? (
                    <>
                      <Check size={14} /> Đã chấm công
                    </>
                  ) : (
                    <>
                      <Flame size={14} /> Chấm công ngay
                    </>
                  )}
                </button>
              </div>

              <div className="gcanvas-doc-sheet">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <h3 style={{ margin: 0, fontSize: 15.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                    Việc ưu tiên hôm nay ({message.todayItems.length})
                  </h3>
                  <Link to="/my-tasks" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--primary-text)' }}>
                    Mở Việc cần làm →
                  </Link>
                </div>

                <div className="gfeed-rail-list">
                  {message.todayItems.map((it) => (
                    <div key={it.id} className="gfeed-rail-row">
                      <div style={{ minWidth: 0, flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{it.title}</div>
                        <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)', marginTop: 2 }}>
                          {it.source} · {it.urgencyLabel}
                        </div>
                      </div>
                      <button
                        type="button"
                        className={`btn btn-sm ${it.urgencyTone === 'error' ? 'btn-primary' : 'btn-secondary'}`}
                        onClick={() => {
                          if (it.actionKind === 'checkin') performCheckIn();
                          else if (it.actionKind === 'ack_post' && it.targetId) acknowledgePost(it.targetId);
                          else if (it.actionRoute) navigate(it.actionRoute);
                        }}
                      >
                        {it.actionLabel}
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}

          {/* ==========================================================
              WORKBENCH E: iWiki Policy & Citation Reader Canvas
             ========================================================== */}
          {descriptor.kind === 'policy' && (
            <>
              <div className="gcanvas-doc-sheet">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <span style={{ fontSize: 12.5, fontWeight: 600, color: '#188038', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <BookOpen size={14} /> Nguồn chính thống iWiki · 96% liên quan
                  </span>
                  <Link to="/iwiki/space/pod" className="btn btn-secondary btn-sm">
                    Mở toàn văn trên iWiki <ArrowRight size={13} />
                  </Link>
                </div>

                <h2 style={{ margin: '4px 0 0', fontFamily: 'var(--font-display)', fontSize: 21, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.3 }}>
                  {descriptor.title}
                </h2>

                {descriptor.title.includes('Bảo hiểm') && (
                  <div className="gcanvas-kpi-row" style={{ marginTop: 6 }}>
                    <div className="gcanvas-kpi-tile">
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Hạn mức ngoại trú</span>
                      <strong style={{ fontSize: 18, color: 'var(--text-strong)' }}>18 triệu/năm</strong>
                    </div>
                    <div className="gcanvas-kpi-tile">
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Tư vấn tinh thần EAP</span>
                      <strong style={{ fontSize: 18, color: 'var(--primary-text)' }}>6 phiên miễn phí</strong>
                    </div>
                    <div className="gcanvas-kpi-tile">
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Hỗ trợ người thân</span>
                      <strong style={{ fontSize: 18, color: 'var(--success-fg)' }}>Tài trợ 50%</strong>
                    </div>
                  </div>
                )}

                <div style={{ fontSize: 14.5, lineHeight: 1.72, color: 'var(--text-primary)', whiteSpace: 'pre-line', marginTop: 6 }}>
                  {message.text.replace(/\*\*/g, '')}
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => onTriggerPrompt('Xin nghỉ phép ngày thứ 6')}
                  >
                    Tạo đơn nghỉ phép áp dụng chính sách này
                  </button>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => onTriggerPrompt('Số dư phép năm của tôi')}
                  >
                    <Clock size={13} /> Kiểm tra quỹ phép của tôi
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Action Footer Bar (Only for Submittable Workbenches!) */}
      {(descriptor.kind === 'request' || descriptor.kind === 'room') && proposal && proposal.status === 'pending' && (
        <footer className="gcanvas-pane-foot">
          <span style={{ fontSize: 12.5, color: 'var(--text-tertiary)' }}>
            Bạn có thể chỉnh trực tiếp bên trên hoặc nhắn trong khung chat để AI sửa giúp
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => cancelAiProposal(message.id)}
            >
              Huỷ nháp
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                if (descriptor.kind === 'room') {
                  const chosen = SMART_ROOMS.find((r) => r.id === roomSelectedId) || SMART_ROOMS[0];
                  approveAiProposal(message.id, {
                    room: `${chosen.name} — ${chosen.floor} (${chosen.seats} chỗ)`,
                    dateRange: `${roomDate} · ${String(roomStart).padStart(2, '0')}:00 (${roomDur * 60}p)`,
                    reason: roomTitle,
                  });
                } else {
                  approveAiProposal(message.id, formValues);
                }
              }}
            >
              <Send size={14} />{' '}
              {descriptor.kind === 'room'
                ? 'Xác nhận đặt phòng'
                : `Xác nhận & gửi sang ${proposal.server}`}
            </button>
          </div>
        </footer>
      )}

      {descriptor.kind === 'document' && (
        <footer className="gcanvas-pane-foot">
          <span style={{ fontSize: 12.5, color: 'var(--text-tertiary)' }}>
            Nội dung lưu trực tiếp vào {descriptor.appLabel}
          </span>
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                navigator.clipboard?.writeText(`${docTitle}\n\n${docBody}`);
                pushToast({ title: 'Đã sao chép vào bộ nhớ tạm', tone: 'info' });
              }}
            >
              <Copy size={13} /> Sao chép
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={docSent}
              onClick={() => {
                if (proposal && proposal.status === 'pending') {
                  approveAiProposal(message.id, { title: docTitle, reason: docBody.slice(0, 140) });
                }
                setDocSent(true);
                pushToast({
                  title: `Đã gửi bản nháp sang ${descriptor.appLabel}`,
                  description: docTitle,
                  tone: 'success',
                });
              }}
            >
              <Send size={14} />{' '}
              {docSent
                ? `Đã gửi sang ${descriptor.appLabel}`
                : descriptor.appLabel === 'iWiki'
                  ? 'Lưu nháp sang iWiki'
                  : 'Gửi sang iGoal'}
            </button>
          </div>
        </footer>
      )}
    </section>
  );
};
