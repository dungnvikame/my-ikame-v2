import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Clock,
  DoorOpen,
  MapPin,
  Plus,
  Sparkles,
  Video,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface CalSlot {
  id: string;
  dayIndex: number;
  time: string;
  title: string;
  location: string;
  tone: 'blue' | 'green' | 'orange' | 'violet';
  live?: boolean;
  link?: string;
}

const DAYS = [
  { label: 'T2', date: '23' },
  { label: 'T3', date: '24' },
  { label: 'T4', date: '25' },
  { label: 'T5', date: '26' },
  { label: 'T6', date: '27', isToday: true },
  { label: 'T7', date: '28' },
  { label: 'CN', date: '29' },
];

const SLOTS: CalSlot[] = [
  { id: 's1', dayIndex: 0, time: '09:30 – 10:30', title: 'Weekly Sync Team Business Management', location: 'Phòng Sao Hoả · Tầng 5', tone: 'blue' },
  { id: 's2', dayIndex: 1, time: '14:00 – 15:00', title: 'Review iGoal V2 EKS H2/2026', location: 'Google Meet', tone: 'orange', link: '/igoal/my-eks' },
  { id: 's3', dayIndex: 2, time: '10:00 – 11:00', title: '1:1 đồng hành cùng Phạm Gia Huy (Ngày 32)', location: 'Focus Booth B2', tone: 'violet', link: '/manager/team/u-huy' },
  { id: 's4', dayIndex: 3, time: '15:00 – 16:30', title: 'Sync MCP Gateway × AI Platform', location: 'Hội trường Tầng 5', tone: 'blue' },
  { id: 's5', dayIndex: 4, time: '09:30 – 11:00', title: 'iKame Coffee Talk: AI-Native Culture', location: 'Pantry Lounge · Tầng 4', tone: 'green', live: true, link: '/icom/events/ev-coffee-talk' },
  { id: 's6', dayIndex: 4, time: '14:00 – 15:00', title: 'Review UI Material 3 · My iKame & iWiki', location: 'Phòng Sao Hoả · Tầng 5', tone: 'blue' },
  { id: 's7', dayIndex: 4, time: '16:30 – 17:00', title: 'Check-in OKR Tuần 48', location: 'iGoal V2', tone: 'orange', link: '/igoal/my-eks' },
];

const TONE_STYLE: Record<CalSlot['tone'], { bg: string; fg: string }> = {
  blue: { bg: 'rgba(26, 115, 232, 0.08)', fg: '#1A73E8' },
  green: { bg: 'rgba(24, 128, 56, 0.08)', fg: '#188038' },
  orange: { bg: 'rgba(247, 98, 38, 0.09)', fg: '#F76226' },
  violet: { bg: 'rgba(124, 58, 237, 0.09)', fg: '#7C3AED' },
};

const QUICK_ROOMS = [
  { name: 'Phòng Sao Hoả · T5', status: 'Trống 15:00 – 17:00', seats: '8 chỗ' },
  { name: 'Focus Booth B2 · T5', status: 'Trống ngay bây giờ', seats: '2 chỗ' },
  { name: 'Phòng Hải Âu · T6', status: 'Trống 16:00 – 17:30', seats: '12 chỗ' },
];

export const CalendarPage: React.FC = () => {
  const { openAiWithPrompt } = useApp();
  const [selectedDay, setSelectedDay] = useState(4); // Friday 27/11

  const daySlots = SLOTS.filter((s) => s.dayIndex === selectedDay);
  const focusHours = Math.max(2, 8 - daySlots.length * 1.2).toFixed(1);

  return (
    <div className="ux-page">
      <header className="ux-header">
        <div>
          <h1 className="ux-title">Lịch làm việc</h1>
          <p className="ux-sub">Tháng 11, 2026 · Đồng bộ Google Calendar, phòng họp & sự kiện iKame</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openAiWithPrompt('Tìm khung giờ trống đặt 1:1 30 phút tuần này')}
          >
            <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> AI tìm giờ trống
          </button>
          <button
            type="button"
            className="m3-cta-primary"
            style={{ height: 38, padding: '0 16px', fontSize: 13 }}
            onClick={() => openAiWithPrompt('Đặt phòng họp chiều nay')}
          >
            <Plus size={15} /> Đặt phòng họp
          </button>
        </div>
      </header>

      {/* Google Calendar M3 Week Strip */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, minmax(0, 1fr))', gap: 8 }}>
        {DAYS.map((d, idx) => {
          const active = selectedDay === idx;
          const slots = SLOTS.filter((s) => s.dayIndex === idx);
          return (
            <button
              key={d.date}
              type="button"
              onClick={() => setSelectedDay(idx)}
              style={{
                padding: '13px 8px',
                borderRadius: 18,
                border: `1.5px solid ${active ? 'var(--brand-primary)' : 'var(--border-primary)'}`,
                background: active ? 'var(--brand-primary-subtle)' : 'var(--bg-surface)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 5,
                transition: 'transform 180ms cubic-bezier(0.2, 0, 0, 1), border-color 150ms ease, background 150ms ease',
              }}
            >
              <span style={{ fontSize: 11.5, fontWeight: 600, color: active ? 'var(--brand-primary-fg)' : 'var(--text-tertiary)' }}>
                {d.label}
              </span>
              <span
                className="tabular"
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 'var(--r-full)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 15,
                  fontWeight: 700,
                  background: d.isToday ? '#F76226' : 'transparent',
                  color: d.isToday ? '#FFFFFF' : 'var(--text-strong)',
                }}
              >
                {d.date}
              </span>
              <div style={{ display: 'flex', gap: 3, height: 6, alignItems: 'center' }}>
                {slots.length > 0 ? (
                  slots.slice(0, 3).map((s) => (
                    <span key={s.id} style={{ width: 5, height: 5, borderRadius: 99, background: TONE_STYLE[s.tone].fg }} />
                  ))
                ) : (
                  <span style={{ fontSize: 10, color: 'var(--text-tertiary)' }}>Trống</span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Agenda + Quick Room Availability Rail */}
      <div className="ux-split-wide">
        <section className="ux-card" style={{ gap: 14 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <CalendarDays size={17} style={{ color: 'var(--ikame-orange)' }} />
              <h2 className="ux-card-title">
                Lịch trình {DAYS[selectedDay].label}, {DAYS[selectedDay].date}/11/2026
              </h2>
            </div>
            <span className="m3-mini-pill success">~{focusHours}h tập trung sâu</span>
          </div>

          {daySlots.length === 0 ? (
            <div className="empty-state" style={{ padding: '32px 16px' }}>
              Không có cuộc họp nào trong ngày này — trọn vẹn thời gian tập trung sâu!
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {daySlots.map((slot) => {
                const st = TONE_STYLE[slot.tone];
                const body = (
                  <div
                    style={{
                      padding: '15px 18px',
                      borderRadius: 16,
                      background: st.bg,
                      borderLeft: `4px solid ${st.fg}`,
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 10,
                    }}
                  >
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                        <span style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>
                          {slot.title}
                        </span>
                        {slot.live && (
                          <span className="m3-mini-pill success">● Đang diễn ra</span>
                        )}
                      </div>
                      <div style={{ display: 'flex', gap: 14, fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 5, flexWrap: 'wrap' }}>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }} className="tabular">
                          <Clock size={13} /> {slot.time}
                        </span>
                        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                          {slot.location.includes('Meet') ? <Video size={13} /> : <MapPin size={13} />} {slot.location}
                        </span>
                      </div>
                    </div>
                    {slot.link && (
                      <span className="m3-open-pill">
                        Mở <ArrowRight size={12} />
                      </span>
                    )}
                  </div>
                );
                return slot.link ? (
                  <Link key={slot.id} to={slot.link}>{body}</Link>
                ) : (
                  <div key={slot.id}>{body}</div>
                );
              })}
            </div>
          )}
        </section>

        {/* Right: Quick Available Meeting Rooms */}
        <section className="ux-card" style={{ gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <DoorOpen size={16} style={{ color: 'var(--brand-primary-fg)' }} />
            <h2 className="ux-card-title">Phòng họp đang trống</h2>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {QUICK_ROOMS.map((room) => (
              <div key={room.name} className="ux-tonal-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>{room.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                    {room.status} · {room.seats}
                  </div>
                </div>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => openAiWithPrompt(`Đặt ${room.name} chiều nay`)}
                >
                  Đặt nhanh
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
