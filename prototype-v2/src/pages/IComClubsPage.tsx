import React, { useState } from 'react';
import {
  Activity,
  Bot,
  Calendar,
  Check,
  Gamepad2,
  MapPin,
  Mic,
  Plus,
  Sparkles,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/UI';

interface ClubItem {
  id: string;
  name: string;
  category: string;
  desc: string;
  members: number;
  schedule: string;
  location: string;
  lead: string;
  icon: LucideIcon;
  grad: string;
  aura: string;
}

const INITIAL_CLUBS: ClubItem[] = [
  {
    id: 'club-run',
    name: 'iKame Runners Club',
    category: 'Thể thao',
    desc: 'Chạy bộ sáng thứ 7 quanh Hồ Tây, chuẩn bị giải bán marathon và chia sẻ bài tập nâng sức bền.',
    members: 64,
    schedule: '06:30 Thứ 7 hàng tuần',
    location: 'Vườn hoa Lạc Long Quân · Hồ Tây',
    lead: 'Ngô Minh Khoa',
    icon: Activity,
    grad: 'linear-gradient(135deg, #34D399 0%, #0F9D58 100%)',
    aura: 'radial-gradient(240px 110px at 90% 0%, rgba(52, 211, 153, 0.16), transparent 72%)',
  },
  {
    id: 'club-ai',
    name: 'AI & Vibe Coding Guild',
    category: 'Học thuật',
    desc: 'Cùng khám phá AI Agents, MCP workflow, Vibe Coding mini-app nội bộ và chia sẻ case study thực chiến.',
    members: 58,
    schedule: '12:15 Thứ 4 cách tuần',
    location: 'Pantry Lounge Tầng 4 & Google Meet',
    lead: 'Nguyễn Việt Dũng',
    icon: Bot,
    grad: 'linear-gradient(135deg, #FF8F4C 0%, #F76226 100%)',
    aura: 'radial-gradient(240px 110px at 90% 0%, rgba(247, 98, 38, 0.17), transparent 72%)',
  },
  {
    id: 'club-badminton',
    name: 'CLB Cầu lông iKame Smash',
    category: 'Thể thao',
    desc: 'Giao lưu cầu lông mọi trình độ sau giờ làm, giải đấu nội bộ hàng quý có cúp lưu niệm.',
    members: 48,
    schedule: '18:00 Thứ 3 & Thứ 5',
    location: 'Nhà thi đấu Cầu Giấy',
    lead: 'Đặng Quốc Minh',
    icon: Zap,
    grad: 'linear-gradient(135deg, #60A5FA 0%, #1A73E8 100%)',
    aura: 'radial-gradient(240px 110px at 90% 0%, rgba(66, 133, 244, 0.16), transparent 72%)',
  },
  {
    id: 'club-boardgame',
    name: 'Boardgame & Esports Friday',
    category: 'Giải trí',
    desc: 'Catan, Splendor, Ma Sói và giao hữu FIFA/Valorant tối thứ 6 mỗi tuần tại văn phòng.',
    members: 39,
    schedule: '17:45 Thứ 6 hàng tuần',
    location: 'Khu sinh hoạt chung · Tầng 5',
    lead: 'Phạm Gia Huy',
    icon: Gamepad2,
    grad: 'linear-gradient(135deg, #A855F7 0%, #7C3AED 100%)',
    aura: 'radial-gradient(240px 110px at 90% 0%, rgba(168, 85, 247, 0.16), transparent 72%)',
  },
  {
    id: 'club-english',
    name: 'iKame English Toastmasters',
    category: 'Kỹ năng',
    desc: 'Luyện giao tiếp tiếng Anh công sở, thuyết trình sản phẩm và phản biện tự tin không áp lực.',
    members: 31,
    schedule: '17:30 Thứ 4 hàng tuần',
    location: 'Phòng Hải Âu · Tầng 6',
    lead: 'Vũ Khánh Linh',
    icon: Mic,
    grad: 'linear-gradient(135deg, #FBBF24 0%, #EA580C 100%)',
    aura: 'radial-gradient(240px 110px at 90% 0%, rgba(251, 191, 36, 0.17), transparent 72%)',
  },
];

export const IComClubsPage: React.FC = () => {
  const { currentPerson, pushToast } = useApp();
  const [clubs, setClubs] = useState<ClubItem[]>(INITIAL_CLUBS);
  const [joinedIds, setJoinedIds] = useState<string[]>(['club-run', 'club-ai']);
  const [category, setCategory] = useState<string>('Tất cả');
  const [createOpen, setCreateOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState('Học thuật');
  const [newDesc, setNewDesc] = useState('');

  const categories = ['Tất cả', 'Thể thao', 'Học thuật', 'Kỹ năng', 'Giải trí'];
  const filtered = category === 'Tất cả' ? clubs : clubs.filter((c) => c.category === category);

  const toggleJoin = (club: ClubItem) => {
    const joined = joinedIds.includes(club.id);
    setJoinedIds((prev) => (joined ? prev.filter((id) => id !== club.id) : [...prev, club.id]));
    pushToast({
      title: joined ? `Đã rời ${club.name}` : `Chào mừng bạn gia nhập ${club.name}!`,
      description: joined ? undefined : `Lịch sinh hoạt: ${club.schedule}`,
      tone: joined ? 'info' : 'success',
    });
  };

  const handleProposeClub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = `club-${Date.now()}`;
    setClubs((prev) => [
      {
        id,
        name: newName.trim(),
        category: newCat,
        desc: newDesc.trim() || 'Câu lạc bộ mới được khởi xướng bởi iKamers.',
        members: 1,
        schedule: 'Thống nhất theo tuần',
        location: 'Văn phòng iKame',
        lead: currentPerson.name,
        icon: Sparkles,
        grad: 'linear-gradient(135deg, #FF8F4C 0%, #F76226 100%)',
        aura: 'radial-gradient(240px 110px at 90% 0%, rgba(247, 98, 38, 0.16), transparent 72%)',
      },
      ...prev,
    ]);
    setJoinedIds((prev) => [id, ...prev]);
    setNewName('');
    setNewDesc('');
    setCreateOpen(false);
    pushToast({ title: `Đã khởi xướng ${newName.trim()}`, description: 'COM đã ghi nhận để truyền thông tới toàn công ty.', tone: 'success' });
  };

  return (
    <div className="ux-page">
      <header className="ux-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <h1 className="ux-title">Câu lạc bộ iKame</h1>
            <span className="m3-mini-pill spark">
              <Trophy size={11} /> Đang tham gia {joinedIds.length} CLB
            </span>
          </div>
          <p className="ux-sub">Kết nối đồng đội cùng đam mê thể thao, AI, ngoại ngữ và giải trí sau giờ làm</p>
        </div>

        <button type="button" className="m3-cta-primary" style={{ height: 38, padding: '0 16px', fontSize: 13 }} onClick={() => setCreateOpen(true)}>
          <Plus size={15} /> Đề xuất mở CLB
        </button>
      </header>

      <div className="m3-chips">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`m3-chip ${category === cat ? 'active' : ''}`}
            onClick={() => setCategory(cat)}
          >
            {category === cat && <Check size={12} />}
            {cat}
          </button>
        ))}
      </div>

      <div className="ux-grid-2">
        {filtered.map((club) => {
          const joined = joinedIds.includes(club.id);
          const Icon = club.icon;
          return (
            <section
              key={club.id}
              className="ux-card ux-card-hover"
              style={{ gap: 14, backgroundImage: club.aura }}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                  <span
                    style={{
                      width: 46,
                      height: 46,
                      borderRadius: 14,
                      background: club.grad,
                      color: '#FFFFFF',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      boxShadow: '0 4px 12px rgba(15, 23, 42, 0.14)',
                    }}
                  >
                    <Icon size={21} />
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 16, color: 'var(--text-strong)' }}>
                      {club.name}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                      {club.category} · Chủ nhiệm: {club.lead}
                    </div>
                  </div>
                </div>
                <span className="m3-mini-pill neutral tabular">
                  <Users size={11} /> {club.members + (joined ? 1 : 0)}
                </span>
              </div>

              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55, flex: 1 }}>
                {club.desc}
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 5, fontSize: 12.5, color: 'var(--text-secondary)' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <Calendar size={13} style={{ color: 'var(--ikame-orange)' }} /> {club.schedule}
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                  <MapPin size={13} style={{ color: 'var(--brand-primary-fg)' }} /> {club.location}
                </span>
              </div>

              <div style={{ paddingTop: 10, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  className={`btn btn-sm ${joined ? 'btn-secondary' : 'btn-primary'}`}
                  onClick={() => toggleJoin(club)}
                >
                  {joined ? <><Check size={14} /> Đã tham gia</> : <><Plus size={14} /> Tham gia CLB</>}
                </button>
              </div>
            </section>
          );
        })}
      </div>

      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Đề xuất mở Câu lạc bộ mới"
        subtitle="Gửi ý tưởng tới COM để kêu gọi các iKamers cùng sở thích"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setCreateOpen(false)}>Huỷ</button>
            <button type="submit" form="club-create-form" className="btn btn-primary">Khởi xướng CLB</button>
          </>
        }
      >
        <form id="club-create-form" onSubmit={handleProposeClub} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label className="field-label">Tên câu lạc bộ *</label>
            <input className="input" required value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="VD: CLB Nhiếp ảnh & Film iKame" />
          </div>
          <div>
            <label className="field-label">Lĩnh vực</label>
            <select className="select" value={newCat} onChange={(e) => setNewCat(e.target.value)}>
              <option value="Học thuật">Học thuật</option>
              <option value="Thể thao">Thể thao</option>
              <option value="Kỹ năng">Kỹ năng</option>
              <option value="Giải trí">Giải trí</option>
            </select>
          </div>
          <div>
            <label className="field-label">Hoạt động chính</label>
            <textarea className="textarea" rows={3} value={newDesc} onChange={(e) => setNewDesc(e.target.value)} placeholder="Mô tả lịch sinh hoạt và điểm thú vị của CLB..." />
          </div>
        </form>
      </Modal>
    </div>
  );
};
