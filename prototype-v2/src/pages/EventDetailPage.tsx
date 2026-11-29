import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  CalendarPlus,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Image as ImageIcon,
  MapPin,
  Star,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { downloadEventIcs } from '../lib/signals';
import { FEED_MEDIA } from '../lib/feedMedia';
import { Avatar } from '../components/UI';

export const EventDetailPage: React.FC = () => {
  const { id } = useParams();
  const { events, people, currentPerson, toggleEventRsvp, submitEventSurvey } = useApp();
  const [rating, setRating] = useState(5);
  const [favoritePart, setFavoritePart] = useState('Không khí gắn kết & tổ chức chỉn chu');
  const [suggestion, setSuggestion] = useState('');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const ev = events.find((e) => e.id === id);

  useEffect(() => {
    if (lightboxIdx === null || !ev?.albumPhotos?.length) return;
    const total = ev.albumPhotos.length;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') setLightboxIdx((prev) => (prev === null ? null : (prev + 1) % total));
      if (e.key === 'ArrowLeft') setLightboxIdx((prev) => (prev === null ? null : (prev - 1 + total) % total));
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, ev]);

  if (!ev) {
    return (
      <div className="gev-page">
        <div className="gev-section-card" style={{ alignItems: 'center', textAlign: 'center', padding: '48px 24px' }}>
          <h2 style={{ margin: 0 }}>Không tìm thấy sự kiện</h2>
          <Link to="/events" className="btn btn-secondary">
            Quay lại danh sách sự kiện
          </Link>
        </div>
      </div>
    );
  }

  const isReg = ev.registeredIds.includes(currentPerson.id);
  const isWait = ev.waitlistIds.includes(currentPerson.id);
  const displayRegCount = Math.min(
    ev.capacity,
    (ev.id === 'ev-yearend-2026' ? 157 : ev.id === 'ev-autumn-run' ? 136 : 0) + ev.registeredIds.length
  );
  const seatsLeft = Math.max(0, ev.capacity - displayRegCount);
  const seatPct = Math.min(100, Math.round((displayRegCount / ev.capacity) * 100));
  const surveyDone = ev.surveySubmittedBy.includes(currentPerson.id);
  const attendees = ev.registeredIds
    .map((pid) => people.find((p) => p.id === pid))
    .filter(Boolean);
  const related = (ev.relatedEventIds || [])
    .map((rid) => events.find((e) => e.id === rid))
    .filter(Boolean);

  return (
    <div className="gev-page">
      <Link to="/events" className="btn btn-ghost btn-sm" style={{ alignSelf: 'flex-start' }}>
        <ArrowLeft size={15} /> Quay lại Sự kiện
      </Link>

      {/* Editorial Photo Hero */}
      <section className="gev-detail-hero">
        <img src={ev.coverImage || FEED_MEDIA.summitHero} alt={ev.title} />
        <div className="gev-detail-hero-scrim" />
        <div className="gev-detail-hero-content">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: 13, opacity: 0.92 }}>
            <span>{ev.format}</span>
            <span>·</span>
            <span>{ev.organizer}</span>
            {ev.status === 'ongoing' && (
              <>
                <span>·</span>
                <span style={{ color: '#86efac', fontWeight: 600 }}>Đang diễn ra</span>
              </>
            )}
            {ev.status === 'past' && (
              <>
                <span>·</span>
                <span>Đã kết thúc</span>
              </>
            )}
            {ev.status === 'cancelled' && (
              <>
                <span>·</span>
                <span style={{ color: '#fca5a5', fontWeight: 600 }}>Đã dời lịch</span>
              </>
            )}
          </div>
          <h1 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 600, lineHeight: 1.25, letterSpacing: '-0.02em' }}>
            {ev.title}
          </h1>
          <p style={{ margin: 0, fontSize: 15, opacity: 0.92, lineHeight: 1.55 }}>{ev.tagline}</p>
        </div>
      </section>

      <div className="gev-detail-grid">
        {/* Main Column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 24, minWidth: 0 }}>
          <section className="gev-section-card">
            <h2 className="gfeed-rail-title" style={{ fontSize: 17 }}>
              Giới thiệu sự kiện
            </h2>
            <p style={{ margin: 0, fontSize: 14.5, color: 'var(--text-primary)', lineHeight: 1.7 }}>
              {ev.description}
            </p>
          </section>

          {ev.agenda.length > 0 && (
            <section className="gev-section-card">
              <h2 className="gfeed-rail-title" style={{ fontSize: 17 }}>
                Lịch trình (Agenda)
              </h2>
              <div className="gev-agenda-list">
                {ev.agenda.map((item, idx) => (
                  <div key={idx} className="gev-agenda-row">
                    <span
                      className="tabular"
                      style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--brand-primary-fg)', paddingTop: 1 }}
                    >
                      {item.time}
                    </span>
                    <div className="gev-agenda-dot-col">
                      <span className="gev-agenda-dot" />
                      {idx < ev.agenda.length - 1 && <span className="gev-agenda-line" />}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)', lineHeight: 1.4 }}>
                        {item.title}
                      </div>
                      {item.speaker && (
                        <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 3 }}>
                          Diễn giả: {item.speaker}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Post-event Real Photo Album Collage */}
          {ev.status === 'past' && ev.albumPhotos && ev.albumPhotos.length > 0 && (
            <section className="gev-section-card">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
                <div>
                  <h2 className="gfeed-rail-title" style={{ fontSize: 17 }}>
                    <ImageIcon size={17} style={{ color: 'var(--brand-primary-fg)' }} /> Album ảnh sự kiện ({ev.albumPhotos.length} ảnh nổi bật)
                  </h2>
                  <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                    Bấm vào bất kỳ ảnh nào để phóng to toàn màn hình
                  </p>
                </div>
                {ev.driveUrl && (
                  <a href={ev.driveUrl} target="_blank" rel="noreferrer" className="btn btn-secondary btn-sm">
                    Mở thư mục Drive gốc <ExternalLink size={13} />
                  </a>
                )}
              </div>

              <div className="gfeed-album-grid">
                {ev.albumPhotos.map((ph, idx) => (
                  <button
                    key={ph.id}
                    type="button"
                    className="gfeed-album-tile"
                    onClick={() => setLightboxIdx(idx)}
                    aria-label={ph.caption}
                  >
                    <img
                      src={ph.imageUrl || FEED_MEDIA.album1}
                      alt={ph.caption}
                      loading="lazy"
                    />
                  </button>
                ))}
              </div>
            </section>
          )}

          {/* Post-event 1-minute Survey */}
          {ev.status === 'past' && (
            <section className="gev-section-card">
              <div>
                <h2 className="gfeed-rail-title" style={{ fontSize: 17 }}>
                  Khảo sát nhanh sau sự kiện (1 phút)
                </h2>
                <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--text-secondary)' }}>
                  Điểm hài lòng hiện tại: <strong>{ev.surveyAvgScore || 4.8}/5</strong>
                </p>
              </div>

              {surveyDone ? (
                <div className="gfeed-ack-strip acked">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: 'var(--success-fg)', fontWeight: 600, fontSize: 13.5 }}>
                    <CheckCircle2 size={17} /> Bạn đã hoàn thành khảo sát cho sự kiện này. Cảm ơn đóng góp của bạn!
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    submitEventSurvey(ev.id, rating, `${favoritePart} | ${suggestion}`);
                  }}
                  style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
                >
                  <div>
                    <label className="field-label">1. Mức độ hài lòng chung của bạn?</label>
                    <div style={{ display: 'flex', gap: 8 }}>
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          className={`btn btn-sm ${rating >= star ? 'btn-secondary' : 'btn-ghost'}`}
                          onClick={() => setRating(star)}
                        >
                          <Star
                            size={14}
                            fill={rating >= star ? 'var(--warning-solid)' : 'none'}
                            style={{ color: rating >= star ? 'var(--warning-solid)' : undefined }}
                          />
                          {star}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="field-label">2. Điểm bạn thích nhất ở sự kiện?</label>
                    <select className="select" value={favoritePart} onChange={(e) => setFavoritePart(e.target.value)}>
                      <option value="Không khí gắn kết & tổ chức chỉn chu">Không khí gắn kết & tổ chức chỉn chu</option>
                      <option value="Nội dung chia sẻ thiết thực">Nội dung chia sẻ thiết thực</option>
                      <option value="Địa điểm, đồ ăn và trải nghiệm check-in">Địa điểm, đồ ăn và trải nghiệm check-in</option>
                    </select>
                  </div>
                  <div>
                    <label className="field-label">3. Một điều COM có thể làm tốt hơn ở lần tới?</label>
                    <input
                      className="input"
                      value={suggestion}
                      onChange={(e) => setSuggestion(e.target.value)}
                      placeholder="Chia sẻ ngắn gọn (không bắt buộc)..."
                    />
                  </div>
                  <div>
                    <button type="submit" className="btn btn-primary">
                      Gửi khảo sát
                    </button>
                  </div>
                </form>
              )}
            </section>
          )}
        </div>

        {/* Sticky Right Fact Sheet & RSVP Rail */}
        <aside className="gfeed-rail">
          <div className="gfeed-rail-card">
            <h2 className="gfeed-rail-title">Thông tin tham dự</h2>

            <div className="gev-meta-list" style={{ gap: 14 }}>
              <div className="gev-meta-row" style={{ alignItems: 'flex-start' }}>
                <Calendar size={16} style={{ marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>{ev.dateLabel}</div>
                  <div style={{ fontSize: 12.5 }}>{ev.timeLabel}</div>
                </div>
              </div>
              <div className="gev-meta-row" style={{ alignItems: 'flex-start' }}>
                <MapPin size={16} style={{ marginTop: 2 }} />
                <div>
                  <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>{ev.location}</div>
                  <div style={{ fontSize: 12.5 }}>Ban tổ chức: {ev.organizer}</div>
                </div>
              </div>
              <div className="gev-meta-row" style={{ alignItems: 'flex-start' }}>
                <Users size={16} style={{ marginTop: 2 }} />
                <div style={{ flex: 1 }}>
                  <div className="tabular" style={{ fontWeight: 600, color: 'var(--text-strong)' }}>
                    {displayRegCount}/{ev.capacity} người đã đăng ký
                  </div>
                  <div style={{ fontSize: 12.5, marginBottom: 6 }}>
                    {seatsLeft > 0
                      ? `Còn ${seatsLeft} chỗ · Hạn ${ev.rsvpDeadline}`
                      : `Hết chỗ (${ev.waitlistIds.length} người chờ)`}
                  </div>
                  <div className="gev-seat-bar">
                    <div
                      className={`gev-seat-fill ${seatsLeft === 0 ? 'full' : ''}`}
                      style={{ width: `${Math.max(8, seatPct)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {ev.status === 'upcoming' || ev.status === 'ongoing' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, paddingTop: 4 }}>
                <button
                  type="button"
                  className={`btn ${isReg || isWait ? 'btn-secondary' : 'btn-primary'}`}
                  style={{ width: '100%' }}
                  onClick={() => toggleEventRsvp(ev.id)}
                >
                  {isReg
                    ? 'Đã đăng ký · Bấm để huỷ'
                    : isWait
                      ? 'Đang ở danh sách chờ · Rời hàng'
                      : seatsLeft === 0
                        ? 'Đăng ký vào danh sách chờ'
                        : 'Đăng ký tham gia'}
                </button>
                {isReg && (
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ width: '100%', border: '1px solid var(--border-primary)' }}
                    onClick={() => downloadEventIcs(ev)}
                  >
                    <CalendarPlus size={15} /> Thêm vào Google Calendar (.ics)
                  </button>
                )}
                {isReg && (
                  <div style={{ fontSize: 12, color: 'var(--success-fg)', display: 'flex', alignItems: 'center', gap: 5, justifyContent: 'center' }}>
                    <Clock size={12} /> Tự động nhắc trước sự kiện 1 ngày
                  </div>
                )}
              </div>
            ) : ev.status === 'cancelled' ? (
              <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--error-fg)', textAlign: 'center', padding: '10px 12px', borderRadius: 12, background: 'var(--error-bg)' }}>
                Sự kiện đã tạm huỷ / dời lịch
              </div>
            ) : null}
          </div>

          {/* Attendees */}
          <div className="gfeed-rail-card">
            <h2 className="gfeed-rail-title">Đồng nghiệp tham gia ({attendees.length})</h2>
            <div className="gfeed-rail-list">
              {attendees.map((p) => (
                <div key={p!.id} className="gfeed-rail-row" style={{ padding: '9px 0' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Avatar person={p!} size={30} />
                    <div>
                      <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>{p!.name}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{p!.team}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {related.length > 0 && (
            <div className="gfeed-rail-card">
              <h2 className="gfeed-rail-title">Sự kiện liên quan</h2>
              <div className="gfeed-rail-list">
                {related.map((rel) => (
                  <Link key={rel!.id} to={`/events/${rel!.id}`} className="gfeed-rail-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 3 }}>
                    <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-strong)', lineHeight: 1.35 }}>
                      {rel!.title}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      {rel!.dateLabel} · {rel!.format}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>

      {/* Full-Screen Photo Album Lightbox */}
      {lightboxIdx !== null && ev.albumPhotos && ev.albumPhotos[lightboxIdx] && (
        <div
          className="gfeed-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh sự kiện"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            style={{
              position: 'absolute',
              top: 20,
              left: 24,
              right: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              color: '#ffffff',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <span className="tabular" style={{ fontSize: 13.5, fontWeight: 600 }}>
              {lightboxIdx + 1} / {ev.albumPhotos.length} · {ev.albumPhotos[lightboxIdx].photographer}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              style={{
                width: 38,
                height: 38,
                borderRadius: 999,
                border: '1px solid rgba(255,255,255,0.2)',
                background: 'rgba(255,255,255,0.1)',
                color: '#ffffff',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
              aria-label="Đóng"
            >
              <X size={18} />
            </button>
          </div>

          <div className="gfeed-lightbox-stage" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gfeed-lightbox-nav prev"
              onClick={() =>
                setLightboxIdx((prev) =>
                  prev === null ? null : (prev - 1 + ev.albumPhotos!.length) % ev.albumPhotos!.length
                )
              }
              aria-label="Ảnh trước"
            >
              <ChevronLeft size={22} />
            </button>
            <img
              src={ev.albumPhotos[lightboxIdx].imageUrl || FEED_MEDIA.album1}
              alt={ev.albumPhotos[lightboxIdx].caption}
              className="gfeed-lightbox-img"
            />
            <button
              type="button"
              className="gfeed-lightbox-nav next"
              onClick={() =>
                setLightboxIdx((prev) =>
                  prev === null ? null : (prev + 1) % ev.albumPhotos!.length
                )
              }
              aria-label="Ảnh tiếp theo"
            >
              <ChevronRight size={22} />
            </button>
          </div>

          <div
            style={{
              marginTop: 16,
              maxWidth: 720,
              textAlign: 'center',
              color: 'rgba(255,255,255,0.9)',
              fontSize: 14,
              lineHeight: 1.5,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {ev.albumPhotos[lightboxIdx].caption}
          </div>
        </div>
      )}
    </div>
  );
};
