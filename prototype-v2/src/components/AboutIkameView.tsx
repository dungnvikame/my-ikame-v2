import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  Flame,
  Gamepad2,
  Globe2,
  GraduationCap,
  Heart,
  HeartHandshake,
  Lightbulb,
  MapPin,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import ikameStageWallImg from '../assets/about/story-5.jpg';
import ikameGooglePlayImg from '../assets/about/about-4.jpg';
import ikameTeamBuildImg from '../assets/about/story-4.jpg';
import ikameFireDayImg from '../assets/about/about-1.jpg';
import ikameWorkTeamImg from '../assets/about/story-6.jpg';
import ikameMentorsDayImg from '../assets/about/mentors-day.jpg';
import ikamePhuQuocImg from '../assets/about/phu-quoc.jpg';
import ikameSummitTeamImg from '../assets/about/about-3.jpg';
import { useApp } from '../context/AppContext';

const IMPACT_STATS = [
  {
    value: '4+ tỷ',
    label: 'Lượt tải toàn cầu',
    note: 'Top 5 Global Publisher & Top 1 tại Việt Nam trên thị trường quốc tế',
  },
  {
    value: '98M+',
    label: 'Người dùng mỗi tháng',
    note: 'Hàng chục triệu người dùng toàn cầu trải nghiệm sản phẩm iKame mỗi ngày',
  },
  {
    value: 'Top 2',
    label: 'Global Hybrid Game IAP',
    note: 'Xếp hạng theo doanh thu IAP toàn cầu (Sensor Tower) với hơn 98 sản phẩm',
  },
  {
    value: '2014',
    label: 'Hơn một thập kỷ bền bỉ',
    note: 'Từ một đội ngũ nhỏ tại Việt Nam đến dấu ấn rực rỡ tại Vietnam Game Awards',
  },
];

const JOURNEY_MILESTONES = [
  {
    period: '2014',
    title: 'Khởi đầu từ những khát vọng lớn',
    desc: 'iKame khởi đầu tại Việt Nam với một đội ngũ nhỏ nhưng chung niềm tin tạo ra các sản phẩm công nghệ vươn tầm quốc tế.',
  },
  {
    period: '2018 – 2022',
    title: 'Top 1 Toàn Cầu về lượt tải xuống',
    desc: 'Phát triển song hành hai mũi nhọn iKame Games và iKame Apps; cuối năm 2022, iKame Games vươn lên vị trí Top 1 Toàn Cầu về lượt tải với Car Race 3D (200M+), Farm City…',
  },
  {
    period: '2023 – 2025',
    title: 'Bứt phá Hybrid Game & Top 2 IAP toàn cầu',
    desc: 'Ghi dấu ấn với Screwdom 3D (Top 1 IAP Game Việt, Top 2 All Games tại Mỹ), Bus Out (30M+ người dùng), Wood Screw Puzzle — liên tiếp được vinh danh tại Vietnam Game Awards.',
  },
  {
    period: '2026+',
    title: 'Hệ sinh thái Công nghệ & Kỷ nguyên AI',
    desc: 'Vượt mốc 4 tỷ lượt tải toàn cầu, mở rộng không gian tại 4 tầng Peak View, tiên phong ứng dụng AI vào sản phẩm và phát triển hệ sinh thái nội bộ đồng bộ.',
  },
];

const CORE_VALUES = [
  {
    id: 'fire',
    num: '01',
    vi: 'Ngọn lửa chung',
    en: 'On Fire Together',
    icon: Flame,
    desc: 'Dấu ấn văn hoá của iKame chính là Ngọn Lửa Chung — biểu tượng sống động của tinh thần iKamers, nơi mỗi thành viên đều là một phần của ngọn lửa lớn, cùng nhau hướng về mục tiêu chung và hành động quyết liệt để chinh phục mục tiêu ấy.',
  },
  {
    id: 'think-big',
    num: '02',
    vi: 'Nghĩ lớn',
    en: 'Think Big',
    icon: Rocket,
    desc: 'Chúng tôi lấy cảm hứng từ những mục tiêu lớn đầy thách thức (BHAGs) — bước ra khỏi vùng an toàn của bản thân, luôn đặt tiêu chuẩn cao, không ngừng cố gắng, dám làm và dám thử sai để chinh phục mục tiêu.',
  },
  {
    id: 'innovation',
    num: '03',
    vi: 'Sáng tạo – Cải tiến',
    en: 'Innovation',
    icon: Lightbulb,
    desc: 'Chúng tôi tin rằng đổi mới là yếu tố cốt lõi giúp doanh nghiệp tạo ra lợi thế cạnh tranh bền vững. iKamers luôn được khuyến khích tạo ra những ý tưởng đột phá mỗi ngày để mang đến trải nghiệm thú vị và khác biệt.',
  },
  {
    id: 'autonomy',
    num: '04',
    vi: 'Trao quyền – Tự chủ',
    en: 'Autonomy',
    icon: Compass,
    desc: 'Tự chủ chính là chìa khoá giúp iKamers phát triển vượt bậc. Chúng tôi được trao quyền để làm chủ mọi hành động của mình, chủ động tìm kiếm ý tưởng và nguồn lực cả bên trong lẫn bên ngoài để giải quyết bài toán.',
  },
  {
    id: 'respect',
    num: '05',
    vi: 'Tôn trọng',
    en: 'Respect',
    icon: HeartHandshake,
    desc: 'Con người là tài sản quý giá nhất của iKame. Chúng tôi tạo ra một môi trường nơi mỗi iKamer được tôn trọng, tự do đề xuất ý tưởng và thực thi, đồng thời được công nhận và tưởng thưởng xứng đáng.',
  },
  {
    id: 'level-up',
    num: '06',
    vi: 'Khát khao Nâng tầm',
    en: 'Level-up · Grow Everyday',
    icon: TrendingUp,
    desc: 'Dám nghĩ lớn, làm lớn hơn và đặt mục tiêu cao hơn. Mỗi ngày là một bước tiến mới, mỗi khó khăn là một cơ hội để trưởng thành — cùng nhau phát triển bền vững theo tinh thần Grow Yourself – Grow Your Team – Grow iKame.',
  },
];

const CULTURE_PILLARS = [
  {
    icon: ShieldCheck,
    title: 'Trao quyền thật & Đánh giá công bằng (70% WHAT · 30% HOW)',
    desc: 'Hiệu quả công việc được ghi nhận minh bạch qua 70% iKameWHAT (kết quả, tác động thực tế) và 30% iKameHOW (cách làm việc theo 6 Giá trị cốt lõi) — tin tưởng vào thực lực và sự tự chủ.',
  },
  {
    icon: GraduationCap,
    title: 'Grow Everyday · Học hỏi và chia sẻ không ngừng',
    desc: 'Nuôi dưỡng văn hoá học tập qua Learning Pioneer, chuỗi Learn & Share Làm chủ AI, ngày hội Mentor’s Day tri ân những người dẫn đường và chính sách hỗ trợ lên đến 100% học phí khoá học ngoài.',
  },
  {
    icon: Heart,
    title: 'Chăm lo trọn vẹn đời sống & sức khỏe iKamers',
    desc: 'Bảo hiểm sức khỏe cao cấp cho nhân sự và người thân, khám sức khỏe định kỳ, trợ cấp ăn trưa, những chuyến Company Trip gắn kết (như Phú Quốc) và iKame Connect hằng tháng.',
  },
  {
    icon: Users,
    title: 'Tinh thần đồng đội từ công việc đến 6 Câu lạc bộ',
    desc: 'Cơ hội đồng hành cùng những đồng đội nhiệt huyết qua các giải chạy iRace, Fire Day, CLB Bóng đá, Cầu lông, AI & Vibe Coding Guild và Boardgame.',
  },
];

const FOUNDERS_TEAM = [
  { name: 'Nguyễn Mạnh Quyết', role: 'CEO & Co-Founder iKame Global' },
  { name: 'Nguyễn Thị Nguyệt', role: 'CHRO & Founder iKame Global' },
  { name: 'Lê Trung Nghĩa', role: 'CTO & Founder iKame Global' },
  { name: 'Trần Đức Trọng', role: 'CEO iKame Applications · Founder' },
  { name: 'Mai Minh Tiến', role: 'CMO iKame Applications · Founder' },
  { name: 'Chu Mạnh Tiến', role: 'CPO iKame Games · Founder' },
  { name: 'Nguyễn Anh Đức', role: 'Monetization Lead · Founder' },
];

const PEAK_VIEW_FLOORS_GUIDE = [
  {
    floor: 'Tầng 9',
    badge: 'Nhịp đập cộng đồng',
    spaces: 'Sân khấu iKame · Pantry & Khu giao lưu',
    rooms: ['Creative Space (15 chỗ)', 'Autonomy Space (40 chỗ)', 'Recognition booth - Yellow (4 chỗ)'],
    note: 'Nơi diễn ra Mentor’s Day, iKame Connect, iKame Unlocked và các buổi chia sẻ toàn công ty.',
  },
  {
    floor: 'Tầng 10',
    badge: 'Thư viện & Giải trí',
    spaces: 'Thư viện iKame · Khu iKame Games',
    rooms: ['Passion (10 chỗ)', 'Think Big (30 chỗ)'],
    note: 'Góc đọc sách, nạp lại năng lượng cùng đồng đội giữa giờ và các buổi workshop nhóm.',
  },
  {
    floor: 'Tầng 19',
    badge: 'Không gian sáng tạo',
    spaces: 'Khu làm việc mở · Góc thảo luận nhanh',
    rooms: ['Innovation (12 chỗ)'],
    note: 'Không gian tập trung cho các đội ngũ sản phẩm và những phiên sáng tạo ý tưởng mới.',
  },
  {
    floor: 'Tầng 20',
    badge: 'Không gian mở rộng',
    spaces: 'Khu làm việc hiện đại · Phòng họp lớn',
    rooms: ['Grow Everyday (24 chỗ)', 'Level Up (28 chỗ)'],
    note: 'Hai phòng họp lớn cho review sản phẩm, đào tạo chuyên môn và kết nối liên phòng ban.',
  },
];

const ABOUT_AI_PROMPTS = [
  '6 Giá trị cốt lõi của iKame được áp dụng trong đánh giá iKameHOW thế nào?',
  'Thành viên mới gia nhập iKame sẽ trải qua những cột mốc gì trong 60 ngày đầu?',
  'Chính sách tài trợ học phí và chương trình Learning Pioneer của iKame ra sao?',
];

export const AboutIkameView: React.FC = () => {
  const navigate = useNavigate();
  const { switchLens } = useApp();
  const [selectedValueId, setSelectedValueId] = useState<string>(CORE_VALUES[0].id);

  return (
    <div className="ab-wrap">
      {/* 1. Editorial Hero — Authentic iKame Story + 100% Real Photos */}
      <section className="ab-hero">
        <div className="ab-hero-head">
          <span className="ab-eyebrow">
            <img src={ikameMascot} alt="" style={{ width: 18, height: 18, objectFit: 'contain' }} />
            <span>iKame Global · Grow Yourself – Grow Your Team – Grow iKame</span>
          </span>

          <h1 className="ab-hero-title">
            Từ Việt Nam vươn ra thế giới.
            <br />
            Bằng Ngọn lửa chung iKame.
          </h1>

          <p className="ab-hero-desc">
            iKame khởi đầu hành trình từ năm 2014 với một đội ngũ nhỏ nhưng mang trong mình khát vọng lớn trong lĩnh vực công nghệ. Trên chặng đường đầy thử thách ấy, niềm tin vào <strong>Tầm nhìn Công nghệ</strong> và <strong>Sứ mệnh</strong> mang đến những trải nghiệm khác biệt cho hàng tỷ người dùng toàn cầu luôn là động lực để iKamers không ngừng tiến về phía trước.
          </p>
        </div>

        {/* Single Iconic Widescreen Hero Photo — Peak View iKame Stage */}
        <figure className="ab-hero-single-photo">
          <img
            src={ikameStageWallImg}
            alt="Không gian sân khấu mang biểu tượng Ngọn lửa iKame tại văn phòng Peak View"
          />
          <figcaption>
            <Sparkles size={13} />
            <span>Không gian sân khấu mang biểu tượng iKame tại văn phòng Peak View</span>
          </figcaption>
        </figure>

        {/* 4 Official Impact Stats */}
        <div className="ab-stats-grid" aria-label="Những dấu ấn của iKame Global">
          {IMPACT_STATS.map((st) => (
            <div key={st.label} className="ab-stat-card">
              <div className="ab-stat-value tabular">{st.value}</div>
              <div className="ab-stat-label">{st.label}</div>
              <p className="ab-stat-note">{st.note}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Tầm nhìn & Sứ mệnh (Official Verbatim from ikameglobal.com) */}
      <section className="ab-section">
        <div className="ab-section-head">
          <span className="ov-kicker">Tầm nhìn &amp; Sứ mệnh</span>
          <h2 className="ab-heading">Kim chỉ nam cho mọi sản phẩm và quyết định</h2>
        </div>

        <div className="ab-vm-grid">
          <article className="ab-vm-card vision">
            <div className="ab-vm-label">
              <Globe2 size={16} />
              <span>Tầm nhìn · Vision</span>
            </div>
            <blockquote className="ab-vm-quote">
              “Trở thành tập đoàn Công nghệ số 1 Việt Nam, vươn tầm thế giới.”
            </blockquote>
            <p className="ab-vm-note">
              iKame không dừng lại ở 2 mảng Mobile Game &amp; Mobile App, mà định vị rõ nét trong Tầm nhìn xây dựng Hệ sinh thái Công nghệ đa mảng, ghi dấu ấn ở cả thị trường Việt Nam và quốc tế.
            </p>
          </article>

          <article className="ab-vm-card mission">
            <div className="ab-vm-label">
              <Flame size={16} />
              <span>Sứ mệnh · Mission</span>
            </div>
            <blockquote className="ab-vm-quote">
              “Tạo ra những sản phẩm Chất lượng – Khác biệt – Ghi dấu ấn, đem lại trải nghiệm thú vị cho hàng tỷ người dùng và doanh nghiệp trên thế giới.”
            </blockquote>
            <p className="ab-vm-note">
              Mỗi sản phẩm iKame ra đời đều được đầu tư bài bản về chất lượng, không ngừng tối ưu trải nghiệm để tạo nên giá trị khác biệt cho người dùng toàn cầu.
            </p>
          </article>
        </div>

        {/* Two Official Business Pillars */}
        <div className="ab-pillars-2">
          <div className="ab-bu-card">
            <span className="ab-bu-icon">
              <Gamepad2 size={20} />
            </span>
            <div>
              <h3 className="ab-bu-title">iKame Games · Dấu ấn trên bảng xếp hạng toàn cầu</h3>
              <p className="ab-bu-desc">
                Quy tụ đội ngũ sáng tạo vận hành hơn 100 sản phẩm lớn nhỏ, từng vươn lên <strong>Top 1 Toàn Cầu về lượt tải</strong> và đạt <strong>Top 2 Global Publisher Hybrid Game (IAP)</strong> với <em>Screwdom 3D</em> (Top 2 All Games tại Mỹ), <em>Car Race 3D</em> (200M+ lượt tải), <em>Bus Out</em> (30M+ người dùng), <em>Farm City</em>…
              </p>
            </div>
          </div>

          <div className="ab-bu-card">
            <span className="ab-bu-icon">
              <Award size={20} />
            </span>
            <div>
              <h3 className="ab-bu-title">iKame Apps · Ứng dụng di động chạm tới đời sống hằng ngày</h3>
              <p className="ab-bu-desc">
                Xây dựng hệ sinh thái ứng dụng di động tiện ích và ứng dụng AI phục vụ hàng chục triệu người dùng quốc tế mỗi tháng, cùng tầm nhìn mở rộng sang các sản phẩm công nghệ đa lĩnh vực.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Hành trình phát triển */}
      <section className="ab-section">
        <div className="ab-section-head">
          <span className="ov-kicker">Hành trình phát triển</span>
          <h2 className="ab-heading">Hơn một thập kỷ bền bỉ nghĩ lớn và chinh phục</h2>
          <p className="ab-sub">
            Từ những thành công đầu tiên đến những lần vấp ngã rồi đứng dậy mạnh mẽ hơn — mỗi cột mốc của iKame đều mang dấu ấn của tinh thần không bỏ cuộc.
          </p>
        </div>

        <div className="ab-timeline">
          {JOURNEY_MILESTONES.map((m, idx) => (
            <article key={m.period} className={`ab-milestone ${idx === JOURNEY_MILESTONES.length - 1 ? 'current' : ''}`}>
              <div className="ab-milestone-period tabular">{m.period}</div>
              <h3 className="ab-milestone-title">{m.title}</h3>
              <p className="ab-milestone-desc">{m.desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* 4. 6 Giá trị cốt lõi (Official iKame Global Text) */}
      <section className="ab-section">
        <div className="ab-section-head">
          <span className="ov-kicker">Bản sắc người iKame · iKameHOW</span>
          <h2 className="ab-heading">6 Giá trị cốt lõi của iKame</h2>
          <p className="ab-sub">
            Chính 6 giá trị này đã tạo nên nền tảng văn hoá bền vững, giúp iKamers đồng lòng vượt qua thử thách — và cũng là tên gọi thân quen của những phòng họp tại Peak View mỗi ngày.
          </p>
        </div>

        <div className="ab-values-grid">
          {CORE_VALUES.map((val) => {
            const Icon = val.icon;
            const active = selectedValueId === val.id;
            return (
              <article
                key={val.id}
                className={`ab-value-card ${active ? 'active' : ''}`}
                onClick={() => setSelectedValueId(val.id)}
              >
                <div className="ab-value-top">
                  <span className="ab-value-icon">
                    <Icon size={18} />
                  </span>
                  <span className="ab-value-num tabular">{val.num}</span>
                </div>

                <div>
                  <h3 className="ab-value-vi">{val.vi}</h3>
                  <div className="ab-value-en">{val.en}</div>
                </div>

                <p className="ab-value-desc">{val.desc}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* 5. Con người & Cuộc sống iKame — 100% Real Photos */}
      <section className="ab-section">
        <div className="ab-section-head">
          <span className="ov-kicker">Cuộc sống iKame · Con người là tài sản quý giá nhất</span>
          <h2 className="ab-heading">Nơi mỗi iKamer được tôn trọng, trao quyền và trưởng thành</h2>
          <p className="ab-sub">
            Mỗi ngày là một bước tiến mới, mỗi thử thách là một cơ hội để lớn lên — cùng nhau phát triển bền vững theo tinh thần <strong>Grow Yourself – Grow Your Team – Grow iKame</strong>.
          </p>
        </div>

        <div className="ab-culture-split">
          <div className="ab-culture-list">
            {CULTURE_PILLARS.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="ab-culture-item">
                  <span className="ab-culture-icon">
                    <Icon size={18} />
                  </span>
                  <div>
                    <h3 className="ab-culture-title">{item.title}</h3>
                    <p className="ab-culture-desc">{item.desc}</p>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="ab-culture-photos">
            <figure className="ab-cphoto-wide">
              <img src={ikameMentorsDayImg} alt="iKame Mentor's Day — Tri ân những người dẫn đường tận tâm" />
              <figcaption>Mentor’s Day tại sân khấu tầng 9 — nơi tri thức được sẻ chia và nhân rộng</figcaption>
            </figure>
            <div className="ab-cphoto-row">
              <figure className="ab-cphoto-small">
                <img src={ikamePhuQuocImg} alt="Đại gia đình iKame trong chuyến Company Trip Phú Quốc" />
                <figcaption>Company Trip Phú Quốc gắn kết đại gia đình iKame</figcaption>
              </figure>
              <figure className="ab-cphoto-small">
                <img src={ikameTeamBuildImg} alt="Tập thể iKamers rực rỡ sắc cam trong hoạt động gắn kết" />
                <figcaption>Sắc cam nhiệt huyết của tập thể iKamers</figcaption>
              </figure>
            </div>
            <div className="ab-cphoto-row">
              <figure className="ab-cphoto-small">
                <img src={ikameGooglePlayImg} alt="Đội ngũ iKamers giới thiệu sản phẩm tại sự kiện Google Play Games" />
                <figcaption>Đội ngũ iKamers tại Google Play Games</figcaption>
              </figure>
              <figure className="ab-cphoto-small">
                <img src={ikameFireDayImg} alt="iKamers rực rỡ tinh thần Fire Day" />
                <figcaption>iKame Fire Day — cháy hết mình cùng đồng đội</figcaption>
              </figure>
            </div>
            <div className="ab-cphoto-row">
              <figure className="ab-cphoto-small">
                <img src={ikameWorkTeamImg} alt="iKamers thảo luận tối ưu sản phẩm tại văn phòng" />
                <figcaption>Thảo luận cởi mở và cải tiến sản phẩm mỗi ngày</figcaption>
              </figure>
              <figure className="ab-cphoto-small">
                <img src={ikameSummitTeamImg} alt="Đội ngũ iKame tại hội nghị đối tác công nghệ quốc tế" />
                <figcaption>Đồng hành cùng các đối tác công nghệ hàng đầu</figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Đội ngũ Sáng lập & Ban Lãnh đạo */}
      <section className="ab-section">
        <div className="ab-section-head">
          <span className="ov-kicker">Ban Lãnh đạo &amp; Đội ngũ Sáng lập</span>
          <h2 className="ab-heading">Những người đặt nền móng và giữ lửa cho iKame</h2>
        </div>

        <div className="ab-founders-grid">
          {FOUNDERS_TEAM.map((leader) => {
            const initials = leader.name
              .split(' ')
              .slice(-2)
              .map((w) => w[0])
              .join('')
              .toUpperCase();
            return (
              <div key={leader.name} className="ab-founder-card">
                <span className="ab-founder-avatar">{initials}</span>
                <div style={{ minWidth: 0 }}>
                  <div className="ab-founder-name">{leader.name}</div>
                  <div className="ab-founder-role">{leader.role}</div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Ngôi nhà Peak View (Tầng 9, 10, 19, 20 · 36 Hoàng Cầu) */}
      <section className="ab-section">
        <div className="ab-section-head">
          <span className="ov-kicker">
            <MapPin size={13} /> Tòa nhà Peak View · 36 Hoàng Cầu, Đống Đa, Hà Nội
          </span>
          <h2 className="ab-heading">Ngôi nhà chung mang đậm dấu ấn văn hoá iKame</h2>
          <p className="ab-sub">
            Mỗi tầng tại Peak View đều gắn với một nhịp sống quen thuộc — từ sân khấu tầng 9, thư viện tầng 10 đến 8 phòng họp mang tên chính những giá trị cốt lõi của công ty.
          </p>
        </div>

        <div className="ab-floors-grid">
          {PEAK_VIEW_FLOORS_GUIDE.map((f) => (
            <article key={f.floor} className="ab-floor-card">
              <div className="ab-floor-top">
                <span className="ab-floor-num">
                  <Building2 size={14} /> {f.floor}
                </span>
                <span className="ab-floor-badge">{f.badge}</span>
              </div>
              <div className="ab-floor-spaces">{f.spaces}</div>
              <div className="ab-floor-rooms">
                {f.rooms.map((r) => (
                  <span key={r} className="ab-room-pill">
                    {r}
                  </span>
                ))}
              </div>
              <p className="ab-floor-note">{f.note}</p>
            </article>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
          <Link to="/calendar?action=book-room" className="gp-btn-outline">
            <Calendar size={14} /> Đặt phòng họp Peak View
          </Link>
          <Link to="/iwiki?article=w-apps-launch" className="gp-btn-outline">
            <BookOpen size={14} /> Xem sổ tay &amp; quy định văn phòng
          </Link>
        </div>
      </section>

      {/* 8. Dual Inspiring Call-to-Action (Cho cả Người mới & Người cũ) */}
      <section className="ab-dual-cta">
        <article className="ab-cta-card warm">
          <span className="ab-cta-kicker">Dành cho thành viên mới</span>
          <h3 className="ab-cta-title">Chào mừng bạn đến với đại gia đình iKame!</h3>
          <p className="ab-cta-desc">
            Khám phá Hành trình hội nhập 60 ngày, khoá Orientation 4 phần, buổi kết nối <strong>iKame Unlocked</strong> và người Buddy luôn sẵn sàng đồng hành cùng bạn từ ngày đầu tiên.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 6 }}>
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

        <article className="ab-cta-card neutral">
          <span className="ab-cta-kicker">Dành cho mọi iKamer</span>
          <h3 className="ab-cta-title">Cùng nhau giữ lửa và viết tiếp hành trình iKame</h3>
          <p className="ab-cta-desc">
            Gửi một lời cảm ơn Kudos cho đồng đội vừa hỗ trợ bạn, chia sẻ bài học hay lên iWiki hoặc tham gia một câu lạc bộ để mỗi ngày tại iKame thêm ý nghĩa.
          </p>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 'auto', paddingTop: 6 }}>
            <Link to="/icom/feed" className="gp-btn-primary">
              Gửi Kudos trên iCom <ArrowRight size={15} />
            </Link>
            <Link to="/icom/clubs" className="gp-btn-outline">
              Khám phá 6 Câu lạc bộ
            </Link>
          </div>
        </article>
      </section>

      {/* 9. Ask AI Banner */}
      <section className="sup-ai-banner">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <img src={ikameMascot} alt="" style={{ width: 36, height: 36, objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>
              Bạn muốn tìm hiểu thêm về văn hoá, lộ trình phát triển hay phúc lợi tại iKame?
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
              Chọn nhanh một câu hỏi bên dưới để Trợ lý AI giải đáp kèm tài liệu gốc trên iWiki.
            </div>
          </div>
        </div>

        <div className="sup-ai-chips">
          {ABOUT_AI_PROMPTS.map((p) => (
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
    </div>
  );
};
