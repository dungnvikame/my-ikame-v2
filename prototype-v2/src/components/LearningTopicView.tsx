import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Calendar,
  CheckCircle2,
  Code2,
  Compass,
  GraduationCap,
  Heart,
  Maximize2,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { FEED_MEDIA } from '../lib/feedMedia';
import { useApp } from '../context/AppContext';
import { SupportTopicShell, type TopicSectionDef } from './SupportTopicShell';

const LEARNING_STATS = [
  { value: 'IDP', label: 'Lộ trình học cá nhân', sub: 'Gắn nhóm Grow Yourself trên iGoal' },
  { value: '30–100%', label: 'Tài trợ học phí', sub: 'Khóa chuyên môn bên ngoài' },
  { value: '5.000.000đ', label: 'Thưởng Learning Pioneer', sub: 'Mốc 200đ · Mốc 120đ = 500k' },
  { value: '4 phần', label: 'Orientation người mới', sub: 'Hội nhập bài bản 60 ngày đầu' },
];

const IDP_PATH_STEPS = [
  {
    num: '01',
    title: '60 ngày đầu: Hoàn thành Orientation 4 phần + Quiz',
    desc: 'Mọi nhân sự mới đều được học 4 chuyên đề chuẩn: Tổng quan Công ty · Chế độ Đãi ngộ · Quy trình & Công cụ · Văn hóa iKame, cùng buổi kết nối iKame Unlocked.',
  },
  {
    num: '02',
    title: 'Lập kế hoạch phát triển cá nhân (IDP) theo kỳ 6 tháng',
    desc: 'Trong bản My EKS (nhóm Grow Yourself trên iGoal), bạn cùng Quản lý xác định 1–2 kỹ năng hoặc vai trò muốn nâng tầm trong 6 tháng tới.',
  },
  {
    num: '03',
    title: 'Học đa kênh: Nội bộ · Thực chiến · Khóa ngoài',
    desc: 'Kết hợp tham gia Learn & Share nội bộ, thực hành dự án cùng Mentor và đăng ký khóa học chuyên sâu bên ngoài với mức tài trợ 30%–100% học phí.',
  },
];

const TUITION_STEPS = [
  { num: '01', title: 'Chọn khóa học gắn với IDP & Đề xuất', desc: 'Chọn khóa học phù hợp mục tiêu Grow Yourself của bạn hoặc yêu cầu công việc, gửi đề xuất tới Quản lý trực tiếp.' },
  { num: '02', title: 'Giám đốc Khối / Đơn vị xem xét', desc: 'Đánh giá mức độ thiết thực với năng lực đội ngũ và đề xuất mức tài trợ cụ thể từ 30% đến 100% học phí.' },
  { num: '03', title: 'CHRO phê duyệt & Áp dụng chia sẻ', desc: 'L&D hoàn tất thủ tục tài trợ. Sau khóa học, bạn áp dụng vào công việc và chia sẻ lại bài học cho đội ngũ (được cộng điểm Learning Pioneer).' },
];

const PIONEER_ACTIVITIES = [
  { title: 'Làm diễn giả / Trainer nội bộ', desc: 'Đứng lớp đào tạo chuyên môn hoặc chia sẻ case study tại các buổi Learn & Share, Talkshow.' },
  { title: 'Làm Mentor / Buddy cho đồng nghiệp', desc: 'Dẫn dắt nhân sự mới trong 60 ngày thử việc hoặc kèm cặp kỹ năng chuyên sâu cho thành viên trong team.' },
  { title: 'Đúc kết bài viết chuẩn lên iWiki', desc: 'Viết tài liệu hướng dẫn, playbook sản phẩm hoặc bài học sau dự án (post-mortem) để cả công ty cùng học hỏi.' },
];

const COMMUNITY_LINKS = [
  {
    icon: Code2,
    title: 'CLB AI & Vibe Coding Guild',
    sub: 'Cộng đồng thực hành prompt, chia sẻ kinh nghiệm làm việc cùng AI và xây mini-app nội bộ.',
    cta: 'Xem CLB AI',
    to: '/icom/clubs/club-ai',
    requiresComOps: true,
  },
  {
    icon: Calendar,
    title: 'Lịch Learn & Share & Workshop',
    sub: 'Xem lịch đào tạo sắp tới, đăng ký 1 chạm và tự động thêm vào Google Calendar.',
    cta: 'Mở Hub Sự kiện',
    to: '/icom/events',
    requiresComOps: false,
  },
  {
    icon: BookOpen,
    title: 'Cẩm nang L&D trên iWiki',
    sub: 'Thể lệ chi tiết bảng tính điểm Learning Pioneer và văn bản Chính sách Đào tạo.',
    cta: 'Đọc trên iWiki',
    to: '/iwiki?article=w-idp-career',
    requiresComOps: false,
  },
];

const LEARNING_AI_PROMPTS = [
  {
    label: 'Lịch đào tạo AI & Learn & Share sắp tới',
    prompt: 'Sắp tới công ty có chương trình đào tạo AI nào không?',
  },
  {
    label: 'Điều kiện tài trợ 30%–100% học phí khóa ngoài',
    prompt: 'Chính sách tài trợ học phí khóa bên ngoài của iKame thế nào?',
  },
  {
    label: 'Mốc điểm thưởng Learning Pioneer 2026 là bao nhiêu?',
    prompt: 'Mốc điểm thưởng Learning Pioneer 2026 là bao nhiêu?',
  },
];

interface LearningTopicViewProps {
  sectionId?: string;
}

export const LearningTopicView: React.FC<LearningTopicViewProps> = ({ sectionId }) => {
  const { phaseFlags } = useApp();
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; caption: string } | null>(null);

  useEffect(() => {
    if (!zoomedPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedPhoto]);

  const sections: TopicSectionDef[] = [
    {
      id: 'overview-idp',
      group: '1. Lộ trình học tập & Chương trình nội bộ',
      groupDesc: 'Hiểu cách bạn lập kế hoạch phát triển bản thân, tham gia hội nhập người mới và học từ đồng đội.',
      eyebrow: 'Lộ trình phát triển cá nhân',
      title: 'Học tập tại iKame & Kế hoạch phát triển (IDP)',
      desc: 'Cách gắn mục tiêu học tập (IDP) vào nhóm Grow Yourself trên iGoal và lộ trình Orientation 4 phần cho người mới.',
      icon: GraduationCap,
      meta: 'Nên đọc đầu tiên',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <article className="sup-info-panel warm">
            <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>Triết lý Grow Everyday</span>
            <h3 className="sup-panel-title">IDP là gì và liên kết thế nào với công việc hằng ngày?</h3>
            <p className="sup-panel-desc">
              <strong>IDP</strong> (<em>Individual Development Plan</em> — Kế hoạch phát triển cá nhân) là cam kết phát triển năng lực giữa bạn và Quản lý trong mỗi kỳ 6 tháng. Tại iKame, IDP không nằm trên giấy riêng mà được đưa thẳng vào mục <strong>Grow Yourself</strong> trong bản My EKS trên iGoal để bạn luôn có thời gian và nguồn lực đầu tư cho sự trưởng thành của chính mình.
            </p>
          </article>

          <div className="sup-timeline-list">
            {IDP_PATH_STEPS.map((st) => (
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
            <Link to="/igoal/my-eks" className="gp-btn-primary">
              Cập nhật Grow Yourself trên iGoal <ArrowRight size={14} />
            </Link>
            {phaseFlags.hasOnboarding && (
              <Link to="/onboarding" className="gp-btn-outline">
                Xem Hành trình 60 ngày Newbie
              </Link>
            )}
          </div>
        </div>
      ),
    },
    {
      id: 'learn-share',
      group: '1. Lộ trình học tập & Chương trình nội bộ',
      eyebrow: 'Đào tạo thực chiến từ chuyên gia nội bộ',
      title: 'Chuỗi Learn & Share & Cộng đồng thực hành',
      desc: 'Tham gia chuỗi Learn & Share Làm chủ AI (30% thực hành trực tiếp trên laptop) và kết nối qua CLB, Workshop.',
      icon: Sparkles,
      meta: '30% thực hành live',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="abx-decade-stage">
            <div className="abx-decade-copy">
              <span className="abx-floor-tag">
                <Award size={13} /> 09 &amp; 11/12/2026 · Offline tại Peak View
              </span>
              <h3 className="abx-decade-title">Learn &amp; Share 2026 – Làm chủ AI: Từ tư duy đến thực chiến</h3>
              <p className="abx-decade-desc">
                Hai buổi sáng thực chiến (09:30–12:00) do các chuyên gia AI team Tech trực tiếp dẫn dắt — bạn mang laptop thực hành ngay trên chính bài toán công việc hằng ngày của mình.
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>Nội dung trọng tâm: Tư duy AI (AI Mindset), Claude Project, xây dựng Skill &amp; kết nối công cụ.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>30% thời lượng là thực hành trực tiếp — áp dụng được ngay vào buổi chiều cùng ngày.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>Chia sẻ lại case study áp dụng thành công sẽ được cộng điểm Learning Pioneer 2026.</span>
                </li>
              </ul>
              <div style={{ marginTop: 6 }}>
                <Link to="/icom/events/ev-yearend-2026" className="gp-btn-primary">
                  Xem lịch &amp; Đăng ký tham gia <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <figure
              className="abx-decade-photo"
              onClick={() =>
                setZoomedPhoto({
                  src: FEED_MEDIA.aiWorkshop,
                  caption: 'Learn & Share 2026 · Không khí thực hành AI sôi nổi cùng chuyên gia team Tech tại Peak View',
                })
              }
            >
              <img src={FEED_MEDIA.aiWorkshop} alt="Learn & Share 2026 Làm chủ AI tại Peak View" loading="lazy" decoding="async" />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </figure>
          </div>

          <div className="abx-micro-pillars">
            {COMMUNITY_LINKS.map((item) => {
              const Icon = item.icon;
              const targetTo = item.requiresComOps && !phaseFlags.hasComOps ? '/icom/events' : item.to;
              return (
                <div key={item.title} className="abx-micro-card">
                  <span className="abx-micro-ic">
                    <Icon size={17} />
                  </span>
                  <div className="abx-micro-body">
                    <div className="abx-micro-title">{item.title}</div>
                    <div className="abx-micro-sub">{item.sub}</div>
                    <Link to={targetTo} className="abx-micro-link">
                      {item.cta} <ArrowRight size={13} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: 'mentoring',
      group: '1. Lộ trình học tập & Chương trình nội bộ',
      eyebrow: 'Văn hóa dẫn đường',
      title: 'Buddy, Mentor & Ngày hội Mentor’s Day',
      desc: 'Cách người mới luôn có Buddy/Mentor đồng hành trong 60 ngày đầu và truyền thống tri ân người dẫn đường 20/11.',
      icon: Heart,
      meta: 'Đồng hành 1:1',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="abx-decade-stage">
            <div className="abx-decade-copy">
              <span className="abx-floor-tag">
                <Users size={13} /> Văn hóa dẫn đường tại iKame
              </span>
              <h3 className="abx-decade-title">Không ai phải tự mò mẫm một mình khi mới vào iKame</h3>
              <p className="abx-decade-desc">
                Ngay từ ngày đầu nhận việc, bạn được ghép đôi với một <strong>Buddy / Mentor</strong> trong team để giải đáp từ chuyện nhỏ nhất (ăn trưa, đặt phòng, công cụ) đến chuyên môn và định hướng 60 ngày thử việc.
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Orientation 4 phần + iKame Unlocked:</strong> Giúp người mới hiểu trọn vẹn công ty, văn hóa và kết nối đồng đội đa phòng ban.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Mentor’s Day (20/11):</strong> Ngày hội tri ân trang trọng trên sân khấu tầng 9 Peak View dành cho các Mentor, Buddy và Trainer nội bộ.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>Khi đã vững vàng, bạn hoàn toàn có thể đăng ký trở thành Buddy/Mentor để tiếp nối vòng tròn chia sẻ.</span>
                </li>
              </ul>
              <div style={{ marginTop: 6 }}>
                <Link to="/icom/events/ev-autumn-run" className="gp-btn-primary">
                  Xem lại album Mentor’s Day 2026 <ArrowRight size={14} />
                </Link>
              </div>
            </div>

            <figure
              className="abx-decade-photo"
              onClick={() =>
                setZoomedPhoto({
                  src: FEED_MEDIA.mentorsStage,
                  caption: 'Khoảnh khắc tri ân những người dẫn đường tận tâm tại sân khấu tầng 9 Peak View',
                })
              }
            >
              <img src={FEED_MEDIA.mentorsStage} alt="Lễ tri ân Mentor's Day tại sân khấu tầng 9 Peak View" loading="lazy" decoding="async" />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </figure>
          </div>
        </div>
      ),
    },
    {
      id: 'tuition',
      group: '2. Quyền lợi học phí & Chương trình Vinh danh',
      groupDesc: 'Chính sách công ty đồng hành chi phí học khóa ngoài và cơ chế thưởng khi bạn lan tỏa tri thức.',
      eyebrow: 'Quyền lợi đầu tư chuyên môn',
      title: 'Chính sách tài trợ 30%–100% học phí khóa ngoài',
      desc: 'Điều kiện áp dụng cho CBNV chính thức, quy trình xét duyệt 3 cấp minh bạch và đầu mối tư vấn L&D.',
      icon: Compass,
      meta: 'Hỗ trợ 30%–100%',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <article className="sup-info-panel warm">
            <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>Đối tượng áp dụng</span>
            <h3 className="sup-panel-title">Ai được đăng ký tài trợ học phí khóa bên ngoài?</h3>
            <p className="sup-panel-desc">
              Áp dụng cho toàn thể <strong>CBNV chính thức</strong> (đã hoàn thành thời gian thử việc) có nhu cầu tham gia khóa học chuyên môn, chứng chỉ hoặc chương trình nâng cao kỹ năng bên ngoài phù hợp với <strong>IDP (Grow Yourself)</strong> hoặc nhu cầu phát triển năng lực của đơn vị.
            </p>
          </article>

          <div className="sup-subhead">
            <h3>Quy trình xét duyệt minh bạch 3 cấp</h3>
            <p>Chỉ cần chuẩn bị thông tin khóa học, mục tiêu áp dụng và gửi theo đúng 3 bước:</p>
          </div>

          <div className="sup-timeline-list">
            {TUITION_STEPS.map((st) => (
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
            <Link to="/iwiki?article=w-mobility" className="gp-btn-primary">
              Đọc văn bản Chính sách Đào tạo <ArrowRight size={14} />
            </Link>
            <Link to="/igoal/my-eks" className="gp-btn-outline">
              Cập nhật IDP trên My EKS
            </Link>
          </div>

          <div className="abx-contact-note">
            Đầu mối tư vấn &amp; tiếp nhận hồ sơ tài trợ học phí (L&amp;D): <strong>Trang Đinh</strong> (trangdth@ikameglobal.com)
          </div>
        </div>
      ),
    },
    {
      id: 'pioneer',
      group: '2. Quyền lợi học phí & Chương trình Vinh danh',
      eyebrow: 'Ghi nhận người lan tỏa tri thức',
      title: 'Learning Pioneer 2026 là gì? Cách tích điểm',
      desc: 'Giải thích cách tính điểm khi làm Mentor, Trainer hay viết bài iWiki và 2 mốc quà thưởng 500.000đ – 5.000.000đ.',
      icon: TrendingUp,
      meta: 'Mốc 120đ · 200đ',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <article className="abx-cta-card warm">
            <span className="abx-cta-kicker">
              <TrendingUp size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
              Learning Pioneer 2026 · Ghi nhận công khai trên Learning Board
            </span>
            <h3 className="abx-cta-title">Lan tỏa tri thức · Tích điểm nhận thưởng cả năm</h3>
            <div className="abx-milestone-pills">
              <div className="abx-milestone-box">
                <div className="abx-milestone-pts tabular">120 điểm</div>
                <div className="abx-milestone-reward">Quà tri ân 500.000đ</div>
              </div>
              <div className="abx-milestone-box highlight">
                <div className="abx-milestone-pts tabular">200 điểm</div>
                <div className="abx-milestone-reward">Quà vinh danh 5.000.000đ</div>
              </div>
            </div>
            <p className="abx-cta-desc">
              Mọi đóng góp cho văn hóa học tập đều được cộng dồn xuyên suốt năm trên Learning Board và vinh danh trang trọng trước toàn công ty tại sân khấu Mentor’s Day.
            </p>
            <div className="abx-cta-actions">
              <Link to="/iwiki?article=w-idp-career" className="gp-btn-primary">
                Xem bảng quy đổi điểm chi tiết <ArrowRight size={15} />
              </Link>
            </div>
          </article>

          <div className="sup-subhead">
            <h3>3 cách phổ biến nhất để tích điểm Learning Pioneer</h3>
          </div>

          <div className="abx-micro-pillars">
            {PIONEER_ACTIVITIES.map((act) => (
              <article key={act.title} className="abx-topic-card">
                <h3 className="abx-topic-card-title" style={{ fontSize: 15.5 }}>{act.title}</h3>
                <p className="abx-topic-card-desc">{act.desc}</p>
              </article>
            ))}
          </div>

          <figure
            className="abx-hero-stage"
            style={{ margin: 0 }}
            onClick={() =>
              setZoomedPhoto({
                src: FEED_MEDIA.learningPioneer,
                caption: 'Các gương mặt Learning Pioneer tiêu biểu được vinh danh trên sân khấu tầng 9 Peak View',
              })
            }
          >
            <img
              src={FEED_MEDIA.learningPioneer}
              alt="Các gương mặt Learning Pioneer tiêu biểu được vinh danh tại Peak View"
              decoding="async"
            />
            <span className="abx-photo-pill">
              <Award size={12} /> Learning Pioneer 2026 · Vinh danh tại sân khấu tầng 9 Peak View
            </span>
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>
        </div>
      ),
    },
  ];

  return (
    <>
      <SupportTopicShell
        topicSlug="learning"
        topicLabel="Học tập & phát triển"
        sectionId={sectionId}
        eyebrowIcon={<GraduationCap size={15} style={{ color: 'var(--ikame-orange)' }} />}
        eyebrowText="Văn hóa Học tập & Phát triển (Grow Everyday)"
        title="Học tập & Phát triển sự nghiệp tại iKame"
        subtitle="Tại iKame, sự phát triển của bạn được đồng hành từ ngày đầu tiên: nhân sự mới học Orientation 4 phần cùng Buddy/Mentor, lập kế hoạch phát triển (IDP) ngay trên iGoal, học thực chiến qua Learn & Share, được tài trợ 30%–100% học phí khóa ngoài và nhận thưởng khi chia sẻ tri thức."
        primaryCta={{ label: 'Xem lịch Learn & Share', to: '/icom/events' }}
        secondaryCta={{
          label: 'Hỏi AI về tài trợ học phí',
          aiPrompt: 'Chính sách tài trợ học phí và chương trình Learning Pioneer của iKame ra sao?',
        }}
        stats={LEARNING_STATS}
        overviewFlow={{
          kicker: 'Bức tranh tổng thể trong 1 phút',
          heading: 'Lộ trình học tập & phát triển của một iKamer diễn ra thế nào?',
          summary:
            'Mọi iKamer đều được khuyến khích chủ động đặt mục tiêu học tập, tận dụng tối đa chương trình nội bộ lẫn ngân sách khóa ngoài và chia sẻ lại giá trị cho cộng đồng.',
          steps: [
            {
              num: '01',
              title: 'Hội nhập & Đặt IDP',
              desc: 'Học Orientation 4 phần khi mới vào và xác định kỹ năng cần nâng tầm (IDP) trong nhóm Grow Yourself.',
              toSectionId: 'overview-idp',
            },
            {
              num: '02',
              title: 'Học nội bộ & Mentor',
              desc: 'Tham gia chuỗi Learn & Share Làm chủ AI (30% thực hành) và học thực chiến 1:1 từ Buddy/Mentor.',
              toSectionId: 'learn-share',
            },
            {
              num: '03',
              title: 'Xin tài trợ khóa ngoài',
              desc: 'CBNV chính thức được hỗ trợ 30%–100% học phí khóa chuyên môn ngoài theo quy trình duyệt 3 cấp.',
              toSectionId: 'tuition',
            },
            {
              num: '04',
              title: 'Chia sẻ & Learning Pioneer',
              desc: 'Làm Mentor, đứng lớp hay viết bài iWiki để tích điểm nhận quà 500.000đ (120đ) và 5.000.000đ (200đ).',
              toSectionId: 'pioneer',
            },
          ],
        }}
        sections={sections}
        aiStrip={{
          title: 'Bạn muốn tìm khóa đào tạo, lịch Learn & Share hay hỏi về tài trợ học phí?',
          sub: 'Chọn nhanh một câu hỏi để Trợ lý AI giải đáp kèm nguồn văn bản từ L&D.',
          prompts: LEARNING_AI_PROMPTS,
        }}
      />

      {zoomedPhoto && (
        <div
          className="abx-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPhoto.caption}
          onClick={() => setZoomedPhoto(null)}
        >
          <div className="abx-lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="abx-lightbox-bar">
              <span>{zoomedPhoto.caption}</span>
              <button type="button" className="abx-lightbox-close" aria-label="Đóng ảnh" onClick={() => setZoomedPhoto(null)}>
                <X size={16} />
              </button>
            </div>
            <div className="abx-lightbox-stage">
              <img src={zoomedPhoto.src} alt={zoomedPhoto.caption} />
            </div>
          </div>
        </div>
      )}
    </>
  );
};
