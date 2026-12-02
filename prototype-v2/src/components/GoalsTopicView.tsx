import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  Flame,
  Layers,
  Maximize2,
  MessageSquareText,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';

const GOALS_STATS = [
  { value: '3 nhóm', label: 'My EKS chuẩn', sub: 'Team · Yourself · iKame' },
  { value: '100/100', label: 'Trọng số Key Success', sub: 'Đơn vị đo & ưu tiên rõ ràng' },
  { value: '70 / 30', label: 'iKameWHAT · iKameHOW', sub: 'Đạt 4–5 sao cần HOW ≥ 3' },
  { value: '2 kỳ/năm', label: 'Checkpoint H1 & H2', sub: 'Tháng 6 & Tháng 12 minh bạch' },
];

const EKS_DIRECTIONS = [
  {
    id: 'team',
    badge: 'Nhóm 01',
    title: 'Grow Your Team',
    en: 'Mục tiêu Team & Công ty',
    icon: Users,
    desc: 'Gắn trực tiếp vào OKR/đích đến của phòng ban và sản phẩm — tạo ra tác động đo đếm được tới người dùng và doanh thu.',
    cadence: 'Chiếm tỷ trọng chính · Rà soát sau 3 tháng',
    to: '/igoal/team',
    cta: 'Xem mục tiêu Team',
  },
  {
    id: 'yourself',
    badge: 'Nhóm 02',
    title: 'Grow Yourself',
    en: 'Phát triển Năng lực Cá nhân',
    icon: TrendingUp,
    desc: 'Cụ thể hoá kế hoạch phát triển cá nhân (IDP): kỹ năng chuyên môn, làm chủ AI, chứng chỉ hoặc vai trò mới bạn muốn chinh phục.',
    cadence: 'Gắn liền quyền lợi đào tạo & tài trợ học phí',
    to: '/igoal/my-eks',
    cta: 'Mở My EKS của tôi',
  },
  {
    id: 'ikame',
    badge: 'Nhóm 03',
    title: 'Grow iKame',
    en: 'Nền tảng & Văn hoá Tổ chức',
    icon: Flame,
    desc: 'Đóng góp vượt khỏi phần việc cá nhân: làm Mentor/Buddy, viết bài chuẩn iWiki, cải tiến quy trình chung hay sáng kiến liên team.',
    cadence: 'Ghi nhận song song trên Learning Pioneer',
    to: '/igoal/my-eks',
    cta: 'Xem gợi ý đóng góp',
  },
];

const REPORT_TYPES = [
  {
    id: 'weekly',
    label: 'Báo cáo tuần',
    tag: 'Nhịp hằng tuần',
    title: 'Giữ nhịp rõ ràng chỉ trong 5 phút mỗi cuối tuần',
    desc: 'Gom gọn kết quả nổi bật, vướng mắc cần gỡ và kế hoạch tuần tới — có thể nhờ Trợ lý AI viết nháp sẵn từ tiến độ EKS và Asana.',
    bullets: ['4 mục tinh gọn: Kết quả · Khó khăn · Kế hoạch · Đề xuất', 'Hỗ trợ lưu nháp & gửi tới Quản lý hoặc nhóm dự án', 'Làm căn cứ tự nhiên cho buổi trao đổi 1:1 mỗi 2 tuần'],
    image: PRODUCT_MEDIA.igoal.heroImage,
    caption: 'iGoal · Giao diện My EKS & đồng bộ tiến độ báo cáo tuần',
    ctaLabel: 'Nhờ AI viết nháp báo cáo tuần',
    aiPrompt: 'Giúp tôi viết báo cáo tuần dựa trên kết quả công việc',
  },
  {
    id: 'checkin',
    label: 'Báo cáo Check-in',
    tag: 'Cập nhật mỗi tháng',
    title: 'Cập nhật tiến độ EKS kèm minh chứng cụ thể',
    desc: 'Mỗi tháng một lần, cập nhật % hoàn thành từng KS theo cấu trúc 4 phần chuẩn để cuối kỳ không bao giờ phải "nhớ lại" mình đã làm gì.',
    bullets: ['1. Kết quả đạt được & dẫn chứng cụ thể', '2. Vướng mắc hiện tại & hỗ trợ cần thiết', '3. Việc tiếp theo & thời hạn hoàn thành rõ ràng'],
    image: PRODUCT_MEDIA.igoal.heroImage,
    caption: 'iGoal · Cập nhật tiến độ từng KS theo trọng số 100/100',
    ctaLabel: 'Mở Check-in trên iGoal',
    to: '/igoal/my-eks',
  },
  {
    id: 'meeting',
    label: 'Báo cáo cuộc họp',
    tag: 'Chốt quyết định',
    title: 'Lưu quyết định & đầu việc rõ người chịu trách nhiệm',
    desc: 'Ghi nhận gọn các quyết định quan trọng sau cuộc họp team, review sản phẩm hoặc 1:1 cùng Quản lý để không trôi action.',
    bullets: ['Chốt rõ chủ sở hữu (owner) và deadline từng hành động', 'Gửi chia sẻ ngay tới các thành viên liên quan trên iGoal', 'Dễ dàng tra cứu lại khi đánh giá Checkpoint cuối kỳ'],
    image: PRODUCT_MEDIA.igoal.bentoImages[0],
    caption: 'iGoal · Ghi nhận trao đổi & phản hồi liền mạch cùng đồng đội',
    ctaLabel: 'Mở mục Báo cáo iGoal',
    to: '/igoal/reports',
  },
  {
    id: 'adhoc',
    label: 'Báo cáo tức thời',
    tag: 'Cập nhật nhanh',
    title: 'Báo cáo cột mốc đột xuất hoặc rủi ro cần xử lý sớm',
    desc: 'Dùng khi vừa cán mốc phát hành lớn, có kết quả A/B test đột phá hoặc phát hiện rủi ro cần đồng bộ nhanh với cấp quản lý.',
    bullets: ['Gửi tức thì không cần chờ tới cuối tuần hay cuối tháng', 'Gắn thẳng vào mục tiêu E/KS đang theo dõi', 'Tăng tốc phối hợp giữa Product, Tech, UA và P&OD'],
    image: PRODUCT_MEDIA.igoal.bentoImages[1],
    caption: 'iGoal · Lưu vết minh chứng xuyên suốt cho kỳ Checkpoint',
    ctaLabel: 'Xem Sổ tay 4 loại báo cáo',
    to: '/iwiki?article=w-okr-cfr',
  },
];

const CHECKPOINT_STEPS = [
  {
    id: 'cp-1',
    num: '01',
    title: 'P&OD kích hoạt kỳ Checkpoint',
    en: 'Kỳ H1 (Tháng 6) & H2 (Tháng 12)',
    icon: Calendar,
    desc: 'P&OD mở kỳ đánh giá chính thức trên iGoal kèm mốc thời gian, phạm vi áp dụng (iKamer ký HĐ chính thức đủ điều kiện kỳ) và tài liệu hướng dẫn.',
    tip: 'Với nhân sự mới trong 60 ngày đầu, hệ thống có kỳ EKS Onboarding riêng để đồng hành sát sao.',
    to: '/igoal/checkpoint',
    cta: 'Xem trạng thái kỳ H2/2026',
  },
  {
    id: 'cp-2',
    num: '02',
    title: 'iKamer Tự đánh giá + AI Nhận xét',
    en: 'Self-Review có trợ lực AI',
    icon: Sparkles,
    desc: 'Tổng hợp kết quả, dẫn chứng, nỗ lực và bài học từ chuỗi Check-in. Tính năng AI Nhận xét trên iGoal tự rà soát điểm còn thiếu và gợi ý làm rõ tác động.',
    tip: 'AI chỉ đóng vai trò trợ lý gợi ý — bạn luôn là người làm chủ nội dung tự đánh giá cuối cùng.',
    to: '/igoal/checkpoint',
    cta: 'Mở bản Tự đánh giá & AI Nhận xét',
  },
  {
    id: 'cp-3',
    num: '03',
    title: 'Feedback 360 ẩn danh (Mẫu EARN)',
    en: 'Góc nhìn đa chiều từ đồng đội',
    icon: MessageSquareText,
    desc: 'Những người trực tiếp phối hợp gửi phản hồi ẩn danh theo cấu trúc EARN (Bối cảnh · Hành động · Tác động · Hướng phát huy) giúp bạn nhìn thấy điểm mạnh & vùng cần nâng tầm.',
    tip: 'Tập trung vào hành vi quan sát được và tinh thần xây dựng — thể hiện đúng giá trị Tôn trọng.',
    to: '/igoal/feedback-360',
    cta: 'Mở Feedback 360 mẫu EARN',
  },
  {
    id: 'cp-4',
    num: '04',
    title: 'Đối thoại 1:1 cùng Quản lý',
    en: 'Minh bạch · Hai chiều · Có căn cứ',
    icon: Users,
    desc: 'iKamer và Manager trao đổi thẳng thắn dựa trên kết quả 70% iKameWHAT, cách làm việc 30% iKameHOW, minh chứng Check-in và Feedback 360.',
    tip: 'Đặt lịch phòng 1:1 (như Recognition Booth · Tầng 9) sớm để có cuộc trò chuyện chất lượng nhất.',
    to: '/calendar?action=book-room',
    cta: 'Đặt phòng họp 1:1 Peak View',
  },
  {
    id: 'cp-5',
    num: '05',
    title: 'Hội đồng Review & Chốt Rating',
    en: 'Thang 1–5 sao · Hiệu chỉnh công bằng',
    icon: Award,
    desc: 'Hội đồng Review Rating hiệu chỉnh chéo giữa các team theo tỷ trọng 70% iKameWHAT + 30% iKameHOW (đạt 4–5 sao yêu cầu iKameHOW ≥ 3) và chốt kết quả cuối cùng.',
    tip: 'Mọi thắc mắc hoặc đề nghị xem xét lại đều có quy trình trao đổi minh bạch cùng P&OD.',
    to: '/iwiki?article=w-eks-mgr',
    cta: 'Đọc Cẩm nang Checkpoint chuẩn',
  },
];

const EARN_PILLS = [
  { letter: 'E', title: 'Event · Bối cảnh', desc: 'Tình huống hoặc dự án cụ thể đã xảy ra.' },
  { letter: 'A', title: 'Action · Hành động', desc: 'Hành vi quan sát được thực tế, không suy diễn.' },
  { letter: 'R', title: 'Result · Tác động', desc: 'Ảnh hưởng tới sản phẩm, tiến độ hoặc đồng đội.' },
  { letter: 'N', title: 'Next · Gợi ý tiếp', desc: 'Điểm nên phát huy mạnh hơn hoặc điều chỉnh.' },
];

const GOALS_AI_PROMPTS = [
  {
    label: 'Viết nháp báo cáo tuần từ tiến độ EKS',
    prompt: 'Giúp tôi viết báo cáo tuần dựa trên kết quả công việc',
  },
  {
    label: 'Hướng dẫn Tự đánh giá & Feedback 360 (EARN)',
    prompt: 'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360',
  },
  {
    label: 'Công thức 70% WHAT / 30% HOW hoạt động ra sao?',
    prompt: '6 Giá trị cốt lõi của iKame được áp dụng trong đánh giá iKameHOW thế nào?',
  },
];

export const GoalsTopicView: React.FC = () => {
  const navigate = useNavigate();
  const [activeReportIdx, setActiveReportIdx] = useState(0);
  const [activeStepId, setActiveStepId] = useState(CHECKPOINT_STEPS[0].id);
  const [zoomedShot, setZoomedShot] = useState<{ src: string; caption: string } | null>(null);

  const activeReport = REPORT_TYPES[activeReportIdx];
  const activeStep = CHECKPOINT_STEPS.find((s) => s.id === activeStepId) ?? CHECKPOINT_STEPS[0];
  const ActiveStepIcon = activeStep.icon;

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
      {/* 1. Editorial Hero + Monumental Open Scale Strip */}
      <section className="abx-hero">
        <div className="abx-hero-top">
          <span className="abx-eyebrow">
            <OfficialAppGlyph brandId="igoal" size={18} />
            <span>iGoal · OKR, My EKS &amp; Performance Checkpoint</span>
          </span>

          <h1 className="abx-hero-title">
            Đặt mục tiêu rõ ràng.
            <br />
            <span className="abx-accent">Đánh giá công bằng, có căn cứ.</span>
          </h1>

          <p className="abx-hero-lead">
            Hệ thống <strong>iGoal</strong> (igoal.ikameglobal.com) kết nối xuyên suốt từ thiết lập <strong>My EKS 3 nhóm</strong>, nhịp báo cáo Check-in hàng tháng đến <strong>Checkpoint 5 bước</strong> minh bạch.
          </p>

          <div className="abx-center-actions" style={{ marginTop: 4 }}>
            <Link to="/igoal/my-eks" className="gp-btn-primary">
              Mở iGoal · My EKS <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              className="gp-btn-outline"
              onClick={() => navigate(`/assistant?prompt=${encodeURIComponent('Giúp tôi viết báo cáo tuần dựa trên kết quả công việc')}`)}
            >
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Viết nháp báo cáo tuần với AI
            </button>
          </div>
        </div>

        <figure
          className="abx-hero-stage abx-shot-stage"
          onClick={() =>
            setZoomedShot({
              src: PRODUCT_MEDIA.igoal.heroImage,
              caption: 'iGoal · Thiết lập My EKS 3 nhóm, trọng số 100/100 & theo dõi tiến độ trực quan',
            })
          }
        >
          <img
            src={PRODUCT_MEDIA.igoal.heroImage}
            alt="Giao diện My EKS 3 nhóm và trọng số 100/100 trên iGoal"
            decoding="async"
          />
          <span className="abx-photo-pill">
            <Target size={12} /> iGoal · Hoàn tất nâng cấp 11/2026 với My EKS &amp; AI Nhận xét
          </span>
          <span className="abx-zoom-badge" aria-hidden="true">
            <Maximize2 size={14} />
          </span>
        </figure>

        <div className="abx-stats-strip" aria-label="Các chỉ số hệ thống mục tiêu iKame">
          {GOALS_STATS.map((st) => (
            <div key={st.label} className="abx-stat-item">
              <div className="abx-stat-num tabular">{st.value}</div>
              <div className="abx-stat-label">{st.label}</div>
              <div className="abx-stat-sub">{st.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Triết lý OKR → My EKS 3 nhóm */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">OKR &amp; My EKS · Chu kỳ 6 tháng</span>
          <h2 className="abx-heading">Ba hướng mục tiêu cân bằng cho mỗi iKamer</h2>
          <p className="abx-sub">
            Tại iKame, mục tiêu công việc không tách rời sự phát triển của chính bạn — mọi Key Success (KS) đều có đơn vị đo rõ ràng và phân bổ tổng trọng số đúng <strong>100/100</strong>.
          </p>
        </div>

        <div className="abx-micro-pillars">
          {EKS_DIRECTIONS.map((dir) => {
            const Icon = dir.icon;
            return (
              <article key={dir.id} className="abx-topic-card">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className="abx-micro-ic">
                    <Icon size={17} />
                  </span>
                  <span className="abx-chip accent">{dir.badge}</span>
                </div>
                <div>
                  <h3 className="abx-topic-card-title">{dir.title}</h3>
                  <div className="abx-topic-card-en">{dir.en}</div>
                </div>
                <p className="abx-topic-card-desc">{dir.desc}</p>
                <div className="abx-topic-card-meta">{dir.cadence}</div>
                <Link to={dir.to} className="abx-micro-link" style={{ marginTop: 'auto', paddingTop: 4 }}>
                  {dir.cta} <ArrowRight size={13} />
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Interactive 4 Report Types Scrubber */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Nhịp bám sát · 4 loại báo cáo iGoal</span>
          <h2 className="abx-heading">Cập nhật đều đặn để cuối kỳ luôn nhẹ nhàng</h2>
          <p className="abx-sub">
            Khuyến nghị trao đổi <strong>1:1 mỗi 2 tuần</strong> và <strong>Check-in mỗi tháng</strong> — mọi kết quả được lưu vết tự động làm minh chứng công bằng cho kỳ Checkpoint.
          </p>
        </div>

        <div className="abx-decade-rail" role="tablist" aria-label="4 loại báo cáo trên iGoal">
          {REPORT_TYPES.map((rep, idx) => (
            <button
              key={rep.id}
              type="button"
              role="tab"
              aria-selected={activeReportIdx === idx}
              className={`abx-decade-tab ${activeReportIdx === idx ? 'active' : ''}`}
              onClick={() => setActiveReportIdx(idx)}
            >
              <span className="abx-decade-year">{rep.label}</span>
              <span className="abx-decade-short">{rep.tag}</span>
            </button>
          ))}
        </div>

        <div className="abx-decade-stage" role="tabpanel">
          <div className="abx-decade-copy">
            <span className="abx-floor-tag">
              <FileCheck2 size={13} /> {activeReport.tag}
            </span>
            <h3 className="abx-decade-title">{activeReport.title}</h3>
            <p className="abx-decade-desc">{activeReport.desc}</p>
            <ul className="abx-check-list">
              {activeReport.bullets.map((b) => (
                <li key={b}>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 6 }}>
              {activeReport.aiPrompt ? (
                <button
                  type="button"
                  className="gp-btn-primary"
                  onClick={() => navigate(`/assistant?prompt=${encodeURIComponent(activeReport.aiPrompt!)}`)}
                >
                  <Sparkles size={14} /> {activeReport.ctaLabel}
                </button>
              ) : (
                <Link to={activeReport.to || '/igoal/my-eks'} className="gp-btn-outline">
                  {activeReport.ctaLabel} <ArrowRight size={14} />
                </Link>
              )}
            </div>
          </div>

          <figure
            className="abx-decade-photo abx-shot-frame"
            onClick={() => setZoomedShot({ src: activeReport.image, caption: activeReport.caption })}
          >
            <img src={activeReport.image} alt={activeReport.caption} loading="lazy" decoding="async" />
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>
        </div>
      </section>

      {/* 4. Interactive Performance Checkpoint 5 Steps + EARN 360 */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Performance Checkpoint &amp; Feedback 360</span>
          <h2 className="abx-heading">Quy trình đánh giá 5 bước &amp; công thức 70/30</h2>
          <p className="abx-sub">
            Thang đánh giá <strong>1–5 sao</strong> kết hợp <strong>70% iKameWHAT</strong> (kết quả &amp; tác động) và <strong>30% iKameHOW</strong> (6 Giá trị cốt lõi). Đạt mức 4–5 sao yêu cầu <strong>iKameHOW ≥ 3</strong>.
          </p>
        </div>

        <div className="abx-values-split">
          <div className="abx-value-nav" role="tablist" aria-label="5 bước Performance Checkpoint">
            {CHECKPOINT_STEPS.map((st) => {
              const Icon = st.icon;
              const isActive = st.id === activeStep.id;
              return (
                <button
                  key={st.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`abx-value-row ${isActive ? 'active' : ''}`}
                  onClick={() => setActiveStepId(st.id)}
                >
                  <span className="abx-value-num tabular">{st.num}</span>
                  <span className="abx-value-row-ic">
                    <Icon size={16} />
                  </span>
                  <span className="abx-value-row-text">
                    <span className="abx-value-row-vi">{st.title}</span>
                    <span className="abx-value-row-en">{st.en}</span>
                  </span>
                  <ArrowRight size={15} className="abx-value-arrow" />
                </button>
              );
            })}
          </div>

          <article className="abx-value-spotlight" role="tabpanel">
            <span className="abx-value-watermark tabular" aria-hidden="true">
              {activeStep.num}
            </span>

            <div className="abx-value-spot-top">
              <span className="abx-value-spot-orb">
                <ActiveStepIcon size={24} />
              </span>
              <div>
                <div className="abx-value-spot-en">{activeStep.en}</div>
                <h3 className="abx-value-spot-title">{activeStep.title}</h3>
              </div>
              <p className="abx-value-spot-desc">{activeStep.desc}</p>
              <div className="abx-tip-pill">
                <Compass size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                <span>{activeStep.tip}</span>
              </div>
            </div>

            <div className="abx-value-foot">
              <Link to={activeStep.to} className="abx-value-room-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <ClipboardList size={15} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  <span>{activeStep.cta}</span>
                </span>
                <ArrowRight size={14} style={{ color: 'var(--ikame-orange)' }} />
              </Link>
            </div>
          </article>
        </div>

        {/* Compact EARN Feedback 360 Framework */}
        <div className="abx-earn-grid" aria-label="Cấu trúc Feedback 360 mẫu EARN">
          {EARN_PILLS.map((item) => (
            <div key={item.letter} className="abx-earn-card">
              <span className="abx-earn-letter">{item.letter}</span>
              <div>
                <div className="abx-earn-title">{item.title}</div>
                <div className="abx-earn-desc">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="abx-contact-note">
          Đầu mối nghiệp vụ Checkpoint: <strong>Đỗ Ngọc Anh</strong> (anhdn@ikameglobal.com) · Hỗ trợ công cụ iGoal: <strong>Lê Đăng Hoàng Đạt</strong>
        </div>
      </section>

      {/* 5. Dual Inspiring CTA Cards */}
      <section className="abx-dual-cta">
        <article className="abx-cta-card warm">
          <span className="abx-cta-kicker">Thực hành ngay trên iGoal</span>
          <h3 className="abx-cta-title">Cập nhật My EKS &amp; chuẩn bị kỳ Checkpoint H2/2026</h3>
          <p className="abx-cta-desc">
            Kiểm tra trọng số 100/100, viết Check-in kèm minh chứng và thử tính năng <strong>AI Nhận xét</strong> để bản tự đánh giá sắc nét hơn.
          </p>
          <div className="abx-cta-actions">
            <Link to="/igoal/checkpoint" className="gp-btn-primary">
              Mở Checkpoint trên iGoal <ArrowRight size={15} />
            </Link>
            <Link to="/igoal/feedback-360" className="gp-btn-outline">
              Gửi Feedback 360
            </Link>
          </div>
        </article>

        <article className="abx-cta-card neutral">
          <span className="abx-cta-kicker">Tài liệu chuẩn trên iWiki</span>
          <h3 className="abx-cta-title">Đọc trọn bộ Sổ tay iGoal &amp; Cẩm nang Checkpoint</h3>
          <p className="abx-cta-desc">
            Xem hướng dẫn chi tiết từng bước tạo EKS onboarding/chính thức, cách viết báo cáo Check-in và tiêu chí hiệu chỉnh Rating 70/30.
          </p>
          <div className="abx-cta-actions">
            <Link to="/iwiki?article=w-eks-mgr" className="gp-btn-outline">
              <BookOpen size={14} /> Cẩm nang Checkpoint &amp; EARN
            </Link>
            <Link to="/iwiki?article=w-okr-cfr" className="gp-btn-outline">
              <Layers size={14} /> Sổ tay iGoal 11/2026
            </Link>
          </div>
        </article>
      </section>

      {/* 6. Compact Ask AI Strip */}
      <section className="abx-ai-strip">
        <div className="abx-ai-strip-top">
          <img src={ikameMascot} alt="" style={{ width: 34, height: 34, objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div className="abx-ai-strip-title">Cần hỗ trợ nhanh về My EKS, báo cáo tuần hay Checkpoint?</div>
            <div className="abx-ai-strip-sub">Chọn một gợi ý để Trợ lý AI iKame tổng hợp trực tiếp từ iGoal &amp; iWiki.</div>
          </div>
        </div>

        <div className="abx-closing-chips">
          {GOALS_AI_PROMPTS.map((item) => (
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
