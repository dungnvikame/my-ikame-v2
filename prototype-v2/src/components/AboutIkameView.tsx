import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Compass,
  Flame,
  Gamepad2,
  Globe2,
  GraduationCap,
  Heart,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Maximize2,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import ikameStageWallImg from '../assets/about/story-5.jpg';
import ikameGamesBoothImg from '../assets/about/ikame-games-booth.jpg';
import ikameAppsGoogleLabImg from '../assets/about/ikame-apps-google-lab.jpg';
import ikameGooglePlayStageImg from '../assets/about/ikame-google-play-stage.jpg';
import ikameTeamBuildImg from '../assets/about/story-4.jpg';
import ikameFireDayImg from '../assets/about/about-1.jpg';
import ikameMentorsDayImg from '../assets/about/mentors-day.jpg';
import ikamePhuQuocImg from '../assets/about/phu-quoc.jpg';
import ikameSummitTeamImg from '../assets/about/about-3.jpg';
import peakviewPantryImg from '../assets/about/peakview-pantry.jpg';
import peakviewGamesFloorImg from '../assets/about/peakview-games-floor.jpg';
import peakviewBoothsImg from '../assets/about/peakview-booths.jpg';
import peakviewMissionBarImg from '../assets/about/peakview-mission-bar.jpg';
import founderQuyetImg from '../assets/about/founders/nguyen-manh-quyet.jpg';
import founderNguyetImg from '../assets/about/founders/nguyen-thi-nguyet.jpg';
import founderNghiaImg from '../assets/about/founders/le-trung-nghia.jpg';
import founderTrongImg from '../assets/about/founders/tran-duc-trong.jpg';
import founderMinhTienImg from '../assets/about/founders/mai-minh-tien.jpg';
import founderManhTienImg from '../assets/about/founders/chu-manh-tien.jpg';
import founderAnhDucImg from '../assets/about/founders/nguyen-anh-duc.jpg';
import { useApp } from '../context/AppContext';

const IMPACT_STATS = [
  { value: '4+ tỷ', label: 'Lượt tải toàn cầu', sub: 'Top 5 Global · Top 1 Việt Nam' },
  { value: '98M+', label: 'Người dùng mỗi tháng', sub: 'Trải nghiệm sản phẩm iKame mỗi ngày' },
  { value: 'Top 2', label: 'Global Hybrid Game IAP', sub: 'Sensor Tower · 98+ sản phẩm' },
  { value: '2014', label: 'Hơn một thập kỷ bền bỉ', sub: 'Dấu ấn tại Vietnam Game Awards' },
];

const JOURNEY_MILESTONES = [
  {
    period: '2014',
    shortLabel: 'Khởi đầu',
    title: 'Khởi đầu từ những khát vọng lớn',
    desc: 'Một đội ngũ nhỏ tại Việt Nam chung niềm tin tạo ra những sản phẩm công nghệ vươn tầm quốc tế.',
    highlights: ['Thành lập tại Hà Nội', 'DNA sản phẩm toàn cầu'],
    image: peakviewBoothsImg,
    imageAlt: 'Đội ngũ iKamers thảo luận chiến lược sản phẩm tại văn phòng Peak View',
  },
  {
    period: '2018 – 2022',
    shortLabel: 'Top 1 Toàn cầu',
    title: 'Top 1 Toàn Cầu về lượt tải xuống',
    desc: 'Phát triển song hành iKame Games & iKame Apps; cuối 2022 vươn lên Top 1 Global Publisher về lượt tải và mở rộng hợp tác chiến lược toàn cầu.',
    highlights: ['Top 1 Global Downloads', 'Car Race 3D · 200M+', 'Farm City'],
    image: ikameGooglePlayStageImg,
    imageAlt: 'Ban Lãnh đạo iKame cùng đối tác Google Play tại sân khấu Peak View',
  },
  {
    period: '2023 – 2025',
    shortLabel: 'Top 2 Hybrid IAP',
    title: 'Bứt phá Hybrid Game & Top 2 IAP toàn cầu',
    desc: 'Ghi dấu ấn với Screwdom 3D (Top 1 IAP Game Việt, Top 2 All Games tại Mỹ), Bus Out (30M+) và rực rỡ tại Vietnam GameVerse 2025.',
    highlights: ['Screwdom 3D · Top 2 US', 'Bus Out · 30M+', 'Vietnam GameVerse 2025'],
    image: ikameGamesBoothImg,
    imageAlt: 'Gian hàng chính thức của iKame Games với Screwdom, Bus Out, Wood Away tại Vietnam GameVerse 2025',
  },
  {
    period: '2026+',
    shortLabel: 'Kỷ nguyên AI',
    title: 'Hệ sinh thái Công nghệ & Kỷ nguyên AI',
    desc: 'Vượt mốc 4 tỷ lượt tải toàn cầu, mở rộng 4 tầng văn phòng Peak View và tiên phong ứng dụng AI vào mọi sản phẩm.',
    highlights: ['4+ tỷ lượt tải', '4 tầng Peak View', 'AI-First Ecosystem'],
    image: ikameStageWallImg,
    imageAlt: 'Không gian sân khấu mang biểu tượng Ngọn lửa iKame tại Peak View',
  },
];

const CORE_VALUES = [
  {
    id: 'fire',
    num: '01',
    vi: 'Ngọn lửa chung',
    en: 'On Fire Together',
    icon: Flame,
    desc: 'Mỗi iKamer là một phần của ngọn lửa lớn — cùng nhau hướng về mục tiêu chung và hành động quyết liệt để chinh phục.',
    room: 'Phòng họp Passion · Tầng 10',
  },
  {
    id: 'think-big',
    num: '02',
    vi: 'Nghĩ lớn',
    en: 'Think Big',
    icon: Rocket,
    desc: 'Lấy cảm hứng từ những mục tiêu lớn đầy thách thức (BHAGs) — bước ra khỏi vùng an toàn, đặt tiêu chuẩn cao và dám thử sai.',
    room: 'Phòng họp Think Big · Tầng 10',
  },
  {
    id: 'innovation',
    num: '03',
    vi: 'Sáng tạo – Cải tiến',
    en: 'Innovation',
    icon: Lightbulb,
    desc: 'Đổi mới mỗi ngày để tạo ra lợi thế cạnh tranh bền vững và mang đến trải nghiệm thú vị, khác biệt cho hàng tỷ người dùng.',
    room: 'Phòng họp Innovation · Tầng 19',
  },
  {
    id: 'autonomy',
    num: '04',
    vi: 'Trao quyền – Tự chủ',
    en: 'Autonomy',
    icon: Compass,
    desc: 'Được trao quyền để làm chủ mọi hành động, chủ động tìm kiếm ý tưởng và nguồn lực để giải quyết bài toán đến cùng.',
    room: 'Autonomy Space · Tầng 9',
  },
  {
    id: 'respect',
    num: '05',
    vi: 'Tôn trọng',
    en: 'Respect',
    icon: HeartHandshake,
    desc: 'Con người là tài sản quý giá nhất — nơi mỗi iKamer được tôn trọng, tự do đề xuất ý tưởng và được tưởng thưởng xứng đáng.',
    room: 'Recognition Booth · Tầng 9',
  },
  {
    id: 'level-up',
    num: '06',
    vi: 'Khát khao Nâng tầm',
    en: 'Level-up · Grow Everyday',
    icon: TrendingUp,
    desc: 'Mỗi ngày là một bước tiến mới, mỗi khó khăn là một cơ hội để trưởng thành theo tinh thần Grow Yourself – Grow Your Team – Grow iKame.',
    room: 'Level Up & Grow Everyday · Tầng 20',
  },
];

const CULTURE_MICRO_PILLARS = [
  {
    icon: ShieldCheck,
    title: '70% WHAT · 30% HOW',
    sub: 'Đánh giá minh bạch theo tác động thực tế và 6 giá trị cốt lõi.',
    actionLabel: 'Xem mục tiêu My EKS',
    to: '/igoal/my-eks',
  },
  {
    icon: GraduationCap,
    title: 'Grow Everyday',
    sub: 'Learning Pioneer, Mentor’s Day & tài trợ đến 100% học phí.',
    actionLabel: 'Khám phá tri thức iWiki',
    to: '/iwiki',
  },
  {
    icon: Heart,
    title: 'Chăm lo trọn vẹn',
    sub: 'Bảo hiểm cao cấp, Company Trip Phú Quốc & 6 CLB sôi nổi.',
    actionLabel: 'Tham gia 6 Câu lạc bộ',
    to: '/icom/clubs',
  },
];

const GALLERY_TOP = [
  {
    src: ikameTeamBuildImg,
    alt: 'Tập thể iKamers rực rỡ sắc cam trong hoạt động gắn kết',
    caption: 'Sắc cam nhiệt huyết của tập thể iKamers trong hoạt động gắn kết',
  },
  {
    src: ikameFireDayImg,
    alt: 'iKamers rực rỡ tinh thần Fire Day',
    caption: 'iKame Fire Day — cháy hết mình cùng đồng đội',
  },
];

const GALLERY_BOTTOM = [
  {
    src: ikameSummitTeamImg,
    alt: 'Đội ngũ iKame tại hội nghị đối tác công nghệ quốc tế',
    caption: 'Đồng hành cùng các đối tác công nghệ hàng đầu thế giới',
  },
  {
    src: ikameMentorsDayImg,
    alt: 'iKame Mentor’s Day tại sân khấu tầng 9',
    caption: 'Mentor’s Day tại sân khấu tầng 9 — tri ân những người dẫn đường',
  },
  {
    src: ikamePhuQuocImg,
    alt: 'Đại gia đình iKame trong chuyến Company Trip Phú Quốc',
    caption: 'Company Trip Phú Quốc gắn kết đại gia đình iKame',
  },
];

const PEAK_VIEW_FLOORS = [
  {
    floor: 'Tầng 9',
    badge: 'Nhịp đập cộng đồng',
    spaces: 'Sân khấu iKame · Pantry & Khu giao lưu',
    note: 'Tâm điểm của Mentor’s Day, iKame Connect, iKame Unlocked và quầy Pantry sắc cam luôn rộn ràng tiếng cười.',
    rooms: ['Creative Space (15 chỗ)', 'Autonomy Space (40 chỗ)', 'Recognition Booth - Yellow (4 chỗ)'],
    image: peakviewPantryImg,
    imageCaption: 'Không gian Pantry sắc cam & khu giao lưu tầng 9 Peak View',
  },
  {
    floor: 'Tầng 10',
    badge: 'Thư viện & Giải trí',
    spaces: 'Thư viện iKame · Khu iKame Games',
    note: 'Không gian mở truyền cảm hứng “Make It Happen” cùng góc đọc sách, thư giãn giữa giờ và các buổi workshop nhóm.',
    rooms: ['Passion (10 chỗ)', 'Think Big (30 chỗ)'],
    image: peakviewGamesFloorImg,
    imageCaption: 'Không gian sáng tạo mở & dấu ấn sản phẩm iKame Games tại tầng 10 Peak View',
  },
  {
    floor: 'Tầng 19',
    badge: 'Không gian sáng tạo',
    spaces: 'Khu làm việc mở · Góc thảo luận nhanh',
    note: 'Tầm nhìn thoáng rộng toàn cảnh hồ Hoàng Cầu cùng các booth thảo luận sắc cam–vàng đầy năng lượng cho các đội ngũ sản phẩm.',
    rooms: ['Innovation (12 chỗ)'],
    image: peakviewBoothsImg,
    imageCaption: 'Khu làm việc thoáng nắng & các booth thảo luận nhóm tại Peak View',
  },
  {
    floor: 'Tầng 20',
    badge: 'Không gian mở rộng',
    spaces: 'Khu làm việc hiện đại · Phòng họp lớn',
    note: 'Không gian mở rộng hiện đại cùng quầy cà phê thư giãn và hai phòng họp lớn cho review sản phẩm, đào tạo chuyên môn.',
    rooms: ['Grow Everyday (24 chỗ)', 'Level Up (28 chỗ)'],
    image: peakviewMissionBarImg,
    imageCaption: 'Góc trò chuyện bên quầy bar cà phê & bức tường Sứ mệnh tại văn phòng iKame',
  },
];

const FOUNDERS_TEAM = [
  { name: 'Nguyễn Mạnh Quyết', role: 'CEO & Co-Founder iKame Global', photo: founderQuyetImg },
  { name: 'Nguyễn Thị Nguyệt', role: 'CHRO & Founder iKame Global', photo: founderNguyetImg },
  { name: 'Lê Trung Nghĩa', role: 'CTO & Founder iKame Global', photo: founderNghiaImg },
  { name: 'Trần Đức Trọng', role: 'CEO iKame Applications · Founder', photo: founderTrongImg },
  { name: 'Mai Minh Tiến', role: 'CMO iKame Applications · Founder', photo: founderMinhTienImg },
  { name: 'Chu Mạnh Tiến', role: 'CPO iKame Games · Founder', photo: founderManhTienImg },
  { name: 'Nguyễn Anh Đức', role: 'Monetization Lead · Founder', photo: founderAnhDucImg },
];

const ABOUT_AI_PROMPTS = [
  {
    label: 'Đánh giá iKameHOW hoạt động thế nào?',
    prompt: '6 Giá trị cốt lõi của iKame được áp dụng trong đánh giá iKameHOW thế nào?',
  },
  {
    label: 'Lộ trình 60 ngày cho thành viên mới',
    prompt: 'Thành viên mới gia nhập iKame sẽ trải qua những cột mốc gì trong 60 ngày đầu?',
  },
  {
    label: 'Chính sách tài trợ 100% học phí',
    prompt: 'Chính sách tài trợ học phí và chương trình Learning Pioneer của iKame ra sao?',
  },
];

export const AboutIkameView: React.FC = () => {
  const navigate = useNavigate();
  const { switchLens, phaseFlags } = useApp();

  const [activeMilestoneIdx, setActiveMilestoneIdx] = useState<number>(3);
  const [selectedValueId, setSelectedValueId] = useState<string>(CORE_VALUES[0].id);
  const [activeFloorIdx, setActiveFloorIdx] = useState<number>(0);
  const [zoomedPhoto, setZoomedPhoto] = useState<{ src: string; caption: string } | null>(null);

  const activeMilestone = JOURNEY_MILESTONES[activeMilestoneIdx];
  const activeValue = CORE_VALUES.find((v) => v.id === selectedValueId) ?? CORE_VALUES[0];
  const ActiveValueIcon = activeValue.icon;
  const activeFloor = PEAK_VIEW_FLOORS[activeFloorIdx];

  useEffect(() => {
    if (!zoomedPhoto) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomedPhoto]);

  return (
    <div className="abx-wrap">
      {/* 1. Cinematic Editorial Hero + Monumental Open Scale Strip */}
      <section className="abx-hero">
        <div className="abx-hero-top">
          <span className="abx-eyebrow">
            <img src={ikameMascot} alt="" style={{ width: 17, height: 17, objectFit: 'contain' }} />
            <span>iKame Global · Grow Yourself – Grow Your Team – Grow iKame</span>
          </span>

          <h1 className="abx-hero-title">
            Từ Việt Nam vươn ra thế giới.
            <br />
            <span className="abx-accent">Bằng Ngọn lửa chung iKame.</span>
          </h1>

          <p className="abx-hero-lead">
            Hơn một thập kỷ kiên định với <strong>Tầm nhìn Công nghệ</strong> và <strong>Sứ mệnh</strong> mang đến những trải nghiệm khác biệt cho hàng tỷ người dùng toàn cầu.
          </p>
        </div>

        <figure
          className="abx-hero-stage"
          onClick={() =>
            setZoomedPhoto({
              src: ikameStageWallImg,
              caption: 'Không gian sân khấu mang biểu tượng Ngọn lửa iKame tại Peak View, Hà Nội',
            })
          }
        >
          <img
            src={ikameStageWallImg}
            alt="Không gian sân khấu mang biểu tượng Ngọn lửa iKame tại văn phòng Peak View"
            decoding="async"
          />
          <span className="abx-photo-pill">
            <MapPin size={12} /> Peak View · 36 Hoàng Cầu, Hà Nội
          </span>
          <span className="abx-zoom-badge" aria-hidden="true">
            <Maximize2 size={14} />
          </span>
        </figure>

        <div className="abx-stats-strip" aria-label="Những dấu ấn của iKame Global">
          {IMPACT_STATS.map((st) => (
            <div key={st.label} className="abx-stat-item">
              <div className="abx-stat-num tabular">{st.value}</div>
              <div className="abx-stat-label">{st.label}</div>
              <div className="abx-stat-sub">{st.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Tầm nhìn & Sứ mệnh + Visual 2-Up Business Pillars */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Tầm nhìn &amp; Sứ mệnh</span>
          <h2 className="abx-heading">Kim chỉ nam cho mọi sản phẩm và quyết định</h2>
        </div>

        <div className="abx-manifesto">
          <div className="abx-manifesto-col vision">
            <span className="abx-manifesto-tag">
              <Globe2 size={14} /> Tầm nhìn · Vision
            </span>
            <blockquote className="abx-manifesto-quote">
              “Trở thành tập đoàn Công nghệ số 1 Việt Nam, vươn tầm thế giới.”
            </blockquote>
            <p className="abx-manifesto-note">
              Vượt ra khỏi Mobile Game &amp; Mobile App để kiến tạo Hệ sinh thái Công nghệ đa mảng, ghi dấu ấn tại Việt Nam và quốc tế.
            </p>
          </div>

          <div className="abx-manifesto-col">
            <span className="abx-manifesto-tag">
              <Flame size={14} /> Sứ mệnh · Mission
            </span>
            <blockquote className="abx-manifesto-quote">
              “Tạo ra những sản phẩm Chất lượng – Khác biệt – Ghi dấu ấn, đem lại trải nghiệm thú vị cho hàng tỷ người dùng và doanh nghiệp trên thế giới.”
            </blockquote>
            <p className="abx-manifesto-note">
              Mỗi sản phẩm iKame đều được đầu tư bài bản về chất lượng và tối ưu trải nghiệm để tạo giá trị khác biệt bền vững.
            </p>
          </div>
        </div>

        <div className="abx-pillars-grid">
          <article className="abx-pillar-card">
            <div
              className="abx-pillar-media"
              onClick={() =>
                setZoomedPhoto({
                  src: ikameGamesBoothImg,
                  caption: 'iKame Games tại Vietnam GameVerse 2025 — Screwdom, Bus Out, Wood Away',
                })
              }
            >
              <img
                src={ikameGamesBoothImg}
                alt="Gian hàng iKame Games trưng bày Screwdom, Bus Out và Wood Away tại Vietnam GameVerse 2025"
                loading="lazy"
                decoding="async"
              />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </div>
            <div className="abx-pillar-body">
              <div className="abx-pillar-head">
                <span className="abx-pillar-icon">
                  <Gamepad2 size={18} />
                </span>
                <h3 className="abx-pillar-title">iKame Games · Dấu ấn trên bảng xếp hạng toàn cầu</h3>
              </div>
              <p className="abx-pillar-desc">
                Vận hành hơn 100 tựa game sáng tạo, từng đạt Top 1 Toàn Cầu về lượt tải và giữ vị thế Top 2 Global Hybrid Game IAP.
              </p>
              <div className="abx-chip-row">
                <span className="abx-chip accent">Top 1 Lượt tải toàn cầu</span>
                <span className="abx-chip">Screwdom 3D</span>
                <span className="abx-chip">Car Race 3D · 200M+</span>
                <span className="abx-chip">Bus Out · 30M+</span>
              </div>
            </div>
          </article>

          <article className="abx-pillar-card">
            <div
              className="abx-pillar-media"
              onClick={() =>
                setZoomedPhoto({
                  src: ikameAppsGoogleLabImg,
                  caption: 'iKame × Google The Lab — Top 5 Global App Downloads & Ứng dụng AI',
                })
              }
            >
              <img
                src={ikameAppsGoogleLabImg}
                alt="iKame Apps đồng hành cùng Google The Lab với thành tích Top 5 lượt tải ứng dụng toàn cầu"
                loading="lazy"
                decoding="async"
              />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </div>
            <div className="abx-pillar-body">
              <div className="abx-pillar-head">
                <span className="abx-pillar-icon">
                  <Award size={18} />
                </span>
                <h3 className="abx-pillar-title">iKame Apps · Chạm tới đời sống hằng ngày</h3>
              </div>
              <p className="abx-pillar-desc">
                Hệ sinh thái ứng dụng tiện ích &amp; AI phục vụ hàng chục triệu người dùng quốc tế mỗi tháng, mở rộng sang công nghệ đa lĩnh vực.
              </p>
              <div className="abx-chip-row">
                <span className="abx-chip accent">AI-First</span>
                <span className="abx-chip">98+ Sản phẩm</span>
                <span className="abx-chip">Hệ sinh thái đa mảng</span>
              </div>
              <Link to="/apps" className="abx-inline-cta" style={{ marginTop: 'auto', paddingTop: 6 }}>
                Khám phá Hệ sinh thái Ứng dụng nội bộ <ArrowRight size={14} />
              </Link>
            </div>
          </article>
        </div>
      </section>

      {/* 3. Hành trình phát triển (Interactive Decade Scrubber) */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Hành trình phát triển</span>
          <h2 className="abx-heading">Hơn một thập kỷ bền bỉ nghĩ lớn và chinh phục</h2>
          <p className="abx-sub">
            Từ những thành công đầu tiên đến những lần vấp ngã rồi đứng dậy mạnh mẽ hơn — mỗi cột mốc của iKame đều mang dấu ấn của tinh thần không bỏ cuộc.
          </p>
        </div>

        <div className="abx-decade-rail" role="tablist" aria-label="Các cột mốc của iKame">
          {JOURNEY_MILESTONES.map((m, idx) => (
            <button
              key={m.period}
              type="button"
              role="tab"
              aria-selected={activeMilestoneIdx === idx}
              className={`abx-decade-tab ${activeMilestoneIdx === idx ? 'active' : ''}`}
              onClick={() => setActiveMilestoneIdx(idx)}
            >
              <span className="abx-decade-year tabular">{m.period}</span>
              <span className="abx-decade-short">{m.shortLabel}</span>
            </button>
          ))}
        </div>

        <div className="abx-decade-stage" role="tabpanel">
          <div className="abx-decade-copy">
            <div className="abx-decade-big-year tabular">{activeMilestone.period}</div>
            <h3 className="abx-decade-title">{activeMilestone.title}</h3>
            <p className="abx-decade-desc">{activeMilestone.desc}</p>
            <div className="abx-chip-row">
              {activeMilestone.highlights.map((h) => (
                <span key={h} className="abx-chip accent">
                  {h}
                </span>
              ))}
            </div>
            <div className="abx-decade-nav">
              <button
                type="button"
                className="abx-icon-btn"
                aria-label="Cột mốc trước"
                disabled={activeMilestoneIdx === 0}
                onClick={() => setActiveMilestoneIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="abx-icon-btn"
                aria-label="Cột mốc tiếp theo"
                disabled={activeMilestoneIdx === JOURNEY_MILESTONES.length - 1}
                onClick={() => setActiveMilestoneIdx((i) => Math.min(JOURNEY_MILESTONES.length - 1, i + 1))}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>

          <figure
            className="abx-decade-photo"
            onClick={() =>
              setZoomedPhoto({
                src: activeMilestone.image,
                caption: `${activeMilestone.period} — ${activeMilestone.title}`,
              })
            }
          >
            <img src={activeMilestone.image} alt={activeMilestone.imageAlt} loading="lazy" decoding="async" />
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>
        </div>
      </section>

      {/* 4. 6 Giá trị cốt lõi của iKame (Progressive Disclosure Master-Detail) */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Bản sắc người iKame · iKameHOW</span>
          <h2 className="abx-heading">6 Giá trị cốt lõi của iKame</h2>
          <p className="abx-sub">
            Chính 6 giá trị này đã tạo nên nền tảng văn hoá bền vững, giúp iKamers đồng lòng vượt qua thử thách — và cũng là tên gọi thân quen của những phòng họp tại Peak View mỗi ngày.
          </p>
        </div>

        <div className="abx-values-split">
          <div className="abx-value-nav" role="tablist" aria-label="6 Giá trị cốt lõi của iKame">
            {CORE_VALUES.map((val) => {
              const Icon = val.icon;
              const isActive = val.id === activeValue.id;
              return (
                <button
                  key={val.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`abx-value-row ${isActive ? 'active' : ''}`}
                  onClick={() => setSelectedValueId(val.id)}
                >
                  <span className="abx-value-num tabular">{val.num}</span>
                  <span className="abx-value-row-ic">
                    <Icon size={16} />
                  </span>
                  <span className="abx-value-row-text">
                    <span className="abx-value-row-vi">{val.vi}</span>
                    <span className="abx-value-row-en">{val.en}</span>
                  </span>
                  <ArrowRight size={15} className="abx-value-arrow" />
                </button>
              );
            })}
          </div>

          <article className="abx-value-spotlight" role="tabpanel">
            <span className="abx-value-watermark tabular" aria-hidden="true">
              {activeValue.num}
            </span>

            <div className="abx-value-spot-top">
              <span className="abx-value-spot-orb">
                <ActiveValueIcon size={24} />
              </span>
              <div>
                <div className="abx-value-spot-en">{activeValue.en}</div>
                <h3 className="abx-value-spot-title">{activeValue.vi}</h3>
              </div>
              <p className="abx-value-spot-desc">{activeValue.desc}</p>
            </div>

            <div className="abx-value-foot">
              <Link to="/calendar?action=book-room" className="abx-value-room-link">
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Building2 size={15} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  <span>{activeValue.room}</span>
                </span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--ikame-orange)' }}>
                  Đặt phòng <ArrowRight size={14} />
                </span>
              </Link>

              <div className="abx-value-sublinks">
                <Link to="/icom/feed" className="abx-micro-link" style={{ marginTop: 0 }}>
                  {phaseFlags.hasKudos ? 'Gửi Kudos lan toả giá trị này' : 'Khám phá bản tin iNews'} <ArrowRight size={13} />
                </Link>
                {phaseFlags.hasAiAssistant && (
                  <Link
                    to={`/assistant?prompt=${encodeURIComponent(`Giá trị "${activeValue.vi}" (${activeValue.en}) thể hiện thế nào trong đánh giá iKameHOW?`)}`}
                    className="abx-micro-link"
                    style={{ marginTop: 0, color: 'var(--text-secondary)' }}
                  >
                    <Sparkles size={12} style={{ color: 'var(--ikame-orange)' }} /> Hỏi AI về giá trị này
                  </Link>
                )}
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* 5. Cuộc sống iKame — Micro-Pillars with Subtle CTAs + Photo Magazine */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Cuộc sống iKame · Con người là tài sản quý giá nhất</span>
          <h2 className="abx-heading">Nơi mỗi iKamer được tôn trọng, trao quyền và trưởng thành</h2>
          <p className="abx-sub">
            Mỗi ngày là một bước tiến mới, mỗi thử thách là một cơ hội để lớn lên — cùng nhau phát triển bền vững theo tinh thần <strong>Grow Yourself – Grow Your Team – Grow iKame</strong>.
          </p>
        </div>

        <div className="abx-micro-pillars">
          {CULTURE_MICRO_PILLARS.map((item) => {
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
                    {item.actionLabel} <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="abx-gallery">
          <div className="abx-gallery-row-top">
            {GALLERY_TOP.map((photo) => (
              <figure
                key={photo.caption}
                className="abx-gallery-card"
                title={photo.caption}
                onClick={() => setZoomedPhoto({ src: photo.src, caption: photo.caption })}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                <span className="abx-zoom-badge" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </figure>
            ))}
          </div>

          <div className="abx-gallery-row-bot">
            {GALLERY_BOTTOM.map((photo) => (
              <figure
                key={photo.caption}
                className="abx-gallery-card"
                title={photo.caption}
                onClick={() => setZoomedPhoto({ src: photo.src, caption: photo.caption })}
              >
                <img src={photo.src} alt={photo.alt} loading="lazy" decoding="async" />
                <span className="abx-zoom-badge" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Ban Lãnh đạo & Đội ngũ Sáng lập (Official Portraits from ikameglobal.com) */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Ban Lãnh đạo &amp; Đội ngũ Sáng lập</span>
          <h2 className="abx-heading">Những người đặt nền móng và giữ lửa cho iKame</h2>
        </div>

        <div className="abx-founders-grid">
          {FOUNDERS_TEAM.map((leader) => (
            <article key={leader.name} className="abx-founder-card">
              <div className="abx-founder-photo">
                <img
                  src={leader.photo}
                  alt={`${leader.name} — ${leader.role}`}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="abx-founder-meta">
                <div className="abx-founder-name">{leader.name}</div>
                <div className="abx-founder-role">{leader.role}</div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 7. Ngôi nhà chung Peak View (Visual 4-Floor Office Showcase) */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">
            <MapPin size={13} /> Tòa nhà Peak View · 36 Hoàng Cầu, Đống Đa, Hà Nội
          </span>
          <h2 className="abx-heading">Ngôi nhà chung mang đậm dấu ấn văn hoá iKame</h2>
          <p className="abx-sub">
            Mỗi tầng tại Peak View đều gắn với một nhịp sống quen thuộc — từ sân khấu tầng 9, thư viện tầng 10 đến 8 phòng họp mang tên chính những giá trị cốt lõi của công ty.
          </p>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div className="abx-floor-pills" role="tablist" aria-label="Chọn tầng văn phòng Peak View">
            {PEAK_VIEW_FLOORS.map((f, idx) => (
              <button
                key={f.floor}
                type="button"
                role="tab"
                aria-selected={activeFloorIdx === idx}
                className={`abx-floor-pill ${activeFloorIdx === idx ? 'active' : ''}`}
                onClick={() => setActiveFloorIdx(idx)}
              >
                {f.floor}
              </button>
            ))}
          </div>
        </div>

        <div className="abx-floor-stage" role="tabpanel">
          <figure
            className="abx-floor-photo"
            onClick={() =>
              setZoomedPhoto({
                src: activeFloor.image,
                caption: activeFloor.imageCaption,
              })
            }
          >
            <img
              src={activeFloor.image}
              alt={activeFloor.imageCaption}
              loading="lazy"
              decoding="async"
            />
            <span className="abx-photo-pill">
              <Building2 size={12} /> Peak View · {activeFloor.floor}
            </span>
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>

          <div className="abx-floor-details">
            <div className="abx-floor-info">
              <span className="abx-floor-tag">
                <Building2 size={13} /> {activeFloor.floor} · {activeFloor.badge}
              </span>
              <h3 className="abx-floor-title">{activeFloor.spaces}</h3>
              <p className="abx-floor-sub">{activeFloor.note}</p>
            </div>

            <div className="abx-floor-rooms-box">
              <span className="abx-floor-rooms-label">Phòng họp tại {activeFloor.floor} · Bấm để đặt nhanh</span>
              <div className="abx-room-grid">
                {activeFloor.rooms.map((room) => (
                  <Link key={room} to="/calendar?action=book-room" className="abx-room-chip">
                    <span>{room}</span>
                    <ArrowRight size={13} style={{ opacity: 0.65 }} />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Floor Real Office Photo Strip */}
        <div className="abx-office-thumbs" aria-label="Hình ảnh 4 tầng văn phòng Peak View">
          {PEAK_VIEW_FLOORS.map((f, idx) => (
            <button
              key={f.floor}
              type="button"
              className={`abx-office-thumb ${activeFloorIdx === idx ? 'active' : ''}`}
              onClick={() => setActiveFloorIdx(idx)}
              aria-label={`Xem không gian ${f.floor} Peak View`}
            >
              <img src={f.image} alt={f.imageCaption} loading="lazy" decoding="async" />
              <span className="abx-office-thumb-label">{f.floor} · {f.badge}</span>
            </button>
          ))}
        </div>

        <div className="abx-center-actions">
          <Link to="/calendar?action=book-room" className="gp-btn-outline">
            <Calendar size={14} /> Đặt phòng họp Peak View
          </Link>
          <Link to="/iwiki?article=w-apps-launch" className="gp-btn-outline">
            <BookOpen size={14} /> Xem sổ tay &amp; quy định văn phòng
          </Link>
        </div>
      </section>

      {/* 8. Dual Inspiring Call-to-Action (Cho người mới & Cho mọi iKamer) */}
      <section className="abx-dual-cta">
        <article className="abx-cta-card warm">
          <span className="abx-cta-kicker">Dành cho thành viên mới</span>
          <h3 className="abx-cta-title">Chào mừng bạn đến với đại gia đình iKame!</h3>
          <p className="abx-cta-desc">
            Khám phá Hành trình hội nhập 60 ngày, khoá Orientation 4 phần, buổi kết nối <strong>iKame Unlocked</strong> và người Buddy luôn sẵn sàng đồng hành cùng bạn từ ngày đầu tiên.
          </p>
          <div className="abx-cta-actions">
            <button
              type="button"
              className="gp-btn-primary"
              onClick={() => {
                switchLens('ikamer_new');
                navigate('/onboarding');
              }}
            >
              Mở Hành trình 60 ngày <ArrowRight size={15} />
            </button>
            <Link to="/iwiki?article=w-onboarding" className="gp-btn-outline">
              Cẩm nang Newbie
            </Link>
          </div>
        </article>

        <article className="abx-cta-card neutral">
          <span className="abx-cta-kicker">Dành cho mọi iKamer</span>
          <h3 className="abx-cta-title">Cùng nhau giữ lửa và viết tiếp hành trình iKame</h3>
          <p className="abx-cta-desc">
            {phaseFlags.hasKudos
              ? 'Gửi một lời cảm ơn Kudos cho đồng đội vừa hỗ trợ bạn, chia sẻ bài học hay lên iWiki hoặc tham gia một câu lạc bộ để mỗi ngày tại iKame thêm ý nghĩa.'
              : 'Cập nhật bản tin nội bộ, chia sẻ khoảnh khắc đội ngũ hoặc đăng ký các sự kiện gắn kết để mỗi ngày tại iKame thêm ý nghĩa.'}
          </p>
          <div className="abx-cta-actions">
            <Link to="/icom/feed" className="gp-btn-primary">
              {phaseFlags.hasKudos ? 'Gửi Kudos trên iNews' : 'Mở bản tin iNews'} <ArrowRight size={15} />
            </Link>
            {phaseFlags.hasComOps && (
              <Link to="/icom/clubs" className="gp-btn-outline">
                Khám phá 6 Câu lạc bộ
              </Link>
            )}
          </div>
        </article>
      </section>

      {/* 9. Compact Ask AI Strip */}
      <section className="abx-ai-strip">
        <div className="abx-ai-strip-top">
          <img src={ikameMascot} alt="" style={{ width: 34, height: 34, objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div className="abx-ai-strip-title">
              Bạn muốn tìm hiểu thêm về văn hoá, lộ trình phát triển hay phúc lợi tại iKame?
            </div>
            <div className="abx-ai-strip-sub">
              Chọn nhanh một câu hỏi để Trợ lý AI giải đáp kèm tài liệu gốc trên iWiki.
            </div>
          </div>
        </div>

        <div className="abx-closing-chips">
          {ABOUT_AI_PROMPTS.map((item) => (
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

      {/* Photo Lightbox */}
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
              <button
                type="button"
                className="abx-lightbox-close"
                aria-label="Đóng ảnh"
                onClick={() => setZoomedPhoto(null)}
              >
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
