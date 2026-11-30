import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  DoorOpen,
  ExternalLink,
  MapPin,
  Plus,
  Sparkles,
  Trash2,
  Users,
  Video,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, Modal } from '../components/UI';

type CalCategory = 'meeting' | 'event' | 'okr' | 'oneonone' | 'focus';
type CalView = 'week' | 'day' | 'agenda';

interface CalEvent {
  id: string;
  dayIndex: number; // 0 = T2 (23/11) .. 6 = CN (29/11)
  startHour: number; // e.g. 9.5 = 09:30
  endHour: number; // e.g. 10.5 = 10:30
  title: string;
  location: string;
  category: CalCategory;
  isMeet?: boolean;
  attendeeIds?: string[];
  note?: string;
  link?: string;
  live?: boolean;
  userCreated?: boolean;
}

interface RoomInfo {
  id: string;
  name: string;
  floor: string;
  seats: number;
  equipment: string;
  busyHours: number[]; // hours 9..17
}

const WEEK_DAYS = [
  { index: 0, label: 'T2', full: 'Thứ 2, 23/11', date: 23 },
  { index: 1, label: 'T3', full: 'Thứ 3, 24/11', date: 24 },
  { index: 2, label: 'T4', full: 'Thứ 4, 25/11', date: 25 },
  { index: 3, label: 'T5', full: 'Thứ 5, 26/11', date: 26 },
  { index: 4, label: 'T6', full: 'Thứ 6, 27/11', date: 27, isToday: true },
  { index: 5, label: 'T7', full: 'Thứ 7, 28/11', date: 28 },
  { index: 6, label: 'CN', full: 'Chủ nhật, 29/11', date: 29 },
];

const HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
const HOUR_HEIGHT = 64; // px per hour matching .gcal-hour-cell

const CATEGORY_META: Record<CalCategory, { label: string; color: string; bg: string }> = {
  meeting: { label: 'Cuộc họp & Team', color: 'var(--primary-text)', bg: 'rgba(242, 101, 34, 0.12)' },
  event: { label: 'Sự kiện iKame', color: '#188038', bg: 'rgba(24, 128, 56, 0.13)' },
  okr: { label: 'Mục tiêu & OKR', color: '#F76226', bg: 'rgba(247, 98, 38, 0.13)' },
  oneonone: { label: '1:1 & Mentoring', color: '#8E24AA', bg: 'rgba(142, 36, 170, 0.12)' },
  focus: { label: 'Giờ tập trung (Focus)', color: '#00897B', bg: 'rgba(0, 137, 123, 0.12)' },
};

const INITIAL_EVENTS_CAL: CalEvent[] = [
  {
    id: 'c1',
    dayIndex: 0,
    startHour: 9.5,
    endHour: 10.5,
    title: 'Weekly Sync Team Business Management',
    location: 'Phòng Sao Hoả · Tầng 5',
    category: 'meeting',
    attendeeIds: ['u-an', 'u-mai', 'u-huy', 'u-khoa'],
    note: 'Cập nhật tiến độ My iKame V2, iGoal và iWiki AI Search.',
  },
  {
    id: 'c2',
    dayIndex: 0,
    startHour: 14,
    endHour: 15.5,
    title: 'Focus: Viết PRD luồng Đề xuất & Đặt phòng họp',
    location: 'Không làm phiền',
    category: 'focus',
  },
  {
    id: 'c3',
    dayIndex: 1,
    startHour: 10,
    endHour: 11,
    title: 'Review thiết kế iGoal Checkpoint',
    location: 'Google Meet',
    isMeet: true,
    category: 'okr',
    attendeeIds: ['u-an', 'u-mai', 'u-linh'],
    link: '/igoal/checkpoint',
  },
  {
    id: 'c4',
    dayIndex: 1,
    startHour: 14,
    endHour: 15,
    title: 'Sync tiến độ QA Agent & Test phân quyền',
    location: 'Phòng Hải Âu · Tầng 6',
    category: 'meeting',
    attendeeIds: ['u-an', 'u-khoa'],
  },
  {
    id: 'c5',
    dayIndex: 2,
    startHour: 10,
    endHour: 11,
    title: '1:1 đồng hành cùng Phạm Gia Huy (Ngày 32)',
    location: 'Focus Booth B2 · Tầng 5',
    category: 'oneonone',
    attendeeIds: ['u-an', 'u-huy'],
    note: 'Review trải nghiệm tháng đầu hội nhập và mục tiêu thử việc.',
    link: '/manager/team/u-huy',
  },
  {
    id: 'c6',
    dayIndex: 2,
    startHour: 12.25,
    endHour: 13.25,
    title: 'AI Guild · Lunch & Demo Vibe Coding',
    location: 'Pantry Lounge · Tầng 4',
    category: 'event',
    attendeeIds: ['u-an', 'u-mai', 'u-huy', 'u-khoa'],
    link: '/icom/clubs/club-ai',
  },
  {
    id: 'c7',
    dayIndex: 3,
    startHour: 15,
    endHour: 16.5,
    title: 'Sync MCP Gateway × AI Platform',
    location: 'Hội trường Tầng 5 & Meet',
    isMeet: true,
    category: 'meeting',
    attendeeIds: ['u-an', 'u-huy', 'u-mai'],
  },
  {
    id: 'c8',
    dayIndex: 4,
    startHour: 9.5,
    endHour: 11,
    title: 'iKame Coffee Talk: AI-Native Culture',
    location: 'Pantry Lounge · Tầng 4',
    category: 'event',
    live: true,
    attendeeIds: ['u-an', 'u-ngoc', 'u-huy', 'u-mai'],
    note: 'Trò chuyện thân mật giữa thành viên mới, Buddy và Ban Lãnh đạo.',
    link: '/icom/events/ev-coffee-talk',
  },
  {
    id: 'c9',
    dayIndex: 4,
    startHour: 14,
    endHour: 15,
    title: 'Review UI Material 3 · My iKame & iWiki',
    location: 'Phòng Sao Hoả · Tầng 5',
    isMeet: true,
    category: 'meeting',
    attendeeIds: ['u-an', 'u-mai', 'u-ngoc'],
    note: 'Nghiệm thu giao diện Feed, Sự kiện, CLB và Lịch làm việc.',
  },
  {
    id: 'c10',
    dayIndex: 4,
    startHour: 15.5,
    endHour: 16.5,
    title: 'Focus: Chốt roadmap Q1/2027',
    location: 'Không làm phiền',
    category: 'focus',
  },
  {
    id: 'c11',
    dayIndex: 4,
    startHour: 16.5,
    endHour: 17.5,
    title: 'Check-in OKR Tuần 48',
    location: 'iGoal',
    category: 'okr',
    link: '/igoal/my-eks',
  },
  {
    id: 'c12',
    dayIndex: 5,
    startHour: 8,
    endHour: 9.5,
    title: 'iKame Runners Club · Long Run Hồ Tây',
    location: 'Vườn hoa Lạc Long Quân',
    category: 'event',
    link: '/icom/clubs/club-run',
  },
];

const MEETING_ROOMS: RoomInfo[] = [
  { id: 'rm-mars', name: 'Phòng Sao Hoả', floor: 'Tầng 5', seats: 8, equipment: 'TV 4K · Bảng kính', busyHours: [9, 10, 14] },
  { id: 'rm-booth', name: 'Focus Booth B2', floor: 'Tầng 5', seats: 2, equipment: 'Cách âm · 1:1', busyHours: [10, 11] },
  { id: 'rm-seagull', name: 'Phòng Hải Âu', floor: 'Tầng 6', seats: 12, equipment: 'Camera họp · Mic', busyHours: [13, 14, 15] },
  { id: 'rm-moon', name: 'Phòng Mặt Trăng', floor: 'Tầng 4', seats: 6, equipment: 'TV 65" · Meet Box', busyHours: [11, 15] },
];

function formatHour(h: number): string {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

// Mini November 2026 calendar cells (Nov 1, 2026 is Sunday -> Mon-first offset = 6)
const MINI_CAL_CELLS: { day: number; inMonth: boolean; weekDayIndex?: number }[] = [
  { day: 26, inMonth: false }, { day: 27, inMonth: false }, { day: 28, inMonth: false },
  { day: 29, inMonth: false }, { day: 30, inMonth: false }, { day: 31, inMonth: false },
  { day: 1, inMonth: true },
  ...Array.from({ length: 29 }, (_, i) => {
    const d = i + 2;
    const wkIdx = d >= 23 && d <= 29 ? d - 23 : undefined;
    return { day: d, inMonth: true, weekDayIndex: wkIdx };
  }),
];

export const CalendarPage: React.FC = () => {
  const { people, currentPerson, openAiWithPrompt, pushToast } = useApp();

  const [calEvents, setCalEvents] = useState<CalEvent[]>(INITIAL_EVENTS_CAL);
  const [view, setView] = useState<CalView>('week');
  const [showWeekend, setShowWeekend] = useState(false);
  const [selectedDay, setSelectedDay] = useState<number>(4); // Friday 27/11
  const [visibleCats, setVisibleCats] = useState<Record<CalCategory, boolean>>({
    meeting: true,
    event: true,
    okr: true,
    oneonone: true,
    focus: true,
  });

  // Event detail modal
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  // Clean Minimal Google Calendar Create Event + Smart Room Modal
  const [createOpen, setCreateOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newDayIdx, setNewDayIdx] = useState(4);
  const [newStartHour, setNewStartHour] = useState(15);
  const [newDuration, setNewDuration] = useState(1); // hours
  const [newCategory, setNewCategory] = useState<CalCategory>('meeting');
  const [newMeet, setNewMeet] = useState(true);
  const [minSeats, setMinSeats] = useState(2);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('rm-mars');

  const visibleDays = showWeekend ? WEEK_DAYS : WEEK_DAYS.slice(0, 5);

  const activeEvents = useMemo(
    () => calEvents.filter((ev) => visibleCats[ev.category]),
    [calEvents, visibleCats]
  );

  const selectedEvent = calEvents.find((e) => e.id === selectedEventId) || null;

  const openCreateAt = (dayIdx: number, startH: number, roomId?: string) => {
    setNewDayIdx(dayIdx);
    setNewStartHour(startH);
    setNewDuration(1);
    setNewCategory('meeting');
    setNewMeet(true);
    setSelectedRoomId(roomId || 'rm-mars');
    setNewTitle('');
    setCreateOpen(true);
  };

  const handleSaveEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const room = MEETING_ROOMS.find((r) => r.id === selectedRoomId);
    const titleFinal = newTitle.trim() || (room ? `Họp nhanh tại ${room.name}` : 'Cuộc họp mới');
    const loc = room
      ? `${room.name} · ${room.floor}${newMeet ? ' & Meet' : ''}`
      : newMeet
        ? 'Google Meet'
        : 'Văn phòng iKame';

    const created: CalEvent = {
      id: `c-${Date.now()}`,
      dayIndex: newDayIdx,
      startHour: newStartHour,
      endHour: Math.min(18, newStartHour + newDuration),
      title: titleFinal,
      location: loc,
      category: newCategory,
      isMeet: newMeet,
      attendeeIds: [currentPerson.id, 'u-mai'],
      userCreated: true,
    };
    setCalEvents((prev) => [...prev, created]);
    setSelectedDay(newDayIdx);
    setCreateOpen(false);
    pushToast({
      title: `Đã thêm "${titleFinal}" vào Lịch`,
      description: `${WEEK_DAYS[newDayIdx].full} · ${formatHour(created.startHour)} – ${formatHour(created.endHour)}`,
      tone: 'success',
    });
  };

  const handleDeleteEvent = (id: string) => {
    setCalEvents((prev) => prev.filter((e) => e.id !== id));
    setSelectedEventId(null);
    pushToast({ title: 'Đã xoá lịch khỏi Google Calendar', tone: 'info' });
  };

  const toggleCategory = (cat: CalCategory) => {
    setVisibleCats((prev) => ({ ...prev, [cat]: !prev[cat] }));
  };

  // Filtered rooms for modal
  const candidateRooms = MEETING_ROOMS.filter((r) => r.seats >= minSeats);

  return (
    <div className="gcal-page">
      {/* Authentic Google Calendar Top Toolbar */}
      <header className="gcal-toolbar">
        <div className="gcal-toolbar-left">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setSelectedDay(4)}
          >
            Hôm nay
          </button>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2 }}>
            <button
              type="button"
              className="btn-icon"
              aria-label="Ngày trước"
              onClick={() => setSelectedDay((d) => Math.max(0, d - 1))}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="btn-icon"
              aria-label="Ngày tiếp theo"
              onClick={() => setSelectedDay((d) => Math.min(6, d + 1))}
            >
              <ChevronRight size={18} />
            </button>
          </div>
          <h1 className="gcal-month-heading">Tháng 11, 2026</h1>
        </div>

        <div className="gcal-toolbar-right">
          {view === 'week' && (
            <button
              type="button"
              className={`gfeed-format-chip ${showWeekend ? 'active' : ''}`}
              style={{ height: 34 }}
              onClick={() => setShowWeekend((w) => !w)}
            >
              Cuối tuần
            </button>
          )}

          <div className="gcal-view-seg" role="tablist" aria-label="Chế độ xem lịch">
            {(
              [
                { id: 'week', label: 'Tuần' },
                { id: 'day', label: 'Ngày' },
                { id: 'agenda', label: 'Lịch trình' },
              ] as { id: CalView; label: string }[]
            ).map((v) => (
              <button
                key={v.id}
                type="button"
                role="tab"
                aria-selected={view === v.id}
                className={`gcal-view-btn ${view === v.id ? 'active' : ''}`}
                onClick={() => setView(v.id)}
              >
                {v.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openAiWithPrompt('Tìm khung giờ trống đặt 1:1 30 phút tuần này')}
          >
            <Sparkles size={14} style={{ color: 'var(--brand-primary-fg)' }} /> AI tìm giờ
          </button>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => openCreateAt(selectedDay, 15)}
          >
            <Plus size={15} /> Tạo lịch / Đặt phòng
          </button>
        </div>
      </header>

      {/* Main 2-Column Google Calendar Shell */}
      <div className="gcal-shell">
        {/* Left Sidebar: Mini Month + Calendar Filters + Quick Room Availability */}
        <aside className="gcal-sidebar">
          {/* Mini Month Calendar */}
          <div className="gcal-side-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                Tháng 11, 2026
              </span>
              <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Tuần 48</span>
            </div>
            <div className="gcal-mini-grid">
              {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map((dow) => (
                <span key={dow} className="gcal-mini-dow">
                  {dow}
                </span>
              ))}
              {MINI_CAL_CELLS.map((cell, idx) => {
                const isToday = cell.inMonth && cell.day === 27;
                const isSel = cell.weekDayIndex !== undefined && cell.weekDayIndex === selectedDay;
                return (
                  <button
                    key={idx}
                    type="button"
                    className={`gcal-mini-day ${!cell.inMonth ? 'muted' : ''} ${isToday ? 'today' : ''} ${isSel ? 'selected' : ''}`}
                    onClick={() => {
                      if (cell.weekDayIndex !== undefined) {
                        setSelectedDay(cell.weekDayIndex);
                      }
                    }}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Calendar Source Toggles */}
          <div className="gcal-side-card">
            <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
              Lịch hiển thị
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
              {(Object.keys(CATEGORY_META) as CalCategory[]).map((cat) => {
                const meta = CATEGORY_META[cat];
                const checked = visibleCats[cat];
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => toggleCategory(cat)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      border: 'none',
                      background: 'transparent',
                      padding: '2px 0',
                      textAlign: 'left',
                      fontSize: 13,
                      color: checked ? 'var(--text-primary)' : 'var(--text-tertiary)',
                      cursor: 'pointer',
                    }}
                  >
                    <span
                      style={{
                        width: 16,
                        height: 16,
                        borderRadius: 4,
                        border: `1.5px solid ${meta.color}`,
                        background: checked ? meta.color : 'transparent',
                        color: '#ffffff',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {checked && <Check size={11} strokeWidth={3} />}
                    </span>
                    <span>{meta.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Room Finder Rail */}
          <div className="gcal-side-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
              <DoorOpen size={15} style={{ color: 'var(--brand-primary-fg)' }} />
              Phòng họp trống chiều nay
            </div>
            <div className="gfeed-rail-list">
              {MEETING_ROOMS.slice(0, 3).map((room) => (
                <div key={room.id} className="gfeed-rail-row" style={{ padding: '10px 0' }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>
                      {room.name}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', marginTop: 1 }}>
                      {room.floor} · {room.seats} chỗ · Trống 15:00
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ height: 26, padding: '0 10px', fontSize: 11.5 }}
                    onClick={() => openCreateAt(selectedDay, 15, room.id)}
                  >
                    Đặt
                  </button>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Main Calendar Area */}
        <section style={{ minWidth: 0 }}>
          {/* VIEW 1: Authentic Google Calendar Weekly Time Grid */}
          {view === 'week' && (
            <div className="gcal-board">
              <div className={`gcal-week-head ${showWeekend ? 'with-weekend' : ''}`}>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 10, fontSize: 10.5, color: 'var(--text-tertiary)' }}>
                  GMT+7
                </div>
                {visibleDays.map((d) => (
                  <button
                    key={d.index}
                    type="button"
                    className={`gcal-day-head ${d.isToday ? 'today' : ''} ${selectedDay === d.index ? 'selected' : ''}`}
                    onClick={() => setSelectedDay(d.index)}
                  >
                    <span className="gcal-day-head-dow">{d.label}</span>
                    <span className="gcal-day-head-num">{d.date}</span>
                  </button>
                ))}
              </div>

              <div className={`gcal-grid-body ${showWeekend ? 'with-weekend' : ''}`}>
                {/* Time Labels */}
                <div className="gcal-time-col">
                  {HOURS.map((h) => (
                    <div key={h} className="gcal-time-label">
                      {h === 8 ? '' : `${String(h).padStart(2, '0')}:00`}
                    </div>
                  ))}
                </div>

                {/* Day Columns */}
                {visibleDays.map((d) => {
                  const dayEvents = activeEvents.filter((ev) => ev.dayIndex === d.index);
                  return (
                    <div key={d.index} className="gcal-day-col">
                      {HOURS.map((h) => (
                        <div
                          key={h}
                          className="gcal-hour-cell"
                          title={`Bấm để tạo lịch ${d.full} lúc ${formatHour(h)}`}
                          onClick={() => openCreateAt(d.index, h)}
                        />
                      ))}

                      {/* Current Time Red Line on Today (Friday 27 at 10:15) */}
                      {d.isToday && (
                        <div
                          className="gcal-now-line"
                          style={{ top: `${(10.25 - 8) * HOUR_HEIGHT}px` }}
                        />
                      )}

                      {/* Proportional Event Cards */}
                      {dayEvents.map((ev) => {
                        const topPx = (ev.startHour - 8) * HOUR_HEIGHT + 2;
                        const heightPx = Math.max(38, (ev.endHour - ev.startHour) * HOUR_HEIGHT - 4);
                        const meta = CATEGORY_META[ev.category];
                        return (
                          <button
                            key={ev.id}
                            type="button"
                            className="gcal-event-block"
                            style={{
                              top: `${topPx}px`,
                              height: `${heightPx}px`,
                              color: meta.color,
                              background: meta.bg,
                            }}
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedEventId(ev.id);
                            }}
                          >
                            <span
                              className="gcal-event-title"
                              style={heightPx < 56 ? { WebkitLineClamp: 1 } : undefined}
                            >
                              {ev.title}
                            </span>
                            <span className="gcal-event-sub">
                              {formatHour(ev.startHour)} – {formatHour(ev.endHour)} · {ev.location}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* VIEW 2: Focused Day Timeline */}
          {view === 'day' && (() => {
            const d = WEEK_DAYS[selectedDay];
            const dayEvents = activeEvents
              .filter((ev) => ev.dayIndex === selectedDay)
              .sort((a, b) => a.startHour - b.startHour);
            return (
              <div className="gcal-board">
                <div style={{ padding: '18px 24px', borderBottom: '1px solid var(--border-primary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 600, color: d.isToday ? 'var(--primary-text)' : 'var(--text-tertiary)', textTransform: 'uppercase' }}>
                      {d.isToday ? 'Hôm nay' : 'Lịch trong ngày'}
                    </div>
                    <div style={{ fontSize: 20, fontWeight: 600, color: 'var(--text-strong)', marginTop: 2 }}>
                      {d.full}/2026
                    </div>
                  </div>
                  <span style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
                    {dayEvents.length} lịch hẹn · Bấm vào khung giờ trống để tạo nhanh
                  </span>
                </div>

                <div className="gcal-grid-body" style={{ gridTemplateColumns: '68px minmax(0, 1fr)' }}>
                  <div className="gcal-time-col">
                    {HOURS.map((h) => (
                      <div key={h} className="gcal-time-label">
                        {h === 8 ? '' : `${String(h).padStart(2, '0')}:00`}
                      </div>
                    ))}
                  </div>
                  <div className="gcal-day-col">
                    {HOURS.map((h) => (
                      <div
                        key={h}
                        className="gcal-hour-cell"
                        onClick={() => openCreateAt(selectedDay, h)}
                      />
                    ))}
                    {d.isToday && (
                      <div className="gcal-now-line" style={{ top: `${(10.25 - 8) * HOUR_HEIGHT}px` }} />
                    )}
                    {dayEvents.map((ev) => {
                      const topPx = (ev.startHour - 8) * HOUR_HEIGHT + 2;
                      const heightPx = Math.max(46, (ev.endHour - ev.startHour) * HOUR_HEIGHT - 4);
                      const meta = CATEGORY_META[ev.category];
                      return (
                        <button
                          key={ev.id}
                          type="button"
                          className="gcal-event-block"
                          style={{
                            top: `${topPx}px`,
                            height: `${heightPx}px`,
                            left: 10,
                            right: 12,
                            padding: '8px 14px',
                            color: meta.color,
                            background: meta.bg,
                          }}
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedEventId(ev.id);
                          }}
                        >
                          <span className="gcal-event-title" style={{ fontSize: 13.5 }}>{ev.title}</span>
                          <span className="gcal-event-sub" style={{ fontSize: 12 }}>
                            {formatHour(ev.startHour)} – {formatHour(ev.endHour)} · {ev.location}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })()}

          {/* VIEW 3: Clean Agenda / Schedule List */}
          {view === 'agenda' && (
            <div className="gtask-card" style={{ gap: 14 }}>
              {WEEK_DAYS.map((d) => {
                const dayEvents = activeEvents
                  .filter((ev) => ev.dayIndex === d.index)
                  .sort((a, b) => a.startHour - b.startHour);
                if (dayEvents.length === 0) return null;
                return (
                  <div key={d.index} style={{ paddingBottom: 14, borderBottom: '1px solid var(--border-subtle)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                      <span
                        className="tabular"
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 999,
                          background: d.isToday ? 'var(--primary-text)' : 'var(--bg-subtle)',
                          color: d.isToday ? '#ffffff' : 'var(--text-strong)',
                          fontWeight: 700,
                          fontSize: 14,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                        }}
                      >
                        {d.date}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: d.isToday ? 'var(--primary-text)' : 'var(--text-strong)' }}>
                        {d.full} {d.isToday ? '· Hôm nay' : ''}
                      </span>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingLeft: 42 }}>
                      {dayEvents.map((ev) => {
                        const meta = CATEGORY_META[ev.category];
                        return (
                          <button
                            key={ev.id}
                            type="button"
                            onClick={() => setSelectedEventId(ev.id)}
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'space-between',
                              gap: 14,
                              padding: '11px 16px',
                              borderRadius: 14,
                              border: '1px solid var(--border-primary)',
                              borderLeft: `4px solid ${meta.color}`,
                              background: 'var(--bg-surface)',
                              textAlign: 'left',
                              width: '100%',
                            }}
                          >
                            <div>
                              <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>{ev.title}</div>
                              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                                {formatHour(ev.startHour)} – {formatHour(ev.endHour)} · {ev.location}
                              </div>
                            </div>
                            <span style={{ fontSize: 12, fontWeight: 600, color: meta.color }}>
                              {meta.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>

      {/* Event Quick Detail Modal */}
      <Modal
        open={Boolean(selectedEvent)}
        onClose={() => setSelectedEventId(null)}
        title={selectedEvent?.title || ''}
        subtitle={selectedEvent ? CATEGORY_META[selectedEvent.category].label : undefined}
        maxWidth={500}
        footer={
          selectedEvent ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
              <div>
                {selectedEvent.userCreated && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    style={{ color: 'var(--error-fg)' }}
                    onClick={() => handleDeleteEvent(selectedEvent.id)}
                  >
                    <Trash2 size={14} /> Xoá lịch
                  </button>
                )}
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                {selectedEvent.link && (
                  <Link
                    to={selectedEvent.link}
                    className="btn btn-secondary btn-sm"
                    onClick={() => setSelectedEventId(null)}
                  >
                    Mở nội dung liên quan <ArrowRight size={13} />
                  </Link>
                )}
                {selectedEvent.isMeet && (
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      pushToast({ title: 'Đang mở phòng họp Google Meet...', tone: 'info' });
                      setSelectedEventId(null);
                    }}
                  >
                    <Video size={14} /> Tham gia Meet <ExternalLink size={12} />
                  </button>
                )}
              </div>
            </div>
          ) : undefined
        }
      >
        {selectedEvent && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="gev-meta-list" style={{ gap: 10 }}>
              <div className="gev-meta-row">
                <Clock size={15} />
                <span>
                  <strong style={{ color: 'var(--text-strong)' }}>{WEEK_DAYS[selectedEvent.dayIndex].full}</strong> ·{' '}
                  {formatHour(selectedEvent.startHour)} – {formatHour(selectedEvent.endHour)}
                </span>
              </div>
              <div className="gev-meta-row">
                {selectedEvent.isMeet ? <Video size={15} /> : <MapPin size={15} />}
                <span>{selectedEvent.location}</span>
              </div>
            </div>

            {selectedEvent.note && (
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6, padding: '12px 14px', borderRadius: 12, background: 'var(--bg-subtle)' }}>
                {selectedEvent.note}
              </p>
            )}

            {selectedEvent.attendeeIds && selectedEvent.attendeeIds.length > 0 && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  <Users size={14} /> Khách mời ({selectedEvent.attendeeIds.length})
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {selectedEvent.attendeeIds.map((pid) => {
                    const p = people.find((item) => item.id === pid);
                    if (!p) return null;
                    return (
                      <span
                        key={p.id}
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 7,
                          padding: '4px 10px 4px 5px',
                          borderRadius: 'var(--r-full)',
                          border: '1px solid var(--border-primary)',
                          fontSize: 12.5,
                          color: 'var(--text-strong)',
                        }}
                      >
                        <Avatar person={p} size={22} /> {p.name}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* Clean Minimal Google Calendar Create Event & Smart Room Finder Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Tạo lịch & Đặt phòng họp"
        subtitle="Đồng bộ trực tiếp với Google Calendar và trạng thái phòng trống theo thời gian thực"
        maxWidth={640}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setCreateOpen(false)}>
              Huỷ
            </button>
            <button type="submit" form="gcal-create-form" className="btn btn-primary">
              Lưu lịch
            </button>
          </>
        }
      >
        <form id="gcal-create-form" onSubmit={handleSaveEvent} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <input
            className="input"
            style={{ fontSize: 16, fontWeight: 600, padding: '11px 14px' }}
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Thêm tiêu đề cuộc họp..."
          />

          {/* Compact Date & Time Row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <CalendarIcon size={16} style={{ color: 'var(--text-tertiary)' }} />
            <select
              className="select"
              style={{ width: 'auto', minWidth: 140 }}
              value={newDayIdx}
              onChange={(e) => setNewDayIdx(Number(e.target.value))}
            >
              {WEEK_DAYS.map((d) => (
                <option key={d.index} value={d.index}>
                  {d.full}
                </option>
              ))}
            </select>
            <select
              className="select"
              style={{ width: 'auto' }}
              value={newStartHour}
              onChange={(e) => setNewStartHour(Number(e.target.value))}
            >
              {[8, 9, 10, 11, 13, 14, 15, 16, 17].map((h) => (
                <option key={h} value={h}>
                  {formatHour(h)}
                </option>
              ))}
            </select>
            <div style={{ display: 'inline-flex', gap: 6 }}>
              {[
                { val: 0.5, label: '30p' },
                { val: 1, label: '60p' },
                { val: 1.5, label: '90p' },
              ].map((d) => (
                <button
                  key={d.val}
                  type="button"
                  className={`gfeed-format-chip ${newDuration === d.val ? 'active' : ''}`}
                  style={{ height: 32, padding: '0 11px' }}
                  onClick={() => setNewDuration(d.val)}
                >
                  {d.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category + Google Meet Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              {(['meeting', 'oneonone', 'focus'] as CalCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`gfeed-format-chip ${newCategory === cat ? 'active' : ''}`}
                  style={{ height: 30, fontSize: 12 }}
                  onClick={() => setNewCategory(cat)}
                >
                  {CATEGORY_META[cat].label}
                </button>
              ))}
            </div>
            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 13, color: 'var(--text-primary)', cursor: 'pointer' }}>
              <input type="checkbox" checked={newMeet} onChange={(e) => setNewMeet(e.target.checked)} />
              Thêm link Google Meet
            </label>
          </div>

          {/* Visual Smart Room Finder */}
          {newCategory !== 'focus' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <DoorOpen size={15} style={{ color: 'var(--primary-text)' }} /> Chọn nhanh phòng họp trống
                </span>
                <div style={{ display: 'inline-flex', gap: 5 }}>
                  {[2, 6, 10].map((cap) => (
                    <button
                      key={cap}
                      type="button"
                      className={`gfeed-format-chip ${minSeats === cap ? 'active' : ''}`}
                      style={{ height: 26, padding: '0 9px', fontSize: 11.5 }}
                      onClick={() => setMinSeats(cap)}
                    >
                      {cap}+ chỗ
                    </button>
                  ))}
                </div>
              </div>

              <div className="gcal-room-grid">
                {candidateRooms.map((room) => {
                  const isBusy = room.busyHours.includes(Math.floor(newStartHour));
                  const selected = selectedRoomId === room.id;
                  const nextFree = [9, 10, 11, 13, 14, 15, 16, 17].find(
                    (h) => h >= newStartHour && !room.busyHours.includes(h)
                  );
                  return (
                    <button
                      key={room.id}
                      type="button"
                      className={`gcal-room-card ${selected ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedRoomId(room.id);
                        if (isBusy && nextFree) {
                          setNewStartHour(nextFree);
                        }
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
                        <span style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                          {room.name}
                        </span>
                        <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>
                          {room.floor} · {room.seats} chỗ
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: isBusy ? 'var(--warning-fg)' : 'var(--success-fg)', fontWeight: 500 }}>
                        {isBusy
                          ? nextFree
                            ? `Bận giờ này · Đổi sang ${formatHour(nextFree)}`
                            : 'Kín lịch chiều nay'
                          : `● Trống lúc ${formatHour(newStartHour)}`}
                      </div>
                      {/* 09:00 - 17:00 Mini Visual Free/Busy Bar */}
                      <div className="gcal-room-bar" title="Tình trạng 09:00 – 17:00">
                        {[9, 10, 11, 12, 13, 14, 15, 16, 17].map((h) => {
                          const busy = room.busyHours.includes(h);
                          const isChosen = h === Math.floor(newStartHour);
                          return (
                            <span
                              key={h}
                              style={{
                                borderRadius: 3,
                                background: isChosen
                                  ? 'var(--primary-text)'
                                  : busy
                                    ? 'var(--border-strong)'
                                    : 'rgba(24, 128, 56, 0.28)',
                              }}
                            />
                          );
                        })}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </form>
      </Modal>
    </div>
  );
};
