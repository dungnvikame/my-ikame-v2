import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Building2,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronsUpDown,
  GraduationCap,
  HeartHandshake,
  Home,
  Maximize2,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  Ticket,
  X,
  type LucideIcon,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { LensKey } from '../types';
import { OfficialAppGlyph, OfficialWorkspaceApp, toLaunchableInternalApp } from '../lib/workspaceApps';
import { HOME_OVERVIEW_SHOT, PRODUCT_MEDIA } from '../lib/productScreenshots';
import { ProductBrandId } from '../lib/productCatalog';
import { CoreAppsDock } from '../components/CoreAppsDock';

interface SupportTopic {
  slug: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  toneBg: string;
  toneFg: string;
  highlights: { title: string; desc: string }[];
  actions: { label: string; to?: string; aiPrompt?: string; primary?: boolean }[];
}

const SUPPORT_TOPICS: SupportTopic[] = [
  {
    slug: 'about',
    title: 'Về iKame',
    tagline: 'Định vị My iKame, hệ sinh thái sản phẩm nội bộ và hành trình dành cho New iKamer.',
    icon: Building2,
    toneBg: 'var(--info-bg)',
    toneFg: 'var(--info-fg)',
    highlights: [
      { title: 'My iKame — Điểm bắt đầu ngày làm việc', desc: 'Kết nối Web & Mobile App để iKamer nắm thông tin liên quan, xử lý các việc thường xuyên và đi đúng tới hệ thống chuyên sâu.' },
      { title: 'Hệ sinh thái công cụ nội bộ', desc: 'Gồm iCheck, iGoal V2, iWiki, Bản tin COM, IT Platform, HRIS, iHiring, iRefer cùng các nền tảng chuyên môn (BI Platform, MGIS, NMS, iSupport, iQA).' },
      { title: 'Hành trình hội nhập cho New iKamer', desc: 'Tài liệu hướng dẫn trên iWiki, kỳ EKS Onboarding riêng trên iGoal và lộ trình hội nhập đồng hành cùng Buddy & P&OD.' },
    ],
    actions: [
      { label: 'Xem tài liệu trên iWiki', to: '/iwiki/space/my-ikame', primary: true },
      { label: 'Khám phá Bản tin nội bộ', to: '/icom/feed' },
      { label: 'Tìm danh bạ đồng nghiệp', to: '/search?tab=people' },
    ],
  },
  {
    slug: 'goals',
    title: 'Mục tiêu (iGoal V2)',
    tagline: 'Thiết lập OKR/EKS theo 3 hướng, Báo cáo 4 hạng mục, Checkpoint 5 bước và Feedback 360.',
    icon: Target,
    toneBg: 'var(--ikame-orange-subtle)',
    toneFg: 'var(--ikame-orange)',
    highlights: [
      { title: 'Thiết lập OKR & EKS theo kỳ (H1, H2, Onboarding)', desc: 'Mỗi iKamer đặt EKS theo 3 hướng (Bản thân, Team, Công ty); nhân sự thử việc có kỳ EKS Onboarding riêng.' },
      { title: 'Báo cáo & Check-in có căn cứ', desc: 'Hỗ trợ 4 hạng mục báo cáo (Tuần, Tức thời, Cuộc họp, Check-in), lưu nháp riêng, gửi nhiều nơi và chia sẻ ngoài phạm vi.' },
      { title: 'Checkpoint minh bạch & Feedback 360 ẩn danh', desc: 'Quy trình rõ ràng từ tự đánh giá → họp 1:1 → hiệu chỉnh công bằng → xác nhận; Feedback 360 ẩn danh với người nhận.' },
    ],
    actions: [
      { label: 'Mở iGoal · My EKS', to: '/igoal/my-eks', primary: true },
      { label: 'Check-in OKR nhanh với AI', aiPrompt: 'Check-in OKR tuần này' },
      { label: 'Xem tài liệu Checkpoint trên iWiki', to: '/iwiki' },
    ],
  },
  {
    slug: 'knowledge',
    title: 'Tri thức (iWiki)',
    tagline: 'Bộ não tri thức chung của iKame — tìm kiếm toàn văn, iWiki AI 3 chế độ và duyệt bài chuẩn.',
    icon: BookOpen,
    toneBg: 'var(--warning-bg)',
    toneFg: 'var(--warning-fg)',
    highlights: [
      { title: 'Tìm kiếm thông minh & Tóm tắt AI', desc: 'Tìm toàn văn theo Space đơn vị, tác giả, thời gian; iWiki tự tóm tắt nội dung kèm danh sách nguồn tham khảo và tỷ lệ liên quan.' },
      { title: 'iWiki AI đa chế độ', desc: 'Hỏi đáp tri thức nội bộ, tải tài liệu cho AI đọc và chọn chế độ Nhanh, Tư duy hoặc Pro.' },
      { title: 'Đọc, soạn & duyệt bài chuẩn hoá', desc: 'Hỗ trợ giao diện đọc Sáng/Tối/Sepia/Paper/Dawn, lưu nháp tự động và quy trình gửi phê duyệt chặt chẽ theo quyền.' },
    ],
    actions: [
      { label: 'Mở iWiki Home', to: '/iwiki', primary: true },
      { label: 'Hỏi iWiki AI', to: '/iwiki/ai' },
      { label: 'Soạn nháp bài viết mới', aiPrompt: 'Soạn nháp tài liệu iWiki mới' },
    ],
  },
  {
    slug: 'learning',
    title: 'Học tập & phát triển',
    tagline: 'Phát triển năng lực, chuỗi Workshop nội bộ và tích luỹ tri thức trên iWiki.',
    icon: GraduationCap,
    toneBg: 'var(--violet-bg)',
    toneFg: 'var(--violet-fg)',
    highlights: [
      { title: 'Phát triển theo 3 hướng EKS', desc: 'Gắn mục tiêu phát triển bản thân song song mục tiêu Team và Công ty ngay trong kỳ EKS trên iGoal V2.' },
      { title: 'Nhật ký đóng góp & Phản hồi 360', desc: 'Ghi nhận đóng góp xuyên suốt kỳ và lắng nghe góc nhìn đa chiều qua Feedback 360 để nâng cấp năng lực.' },
      { title: 'Workshop & Chia sẻ chuyên môn', desc: 'Các buổi chia sẻ Product, Engineering, AI & Data được truyền thông tập trung tại mục Sự kiện của iCom.' },
    ],
    actions: [
      { label: 'Xem sự kiện & Workshop', to: '/icom/events', primary: true },
      { label: 'Mở kho tri thức iWiki', to: '/iwiki' },
      { label: 'Xem Hồ sơ cá nhân', to: '/profile' },
    ],
  },
  {
    slug: 'policies',
    title: 'Chấm công, IT & Quy trình',
    tagline: 'Chấm công & đề xuất qua iCheck, yêu cầu thiết bị qua IT Platform và quản lý hồ sơ HRIS.',
    icon: HeartHandshake,
    toneBg: 'var(--success-bg)',
    toneFg: 'var(--success-fg)',
    highlights: [
      { title: 'Chấm công & Đề xuất (iCheck)', desc: 'Chấm công theo thời gian thực ngay từ My iKame; tạo và theo dõi đề xuất nghỉ phép, WFH, đi muộn/về sớm; quản lý duyệt nhanh qua Slack.' },
      { title: 'Yêu cầu hỗ trợ IT (IT Platform)', desc: 'Cổng tập trung thay thế Form Asana cũ để gửi yêu cầu thiết bị, tài khoản và phối hợp minh bạch cùng IT, Accounting, TA.' },
      { title: 'Hồ sơ cá nhân & Quyền dữ liệu (HRIS)', desc: 'Xem thông tin nhân sự đồng bộ từ HRIS, chỉ chỉnh sửa các trường trong allowlist P&OD duyệt và kiểm soát chặt quyền truy cập.' },
    ],
    actions: [
      { label: 'Mở iCheck chấm công & phép', to: '/icheck', primary: true },
      { label: 'Theo dõi Đề xuất của tôi', to: '/my-requests' },
      { label: 'Hỏi AI về quy trình nội bộ', aiPrompt: 'Quy trình chấm công và tạo đề xuất trên iCheck như thế nào?' },
    ],
  },
];

const OVERVIEW_ANCHORS = [
  { id: 'ov-day', label: 'Một ngày cùng My iKame' },
  { id: 'ov-ai', label: 'AI & MCP' },
  { id: 'ov-journey', label: 'Hành trình iKamer' },
  { id: 'ov-ecosystem', label: 'Hệ sinh thái' },
  { id: 'ov-faq', label: 'Hỏi đáp & Hỗ trợ' },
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
    desc: 'Cập nhật tiến độ mục tiêu 3 hướng trên iGoal V2, lưu nhật ký đóng góp xuyên suốt kỳ và theo dõi lịch làm việc đồng bộ.',
    image: PRODUCT_MEDIA.igoal.heroImage,
    caption: 'iGoal V2 · My EKS & tiến trình Checkpoint minh bạch',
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

type AiModeId = 'brief' | 'wfh' | 'wiki' | 'eks';

const AI_QUICK_MODES: {
  id: AiModeId;
  label: string;
  prompt: string;
  icon: LucideIcon;
  mcpTag: string;
}[] = [
  {
    id: 'brief',
    label: 'Việc hôm nay',
    prompt: 'Hôm nay tôi cần ưu tiên những việc gì?',
    icon: Sun,
    mcpTag: 'icheck · igoal · calendar',
  },
  {
    id: 'wfh',
    label: 'Đăng ký WFH',
    prompt: 'Đăng ký WFH thứ 2 tuần sau và báo cho Quản lý',
    icon: Home,
    mcpTag: 'icheck.create_wfh_request',
  },
  {
    id: 'wiki',
    label: 'Hỏi iWiki AI',
    prompt: 'Quy định bảo lưu phép năm & nghỉ phép tại iKame là gì?',
    icon: BookOpen,
    mcpTag: 'iwiki.search_rag · 96% khớp',
  },
  {
    id: 'eks',
    label: 'Check-in OKR',
    prompt: 'Giúp tôi tóm tắt nháp báo cáo Check-in OKR tuần này',
    icon: Target,
    mcpTag: 'igoal.draft_weekly_checkin',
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
    desc: 'Đặt My EKS 3 hướng trên iGoal V2, tích luỹ căn cứ qua từng tuần, nhận Feedback 360 ẩn danh và bước vào Checkpoint công bằng.',
    stat: 'Liên kết mục tiêu 3 tầng: Công ty · Team · Bản thân',
    bullets: [
      'Báo cáo 4 hạng mục tự động gom thành căn cứ Checkpoint',
      'Feedback 360 ẩn danh khuyến khích góp ý xây dựng',
      'iWiki 4.0 + iWiki AI giúp học nhanh từ tri thức toàn công ty',
    ],
    image: PRODUCT_MEDIA.igoal.bentoImages[1],
    caption: 'iGoal V2 · Tiến trình Checkpoint minh bạch & Feedback 360',
    cta: 'Khám phá iGoal V2',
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
    name: 'iGoal V2',
    category: 'Mục tiêu & Hiệu suất',
    desc: 'Quản trị My EKS 3 hướng, báo cáo 4 hạng mục, Feedback 360 ẩn danh và quy trình Checkpoint rõ ràng.',
    shot: PRODUCT_MEDIA.igoal.heroImage,
  },
  {
    brandId: 'iwiki',
    name: 'iWiki 4.0',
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

const MCP_CONNECTED_SYSTEMS: { id: OfficialWorkspaceApp['brandId'] | 'calendar'; label: string }[] = [
  { id: 'icheck', label: 'iCheck' },
  { id: 'igoal', label: 'iGoal' },
  { id: 'iwiki', label: 'iWiki' },
  { id: 'icom', label: 'iCom' },
  { id: 'itplatform', label: 'ITPlatform' },
  { id: 'hris', label: 'HRIS' },
  { id: 'calendar', label: 'Calendar' },
];

const WORKSPACE_FAQS = [
  {
    q: 'My iKame có thay thế hoàn toàn iCheck, iGoal hay iWiki không?',
    a: 'Không. My iKame là trang bắt đầu ngày làm việc (Web & Mobile App) giúp xử lý nhanh các tác vụ thường xuyên và dẫn đúng ngữ cảnh sang hệ thống nguồn. Từng hệ thống như iCheck, iGoal, iWiki, HRIS vẫn là nơi quyết định dữ liệu gốc và nghiệp vụ chuyên sâu.',
  },
  {
    q: 'Mối quan hệ giữa dữ liệu trên My iKame và các hệ thống nguồn như thế nào?',
    a: 'Mọi trạng thái chấm công, đề xuất, hồ sơ và EKS đều đối chiếu trực tiếp với hệ thống nguồn (iCheck, HRIS, iGoal). Khi một nguồn tạm gián đoạn, chỉ thẻ liên quan bị ảnh hưởng, các phần khác của Home vẫn hoạt động bình thường.',
  },
  {
    q: 'Quyền truy cập và bảo vệ dữ liệu nhân sự được kiểm soát ra sao?',
    a: 'Tài khoản doanh nghiệp ánh xạ đúng định danh nhân sự HRIS và kiểm tra quyền ở server trên từng yêu cầu — không hiển thị dữ liệu chéo, bài nháp/thu hồi hay tiêu đề tài liệu iWiki ngoài phạm vi được phép.',
  },
  {
    q: 'Các tính năng AI trong hệ sinh thái iKame hoạt động theo nguyên tắc nào?',
    a: 'AI trong iWiki AI, Trợ lý My iKame và cổng MCP chung chỉ đọc dữ liệu đúng theo quyền của chính bạn, luôn trích dẫn nguồn rõ ràng và không tự ý thay đổi xếp loại hay gửi thao tác ghi khi chưa có xác nhận.',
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
  const { openAiWithPrompt, switchLens, noelMode, launchApp } = useApp();
  const navigate = useNavigate();

  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
  const [activeAiMode, setActiveAiMode] = useState<AiModeId>('brief');
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);
  const [expandedFaqs, setExpandedFaqs] = useState<number[]>([0]);
  const [zoomedShot, setZoomedShot] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!zoomedShot) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedShot(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedShot]);

  const currentTopic = topic ? SUPPORT_TOPICS.find((t) => t.slug === topic) : null;

  const allFaqsExpanded = expandedFaqs.length === WORKSPACE_FAQS.length;
  const toggleFaq = (idx: number) => {
    setExpandedFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };
  const toggleAllFaqs = () => {
    setExpandedFaqs(allFaqsExpanded ? [] : WORKSPACE_FAQS.map((_, i) => i));
  };

  // Topic Detail Page (/support/:topic)
  if (currentTopic) {
    const Icon = currentTopic.icon;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 1020, margin: '0 auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-tertiary)' }}>
          <Link to="/support" style={{ color: 'var(--brand-primary-fg)', fontWeight: 500 }}>
            Tổng quan My iKame
          </Link>
          <span>/</span>
          <span>{currentTopic.title}</span>
        </div>

        <section className="card-tonal" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 18, padding: '26px 28px', borderRadius: 24 }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, maxWidth: 640 }}>
            <span
              style={{
                width: 48,
                height: 48,
                borderRadius: 'var(--r-12)',
                background: currentTopic.toneBg,
                color: currentTopic.toneFg,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon size={24} />
            </span>
            <div>
              <h1 className="page-title">{currentTopic.title}</h1>
              <p className="page-desc" style={{ marginTop: 4 }}>{currentTopic.tagline}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {currentTopic.actions.map((act) => (
              <button
                key={act.label}
                type="button"
                className={`btn ${act.primary ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => {
                  if (act.to) navigate(act.to);
                  else if (act.aiPrompt) openAiWithPrompt(act.aiPrompt);
                }}
              >
                {act.label} <ArrowRight size={13} />
              </button>
            ))}
          </div>
        </section>

        <section className="card" style={{ borderRadius: 24, padding: '24px 28px' }}>
          <h2 className="card-title" style={{ marginBottom: 12 }}>Thông tin cốt lõi &amp; hướng dẫn</h2>
          <div className="clean-list">
            {currentTopic.highlights.map((h) => (
              <div key={h.title} className="clean-row" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)' }}>{h.title}</div>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.65 }}>{h.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  const activeDay = DAILY_MOMENTS[activeDayIdx] || DAILY_MOMENTS[0];
  const activeAi = AI_QUICK_MODES.find((m) => m.id === activeAiMode) || AI_QUICK_MODES[0];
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

        {/* Clean 3-Metric Value Strip */}
        <div className="ov-metrics-bar">
          <div className="ov-metric-item">
            <span className="ov-metric-value">9+ sản phẩm lõi</span>
            <span className="ov-metric-label">Kết nối liền mạch qua SSO và 7 MCP Server dùng chung.</span>
          </div>
          <div className="ov-metric-item">
            <span className="ov-metric-value">Từ Ngày 0 → Trưởng thành</span>
            <span className="ov-metric-label">Xuyên suốt hội nhập 60 ngày, làm việc, EKS và gắn kết.</span>
          </div>
          <div className="ov-metric-item">
            <span className="ov-metric-value">AI-Native có trích nguồn</span>
            <span className="ov-metric-label">Chuẩn quyền HRIS · Gợi ý nhanh · Người dùng xác nhận.</span>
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

      {/* 3. Visual-First Minimal AI & MCP Showcase (Ultra-Clean, Zero Text Walls) */}
      <section id="ov-ai" className="ov-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">
            <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} />
            <span>AI-Native · 7 MCP Server</span>
          </span>
          <h2 className="ov-heading">AI đồng hành trong từng tác vụ.</h2>
          <p className="ov-sub">
            Hỏi tự nhiên, nhận kết quả chuẩn quyền HRIS và xử lý nhanh chỉ với 1 chạm.
          </p>
        </div>

        <div className="ov-ai-shell tint-blue">
          {/* 4 Compact Interactive Pill Tabs */}
          <div className="ov-ai-chips" role="tablist" aria-label="Tác vụ mẫu của Trợ lý AI">
            {AI_QUICK_MODES.map((m) => {
              const Icon = m.icon;
              const active = m.id === activeAiMode;
              return (
                <button
                  key={m.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  className={`ov-ai-chip ${active ? 'active' : ''}`}
                  onClick={() => setActiveAiMode(m.id)}
                >
                  <Icon size={14} />
                  <span>{m.label}</span>
                </button>
              );
            })}
          </div>

          {/* Crisp Visual AI Card */}
          <div className="ov-ai-card" key={activeAi.id}>
            <div className="ov-ai-omni">
              <span className="ov-ai-omni-text">
                <Sparkles size={16} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                <span>“{activeAi.prompt}”</span>
              </span>
              <button
                type="button"
                className="gp-btn-primary"
                style={{ height: 36, padding: '0 16px', fontSize: 13 }}
                onClick={() => openAiWithPrompt(activeAi.prompt)}
              >
                Thử ngay <ArrowRight size={14} />
              </button>
            </div>

            {activeAi.id === 'brief' && (
              <div className="ov-ai-visual-grid">
                <div className="ov-ai-stat-tile">
                  <span className="ov-ai-stat-label">iCheck · Chấm công</span>
                  <span className="ov-ai-stat-val" style={{ color: 'var(--success-fg)' }}>08:22 · Đúng giờ</span>
                </div>
                <div className="ov-ai-stat-tile">
                  <span className="ov-ai-stat-label">iCom · Cần xác nhận</span>
                  <span className="ov-ai-stat-val">Bảo hiểm 2027</span>
                </div>
                <div className="ov-ai-stat-tile">
                  <span className="ov-ai-stat-label">Lịch &amp; iGoal</span>
                  <span className="ov-ai-stat-val">2 họp · 1 Check-in</span>
                </div>
              </div>
            )}

            {activeAi.id === 'wfh' && (
              <div className="ov-ai-action-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="m3-logo-tile" style={{ width: 40, height: 40, borderRadius: 12 }}>
                    <OfficialAppGlyph brandId="icheck" size={24} />
                  </span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>
                      Đơn WFH · Thứ 2, 07/12
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      Duyệt 1 chạm qua Slack · Trần Thanh Mai
                    </div>
                  </div>
                </div>
                <span className="badge badge-success" style={{ height: 28, fontSize: 12 }}>
                  <CheckCircle2 size={13} /> Chờ bạn xác nhận
                </span>
              </div>
            )}

            {activeAi.id === 'wiki' && (
              <div className="ov-ai-action-row">
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span className="m3-logo-tile" style={{ width: 40, height: 40, borderRadius: 12 }}>
                    <OfficialAppGlyph brandId="iwiki" size={24} />
                  </span>
                  <div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>
                      Bảo lưu tối đa 3 ngày phép dư sang hết Quý 1
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
                      Space P&amp;OD · Chính sách Nghỉ phép &amp; Phúc lợi 2026
                    </div>
                  </div>
                </div>
                <span className="badge badge-success" style={{ height: 28, fontSize: 12 }}>
                  96% khớp
                </span>
              </div>
            )}

            {activeAi.id === 'eks' && (
              <div className="ov-ai-prog-list">
                {[
                  { code: 'E1 · Công ty', title: 'My iKame & App Hub', pct: 78 },
                  { code: 'E2 · Team', title: 'Trải nghiệm AI-Native', pct: 64 },
                ].map((row) => (
                  <div key={row.code} className="ov-ai-stat-tile">
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                      <span style={{ fontWeight: 700, color: 'var(--text-strong)' }}>{row.code}</span>
                      <span className="tabular" style={{ fontWeight: 700, color: 'var(--brand-primary-fg)' }}>{row.pct}%</span>
                    </div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{row.title}</div>
                    <div className="onb-progress-track" style={{ marginTop: 4 }}>
                      <div className="onb-progress-fill" style={{ width: `${row.pct}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            )}

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap', fontSize: 12, color: 'var(--text-tertiary)' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={14} style={{ color: 'var(--success-fg)' }} />
                <span>Đọc đúng quyền HRIS · Chỉ thực thi khi bạn duyệt</span>
              </span>
              <span style={{ fontWeight: 600 }}>MCP: {activeAi.mcpTag}</span>
            </div>
          </div>

          {/* Sleek 7-System MCP Logo Strip */}
          <div className="ov-ai-mcp-bar" aria-label="7 hệ thống kết nối qua MCP">
            {MCP_CONNECTED_SYSTEMS.map((sys) => (
              <span key={sys.id} className="ov-mcp-pill">
                {sys.id === 'calendar' ? (
                  <Calendar size={14} style={{ color: 'var(--brand-primary-fg)' }} />
                ) : (
                  <OfficialAppGlyph brandId={sys.id} size={15} />
                )}
                <span>{sys.label}</span>
              </span>
            ))}
          </div>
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
          {SUPPORT_TOPICS.map((item) => {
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
                  <h3 className="gprod-dir-name">{item.title}</h3>
                  <p className="gprod-dir-desc">{item.tagline}</p>
                  <span className="gprod-link-open" style={{ fontSize: 12.5 }}>
                    Xem hướng dẫn <ArrowRight size={12.5} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="gp-faq-layout" style={{ marginTop: 12 }}>
          <div className="gp-faq-col">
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

          <aside className="gp-help-rail" aria-label="Hỗ trợ My iKame">
            <div className="gp-help-card">
              <h3 className="gp-help-title">Bạn cần được trợ giúp thêm?</h3>
              <p className="gp-help-desc">
                Duyệt xem hướng dẫn sử dụng chi tiết, mẹo làm việc nhanh và sổ tay hệ sinh thái My iKame.
              </p>
              <Link to="/iwiki/space/my-ikame" className="gp-help-btn">
                Guideline My iKame
              </Link>
            </div>

            <div className="gp-help-card">
              <h3 className="gp-help-title">Gửi yêu cầu hỗ trợ</h3>
              <p className="gp-help-desc">
                Trao đổi trực tiếp với đội ngũ vận hành My iKame trên Slack hoặc mở ticket hỗ trợ kỹ thuật.
              </p>
              <div className="gp-help-actions">
                <button
                  type="button"
                  className="gp-help-btn"
                  onClick={() =>
                    launchApp(
                      toLaunchableInternalApp({
                        id: 'slack-support-my-ikame',
                        name: 'Slack #support-my-ikame',
                        shortDesc: 'Kênh hỗ trợ trực tiếp cho hệ sinh thái My iKame',
                        url: 'https://ikame.slack.com/archives/support-my-ikame',
                        category: 'Vận hành',
                      })
                    )
                  }
                >
                  <MessageSquare size={13.5} />
                  <span>Slack #support-my-ikame</span>
                </button>
                <button
                  type="button"
                  className="gp-help-btn"
                  onClick={() =>
                    launchApp(
                      toLaunchableInternalApp({
                        id: 'ticket-my-ikame',
                        name: 'Tạo ticket hỗ trợ My iKame',
                        shortDesc: 'Gửi yêu cầu xử lý kỹ thuật / phân quyền trên ITPlatform',
                        url: 'https://it.ikame.vn/tickets/new?product=my-ikame',
                        category: 'Vận hành',
                      })
                    )
                  }
                >
                  <Ticket size={13.5} />
                  <span>Tạo ticket hỗ trợ</span>
                </button>
              </div>
            </div>
          </aside>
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
