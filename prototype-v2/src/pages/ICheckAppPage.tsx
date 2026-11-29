import React, { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import {
  Building2,
  Calendar,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  HelpCircle,
  Home,
  Palmtree,
  Sparkles,
  TimerReset,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar } from '../components/UI';
import { OfficialAppGlyph } from '../lib/workspaceApps';

type CalStatus = 'on_time' | 'late' | 'holiday' | 'wfh' | 'none';
type PresenceFilter = 'all' | 'office' | 'wfh' | 'away';

interface CalCell {
  day: number;
  status: CalStatus;
  note?: string;
  isToday?: boolean;
}

const NOV_2026_CELLS: CalCell[] = [
  { day: 1, status: 'none' },
  { day: 2, status: 'on_time', note: 'Vào 08:22 · Đúng giờ' },
  { day: 3, status: 'late', note: 'Vào 08:41 · Muộn 11 phút' },
  { day: 4, status: 'on_time', note: 'Vào 08:21 · Đúng giờ' },
  { day: 5, status: 'on_time', note: 'Vào 08:19 · Đúng giờ' },
  { day: 6, status: 'wfh', note: 'WFH Hybrid (Đã duyệt)' },
  { day: 7, status: 'none' },
  { day: 8, status: 'none' },
  { day: 9, status: 'late', note: 'Vào 09:30 · Xin đi muộn (Đã duyệt)' },
  { day: 10, status: 'on_time', note: 'Vào 08:26 · Đúng giờ' },
  { day: 11, status: 'on_time', note: 'Vào 08:24 · Đúng giờ' },
  { day: 12, status: 'wfh', note: 'WFH Hybrid (Đã duyệt)' },
  { day: 13, status: 'on_time', note: 'Vào 08:28 · Đúng giờ' },
  { day: 14, status: 'none' },
  { day: 15, status: 'none' },
  { day: 16, status: 'late', note: 'Về sớm 16:00 (Đã duyệt)' },
  { day: 17, status: 'on_time', note: 'Vào 08:23 · Đúng giờ' },
  { day: 18, status: 'on_time', note: 'Vào 08:18 · Đúng giờ' },
  { day: 19, status: 'wfh', note: 'WFH Hybrid (Đã duyệt)' },
  { day: 20, status: 'on_time', note: 'Vào 08:20 · Đúng giờ' },
  { day: 21, status: 'none' },
  { day: 22, status: 'none' },
  { day: 23, status: 'on_time', note: 'Vào 08:25 · Đúng giờ' },
  { day: 24, status: 'holiday', note: 'Nghỉ phép năm 1 ngày' },
  { day: 25, status: 'on_time', note: 'Vào 08:21 · Đúng giờ' },
  { day: 26, status: 'on_time', note: 'Vào 08:17 · Đúng giờ' },
  { day: 27, status: 'on_time', note: 'Hôm nay · Chấm công thời gian thực', isToday: true },
  { day: 28, status: 'none' },
  { day: 29, status: 'none' },
  { day: 30, status: 'none' },
];

export const ICheckAppPage: React.FC = () => {
  const { pathname } = useLocation();
  const {
    currentPerson,
    people,
    checkedInByPerson,
    isCheckedInToday,
    performCheckIn,
    requests,
    openAiWithPrompt,
    pushToast,
  } = useApp();

  const [selectedDay, setSelectedDay] = useState<CalCell>(NOV_2026_CELLS[26]);
  const [presenceFilter, setPresenceFilter] = useState<PresenceFilter>('all');

  // Real-time Team Presence ("Hôm nay team ai vắng / WFH?") — dedicated to iCheck!
  const teamPresence = useMemo(() => {
    const raw = [
      { person: people[1], kind: 'office' as const, status: 'Văn phòng · 08:24', badge: 'badge-success', note: 'Tầng 5' },
      { person: people[2], kind: 'office' as const, status: 'Văn phòng · 08:18', badge: 'badge-success', note: 'Tầng 6' },
      { person: people[3], kind: 'office' as const, status: 'Văn phòng · 08:27', badge: 'badge-success', note: 'Tầng 4' },
      { person: people[4] || people[1], kind: 'wfh' as const, status: 'WFH hôm nay', badge: 'badge-info', note: 'Online trên Slack' },
      { person: people[5] || people[2], kind: 'away' as const, status: 'Xin đi muộn 09:30', badge: 'badge-warning', note: 'Đã duyệt qua Slack' },
      { person: people[6] || people[3], kind: 'away' as const, status: 'Nghỉ phép sáng', badge: 'badge-neutral', note: 'Quay lại 13:30' },
    ];
    // Deduplicate by person id safely
    const seen = new Set<string>();
    return raw.filter((item) => {
      if (!item.person || seen.has(item.person.id)) return false;
      seen.add(item.person.id);
      return true;
    });
  }, [people]);

  const filteredPresence = useMemo(() => {
    if (presenceFilter === 'all') return teamPresence;
    return teamPresence.filter((p) => p.kind === presenceFilter);
  }, [teamPresence, presenceFilter]);

  const officeCount = teamPresence.filter((p) => p.kind === 'office').length;
  const wfhCount = teamPresence.filter((p) => p.kind === 'wfh').length;
  const awayCount = teamPresence.filter((p) => p.kind === 'away').length;

  // Watchers sub-view ("Người quan tâm")
  if (pathname.includes('/watchers')) {
    return (
      <div className="ux-page">
        <header className="ux-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 13 }}>
              <OfficialAppGlyph brandId="icheck" size={30} />
            </span>
            <div>
              <h1 className="ux-title">Hôm nay team ai ở văn phòng / WFH?</h1>
              <p className="ux-sub">Trạng thái làm việc thời gian thực (27/11/2026) của các đồng nghiệp bạn theo dõi</p>
            </div>
          </div>
          <div className="m3-chips">
            {(
              [
                { id: 'all', label: `Tất cả (${teamPresence.length})` },
                { id: 'office', label: `Văn phòng (${officeCount})` },
                { id: 'wfh', label: `WFH (${wfhCount})` },
                { id: 'away', label: `Vắng / Muộn (${awayCount})` },
              ] as { id: PresenceFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                className={`m3-chip ${presenceFilter === f.id ? 'active' : ''}`}
                onClick={() => setPresenceFilter(f.id)}
              >
                {presenceFilter === f.id && <Check size={12} />}
                {f.label}
              </button>
            ))}
          </div>
        </header>

        <section className="ux-grid-3">
          {filteredPresence.map((row) => (
            <div key={row.person.id} className="ux-card" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
                  <Avatar person={row.person} size={40} />
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {row.person.name}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      {row.person.title}
                    </div>
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
                <span className={`badge ${row.badge}`}>{row.status}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{row.note}</span>
              </div>
            </div>
          ))}
        </section>
      </div>
    );
  }

  const checkInTime = checkedInByPerson[currentPerson.id] || '08:22';
  const lb = currentPerson.leaveBalance;
  const leavePct = Math.min(100, Math.round((lb.annualRemaining / Math.max(1, lb.annualTotal)) * 100));
  const myRequests = requests.filter((r) => r.personId === currentPerson.id);

  return (
    <div className="ux-page">
      {/* 1. Luminous M3 iCheck Masthead */}
      <header className="ux-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <span className="m3-logo-tile" style={{ width: 44, height: 44, borderRadius: 14 }}>
            <OfficialAppGlyph brandId="icheck" size={32} />
          </span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h1 className="ux-title">iCheck · Chấm công & Phép</h1>
              <span className="m3-mini-pill spark">
                <Flame size={11} /> 5 ngày đúng giờ
              </span>
            </div>
            <p className="ux-sub">
              Thứ Sáu, 27/11/2026 · Ca chuẩn 08:30 – 17:30 · Duyệt đề xuất tức thì qua Slack
            </p>
          </div>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => openAiWithPrompt('Chính sách chấm công & nghỉ phép thế nào?')}
        >
          <HelpCircle size={14} /> Hỏi AI chính sách công
        </button>
      </header>

      {/* 2. Top Row: Expressive Check-in Hero + Leave Balance Summary */}
      <div className="ux-split-wide">
        <section className="ux-card" style={{ gap: 16 }}>
          <button
            type="button"
            onClick={() => {
              if (!isCheckedInToday) performCheckIn();
              else pushToast({ title: `Đã ghi nhận chấm công lúc ${checkInTime}`, description: 'Hệ thống đã đồng bộ iCheck & bảng công tháng 11.', tone: 'info' });
            }}
            className={`ux-checkin-hero ${isCheckedInToday ? 'done' : 'ready'}`}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, width: '100%' }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 12, fontWeight: 600, opacity: 0.9, letterSpacing: '0.02em', textTransform: 'uppercase' }}>
                  {isCheckedInToday ? 'Đã ghi nhận hôm nay' : 'Sẵn sàng bắt đầu ngày mới'}
                </div>
                <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, lineHeight: 1.2, marginTop: 4 }}>
                  {isCheckedInToday ? `Vào ca lúc ${checkInTime}` : 'Bấm Chấm công ngay'}
                </div>
                <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>
                  {isCheckedInToday ? 'Ca tiêu chuẩn 08:30 – 17:30 · Tự động đồng bộ HRIS' : 'Chấm công 1 chạm · Giữ chuỗi đúng giờ T2–T6'}
                </div>
              </div>
              <span className="ux-checkin-orb">
                {isCheckedInToday ? <CheckCircle2 size={26} /> : <Clock size={26} />}
              </span>
            </div>

            {/* Subtle shift progress track */}
            <div className="ux-shift-bar">
              <div className="ux-shift-fill" style={{ width: isCheckedInToday ? '68%' : '0%' }} />
            </div>
          </button>

          {/* 4 Sleek Quick-Request Pills */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(145px, 1fr))', gap: 8 }}>
            {[
              { label: 'Xin đi muộn / về sớm', icon: CalendarClock, prompt: 'Xin đi muộn 60 phút ngày mai' },
              { label: 'Xin nghỉ phép', icon: Calendar, prompt: 'Xin nghỉ phép năm ngày thứ 6' },
              { label: 'Quên chấm công', icon: TimerReset, prompt: 'Bổ sung quên chấm công sáng nay' },
              { label: 'Đăng ký WFH', icon: Home, prompt: 'Đăng ký WFH thứ 2 tuần tới' },
            ].map((act) => {
              const Icon = act.icon;
              return (
                <button
                  key={act.label}
                  type="button"
                  className="ux-action-tile"
                  onClick={() => openAiWithPrompt(act.prompt)}
                >
                  <Icon size={15} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  <span>{act.label}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Leave Balance Card (M3 Expressive Numbers) */}
        <section className="ux-card" style={{ gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <h2 className="ux-card-title">Quỹ ngày phép 2026</h2>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--brand-primary-fg)' }}
              onClick={() => openAiWithPrompt('Số dư phép năm của tôi')}
            >
              Chi tiết AI
            </button>
          </div>

          <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 12.5, color: 'var(--text-secondary)', fontWeight: 500 }}>Phép năm còn lại</span>
              <span className="tabular" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                Tổng {lb.annualTotal} ngày/năm
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 6 }}>
              <span className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 36, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1 }}>
                {String(lb.annualRemaining).replace('.', ',')}
              </span>
              <span style={{ fontSize: 13.5, color: 'var(--text-secondary)', fontWeight: 600 }}>ngày</span>
            </div>
            <div className="progress-track" style={{ height: 7 }}>
              <div className="progress-fill" style={{ width: `${leavePct}%`, background: 'linear-gradient(90deg, #F76226 0%, #FFB347 100%)' }} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
            <div className="ux-mini-stat">
              <span>Bảo lưu</span>
              <strong className="tabular">{lb.carriedOver}</strong>
            </div>
            <div className="ux-mini-stat">
              <span>Phép ốm</span>
              <strong className="tabular">{lb.sickRemaining}</strong>
            </div>
            <div className="ux-mini-stat">
              <span>Phép hỉ</span>
              <strong className="tabular">{lb.weddingLeave}</strong>
            </div>
          </div>
        </section>
      </div>

      {/* 3. SIGNATURE iCHECK WIDGET: "Hôm nay team ai vắng / WFH?" */}
      <section className="ux-card" style={{ gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
            <Users size={17} style={{ color: 'var(--ikame-orange)' }} />
            <h2 className="ux-card-title">Hôm nay team ai ở văn phòng · WFH · Vắng?</h2>
          </div>

          <div className="m3-chips">
            {(
              [
                { id: 'all', label: `Tất cả (${teamPresence.length})` },
                { id: 'office', label: `Văn phòng (${officeCount})` },
                { id: 'wfh', label: `WFH (${wfhCount})` },
                { id: 'away', label: `Vắng / Muộn (${awayCount})` },
              ] as { id: PresenceFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                className={`m3-chip ${presenceFilter === f.id ? 'active' : ''}`}
                style={{ height: 28, fontSize: 12 }}
                onClick={() => setPresenceFilter(f.id)}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="ux-presence-strip">
          {filteredPresence.map((row) => (
            <div key={row.person.id} className="ux-presence-pill">
              <Avatar person={row.person} size={32} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {row.person.name.split(' ').slice(-2).join(' ')}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11.5, color: 'var(--text-tertiary)' }}>
                  {row.kind === 'office' && <Building2 size={11} style={{ color: 'var(--success-fg)' }} />}
                  {row.kind === 'wfh' && <Home size={11} style={{ color: 'var(--info-fg)' }} />}
                  {row.kind === 'away' && <Clock size={11} style={{ color: 'var(--ikame-orange)' }} />}
                  <span>{row.status}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Bottom Row: Monthly Attendance Calendar + Đề xuất của bạn */}
      <div className="grid-2" style={{ gap: 18 }}>
        <section className="ux-card" style={{ gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-strong)' }}>
                Tháng 11, 2026
              </span>
              <button type="button" className="btn-icon" style={{ width: 28, height: 28 }} aria-label="Tháng trước">
                <ChevronLeft size={16} />
              </button>
              <button type="button" className="btn-icon" style={{ width: 28, height: 28 }} aria-label="Tháng sau">
                <ChevronRight size={16} />
              </button>
            </div>
            <div style={{ display: 'flex', gap: 6 }}>
              <button
                type="button"
                className="btn btn-dim btn-sm"
                onClick={() => pushToast({ title: 'Bảng công tháng 11 hợp lệ (20/20 ngày làm việc)', tone: 'success' })}
              >
                Kiểm tra công
              </button>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => pushToast({ title: 'Đã gửi xác nhận chốt công tháng 11/2026', tone: 'success' })}
              >
                Chốt công
              </button>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 4, textAlign: 'center', fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)' }}>
            {['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'].map((d) => (
              <div key={d} style={{ padding: '2px 0' }}>{d}</div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 6 }}>
            {NOV_2026_CELLS.map((cell) => {
              const isSelected = selectedDay.day === cell.day;
              return (
                <button
                  key={cell.day}
                  type="button"
                  onClick={() => setSelectedDay(cell)}
                  className={`ux-cal-cell ${isSelected ? 'selected' : ''} ${cell.isToday ? 'today' : ''}`}
                >
                  <span className="tabular" style={{ fontSize: 12.5, fontWeight: cell.isToday || isSelected ? 700 : 500, color: cell.status === 'none' ? 'var(--text-tertiary)' : 'var(--text-strong)' }}>
                    {cell.day}
                  </span>
                  {cell.status === 'on_time' && <CheckCircle2 size={13} style={{ color: 'var(--success-solid)' }} />}
                  {cell.status === 'late' && <Clock size={13} style={{ color: 'var(--ikame-orange)' }} />}
                  {cell.status === 'wfh' && <Home size={13} style={{ color: 'var(--info-solid)' }} />}
                  {cell.status === 'holiday' && <Palmtree size={13} style={{ color: '#7C3AED' }} />}
                </button>
              );
            })}
          </div>

          {selectedDay.note && (
            <div className="ux-tonal-box" style={{ padding: '10px 14px', fontSize: 12.5, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <strong>Ngày {selectedDay.day}/11/2026</strong>
              <span style={{ color: 'var(--text-secondary)' }}>{selectedDay.note}</span>
            </div>
          )}

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, paddingTop: 10, borderTop: '1px solid var(--border-subtle)', fontSize: 11.5, color: 'var(--text-secondary)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <CheckCircle2 size={12.5} style={{ color: 'var(--success-solid)' }} /> Đúng giờ
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Home size={12.5} style={{ color: 'var(--info-solid)' }} /> WFH
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Clock size={12.5} style={{ color: 'var(--ikame-orange)' }} /> Muộn / Về sớm
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Palmtree size={12.5} style={{ color: '#7C3AED' }} /> Nghỉ phép
            </span>
          </div>
        </section>

        {/* Đề xuất của bạn */}
        <section className="ux-card" style={{ gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <h2 className="ux-card-title">Đề xuất gần đây của bạn</h2>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ color: 'var(--brand-primary-fg)' }}
              onClick={() => openAiWithPrompt('Xin nghỉ phép năm ngày thứ 6')}
            >
              <Sparkles size={13} /> Tạo nhanh AI
            </button>
          </div>

          <div className="clean-list">
            {myRequests.map((r) => (
              <div key={r.id} className="clean-row">
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-strong)' }}>{r.type}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)', marginTop: 2 }}>
                    {r.dateRange} · {r.summary}
                  </div>
                </div>
                <span className={`badge ${r.status === 'Đã duyệt' ? 'badge-success' : r.status === 'Từ chối' ? 'badge-error' : 'badge-warning'}`}>
                  {r.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
