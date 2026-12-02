import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Cpu,
  FileText,
  FolderOpen,
  Gamepad2,
  Landmark,
  Layers,
  Lock,
  Maximize2,
  PenTool,
  Scale,
  ShieldCheck,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';

const WIKI_STATS = [
  { value: '7', label: 'Thư mục công ty', sub: 'Chuẩn hoá theo từng khối' },
  { value: '3 chế độ', label: 'iWiki AI', sub: 'Nhanh · Tư duy · Pro' },
  { value: '100%', label: 'Có nguồn trích dẫn', sub: 'Bấm mở thẳng bài viết gốc' },
  { value: '+Điểm', label: 'Learning Pioneer', sub: 'Ghi nhận mỗi bài viết chuẩn' },
];

const AI_MODES = [
  {
    id: 'fast',
    label: 'Chế độ Nhanh',
    tag: 'Dưới 3 giây',
    title: 'Tra cứu tức thì chính sách, biểu mẫu & quy định cụ thể',
    desc: 'Phù hợp khi bạn cần câu trả lời ngay cho các câu hỏi hằng ngày như phép năm, bảo hiểm, đặt phòng Peak View hay quy định VPN.',
    example: '“Quy định bảo lưu phép năm & nghỉ việc riêng tại iKame là gì?”',
    bullets: ['Trả lời ngắn gọn kèm link trực tiếp tới bài viết chuẩn trên iWiki', 'Tự lọc tài liệu đúng phạm vi quyền đọc theo SSO cá nhân'],
  },
  {
    id: 'think',
    label: 'Chế độ Tư duy',
    tag: 'Tổng hợp chéo',
    title: 'Kết nối tri thức từ nhiều thư mục khác nhau để giải bài toán sâu',
    desc: 'Phù hợp khi cần so sánh quy trình liên phòng ban hoặc tổng hợp nhiều tài liệu từ P&OD, Technology, Finance và Product.',
    example: '“So sánh quy trình phối hợp giữa Product, Legal và Finance khi ra mắt sản phẩm mới”',
    bullets: ['Tổng hợp từ nhiều nguồn cùng lúc kèm đối chiếu độ liên quan', 'Hạn chế tối đa bỏ sót điều khoản nằm rải rác ở các phòng ban'],
  },
  {
    id: 'pro',
    label: 'Chế độ Pro',
    tag: 'Phân tích & Soạn thảo',
    title: 'Đọc sâu tài liệu dài & gợi ý dàn ý đúc kết bài viết mới',
    desc: 'Tải lên tài liệu nghiên cứu, ghi chú dự án hoặc post-mortem để iWiki AI cấu trúc thành bản nháp bài chia sẻ chuẩn văn phong iKame.',
    example: '“Đề xuất dàn ý bài đúc kết Post-mortem chiến dịch A/B Testing vừa rồi”',
    bullets: ['Rút ngắn một nửa thời gian biến ghi chú thô thành tài liệu team dùng lại được', 'Lưu thẳng vào mục Bài viết của tôi trên iWiki để biên tập tiếp'],
  },
];

const WIKI_SPACES = [
  {
    id: 'my-ikame',
    num: '01',
    name: 'My iKame',
    en: 'Điểm xuất phát cho mọi iKamer',
    icon: BookOpen,
    desc: '6 mục con nền tảng: Tầm nhìn – Sứ mệnh – 6 Giá trị cốt lõi, Cơ cấu iKame, Chính sách nội bộ, Công cụ & Hệ thống, Phúc lợi và Grow Everyday.',
    featuredArticles: [
      { title: 'Checklist Newbie 4 bước & Orientation Training', to: '/iwiki?article=w-onboarding' },
      { title: 'Hướng dẫn không gian 4 tầng Peak View & Lost & Found', to: '/iwiki?article=w-apps-launch' },
    ],
    spaceRoute: '/iwiki/space/my-ikame',
  },
  {
    id: 'pod',
    num: '02',
    name: 'P&OD',
    en: 'Nhân sự · Phúc lợi · Checkpoint · L&D',
    icon: Users,
    desc: 'Kho tài liệu chính thống về chấm công iCheck, phép năm, Bảo hiểm 2026, Performance Checkpoint 5 bước, Learning Pioneer và tài trợ học phí.',
    featuredArticles: [
      { title: 'Giờ làm việc, Chấm công iCheck & Hệ thống Phúc lợi', to: '/iwiki?article=w-leave-policy' },
      { title: 'Cẩm nang Performance Checkpoint & Feedback 360 (EARN)', to: '/iwiki?article=w-eks-mgr' },
    ],
    spaceRoute: '/iwiki/space/pod',
  },
  {
    id: 'technology',
    num: '03',
    name: 'Technology & AI',
    en: 'Bảo mật IT · Kiến trúc · AI Native',
    icon: Cpu,
    desc: 'Quy định bảo mật IT (FortiClient VPN, 2FA, an toàn dữ liệu AI), hướng dẫn IT Platform, bộ tiêu chuẩn iKame App Kit và thực hành AI.',
    featuredArticles: [
      { title: 'Chính sách Bảo mật IT (06/11): VPN & An toàn dữ liệu AI', to: '/iwiki?article=w-ai-mcp' },
      { title: 'Bộ tiêu chuẩn phát triển ứng dụng Native (iKame App Kit)', to: '/iwiki?article=w-app-kit' },
    ],
    spaceRoute: '/iwiki/space/technology',
  },
  {
    id: 'apps-games',
    num: '04',
    name: 'iKame Apps & iKame Games',
    en: 'Playbook sản phẩm · QA · Tăng trưởng',
    icon: Gamepad2,
    desc: 'Nơi đúc kết bài học thực chiến từ các sản phẩm toàn cầu: Product spec, A/B Testing, ASO, UA, Creative, Monetization và chuẩn QA.',
    featuredArticles: [
      { title: 'Hướng dẫn dùng iWiki AI đa chế độ trích nguồn chuẩn', to: '/iwiki?article=w-product-ai' },
      { title: 'iGoal – Sổ tay iKamer & 4 loại báo cáo dự án', to: '/iwiki?article=w-okr-cfr' },
    ],
    spaceRoute: '/iwiki/space/ikame-apps',
  },
  {
    id: 'finance-legal',
    num: '05',
    name: 'Finance & Accounting · Legal',
    en: 'Thanh toán iFinance · Pháp lý & Tuân thủ',
    icon: Landmark,
    desc: 'Hướng dẫn thanh toán chi phí chuẩn trên iFinance, định mức ngân sách và quy trình phối hợp Legal – BUs giúp giảm thiểu rủi ro pháp lý.',
    featuredArticles: [
      { title: 'Quy định thanh toán chi phí iFinance & Phối hợp Legal', to: '/iwiki?article=w-finance' },
      { title: 'Chính sách tài trợ 30%–100% học phí khoá ngoài', to: '/iwiki?article=w-mobility' },
    ],
    spaceRoute: '/iwiki/space/finance',
  },
];

const CONTRIBUTION_STEPS = [
  'Nhận diện bài học thực tế (sau dự án, sự cố, nghiên cứu hay quy trình mới)',
  'Soạn nháp gọn gàng trên iWiki (dùng iWiki AI Pro gợi ý dàn ý trong 1 phút)',
  'Gắn đúng Thư mục công ty để đồng đội dễ tìm & iWiki AI trích dẫn chính xác',
  'Xuất bản lan toả tri thức và tự động ghi nhận điểm Learning Pioneer 2026',
];

const AI_SAFETY_RULES = [
  'Không dán API key, secret token, private key, mật khẩu hoặc file .env vào AI.',
  'Luôn xoá hoặc giả lập (mock) dữ liệu định danh người dùng (PII) trước khi gửi.',
  'Ưu tiên dùng tài khoản AI doanh nghiệp & iWiki AI do công ty cấp phát.',
];

const WIKI_AI_PROMPTS = [
  {
    label: 'Dùng iWiki AI 3 chế độ thế nào cho hiệu quả?',
    prompt: 'Hướng dẫn dùng iWiki AI 3 chế độ Nhanh, Tư duy, Pro thế nào?',
  },
  {
    label: 'Quy trình đóng góp bài viết chuẩn lên iWiki',
    prompt: 'Quy trình đóng góp bài viết chuẩn lên iWiki thế nào?',
  },
  {
    label: 'Nguyên tắc an toàn dữ liệu khi dùng AI & VPN',
    prompt: 'Công ty có cho phép sử dụng Tailscale hoặc AnyDesk không?',
  },
];

export const KnowledgeTopicView: React.FC = () => {
  const navigate = useNavigate();
  const [activeModeIdx, setActiveModeIdx] = useState(0);
  const [selectedSpaceId, setSelectedSpaceId] = useState(WIKI_SPACES[0].id);
  const [zoomedShot, setZoomedShot] = useState<{ src: string; caption: string } | null>(null);

  const activeMode = AI_MODES[activeModeIdx];
  const activeSpace = WIKI_SPACES.find((s) => s.id === selectedSpaceId) ?? WIKI_SPACES[0];
  const ActiveSpaceIcon = activeSpace.icon;

  useEffect(() => {
    if (!zoomedShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedShot(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedShot]);

  return (
    <div className="abx-wrap">
      {/* 1. Editorial Hero + Open Scale Strip */}
      <section className="abx-hero">
        <div className="abx-hero-top">
          <span className="abx-eyebrow">
            <OfficialAppGlyph brandId="iwiki" size={18} />
            <span>iWiki · Văn hoá Đúc kết &amp; Lan toả Tri thức</span>
          </span>

          <h1 className="abx-hero-title">
            Đúc kết để đi nhanh hơn.
            <br />
            <span className="abx-accent">Lan toả để cùng lớn mạnh.</span>
          </h1>

          <p className="abx-hero-lead">
            <strong>iWiki</strong> (iwiki.ikameglobal.com) là kho tri thức sống của toàn thể iKamers — biến kinh nghiệm rời rạc trong nhóm chat thành tài liệu chuẩn hoá, tra cứu tức thì cùng <strong>iWiki AI</strong>.
          </p>

          <div className="abx-center-actions" style={{ marginTop: 4 }}>
            <Link to="/iwiki" className="gp-btn-primary">
              Mở Kho tri thức iWiki <ArrowRight size={15} />
            </Link>
            <Link to="/iwiki/ai" className="gp-btn-outline">
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Hỏi iWiki AI ngay
            </Link>
          </div>
        </div>

        <figure
          className="abx-hero-stage abx-shot-stage"
          onClick={() =>
            setZoomedShot({
              src: PRODUCT_MEDIA.iwiki.heroImage,
              caption: 'iWiki · Không gian đọc & tra cứu tri thức chuẩn hoá theo 7 thư mục công ty',
            })
          }
        >
          <img
            src={PRODUCT_MEDIA.iwiki.heroImage}
            alt="Trang chủ kho tri thức iWiki với 7 thư mục chuẩn hoá"
            decoding="async"
          />
          <span className="abx-photo-pill">
            <BookOpen size={12} /> iWiki · Bản nâng cấp 09/2026 tích hợp iWiki AI
          </span>
          <span className="abx-zoom-badge" aria-hidden="true">
            <Maximize2 size={14} />
          </span>
        </figure>

        <div className="abx-stats-strip" aria-label="Dấu ấn kho tri thức iWiki">
          {WIKI_STATS.map((st) => (
            <div key={st.label} className="abx-stat-item">
              <div className="abx-stat-num tabular">{st.value}</div>
              <div className="abx-stat-label">{st.label}</div>
              <div className="abx-stat-sub">{st.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. iWiki AI 3 Modes Interactive Stage */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Tra cứu thông minh · iWiki AI</span>
          <h2 className="abx-heading">Hỏi bằng tiếng Việt tự nhiên, kiểm chứng ngay từ bài gốc</h2>
          <p className="abx-sub">
            Mọi câu trả lời trên iWiki AI đều đi kèm trích dẫn bài viết đã xuất bản và chỉ số độ liên quan — không còn cảnh hỏi đi hỏi lại cùng một câu trong nhiều nhóm chat.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="abx-floor-pills" role="tablist" aria-label="3 chế độ iWiki AI">
            {AI_MODES.map((mode, idx) => (
              <button
                key={mode.id}
                type="button"
                role="tab"
                aria-selected={activeModeIdx === idx}
                className={`abx-floor-pill ${activeModeIdx === idx ? 'active' : ''}`}
                onClick={() => setActiveModeIdx(idx)}
              >
                {mode.label}
              </button>
            ))}
          </div>
        </div>

        <div className="abx-decade-stage" role="tabpanel">
          <div className="abx-decade-copy">
            <span className="abx-floor-tag">
              <Zap size={13} /> {activeMode.label} · {activeMode.tag}
            </span>
            <h3 className="abx-decade-title">{activeMode.title}</h3>
            <p className="abx-decade-desc">{activeMode.desc}</p>
            <div className="abx-tip-pill">
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
              <span>Ví dụ: {activeMode.example}</span>
            </div>
            <ul className="abx-check-list">
              {activeMode.bullets.map((b) => (
                <li key={b}>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 4 }}>
              <Link to="/iwiki/ai" className="gp-btn-primary">
                Thử {activeMode.label} trên iWiki AI <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <figure
            className="abx-decade-photo abx-shot-frame"
            onClick={() =>
              setZoomedShot({
                src: PRODUCT_MEDIA.iwiki.bentoImages[0],
                caption: 'iWiki AI · Trả lời kèm nguồn trích dẫn tài liệu nội bộ iKame',
              })
            }
          >
            <img
              src={PRODUCT_MEDIA.iwiki.bentoImages[0]}
              alt="Giao diện tra cứu thông minh iWiki AI kèm trích dẫn nguồn gốc"
              loading="lazy"
              decoding="async"
            />
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>
        </div>
      </section>

      {/* 3. Interactive 7-Folder Knowledge Architecture */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Cấu trúc kho tri thức chuẩn</span>
          <h2 className="abx-heading">7 Thư mục công ty trên iWiki</h2>
          <p className="abx-sub">
            Từ cẩm nang văn hoá My iKame, quy định P&amp;OD đến playbook công nghệ, sản phẩm Apps &amp; Games và quy chuẩn Finance – Legal.
          </p>
        </div>

        <div className="abx-values-split">
          <div className="abx-value-nav" role="tablist" aria-label="Các thư mục tri thức iWiki">
            {WIKI_SPACES.map((sp) => {
              const Icon = sp.icon;
              const isActive = sp.id === activeSpace.id;
              return (
                <button
                  key={sp.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`abx-value-row ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedSpaceId(sp.id)}
                >
                  <span className="abx-value-num tabular">{sp.num}</span>
                  <span className="abx-value-row-ic">
                    <Icon size={16} />
                  </span>
                  <span className="abx-value-row-text">
                    <span className="abx-value-row-vi">{sp.name}</span>
                    <span className="abx-value-row-en">{sp.en}</span>
                  </span>
                  <ArrowRight size={15} className="abx-value-arrow" />
                </button>
              );
            })}
          </div>

          <article className="abx-value-spotlight" role="tabpanel">
            <span className="abx-value-watermark tabular" aria-hidden="true">
              {activeSpace.num}
            </span>

            <div className="abx-value-spot-top">
              <span className="abx-value-spot-orb">
                <ActiveSpaceIcon size={24} />
              </span>
              <div>
                <div className="abx-value-spot-en">{activeSpace.en}</div>
                <h3 className="abx-value-spot-title">{activeSpace.name}</h3>
              </div>
              <p className="abx-value-spot-desc">{activeSpace.desc}</p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 4 }}>
                <span className="abx-floor-rooms-label">Bài viết tiêu biểu nên đọc</span>
                {activeSpace.featuredArticles.map((art) => (
                  <Link key={art.to} to={art.to} className="abx-value-room-link">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                      <FileText size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                      <span>{art.title}</span>
                    </span>
                    <ArrowRight size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="abx-value-foot">
              <Link to={activeSpace.spaceRoute} className="abx-inline-cta" style={{ marginTop: 0 }}>
                <FolderOpen size={14} /> Mở toàn bộ thư mục {activeSpace.name} <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 4. Văn hoá Đúc kết Tri thức & An toàn Dữ liệu AI */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Viết xuống để nhân rộng · Bảo mật để bền vững</span>
          <h2 className="abx-heading">Đóng góp tri thức đúng chuẩn &amp; dùng AI an toàn</h2>
        </div>

        <div className="abx-dual-cta">
          <article className="abx-cta-card warm">
            <span className="abx-cta-kicker">
              <PenTool size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
              4 bước đúc kết bài viết trên iWiki
            </span>
            <h3 className="abx-cta-title">Biến kinh nghiệm của bạn thành tài sản chung</h3>
            <ul className="abx-check-list" style={{ marginTop: 4 }}>
              {CONTRIBUTION_STEPS.map((step) => (
                <li key={step}>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>{step}</span>
                </li>
              ))}
            </ul>
            <div className="abx-cta-actions">
              <Link to="/iwiki/my-docs" className="gp-btn-primary">
                Tạo bài viết trên iWiki <ArrowRight size={15} />
              </Link>
              <Link to="/iwiki?article=w-product-ai" className="gp-btn-outline">
                Mẹo viết cùng iWiki AI
              </Link>
            </div>
          </article>

          <article className="abx-cta-card neutral">
            <span className="abx-cta-kicker">
              <Lock size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
              Nguyên tắc An toàn Dữ liệu AI (IT · 06/11/2026)
            </span>
            <h3 className="abx-cta-title">Khai thác sức mạnh AI nhưng luôn giữ chuẩn bảo mật</h3>
            <ul className="abx-check-list" style={{ marginTop: 4 }}>
              {AI_SAFETY_RULES.map((rule) => (
                <li key={rule}>
                  <ShieldCheck size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
            <div className="abx-cta-actions">
              <Link to="/iwiki?article=w-ai-mcp" className="gp-btn-outline">
                <Scale size={14} /> Đọc Chính sách Bảo mật IT
              </Link>
              <Link to="/iwiki?article=w-app-kit" className="gp-btn-outline">
                <Layers size={14} /> Xem iKame App Kit
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 5. Compact Ask AI Strip */}
      <section className="abx-ai-strip">
        <div className="abx-ai-strip-top">
          <img src={ikameMascot} alt="" style={{ width: 34, height: 34, objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div className="abx-ai-strip-title">Bạn đang tìm tài liệu hay quy trình cụ thể nào trên iWiki?</div>
            <div className="abx-ai-strip-sub">Chọn nhanh một câu hỏi để Trợ lý AI tra cứu kèm đường dẫn bài gốc.</div>
          </div>
        </div>

        <div className="abx-closing-chips">
          {WIKI_AI_PROMPTS.map((item) => (
            <button
              key={item.label}
              type="button"
              className="abx-ai-chip"
              onClick={() => navigate(`/assistant?prompt=${encodeURIComponent(item.prompt)}`)}
            >
              <Sparkles size={13} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
              <span>{item.label}</span>
            </button>
          ))}
        </div>
      </section>

      {zoomedShot && (
        <div
          className="abx-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedShot.caption}
          onClick={() => setZoomedShot(null)}
        >
          <div className="abx-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="abx-lightbox-bar">
              <span>{zoomedShot.caption}</span>
              <button type="button" className="abx-lightbox-close" aria-label="Đóng ảnh" onClick={() => setZoomedShot(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="abx-lightbox-stage">
              <img src={zoomedShot.src} alt={zoomedShot.caption} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
