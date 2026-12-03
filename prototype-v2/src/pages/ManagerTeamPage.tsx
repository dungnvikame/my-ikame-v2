import React, { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, Check, LayoutGrid, List, Search } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateEarlySignal } from '../lib/signals';
import { Avatar } from '../components/UI';

type FilterStatus = 'all' | 'risk' | 'watch' | 'healthy' | 'new';

export const ManagerTeamPage: React.FC = () => {
  const { currentPerson, teamMembers } = useApp();
  const [searchParams] = useSearchParams();
  const initialFilter = searchParams.get('filter') as FilterStatus | null;
  const [filter, setFilter] = useState<FilterStatus>(
    initialFilter === 'risk' || initialFilter === 'watch' || initialFilter === 'healthy' || initialFilter === 'new'
      ? initialFilter
      : 'all'
  );
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');

  const filtered = useMemo(() => {
    return teamMembers.filter((m) => {
      const sig = evaluateEarlySignal(m);
      if (filter === 'risk' && sig.level !== 'risk') return false;
      if (filter === 'watch' && sig.level !== 'watch') return false;
      if (filter === 'healthy' && sig.level !== 'healthy') return false;
      if (filter === 'new' && !m.onboardingDay) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return m.name.toLowerCase().includes(q) || m.title.toLowerCase().includes(q) || m.team.toLowerCase().includes(q);
      }
      return true;
    });
  }, [teamMembers, filter, query]);

  return (
    <div className="ux-page">
      <header className="ux-header">
        <div>
          <h1 className="ux-title">Đội ngũ trực tiếp ({teamMembers.length})</h1>
          <p className="ux-sub">
            Phạm vi quản lý đồng bộ HRIS của {currentPerson.name} · Không hiển thị dữ liệu lương hay thông tin nhạy cảm
          </p>
        </div>
      </header>

      {/* M3 Filter Chips + Pill Search + Segmented View Mode */}
      <div className="m3-toolbar">
        <div className="m3-chips">
          {(
            [
              { id: 'all', label: 'Tất cả' },
              { id: 'risk', label: 'Cần quan tâm sớm' },
              { id: 'watch', label: 'Cần theo dõi' },
              { id: 'healthy', label: 'Ổn định' },
              { id: 'new', label: 'Người mới (<60 ngày)' },
            ] as { id: FilterStatus; label: string }[]
          ).map((f) => (
            <button
              key={f.id}
              type="button"
              className={`m3-chip ${filter === f.id ? 'active' : ''}`}
              onClick={() => setFilter(f.id)}
            >
              {filter === f.id && <Check size={12} />}
              {f.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
          <div className="m3-search-wrap" style={{ flex: '0 1 220px', minWidth: 180 }}>
            <Search size={14} style={{ position: 'absolute', left: 13, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input
              className="m3-search-input"
              style={{ height: 34, fontSize: 12.5 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm thành viên..."
            />
          </div>
          <div className="m3-segmented" style={{ padding: 2 }}>
            <button
              type="button"
              className={`m3-seg-btn ${viewMode === 'grid' ? 'active' : ''}`}
              style={{ height: 28, padding: '0 10px' }}
              onClick={() => setViewMode('grid')}
              aria-label="Xem dạng thẻ"
            >
              <LayoutGrid size={14} />
            </button>
            <button
              type="button"
              className={`m3-seg-btn ${viewMode === 'table' ? 'active' : ''}`}
              style={{ height: 28, padding: '0 10px' }}
              onClick={() => setViewMode('table')}
              aria-label="Xem dạng bảng"
            >
              <List size={14} />
            </button>
          </div>
        </div>
      </div>

      {viewMode === 'grid' ? (
        <div className="ux-grid-3">
          {filtered.map((m) => {
            const sig = evaluateEarlySignal(m);
            return (
              <Link key={m.id} to={`/manager/team/${m.id}`} className="ux-card ux-card-hover" style={{ gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                  <Avatar person={m} size={42} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{m.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{m.title}</div>
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  <span className={`badge ${sig.level === 'risk' ? 'badge-error' : sig.level === 'watch' ? 'badge-warning' : 'badge-success'}`}>
                    {sig.label}
                  </span>
                  {m.onboardingDay && <span className="badge badge-info">Ngày {m.onboardingDay}/60</span>}
                </div>

                <div className="grid-2" style={{ gap: 8 }}>
                  <div className="ux-tonal-box" style={{ padding: '10px 12px' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>EKS (iGoal)</div>
                    <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
                      {m.pulse?.eksScore ?? 80}/100
                    </div>
                  </div>
                  <div className="ux-tonal-box" style={{ padding: '10px 12px' }}>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Kudos (2 tuần)</div>
                    <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
                      {m.pulse?.kudosReceived2Weeks ?? 0} lượt
                    </div>
                  </div>
                </div>

                <div style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                  <span>1:1 gần nhất: {m.pulse?.last1on1 || '—'}</span>
                  <span style={{ color: 'var(--brand-primary-fg)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    360° <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      ) : (
        <div className="ux-card" style={{ padding: 0, overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-primary)', textAlign: 'left', color: 'var(--text-tertiary)', fontSize: 12 }}>
                <th style={{ padding: '14px 18px' }}>Thành viên</th>
                <th style={{ padding: '14px 12px' }}>Trạng thái</th>
                <th style={{ padding: '14px 12px' }}>EKS (iGoal)</th>
                <th style={{ padding: '14px 12px' }}>Check-in OKR</th>
                <th style={{ padding: '14px 12px' }}>1:1 gần nhất</th>
                <th style={{ padding: '14px 18px', textAlign: 'right' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((m) => {
                const sig = evaluateEarlySignal(m);
                return (
                  <tr key={m.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '12px 18px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <Avatar person={m} size={32} />
                        <div>
                          <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>{m.name}</div>
                          <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{m.title} · {m.team}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px 12px' }}>
                      <span className={`badge ${sig.level === 'risk' ? 'badge-error' : sig.level === 'watch' ? 'badge-warning' : 'badge-success'}`}>
                        {sig.label}
                      </span>
                    </td>
                    <td style={{ padding: '12px 12px' }} className="tabular">
                      <strong>{m.pulse?.eksScore}</strong>/100
                    </td>
                    <td style={{ padding: '12px 12px' }}>
                      {m.pulse?.okrCheckinStatus === 'on_time' ? 'Đúng hạn' : 'Trễ hạn'}
                    </td>
                    <td style={{ padding: '12px 12px' }} className="tabular">
                      {m.pulse?.last1on1}
                    </td>
                    <td style={{ padding: '12px 18px', textAlign: 'right' }}>
                      <Link to={`/manager/team/${m.id}`} className="btn btn-secondary btn-sm">
                        Hồ sơ 360°
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
