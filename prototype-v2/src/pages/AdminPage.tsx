import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart3,
  MessageCircle,
  Pin,
  PinOff,
  Plus,
  Send,
  TrendingUp,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Modal } from '../components/UI';

export const AdminPage: React.FC = () => {
  const {
    posts,
    togglePinPost,
    sendComPush,
    createPost,
  } = useApp();

  const [showCompose, setShowCompose] = useState(false);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [audience, setAudience] = useState('all');

  const officialPosts = posts.filter((p) => p.kind === 'official');
  const totalReactions = officialPosts.reduce(
    (sum, p) => sum + p.reactions.heart.length + p.reactions.clap.length + p.comments.length,
    0
  );

  const waerBreakdown = [
    { label: 'Đọc bản tin chính thức iNews', count: 158, pct: 86, meaningful: true },
    { label: 'Đăng bài / Gửi Kudos trên Feed', count: 96, pct: 52, meaningful: true },
    { label: 'Check-in OKR đúng hạn (iGoal)', count: 118, pct: 64, meaningful: true },
    { label: 'Gửi đề xuất / đơn từ (MCP)', count: 74, pct: 40, meaningful: true },
    { label: 'Chấm công iCheck (chỉ tham chiếu — không tính WAER)', count: 179, pct: 97, meaningful: false },
  ];

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    createPost({
      kind: 'official',
      title: title.trim(),
      content: content.trim(),
      audience,
      mandatoryAck: false,
      pinned: true,
    });
    setTitle('');
    setContent('');
    setShowCompose(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      <div className="page-header" style={{ marginBottom: 0 }}>
        <div>
          <h1 className="page-title">Tổng quan iNews &amp; Truyền thông</h1>
          <p className="page-desc">Lê Bảo Ngọc · Toàn công ty (184 iKamer)</p>
        </div>
        <button type="button" className="btn btn-primary" onClick={() => setShowCompose(true)}>
          <Plus size={15} /> Soạn thông báo
        </button>
      </div>

      {/* 4 KPI Cards */}
      <section className="grid-4">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>WAER tuần (North Star)</span>
            <span className="badge badge-success">
              <TrendingUp size={11} /> +5%
            </span>
          </div>
          <div className="tabular" style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-strong)' }}>
            71%
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 3 }}>
            Mục tiêu ≥65% · 131/184 iKamer
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>WAU (Tham chiếu OKR)</span>
            <span className="badge badge-neutral">≥80%</span>
          </div>
          <div className="tabular" style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-strong)' }}>
            78%
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 3 }}>
            144/184 iKamer mở app tuần này
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>% Đọc tin chính thức</span>
            <span className="badge badge-success">Đạt KR1</span>
          </div>
          <div className="tabular" style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-strong)' }}>
            86%
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 3 }}>
            Mục tiêu ≥70% trên các tin tháng 11
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)' }}>Tương tác tin chính thức</span>
            <span className="badge badge-neutral">
              <MessageCircle size={11} /> Tuần 48
            </span>
          </div>
          <div className="tabular" style={{ fontSize: 28, fontWeight: 700, color: 'var(--text-strong)' }}>
            {totalReactions}
          </div>
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 3 }}>
            Tổng cảm xúc &amp; bình luận trên iNews
          </div>
        </div>
      </section>

      {/* WAER Breakdown */}
      <section className="card">
        <div className="card-header">
          <div>
            <h2 className="card-title">
              <BarChart3 size={16} /> Phân rã WAER tuần 48
            </h2>
            <p className="card-subtitle">Hành động có nghĩa trong tuần (chấm công chỉ theo dõi tham chiếu)</p>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {waerBreakdown.map((row) => (
            <div key={row.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 5 }}>
                <span style={{ fontWeight: row.meaningful ? 600 : 500, color: row.meaningful ? 'var(--text-strong)' : 'var(--text-tertiary)' }}>
                  {row.label}
                </span>
                <span className="tabular" style={{ fontWeight: 700, color: row.meaningful ? 'var(--text-strong)' : 'var(--text-tertiary)' }}>
                  {row.pct}% ({row.count}/184)
                </span>
              </div>
              <div className="progress-track">
                <div
                  className="progress-fill"
                  style={{
                    width: `${row.pct}%`,
                    background: row.meaningful ? 'var(--brand-primary)' : 'var(--border-strong)',
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Official Announcements Table */}
      <section className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '18px 20px', borderBottom: '1px solid var(--border-primary)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 className="card-title">Bảng điều phối Bản tin chính thức ({officialPosts.length})</h2>
            <p className="card-subtitle">Theo dõi độ phủ lượt đọc, tương tác và gửi thông báo đẩy trên iNews</p>
          </div>
        </div>

        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-primary)', textAlign: 'left', color: 'var(--text-tertiary)', fontSize: 12 }}>
                <th style={{ padding: '12px 16px' }}>Thông báo</th>
                <th style={{ padding: '12px 12px' }}>Reach / Đọc</th>
                <th style={{ padding: '12px 12px' }}>Tương tác</th>
                <th style={{ padding: '12px 16px', textAlign: 'right' }}>Thao tác</th>
              </tr>
            </thead>
            <tbody>
              {officialPosts.map((p) => {
                const readPct = Math.round((p.readCount / p.totalAudienceCount) * 100);
                const reacts = p.reactions.heart.length + p.reactions.clap.length;
                return (
                  <tr key={p.id} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                    <td style={{ padding: '13px 16px', maxWidth: 360 }}>
                      <Link to={`/feed/article/${p.id}`} style={{ fontWeight: 600, color: 'var(--text-strong)', display: 'block' }}>
                        {p.title}
                      </Link>
                      <div style={{ display: 'flex', gap: 6, marginTop: 4, flexWrap: 'wrap' }}>
                        {p.pinned && <span className="badge badge-neutral" style={{ height: 19, fontSize: 10.5 }}>Đang ghim</span>}
                        <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{p.timeLabel}</span>
                      </div>
                    </td>
                    <td style={{ padding: '13px 12px' }} className="tabular">
                      <div><strong>{p.readCount}</strong>/{p.totalAudienceCount}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{readPct}% đã đọc</div>
                    </td>
                    <td style={{ padding: '13px 12px' }} className="tabular">
                      <div><strong>{reacts}</strong> cảm xúc</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{p.comments.length} bình luận</div>
                    </td>
                    <td style={{ padding: '13px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: 6, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
                        <button
                          type="button"
                          className="btn btn-dim btn-sm"
                          onClick={() => sendComPush(p.id)}
                          title="Gửi push thông báo"
                        >
                          <Send size={13} /> {p.pushSent ? 'Đã push' : 'Gửi push'}
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Pin Management */}
      <section className="card">
        <div className="card-header" style={{ marginBottom: 8 }}>
          <h2 className="card-title">
            <Pin size={16} /> Bài ghim trên Feed
          </h2>
        </div>
        <div className="clean-list">
          {officialPosts.map((p) => (
            <div key={p.id} className="clean-row">
              <div style={{ minWidth: 0, flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-strong)' }}>{p.title}</div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                  {p.pinned ? `Đang ghim tới ${p.pinExpiresAt || '05/12/2026'}` : 'Chưa ghim'}
                </div>
              </div>
              <button type="button" className="btn btn-dim btn-sm" onClick={() => togglePinPost(p.id)}>
                {p.pinned ? <><PinOff size={13} /> Bỏ ghim</> : <><Pin size={13} /> Ghim</>}
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Create Official Announcement Modal */}
      <Modal
        open={showCompose}
        onClose={() => setShowCompose(false)}
        title="Soạn bản tin chính thức (iNews)"
        subtitle="Phát hành trực tiếp tới iKame Feed và gửi thông báo tới đúng nhóm đối tượng"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setShowCompose(false)}>
              Huỷ
            </button>
            <button type="submit" form="admin-com-form" className="btn btn-primary">
              Xuất bản ngay
            </button>
          </>
        }
      >
        <form id="admin-com-form" onSubmit={handlePublish} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label className="field-label">Tiêu đề</label>
            <input className="input" required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="VD: Thông báo lịch nghỉ Tết Dương lịch 2027" />
          </div>
          <div>
            <label className="field-label">Nội dung thông báo</label>
            <textarea className="textarea" required value={content} onChange={(e) => setContent(e.target.value)} placeholder="Nhập nội dung chính thức..." />
          </div>
          <div>
            <label className="field-label">Đối tượng nhận</label>
            <select className="select" value={audience} onChange={(e) => setAudience(e.target.value)}>
              <option value="all">Toàn công ty (184)</option>
              <option value="Product Design">Product Design</option>
              <option value="Product Engineering">Product Engineering</option>
            </select>
          </div>
        </form>
      </Modal>
    </div>
  );
};
