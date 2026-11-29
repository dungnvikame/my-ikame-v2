import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Maximize2,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { LensKey } from '../types';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { HOME_OVERVIEW_SHOT, PRODUCT_MEDIA } from '../lib/productScreenshots';
import { ProductBrandId } from '../lib/productCatalog';
import { CoreAppsDock } from '../components/CoreAppsDock';
import {
  AI_SHOWCASE_CARDS,
  AiShowcaseCard,
  SUPPORT_TOPICS_DATA,
} from '../data/supportTopicsData';

const OVERVIEW_ANCHORS = [
  { id: 'ov-day', label: 'Một ngày cùng My iKame' },
  { id: 'ov-ai', label: 'Trợ lý AI' },
  { id: 'ov-journey', label: 'Hành trình iKamer' },
  { id: 'ov-ecosystem', label: 'Hệ sinh thái' },
  { id: 'ov-faq', label: 'Câu hỏi thường gặp' },
];

const DAILY_MOMENTS = [
  {
    id: 'morning',
    time: '08:20 · Khởi đầu ngày mới',
    title: 'Mở một trang, nắm trọn việc hôm nay',
    desc: 'Chấm công 1 chạm iCheck ngay tại Home, đọc Bản tin sáng gộp việc ưu tiên, tin bắt buộc xác nhận và lịch họp trong ngày.',
    image: HOME_OVERVIEW_SHOT,
    caption: 'Trang chủ My iKame · Điểm bắt đầu ngày làm việc',
    to: '/home',
    cta: 'Mở Trang chủ ngay',
    tint: 'tint-blue',
  },
  {
    id: 'knowledge',
    time: '10:00 · Tra cứu tri thức tức thì',
    title: 'Hỏi iWiki AI, có câu trả lời kèm nguồn chuẩn',
    desc: 'Tra cứu chính sách P&OD hay tài liệu kỹ thuật với 3 chế độ Nhanh · Tư duy · Pro — luôn trích nguồn chuẩn theo quyền đọc.',
    image: PRODUCT_MEDIA.iwiki.bentoImages[0],
    caption: 'iWiki AI · Trích nguồn minh bạch theo Space đơn vị',
    to: '/iwiki/ai',
    cta: 'Thử iWiki AI',
    tint: 'tint-warm',
  },
  {
    id: 'goals',
    time: '14:00 · Đồng bộ mục tiêu & nhịp team',
    title: 'Bám sát My EKS, báo cáo gọn và rõ căn cứ',
    desc: 'Cập nhật tiến độ mục tiêu 3 hướng trên iGoal, lưu nhật ký đóng góp xuyên suốt kỳ và theo dõi lịch làm việc đồng bộ.',
    image: PRODUCT_MEDIA.igoal.heroImage,
    caption: 'iGoal · My EKS & tiến trình Checkpoint minh bạch',
    to: '/igoal/my-eks',
    cta: 'Xem My EKS',
    tint: 'tint-green',
  },
  {
    id: 'culture',
    time: '16:30 · Kết nối văn hoá & ghi nhận',
    title: 'Không trôi tin chính thống, lan toả Kudos mỗi ngày',
    desc: 'Đọc thông báo chính thức từ COM đúng đối tượng, gửi Kudos cho đồng đội, đăng ký sự kiện và sinh hoạt CLB trên iCom.',
    image: PRODUCT_MEDIA.icom.heroImage,
    caption: 'iCom · Bản tin chính thống, Kudos & Cộng đồng iKamers',
    to: '/icom/feed',
    cta: 'Khám phá iCom',
    tint: 'tint-neutral',
  },
];

const JOURNEY_STAGES: {
  id: string;
  num: string;
  shortLabel: string;
  title: string;
  desc: string;
  stat: string;
  bullets: string[];
  image: string;
  caption: string;
  cta: string;
  to: string;
  lensTarget?: LensKey;
}[] = [
  {
    id: 'onboarding',
    num: '01',
    shortLabel: 'Hội nhập 60 ngày',
    title: 'Từ Ngày 0 đến Ngày 60 rõ ràng, ấm áp và không bỡ ngỡ',
    desc: 'New iKamer có một Hành trình 60 ngày trực quan: Welcome Pack, Buddy đồng hành, nhiệm vụ theo mốc và kỳ EKS Onboarding riêng.',
    stat: '80% quyết định gắn bó diễn ra trong 90 ngày đầu · Quản lý đồng hành tăng 3,4× hiệu quả',
    bullets: [
      'Cấp thiết bị & tài khoản qua ITPlatform sẵn sàng từ Ngày 1',
      'Checklist 4 mốc gắn đúng tài liệu hội nhập từ iWiki',
      'Huy hiệu cột mốc 30/60 ngày & lời chào tự động trên iCom',
    ],
    image: HOME_OVERVIEW_SHOT,
    caption: 'Lớp phủ Hành trình 60 ngày cho New iKamer ngay trên My iKame',
    cta: 'Trải nghiệm Hành trình 60 ngày',
    to: '/onboarding',
    lensTarget: 'ikamer_new',
  },
  {
    id: 'daily',
    num: '02',
    shortLabel: 'Nhịp làm việc hằng ngày',
    title: 'Mọi tác vụ lặp lại gói gọn trong vài giây',
    desc: 'Chấm công iCheck, tạo đơn WFH/nghỉ phép, xem đồng đội ở văn phòng hay online và quản lý lịch họp tại một cửa vào.',
    stat: '1 cửa vào duy nhất thay thế 4+ kênh rời rạc mỗi sáng',
    bullets: [
      'Chấm công 1 chạm & theo dõi chuỗi đúng giờ ngay trên Home',
      'Bản tin sáng nhắc việc ưu tiên, không gây nhiễu',
      'Tự ghim công cụ hay dùng lên thanh Topbar cá nhân hoá',
    ],
    image: PRODUCT_MEDIA.icheck.heroImage,
    caption: 'iCheck · Chấm công, quỹ phép và trạng thái làm việc đội ngũ',
    cta: 'Mở iCheck & Đề xuất',
    to: '/icheck',
    lensTarget: 'ikamer',
  },
  {
    id: 'growth',
    num: '03',
    shortLabel: 'Mục tiêu & Phát triển',
    title: 'Minh bạch kỳ vọng, rõ ràng lộ trình trưởng thành',
    desc: 'Đặt My EKS 3 hướng trên iGoal, tích luỹ căn cứ qua từng tuần, nhận Feedback 360 ẩn danh và bước vào Checkpoint công bằng.',
    stat: 'Liên kết mục tiêu 3 tầng: Công ty · Team · Bản thân',
    bullets: [
      'Báo cáo 4 hạng mục tự động gom thành căn cứ Checkpoint',
      'Feedback 360 ẩn danh khuyến khích góp ý xây dựng',
      'iWiki + iWiki AI giúp học nhanh từ tri thức toàn công ty',
    ],
    image: PRODUCT_MEDIA.igoal.bentoImages[1],
    caption: 'iGoal · Tiến trình Checkpoint minh bạch & Feedback 360',
    cta: 'Khám phá iGoal',
    to: '/igoal/my-eks',
    lensTarget: 'ikamer',
  },
  {
    id: 'culture',
    num: '04',
    shortLabel: 'Văn hoá & Ghi nhận',
    title: 'Giữ trọn nhịp đập cộng đồng, không bỏ lỡ điều ý nghĩa',
    desc: 'iCom mang lại kênh truyền thông chính thống sạch sẽ: bản tin có xác nhận đọc, Kudos đồng đội, Hub Sự kiện và Câu lạc bộ.',
    stat: 'Xác nhận đọc bắt buộc cho tin chính sách · Kudos gắn Hồ sơ 360°',
    bullets: [
      'Tin chính thống COM nổi bật, không trôi giữa dòng chat',
      'Đăng ký sự kiện 1 chạm, tự thêm Lịch & lưu album kỷ niệm',
      'Kết nối đam mê cùng các CLB Runners, AI Guild, Cầu lông…',
    ],
    image: PRODUCT_MEDIA.icom.bentoImages[1],
    caption: 'iCom · Không gian Sự kiện & Câu lạc bộ iKamers',
    cta: 'Vào không gian iCom',
    to: '/icom/clubs',
    lensTarget: 'ikamer',
  },
  {
    id: 'leadership',
    num: '05',
    shortLabel: 'Lãnh đạo & Dẫn dắt',
    title: 'Nhìn sớm tín hiệu đội ngũ, hỗ trợ đúng lúc trong 2 phút',
    desc: 'Manager Workspace tổng hợp nhịp team theo thời gian thực: tiến độ EKS, đơn chờ duyệt và thành viên mới đang hội nhập.',
    stat: 'Một shell thống nhất — chuyển mượt sang lăng kính Quản lý',
    bullets: [
      'Duyệt đề xuất iCheck & theo dõi công việc nhóm tập trung',
      'Hồ sơ 360° giúp các buổi 1:1 sâu sắc và giàu ngữ cảnh',
      'Đo lường độ gắn kết thực chất (WAER) cùng COM & P&OD',
    ],
    image: PRODUCT_MEDIA.itplatform.heroImage,
    caption: 'Điều phối yêu cầu, tiến độ đội ngũ và phê duyệt tập trung',
    cta: 'Xem góc nhìn Quản lý',
    to: '/manager/overview',
    lensTarget: 'manager',
  },
];

// 4 Flagship Core Apps displayed in a large 2-up Retina showcase (~516px wide each)
const FLAGSHIP_ECOSYSTEM: {
  brandId: ProductBrandId;
  name: string;
  category: string;
  desc: string;
  shot: string;
}[] = [
  {
    brandId: 'icheck',
    name: 'iCheck',
    category: 'Nhân sự & Chấm công',
    desc: 'Chấm công thời gian thực 1 chạm, minh bạch quỹ phép năm và duyệt đơn siêu tốc qua Slack.',
    shot: PRODUCT_MEDIA.icheck.heroImage,
  },
  {
    brandId: 'igoal',
    name: 'iGoal',
    category: 'Mục tiêu & Hiệu suất',
    desc: 'Quản trị My EKS 3 hướng, báo cáo 4 hạng mục, Feedback 360 ẩn danh và quy trình Checkpoint rõ ràng.',
    shot: PRODUCT_MEDIA.igoal.heroImage,
  },
  {
    brandId: 'iwiki',
    name: 'iWiki',
    category: 'Tri thức & AI',
    desc: 'Kho tri thức tổ chức phong cách editorial kết hợp iWiki AI 3 chế độ trả lời có trích nguồn chuẩn.',
    shot: PRODUCT_MEDIA.iwiki.heroImage,
  },
  {
    brandId: 'icom',
    name: 'iCom',
    category: 'Truyền thông & Văn hoá',
    desc: 'Bản tin chính thống có xác nhận đọc, Kudos ghi nhận đồng đội, Hub Sự kiện và Câu lạc bộ.',
    shot: PRODUCT_MEDIA.icom.heroImage,
  },
];

const MORE_ECOSYSTEM_APPS: {
  brandId: ProductBrandId;
  name: string;
  category: string;
  desc: string;
}[] = [
  {
    brandId: 'itplatform',
    name: 'ITPlatform',
    category: 'Vận hành & Thiết bị',
    desc: 'Cổng gửi & theo dõi mọi yêu cầu IT, cấp máy và phân quyền tập trung.',
  },
  {
    brandId: 'irefer',
    name: 'iRefer',
    category: 'Đại sứ góp lửa',
    desc: 'Giới thiệu ứng viên tài năng, theo dõi CV minh bạch và tích điểm thưởng.',
  },
  {
    brandId: 'ifinance',
    name: 'iFinance',
    category: 'Dự toán & Thanh toán',
    desc: 'Vận hành trọn luồng dự toán sự kiện, kiểm tra hạn mức và duyệt chi.',
  },
  {
    brandId: 'ihiring',
    name: 'iHiring',
    category: 'Tuyển dụng TA',
    desc: 'Quản lý phễu ứng viên, lịch phỏng vấn và đánh giá cùng đội ngũ TA.',
  },
];

const WORKSPACE_FAQS = [
  {
    q: 'My iKame dùng để làm gì? Có thay thế iCheck, iGoal hay iWiki không?',
    a: 'My iKame là điểm bắt đầu ngày làm việc (trên cả Web & Mobile App), giúp bạn nắm trọn việc ưu tiên, tin chính thống và xử lý nhanh các tác vụ hằng ngày như chấm công, tạo đơn hay tra cứu tài liệu. Các ứng dụng chuyên sâu như iCheck, iGoal, iWiki, ITPlatform hay HRIS vẫn hoạt động song song với đầy đủ nghiệp vụ và kết nối liền mạch từ một lần đăng nhập (SSO).',
  },
  {
    q: 'Nhân sự mới gia nhập iKame nên bắt đầu từ đâu trên My iKame?',
    a: 'Trong 60 ngày đầu, My iKame tự động bật Hành trình Hội nhập ngay trên Trang chủ với 4 cột mốc rõ ràng: làm quen công cụ & Buddy, đọc sổ tay văn hoá trên iWiki, thiết lập kỳ mục tiêu thử việc (EKS Onboarding) trên iGoal và đánh giá mốc 30 – 60 ngày.',
  },
  {
    q: 'Làm thế nào để chấm công, xin nghỉ phép, WFH hay đặt phòng họp nhanh nhất?',
    a: 'Bạn có thể chấm công 1 chạm ngay trên Trang chủ, hoặc vào mục "Đề xuất của tôi" để tạo mọi loại đơn từ (nghỉ phép, WFH, đi muộn/về sớm, ticket IT, thanh toán) và tìm phòng họp trống tương tự Google Calendar. Quản lý nhận thông báo duyệt tức thì ngay trên My iKame hoặc Slack.',
  },
  {
    q: 'Trợ lý AI trên My iKame hỗ trợ được gì và có tự ý gửi đơn hay lộ dữ liệu không?',
    a: 'Trợ lý AI giúp tổng hợp việc cần làm trong ngày, tra cứu chính sách nội bộ trên iWiki (luôn kèm trích dẫn nguồn) và soạn sẵn nháp đơn từ hoặc báo cáo check-in. AI chỉ đọc đúng dữ liệu thuộc quyền của bạn và luôn hiển thị bản xem trước để bạn tự xác nhận trước khi gửi đi.',
  },
  {
    q: 'Tôi có thể tuỳ chỉnh thanh ứng dụng và các thao tác nhanh theo thói quen cá nhân không?',
    a: 'Có. Bạn có thể ghim tối đa 4 ứng dụng hay dùng lên thanh Topbar, tuỳ chọn bộ nút Thao tác nhanh trên Trang chủ và Trang Đề xuất, hoặc khám phá & thêm các công cụ nội bộ do đồng nghiệp phát triển trong App Hub.',
  },
  {
    q: 'Thông báo chính thức của công ty, sự kiện và CLB nằm ở đâu để không bị trôi?',
    a: 'Toàn bộ thông báo chính thống từ COM, tin bắt buộc xác nhận đọc, lời khen Kudos, lịch Sự kiện (đăng ký 1 chạm + album ảnh) và không gian riêng của các Câu lạc bộ đều tập trung gọn gàng trong iCom.',
  },
];

/** Isolated memoized scroll-spy pill bar — prevents full-page React re-renders while scrolling */
const OverviewAnchorBar: React.FC = React.memo(() => {
  const [activeAnchor, setActiveAnchor] = useState<string>(OVERVIEW_ANCHORS[0].id);

  useEffect(() => {
    const els = OVERVIEW_ANCHORS.map((a) => document.getElementById(a.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        const nextId = visible[0]?.target.id;
        if (nextId) {
          setActiveAnchor((prev) => (prev === nextId ? prev : nextId));
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: 0.01 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id: string) => {
    setActiveAnchor(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="gp-anchor-sticky-wrap">
      <nav className="gp-anchor-pill" aria-label="Điều hướng các phần giới thiệu My iKame">
        {OVERVIEW_ANCHORS.map((a) => (
          <button
            key={a.id}
            type="button"
            className={`gp-anchor-link ${activeAnchor === a.id ? 'active' : ''}`}
            onClick={() => scrollToSection(a.id)}
          >
            {a.label}
          </button>
        ))}
      </nav>
    </div>
  );
});

export const SupportCenterPage: React.FC = () => {
  const { topic } = useParams();
  const { openAiWithPrompt, switchLens, noelMode } = useApp();
  const navigate = useNavigate();

  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
  const [showAllAiCards, setShowAllAiCards] = useState<boolean>(false);
  const [activeAiPreview, setActiveAiPreview] = useState<AiShowcaseCard | null>(null);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);
  const [expandedFaqs, setExpandedFaqs] = useState<number[]>([0]);
  const [zoomedShot, setZoomedShot] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!zoomedShot && !activeAiPreview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedShot(null);
        setActiveAiPreview(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedShot, activeAiPreview]);

  const currentTopic = topic ? SUPPORT_TOPICS_DATA.find((t) => t.slug === topic) : null;

  const allFaqsExpanded = expandedFaqs.length === WORKSPACE_FAQS.length;
  const toggleFaq = (idx: number) => {
    setExpandedFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };
  const toggleAllFaqs = () => {
    setExpandedFaqs(allFaqsExpanded ? [] : WORKSPACE_FAQS.map((_, i) => i));
  };

  // =========================================================================
  // UPGRADED EDITORIAL SUB-PAGES (/support/about, goals, knowledge, learning, policies)
  // =========================================================================
  if (currentTopic) {
    const Icon = currentTopic.icon;
    return (
      <div className="sup-page">
        {/* Top Breadcrumb + Instant 5-Topic Switcher */}
        <div className="sup-top-bar">
          <nav className="sup-breadcrumb" aria-label="Đường dẫn">
            <Link to="/support">Tổng quan My iKame</Link>
            <span>/</span>
            <strong>{currentTopic.navLabel}</strong>
          </nav>

          <div className="sup-topic-pills" role="navigation" aria-label="Chuyển nhanh chủ đề hỗ trợ">
            {SUPPORT_TOPICS_DATA.map((item) => (
              <Link
                key={item.slug}
                to={`/support/${item.slug}`}
                className={`sup-topic-pill ${item.slug === currentTopic.slug ? 'active' : ''}`}
              >
                {item.navLabel}
              </Link>
            ))}
          </div>
        </div>

        {/* 1. Editorial Split Hero */}
        <section className="sup-hero">
          <div className="sup-hero-copy">
            <span className="sup-eyebrow" style={{ background: currentTopic.toneBg, color: currentTopic.toneFg }}>
              <Icon size={14} />
              <span>{currentTopic.eyebrow}</span>
            </span>
            <h1 className="sup-hero-title">{currentTopic.title}</h1>
            <p className="sup-hero-desc">{currentTopic.tagline}</p>

            <div className="sup-hero-actions">
              <Link to={currentTopic.primaryAction.to} className="gp-btn-primary">
                {currentTopic.primaryAction.label} <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="gp-btn-outline"
                onClick={() => {
                  if (currentTopic.secondaryAction.to) {
                    navigate(currentTopic.secondaryAction.to);
                  } else if (currentTopic.secondaryAction.aiPrompt) {
                    navigate(`/assistant?prompt=${encodeURIComponent(currentTopic.secondaryAction.aiPrompt)}`);
                  }
                }}
              >
                {currentTopic.secondaryAction.aiPrompt && (
                  <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} />
                )}
                <span>{currentTopic.secondaryAction.label}</span>
              </button>
            </div>
          </div>

          <div className="sup-hero-media">
            <div className="ov-browser-frame compact">
              <div className="gp-browser-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <div className="gp-browser-url">{currentTopic.heroCaption}</div>
              </div>
              <button
                type="button"
                className="ov-shot-trigger"
                aria-label={`Phóng to ảnh ${currentTopic.heroCaption}`}
                onClick={() => setZoomedShot({ src: currentTopic.heroImage, title: currentTopic.heroCaption })}
              >
                <img
                  src={currentTopic.heroImage}
                  alt={currentTopic.heroCaption}
                  className="ov-shot-img"
                />
                <span className="ov-zoom-pill">
                  <Maximize2 size={12} /> Phóng to
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. 3 Clean Core Pillars */}
        <section className="sup-section">
          <div className="sup-section-head">
            <h2 className="sup-section-title">{currentTopic.pillarsTitle}</h2>
          </div>
          <div className="sup-pillars-grid">
            {currentTopic.pillars.map((pillar) => {
              const PIcon = pillar.icon;
              return (
                <article key={pillar.title} className="sup-pillar-card">
                  <span className="sup-pillar-icon" style={{ background: currentTopic.toneBg, color: currentTopic.toneFg }}>
                    <PIcon size={19} />
                  </span>
                  <h3 className="sup-pillar-title">{pillar.title}</h3>
                  <p className="sup-pillar-desc">{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Structured Quick-Reference Map / Table */}
        <section className="sup-section">
          <div className="sup-section-head">
            <h2 className="sup-section-title">{currentTopic.referenceTitle}</h2>
            <p className="sup-section-sub">{currentTopic.referenceSub}</p>
          </div>
          <div className="sup-ref-card">
            {currentTopic.referenceRows.map((row) => {
              const content = (
                <>
                  <div className="sup-ref-label">{row.label}</div>
                  <div className="sup-ref-main">
                    <div className="sup-ref-value">{row.value}</div>
                    <div className="sup-ref-note">{row.note}</div>
                  </div>
                  {row.to && <ArrowRight size={15} className="sup-ref-arrow" />}
                </>
              );
              return row.to ? (
                <Link key={row.label} to={row.to} className="sup-ref-row clickable">
                  {content}
                </Link>
              ) : (
                <div key={row.label} className="sup-ref-row">
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Curated Deep-Links to iWiki Articles & Operational Guidelines */}
        <section className="sup-section">
          <div className="sup-section-head" style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 className="sup-section-title">{currentTopic.guidesTitle}</h2>
              <p className="sup-section-sub">{currentTopic.guidesSub}</p>
            </div>
            <Link to="/iwiki" className="gprod-link-open" style={{ fontSize: 13.5 }}>
              Xem toàn bộ kho iWiki <ArrowRight size={14} />
            </Link>
          </div>

          <div className="sup-guides-grid">
            {currentTopic.guides.map((guide) => (
              <Link key={guide.title} to={guide.to} className="sup-guide-card">
                <div className="sup-guide-meta">
                  <span className="sup-guide-source">
                    <BookOpen size={12} /> {guide.source}
                  </span>
                  {guide.tag && <span className="sup-guide-tag">{guide.tag}</span>}
                </div>
                <h3 className="sup-guide-title">{guide.title}</h3>
                <p className="sup-guide-desc">{guide.desc}</p>
                <div className="sup-guide-foot">
                  <span>{guide.readTime}</span>
                  <span className="gprod-link-open" style={{ fontSize: 12.5 }}>
                    Mở hướng dẫn <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Clean Topic-Specific AI Assistant Banner */}
        <section className="sup-ai-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={ikameMascot} alt="" style={{ width: 36, height: 36, objectFit: 'contain', flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>
                Cần hỏi chi tiết hơn về {currentTopic.navLabel.toLowerCase()}?
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                Chọn nhanh một câu hỏi bên dưới để mở thẳng Trợ lý AI iKame kèm trích dẫn chuẩn từ iWiki.
              </div>
            </div>
          </div>

          <div className="sup-ai-chips">
            {currentTopic.aiPrompts.map((p) => (
              <button
                key={p}
                type="button"
                className="sup-ai-chip"
                onClick={() => navigate(`/assistant?prompt=${encodeURIComponent(p)}`)}
              >
                <Sparkles size={13} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                <span>{p}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Full-Resolution Lightbox for Sub-Page Hero Shot */}
        {zoomedShot && (
          <div
            className="ov-lightbox-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={zoomedShot.title}
            onClick={() => setZoomedShot(null)}
          >
            <div className="ov-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
              <div className="ov-lightbox-bar">
                <span>{zoomedShot.title}</span>
                <button
                  type="button"
                  className="btn-icon"
                  aria-label="Đóng ảnh phóng to"
                  onClick={() => setZoomedShot(null)}
                >
                  <X size={16} />
                </button>
              </div>
              <div className="ov-lightbox-body">
                <img src={zoomedShot.src} alt={zoomedShot.title} className="ov-lightbox-img" />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  const activeDay = DAILY_MOMENTS[activeDayIdx] || DAILY_MOMENTS[0];
  const visibleAiCards = showAllAiCards ? AI_SHOWCASE_CARDS : AI_SHOWCASE_CARDS.slice(0, 6);
  const activeJourney = JOURNEY_STAGES[activeJourneyIdx] || JOURNEY_STAGES[0];

  return (
    <div className="ov-page">
      {/* 1. Centered Editorial Mission Hero + Full-Width Retina Showcase */}
      <header className="ov-hero">
        <span className="ov-hero-eyebrow">
          <img src={ikameMascot} alt="" style={{ width: 20, height: 20, objectFit: 'contain' }} />
          <span>My iKame Workspace · Trải nghiệm nhân sự AI-Native</span>
        </span>

        <h1 className="ov-hero-title">
          Một không gian duy nhất cho mọi hành trình tại iKame.
        </h1>

        <p className="ov-hero-sub">
          Nền tảng trải nghiệm nhân sự toàn diện, xuyên suốt và thông minh — hội tụ công việc hằng ngày, mục tiêu, tri thức, văn hoá và sức mạnh AI.
        </p>

        <div className="ov-hero-actions">
          <Link to="/home" className="gp-btn-primary">
            Vào Trang chủ ngay <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            className="gp-btn-outline"
            onClick={() => openAiWithPrompt('Hôm nay tôi cần ưu tiên những việc gì?')}
          >
            <Sparkles size={15} style={{ color: 'var(--ikame-orange)' }} />
            <span>Trải nghiệm Trợ lý AI</span>
          </button>
        </div>

        {/* Full-Width Retina Product Stage */}
        <div className="ov-hero-stage tint-blue">
          <div className="ov-browser-frame">
            <div className="gp-browser-chrome" aria-hidden="true">
              <span />
              <span />
              <span />
              <div className="gp-browser-url">my.ikame.vn · Đồng bộ Web &amp; Mobile App · HRIS SSO</div>
            </div>
            <button
              type="button"
              className="ov-shot-trigger"
              aria-label="Phóng to ảnh giao diện Trang chủ My iKame"
              onClick={() => setZoomedShot({ src: HOME_OVERVIEW_SHOT, title: 'Trang chủ My iKame Workspace' })}
            >
              <img
                src={HOME_OVERVIEW_SHOT}
                alt="Giao diện Trang chủ My iKame Workspace"
                width={2320}
                height={1480}
                decoding="async"
                className="ov-shot-img"
              />
              <span className="ov-zoom-pill">
                <Maximize2 size={12} /> Phóng to
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Isolated Floating Sticky Pill Section Anchor Bar */}
      <OverviewAnchorBar />

      {/* 2. Interactive Vertical Accordion + Large Crisp Switching Screenshots */}
      <section id="ov-day" className="ov-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">Nhịp sống &amp; làm việc hằng ngày</span>
          <h2 className="ov-heading">Một ngày trôi chảy hơn cùng My iKame</h2>
          <p className="ov-sub">
            Mọi thông tin quan trọng tự tìm đến đúng lúc — giảm chuyển tab, tăng thời gian cho việc tạo giá trị.
          </p>
        </div>

        <div className="ov-day-grid">
          <div className="gp-tab-rail" role="tablist" aria-label="Các khoảnh khắc trong ngày cùng My iKame">
            {DAILY_MOMENTS.map((item, idx) => {
              const active = idx === activeDayIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`gp-tab-btn ${active ? 'active' : ''}`}
                  onClick={() => setActiveDayIdx(idx)}
                >
                  <div style={{ fontSize: 11.5, fontWeight: 700, color: active ? 'var(--brand-primary-fg)' : 'var(--text-tertiary)', marginBottom: 4 }}>
                    {item.time}
                  </div>
                  <div className="gp-tab-label">{item.title}</div>
                  {active && (
                    <>
                      <p className="gp-tab-copy">{item.desc}</p>
                      <span
                        role="link"
                        tabIndex={0}
                        className="gprod-link-open"
                        style={{ marginTop: 12 }}
                        onClick={(e) => {
                          e.stopPropagation();
                          navigate(item.to);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            e.stopPropagation();
                            navigate(item.to);
                          }
                        }}
                      >
                        {item.cta} <ArrowRight size={13.5} />
                      </span>
                    </>
                  )}
                </button>
              );
            })}
          </div>

          <div className={`ov-shot-pad ${activeDay.tint}`} key={activeDay.id}>
            <div className="ov-browser-frame compact">
              <div className="gp-browser-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <div className="gp-browser-url">{activeDay.caption}</div>
              </div>
              <button
                type="button"
                className="ov-shot-trigger"
                aria-label={`Phóng to ảnh ${activeDay.caption}`}
                onClick={() => setZoomedShot({ src: activeDay.image, title: activeDay.caption })}
              >
                <img
                  src={activeDay.image}
                  alt={activeDay.caption}
                  width={2320}
                  height={1480}
                  loading="lazy"
                  decoding="async"
                  className="ov-shot-img"
                />
                <span className="ov-zoom-pill">
                  <Maximize2 size={12} /> Phóng to
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Google Workspace AI Solutions Showcase (3×2 Royal Cobalt Cards + Expandable + Interactive Live Demo) */}
      <section id="ov-ai" className="ov-section gp-anchor-target">
        <div className="ov-gai-head">
          <svg className="ov-gai-sparkle" viewBox="0 0 28 28" aria-hidden="true">
            <defs>
              <linearGradient id="ovGaiSparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#1a73e8" />
                <stop offset="55%" stopColor="#4285f4" />
                <stop offset="100%" stopColor="#34a853" />
              </linearGradient>
            </defs>
            <path
              d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"
              fill="url(#ovGaiSparkGrad)"
            />
          </svg>
          <h2 className="ov-gai-title">AI được thiết kế để phù hợp với cách bạn làm việc</h2>
        </div>

        <div className="ov-gai-grid">
          {visibleAiCards.map((card) => (
            <button
              key={card.id}
              type="button"
              className="ov-gai-card"
              onClick={() => setActiveAiPreview(card)}
            >
              <div className="ov-gai-frame">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="ov-gai-img"
                />
                <span className="ov-gai-play" aria-hidden="true">
                  <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                </span>
                <span className="ov-gai-prompt-pill" aria-hidden="true">
                  “{card.prompt}”
                </span>
              </div>

              <div className="ov-gai-body">
                <h3 className="ov-gai-card-title">{card.title}</h3>
                <span className="ov-gai-app-pill">
                  {card.brandId === 'assistant' ? (
                    <img src={ikameMascot} alt="" style={{ width: 16, height: 16, objectFit: 'contain' }} />
                  ) : card.brandId === 'calendar' ? (
                    <Calendar size={14} style={{ color: '#1a73e8' }} />
                  ) : (
                    <OfficialAppGlyph brandId={card.brandId} size={15} />
                  )}
                  <span>{card.appLabel}</span>
                </span>
              </div>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button
            type="button"
            className="ov-gai-more-btn"
            onClick={() => setShowAllAiCards((v) => !v)}
          >
            <span>{showAllAiCards ? 'Thu gọn' : 'Hiện thêm'}</span>
            {showAllAiCards ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
        </div>
      </section>

      {/* 4. Employee Lifecycle Moments That Matter (5 Interactive Stages) */}
      <section id="ov-journey" className="ov-section ov-lazy-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">Hành trình toàn diện &amp; xuyên suốt</span>
          <h2 className="ov-heading">Đồng hành cùng mỗi iKamer qua mọi cột mốc</h2>
          <p className="ov-sub">
            Từ ngày đầu gia nhập, nhịp việc hằng ngày đến mục tiêu trưởng thành — mọi trải nghiệm đều nối liền trên một nền tảng.
          </p>
        </div>

        <div className="ov-journey-tabs" role="tablist" aria-label="5 chặng hành trình iKamer">
          {JOURNEY_STAGES.map((st, idx) => {
            const active = idx === activeJourneyIdx;
            return (
              <button
                key={st.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`ov-journey-tab ${active ? 'active' : ''}`}
                onClick={() => setActiveJourneyIdx(idx)}
              >
                <span className="tabular" style={{ opacity: active ? 0.85 : 0.6 }}>{st.num}</span>
                <span>{st.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <div className="ov-journey-panel" key={activeJourney.id}>
          <div className="ov-journey-copy">
            <span className="ov-kicker">
              Chặng {activeJourney.num} · {activeJourney.shortLabel}
            </span>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 'clamp(22px, 2.3vw, 27px)', fontWeight: 700, letterSpacing: '-0.025em', lineHeight: 1.24, color: 'var(--text-strong)' }}>
              {activeJourney.title}
            </h3>
            <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.65, color: 'var(--text-secondary)' }}>
              {activeJourney.desc}
            </p>

            <div className="ov-journey-stat">
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
              <span>{activeJourney.stat}</span>
            </div>

            <ul className="ov-journey-list">
              {activeJourney.bullets.map((b) => (
                <li key={b}>
                  <Check size={15} style={{ color: 'var(--success-fg)', flexShrink: 0, marginTop: 3 }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <button
              type="button"
              className="gp-btn-primary"
              style={{ marginTop: 6 }}
              onClick={() => {
                if (activeJourney.lensTarget) switchLens(activeJourney.lensTarget);
                navigate(activeJourney.to);
              }}
            >
              {activeJourney.cta} <ArrowRight size={15} />
            </button>
          </div>

          <div className="ov-browser-frame compact">
            <div className="gp-browser-chrome" aria-hidden="true">
              <span />
              <span />
              <span />
              <div className="gp-browser-url">{activeJourney.caption}</div>
            </div>
            <button
              type="button"
              className="ov-shot-trigger"
              aria-label={`Phóng to ảnh ${activeJourney.caption}`}
              onClick={() => setZoomedShot({ src: activeJourney.image, title: activeJourney.caption })}
            >
              <img
                src={activeJourney.image}
                alt={activeJourney.caption}
                width={2320}
                height={1480}
                loading="lazy"
                decoding="async"
                className="ov-shot-img"
              />
              <span className="ov-zoom-pill">
                <Maximize2 size={12} /> Phóng to
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Ecosystem Showcase: CoreAppsDock + Large Crisp 2-Up Flagship Cards + Clean 4-App Strip */}
      <section id="ov-ecosystem" className="ov-section ov-lazy-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">Hệ sinh thái sản phẩm nội bộ</span>
          <h2 className="ov-heading">Mọi ứng dụng mạnh đúng vai, kết nối làm một</h2>
          <p className="ov-sub">
            Di chuột qua từng biểu tượng hoặc bấm vào sản phẩm để khám phá chi tiết.
          </p>
        </div>

        <div className="gw-dock-wrap" aria-label="Các sản phẩm lõi trong My iKame Workspace">
          <CoreAppsDock />
        </div>

        {/* 2-Up Large Retina Showcase */}
        <div className="ov-eco-grid-2">
          {FLAGSHIP_ECOSYSTEM.map((item) => (
            <article
              key={item.brandId}
              className="ov-eco-card"
              onClick={() => navigate(`/product/${item.brandId}`)}
            >
              <div className="ov-eco-thumb">
                <img
                  src={item.shot}
                  alt={item.name}
                  width={2320}
                  height={1480}
                  loading="lazy"
                  decoding="async"
                  className="ov-shot-img"
                />
              </div>
              <div className="gprod-visual-body">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                    <span className="m3-logo-tile" style={{ width: 38, height: 38, borderRadius: 11 }}>
                      <OfficialAppGlyph brandId={item.brandId} size={24} />
                    </span>
                    <div>
                      <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
                        {item.name}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{item.category}</div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-icon"
                    style={{ width: 32, height: 32 }}
                    title={`Phóng to ảnh ${item.name}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setZoomedShot({ src: item.shot, title: `${item.name} — ${item.category}` });
                    }}
                  >
                    <Maximize2 size={14} />
                  </button>
                </div>
                <p className="gprod-visual-desc">{item.desc}</p>
                <span className="gprod-link-open" style={{ marginTop: 2 }}>
                  Tìm hiểu thêm <ArrowRight size={13.5} />
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Clean 4-Column Secondary Core Apps Strip */}
        <div className="ov-eco-more-grid">
          {MORE_ECOSYSTEM_APPS.map((item) => (
            <article
              key={item.brandId}
              className="ov-eco-more-card"
              onClick={() => navigate(`/product/${item.brandId}`)}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <span className="m3-logo-tile" style={{ width: 38, height: 38, borderRadius: 11 }}>
                  <OfficialAppGlyph brandId={item.brandId} size={24} />
                </span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 15.5, fontWeight: 700, color: 'var(--text-strong)' }}>
                    {item.name}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{item.category}</div>
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: 'var(--text-secondary)', flex: 1 }}>
                {item.desc}
              </p>
              <span className="gprod-link-open" style={{ fontSize: 13 }}>
                Chi tiết <ArrowRight size={13} />
              </span>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <Link to="/apps" className="gp-btn-outline">
            Khám phá toàn bộ Ứng dụng &amp; App Hub <ArrowRight size={15} />
          </Link>
        </div>
      </section>

      {/* 6. Guide Topics + 2-Column Google FAQ & Support Rail */}
      <section id="ov-faq" className="ov-section ov-lazy-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">Trung tâm hướng dẫn &amp; Hỗ trợ</span>
          <h2 className="ov-heading">Tìm câu trả lời bạn cần trong vài giây</h2>
        </div>

        <div className="gprod-directory-rows">
          {SUPPORT_TOPICS_DATA.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.slug} to={`/support/${item.slug}`} className="gprod-dir-item">
                <span
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: 12,
                    background: item.toneBg,
                    color: item.toneFg,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={20} />
                </span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <h3 className="gprod-dir-name">{item.navLabel}</h3>
                  <p className="gprod-dir-desc">{item.tagline}</p>
                  <span className="gprod-link-open" style={{ fontSize: 12.5 }}>
                    Xem hướng dẫn <ArrowRight size={12.5} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="gp-faq-col" style={{ maxWidth: 820, width: '100%', margin: '12px auto 0' }}>
          <div className="gp-faq-toolbar">
            <button
              type="button"
              className="gp-faq-expand-all"
              onClick={toggleAllFaqs}
            >
              <span>{allFaqsExpanded ? 'Thu gọn tất cả' : 'Mở rộng tất cả'}</span>
              <ChevronsUpDown size={14} />
            </button>
          </div>

          <div className="gp-faq-clean">
            {WORKSPACE_FAQS.map((faq, idx) => {
              const open = expandedFaqs.includes(idx);
              return (
                <div key={faq.q} className="gp-faq-item">
                  <button
                    type="button"
                    className="gp-faq-trigger"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={open}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown size={18} className={`gp-faq-chevron ${open ? 'open' : ''}`} />
                  </button>
                  {open && <div className="gp-faq-answer">{faq.a}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 7. Serene Closing Inspiration Banner */}
      <section className="gp-closing-clean">
        <div className="mascot-bob" style={{ width: 56, height: 56 }}>
          <img src={ikameMascot} alt="" className="mascot-img" style={{ width: 56, height: 56 }} />
          {noelMode && (
            <svg className="mascot-santa-hat" viewBox="0 0 42 28" aria-hidden="true">
              <path d="M7 21 C10 7, 23 1, 35 11 C31 12, 29 16, 31 20 Z" fill="#C41E3A" />
              <path d="M4 21 Q18 16 33 21 Q34 25 31 26 Q18 22 6 26 Q3 25 4 21 Z" fill="#FFFFFF" />
              <circle cx="36.5" cy="12.5" r="3.8" fill="#FFFFFF" />
            </svg>
          )}
        </div>
        <h2 className="gp-heading-center" style={{ maxWidth: 580 }}>
          Bắt đầu một ngày làm việc thông minh và trọn vẹn hơn cùng My iKame.
        </h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
          <Link to="/home" className="gp-btn-primary">
            Mở Trang chủ <ArrowRight size={15} />
          </Link>
          <Link to="/apps" className="gp-btn-outline">
            Xem tất cả ứng dụng
          </Link>
          <button
            type="button"
            className="gp-btn-outline"
            onClick={() => openAiWithPrompt('Hôm nay tôi cần làm gì?')}
          >
            <Sparkles size={15} style={{ color: 'var(--ikame-orange)' }} /> Hỏi Trợ lý AI
          </button>
        </div>
      </section>

      {/* Interactive AI Scenario Demo Modal (Launch directly into Live AI Canvas!) */}
      {activeAiPreview && (
        <div
          className="ov-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeAiPreview.title}
          onClick={() => setActiveAiPreview(null)}
        >
          <div className="ov-gai-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ov-gai-modal-head">
              <span className="ov-gai-app-pill light-border">
                {activeAiPreview.brandId === 'assistant' ? (
                  <img src={ikameMascot} alt="" style={{ width: 16, height: 16, objectFit: 'contain' }} />
                ) : activeAiPreview.brandId === 'calendar' ? (
                  <Calendar size={14} style={{ color: '#1a73e8' }} />
                ) : (
                  <OfficialAppGlyph brandId={activeAiPreview.brandId} size={15} />
                )}
                <span>{activeAiPreview.appLabel}</span>
              </span>
              <button
                type="button"
                className="btn-icon"
                aria-label="Đóng xem trước"
                onClick={() => setActiveAiPreview(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="ov-gai-modal-body">
              <div className="ov-gai-modal-media">
                <img src={activeAiPreview.image} alt={activeAiPreview.title} className="ov-shot-img" />
              </div>

              <div className="ov-gai-modal-info">
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.25 }}>
                  {activeAiPreview.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {activeAiPreview.summary}
                </p>

                <div className="ov-gai-prompt-box">
                  <Sparkles size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  <span>Câu lệnh mẫu: <strong>“{activeAiPreview.prompt}”</strong></span>
                </div>

                <ul className="ov-journey-list" style={{ marginTop: 2 }}>
                  {activeAiPreview.steps.map((step) => (
                    <li key={step}>
                      <Check size={15} style={{ color: 'var(--success-fg)', flexShrink: 0, marginTop: 3 }} />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                  <button
                    type="button"
                    className="gp-btn-primary"
                    onClick={() => {
                      const prompt = activeAiPreview.prompt;
                      setActiveAiPreview(null);
                      navigate(`/assistant?prompt=${encodeURIComponent(prompt)}`);
                    }}
                  >
                    <Sparkles size={15} /> Trải nghiệm ngay trên AI Canvas <ArrowRight size={15} />
                  </button>
                  {activeAiPreview.wikiRoute && (
                    <button
                      type="button"
                      className="gp-btn-outline"
                      onClick={() => {
                        const route = activeAiPreview.wikiRoute!;
                        setActiveAiPreview(null);
                        navigate(route);
                      }}
                    >
                      <BookOpen size={14} /> Xem hướng dẫn chi tiết
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Crisp Full-Resolution Lightbox */}
      {zoomedShot && (
        <div
          className="ov-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedShot.title}
          onClick={() => setZoomedShot(null)}
        >
          <div className="ov-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="ov-lightbox-bar">
              <span>{zoomedShot.title}</span>
              <button
                type="button"
                className="btn-icon"
                aria-label="Đóng ảnh phóng to"
                onClick={() => setZoomedShot(null)}
              >
                <X size={16} />
              </button>
            </div>
            <div className="ov-lightbox-body">
              <img src={zoomedShot.src} alt={zoomedShot.title} className="ov-lightbox-img" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
