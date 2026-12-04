import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardCheck,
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
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';
import { FEED_MEDIA } from '../lib/feedMedia';
import peakviewPantryImg from '../assets/about/peakview-pantry.jpg';
import { useApp } from '../context/AppContext';
import { SupportTopicShell, type TopicSectionDef } from './SupportTopicShell';

const POLICIES_STATS = [
  { value: '08:30–18:00', label: 'Giờ làm việc (T2–T6)', sub: 'Nghỉ trưa 12:00 – 13:30' },
  { value: '12+ ngày', label: 'Phép năm hưởng lương', sub: '+1 ngày mỗi 2 năm thâm niên' },
  { value: '1.000.000đ', label: 'Trợ cấp ăn trưa / tháng', sub: 'Áp dụng chính thức & thử việc' },
  { value: '2026', label: 'Bảo hiểm sức khỏe mới', sub: 'Gia hạn & tăng mức ngoại trú' },
];

const ICHECK_REQUEST_TYPES = [
  {
    name: 'Đơn xin nghỉ phép',
    when: 'Nghỉ phép năm, nghỉ việc riêng hưởng lương hoặc nghỉ không lương.',
    note: 'Nghỉ từ 5 ngày liên tiếp trở lên cần báo trước tối thiểu 2 tuần; trường hợp khẩn cấp nhắn Quản lý trước 08:00.',
  },
  {
    name: 'Đơn bổ sung công / Quên chấm công',
    when: 'Khi bạn đi làm bình thường nhưng quên bấm chấm công sáng hoặc chiều trên iCheck/Mobile.',
    note: 'Nên tạo đơn ngay khi thấy cảnh báo trên Trang chủ để không bị thiếu công khi P&OD chốt công cuối tháng.',
  },
  {
    name: 'Đơn đi muộn / Về sớm',
    when: 'Khi có việc cá nhân cần đến sau 08:30 hoặc rời văn phòng trước 18:00.',
    note: 'Lưu ý: Đi muộn hoặc vắng mặt quá 2 giờ trong một buổi sẽ được tính là nghỉ nửa ngày.',
  },
  {
    name: 'Đơn công tác / Làm việc ngoài văn phòng',
    when: 'Khi gặp đối tác, đi sự kiện hoặc làm việc bên ngoài trụ sở Peak View theo kế hoạch team.',
    note: 'Gửi trước để hệ thống ghi nhận đủ công hợp lệ mà không cần chấm công bằng mạng nội bộ.',
  },
  {
    name: 'Đơn làm thêm giờ (OT)',
    when: 'Khi phát sinh khối lượng công việc đột xuất ngoài giờ hành chính có sự thống nhất của Quản lý.',
    note: 'Tạo đơn trên iCheck để được Quản lý duyệt 1 chạm qua Slack và ghi nhận đúng quy định.',
  },
];

const SUPPORT_CONTACTS = [
  { group: 'P&OD · Chốt công, Phép năm & iFinance', name: 'Thảo Nguyễn', email: 'thaontp@ikameglobal.com', to: '/icheck' },
  { group: 'L&D · Đào tạo & Tài trợ học phí', name: 'Trang Đinh', email: 'trangdth@ikameglobal.com', to: '/support/learning' },
  { group: 'P&OD · OKR, My EKS & Checkpoint', name: 'Đỗ Ngọc Anh', email: 'anhdn@ikameglobal.com', to: '/igoal/checkpoint' },
  { group: 'IT Platform · Thiết bị, VPN & Tài khoản', name: 'Sang Trần · Thanh Chung', email: 'sangtvn@ikameglobal.com', to: '/my-requests' },
  { group: 'Admin · Văn phòng Peak View & Lost & Found', name: 'Mai Phạm Thùy', email: 'maipt@ikameglobal.com', to: '/calendar?action=book-room' },
];

const POLICIES_AI_PROMPTS = [
  {
    label: 'Kiểm tra ngày thiếu công tháng này trên iCheck',
    prompt: 'Kiểm tra xem tháng này tôi có ngày nào thiếu công không',
  },
  {
    label: 'Phúc lợi & Bảo hiểm sức khỏe iKame 2026 gồm những gì?',
    prompt: 'Phúc lợi và bảo hiểm sức khoẻ iKame 2026 gồm những gì?',
  },
  {
    label: 'Quy trình thanh toán chi phí công việc trên iFinance',
    prompt: 'Tôi cần thanh toán một khoản chi phí công việc, phải làm gì?',
  },
];

interface PoliciesTopicViewProps {
  sectionId?: string;
}

export const PoliciesTopicView: React.FC<PoliciesTopicViewProps> = ({ sectionId }) => {
  const navigate = useNavigate();
  const { phaseFlags } = useApp();
  const [zoomedShot, setZoomedShot] = useState<{ src: string; caption: string } | null>(null);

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
      id: 'working-hours-leave',
      group: '1. Chế độ làm việc & Phúc lợi hằng ngày',
      groupDesc: 'Những quy định bạn cần nắm ngay từ ngày đầu đi làm: giờ giấc, chấm công, quỹ phép và quyền lợi phúc lợi.',
      eyebrow: 'Chấm công & Ngày phép · iCheck',
      title: 'Giờ làm việc, Chấm công & Cách tính phép năm',
      desc: 'Khung giờ 08:30–18:00, cách chấm công bằng mạng nội bộ, số ngày phép năm, nghỉ việc riêng và quy tắc báo nghỉ.',
      icon: Clock,
      meta: 'Nên đọc đầu tiên',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="abx-decade-stage">
            <div className="abx-decade-copy">
              <span className="abx-floor-tag">
                <Clock size={13} /> iCheck · icheck.ikameglobal.com
              </span>
              <h3 className="abx-decade-title">Quy định giờ làm việc, chấm công &amp; quỹ ngày phép</h3>
              <p className="abx-decade-desc">
                Bạn chấm công hằng ngày qua <strong>iCheck</strong> (trên web hoặc Mobile iKame khi kết nối mạng nội bộ). Toàn bộ lịch sử công và số ngày phép còn lại được cập nhật minh bạch từng ngày.
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Khung giờ chuẩn (Thứ 2 – Thứ 6):</strong> Sáng 08:30–12:00 · Chiều 13:30–18:00 (đi muộn hoặc vắng mặt &gt; 2 giờ tính nghỉ nửa ngày).</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Phép năm hưởng lương:</strong> 12 ngày/năm (+1 ngày cho mỗi 2 năm thâm niên); giai đoạn thử việc được dùng tối đa 2 ngày phép; phép năm dư được bảo lưu dùng hết Quý I năm sau.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Nghỉ việc riêng hưởng lương:</strong> Bản thân kết hôn 4 ngày · Con kết hôn 2 ngày · Tang sự 3 ngày.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Quy tắc thông báo:</strong> Nghỉ từ 5 ngày liên tiếp báo trước 2 tuần; nghỉ khẩn cấp nhắn cấp trên trước 08:00 sáng và nhớ bổ sung đơn trước kỳ chốt công.</span>
                </li>
              </ul>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                <Link to="/icheck" className="gp-btn-primary">
                  Mở iCheck xem công &amp; phép <ArrowRight size={14} />
                </Link>
                {phaseFlags.hasIWiki && (
                  <Link to="/iwiki?article=w-leave-policy" className="gp-btn-outline">
                    <BookOpen size={14} /> Xem văn bản gốc trên iWiki
                  </Link>
                )}
              </div>
            </div>

            <figure
              className="abx-decade-photo abx-shot-frame"
              onClick={() =>
                setZoomedShot({
                  src: PRODUCT_MEDIA.icheck.heroImage,
                  caption: 'iCheck · Quản lý chấm công, quỹ phép năm & đơn đề xuất duyệt nhanh qua Slack',
                })
              }
            >
              <img src={PRODUCT_MEDIA.icheck.heroImage} alt="Giao diện chấm công và phép năm trên iCheck" loading="lazy" decoding="async" />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </figure>
          </div>
        </div>
      ),
    },
    {
      id: 'benefits-insurance',
      group: '1. Chế độ làm việc & Phúc lợi hằng ngày',
      eyebrow: 'Quyền lợi & Chăm sóc iKamers',
      title: 'Hệ thống Phúc lợi & Bảo hiểm sức khỏe 2026',
      desc: 'Trợ cấp ăn trưa 1.000.000đ/tháng, gói Bảo hiểm sức khỏe 2026 (hỗ trợ người thân), khám định kỳ, Company Trip và 6 CLB.',
      icon: HeartHandshake,
      meta: 'Ăn trưa · Bảo hiểm · Du lịch',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="abx-decade-stage">
            <div className="abx-decade-copy">
              <span className="abx-floor-tag">
                <HeartHandshake size={13} /> Chăm lo toàn diện cho bạn &amp; gia đình
              </span>
              <h3 className="abx-decade-title">Các quyền lợi phúc lợi chính dành cho iKamers</h3>
              <p className="abx-decade-desc">
                Bên cạnh thu nhập và thưởng theo hiệu suất, iKame xây dựng gói phúc lợi thiết thực giúp bạn yên tâm về sức khỏe và tận hưởng đời sống tinh thần gắn kết.
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Bảo hiểm sức khỏe 2026:</strong> Đã gia hạn với hạn mức chi trả ngoại trú tăng cao hơn; hỗ trợ đăng ký mua kèm gói ưu đãi cho người thân qua email thông báo của P&amp;OD.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Trợ cấp ăn trưa &amp; Khám sức khỏe:</strong> Hỗ trợ 1.000.000đ/tháng (áp dụng cho cả chính thức &amp; thử việc) cùng gói khám sức khỏe tổng quát định kỳ hằng năm.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Company Trip hằng năm:</strong> Công ty tài trợ 100% chi phí cho CBNV chính thức và 50% cho nhân sự thử việc / Intern / Trainee / Fresher.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Đời sống tinh thần:</strong> Quà Tết, Sinh nhật, Trung thu, tiệc chiều iKame Connect hằng tháng và sinh hoạt miễn phí tại 6 Câu lạc bộ thể thao/sở thích.</span>
                </li>
              </ul>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                <Link to={phaseFlags.hasComOps ? '/icom/clubs' : '/icom/events'} className="gp-btn-primary">
                  {phaseFlags.hasComOps ? 'Khám phá 6 Câu lạc bộ iNews' : 'Xem sự kiện gắn kết iNews'} <ArrowRight size={14} />
                </Link>
                {phaseFlags.hasIWiki && (
                  <Link to="/iwiki?article=w-leave-policy" className="gp-btn-outline">
                    <BookOpen size={14} /> Chi tiết Phúc lợi trên iWiki
                  </Link>
                )}
              </div>
            </div>

            <figure
              className="abx-decade-photo abx-shot-frame"
              onClick={() =>
                setZoomedShot({
                  src: FEED_MEDIA.ikameConnect,
                  caption: 'Phúc lợi & nhịp gắn kết ấm áp của đại gia đình iKame tại iKame Connect & Company Trip',
                })
              }
            >
              <img src={FEED_MEDIA.ikameConnect} alt="Hoạt động iKame Connect và gắn kết đội ngũ" loading="lazy" decoding="async" />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </figure>
          </div>
        </div>
      ),
    },
    {
      id: 'icheck-requests',
      group: '1. Chế độ làm việc & Phúc lợi hằng ngày',
      eyebrow: 'Hướng dẫn thao tác gửi đơn',
      title: 'Cách tạo đơn trên iCheck & Đề xuất của tôi',
      desc: 'Phân biệt 5 loại đơn phổ biến nhất (nghỉ phép, quên chấm công, đi muộn/về sớm, công tác, OT) và cách theo dõi duyệt.',
      icon: ClipboardCheck,
      meta: '5 loại đơn thường dùng',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="sup-faq-list">
            {ICHECK_REQUEST_TYPES.map((req) => (
              <article key={req.name} className="sup-faq-item">
                <h3 className="sup-faq-q">{req.name}</h3>
                <p className="sup-faq-a">
                  <strong>Khi nào dùng:</strong> {req.when}
                  <br />
                  <span style={{ color: 'var(--text-tertiary)' }}>{req.note}</span>
                </p>
              </article>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <Link to="/my-requests" className="gp-btn-primary">
              Mở Đề xuất của tôi <ArrowRight size={14} />
            </Link>
            <Link to="/icheck" className="gp-btn-outline">
              Mở iCheck
            </Link>
            {phaseFlags.hasAiAssistant && (
              <button
                type="button"
                className="gp-btn-outline"
                onClick={() => navigate(`/assistant?prompt=${encodeURIComponent('Xin nghỉ phép')}`)}
              >
                <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Tạo đơn nghỉ phép với AI
              </button>
            )}
          </div>
        </div>
      ),
    },
    {
      id: 'office-peakview',
      group: '2. Văn phòng, Bảo mật IT & Thanh toán',
      groupDesc: 'Cách sử dụng không gian Peak View, gửi yêu cầu IT, đảm bảo an toàn bảo mật và thanh toán chi phí công việc.',
      eyebrow: 'Không gian làm việc · 36 Hoàng Cầu',
      title: 'Nội quy văn phòng Peak View & Đặt phòng họp',
      desc: 'Hướng dẫn 4 tầng Peak View, đặt 8 phòng họp theo khung giờ trống trên My iKame, giữ gọn pantry và báo đồ thất lạc.',
      icon: Building2,
      meta: '4 tầng · 8 phòng họp',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="abx-decade-stage">
            <div className="abx-decade-copy">
              <span className="abx-floor-tag">
                <Building2 size={13} /> Tòa nhà Peak View · 36 Hoàng Cầu, Hà Nội
              </span>
              <h3 className="abx-decade-title">Văn phòng 4 tầng &amp; Quy định giữ không gian văn minh</h3>
              <p className="abx-decade-desc">
                Trụ sở iKame hoạt động tại các tầng <strong>9, 10, 19 và 20</strong> tòa Peak View với đầy đủ phòng họp, booth gọi điện 1:1 và khu vực pantry chung.
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Đặt 8 phòng họp Peak View:</strong> Kiểm tra lịch trống 09:00–17:00 và đặt ngay trên trang <strong>Lịch làm việc</strong> của My iKame (tự đồng bộ Google Calendar).</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Nội quy văn phòng (21/08/2026):</strong> Thay dép công ty tại cửa, xếp lại ghế &amp; tắt màn hình sau khi họp, giữ sạch khu pantry sau khi dùng.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Thất lạc đồ (Lost &amp; Found):</strong> Điền form báo thất lạc để đội ngũ Admin &amp; Cleaning đối chiếu, phản hồi trong 1–2 ngày làm việc.</span>
                </li>
              </ul>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                <Link to="/calendar?action=book-room" className="gp-btn-primary">
                  Đặt phòng họp Peak View <ArrowRight size={14} />
                </Link>
                {phaseFlags.hasIWiki && (
                  <Link to="/iwiki?article=w-apps-launch" className="gp-btn-outline">
                    <BookOpen size={14} /> Xem bản đồ 4 tầng Peak View
                  </Link>
                )}
              </div>
            </div>

            <figure
              className="abx-decade-photo abx-shot-frame"
              onClick={() =>
                setZoomedShot({
                  src: peakviewPantryImg,
                  caption: 'Không gian làm việc & khu vực pantry sạch đẹp tại trụ sở Peak View',
                })
              }
            >
              <img src={peakviewPantryImg} alt="Khu vực pantry văn phòng Peak View của iKame" loading="lazy" decoding="async" />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </figure>
          </div>
        </div>
      ),
    },
    {
      id: 'it-security',
      group: '2. Văn phòng, Bảo mật IT & Thanh toán',
      eyebrow: 'Thông báo Bảo mật IT · 06/11/2026',
      title: 'Bảo mật IT, FortiClient VPN & Yêu cầu thiết bị',
      desc: 'Cách tạo ticket thiết bị/tài khoản trên IT Platform, quy định truy cập VPN từ xa, bật 2FA và an toàn dữ liệu AI.',
      icon: ShieldCheck,
      meta: 'IT Platform · VPN',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="abx-decade-stage">
            <div className="abx-decade-copy">
              <span className="abx-floor-tag">
                <ShieldCheck size={13} /> IT Platform · it.ikameglobal.com
              </span>
              <h3 className="abx-decade-title">Hỗ trợ IT tập trung &amp; Nguyên tắc bảo mật bắt buộc</h3>
              <p className="abx-decade-desc">
                Mọi yêu cầu cấp thiết bị, sửa máy, cài license phần mềm hay xin quyền truy cập đều gửi tập trung trên <strong>IT Platform</strong> (không tạo ticket mới trên Asana).
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Truy cập từ xa bằng FortiClient VPN:</strong> Chỉ dùng FortiClient VPN do IT cấp; <strong>không tự cài đặt Tailscale, AnyDesk</strong> hay phần mềm điều khiển từ xa trái phép.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Ngoại lệ kỹ thuật:</strong> Nếu công việc đặc thù cần công cụ riêng, bắt buộc tạo ticket trên IT Platform ghi rõ lý do và thời hạn để IT xét duyệt.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>Bảo vệ tài khoản:</strong> Luôn bật xác thực 2 bước (2FA) cho toàn bộ tài khoản công ty và đăng nhập qua hệ thống Platform SSO.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span><strong>An toàn dữ liệu AI:</strong> Không dán API key, secret token, mật khẩu, file <code>.env</code> hay thông tin định danh khách hàng (PII) vào AI.</span>
                </li>
              </ul>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                <Link to="/my-requests" className="gp-btn-primary">
                  Mở Đề xuất &amp; IT Platform <ArrowRight size={14} />
                </Link>
                {phaseFlags.hasIWiki && (
                  <Link to="/iwiki?article=w-ai-mcp" className="gp-btn-outline">
                    <Laptop size={14} /> Đọc Chính sách Bảo mật 06/11
                  </Link>
                )}
              </div>
            </div>

            <figure
              className="abx-decade-photo abx-shot-frame"
              onClick={() =>
                setZoomedShot({
                  src: PRODUCT_MEDIA.itplatform.heroImage,
                  caption: 'IT Platform · Cổng tiếp nhận yêu cầu thiết bị, VPN, tài khoản & hỗ trợ kỹ thuật',
                })
              }
            >
              <img src={PRODUCT_MEDIA.itplatform.heroImage} alt="Giao diện tiếp nhận yêu cầu trên IT Platform" loading="lazy" decoding="async" />
              <span className="abx-zoom-badge" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </figure>
          </div>
        </div>
      ),
    },
    {
      id: 'finance-contacts',
      group: '2. Văn phòng, Bảo mật IT & Thanh toán',
      eyebrow: 'Thanh toán chi phí & Đầu mối hỗ trợ',
      title: 'Thanh toán iFinance & Danh bạ đầu mối hỗ trợ',
      desc: 'Cách tạo đề nghị thanh toán chi phí công việc trên iFinance mới và danh bạ 5 đầu mối P&OD, L&D, iGoal, IT, Admin.',
      icon: Users,
      meta: 'iFinance · 5 đầu mối',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <article className="sup-info-panel warm">
            <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>iFinance · Phiên bản mới từ 13/11/2026</span>
            <h3 className="sup-panel-title">Thanh toán chi phí công việc như thế nào?</h3>
            <p className="sup-panel-desc">
              Khi phát sinh chi phí hợp lệ cho công việc (mua công cụ, tiếp khách, công tác, sự kiện team...), bạn tạo và theo dõi trạng thái duyệt thanh toán trực tiếp tại <code>ifinance.ikameglobal.com/expense-requests</code> kèm hóa đơn/chứng từ theo đúng định mức ngân sách của phòng Tài chính.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
              <Link to="/my-requests" className="gp-btn-primary">
                Theo dõi đề xuất của tôi <ArrowRight size={14} />
              </Link>
              {phaseFlags.hasIWiki && (
                <Link to="/iwiki?article=w-finance" className="gp-btn-outline">
                  <Receipt size={14} /> Xem hướng dẫn iFinance &amp; Legal
                </Link>
              )}
            </div>
          </article>

          <div className="sup-subhead">
            <h3>Cần hỏi trực tiếp? Liên hệ đúng đầu mối phụ trách</h3>
            <p>Bấm vào từng thẻ để mở nhanh công cụ tương ứng hoặc gửi email cho đầu mối:</p>
          </div>

          <div className="abx-contacts-grid">
            {SUPPORT_CONTACTS.map((ct) => {
              const targetTo = ct.to === '/support/learning' && !phaseFlags.hasIWiki ? '/icheck' : ct.to;
              return (
                <Link key={ct.group} to={targetTo} className="abx-contact-card">
                  <div className="abx-contact-group">{ct.group}</div>
                  <div className="abx-contact-name">{ct.name}</div>
                  <div className="abx-contact-email">{ct.email}</div>
                </Link>
              );
            })}
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <SupportTopicShell
        topicSlug="policies"
        topicLabel="Chính sách & phúc lợi"
        sectionId={sectionId}
        eyebrowIcon={<OfficialAppGlyph brandId="icheck" size={16} />}
        eyebrowText="Chính sách, Phúc lợi & Vận hành hằng ngày tại iKame"
        title="Chính sách, Phúc lợi & Quy định làm việc tại iKame"
        subtitle="Mọi quy định và quyền lợi hằng ngày tại iKame đều minh bạch và gắn với đúng công cụ thao tác: iCheck quản lý chấm công & ngày phép, P&OD chăm lo bảo hiểm & phúc lợi, Admin vận hành văn phòng Peak View, IT Platform lo thiết bị & bảo mật, còn iFinance xử lý thanh toán chi phí."
        primaryCta={{ label: 'Mở iCheck chấm công & phép', to: '/icheck' }}
        secondaryCta={{
          label: 'Kiểm tra thiếu công với AI',
          aiPrompt: 'Kiểm tra xem tháng này tôi có ngày nào thiếu công không',
        }}
        stats={POLICIES_STATS}
        overviewFlow={{
          kicker: 'Bức tranh tổng thể trong 1 phút',
          heading: '4 mảng chính sách & quyền lợi mọi iKamer cần nắm rõ',
          summary:
            'Bất cứ khi nào cần tra cứu về giờ giấc, quyền lợi hay cách gửi yêu cầu nội bộ, bạn chỉ cần chọn đúng 1 trong 4 mảng dưới đây.',
          steps: [
            {
              num: '01',
              title: 'Công & Phép (iCheck)',
              desc: 'Làm việc 08:30–18:00 (T2–T6), 12+ ngày phép năm và gửi 5 loại đơn duyệt 1 chạm qua iCheck.',
              toSectionId: 'working-hours-leave',
            },
            {
              num: '02',
              title: 'Phúc lợi & Bảo hiểm',
              desc: 'Ăn trưa 1.000.000đ/tháng, Bảo hiểm sức khỏe 2026 (có gói người thân), khám định kỳ & Company Trip.',
              toSectionId: 'benefits-insurance',
            },
            {
              num: '03',
              title: 'Văn phòng Peak View',
              desc: 'Không gian 4 tầng tại 36 Hoàng Cầu, đặt 8 phòng họp trên My iKame và báo thất lạc đồ Lost & Found.',
              toSectionId: 'office-peakview',
            },
            {
              num: '04',
              title: 'IT Platform & iFinance',
              desc: 'Gửi yêu cầu thiết bị/VPN qua IT Platform, tuân thủ bảo mật và thanh toán chi phí trên iFinance.',
              toSectionId: 'it-security',
            },
          ],
        }}
        sections={sections}
        aiStrip={{
          title: 'Bạn muốn kiểm tra nhanh số phép, bảo hiểm hay quy trình thanh toán?',
          sub: 'Trợ lý AI kiểm tra trực tiếp dữ liệu iCheck cá nhân và đối chiếu văn bản quy định mới nhất.',
          prompts: POLICIES_AI_PROMPTS,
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
