import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  FileText,
  Lock,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { ProductBrandId, ProductDetailSpec } from '../lib/productCatalog';
import { OfficialAppGlyph } from '../lib/workspaceApps';

/**
 * Bespoke, Interactive Mini-App Visuals for Product Detail Pages.
 * Strictly Google Material Design 3 cleanliness: pure #FFFFFF floating frames
 * on serene #F8F9FA / soft Google pastel tints — ZERO gaudy gradients!
 */

export const ProductStageVisual: React.FC<{ spec: ProductDetailSpec }> = ({ spec }) => {
  const [presenceTab, setPresenceTab] = useState<'all' | 'office' | 'wfh'>('all');
  const [wikiMode, setWikiMode] = useState<'Nhanh' | 'Tư duy' | 'Pro'>('Nhanh');
  const [wikiTheme, setWikiTheme] = useState<'light' | 'paper' | 'sepia' | 'dawn' | 'dark'>('light');
  const [activeStep, setActiveStep] = useState<number>(2); // 0-indexed -> Step 3
  const [hrisUnlocked, setHrisUnlocked] = useState(false);
  const [comTab, setComTab] = useState<'feed' | 'events' | 'clubs'>('feed');

  // 1. iCheck — Interactive Wide Attendance + Team Presence Stage
  if (spec.brandId === 'icheck') {
    const members = [
      { name: 'Phạm Gia Huy', role: 'Product Eng · Tầng 5', kind: 'office' as const, label: 'Văn phòng · 08:24' },
      { name: 'Nguyễn Đức Long', role: 'Business Mgmt · Tầng 6', kind: 'office' as const, label: 'Văn phòng · 08:18' },
      { name: 'Đặng Quốc Minh', role: 'Technology · Online Slack', kind: 'wfh' as const, label: 'WFH Hybrid' },
      { name: 'Vũ Khánh Linh', role: 'Design · Tầng 4', kind: 'office' as const, label: 'Văn phòng · 08:27' },
    ];
    const shown = presenceTab === 'all' ? members : members.filter((m) => m.kind === presenceTab);

    return (
      <div className="gp-wide-mock-grid">
        <div className="gp-mock-frame">
          <div className="gp-mock-header">
            <span className="gp-mock-title">Bảng công tuần 48 · Tháng 11</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#188038' }}>Đã vào ca · 08:22</span>
          </div>
          <div className="gp-cal-mini-grid">
            {[
              { d: 'T2', n: 23, kind: 'green' },
              { d: 'T3', n: 24, kind: 'green' },
              { d: 'T4', n: 25, kind: 'blue' },
              { d: 'T5', n: 26, kind: 'green' },
              { d: 'T6', n: 27, kind: 'green', today: true },
            ].map((item) => (
              <div key={item.d} className={`gp-cal-mini-day ${item.today ? 'today' : ''}`}>
                <span className="gp-cal-mini-dow">{item.d}</span>
                <strong>{item.n}</strong>
                <span className={`gp-cal-dot ${item.kind}`} />
              </div>
            ))}
          </div>
          <div className="gp-mock-divider" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            <div className="gp-mini-stat">
              <span>Chuỗi đúng giờ</span>
              <strong>5 ngày</strong>
            </div>
            <div className="gp-mini-stat">
              <span>Phép năm dư</span>
              <strong>2,5 ngày</strong>
            </div>
            <div className="gp-mini-stat">
              <span>WFH tuần này</span>
              <strong>1 / 2 ngày</strong>
            </div>
          </div>
        </div>

        <div className="gp-mock-frame">
          <div className="gp-mock-header">
            <span className="gp-mock-title">Hôm nay team ai ở đâu?</span>
            <div className="gp-mini-seg">
              {(
                [
                  { id: 'all', label: 'Tất cả' },
                  { id: 'office', label: 'Văn phòng' },
                  { id: 'wfh', label: 'WFH' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className={`gp-mini-seg-btn ${presenceTab === t.id ? 'active' : ''}`}
                  onClick={() => setPresenceTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {shown.map((m) => (
              <div key={m.name} className="gp-mock-row">
                <div>
                  <div className="gp-mock-row-title">{m.name}</div>
                  <div className="gp-mock-row-sub">{m.role}</div>
                </div>
                <span
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: m.kind === 'office' ? '#188038' : '#1967D2',
                  }}
                >
                  {m.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // 2. iWiki — Interactive 3-Mode AI Query + 5 Reading Themes Preview
  if (spec.brandId === 'iwiki') {
    const aiCopy: Record<'Nhanh' | 'Tư duy' | 'Pro', { time: string; text: string; src: string }> = {
      Nhanh: {
        time: '1,2 giây · Space P&OD',
        text: 'Nhân sự chính thức được bảo lưu tối đa 3 ngày phép năm dư sang hết Quý 1 năm tiếp theo. Đơn nghỉ từ 3 ngày cần gửi trước 3 ngày làm việc.',
        src: 'Chính sách Nghỉ phép & Phúc lợi 2026 (96% khớp)',
      },
      'Tư duy': {
        time: 'Tổng hợp chéo 3 Space',
        text: 'Tổng hợp từ P&OD, BM & IT: New iKamer trong 60 ngày đầu chạy đồng thời 4 mốc hội nhập My iKame, kỳ EKS Onboarding trên iGoal và cấp thiết bị tự động qua ITPlatform.',
        src: 'Sổ tay Hội nhập 60 ngày + Quy trình ITPlatform (94% khớp)',
      },
      Pro: {
        time: 'Phân tích tài liệu chuyên sâu',
        text: 'Đề xuất cấu trúc PRD chuẩn gồm 6 mục: Bối cảnh bài toán, Phạm vi MVP, Chỉ số thành công Pilot 4 tuần, Phân quyền HRIS, Rủi ro và Kế hoạch đo lường.',
        src: 'Playbook Phát hành sản phẩm & Kiến trúc 7 MCP Server',
      },
    };
    const readerThemes: Record<typeof wikiTheme, { bg: string; fg: string; label: string }> = {
      light: { bg: '#FFFFFF', fg: '#202124', label: 'Sáng' },
      paper: { bg: '#F7F5F0', fg: '#2A2723', label: 'Paper' },
      sepia: { bg: '#F4ECD8', fg: '#3E3323', label: 'Sepia' },
      dawn: { bg: '#F1F5FA', fg: '#1E293B', label: 'Dawn' },
      dark: { bg: '#1F2125', fg: '#E8EAED', label: 'Tối' },
    };

    const activeAns = aiCopy[wikiMode];
    const activeTheme = readerThemes[wikiTheme];

    return (
      <div className="gp-wide-mock-grid">
        <div className="gp-mock-frame">
          <div className="gp-mock-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Sparkles size={15} style={{ color: 'var(--primary-text)' }} />
              <span className="gp-mock-title">iWiki AI · Thử chuyển chế độ</span>
            </div>
            <div className="gp-mini-seg">
              {(['Nhanh', 'Tư duy', 'Pro'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  className={`gp-mini-seg-btn ${wikiMode === m ? 'active' : ''}`}
                  onClick={() => setWikiMode(m)}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <div className="gp-mock-answer">
            <div style={{ fontSize: 11.5, fontWeight: 700, color: '#1967D2', marginBottom: 6 }}>
              Chế độ {wikiMode} · {activeAns.time}
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.6, color: '#202124' }}>
              {activeAns.text}
            </p>
          </div>
          <div className="gp-mock-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <FileText size={14} style={{ color: '#5F6368', flexShrink: 0 }} />
              <span style={{ fontSize: 12.5, fontWeight: 600, color: '#202124' }}>{activeAns.src}</span>
            </div>
            <CheckCircle2 size={15} style={{ color: '#188038', flexShrink: 0 }} />
          </div>
        </div>

        <div
          className="gp-mock-frame"
          style={{ background: activeTheme.bg, color: activeTheme.fg, transition: 'background 200ms ease, color 200ms ease' }}
        >
          <div className="gp-mock-header">
            <span style={{ fontSize: 13, fontWeight: 700, color: activeTheme.fg }}>
              Trình đọc 5 nền dịu mắt
            </span>
            <div style={{ display: 'flex', gap: 5 }}>
              {(Object.keys(readerThemes) as (keyof typeof readerThemes)[]).map((k) => (
                <button
                  key={k}
                  type="button"
                  title={readerThemes[k].label}
                  onClick={() => setWikiTheme(k)}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 99,
                    background: readerThemes[k].bg,
                    border: wikiTheme === k ? '2px solid var(--primary-text)' : '1px solid rgba(100,116,139,0.35)',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                />
              ))}
            </div>
          </div>
          <div style={{ fontSize: 15.5, fontWeight: 700, lineHeight: 1.38, color: activeTheme.fg }}>
            Kiến trúc AI-Native &amp; 7 MCP Server dùng chung toàn hệ sinh thái My iKame
          </div>
          <p style={{ margin: 0, fontSize: 13, lineHeight: 1.65, opacity: 0.82 }}>
            Mọi truy vấn tri thức trên iWiki đều tôn trọng phân quyền HRIS theo thời gian thực, đính kèm bài viết gốc và giữ trải nghiệm đọc gọn gàng, không xao nhãng.
          </p>
          <div style={{ fontSize: 11.5, opacity: 0.65, display: 'flex', justifyContent: 'space-between', paddingTop: 6 }}>
            <span>Chủ đề đang chọn: {activeTheme.label}</span>
            <span>5 phút đọc</span>
          </div>
        </div>
      </div>
    );
  }

  // 3. iGoal — Interactive 5-Step Checkpoint Preview (Authentic Production Steps!)
  if (spec.brandId === 'igoal') {
    const steps = [
      { n: 1, title: 'Cập nhật EKS', desc: 'Rà soát tiến độ các Kỳ vọng (E) và cân đối trọng số 100/100 cho từng KS.' },
      { n: 2, title: 'Tự đánh giá', desc: 'Tổng hợp kết quả nổi bật từ nhật ký Báo cáo tuần & Báo cáo check-in.' },
      { n: 3, title: 'Họp 1-1', desc: 'Trao đổi thẳng thắn, cởi mở cùng Quản lý trực tiếp kèm góc nhìn Feedback 360.' },
      { n: 4, title: 'Gửi kết quả', desc: 'Quản lý và P&OD hoàn tất hiệu chỉnh công bằng và gửi biên bản kết quả.' },
      { n: 5, title: 'Xác nhận', desc: 'iKamer xác nhận hoàn tất kỳ Checkpoint và mở chu kỳ EKS mới.' },
    ];
    const current = steps[Math.min(activeStep, steps.length - 1)];
    return (
      <div className="gp-mock-frame" style={{ gap: 18 }}>
        <div className="gp-mock-header">
          <span className="gp-mock-title">Quy trình Checkpoint 5 bước · Bấm từng bước để xem</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#F76226' }}>Bước {current.n} / 5</span>
        </div>
        <div className="gp-step-dots-row five">
          {steps.map((st, idx) => (
            <button
              key={st.n}
              type="button"
              className={`gp-step-chip ${idx === activeStep ? 'active' : idx < activeStep ? 'done' : ''}`}
              onClick={() => setActiveStep(idx)}
            >
              <span className="gp-step-circle">{idx < activeStep ? <Check size={12} /> : st.n}</span>
              <span className="gp-step-chip-label">{st.title}</span>
            </button>
          ))}
        </div>
        <div className="gp-step-detail-box">
          <div style={{ fontWeight: 700, fontSize: 15, color: '#202124' }}>
            Bước {current.n}: {current.title}
          </div>
          <p style={{ margin: '4px 0 0', fontSize: 13.5, lineHeight: 1.58, color: '#5F6368' }}>
            {current.desc}
          </p>
        </div>
      </div>
    );
  }

  // 4. HRIS — Interactive 2-Layer Step-Up Privacy Lock Demo!
  if (spec.brandId === 'hris') {
    return (
      <div className="gp-wide-mock-grid">
        <div className="gp-mock-frame">
          <div className="gp-mock-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <Lock size={15} style={{ color: hrisUnlocked ? '#188038' : 'var(--primary-text)' }} />
              <span className="gp-mock-title">Dữ liệu nhạy cảm · Bảo vệ 2 lớp</span>
            </div>
            <button
              type="button"
              className="gp-mini-toggle-btn"
              onClick={() => setHrisUnlocked((u) => !u)}
            >
              {hrisUnlocked ? <EyeOff size={13} /> : <Eye size={13} />}
              <span>{hrisUnlocked ? 'Khoá lại ngay' : 'Thử xác thực mở khoá'}</span>
            </button>
          </div>
          {[
            { label: 'Số CCCD', hidden: '0010 •••• ••89', shown: '0010 9501 4289' },
            { label: 'Tài khoản nhận lương', hidden: '1903 •••• ••24 · Techcombank', shown: '1903 6821 9024 · Techcombank' },
            { label: 'Mã số BHXH', hidden: '0122 •••• 71', shown: '0122 8941 71' },
          ].map((row) => (
            <div key={row.label} className="gp-mock-row">
              <div>
                <div className="gp-mock-row-sub">{row.label}</div>
                <div className="gp-mock-row-title tabular" style={{ marginTop: 2 }}>
                  {hrisUnlocked ? row.shown : row.hidden}
                </div>
              </div>
              <ShieldCheck size={16} style={{ color: hrisUnlocked ? '#188038' : '#9AA0A6' }} />
            </div>
          ))}
          <div style={{ fontSize: 12, color: '#5F6368' }}>
            {hrisUnlocked
              ? 'Đang mở tạm thời · Tự động khoá lại sau 5 phút không thao tác.'
              : 'Mặc định che mờ an toàn — Quản lý trực tiếp không thể truy cập mục này.'}
          </div>
        </div>

        <div className="gp-mock-frame">
          <div className="gp-mock-header">
            <span className="gp-mock-title">Single Source of Truth · Đồng bộ toàn hệ sinh thái</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#188038' }}>Đang đồng bộ</span>
          </div>
          {[
            { app: 'iCheck', desc: 'Cấp quỹ phép 12–16 ngày & lịch làm việc Hybrid' },
            { app: 'iGoal', desc: 'Đồng bộ cơ cấu quản lý, kỳ EKS & nhóm hiệu chỉnh' },
            { app: 'iWiki & ITPlatform', desc: 'Cấp quyền Space phòng ban & quản lý tài sản' },
          ].map((item) => (
            <div key={item.app} className="gp-mock-row">
              <div>
                <div className="gp-mock-row-title">{item.app}</div>
                <div className="gp-mock-row-sub">{item.desc}</div>
              </div>
              <CheckCircle2 size={15} style={{ color: '#188038', flexShrink: 0 }} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 5. iNews — Interactive Feed / Events / Clubs Switcher Stage
  if (spec.brandId === 'icom') {
    const content = {
      feed: [
        { title: 'Thông báo Bảo hiểm sức khoẻ iKame Care 2027', sub: 'iNews · Bản tin chính thức toàn công ty', right: 'Đã ghim' },
        { title: 'Kudos cho đội ngũ Product & Engineering', sub: 'Ghi nhận giá trị Chủ động & Tinh gọn', right: '24 cảm xúc' },
      ],
      events: [
        { title: 'iKame Coffee Talk: AI-Native Culture', sub: '09:30 · Pantry Lounge Tầng 4', right: 'Đang diễn ra' },
        { title: 'iKame Year-End Summit 2026', sub: 'Toàn công ty · Tự thêm vào Lịch', right: 'Đã đăng ký' },
      ],
      clubs: [
        { title: 'iKame Runners Club', sub: '06:30 Thứ 7 · Hồ Tây', right: '64 thành viên' },
        { title: 'AI & Vibe Coding Guild', sub: '12:15 Thứ 4 · Tầng 4', right: '58 thành viên' },
      ],
    }[comTab];

    return (
      <div className="gp-mock-frame" style={{ gap: 16 }}>
        <div className="gp-mock-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <OfficialAppGlyph brandId="icom" size={20} />
            <span className="gp-mock-title">Không gian văn hoá iNews</span>
          </div>
          <div className="gp-mini-seg">
            {(
              [
                { id: 'feed', label: 'Bảng tin' },
                { id: 'events', label: 'Sự kiện' },
                { id: 'clubs', label: 'Câu lạc bộ' },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                className={`gp-mini-seg-btn ${comTab === t.id ? 'active' : ''}`}
                onClick={() => setComTab(t.id)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {content.map((row) => (
            <div key={row.title} className="gp-mock-row">
              <div>
                <div className="gp-mock-row-title">{row.title}</div>
                <div className="gp-mock-row-sub">{row.sub}</div>
              </div>
              <span style={{ fontSize: 12, fontWeight: 600, color: '#1967D2', flexShrink: 0 }}>{row.right}</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 6. Clean Architectural Multi-Row Preview for ITPlatform, iRefer, iFinance, iHiring
  return (
    <div className="gp-wide-mock-grid">
      <div className="gp-mock-frame">
        <div className="gp-mock-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <OfficialAppGlyph brandId={spec.brandId} size={18} />
            <span className="gp-mock-title">{spec.tabs[0].previewHeadline}</span>
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#5F6368' }}>{spec.tabs[0].previewBadge}</span>
        </div>
        {spec.tabs[0].previewRows.map((row) => (
          <div key={row.label} className="gp-mock-row">
            <div>
              <div className="gp-mock-row-title">{row.label}</div>
              <div className="gp-mock-row-sub">{row.meta}</div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#188038', flexShrink: 0 }}>{row.status}</span>
          </div>
        ))}
      </div>

      <div className="gp-mock-frame">
        <div className="gp-mock-header">
          <span className="gp-mock-title">{spec.tabs[1]?.previewHeadline || spec.spotlightEyebrow}</span>
          <Clock size={14} style={{ color: '#5F6368' }} />
        </div>
        {(spec.tabs[1]?.previewRows || []).map((row) => (
          <div key={row.label} className="gp-mock-row">
            <div>
              <div className="gp-mock-row-title">{row.label}</div>
              <div className="gp-mock-row-sub">{row.meta}</div>
            </div>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#1967D2', flexShrink: 0 }}>{row.status}</span>
          </div>
        ))}
        <div className="gp-mock-divider" />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, color: '#5F6368' }}>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
            <Users size={13} /> Đồng bộ SSO toàn công ty
          </span>
          <strong style={{ color: '#202124' }}>{spec.heroMetrics[0]?.value}</strong>
        </div>
      </div>
    </div>
  );
};

export const ProductHeroCardVisual: React.FC<{ brandId: ProductBrandId; spec: ProductDetailSpec }> = ({
  brandId,
  spec,
}) => {
  if (brandId === 'igoal') {
    return (
      <div className="gp-mock-frame">
        <div className="gp-mock-header">
          <span className="gp-mock-title">My EKS · H2 2026</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#F76226' }}>3 hướng mục tiêu</span>
        </div>
        {[
          { code: 'E1', label: 'Hệ sinh thái My iKame & iWiki', pct: 72 },
          { code: 'E2', label: 'Team BM chuẩn AI-Native', pct: 64 },
          { code: 'E3', label: 'Chuẩn mực Design Craft M3', pct: 84 },
        ].map((item) => (
          <div key={item.code} className="gp-mock-prog-row">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
              <span style={{ fontWeight: 600, color: '#202124' }}>
                <strong style={{ color: '#F76226', marginRight: 6 }}>{item.code}</strong>
                {item.label}
              </span>
              <span className="tabular" style={{ fontWeight: 700, color: '#202124' }}>{item.pct}%</span>
            </div>
            <div className="gp-mock-track">
              <div className="gp-mock-fill" style={{ width: `${item.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="gp-mock-frame">
      <div className="gp-mock-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <OfficialAppGlyph brandId={brandId} size={18} />
          <span className="gp-mock-title">{spec.tabs[0].previewHeadline}</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: '#1967D2' }}>{spec.tabs[0].previewBadge}</span>
      </div>
      {spec.tabs[0].previewRows.map((row) => (
        <div key={row.label} className="gp-mock-row">
          <div>
            <div className="gp-mock-row-title">{row.label}</div>
            <div className="gp-mock-row-sub">{row.meta}</div>
          </div>
          <span style={{ fontSize: 12, fontWeight: 600, color: '#188038', flexShrink: 0 }}>{row.status}</span>
        </div>
      ))}
    </div>
  );
};
