import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  DoorOpen,
  Home,
  Plane,
  Sparkles,
  Ticket,
  TimerReset,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

type ReqFilter = 'all' | 'Chờ duyệt' | 'Đã duyệt' | 'Từ chối';

export const MyRequestsPage: React.FC = () => {
  const { currentPerson, requests, openAiWithPrompt } = useApp();
  const [filter, setFilter] = useState<ReqFilter>('all');

  const myRequests = useMemo(
    () => requests.filter((r) => r.personId === currentPerson.id),
    [requests, currentPerson.id]
  );

  const filtered = useMemo(
    () => (filter === 'all' ? myRequests : myRequests.filter((r) => r.status === filter)),
    [myRequests, filter]
  );

  const pendingCount = myRequests.filter((r) => r.status === 'Chờ duyệt').length;
  const approvedCount = myRequests.filter((r) => r.status === 'Đã duyệt').length;

  const quickTemplates = [
    { label: 'Xin nghỉ phép', desc: 'Tự kiểm tra số dư phép', tool: 'iCheck', icon: Plane, prompt: 'Xin nghỉ phép năm ngày thứ 6' },
    { label: 'Đăng ký WFH', desc: 'Hybrid 2 ngày/tuần', tool: 'iCheck', icon: Home, prompt: 'Đăng ký WFH thứ 2 tuần tới' },
    { label: 'Đi muộn / Về sớm', desc: 'Duyệt 1 chạm qua Slack', tool: 'iCheck', icon: CalendarClock, prompt: 'Xin đi muộn 60 phút ngày mai' },
    { label: 'Quên chấm công', desc: 'Bổ sung giờ vào/ra', tool: 'iCheck', icon: TimerReset, prompt: 'Bổ sung quên chấm công sáng nay' },
    { label: 'Thiết bị / IT', desc: 'Cấp tài khoản, sửa máy', tool: 'ITPlatform', icon: Ticket, prompt: 'Tạo request IT hỗ trợ thiết bị' },
    { label: 'Đặt phòng họp', desc: 'Kiểm tra phòng trống', tool: 'Calendar', icon: DoorOpen, prompt: 'Đặt phòng họp chiều nay' },
  ];

  return (
    <div className="ux-page">
      <header className="ux-header">
        <div>
          <h1 className="ux-title">Đề xuất của tôi</h1>
          <p className="ux-sub">Tạo nhanh đơn từ qua Trợ lý AI có xác nhận và theo dõi tiến độ duyệt tập trung</p>
        </div>

        <button
          type="button"
          className="m3-cta-primary"
          style={{ height: 40, padding: '0 18px', fontSize: 13.5 }}
          onClick={() => openAiWithPrompt('Xin nghỉ phép năm ngày thứ 6')}
        >
          <Sparkles size={15} /> Soạn đề xuất cùng AI
        </button>
      </header>

      {/* 6 Tactile M3 Quick-Create Tiles */}
      <section className="ux-grid-3">
        {quickTemplates.map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.label}
              type="button"
              className="ux-card ux-card-hover"
              style={{ textAlign: 'left', gap: 10, padding: '15px 17px' }}
              onClick={() => openAiWithPrompt(t.prompt)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span
                  style={{
                    width: 34,
                    height: 34,
                    borderRadius: 11,
                    background: 'rgba(247, 98, 38, 0.11)',
                    color: 'var(--ikame-orange)',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={17} />
                </span>
                <span className="m3-mini-pill neutral">{t.tool}</span>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)' }}>
                  {t.label}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>{t.desc}</div>
              </div>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, fontWeight: 600, color: 'var(--brand-primary-fg)', marginTop: 2 }}>
                Tạo ngay <ArrowRight size={12} />
              </span>
            </button>
          );
        })}
      </section>

      {/* Status Filter Strip + Summary */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div className="m3-chips">
          {(
            [
              { id: 'all', label: `Tất cả (${myRequests.length})` },
              { id: 'Chờ duyệt', label: `Chờ duyệt (${pendingCount})` },
              { id: 'Đã duyệt', label: `Đã duyệt (${approvedCount})` },
              { id: 'Từ chối', label: `Từ chối (${myRequests.filter((r) => r.status === 'Từ chối').length})` },
            ] as { id: ReqFilter; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              className={`m3-chip ${filter === t.id ? 'active' : ''}`}
              onClick={() => setFilter(t.id)}
            >
              {filter === t.id && <Check size={12} />}
              {t.label}
            </button>
          ))}
        </div>

        <span style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <Clock size={12.5} /> Thời gian duyệt trung bình qua Slack: &lt; 2 giờ
        </span>
      </div>

      {/* Requests List */}
      <section className="ux-card">
        {filtered.length === 0 ? (
          <div className="empty-state">Chưa có đề xuất nào trong trạng thái này.</div>
        ) : (
          <div className="clean-list">
            {filtered.map((r) => (
              <div key={r.id} className="clean-row">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)' }}>
                      {r.type}
                    </span>
                    <span className="m3-mini-pill neutral">{r.sourceTool}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)', marginTop: 3 }}>
                    {r.dateRange} · {r.summary}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                    Gửi {r.createdAt} {r.reviewerNote ? `· ${r.reviewerNote}` : ''}
                  </div>
                </div>
                <span
                  className={`badge ${
                    r.status === 'Đã duyệt'
                      ? 'badge-success'
                      : r.status === 'Từ chối'
                        ? 'badge-error'
                        : 'badge-warning'
                  }`}
                >
                  {r.status === 'Đã duyệt' && <CheckCircle2 size={12} />}
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
