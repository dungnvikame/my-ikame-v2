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
  HelpCircle,
  Laptop,
  Layers,
  Maximize2,
  MessageSquareText,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  X,
} from 'lucide-react';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';
import { useApp } from '../context/AppContext';
import { SupportTopicShell, type TopicSectionDef } from './SupportTopicShell';

const GOALS_STATS = [
  { value: 'OKR → EKS', label: 'Mô hình mục tiêu', sub: 'Team đặt OKR · Cá nhân lập EKS' },
  { value: '2 kỳ / năm', label: 'Chu kỳ Checkpoint', sub: 'H1 (Tháng 6) & H2 (Tháng 12)' },
  { value: '70 / 30', label: 'Công thức đánh giá', sub: '70% Kết quả · 30% Giá trị cốt lõi' },
  { value: 'iGoal', label: 'Công cụ duy nhất', sub: 'igoal.ikameglobal.com' },
];

const EKS_DIRECTIONS = [
  {
    id: 'team',
    badge: 'Nhóm 01',
    title: 'Grow Your Team',
    en: 'Mục tiêu công việc & sản phẩm',
    icon: Users,
    desc: 'Những đầu việc cốt lõi gắn trực tiếp vào OKR của phòng ban/dự án — tạo ra kết quả đo đếm được cho người dùng, sản phẩm hoặc vận hành.',
    example: 'Ví dụ: Hoàn thành release tính năng X đúng hạn, giảm tỷ lệ lỗi xuống dưới 1%.',
    cadence: 'Thường chiếm tỷ trọng lớn nhất (60%–70%)',
    to: '/igoal/team',
    cta: 'Xem mục tiêu Team',
  },
  {
    id: 'yourself',
    badge: 'Nhóm 02',
    title: 'Grow Yourself',
    en: 'Phát triển bản thân (IDP)',
    icon: TrendingUp,
    desc: 'Mục tiêu nâng cấp năng lực của chính bạn trong 6 tháng: học kỹ năng chuyên môn, ứng dụng AI vào công việc, lấy chứng chỉ hoặc sẵn sàng cho vai trò mới.',
    example: 'Ví dụ: Ứng dụng AI rút ngắn 30% thời gian phân tích báo cáo; hoàn thành chứng chỉ chuyên môn.',
    cadence: 'Liên kết trực tiếp với quyền lợi tài trợ học phí',
    to: '/igoal/my-eks',
    cta: 'Mở My EKS của tôi',
  },
  {
    id: 'ikame',
    badge: 'Nhóm 03',
    title: 'Grow iKame',
    en: 'Đóng góp cho tập thể & văn hóa',
    icon: Flame,
    desc: 'Những đóng góp vượt khỏi phần việc cá nhân để cả tổ chức mạnh hơn: làm Buddy/Mentor cho người mới, viết tài liệu chia sẻ trên iWiki, cải tiến quy trình chung.',
    example: 'Ví dụ: Viết 2 bài đúc kết quy trình lên iWiki; chia sẻ 1 buổi Learn & Share nội bộ.',
    cadence: 'Được ghi nhận song song điểm Learning Pioneer',
    to: '/igoal/my-eks',
    cta: 'Xem gợi ý đóng góp',
  },
];

const CYCLE_MILESTONES = [
  {
    phase: 'Đầu kỳ (Tháng 1 & Tháng 7)',
    title: 'Chốt OKR team & Thiết lập bản My EKS',
    desc: 'Quản lý chia sẻ OKR 6 tháng của công ty/phòng ban. Bạn đề xuất các mục tiêu (E) và kết quả then chốt (KS) theo 3 nhóm, phân bổ tổng trọng số đúng 100/100 và thống nhất 1:1 cùng Quản lý trên iGoal.',
    tag: 'Thiết lập mục tiêu',
  },
  {
    phase: 'Hằng tuần & Hằng tháng',
    title: 'Báo cáo tuần 5 phút · 1:1 mỗi 2 tuần · Check-in tháng',
    desc: 'Giữ nhịp trao đổi đều đặn để không bị lệch hướng. Mỗi tháng 1 lần, bạn cập nhật % tiến độ từng KS và đính kèm dẫn chứng ngay trên iGoal.',
    tag: 'Theo dõi đều đặn',
  },
  {
    phase: 'Giữa kỳ (Tháng 3–4 & Tháng 9–10)',
    title: 'Rà soát giữa kỳ (Mid-cycle Review)',
    desc: 'Cùng Quản lý kiểm tra xem mục tiêu có còn sát với ưu tiên thực tế của sản phẩm/dự án hay không. Nếu bối cảnh thay đổi, hai bên có thể điều chỉnh lại KS hoặc trọng số cho phù hợp.',
    tag: 'Linh hoạt điều chỉnh',
  },
  {
    phase: 'Cuối kỳ (Tháng 6 & Tháng 12)',
    title: 'Performance Checkpoint chính thức (H1 & H2)',
    desc: 'Hoàn tất 5 bước đánh giá: Tự đánh giá trên iGoal, nhận góp ý ẩn danh 360° mẫu EARN, đối thoại 1:1 với Quản lý và chốt xếp loại 1–5 sao làm cơ sở ghi nhận, thưởng và lộ trình thăng tiến.',
    tag: 'Đánh giá & Ghi nhận',
  },
];

const REPORT_TYPES = [
  {
    id: 'weekly',
    label: 'Báo cáo tuần',
    tag: 'Mỗi cuối tuần · ~5 phút',
    title: 'Tóm tắt nhanh tuần vừa qua & ưu tiên tuần tới',
    desc: 'Dùng hằng tuần để Quản lý và team nắm được bạn đã hoàn thành gì, đang vướng ở đâu và cần hỗ trợ gì sớm — tránh dồn việc tới cuối tháng.',
    bullets: [
      '4 ý ngắn gọn: Kết quả nổi bật · Vướng mắc · Kế hoạch tuần tới · Đề xuất hỗ trợ',
      'Có thể lưu nháp trong tuần và gửi gọn vào chiều thứ Sáu',
      'Là đầu vào tự nhiên cho buổi trao đổi 1:1 mỗi 2 tuần với Quản lý',
    ],
    image: PRODUCT_MEDIA.igoal.heroImage,
    caption: 'iGoal · Giao diện My EKS & đồng bộ tiến độ báo cáo tuần',
    ctaLabel: 'Nhờ AI viết nháp báo cáo tuần',
    aiPrompt: 'Giúp tôi viết báo cáo tuần dựa trên kết quả công việc',
    to: '/igoal/reports',
  },
  {
    id: 'checkin',
    label: 'Báo cáo Check-in',
    tag: 'Mỗi tháng 1 lần',
    title: 'Cập nhật tiến độ % từng mục tiêu EKS kèm minh chứng',
    desc: 'Mỗi tháng một lần, bạn cập nhật tiến độ từng Key Success (KS) kèm số liệu/link minh chứng để cuối kỳ Checkpoint có sẵn đầy đủ dữ liệu.',
    bullets: [
      'Cập nhật % hoàn thành thực tế so với trọng số 100/100',
      'Ghi rõ dẫn chứng (link sản phẩm, báo cáo, kết quả đo đếm) & vướng mắc cần gỡ',
      'Quản lý phản hồi trực tiếp ngay trên từng KS trong iGoal',
    ],
    image: PRODUCT_MEDIA.igoal.heroImage,
    caption: 'iGoal · Cập nhật tiến độ từng KS theo trọng số 100/100',
    ctaLabel: 'Mở Check-in trên iGoal',
    to: '/igoal/my-eks',
  },
  {
    id: 'meeting',
    label: 'Báo cáo cuộc họp',
    tag: 'Sau họp quan trọng / 1:1',
    title: 'Chốt quyết định & đầu việc có rõ người phụ trách',
    desc: 'Ghi ngắn gọn các điểm đã thống nhất sau buổi 1:1, họp dự án hoặc review sản phẩm để mọi thành viên cùng nhìn một bản chốt duy nhất.',
    bullets: [
      'Ghi rõ ai làm gì (owner) và thời hạn hoàn thành (deadline)',
      'Chia sẻ ngay tới các thành viên liên quan trên iGoal',
      'Dễ tra cứu lại bối cảnh khi tổng kết kỳ Checkpoint',
    ],
    image: PRODUCT_MEDIA.igoal.bentoImages[0],
    caption: 'iGoal · Ghi nhận trao đổi & phản hồi liền mạch cùng đồng đội',
    ctaLabel: 'Mở mục Báo cáo iGoal',
    to: '/igoal/reports',
  },
  {
    id: 'adhoc',
    label: 'Báo cáo tức thời',
    tag: 'Khi có cột mốc / rủi ro',
    title: 'Thông báo ngay khi đạt kết quả lớn hoặc gặp rủi ro gấp',
    desc: 'Không cần đợi đến cuối tuần: dùng khi vừa ra mắt bản phát hành lớn, có kết quả A/B test nổi bật hoặc phát sinh rủi ro cần cấp trên hỗ trợ ngay.',
    bullets: [
      'Gắn trực tiếp vào mục tiêu E/KS liên quan trên iGoal',
      'Giúp Product, Tech, UA và P&OD phối hợp xử lý kịp thời',
      'Tự động lưu làm minh chứng thành tích cho kỳ đánh giá cuối kỳ',
    ],
    image: PRODUCT_MEDIA.igoal.bentoImages[1],
    caption: 'iGoal · Lưu vết minh chứng xuyên suốt cho kỳ Checkpoint',
    ctaLabel: 'Mở mục Báo cáo trên iGoal',
    to: '/igoal/reports',
  },
];

const CHECKPOINT_STEPS = [
  {
    id: 'cp-1',
    num: '01',
    title: 'P&OD mở kỳ Checkpoint',
    en: 'Kỳ H1 (Tháng 6) & H2 (Tháng 12)',
    icon: Calendar,
    desc: 'P&OD công bố lịch chi tiết từng mốc hạn trên iGoal và iNews, đồng thời xác nhận danh sách nhân sự đủ điều kiện tham gia kỳ đánh giá.',
    tip: 'Nhân sự mới đang thử việc (60 ngày đầu) đánh giá theo bản EKS Onboarding riêng, không áp lực theo kỳ đại trà.',
    to: '/igoal/checkpoint',
    cta: 'Xem trạng thái kỳ Checkpoint',
  },
  {
    id: 'cp-2',
    num: '02',
    title: 'iKamer Tự đánh giá (có AI hỗ trợ rà soát)',
    en: 'Self-Review dựa trên minh chứng Check-in',
    icon: Sparkles,
    desc: 'Bạn tổng hợp kết quả đạt được, dẫn chứng thực tế, nỗ lực và bài học trong 6 tháng từ lịch sử Check-in. Tính năng AI Nhận xét trên iGoal gợi ý các điểm còn thiếu để bạn làm rõ tác động hơn.',
    tip: 'AI chỉ gợi ý để bạn viết rõ ràng hơn — bạn luôn là người quyết định nội dung cuối cùng.',
    to: '/igoal/checkpoint',
    cta: 'Mở màn hình Tự đánh giá',
  },
  {
    id: 'cp-3',
    num: '03',
    title: 'Góp ý ẩn danh 360° (Mẫu EARN)',
    en: 'Góc nhìn khách quan từ người cùng làm việc',
    icon: MessageSquareText,
    desc: 'Đồng nghiệp trực tiếp phối hợp gửi phản hồi ẩn danh theo 4 bước EARN (Bối cảnh · Hành động · Tác động · Gợi ý) giúp bạn nhìn thấy điểm mạnh và điểm cần cải thiện.',
    tip: 'Hệ thống ẩn danh người viết góp ý để mọi phản hồi đều thẳng thắn, khách quan và mang tính xây dựng.',
    to: '/igoal/feedback-360',
    cta: 'Mở Feedback 360 mẫu EARN',
  },
  {
    id: 'cp-4',
    num: '04',
    title: 'Đối thoại 1:1 cùng Quản lý trực tiếp',
    en: 'Trao đổi hai chiều · Minh bạch căn cứ',
    icon: Users,
    desc: 'Bạn và Quản lý cùng ngồi lại trao đổi dựa trên 70% kết quả công việc (iKameWHAT), 30% cách làm việc theo giá trị cốt lõi (iKameHOW) và tổng hợp góp ý 360°.',
    tip: 'Nên đặt trước phòng họp riêng (như Recognition Booth · Tầng 9) để buổi 1:1 thoải mái và tập trung nhất.',
    to: '/calendar?action=book-room',
    cta: 'Đặt phòng họp 1:1 Peak View',
  },
  {
    id: 'cp-5',
    num: '05',
    title: 'Hội đồng hiệu chỉnh & Chốt Rating (1–5 sao)',
    en: 'Đảm bảo công bằng giữa các đội ngũ',
    icon: Award,
    desc: 'Hội đồng Review hiệu chỉnh chéo giữa các team để giữ mặt bằng đánh giá công bằng (đạt mức 4–5 sao yêu cầu iKameHOW ≥ 3), sau đó công bố kết quả chính thức cho bạn.',
    tip: 'Nếu có điểm chưa rõ hoặc muốn trao đổi lại, bạn luôn có quyền phản hồi trực tiếp với Quản lý hoặc P&OD.',
    to: '/igoal/checkpoint',
    cta: 'Xem chi tiết tiêu chí Rating',
  },
];

const EARN_PILLS = [
  { letter: 'E', title: 'Event · Bối cảnh', desc: 'Tình huống hoặc dự án cụ thể bạn đã làm việc cùng.' },
  { letter: 'A', title: 'Action · Hành động', desc: 'Hành vi thực tế bạn quan sát được (không suy diễn cảm tính).' },
  { letter: 'R', title: 'Result · Tác động', desc: 'Hành động đó ảnh hưởng thế nào tới tiến độ, sản phẩm hoặc team.' },
  { letter: 'N', title: 'Next · Gợi ý tiếp', desc: 'Điều nên tiếp tục phát huy hoặc thử điều chỉnh trong kỳ tới.' },
];

const IGOAL_MODULES = [
  {
    num: '01',
    title: 'My EKS — Đặt & theo dõi mục tiêu cá nhân',
    desc: 'Tạo mục tiêu theo 3 nhóm, nhập trọng số đủ 100/100, gửi Quản lý duyệt và cập nhật % hoàn thành hằng tháng.',
    to: '/igoal/my-eks',
    cta: 'Mở My EKS',
  },
  {
    num: '02',
    title: 'Mục tiêu Team — Nhìn bức tranh chung phòng ban',
    desc: 'Xem OKR của phòng ban và công ty để đảm bảo mục tiêu cá nhân của bạn đang đồng bộ đúng hướng.',
    to: '/igoal/team',
    cta: 'Xem Mục tiêu Team',
  },
  {
    num: '03',
    title: 'Báo cáo — Viết báo cáo tuần, Check-in & cuộc họp',
    desc: 'Lưu nháp và gửi nhanh 4 loại báo cáo định kỳ, toàn bộ lịch sử được gom sẵn cho kỳ đánh giá cuối kỳ.',
    to: '/igoal/reports',
    cta: 'Mở Báo cáo',
  },
  {
    num: '04',
    title: 'Checkpoint & Feedback 360 — Đánh giá 6 tháng',
    desc: 'Viết bản tự đánh giá (có AI gợi ý rà soát), gửi/nhận góp ý 360° ẩn danh và xem kết quả Rating 1–5 sao.',
    to: '/igoal/checkpoint',
    cta: 'Mở Checkpoint',
  },
];

const GOALS_FAQS = [
  {
    q: 'Tôi mới vào công ty (đang thử việc 60 ngày), tôi có phải làm Checkpoint ngay không?',
    a: 'Không. Trong 60 ngày thử việc, bạn và Quản lý sẽ thống nhất bản EKS Onboarding (kỳ vọng riêng cho giai đoạn thử việc) và đánh giá tại mốc kết thúc thử việc. Sau khi ký hợp đồng chính thức và đủ thời gian theo quy định kỳ, bạn mới tham gia kỳ Checkpoint H1/H2.',
  },
  {
    q: 'Trong 6 tháng nếu dự án thay đổi, tôi có được sửa lại EKS giữa kỳ không?',
    a: 'Có. Mục tiêu tại iKame mang tính linh hoạt theo thực tế kinh doanh. Bạn chỉ cần trao đổi 1:1 với Quản lý và cập nhật lại KS hoặc phân bổ lại trọng số sao cho tổng vẫn bằng 100/100.',
  },
  {
    q: 'Góp ý Feedback 360° có thực sự ẩn danh không?',
    a: 'Có. Người nhận góp ý sẽ chỉ nhìn thấy nội dung phản hồi tổng hợp mà không biết cụ thể đồng nghiệp nào đã viết, giúp mọi người thoải mái chia sẻ thẳng thắn trên tinh thần xây dựng.',
  },
  {
    q: 'Tại sao công thức đánh giá là 70% iKameWHAT + 30% iKameHOW, và điều kiện HOW ≥ 3 là gì?',
    a: 'iKame coi trọng cả kết quả bạn tạo ra (70% WHAT) lẫn cách bạn phối hợp và sống với 6 Giá trị cốt lõi (30% HOW). Vì vậy để đạt xếp loại xuất sắc 4–5 sao, ngoài kết quả tốt bạn cần đạt điểm iKameHOW tối thiểu từ 3/5 trở lên.',
  },
];

const GOALS_AI_PROMPTS = [
  {
    label: 'Giải thích sự khác nhau giữa OKR và EKS tại iKame',
    prompt: 'OKR và My EKS tại iKame khác nhau thế nào, cách chia trọng số 100/100 ra sao?',
  },
  {
    label: 'Viết nháp báo cáo tuần từ tiến độ EKS',
    prompt: 'Giúp tôi viết báo cáo tuần dựa trên kết quả công việc',
  },
  {
    label: 'Hướng dẫn Tự đánh giá & Feedback 360 (EARN)',
    prompt: 'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360',
  },
];

interface GoalsTopicViewProps {
  sectionId?: string;
}

export const GoalsTopicView: React.FC<GoalsTopicViewProps> = ({ sectionId }) => {
  const navigate = useNavigate();
  const { phaseFlags } = useApp();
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

  const sections: TopicSectionDef[] = [
    {
      id: 'okr-eks',
      group: '1. Hiểu khái niệm & Cách đánh giá',
      groupDesc: 'Dành cho người mới bắt đầu — giải thích rõ từng khái niệm, lịch trình cả năm và luật chơi đánh giá.',
      eyebrow: 'Khái niệm nền tảng',
      title: 'OKR là gì? EKS là gì?',
      desc: 'Phân biệt OKR của công ty/team với bản EKS cá nhân, hiểu 3 nhóm mục tiêu và cách chia trọng số 100/100.',
      icon: Target,
      meta: 'Nên đọc đầu tiên',
      renderDetail: () => (
        <div className="sup-detail-stack">
          {/* Plain-language side-by-side comparison */}
          <div className="sup-compare-grid">
            <article className="sup-info-panel">
              <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>Cấp Công ty &amp; Phòng ban</span>
              <h3 className="sup-panel-title">OKR là gì?</h3>
              <p className="sup-panel-desc">
                <strong>OKR</strong> (<em>Objectives &amp; Key Results</em> — Mục tiêu &amp; Kết quả then chốt) là cách Ban lãnh đạo và từng phòng ban xác định <strong>đích đến lớn trong 6 tháng</strong> và các con số đo lường thành công chung của cả tập thể.
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>Giúp mọi thành viên nhìn chung một hướng, biết sản phẩm/team ưu tiên điều gì nhất.</span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>Được công khai trong mục <strong>Mục tiêu Team</strong> trên iGoal.</span>
                </li>
              </ul>
            </article>

            <article className="sup-info-panel warm">
              <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>Cấp Cá nhân mỗi iKamer</span>
              <h3 className="sup-panel-title">EKS (My EKS) là gì?</h3>
              <p className="sup-panel-desc">
                <strong>EKS</strong> (<em>Expectations &amp; Key Successes</em> — Kỳ vọng &amp; Tiêu chí thành công) là bản mục tiêu cá nhân của bạn trong 6 tháng, chuyển hóa từ OKR của team thành các đầu việc có <strong>đơn vị đo cụ thể</strong> và <strong>tổng trọng số đúng 100/100</strong>.
              </p>
              <ul className="abx-check-list">
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>Giúp bạn và Quản lý thống nhất rõ ngay từ đầu kỳ: <em>“Làm tốt là đạt được gì?”</em></span>
                </li>
                <li>
                  <CheckCircle2 size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0, marginTop: 2 }} />
                  <span>Chia thành <strong>3 nhóm cân bằng</strong> dưới đây, không chỉ có việc dự án mà còn có sự phát triển của chính bạn.</span>
                </li>
              </ul>
            </article>
          </div>

          <div className="sup-subhead">
            <h3>3 nhóm mục tiêu trong bản My EKS (tổng trọng số = 100/100)</h3>
            <p>Mỗi Key Success (KS) đều có trọng số % riêng phản ánh mức độ ưu tiên. Cộng tất cả các KS của bạn lại sẽ bằng đúng 100.</p>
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
                  <div className="sup-example-box">{dir.example}</div>
                  <div className="abx-topic-card-meta">{dir.cadence}</div>
                  <Link to={dir.to} className="abx-micro-link" style={{ marginTop: 'auto', paddingTop: 4 }}>
                    {dir.cta} <ArrowRight size={13} />
                  </Link>
                </article>
              );
            })}
          </div>
        </div>
      ),
    },
    {
      id: 'cycle',
      group: '1. Hiểu khái niệm & Cách đánh giá',
      eyebrow: 'Lịch trình cả năm',
      title: 'Chu kỳ mục tiêu & Đánh giá của công ty',
      desc: 'Các mốc thời gian trong kỳ H1 (Tháng 1–6), H2 (Tháng 7–12) và lộ trình riêng cho nhân sự thử việc 60 ngày.',
      icon: Calendar,
      meta: 'H1 & H2 hằng năm',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="sup-timeline-list">
            {CYCLE_MILESTONES.map((m, idx) => (
              <article key={m.phase} className="sup-timeline-item">
                <div className="sup-timeline-badge tabular">0{idx + 1}</div>
                <div className="sup-timeline-body">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 4 }}>
                    <span className="sup-timeline-phase">{m.phase}</span>
                    <span className="badge badge-neutral" style={{ height: 21, fontSize: 11 }}>{m.tag}</span>
                  </div>
                  <h3 className="sup-timeline-title">{m.title}</h3>
                  <p className="sup-timeline-desc">{m.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <article className="sup-info-panel warm">
            <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>Dành riêng cho nhân sự mới</span>
            <h3 className="sup-panel-title">Giai đoạn thử việc 60 ngày vận hành thế nào?</h3>
            <p className="sup-panel-desc">
              Trong 2 tháng đầu gia nhập iKame, bạn <strong>chưa cần làm kỳ Checkpoint H1/H2</strong> ngay. Thay vào đó, Quản lý sẽ cùng bạn thiết lập bản <strong>EKS Onboarding 60 ngày</strong> gồm các đầu việc hội nhập rõ ràng cho mốc 30 ngày và 60 ngày, giúp bạn nắm vững công việc và nhận phản hồi sớm để ký hợp đồng chính thức suôn sẻ.
            </p>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 4 }}>
              <Link to="/igoal/my-eks" className="gp-btn-primary">
                Xem My EKS của tôi <ArrowRight size={14} />
              </Link>
              {phaseFlags.hasOnboarding && (
                <Link to="/onboarding" className="gp-btn-outline">
                  Mở Hành trình 60 ngày
                </Link>
              )}
            </div>
          </article>
        </div>
      ),
    },
    {
      id: 'checkpoint',
      group: '1. Hiểu khái niệm & Cách đánh giá',
      eyebrow: 'Đánh giá công bằng & Minh bạch',
      title: 'Cách thức đánh giá Checkpoint & Góp ý 360°',
      desc: 'Giải thích công thức 70% iKameWHAT + 30% iKameHOW, 5 bước Checkpoint và mẫu viết góp ý ẩn danh EARN.',
      icon: Award,
      meta: '70% WHAT · 30% HOW',
      renderDetail: () => (
        <div className="sup-detail-stack">
          {/* Plain-language explanation of 70/30 formula */}
          <div className="sup-compare-grid">
            <article className="sup-info-panel warm">
              <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>70% trọng số điểm</span>
              <h3 className="sup-panel-title">iKameWHAT — Kết quả bạn tạo ra</h3>
              <p className="sup-panel-desc">
                Đánh giá mức độ hoàn thành các mục tiêu đã thống nhất trong bản <strong>My EKS</strong>, chất lượng đầu ra và giá trị thực tế mang lại cho sản phẩm, team và công ty.
              </p>
            </article>

            <article className="sup-info-panel">
              <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>30% trọng số điểm · Cần ≥ 3 để đạt 4–5★</span>
              <h3 className="sup-panel-title">iKameHOW — Cách bạn làm việc</h3>
              <p className="sup-panel-desc">
                Đánh giá cách bạn phối hợp đồng đội và thể hiện <strong>6 Giá trị cốt lõi</strong> của iKame (Chính trực, Tôn trọng, Chủ động, Đồng đội, Khách hàng làm trọng tâm, Không ngừng phát triển).
              </p>
            </article>
          </div>

          <div className="sup-subhead">
            <h3>Quy trình 5 bước của một kỳ Checkpoint</h3>
            <p>Bấm chọn từng bước để xem chi tiết bạn cần chuẩn bị gì ở giai đoạn đó.</p>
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

          <div className="sup-subhead">
            <h3>Mẫu viết Góp ý ẩn danh 360° (Cấu trúc EARN)</h3>
            <p>Khi gửi góp ý cho đồng nghiệp trên iGoal, hãy bám theo 4 chữ cái dưới đây để lời góp ý rõ ràng và hữu ích nhất:</p>
          </div>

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
        </div>
      ),
    },
    {
      id: 'reports',
      group: '2. Thực hành hằng ngày & Công cụ iGoal',
      groupDesc: 'Cách viết báo cáo ngắn gọn, hướng dẫn thao tác trên iGoal và giải đáp thắc mắc thường gặp.',
      eyebrow: 'Nhịp bám sát hằng tuần & hằng tháng',
      title: 'Cách thức báo cáo & Check-in định kỳ',
      desc: 'Khi nào viết Báo cáo tuần, Check-in tháng, Báo cáo cuộc họp hay Báo cáo tức thời để cuối kỳ luôn nhẹ nhàng.',
      icon: FileCheck2,
      meta: '4 loại báo cáo',
      renderDetail: () => (
        <div className="sup-detail-stack">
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
                {activeReport.aiPrompt && phaseFlags.hasAiAssistant ? (
                  <button
                    type="button"
                    className="gp-btn-primary"
                    onClick={() => navigate(`/assistant?prompt=${encodeURIComponent(activeReport.aiPrompt!)}`)}
                  >
                    <Sparkles size={14} /> {activeReport.ctaLabel}
                  </button>
                ) : (
                  <Link to={activeReport.to || '/igoal/reports'} className="gp-btn-outline">
                    {activeReport.aiPrompt ? 'Mở mục Báo cáo iGoal' : activeReport.ctaLabel} <ArrowRight size={14} />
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
        </div>
      ),
    },
    {
      id: 'igoal-guide',
      group: '2. Thực hành hằng ngày & Công cụ iGoal',
      eyebrow: 'Hướng dẫn thao tác công cụ',
      title: 'Hướng dẫn sử dụng công cụ iGoal',
      desc: 'Làm quen 4 khu vực chính trên iGoal (igoal.ikameglobal.com) để tự tin đặt EKS, Check-in và làm Checkpoint.',
      icon: Laptop,
      meta: '4 bước thao tác',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="sup-compare-grid">
            {IGOAL_MODULES.map((mod) => (
              <article key={mod.num} className="sup-info-panel">
                <span className="abx-chip accent" style={{ alignSelf: 'flex-start' }}>Khu vực {mod.num}</span>
                <h3 className="sup-panel-title">{mod.title}</h3>
                <p className="sup-panel-desc">{mod.desc}</p>
                <Link to={mod.to} className="abx-micro-link" style={{ marginTop: 'auto', paddingTop: 6 }}>
                  {mod.cta} <ArrowRight size={13} />
                </Link>
              </article>
            ))}
          </div>

          <figure
            className="abx-hero-stage abx-shot-stage"
            style={{ margin: 0 }}
            onClick={() =>
              setZoomedShot({
                src: PRODUCT_MEDIA.igoal.heroImage,
                caption: 'iGoal · Giao diện thiết lập My EKS 3 nhóm, trọng số 100/100 & theo dõi tiến độ',
              })
            }
          >
            <img
              src={PRODUCT_MEDIA.igoal.heroImage}
              alt="Giao diện My EKS 3 nhóm và trọng số 100/100 trên iGoal"
              decoding="async"
            />
            <span className="abx-photo-pill">
              <Target size={12} /> iGoal · Bấm vào ảnh để phóng to giao diện thực tế
            </span>
            <span className="abx-zoom-badge" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </figure>

          {phaseFlags.hasIWiki && (
            <div className="abx-dual-cta">
              <article className="abx-cta-card neutral">
                <span className="abx-cta-kicker">Tài liệu chi tiết trên iWiki</span>
                <h3 className="abx-cta-title">Sổ tay iGoal &amp; Cẩm nang Checkpoint đầy đủ</h3>
                <p className="abx-cta-desc">
                  Xem tài liệu gốc từng bước chụp màn hình, hướng dẫn tạo EKS onboarding/chính thức và quy định hiệu chỉnh Rating.
                </p>
                <div className="abx-cta-actions">
                  <Link to="/iwiki?article=w-okr-cfr" className="gp-btn-outline">
                    <Layers size={14} /> Sổ tay iGoal 11/2026
                  </Link>
                  <Link to="/iwiki?article=w-eks-mgr" className="gp-btn-outline">
                    <BookOpen size={14} /> Cẩm nang Checkpoint
                  </Link>
                </div>
              </article>
            </div>
          )}
        </div>
      ),
    },
    {
      id: 'faq-contacts',
      group: '2. Thực hành hằng ngày & Công cụ iGoal',
      eyebrow: 'Giải đáp nhanh & Hỗ trợ trực tiếp',
      title: 'Câu hỏi thường gặp & Đầu mối hỗ trợ',
      desc: 'Trả lời những băn khoăn phổ biến nhất của người mới về thử việc, sửa EKS giữa kỳ, ẩn danh 360° và đầu mối liên hệ.',
      icon: HelpCircle,
      meta: '4 câu hỏi hay gặp',
      renderDetail: () => (
        <div className="sup-detail-stack">
          <div className="sup-faq-list">
            {GOALS_FAQS.map((item) => (
              <article key={item.q} className="sup-faq-item">
                <h3 className="sup-faq-q">{item.q}</h3>
                <p className="sup-faq-a">{item.a}</p>
              </article>
            ))}
          </div>

          <div className="abx-contact-note">
            Đầu mối nghiệp vụ OKR / EKS / Checkpoint: <strong>Đỗ Ngọc Anh</strong> (anhdn@ikameglobal.com) · Hỗ trợ kỹ thuật công cụ iGoal:{' '}
            <strong>Lê Đăng Hoàng Đạt</strong>
          </div>
        </div>
      ),
    },
  ];

  return (
    <>
      <SupportTopicShell
        topicSlug="goals"
        topicLabel="Mục tiêu"
        sectionId={sectionId}
        eyebrowIcon={<OfficialAppGlyph brandId="igoal" size={16} />}
        eyebrowText="Mục tiêu & Đánh giá hiệu suất tại iKame"
        title="Quản lý mục tiêu & Đánh giá nhân sự tại iKame"
        subtitle="Tại iKame, mục tiêu được định hướng từ OKR công ty/phòng ban xuống bản EKS của từng cá nhân, theo dõi đều đặn qua báo cáo tuần & Check-in tháng, và đánh giá công bằng 2 kỳ Checkpoint mỗi năm trên hệ thống iGoal."
        primaryCta={{ label: 'Mở iGoal · My EKS', to: '/igoal/my-eks' }}
        secondaryCta={{
          label: 'Hỏi AI về OKR / EKS',
          aiPrompt: 'OKR và My EKS tại iKame khác nhau thế nào, người mới cần bắt đầu từ đâu?',
        }}
        stats={GOALS_STATS}
        overviewFlow={{
          kicker: 'Bức tranh tổng thể trong 1 phút',
          heading: 'Mục tiêu & Đánh giá tại iKame vận hành qua 4 bước nào?',
          summary:
            'Dù bạn là nhân sự mới hay đã làm việc lâu năm, toàn bộ vòng đời mục tiêu tại iKame đều đi theo một mạch đơn giản gồm 4 bước dưới đây. Bấm vào từng bước để đọc hướng dẫn chi tiết.',
          steps: [
            {
              num: '01',
              title: 'Đặt mục tiêu (OKR → EKS)',
              desc: 'Từ OKR của phòng ban, bạn tạo bản EKS cá nhân gồm 3 nhóm (tổng trọng số 100/100) và chốt với Quản lý.',
              toSectionId: 'okr-eks',
            },
            {
              num: '02',
              title: 'Theo dõi (Báo cáo & Check-in)',
              desc: 'Viết báo cáo tuần (~5 phút), họp 1:1 mỗi 2 tuần và cập nhật tiến độ Check-in tháng kèm minh chứng.',
              toSectionId: 'reports',
            },
            {
              num: '03',
              title: 'Đánh giá (Checkpoint & 360°)',
              desc: 'Mỗi 6 tháng (Tháng 6 & 12), bạn tự đánh giá, nhận góp ý 360° ẩn danh và chấm 70% Kết quả + 30% Giá trị.',
              toSectionId: 'checkpoint',
            },
            {
              num: '04',
              title: 'Thao tác trên iGoal',
              desc: 'Mọi thao tác đặt mục tiêu, viết báo cáo, Check-in và xem Rating đều thực hiện tập trung trên iGoal.',
              toSectionId: 'igoal-guide',
            },
          ],
        }}
        sections={sections}
        aiStrip={{
          title: 'Vẫn còn băn khoăn về OKR, My EKS hay kỳ Checkpoint?',
          sub: 'Chọn nhanh một câu hỏi để Trợ lý AI giải thích theo tình huống cụ thể của bạn.',
          prompts: GOALS_AI_PROMPTS,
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
