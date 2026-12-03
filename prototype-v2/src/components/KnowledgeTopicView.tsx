import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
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
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';
import { useApp } from '../context/AppContext';
import { SupportTopicShell, type TopicSectionDef } from './SupportTopicShell';

const WIKI_STATS = [
  { value: 'iWiki', label: 'Kho tri thức duy nhất', sub: 'iwiki.ikameglobal.com' },
  { value: '7 thư mục', label: 'Phân loại rõ theo khối', sub: 'Dễ tìm đúng bộ phận phụ trách' },
  { value: '100%', label: 'Bài viết có nguồn chuẩn', sub: 'Không sợ tin trôi như trong chat' },
  { value: '+Điểm', label: 'Ghi nhận đóng góp', sub: 'Tích điểm Learning Pioneer 2026' },
];

const CHANNEL_COMPARE = [
  {
    need: 'Cần đọc quy định, chính sách, quy trình chuẩn hoặc cẩm nang chuyên môn',
    where: 'Tra cứu trên iWiki',
    why: 'Tài liệu luôn có bản cập nhật mới nhất, phân theo 7 thư mục, không bị trôi như tin nhắn.',
    to: '/iwiki',
    cta: 'Mở iWiki',
  },
  {
    need: 'Cần thảo luận nhanh hằng ngày, đồng bộ công việc tức thời với team',
    where: 'Trao đổi trên Slack',
    why: 'Phù hợp cho hội thoại nhanh — nhưng khi chốt thành quy trình dùng lại, hãy đúc kết lại lên iWiki.',
    to: '/my-tasks',
    cta: 'Xem việc cần làm',
  },
  {
    need: 'Cần thao tác ngay: chấm công, gửi đơn, đặt phòng họp, Check-in EKS',
    where: 'Thao tác trên My iKame',
    why: 'My iKame kết nối trực tiếp các công cụ iCheck, iGoal, Lịch và Đề xuất để bạn xử lý trong 1 chạm.',
    to: '/',
    cta: 'Về Trang chủ',
  },
];

const AI_MODES = [
  {
    id: 'fast',
    label: 'Chế độ Nhanh',
    tag: 'Trả lời dưới 3 giây',
    title: 'Tra cứu ngay quy định, chính sách hoặc biểu mẫu cụ thể',
    desc: 'Dùng khi bạn cần câu trả lời tức thì cho câu hỏi hằng ngày như phép năm, bảo hiểm sức khỏe, nội quy văn phòng hay cách cài VPN.',
    example: '“Quy định bảo lưu phép năm & nghỉ việc riêng tại iKame là gì?”',
    bullets: [
      'Trả lời ngắn gọn kèm link bấm mở thẳng bài viết gốc trên iWiki',
      'Tự động lọc đúng các tài liệu thuộc quyền đọc theo tài khoản SSO của bạn',
    ],
  },
  {
    id: 'think',
    label: 'Chế độ Tư duy',
    tag: 'Tổng hợp nhiều tài liệu',
    title: 'Kết nối quy trình từ nhiều phòng ban để giải bài toán phức tạp',
    desc: 'Dùng khi câu hỏi liên quan nhiều bộ phận cùng lúc — ví dụ so sánh quy trình phối hợp giữa Product, Legal và Finance.',
    example: '“Quy trình phối hợp giữa Product, Legal và Finance khi ra mắt tính năng mới gồm bước nào?”',
    bullets: [
      'Đọc chéo nhiều thư mục cùng lúc và chỉ rõ nguồn trích dẫn từng ý',
      'Giảm tối đa rủi ro bỏ sót điều khoản nằm rải rác ở các phòng ban khác nhau',
    ],
  },
  {
    id: 'pro',
    label: 'Chế độ Pro',
    tag: 'Đọc sâu & Gợi ý dàn ý viết bài',
    title: 'Tóm tắt tài liệu dài & dựng bản nháp bài chia sẻ chuẩn iKame',
    desc: 'Tải lên ghi chú dự án, báo cáo phân tích hoặc post-mortem để iWiki AI cấu trúc thành dàn ý bài viết gọn gàng, dễ đọc.',
    example: '“Đề xuất dàn ý bài đúc kết Post-mortem chiến dịch A/B Testing vừa rồi”',
    bullets: [
      'Rút ngắn một nửa thời gian biến ghi chú thô thành tài liệu cả team dùng lại được',
      'Lưu thẳng vào mục Bài viết của tôi trên iWiki để biên tập và xuất bản',
    ],
  },
];

const WIKI_SPACES = [
  {
    id: 'my-ikame',
    num: '01',
    name: 'My iKame',
    en: 'Nơi người mới nên đọc đầu tiên',
    icon: BookOpen,
    desc: 'Tập hợp 6 mục nền tảng cho mọi iKamer: Tầm nhìn – Sứ mệnh – 6 Giá trị cốt lõi, Cơ cấu tổ chức, Chính sách chung, Hệ thống công cụ, Phúc lợi và Grow Everyday.',
    featuredArticles: [
      { title: 'Checklist Newbie 4 bước & Orientation Training', to: '/iwiki?article=w-onboarding' },
      { title: 'Hướng dẫn không gian 4 tầng Peak View & Lost & Found', to: '/iwiki?article=w-apps-launch' },
    ],
    spaceRoute: '/iwiki/space/my-ikame',
  },
  {
    id: 'pod',
    num: '02',
    name: 'P&OD (Nhân sự & Phát triển tổ chức)',
    en: 'Công phép · Phúc lợi · Checkpoint · Đào tạo',
    icon: Users,
    desc: 'Toàn bộ văn bản chính thống về giờ làm việc, chấm công iCheck, quỹ phép năm, Bảo hiểm 2026, Performance Checkpoint 5 bước, Learning Pioneer và tài trợ học phí.',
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
    en: 'Bảo mật IT · VPN · Kiến trúc · AI Native',
    icon: Cpu,
    desc: 'Quy định bảo mật IT (FortiClient VPN, 2FA, an toàn dữ liệu AI), hướng dẫn gửi ticket trên IT Platform, tiêu chuẩn iKame App Kit và tài liệu ứng dụng AI.',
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
    en: 'Kinh nghiệm làm sản phẩm toàn cầu',
    icon: Gamepad2,
    desc: 'Playbook thực chiến của các đội ngũ sản phẩm: Product spec, A/B Testing, ASO, UA, Creative, Monetization, quy trình QA và bài học sau từng dự án.',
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
    en: 'Thanh toán iFinance · Pháp lý & Hợp đồng',
    icon: Landmark,
    desc: 'Hướng dẫn làm đề nghị thanh toán chi phí trên iFinance, định mức ngân sách và quy trình phối hợp giữa phòng Legal với các đơn vị kinh doanh (BUs).',
    featuredArticles: [
      { title: 'Quy định thanh toán chi phí iFinance & Phối hợp Legal', to: '/iwiki?article=w-finance' },
      { title: 'Chính sách tài trợ 30%–100% học phí khoá ngoài', to: '/iwiki?article=w-mobility' },
    ],
    spaceRoute: '/iwiki/space/finance',
  },
];

const CONTRIBUTION_STEPS = [
  {
    num: '01',
    title: 'Chọn chủ đề thực sự hữu ích',
    desc: 'Ví dụ: hướng dẫn quy trình bạn vừa làm rõ, bài học rút ra sau một sự cố/dự án (post-mortem), hoặc mẹo dùng công cụ giúp đồng đội tiết kiệm thời gian.',
  },
  {
    num: '02',
    title: 'Soạn thảo ngắn gọn, dễ quét',
    desc: 'Viết thẳng vào trọng tâm bằng các đầu mục rõ ràng, bảng so sánh hoặc ảnh chụp minh họa. Bạn có thể nhờ iWiki AI Pro gợi ý dàn ý trong 1 phút.',
  },
  {
    num: '03',
    title: 'Đặt đúng Thư mục công ty',
    desc: 'Chọn đúng 1 trong 7 thư mục (My iKame, P&OD, Technology, Apps, Games, Finance, Legal) để đồng nghiệp tìm ra ngay và hệ thống trích dẫn chính xác.',
  },
  {
    num: '04',
    title: 'Xuất bản & Ghi nhận Learning Pioneer',
    desc: 'Bấm xuất bản, gửi link vào nhóm liên quan thay vì copy nguyên văn bản dài — bài viết chuẩn được tự động cộng điểm vào bảng Learning Pioneer 2026.',
  },
];

const AI_SAFETY_RULES = [
  {
    title: 'Tuyệt đối không dán bí mật kỹ thuật vào AI công cộng',
    desc: 'Không đưa API key, secret token, private key, mật khẩu đăng nhập, chuỗi kết nối cơ sở dữ liệu hay nội dung file .env vào bất kỳ công cụ AI nào.',
  },
  {
    title: 'Luôn ẩn danh dữ liệu cá nhân (PII) trước khi xử lý',
    desc: 'Xóa hoặc thay thế bằng dữ liệu giả lập (mock) đối với họ tên khách hàng, email, số điện thoại, thông tin hợp đồng và số liệu tài chính nhạy cảm.',
  },
  {
    title: 'Ưu tiên dùng iWiki AI & tài khoản AI doanh nghiệp',
    desc: 'Sử dụng đúng các công cụ AI do iKame cấp phát (có cam kết không dùng dữ liệu để huấn luyện mô hình công khai) và tuân thủ Thông báo Bảo mật IT ngày 06/11/2026.',
  },
];

const WIKI_AI_PROMPTS = [
  {
    label: 'Cần tìm quy định phép năm hay bảo hiểm thì vào thư mục nào?',
    prompt: 'Trên iWiki, các tài liệu về chấm công, phép năm và bảo hiểm nằm ở thư mục nào?',
  },
  {
    label: 'Quy trình đóng góp bài viết chuẩn lên iWiki',
    prompt: 'Quy trình đóng góp bài viết chuẩn lên iWiki thế nào?',
  },
  {
    label: 'Nguyên tắc an toàn dữ liệu khi dùng AI tại iKame',
    prompt: 'Quy định an toàn dữ liệu khi sử dụng công cụ AI tại iKame là gì?',
  },
];

interface KnowledgeTopicViewProps {
  sectionId?: string;
}

export const KnowledgeTopicView: React.FC<KnowledgeTopicViewProps> = ({ sectionId }) => {
  const { phaseFlags } = useApp();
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

  const sections: TopicSectionDef[] = [
    {
      id: 'what-is-iwiki',
      group: '1. Hiểu iWiki & Cách tìm tài liệu',
      groupDesc: 'Hiểu đúng vai trò của kho tri thức nội bộ và biết chính xác cần tìm thông tin gì thì mở ở đâu.',
      eyebrow: 'Khái niệm nền tảng',
      title: 'iWiki là gì? Khi nào dùng iWiki vs Slack?',
      desc: 'Giải thích vai trò kho tri thức duy nhất của iKame và cách phân biệt nhanh giữa iWiki, Slack và My iKame.',
      icon: Compass,
      meta: 'Nên đọc đầu tiên',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <article className="sup-info-panel warm">
            <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>Nguyên tắc làm việc tại iKame</span>
            <h3 className="sup-panel-title">Vì sao iKame xây dựng kho tri thức iWiki?</h3>
            <p className="sup-panel-desc">
              Khi công ty phát triển nhanh, nếu quy định và kinh nghiệm chỉ nằm trong tin nhắn Slack hoặc file cá nhân, người mới vào sẽ rất khó tìm còn người cũ phải trả lời lặp đi lặp lại cùng một câu hỏi. <strong>iWiki</strong> (<code>iwiki.ikameglobal.com</code>) là nơi lưu giữ <strong>bản chuẩn duy nhất</strong> cho mọi quy định, quy trình và bài học kinh nghiệm của toàn công ty.
            </p>
          </article>

          <div className="sup-subhead">
            <h3>Cần gì thì mở công cụ nào?</h3>
            <p>Phân biệt nhanh 3 công cụ bạn sẽ dùng mỗi ngày tại iKame:</p>
          </div>

          <div className="abx-micro-pillars">
            {CHANNEL_COMPARE.map((item) => (
              <article key={item.where} className="abx-topic-card">
                <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>{item.where}</span>
                <h3 className="abx-topic-card-title" style={{ fontSize: 15.5 }}>{item.need}</h3>
                <p className="abx-topic-card-desc">{item.why}</p>
                <Link to={item.to} className="abx-micro-link" style={{ marginTop: 'auto', paddingTop: 6 }}>
                  {item.cta} <ArrowRight size={13} />
                </Link>
              </article>
            ))}
          </div>

          <figure
            className="abx-hero-stage abx-shot-stage"
            style={{ margin: 0 }}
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
              <BookOpen size={12} /> iWiki · Bấm vào ảnh để phóng to giao diện thực tế
            </span>
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>
        </div>
      ),
    },
    {
      id: 'spaces',
      group: '1. Hiểu iWiki & Cách tìm tài liệu',
      eyebrow: 'Bản đồ kho tài liệu',
      title: '7 Thư mục công ty trên iWiki gồm những gì?',
      desc: 'Tra cứu nhanh tài liệu nhân sự, bảo mật IT, playbook sản phẩm Apps & Games hay quy định thanh toán nằm ở thư mục nào.',
      icon: FolderOpen,
      meta: '7 thư mục chuẩn',
      renderDetail: () => (
        <div className="sup-detail-stack">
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
        </div>
      ),
    },
    ...(phaseFlags.hasIWikiAi
      ? [
          {
            id: 'iwiki-ai',
            group: '1. Hiểu iWiki & Cách tìm tài liệu',
            eyebrow: 'Tra cứu thông minh',
            title: 'Hướng dẫn dùng iWiki AI (Nhanh · Tư duy · Pro)',
            desc: 'Cách đặt câu hỏi bằng tiếng Việt tự nhiên, chọn đúng 1 trong 3 chế độ và kiểm chứng nguồn bài viết gốc.',
            icon: Sparkles,
            meta: '3 chế độ tra cứu',
            renderDetail: () => (
              <div className="sup-detail-stack">
                <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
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
                      <span>Ví dụ câu hỏi: {activeMode.example}</span>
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
              </div>
            ),
          } satisfies TopicSectionDef,
        ]
      : []),
    {
      id: 'contribute',
      group: '2. Đóng góp tri thức & An toàn AI',
      groupDesc: 'Biến kinh nghiệm của bạn thành tài liệu dùng chung và tuân thủ nguyên tắc bảo mật dữ liệu khi dùng AI.',
      eyebrow: 'Viết bài chia sẻ',
      title: 'Hướng dẫn viết & Đóng góp bài lên iWiki',
      desc: '4 bước đơn giản để biến ghi chú công việc hoặc bài học dự án thành bài viết chuẩn và nhận điểm Learning Pioneer.',
      icon: PenTool,
      meta: '4 bước · +Điểm thưởng',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="sup-timeline-list">
            {CONTRIBUTION_STEPS.map((st) => (
              <article key={st.num} className="sup-timeline-item">
                <div className="sup-timeline-badge tabular">{st.num}</div>
                <div className="sup-timeline-body">
                  <h3 className="sup-timeline-title">{st.title}</h3>
                  <p className="sup-timeline-desc">{st.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/iwiki/my-docs" className="gp-btn-primary">
              Tạo bài viết đầu tiên trên iWiki <ArrowRight size={15} />
            </Link>
            <Link to="/iwiki?article=w-product-ai" className="gp-btn-outline">
              Xem mẹo viết bài chuẩn
            </Link>
          </div>
        </div>
      ),
    },
    {
      id: 'ai-safety',
      group: '2. Đóng góp tri thức & An toàn AI',
      eyebrow: 'Quy định bảo mật · 06/11/2026',
      title: 'Quy định An toàn Dữ liệu khi dùng AI',
      desc: '3 nguyên tắc bắt buộc mọi iKamer cần nắm để tận dụng tối đa sức mạnh AI mà không làm rò rỉ dữ liệu công ty.',
      icon: Lock,
      meta: 'Bắt buộc tuân thủ',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="sup-faq-list">
            {AI_SAFETY_RULES.map((rule) => (
              <article key={rule.title} className="sup-faq-item">
                <h3 className="sup-faq-q" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <ShieldCheck size={16} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  <span>{rule.title}</span>
                </h3>
                <p className="sup-faq-a">{rule.desc}</p>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/iwiki?article=w-ai-mcp" className="gp-btn-primary">
              <Scale size={14} /> Đọc Chính sách Bảo mật IT đầy đủ
            </Link>
            <Link to="/iwiki?article=w-app-kit" className="gp-btn-outline">
              <Layers size={14} /> Xem tiêu chuẩn iKame App Kit
            </Link>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <SupportTopicShell
        topicSlug="knowledge"
        topicLabel="Tri thức"
        sectionId={sectionId}
        eyebrowIcon={<OfficialAppGlyph brandId="iwiki" size={16} />}
        eyebrowText="Quản trị & Tra cứu Tri thức nội bộ tại iKame"
        title="Tìm tài liệu chuẩn & Chia sẻ tri thức trên iWiki"
        subtitle="Tại iKame, thay vì để thông tin trôi trong tin nhắn chat, mọi quy trình, chính sách và bài học dự án đều được lưu tập trung trên iWiki theo 7 thư mục công ty. Người mới chỉ cần tra đúng thư mục là tự tìm được tài liệu mới nhất."
        primaryCta={{ label: 'Mở Kho tri thức iWiki', to: '/iwiki' }}
        secondaryCta={phaseFlags.hasIWikiAi ? { label: 'Hỏi iWiki AI ngay', to: '/iwiki/ai' } : undefined}
        stats={WIKI_STATS}
        overviewFlow={{
          kicker: 'Bức tranh tổng thể trong 1 phút',
          heading: 'Cách iKame lưu trữ, tra cứu và chia sẻ tri thức hằng ngày',
          summary:
            'Bắt đầu từ việc hiểu iWiki dùng để làm gì, biết 7 thư mục chứa thông tin gì, rồi học cách tra cứu nhanh và đóng góp lại kinh nghiệm của chính bạn.',
          steps: [
            {
              num: '01',
              title: 'Hiểu vai trò iWiki',
              desc: 'iWiki là nguồn tài liệu chuẩn duy nhất; Slack để trao đổi nhanh, còn My iKame để thao tác hằng ngày.',
              toSectionId: 'what-is-iwiki',
            },
            {
              num: '02',
              title: 'Vào đúng 7 Thư mục',
              desc: 'Tài liệu được phân rõ theo từng khối: My iKame, P&OD, Tech & AI, Apps & Games, Finance & Legal.',
              toSectionId: 'spaces',
            },
            {
              num: '03',
              title: phaseFlags.hasIWikiAi ? 'Hỏi iWiki AI có trích nguồn' : 'Tìm theo từ khóa chuẩn',
              desc: phaseFlags.hasIWikiAi
                ? 'Hỏi bằng tiếng Việt tự nhiên (Nhanh · Tư duy · Pro) và bấm kiểm chứng thẳng về bài viết gốc.'
                : 'Tìm tài liệu theo từ khóa, đọc bài viết mới nhất và đánh dấu các quy trình hay dùng.',
              toSectionId: phaseFlags.hasIWikiAi ? 'iwiki-ai' : 'spaces',
            },
            {
              num: '04',
              title: 'Đúc kết & Bảo mật AI',
              desc: 'Viết lại bài học của bạn lên iWiki để tích điểm Learning Pioneer và luôn giữ chuẩn bảo mật dữ liệu AI.',
              toSectionId: 'contribute',
            },
          ],
        }}
        sections={sections}
        aiStrip={{
          title: 'Bạn cần tìm tài liệu hay quy trình nào trên iWiki?',
          sub: 'Chọn nhanh một câu hỏi để Trợ lý AI tra cứu kèm đường dẫn bài viết gốc.',
          prompts: WIKI_AI_PROMPTS,
        }}
      />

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
    </>
  );
};
