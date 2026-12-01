import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  MapPin,
  Plus,
  Search,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { downloadEventIcs } from '../lib/signals';
import { FEED_MEDIA } from '../lib/feedMedia';
import { Avatar, Modal } from '../components/UI';

type EventTab = 'upcoming' | 'ongoing' | 'past' | 'mine';
type FormatFilter = 'all' | 'Trực tiếp' | 'Hybrid' | 'Online';

function parseDateTile(dateLabel: string): { day: string; month: string } {
  const m = dateLabel.match(/(\d{1,2})\/(\d{1,2})/);
  if (!m) return { day: '18', month: 'TH12' };
  return { day: m[1].padStart(2, '0'), month: `TH${m[2]}` };
}

function getDisplayRegisteredCount(evId: string, baseCount: number, capacity: number): number {
  const offset = evId === 'ev-yearend-2026' ? 157 : evId === 'ev-autumn-run' ? 136 : 0;
  return Math.min(capacity, offset + baseCount);
}

export const EventsPage: React.FC = () => {
  const { events, people, currentPerson, lens, toggleEventRsvp, createEvent } = useApp();
  const [tab, setTab] = useState<EventTab>('upcoming');
  const [formatFilter, setFormatFilter] = useState<FormatFilter>('all');
  const [query, setQuery] = useState('');
  const [showCreate, setShowCreate] = useState(false);

  // Create event modal form (EV-8)
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [dateLabel, setDateLabel] = useState('Thứ 6, 12/12/2026');
  const [timeLabel, setTimeLabel] = useState('15:00 – 17:00');
  const [format, setFormat] = useState<'Trực tiếp' | 'Online' | 'Hybrid'>('Hybrid');
  const [location, setLocation] = useState('Autonomy Space (9th) · Tầng 9 & Google Meet');
  const [capacity, setCapacity] = useState(80);

  const visibleEvents = useMemo(
    () =>
      events.filter(
        (e) => e.audience === 'all' || e.audience === currentPerson.team || lens === 'com_admin'
      ),
    [events, currentPerson.team, lens]
  );

  const featuredEvent = visibleEvents.find((e) => e.featured && e.status === 'upcoming');

  const filtered = useMemo(() => {
    let list = visibleEvents;
    if (tab === 'upcoming') {
      list = list.filter((e) => e.status === 'upcoming' || e.status === 'cancelled');
    } else if (tab === 'ongoing') {
      list = list.filter((e) => e.status === 'ongoing');
    } else if (tab === 'past') {
      list = list.filter((e) => e.status === 'past');
    } else {
      list = list.filter(
        (e) => e.registeredIds.includes(currentPerson.id) || e.waitlistIds.includes(currentPerson.id)
      );
    }

    if (formatFilter !== 'all') {
      list = list.filter((e) => e.format === formatFilter);
    }

    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (e) =>
          e.title.toLowerCase().includes(q) ||
          e.tagline.toLowerCase().includes(q) ||
          e.location.toLowerCase().includes(q) ||
          e.organizer.toLowerCase().includes(q)
      );
    }

    return list;
  }, [visibleEvents, tab, formatFilter, query, currentPerson.id]);

  // Group by month timeline
  const groupedByMonth = useMemo(() => {
    const map = new Map<string, typeof filtered>();
    for (const ev of filtered) {
      const arr = map.get(ev.monthGroup) || [];
      arr.push(ev);
      map.set(ev.monthGroup, arr);
    }
    return Array.from(map.entries());
  }, [filtered]);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    createEvent({
      title: title.trim(),
      tagline: tagline.trim() || title.trim(),
      dateLabel,
      timeLabel,
      format,
      location,
      capacity,
    });
    setTitle('');
    setTagline('');
    setShowCreate(false);
  };

  return (
    <div className="gev-page">
      {/* Clean Google Editorial Header */}
      <header className="gev-header">
        <div>
          <h1 className="gfeed-title">Sự kiện iKame</h1>
          <p className="gfeed-subtitle">
            Đăng ký 1 chạm, đồng bộ lịch tự động và lưu giữ trọn vẹn album ảnh sau mỗi hoạt động.
          </p>
        </div>

        <div className="gev-header-actions">
          <div className="gev-search-wrap">
            <Search size={15} />
            <input
              className="gev-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm sự kiện, địa điểm..."
              aria-label="Tìm sự kiện"
            />
          </div>
          {lens === 'com_admin' && (
            <button type="button" className="btn btn-primary" onClick={() => setShowCreate(true)}>
              <Plus size={15} /> Tạo sự kiện
            </button>
          )}
        </div>
      </header>

      {/* Split Editorial Featured Event Spotlight */}
      {featuredEvent && !query.trim() && (() => {
        const isReg = featuredEvent.registeredIds.includes(currentPerson.id);
        const attendees = featuredEvent.registeredIds
          .map((pid) => people.find((p) => p.id === pid))
          .filter(Boolean)
          .slice(0, 4);
        const displayCount = 157 + featuredEvent.registeredIds.length;

        return (
          <section className="gev-hero" aria-label="Sự kiện nổi bật">
            <Link to={`/events/${featuredEvent.id}`} className="gev-hero-media">
              <img
                src={featuredEvent.coverImage || FEED_MEDIA.summitHero}
                alt={featuredEvent.title}
              />
              <span className="gev-hero-countdown">
                <Clock size={13} /> Còn 21 ngày · 08 giờ
              </span>
            </Link>

            <div className="gev-hero-body">
              <div>
                <div className="gev-eyebrow">Sự kiện nổi bật · {featuredEvent.format}</div>
                <h2 className="gev-hero-title">
                  <Link to={`/events/${featuredEvent.id}`} style={{ color: 'inherit' }}>
                    {featuredEvent.title}
                  </Link>
                </h2>
                <p className="gev-hero-desc">{featuredEvent.tagline}</p>
              </div>

              <div className="gev-meta-list">
                <div className="gev-meta-row">
                  <Calendar size={15} />
                  <span>
                    <strong style={{ color: 'var(--text-strong)' }}>{featuredEvent.dateLabel}</strong> ·{' '}
                    {featuredEvent.timeLabel}
                  </span>
                </div>
                <div className="gev-meta-row">
                  <MapPin size={15} />
                  <span>{featuredEvent.location}</span>
                </div>
                <div className="gev-meta-row" style={{ marginTop: 4 }}>
                  <div className="gev-avatar-stack">
                    {attendees.map((p) => (
                      <Avatar key={p!.id} person={p!} size={26} />
                    ))}
                  </div>
                  <span className="tabular" style={{ fontSize: 13 }}>
                    <strong style={{ color: 'var(--text-strong)' }}>{displayCount}</strong>/
                    {featuredEvent.capacity} iKamer đã đăng ký
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 10 }}>
                <button
                  type="button"
                  className={`btn ${isReg ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => toggleEventRsvp(featuredEvent.id)}
                >
                  {isReg ? (
                    <>
                      <CheckCircle2 size={15} style={{ color: 'var(--success-fg)' }} /> Đã đăng ký
                    </>
                  ) : (
                    'Đăng ký tham gia'
                  )}
                </button>
                <Link to={`/events/${featuredEvent.id}`} className="btn btn-ghost">
                  Xem chi tiết & Agenda <ArrowRight size={14} />
                </Link>
                {isReg && (
                  <button
                    type="button"
                    className="btn-icon"
                    title="Thêm vào Google Calendar (.ics)"
                    onClick={() => downloadEventIcs(featuredEvent)}
                  >
                    <CalendarPlus size={16} />
                  </button>
                )}
              </div>
            </div>
          </section>
        );
      })()}

      {/* Clean Tabs + Format Filter Chips */}
      <div className="gfeed-nav-wrap">
        <div className="tabs-bar" role="tablist">
          {(
            [
              {
                id: 'upcoming',
                label: 'Sắp diễn ra',
                count: visibleEvents.filter(
                  (e) => e.status === 'upcoming' || e.status === 'cancelled'
                ).length,
              },
              {
                id: 'ongoing',
                label: 'Đang diễn ra',
                count: visibleEvents.filter((e) => e.status === 'ongoing').length,
              },
              {
                id: 'past',
                label: 'Đã diễn ra',
                count: visibleEvents.filter((e) => e.status === 'past').length,
              },
              {
                id: 'mine',
                label: 'Của tôi',
                count: visibleEvents.filter(
                  (e) =>
                    e.registeredIds.includes(currentPerson.id) ||
                    e.waitlistIds.includes(currentPerson.id)
                ).length,
              },
            ] as { id: EventTab; label: string; count: number }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              className={`tab-btn ${tab === t.id ? 'active' : ''}`}
              onClick={() => setTab(t.id)}
            >
              {t.label} <span className="tab-count">{t.count}</span>
            </button>
          ))}
        </div>

        <div className="gfeed-format-bar" role="group" aria-label="Lọc theo hình thức">
          {(['all', 'Trực tiếp', 'Hybrid', 'Online'] as FormatFilter[]).map((f) => (
            <button
              key={f}
              type="button"
              className={`gfeed-format-chip ${formatFilter === f ? 'active' : ''}`}
              onClick={() => setFormatFilter(f)}
            >
              {f === 'all' ? 'Tất cả hình thức' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Monthly Editorial Grid */}
      {groupedByMonth.length === 0 ? (
        <div className="gev-section-card" style={{ alignItems: 'center', textAlign: 'center', padding: '48px 24px' }}>
          <div style={{ fontWeight: 600, fontSize: 15.5, color: 'var(--text-strong)' }}>
            Chưa có sự kiện nào phù hợp
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
            Thử đổi bộ lọc hình thức hoặc chuyển sang mục "Sắp diễn ra" để khám phá các hoạt động mới.
          </div>
          {(formatFilter !== 'all' || query) && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setFormatFilter('all');
                setQuery('');
              }}
            >
              Xoá bộ lọc
            </button>
          )}
        </div>
      ) : (
        groupedByMonth.map(([month, items]) => (
          <section key={month} className="gev-month-group">
            <h3 className="gev-month-title">{month}</h3>
            <div className="gev-grid">
              {items.map((ev) => {
                const isReg = ev.registeredIds.includes(currentPerson.id);
                const isWait = ev.waitlistIds.includes(currentPerson.id);
                const displayRegCount = getDisplayRegisteredCount(ev.id, ev.registeredIds.length, ev.capacity);
                const seatsLeft = Math.max(0, ev.capacity - displayRegCount);
                const seatPct = Math.min(100, Math.round((displayRegCount / ev.capacity) * 100));
                const tile = parseDateTile(ev.dateLabel);
                const attendees = ev.registeredIds
                  .map((pid) => people.find((p) => p.id === pid))
                  .filter(Boolean)
                  .slice(0, 3);

                return (
                  <article
                    key={ev.id}
                    className="gev-card"
                    style={{ opacity: ev.status === 'cancelled' ? 0.78 : 1 }}
                  >
                    <Link to={`/events/${ev.id}`} className="gev-card-cover">
                      <img
                        src={ev.coverImage || FEED_MEDIA.workspacePhoto}
                        alt={ev.title}
                        loading="lazy"
                      />
                      <div className="gev-card-date">
                        <span className="gev-card-date-m">{tile.month}</span>
                        <span className="gev-card-date-d">{tile.day}</span>
                      </div>
                      {ev.status === 'ongoing' && (
                        <span className="gev-card-pill live">Đang diễn ra</span>
                      )}
                      {ev.status === 'cancelled' && (
                        <span className="gev-card-pill cancelled">Đã dời lịch</span>
                      )}
                      {ev.status === 'past' && ev.albumPhotos?.length && (
                        <span className="gev-card-pill" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                          <ImageIcon size={12} /> {ev.albumPhotos.length} ảnh
                        </span>
                      )}
                    </Link>

                    <div className="gev-card-body">
                      <div className="gev-card-meta-top">
                        {ev.format} · {ev.organizer}
                      </div>

                      <Link to={`/events/${ev.id}`} className="gev-card-title">
                        {ev.title}
                      </Link>

                      <p className="gev-card-desc">{ev.tagline}</p>

                      <div className="gev-meta-list" style={{ gap: 6, fontSize: 13 }}>
                        <div className="gev-meta-row">
                          <Clock size={14} />
                          <span>
                            {ev.dateLabel} · {ev.timeLabel}
                          </span>
                        </div>
                        <div className="gev-meta-row">
                          <MapPin size={14} />
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {ev.location}
                          </span>
                        </div>
                      </div>

                      {/* Clean Attendance Bar */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 2 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12.5, color: 'var(--text-secondary)' }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                            <div className="gev-avatar-stack">
                              {attendees.map((p) => (
                                <Avatar key={p!.id} person={p!} size={22} />
                              ))}
                            </div>
                            <span className="tabular">
                              {displayRegCount}/{ev.capacity} người
                            </span>
                          </div>
                          <span
                            style={{
                              fontSize: 12,
                              fontWeight: 500,
                              color:
                                seatsLeft === 0 && ev.status === 'upcoming'
                                  ? 'var(--warning-fg)'
                                  : 'var(--text-tertiary)',
                            }}
                          >
                            {ev.status === 'past'
                              ? `Đánh giá ${ev.surveyAvgScore || 4.8}/5`
                              : ev.status === 'cancelled'
                                ? 'Sẽ mở lại sớm'
                                : seatsLeft === 0
                                  ? 'Hết chỗ · Có danh sách chờ'
                                  : `Hạn ${ev.rsvpDeadline}`}
                          </span>
                        </div>
                        <div className="gev-seat-bar">
                          <div
                            className={`gev-seat-fill ${seatsLeft === 0 ? 'full' : ''}`}
                            style={{ width: `${Math.max(8, seatPct)}%` }}
                          />
                        </div>
                      </div>

                      <div className="gev-card-foot">
                        <Link to={`/events/${ev.id}`} className="btn btn-ghost btn-sm">
                          Xem chi tiết
                        </Link>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          {isReg && ev.status !== 'past' && ev.status !== 'cancelled' && (
                            <button
                              type="button"
                              className="btn-icon"
                              onClick={() => downloadEventIcs(ev)}
                              title="Thêm vào lịch (.ics)"
                              aria-label="Thêm vào lịch"
                            >
                              <CalendarPlus size={15} />
                            </button>
                          )}
                          {ev.status === 'upcoming' || ev.status === 'ongoing' ? (
                            <button
                              type="button"
                              className={`btn btn-sm ${isReg || isWait ? 'btn-secondary' : 'btn-primary'}`}
                              onClick={() => toggleEventRsvp(ev.id)}
                            >
                              {isReg ? (
                                <>
                                  <CheckCircle2 size={14} style={{ color: 'var(--success-fg)' }} /> Đã đăng ký
                                </>
                              ) : isWait ? (
                                'Trong danh sách chờ'
                              ) : seatsLeft === 0 ? (
                                'Vào danh sách chờ'
                              ) : (
                                'Đăng ký'
                              )}
                            </button>
                          ) : ev.status === 'past' ? (
                            <Link to={`/events/${ev.id}`} className="btn btn-secondary btn-sm">
                              Xem album ảnh
                            </Link>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))
      )}

      {/* COM Create Event Modal */}
      <Modal
        open={showCreate}
        onClose={() => setShowCreate(false)}
        title="Tạo sự kiện nội bộ mới"
        subtitle="Mở cổng đăng ký 1 chạm ngay trên My iKame"
        maxWidth={580}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setShowCreate(false)}>
              Huỷ
            </button>
            <button type="submit" form="create-event-form" className="btn btn-primary">
              Xuất bản sự kiện
            </button>
          </>
        }
      >
        <form
          id="create-event-form"
          onSubmit={handleCreate}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div>
            <label className="field-label">Tên sự kiện</label>
            <input
              className="input"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="VD: iKame Tech Talk #12"
            />
          </div>
          <div>
            <label className="field-label">Mô tả ngắn</label>
            <textarea
              className="textarea"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Nội dung nổi bật dành cho iKamer..."
            />
          </div>
          <div className="grid-2">
            <div>
              <label className="field-label">Ngày tổ chức</label>
              <input className="input" value={dateLabel} onChange={(e) => setDateLabel(e.target.value)} />
            </div>
            <div>
              <label className="field-label">Khung giờ</label>
              <input className="input" value={timeLabel} onChange={(e) => setTimeLabel(e.target.value)} />
            </div>
          </div>
          <div className="grid-2">
            <div>
              <label className="field-label">Hình thức</label>
              <select
                className="select"
                value={format}
                onChange={(e) => setFormat(e.target.value as 'Trực tiếp' | 'Online' | 'Hybrid')}
              >
                <option value="Trực tiếp">Trực tiếp</option>
                <option value="Online">Online</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <label className="field-label">Số chỗ tối đa</label>
              <input
                className="input"
                type="number"
                min={5}
                max={500}
                value={capacity}
                onChange={(e) => setCapacity(Number(e.target.value))}
              />
            </div>
          </div>
          <div>
            <label className="field-label">Địa điểm / Link phòng</label>
            <input className="input" value={location} onChange={(e) => setLocation(e.target.value)} />
          </div>
        </form>
      </Modal>
    </div>
  );
};
