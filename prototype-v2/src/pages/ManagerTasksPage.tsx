import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Check, CheckCircle2, X } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateEarlySignal } from '../lib/signals';
import { Avatar } from '../components/UI';

export const ManagerTasksPage: React.FC = () => {
  const { requests, teamMembers, resolveRequest, schedule1on1 } = useApp();
  const pending = requests.filter((r) => r.status === 'Chờ duyệt');
  const followUps = teamMembers
    .map((m) => ({ member: m, signal: evaluateEarlySignal(m) }))
    .filter((x) => x.signal.level !== 'healthy' || Boolean(x.member.onboardingDay));

  return (
    <div className="ux-page">
      <header className="ux-header">
        <div>
          <h1 className="ux-title">Việc cần làm · Quản lý</h1>
          <p className="ux-sub">Phê duyệt nhanh đề xuất đội ngũ và các điểm chạm 1:1 quan trọng trong tuần</p>
        </div>
      </header>

      <section className="ux-card" style={{ gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="ux-card-title">
            Đơn chờ duyệt <span className="tab-count">{pending.length}</span>
          </h2>
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Đồng bộ iCheck & Slack</span>
        </div>

        {pending.length === 0 ? (
          <div className="empty-state" style={{ padding: '24px 12px' }}>
            <CheckCircle2 size={24} style={{ color: 'var(--success-fg)', marginBottom: 6 }} />
            <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>Đã xử lý toàn bộ đơn chờ duyệt!</div>
          </div>
        ) : (
          <div className="clean-list">
            {pending.map((req) => (
              <div key={req.id} className="clean-row">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <strong style={{ color: 'var(--text-strong)', fontSize: 14.5 }}>{req.personName}</strong>
                    <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>· {req.type}</span>
                  </div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                    {req.dateRange} · {req.summary} — {req.reason}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => resolveRequest(req.id, 'Từ chối')}>
                    <X size={14} /> Từ chối
                  </button>
                  <button type="button" className="btn btn-primary btn-sm" onClick={() => resolveRequest(req.id, 'Đã duyệt')}>
                    <Check size={14} /> Duyệt
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="ux-card" style={{ gap: 10 }}>
        <h2 className="ux-card-title">
          Cần trao đổi 1:1 / Đồng hành <span className="tab-count">{followUps.length}</span>
        </h2>
        <div className="clean-list">
          {followUps.map(({ member, signal }) => (
            <div key={member.id} className="clean-row">
              <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0, flex: 1 }}>
                <Avatar person={member} size={38} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <Link to={`/manager/team/${member.id}`} style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>
                      {member.name}
                    </Link>
                    {member.onboardingDay ? (
                      <span className="badge badge-info">Ngày {member.onboardingDay}/60</span>
                    ) : (
                      <span className={`badge ${signal.level === 'risk' ? 'badge-error' : 'badge-warning'}`}>
                        {signal.label}
                      </span>
                    )}
                  </div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)', marginTop: 2 }}>
                    {member.onboardingDay
                      ? 'Đặt 1:1 review mốc 30 ngày thử việc'
                      : signal.reasons.join(' · ')}
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => schedule1on1(member.name)}
              >
                <CalendarClock size={14} /> Đặt 1:1
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
