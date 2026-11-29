import React, { useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  Search,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { CLUB_MEDIA } from '../lib/feedMedia';
import { ClubCategory } from '../lib/clubsData';
import { Avatar, Modal } from '../components/UI';

type ClubScope = 'all' | 'mine';

export const IComClubsPage: React.FC = () => {
  const {
    people,
    clubs,
    joinedClubIds,
    rsvpedClubSessionIds,
    toggleJoinClub,
    toggleClubSessionRsvp,
    createClub,
  } = useApp();

  const navigate = useNavigate();
  const directoryRef = useRef<HTMLDivElement>(null);

  const [scope, setScope] = useState<ClubScope>('all');
  const [category, setCategory] = useState<string>('Tất cả');
  const [query, setQuery] = useState('');

  // Propose club modal state
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<ClubCategory>('Học thuật');
  const [newSchedule, setNewSchedule] = useState('17:30 Thứ 5 hàng tuần');
  const [newLocation, setNewLocation] = useState('Pantry Lounge · Tầng 4');
  const [newDesc, setNewDesc] = useState('');

  const categories = ['Tất cả', 'Thể thao', 'Học thuật', 'Kỹ năng', 'Giải trí'];

  const filtered = useMemo(() => {
    let list = clubs;
    if (scope === 'mine') {
      list = list.filter((c) => joinedClubIds.includes(c.id));
    }
    if (category !== 'Tất cả') {
      list = list.filter((c) => c.category === category);
    }
    const q = query.trim().toLowerCase();
    if (q) {
      list = list.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.desc.toLowerCase().includes(q) ||
          c.leadName.toLowerCase().includes(q) ||
          c.location.toLowerCase().includes(q)
      );
    }
    return list;
  }, [clubs, scope, joinedClubIds, category, query]);

  const joinedClubs = useMemo(
    () => clubs.filter((c) => joinedClubIds.includes(c.id)),
    [clubs, joinedClubIds]
  );

  const totalMemberships = useMemo(
    () => clubs.reduce((sum, c) => sum + c.members, 0),
    [clubs]
  );

  const handleProposeClub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const created = createClub({
      name: newName.trim(),
      category: newCat,
      schedule: newSchedule.trim(),
      location: newLocation.trim(),
      desc: newDesc.trim(),
    });
    setNewName('');
    setNewDesc('');
    setCreateOpen(false);
    navigate(`/icom/clubs/${created.id}`);
  };

  return (
    <div className="gclub-page">
      {/* Inspiring Google-Style Culture & Community Hero */}
      <section className="gclub-hero" aria-label="Văn hoá Câu lạc bộ iKame">
        <div className="gclub-hero-copy">
          <div className="gev-eyebrow">Văn hoá cộng đồng · Đời sống iKame</div>
          <h1 className="gclub-hero-title">
            Cùng nhau bứt phá công việc, cháy hết mình với đam mê.
          </h1>
          <p className="gclub-hero-desc">
            Từ những bước chạy bình minh ven Hồ Tây, phiên thực chiến AI Agent buổi trưa đến đêm
            boardgame cuối tuần — mỗi câu lạc bộ là một không gian mở để iKamer kết nối vượt ranh
            giới phòng ban và nuôi dưỡng năng lượng tích cực mỗi ngày.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, paddingTop: 4 }}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => directoryRef.current?.scrollIntoView({ behavior: 'smooth' })}
            >
              Khám phá các CLB <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setCreateOpen(true)}
            >
              <Plus size={15} /> Đề xuất mở CLB mới
            </button>
          </div>

          <div className="gclub-hero-stats">
            <div className="gclub-hero-stat">
              <span className="gclub-hero-stat-num">{clubs.length} CLB</span>
              <span className="gclub-hero-stat-label">Thể thao · AI · Kỹ năng · Giải trí</span>
            </div>
            <div className="gclub-hero-stat">
              <span className="gclub-hero-stat-num">{totalMemberships}+</span>
              <span className="gclub-hero-stat-label">Lượt thành viên gắn kết</span>
            </div>
            <div className="gclub-hero-stat">
              <span className="gclub-hero-stat-num">50%</span>
              <span className="gclub-hero-stat-label">Công ty đồng hành kinh phí</span>
            </div>
          </div>
        </div>

        {/* Asymmetric Google-Style Photo Mosaic */}
        <div className="gclub-hero-mosaic">
          <Link to="/icom/clubs/club-run" className="gclub-mosaic-tile tall">
            <img src={CLUB_MEDIA.runners} alt="iKame Runners Club" />
            <span className="gclub-mosaic-cap">Thể thao · Runners</span>
          </Link>
          <Link to="/icom/clubs/club-ai" className="gclub-mosaic-tile">
            <img src={CLUB_MEDIA.aiGuild} alt="AI & Vibe Coding Guild" />
            <span className="gclub-mosaic-cap">Học thuật · AI Guild</span>
          </Link>
          <Link to="/icom/clubs/club-boardgame" className="gclub-mosaic-tile">
            <img src={CLUB_MEDIA.boardgame} alt="Boardgame & Friday Lounge" />
            <span className="gclub-mosaic-cap">Giải trí · Friday Lounge</span>
          </Link>
        </div>
      </section>

      {/* Upcoming Sessions Strip for Joined Clubs */}
      {joinedClubs.length > 0 && !query.trim() && (
        <section className="gclub-upcoming-strip" aria-label="Lịch sinh hoạt CLB của bạn tuần này">
          <div className="gfeed-section-label">
            <Calendar size={13} style={{ color: 'var(--brand-primary-fg)' }} />
            <span>Lịch sinh hoạt sắp tới của bạn ({joinedClubs.length} CLB đang tham gia)</span>
          </div>
          <div className="gclub-session-grid">
            {joinedClubs.slice(0, 3).map((club) => {
              const nextSession = club.sessions.find((s) => s.status === 'upcoming') || club.sessions[0];
              if (!nextSession) return null;
              const isGoing = rsvpedClubSessionIds.includes(nextSession.id);
              return (
                <div key={club.id} className="gclub-session-card">
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                    <div className="date-tile" style={{ width: 42, height: 44 }}>
                      <span className="date-tile-month">{nextSession.dayTile.month}</span>
                      <span className="date-tile-day">{nextSession.dayTile.day}</span>
                    </div>
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <Link
                        to={`/icom/clubs/${club.id}`}
                        style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-primary-fg)' }}
                      >
                        {club.name}
                      </Link>
                      <Link
                        to={`/icom/clubs/${club.id}`}
                        style={{
                          display: 'block',
                          marginTop: 2,
                          fontSize: 14,
                          fontWeight: 600,
                          color: 'var(--text-strong)',
                          lineHeight: 1.35,
                        }}
                      >
                        {nextSession.title}
                      </Link>
                    </div>
                  </div>

                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: 3 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <Clock size={12.5} /> {nextSession.timeLabel}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <MapPin size={12.5} /> {nextSession.location}
                    </span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto', paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
                    <span className="tabular" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      {nextSession.goingCount + (isGoing ? 1 : 0)} người đi
                    </span>
                    <button
                      type="button"
                      className={`btn btn-sm ${isGoing ? 'btn-secondary' : 'btn-ghost'}`}
                      style={{ height: 28, fontSize: 12 }}
                      onClick={() => toggleClubSessionRsvp(club.id, nextSession.id)}
                    >
                      {isGoing ? (
                        <>
                          <CheckCircle2 size={13} style={{ color: 'var(--success-fg)' }} /> Đã giữ chỗ
                        </>
                      ) : (
                        'Giữ chỗ buổi này'
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Directory Controls: Tabs + Category Filter + Search */}
      <div ref={directoryRef} className="gfeed-nav-wrap">
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap', borderBottom: '1px solid var(--border-primary)' }}>
          <div className="tabs-bar" role="tablist" style={{ borderBottom: 'none' }}>
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'all'}
              className={`tab-btn ${scope === 'all' ? 'active' : ''}`}
              onClick={() => setScope('all')}
            >
              Tất cả CLB <span className="tab-count">{clubs.length}</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={scope === 'mine'}
              className={`tab-btn ${scope === 'mine' ? 'active' : ''}`}
              onClick={() => setScope('mine')}
            >
              CLB của tôi <span className="tab-count">{joinedClubIds.length}</span>
            </button>
          </div>

          <div className="gev-search-wrap" style={{ marginBottom: 8 }}>
            <Search size={15} />
            <input
              className="gev-search-input"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm CLB, hoạt động..."
              aria-label="Tìm câu lạc bộ"
            />
          </div>
        </div>

        <div className="gfeed-format-bar" role="group" aria-label="Lọc theo lĩnh vực">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`gfeed-format-chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Photo-Topped 3-Column Clubs Showcase — Click opens dedicated Club Space */}
      {filtered.length === 0 ? (
        <div className="gev-section-card" style={{ alignItems: 'center', textAlign: 'center', padding: '48px 24px' }}>
          <div style={{ fontWeight: 600, fontSize: 15.5, color: 'var(--text-strong)' }}>
            Chưa tìm thấy câu lạc bộ phù hợp
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)' }}>
            Bạn có thể đổi bộ lọc hoặc khởi xướng ngay một câu lạc bộ mới cho iKamer!
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => {
              setScope('all');
              setCategory('Tất cả');
              setQuery('');
            }}
          >
            Xem tất cả CLB
          </button>
        </div>
      ) : (
        <div className="gclub-grid">
          {filtered.map((club) => {
            const joined = joinedClubIds.includes(club.id);
            const memberList = club.memberRoles
              .map((mr) => people.find((p) => p.id === mr.personId))
              .filter(Boolean)
              .slice(0, 3);

            return (
              <article key={club.id} className="gclub-card">
                <Link
                  to={`/icom/clubs/${club.id}`}
                  className="gclub-cover"
                  aria-label={`Vào không gian ${club.name}`}
                >
                  <img src={club.coverImage} alt={club.name} loading="lazy" />
                  <span className="gclub-cat-pill">{club.category}</span>
                  {joined && (
                    <span className="gclub-joined-pill">
                      <Check size={12} strokeWidth={3} /> Thành viên
                    </span>
                  )}
                </Link>

                <div className="gclub-body">
                  <div>
                    <Link
                      to={`/icom/clubs/${club.id}`}
                      className="gclub-name"
                      style={{ display: 'block' }}
                    >
                      {club.name}
                    </Link>
                    <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)', marginTop: 3 }}>
                      Chủ nhiệm: {club.leadName} · {club.slackChannel}
                    </div>
                  </div>

                  <p className="gclub-desc">{club.desc}</p>

                  <div className="gev-meta-list" style={{ gap: 5, fontSize: 12.5 }}>
                    <div className="gev-meta-row">
                      <Clock size={13.5} />
                      <span>{club.schedule}</span>
                    </div>
                    <div className="gev-meta-row">
                      <MapPin size={13.5} />
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {club.location}
                      </span>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginTop: 2 }}>
                    <div className="gev-avatar-stack">
                      {memberList.map((p) => (
                        <Avatar key={p!.id} person={p!} size={24} />
                      ))}
                    </div>
                    <span className="tabular" style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      {club.members} thành viên · {club.posts.length} bài viết
                    </span>
                  </div>

                  <div className="gclub-foot">
                    <Link to={`/icom/clubs/${club.id}`} className="btn btn-ghost btn-sm">
                      Vào không gian <ArrowRight size={13} />
                    </Link>
                    <button
                      type="button"
                      className={`btn btn-sm ${joined ? 'btn-secondary' : 'btn-primary'}`}
                      onClick={() => toggleJoinClub(club.id)}
                    >
                      {joined ? (
                        <>
                          <Check size={14} /> Đã tham gia
                        </>
                      ) : (
                        <>
                          <Plus size={14} /> Tham gia
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Propose New Club Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Đề xuất mở Câu lạc bộ mới"
        subtitle="Gửi ý tưởng tới COM để kêu gọi các iKamer cùng sở thích"
        maxWidth={540}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setCreateOpen(false)}>
              Huỷ
            </button>
            <button type="submit" form="club-create-form" className="btn btn-primary">
              Khởi xướng CLB
            </button>
          </>
        }
      >
        <form
          id="club-create-form"
          onSubmit={handleProposeClub}
          style={{ display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          <div>
            <label className="field-label">Tên câu lạc bộ *</label>
            <input
              className="input"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="VD: CLB Nhiếp ảnh & Film iKame"
            />
          </div>
          <div className="grid-2">
            <div>
              <label className="field-label">Lĩnh vực</label>
              <select
                className="select"
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as ClubCategory)}
              >
                <option value="Học thuật">Học thuật</option>
                <option value="Thể thao">Thể thao</option>
                <option value="Kỹ năng">Kỹ năng</option>
                <option value="Giải trí">Giải trí</option>
              </select>
            </div>
            <div>
              <label className="field-label">Lịch sinh hoạt dự kiến</label>
              <input
                className="input"
                value={newSchedule}
                onChange={(e) => setNewSchedule(e.target.value)}
              />
            </div>
          </div>
          <div>
            <label className="field-label">Địa điểm sinh hoạt</label>
            <input
              className="input"
              value={newLocation}
              onChange={(e) => setNewLocation(e.target.value)}
            />
          </div>
          <div>
            <label className="field-label">Hoạt động chính</label>
            <textarea
              className="textarea"
              rows={3}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Mô tả lịch sinh hoạt và điểm thú vị của CLB..."
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
