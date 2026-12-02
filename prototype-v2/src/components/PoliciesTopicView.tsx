import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  HeartHandshake,
  Laptop,
  Maximize2,
  Receipt,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';
import { FEED_MEDIA } from '../lib/feedMedia';
import peakviewPantryImg from '../assets/about/peakview-pantry.jpg';

const POLICIES_STATS = [
  { value: '08:30–18:00', label: 'Giờ làm việc (T2–T6)', sub: 'Nghỉ trưa 12:00 – 13:30' },
  { value: '12+ ngày', label: 'Phép năm hưởng lương', sub: '+1 ngày mỗi 2 năm thâm niên' },
  { value: '1.000.000đ', label: 'Trợ cấp ăn trưa / tháng', sub: 'Áp dụng chính thức & thử việc' },
  { value: '2026', label: 'Bảo hiểm sức khoẻ mới', sub: 'Gia hạn & tăng mức ngoại trú' },
];

const POLICY_CATEGORIES = [
  {
    id: 'attendance',
    num: '01',
    title: 'Giờ làm việc, Chấm công & Phép năm',
    en: 'iCheck · icheck.ikameglobal.com',
    icon: Clock,
    desc: 'Chấm công qua iCheck hoặc Mobile iKame bằng mạng nội bộ; tạo đơn nghỉ phép, quên chấm công, đi muộn/về sớm duyệt 1 chạm qua Slack.',
    highlights: [
      'Khung giờ chuẩn: 08:30–12:00 & 13:30–18:00 (đi muộn/nghỉ >2 giờ tính nửa ngày).',
      'Phép năm: 12 ngày/năm (+1 ngày mỗi 2 năm), thử việc tối đa 2 ngày; phép dư dùng hết Quý I năm sau.',
      'Nghỉ việc riêng hưởng lương: Bản thân kết hôn 4 ngày · Con kết hôn 2 ngày · Tang sự 3 ngày.',
      'Nghỉ ≥5 ngày gửi email trước 2 tuần; trường hợp khẩn cấp báo cấp trên trước 08:00 & luôn chốt công đúng hạn kỳ.',
    ],
    image: PRODUCT_MEDIA.icheck.heroImage,
    caption: 'iCheck · Quản lý chấm công, quỹ phép năm & đơn đề xuất duyệt nhanh qua Slack',
    primaryCta: { label: 'Mở iCheck chấm công & phép', to: '/icheck' },
    secondaryCta: { label: 'Đọc đầy đủ trên iWiki', to: '/iwiki?article=w-leave-policy' },
  },
  {
    id: 'benefits',
    num: '02',
    title: 'Hệ thống Phúc lợi & Chăm sóc iKamers',
    en: 'Bảo hiểm 2026 · Ăn trưa · Du lịch',
    icon: HeartHandshake,
    desc: 'Chăm lo toàn diện từ sức khoẻ thể chất cho bản thân và gia đình đến những chuyến đi gắn kết đại gia đình iKame.',
    highlights: [
      'Bảo hiểm sức khỏe 2026 đã gia hạn & tăng mức chi trả ngoại trú (hỗ trợ đăng ký cho người thân qua email).',
      'Trợ cấp ăn trưa 1.000.000đ/tháng + Khám sức khỏe định kỳ hằng năm.',
      'Company Trip hằng năm: tài trợ 100% cho CBNV chính thức · 50% cho thử việc / Intern / Trainee / Fresher.',
      'Quà Tết, Sinh nhật, Trung thu, ăn chiều iKame Connect hằng tháng & sinh hoạt tại 6 Câu lạc bộ.',
    ],
    image: FEED_MEDIA.ikameConnect,
    caption: 'Phúc lợi & nhịp gắn kết ấm áp của đại gia đình iKame tại iKame Connect & Company Trip',
    primaryCta: { label: 'Khám phá 6 Câu lạc bộ iCom', to: '/icom/clubs' },
    secondaryCta: { label: 'Xem chi tiết Phúc lợi trên iWiki', to: '/iwiki?article=w-leave-policy' },
  },
  {
    id: 'security',
    num: '03',
    title: 'Bảo mật IT, FortiClient VPN & IT Platform',
    en: 'Thông báo Bảo mật IT · 06/11/2026',
    icon: ShieldCheck,
    desc: 'Mọi yêu cầu hỗ trợ IT, thiết bị, license và ngoại lệ bảo mật đều xử lý tập trung trên IT Platform (không tạo ticket mới trên Asana).',
    highlights: [
      'Truy cập nội bộ từ xa chỉ sử dụng FortiClient VPN do IT cấp — không tự cài Tailscale, AnyDesk.',
      'Trường hợp ngoại lệ bắt buộc tạo ticket trên IT Platform (it.ikameglobal.com) ghi rõ lý do & thời hạn.',
      'Bật 2FA cho toàn bộ tài khoản công ty & sử dụng đăng nhập thống nhất Platform SSO.',
      'An toàn dữ liệu AI: tuyệt đối không dán API key, secret token, mật khẩu, file .env hoặc PII vào công cụ AI.',
    ],
    image: PRODUCT_MEDIA.itplatform.heroImage,
    caption: 'IT Platform · Cổng tiếp nhận yêu cầu thiết bị, VPN, tài khoản & hỗ trợ kỹ thuật',
    primaryCta: { label: 'Mở Đề xuất & IT Platform', to: '/my-requests' },
    secondaryCta: { label: 'Đọc Chính sách Bảo mật 06/11', to: '/iwiki?article=w-ai-mcp' },
  },
  {
    id: 'office-finance',
    num: '04',
    title: 'Văn phòng Peak View & Thanh toán iFinance',
    en: '36 Hoàng Cầu · ifinance.ikameglobal.com',
    icon: Building2,
    desc: 'Giữ gìn không gian 4 tầng Peak View văn minh, dễ chịu cùng quy trình thanh toán chi phí minh bạch trên phiên bản iFinance mới.',
    highlights: [
      '8 phòng họp Peak View tại Tầng 9, 10, 19, 20 — đặt nhanh kèm lịch trống 09h–17h ngay trên My iKame.',
      'Quy định văn phòng (21/08/2026): sử dụng dép công ty, giữ gọn phòng họp & khu pantry sau khi dùng.',
      'Lost & Found: báo thất lạc đồ qua form Asana để Admin & Cleaning đối chiếu phản hồi trong 1–2 ngày làm việc.',
      'iFinance (ra mắt 13/11/2026): tạo & theo dõi đề nghị thanh toán chi phí tại ifinance.ikameglobal.com/expense-requests.',
    ],
    image: peakviewPantryImg,
    caption: 'Không gian Peak View sạch đẹp & quy trình thanh toán chi phí chuẩn trên iFinance',
    primaryCta: { label: 'Đặt phòng họp Peak View', to: '/calendar?action=book-room' },
    secondaryCta: { label: 'Xem hướng dẫn iFinance', to: '/iwiki?article=w-finance' },
  },
];

const SUPPORT_CONTACTS = [
  { group: 'P&OD · Chốt công & iFinance', name: 'Thảo Nguyễn', email: 'thaontp@ikameglobal.com', to: '/icheck' },
  { group: 'L&D · Đào tạo & Học phí', name: 'Trang Đinh', email: 'trangdth@ikameglobal.com', to: '/support/learning' },
  { group: 'Checkpoint · iGoal', name: 'Đỗ Ngọc Anh', email: 'anhdn@ikameglobal.com', to: '/igoal/checkpoint' },
  { group: 'IT Platform · VPN & Thiết bị', name: 'Sang Trần · Thanh Chung', email: 'sangtvn@ikameglobal.com', to: '/my-requests' },
  { group: 'Admin · Văn phòng Peak View', name: 'Mai Phạm Thùy', email: 'maipt@ikameglobal.com', to: '/calendar?action=book-room' },
];

const POLICIES_AI_PROMPTS = [
  {
    label: 'Kiểm tra ngày thiếu công tháng này trên iCheck',
    prompt: 'Kiểm tra xem tháng này tôi có ngày nào thiếu công không',
  },
  {
    label: 'Phúc lợi & Bảo hiểm sức khoẻ iKame 2026',
    prompt: 'Phúc lợi và bảo hiểm sức khoẻ iKame 2026 gồm những gì?',
  },
  {
    label: 'Quy trình thanh toán chi phí công việc iFinance',
    prompt: 'Tôi cần thanh toán một khoản chi phí công việc, phải làm gì?',
  },
];

export const PoliciesTopicView: React.FC = () => {
  const navigate = useNavigate();
  const [selectedCatId, setSelectedCatId] = useState(POLICY_CATEGORIES[0].id);
  const [zoomedShot, setZoomedShot] = useState<{ src: string; caption: string } | null>(null);

  const activeCat = POLICY_CATEGORIES.find((c) => c.id === selectedCatId) ?? POLICY_CATEGORIES[0];
  const ActiveCatIcon = activeCat.icon;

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
            <OfficialAppGlyph brandId="icheck" size={18} />
            <span>P&amp;OD · Chính sách, Phúc lợi &amp; Quy định vận hành</span>
          </span>

          <h1 className="abx-hero-title">
            Minh bạch từng quyền lợi.
            <br />
            <span className="abx-accent">An tâm trọn vẹn mỗi ngày làm việc.</span>
          </h1>

          <p className="abx-hero-lead">
            Tra cứu nhanh giờ làm việc, chấm công &amp; phép năm trên <strong>iCheck</strong>, chế độ <strong>Bảo hiểm 2026</strong>, quy định văn phòng Peak View, <strong>iFinance</strong> và bảo mật IT.
          </p>

          <div className="abx-center-actions" style={{ marginTop: 4 }}>
            <Link to="/icheck" className="gp-btn-primary">
              Mở iCheck chấm công &amp; phép <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              className="gp-btn-outline"
              onClick={() => navigate(`/assistant?prompt=${encodeURIComponent('Kiểm tra xem tháng này tôi có ngày nào thiếu công không')}`)}
            >
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Kiểm tra thiếu công với AI
            </button>
          </div>
        </div>

        <figure
          className="abx-hero-stage abx-shot-stage"
          onClick={() =>
            setZoomedShot({
              src: PRODUCT_MEDIA.icheck.heroImage,
              caption: 'iCheck · Theo dõi chấm công, quỹ phép năm & gửi đơn đề xuất tập trung',
            })
          }
        >
          <img
            src={PRODUCT_MEDIA.icheck.heroImage}
            alt="Giao diện chấm công, ngày phép và đề xuất trên iCheck"
            decoding="async"
          />
          <span className="abx-photo-pill">
            <Calendar size={12} /> iCheck &amp; IT Platform · Minh bạch từng quy trình vận hành
          </span>
          <span className="abx-zoom-badge" aria-hidden="true">
            <Maximize2 size={14} />
          </span>
        </figure>

        <div className="abx-stats-strip" aria-label="Quyền lợi và quy định nổi bật tại iKame">
          {POLICIES_STATS.map((st) => (
            <div key={st.label} className="abx-stat-item">
              <div className="abx-stat-num tabular">{st.value}</div>
              <div className="abx-stat-label">{st.label}</div>
              <div className="abx-stat-sub">{st.sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* 2. Interactive 4-Category Policy & Benefits Explorer */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">Tra cứu nhanh theo danh mục</span>
          <h2 className="abx-heading">4 nhóm Chính sách, Phúc lợi &amp; Quy định cốt lõi</h2>
          <p className="abx-sub">
            Chọn đúng chủ đề bạn đang quan tâm để xem ngay các điểm cốt lõi nhất kèm nút thao tác trực tiếp tới hệ thống tương ứng.
          </p>
        </div>

        <div className="abx-decade-rail" role="tablist" aria-label="4 nhóm chính sách và phúc lợi iKame">
          {POLICY_CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCatId === cat.id}
              className={`abx-decade-tab ${selectedCatId === cat.id ? 'active' : ''}`}
              onClick={() => setSelectedCatId(cat.id)}
            >
              <span className="abx-decade-year tabular">{cat.num} · {cat.title.split('&')[0].trim()}</span>
              <span className="abx-decade-short">{cat.en}</span>
            </button>
          ))}
        </div>

        <div className="abx-decade-stage" role="tabpanel">
          <div className="abx-decade-copy">
            <span className="abx-floor-tag">
              <ActiveCatIcon size={13} /> {activeCat.en}
            </span>
            <h3 className="abx-decade-title">{activeCat.title}</h3>
            <p className="abx-decade-desc">{activeCat.desc}</p>
            <ul className="abx-check-list">
              {activeCat.highlights.map((item) => (
                <li key={item}>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
              <Link to={activeCat.primaryCta.to} className="gp-btn-primary">
                {activeCat.primaryCta.label} <ArrowRight size={14} />
              </Link>
              <Link to={activeCat.secondaryCta.to} className="gp-btn-outline">
                <BookOpen size={14} /> {activeCat.secondaryCta.label}
              </Link>
            </div>
          </div>

          <figure
            className="abx-decade-photo abx-shot-frame"
            onClick={() => setZoomedShot({ src: activeCat.image, caption: activeCat.caption })}
          >
            <img src={activeCat.image} alt={activeCat.caption} loading="lazy" decoding="async" />
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>
        </div>
      </section>

      {/* 3. Đầu mối hỗ trợ nhanh (Compact Contact Directory) */}
      <section className="abx-section">
        <div className="abx-head center">
          <span className="abx-kicker">
            <Users size={13} /> Đầu mối hỗ trợ iKame
          </span>
          <h2 className="abx-heading">Cần giải đáp trực tiếp? Liên hệ đúng người, đúng kênh</h2>
        </div>

        <div className="abx-contacts-grid">
          {SUPPORT_CONTACTS.map((ct) => (
            <Link key={ct.group} to={ct.to} className="abx-contact-card">
              <div className="abx-contact-group">{ct.group}</div>
              <div className="abx-contact-name">{ct.name}</div>
              <div className="abx-contact-email">{ct.email}</div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Dual Inspiring Action Cards */}
      <section className="abx-dual-cta">
        <article className="abx-cta-card warm">
          <span className="abx-cta-kicker">Thao tác nhân sự 1 chạm</span>
          <h3 className="abx-cta-title">Xin nghỉ phép, bổ sung công hay gửi ticket IT</h3>
          <p className="abx-cta-desc">
            Gửi và theo dõi tập trung mọi đề xuất iCheck, IT Platform, iFinance — hoặc nhắn Trợ lý AI tự kiểm tra quỹ phép &amp; lịch họp trùng giúp bạn.
          </p>
          <div className="abx-cta-actions">
            <Link to="/my-requests" className="gp-btn-primary">
              Mở Đề xuất của tôi <ArrowRight size={15} />
            </Link>
            <button
              type="button"
              className="gp-btn-outline"
              onClick={() => navigate(`/assistant?prompt=${encodeURIComponent('Xin nghỉ phép')}`)}
            >
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Xin nghỉ với AI
            </button>
          </div>
        </article>

        <article className="abx-cta-card neutral">
          <span className="abx-cta-kicker">Sổ tay chính thức trên iWiki</span>
          <h3 className="abx-cta-title">Đọc văn bản gốc từ P&amp;OD, IT &amp; Finance</h3>
          <p className="abx-cta-desc">
            Toàn bộ văn bản chính sách được cập nhật minh bạch theo từng kỳ thông báo mới nhất trên kho tri thức iWiki.
          </p>
          <div className="abx-cta-actions">
            <Link to="/iwiki?article=w-leave-policy" className="gp-btn-outline">
              <Laptop size={14} /> Chấm công &amp; Phúc lợi
            </Link>
            <Link to="/iwiki?article=w-finance" className="gp-btn-outline">
              <Receipt size={14} /> Quy định iFinance &amp; Legal
            </Link>
          </div>
        </article>
      </section>

      {/* 5. Compact Ask AI Strip */}
      <section className="abx-ai-strip">
        <div className="abx-ai-strip-top">
          <img src={ikameMascot} alt="" style={{ width: 34, height: 34, objectFit: 'contain', flexShrink: 0 }} />
          <div>
            <div className="abx-ai-strip-title">Bạn cần tra cứu nhanh số phép, bảo hiểm hay quy trình thanh toán?</div>
            <div className="abx-ai-strip-sub">Trợ lý AI kiểm tra trực tiếp dữ liệu iCheck cá nhân và đối chiếu văn bản iWiki.</div>
          </div>
        </div>

        <div className="abx-closing-chips">
          {POLICIES_AI_PROMPTS.map((item) => (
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
