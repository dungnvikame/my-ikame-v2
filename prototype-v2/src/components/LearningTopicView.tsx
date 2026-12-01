import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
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
import ikameMascot from '../assets/ikame-mascot.png';
import { FEED_MEDIA } from '../lib/feedMedia';

const LEARNING_STATS = [
  { value: '30–100%', label: 'Tài trợ học phí', sub: 'Khoá học ngoài theo IDP' },
  { value: '5.000.000đ', label: 'Quà Learning Pioneer', sub: 'Mốc 200đ · 120đ = 500k' },
  { value: '30%', label: 'Thực hành trực tiếp', sub: 'Learn & Share Làm chủ AI' },
  { value: '4 phần', label: 'Orientation & Unlocked', sub: 'Hội nhập chuẩn cho Newbie' },
];

const LEARNING_PROGRAMS = [
  {
    id: 'learn-share',
    label: 'Learn & Share AI',
    tag: '09 & 11/12/2026 · Offline',
    title: 'Learn & Share 2026 – Làm chủ AI: Từ tư duy đến thực chiến',
    desc: 'Hai buổi sáng thực chiến (09:30–12:00 tại Peak View) cùng chuyên gia AI team Tech — mang laptop thực hành ngay trên bài toán công việc hằng ngày.',
    bullets: [
      'Nội dung: AI Mindset, Claude Project, xây dựng Skill & kết nối Connector',
      '30% thời lượng thực hành live áp dụng được ngay chiều cùng ngày',
      'Tham gia & chia sẻ case study được cộng điểm Learning Pioneer 2026',
    ],
    image: FEED_MEDIA.aiWorkshop,
    caption: 'Learn & Share 2026 · Không khí thực hành AI sôi nổi cùng chuyên gia team Tech tại Peak View',
    ctaLabel: 'Xem lịch & Đăng ký sự kiện',
    to: '/icom/events/ev-yearend-2026',
  },
  {
    id: 'pioneer',
    label: 'Learning Pioneer',
    tag: 'Tích điểm cả năm',
    title: 'Learning Pioneer 2026 — Vinh danh người lan toả tri thức',
    desc: 'Mọi hoạt động training, sharing, làm Mentor/Buddy hay đúc kết bài viết chuẩn lên iWiki đều được ghi nhận minh bạch trên Learning Board.',
    bullets: [
      'Đạt 120 điểm: Nhận phần quà tri ân trị giá 500.000đ',
      'Đạt 200 điểm: Nhận phần quà vinh danh trị giá 5.000.000đ',
      'Được tôn vinh trang trọng trước toàn công ty tại sân khấu Mentor’s Day',
    ],
    image: FEED_MEDIA.learningPioneer,
    caption: 'Các gương mặt Learning Pioneer tiêu biểu được vinh danh trên sân khấu tầng 9 Peak View',
    ctaLabel: 'Xem thể lệ Learning Pioneer',
    to: '/iwiki?article=w-idp-career',
  },
  {
    id: 'tuition',
    label: 'Tài trợ học phí',
    tag: 'Hỗ trợ 30% – 100%',
    title: 'Chính sách tài trợ 30%–100% học phí khoá học bên ngoài',
    desc: 'iKame đồng hành đầu tư chuyên môn dài hạn cho CBNV chính thức khi khoá học phù hợp kế hoạch phát triển cá nhân (IDP) hoặc nhu cầu năng lực của đơn vị.',
    bullets: [
      'Đối tượng: CBNV đã hoàn thành thử việc tại iKame',
      'Quy trình xét duyệt 3 cấp: Quản lý trực tiếp → GĐ Khối/Đơn vị → CHRO',
      'Đầu mối tư vấn & nộp hồ sơ: Trang Đinh (trangdth@ikameglobal.com)',
    ],
    image: FEED_MEDIA.peakviewCollab,
    caption: 'Đội ngũ iKamers trao đổi định hướng phát triển chuyên môn & IDP cùng đồng đội',
    ctaLabel: 'Xem chi tiết Chính sách Đào tạo',
    to: '/iwiki?article=w-mobility',
  },
  {
    id: 'mentors',
    label: 'Mentor’s Day',
    tag: 'Văn hoá dẫn đường',
    title: 'Mentor’s Day, Orientation 4 phần & iKame Unlocked',
    desc: 'Từ ngày đầu gia nhập luôn có Buddy & Mentor đồng hành qua khoá Orientation 4 phần, buổi kết nối iKame Unlocked và lễ tri ân Mentor’s Day hằng năm.',
    bullets: [
      'Orientation 4 phần + Quiz: Công ty · Đãi ngộ · Quy trình · Văn hoá',
      'Mentor’s Day 20/11 tại sân khấu tầng 9 Peak View tri ân Mentor & Trainer',
      'Nuôi dưỡng vòng tròn Grow Yourself – Grow Your Team – Grow iKame',
    ],
    image: FEED_MEDIA.mentorsStage,
    caption: 'Khoảnh khắc tri ân những người dẫn đường tận tâm tại sân khấu tầng 9 Peak View',
    ctaLabel: 'Xem lại album Mentor’s Day 2026',
    to: '/icom/events/ev-autumn-run',
  },
];

const TUITION_STEPS = [
  { num: '01', title: 'Đề xuất theo IDP', desc: 'Chọn khoá học gắn mục tiêu Grow Yourself & gửi Quản lý trực tiếp.' },
  { num: '02', title: 'GĐ Khối / Đơn vị', desc: 'Đánh giá mức độ phù hợp nhu cầu năng lực đơn vị & mức hỗ trợ 30%–100%.' },
  { num: '03', title: 'CHRO phê duyệt', desc: 'Hoàn tất duyệt tài trợ cùng L&D và áp dụng chia sẻ lại cho đội ngũ.' },
];

const COMMUNITY_LINKS = [
  {
    icon: Code2,
    title: 'AI & Vibe Coding Guild',
    sub: 'Cộng đồng Builders chia sẻ prompt thực chiến & xây mini-app đưa lên My iKame.',
    cta: 'Tham gia CLB AI',
    to: '/icom/clubs/club-ai',
  },
  {
    icon: BookOpen,
    title: 'Cẩm nang Learning Pioneer',
    sub: 'Cách tính điểm training, sharing, mentoring & viết bài iWiki chuẩn.',
    cta: 'Đọc trên iWiki',
    to: '/iwiki?article=w-idp-career',
  },
  {
    icon: Calendar,
    title: 'Lịch Sự kiện & Workshop',
    sub: 'Đăng ký 1 chạm các buổi Learn & Share, Talkshow và thêm thẳng vào Google Calendar.',
    cta: 'Mở Hub Sự kiện',
    to: '/icom/events',
  },
];

const LEARNING_AI_PROMPTS = [
  {
    label: 'Lịch đào tạo AI & Learn & Share sắp tới',
    prompt: 'Sắp tới công ty có chương trình đào tạo AI nào không?',
  },
  {
    label: 'Điều kiện tài trợ 30%–100% học phí khoá ngoài',
    prompt: 'Chính sách tài trợ học phí khóa bên ngoài của iKame thế nào?',
  },
  {
    label: 'Mốc điểm thưởng Learning Pioneer 2026',
    prompt: 'Mốc điểm thưởng Learning Pioneer 2026 là bao nhiêu?',
  },
];

export const LearningTopicView: React.FC = () => {
  const navigate = useNavigate();
  const [activeProgIdx, setActiveProgIdx] = useState(0);
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; caption: string } | null>(null);

  const activeProg = LEARNING_PROGRAMS[activeProgIdx];

  useEffect(() => {
    if (!zoomedPhoto) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedPhoto]);

  return (
    <div className="abx-wrap">
      {/* 1. Editorial Hero + Monumental Open Scale Strip */}
      <section className="abx-hero">
        <div className="abx-hero-top">
          <span className="abx-eyebrow">
            <GraduationCap size={15} style={{ color: 'var(--ikame-orange)' }} />
            <span>Grow Everyday · Học tập &amp; Phát triển tại iKame</span>
          </span>

          <h1 className="abx-hero-title">
            Học mỗi ngày để nâng tầm.
            <br />
            <span className="abx-accent">Chia sẻ để nhân rộng giá trị.</span>
          </h1>

          <p className="abx-hero-lead">
            Từ chuỗi thực chiến <strong>Learn &amp; Share Làm chủ AI</strong>, ghi nhận <strong>Learning Pioneer</strong> đến tài trợ <strong>30%–100% học phí</strong> — mọi bước trưởng thành của bạn đều có iKame đồng hành.
          </p>

          <div className="abx-center-actions" style={{ marginTop: 4 }}>
            <Link to="/icom/events" className="gp-btn-primary">
              Xem lịch Learn &amp; Share &amp; Sự kiện <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              className="gp-btn-outline"
              onClick={() => navigate(`/assistant?prompt=${encodeURIComponent('Chính sách tài trợ học phí và chương trình Learning Pioneer của iKame ra sao?')}`)}
            >
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Hỏi AI về tài trợ học phí
            </button>
          </div>
        </div>

        <figure
          className="abx-hero-stage"
          onClick={() =>
            setZoomedPhoto({
              src: FEED_MEDIA.aiWorkshop,
              caption: 'Learn & Share 2026 – Làm chủ AI: Từ tư duy đến thực chiến tại Peak View',
            })
          }
        >
          <img
            src={FEED_MEDIA.aiWorkshop}
            alt="iKamers mặc đồng phục iKame tham gia chuỗi Learn & Share Làm chủ AI tại Peak View"
            decoding="async"
          />
          <span className="abx-photo-pill">
            <Sparkles size={12} /> Learn &amp; Share 2026 · Làm chủ AI (09 &amp; 11/12)
          </span>
          <span className="abx-zoom-badge" aria-hidden="true">
            <Maximize2 size={14} />
          </span>
        </figure>

        <div className="abx-stats-strip" aria-label="Dấu ấn học tập tại iKame">
          {LEARNING_STATS.map((st) => (
            <div key={st.label} className="abx-stat-item">
              <div className="abx-stat-num tabular">{st.value}</div>
              <div className="abx-stat-label">{st.label}</div>
              <div className="abx-stat-sub">{st.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive 4 Programs Explorer */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">4 Trụ cột Học tập Thực chiến 2026</span>
          <h2 className="abx-heading">Học từ chuyên gia nội bộ, đồng đội và thế giới bên ngoài</h2>
          <p className="abx-sub">
            Không dừng ở lớp học lý thuyết — mọi chương trình tại iKame đều gắn liền thực hành công việc, dự án thực tế và văn hoá sẻ chia tri thức.
          </p>
        </div>

        <div className="abx-decade-rail" role="tablist" aria-label="4 chương trình học tập tại iKame">
          {LEARNING_PROGRAMS.map((prog, idx) => (
            <button
              key={prog.id}
              type="button"
              role="tab"
              aria-selected={activeProgIdx === idx}
              className={`abx-decade-tab ${activeProgIdx === idx ? 'active' : ''}`}
              onClick={() => setActiveProgIdx(idx)}
            >
              <span className="abx-decade-year">{prog.label}</span>
              <span className="abx-decade-short">{prog.tag}</span>
            </button>
          ))}
        </div>

        <div className="abx-decade-stage" role="tabpanel">
          <div className="abx-decade-copy">
            <span className="abx-floor-tag">
              <Award size={13} /> {activeProg.tag}
            </span>
            <h3 className="abx-decade-title">{activeProg.title}</h3>
            <p className="abx-decade-desc">{activeProg.desc}</p>
            <ul className="abx-check-list">
              {activeProg.bullets.map((b) => (
                <li key={b}>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: 6 }}>
              <Link to={activeProg.to} className="gp-btn-primary">
                {activeProg.ctaLabel} <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <figure
            className="abx-decade-photo"
            onClick={() => setZoomedPhoto({ src: activeProg.image, caption: activeProg.caption })}
          >
            <img src={activeProg.image} alt={activeProg.caption} loading="lazy" decoding="async" />
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>
        </div>
      </section>

      {/* 3. Learning Pioneer Milestones & 3-Step Tuition Approval */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Ghi nhận xứng đáng · Quy trình rõ ràng</span>
          <h2 className="abx-heading">Lộ trình Learning Pioneer &amp; Xin tài trợ học phí</h2>
        </div>

        <div className="abx-dual-cta">
          <article className="abx-cta-card warm">
            <span className="abx-cta-kicker">
              <TrendingUp size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
              Learning Pioneer 2026
            </span>
            <h3 className="abx-cta-title">Lan toả tri thức · Tích điểm nhận quà giá trị</h3>
            <div className="abx-milestone-pills">
              <div className="abx-milestone-box">
                <div className="abx-milestone-pts tabular">120 điểm</div>
                <div className="abx-milestone-reward">Quà 500.000đ</div>
              </div>
              <div className="abx-milestone-box highlight">
                <div className="abx-milestone-pts tabular">200 điểm</div>
                <div className="abx-milestone-reward">Quà 5.000.000đ</div>
              </div>
            </div>
            <p className="abx-cta-desc">
              Ghi nhận công khai trên Learning Board qua các hoạt động: <strong>Training · Sharing · Mentoring · Đúc kết bài viết trên iWiki</strong>.
            </p>
            <div className="abx-cta-actions">
              <Link to="/iwiki?article=w-idp-career" className="gp-btn-primary">
                Xem cách tích điểm <ArrowRight size={15} />
              </Link>
            </div>
          </article>

          <article className="abx-cta-card neutral">
            <span className="abx-cta-kicker">
              <Compass size={13} style={{ display: 'inline', verticalAlign: '-2px', marginRight: 5 }} />
              Tài trợ 30% – 100% học phí khoá ngoài
            </span>
            <h3 className="abx-cta-title">Quy trình xét duyệt minh bạch 3 bước</h3>
            <div className="abx-step-mini-list">
              {TUITION_STEPS.map((st) => (
                <div key={st.num} className="abx-step-mini-row">
                  <span className="abx-step-mini-num tabular">{st.num}</span>
                  <div>
                    <div className="abx-step-mini-title">{st.title}</div>
                    <div className="abx-step-mini-desc">{st.desc}</div>
                  </div>
                </div>
              ))}
            </div>
            <div className="abx-cta-actions">
              <Link to="/iwiki?article=w-mobility" className="gp-btn-outline">
                Đọc Chính sách Đào tạo <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        </div>

        <div className="abx-contact-note">
          Đầu mối Learning &amp; Development: <strong>Trang Đinh</strong> (trangdth@ikameglobal.com)
        </div>
      </section>

      {/* 4. Community & Resources Strip */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Đồng hành cùng cộng đồng</span>
          <h2 className="abx-heading">Bắt đầu hành trình Grow Everyday ngay hôm nay</h2>
        </div>

        <div className="abx-micro-pillars">
          {COMMUNITY_LINKS.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="abx-micro-card">
                <span className="abx-micro-ic">
                  <Icon size={17} />
                </span>
                <div className="abx-micro-body">
                  <div className="abx-micro-title">{item.title}</div>
                  <div className="abx-micro-sub">{item.sub}</div>
                  <Link to={item.to} className="abx-micro-link">
                    {item.cta} <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Compact Ask AI Strip */}
      <section className="abx-ai-strip">
        <div className="abx-ai-strip-top">
          <img src={ikameMascot} alt="" style={{ width: 34, height: 34, objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div className="abx-ai-strip-title">Bạn muốn tìm khoá đào tạo, lịch Learn &amp; Share hay hỏi về tài trợ học phí?</div>
            <div className="abx-ai-strip-sub">Chọn nhanh một câu hỏi để Trợ lý AI giải đáp kèm nguồn gốc từ L&amp;D trên iWiki.</div>
          </div>
        </div>

        <div className="abx-closing-chips">
          {LEARNING_AI_PROMPTS.map((item) => (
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
    </div>
  );
};
