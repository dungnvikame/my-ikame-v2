import {
  Award,
  BookOpen,
  Building2,
  Calendar,
  Compass,
  FileCheck2,
  GraduationCap,
  HeartHandshake,
  Laptop,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
  type LucideIcon,
} from 'lucide-react';
import {
  AI_ASSISTANT_SHOT,
  HOME_OVERVIEW_SHOT,
  PRODUCT_MEDIA,
  ROOM_FINDER_SHOT,
} from '../lib/productScreenshots';
import { ProductBrandId } from '../lib/productCatalog';

/* ============================================================================
   1. My iKame AI Assistant Solutions Showcase Cards (Overview Page #ov-ai)
   ============================================================================ */
export interface AiShowcaseCard {
  id: string;
  title: string;
  appLabel: string;
  brandId: ProductBrandId | 'assistant' | 'calendar';
  image: string;
  prompt: string;
  summary: string;
  steps: string[];
  wikiRoute?: string;
}

export const AI_SHOWCASE_CARDS: AiShowcaseCard[] = [
  {
    id: 'ai-leave',
    title: 'Tạo đơn nghỉ phép & tự kiểm tra trùng lịch họp',
    appLabel: 'Trợ lý AI · iCheck',
    brandId: 'assistant',
    image: AI_ASSISTANT_SHOT,
    prompt: 'Xin nghỉ phép chiều thứ 6 và kiểm tra lịch họp',
    summary:
      'Chỉ cần nhắn một câu tự nhiên — AI tự kiểm tra số ngày phép còn lại trên iCheck, phát hiện cuộc họp bị trùng trên Google Calendar, điền sẵn đơn ngay trong khung chat và cho phép bạn xác nhận hoặc Thu hồi nhanh.',
    steps: [
      'Hiển thị rõ từng bước tra cứu dữ liệu và cho phép bấm Dừng bất cứ lúc nào.',
      'Kiểm tra trước khi gửi: số phép còn lại (2.5 → 2 ngày) và cảnh báo trùng lịch kèm nút soạn tin xin vắng họp.',
      'Xác nhận gửi trực tiếp sang iCheck — kèm biên nhận và nút Thu hồi nhanh nếu bạn đổi kế hoạch.',
    ],
    wikiRoute: '/iwiki?article=w-leave-policy',
  },
  {
    id: 'ai-room',
    title: 'Tìm & đặt phòng họp Peak View trong vài giây',
    appLabel: 'Calendar · Peak View',
    brandId: 'calendar',
    image: ROOM_FINDER_SHOT,
    prompt: 'Đặt phòng họp chiều nay lúc 15:00',
    summary:
      'AI rà lịch trống cả 8 phòng họp tại tòa nhà Peak View (Tầng 9, 10, 19, 20), mở bảng chọn phòng trực quan kèm thanh khung giờ hiển thị sẵn số phòng trống và chế độ Bảng giờ 09h–17h.',
    steps: [
      'Xem ngay số phòng trống ở từng khung giờ hoặc bấm trực tiếp vào ô trống trên Bảng giờ 09h–17h.',
      'Lọc nhanh theo tầng Peak View (9, 10, 19, 20) và sức chứa từ 4 đến 40 chỗ (Creative Space, Autonomy Space, Think Big…).',
      'Xác nhận để đồng bộ lịch mời Google Calendar và tự động đính kèm đường dẫn Google Meet.',
    ],
    wikiRoute: '/calendar',
  },
  {
    id: 'ai-daily',
    title: 'Tổng hợp việc cần làm mỗi sáng trong một câu hỏi',
    appLabel: 'Trợ lý AI',
    brandId: 'assistant',
    image: HOME_OVERVIEW_SHOT,
    prompt: 'Hôm nay tôi cần làm gì?',
    summary:
      'Gọi nhanh Trợ lý AI (Ctrl+J) từ bất kỳ màn hình nào để tổng hợp các việc cần ưu tiên, trạng thái chấm công iCheck, thông báo cần xác nhận trên iCom và lịch họp trong ngày đúng theo quyền tài khoản của bạn.',
    steps: [
      'Nhấn Ctrl+J (hoặc biểu tượng Ngọn lửa iKame) ở bất kỳ ứng dụng nào.',
      'AI tổng hợp dữ liệu theo đúng quyền truy cập từ iCheck, iGoal, iCom và Google Calendar.',
      'Bấm trực tiếp vào từng đầu việc để mở màn hình xử lý ngay lập tức.',
    ],
    wikiRoute: '/iwiki?article=w-ai-mcp',
  },
  {
    id: 'ai-iwiki',
    title: 'Tra cứu chính sách & quy trình kèm nguồn gốc iWiki',
    appLabel: 'iWiki AI',
    brandId: 'iwiki',
    image: PRODUCT_MEDIA.iwiki.bentoImages[0],
    prompt: 'Chính sách bảo mật IT và FortiClient VPN thế nào?',
    summary:
      'Tìm nhanh chính sách P&OD, phúc lợi, bảo mật IT, quy định thanh toán iFinance hay sổ tay công cụ — mọi câu trả lời đều kèm đường dẫn về bài viết gốc đã xuất bản trên iWiki để kiểm chứng ngay.',
    steps: [
      'Đặt câu hỏi tự nhiên bằng tiếng Việt trên Trợ lý AI hoặc iWiki AI (3 chế độ Nhanh · Tư duy · Pro).',
      'Nhận câu trả lời ngắn gọn, bám sát đúng tài liệu thuộc phạm vi phòng ban của bạn.',
      'Bấm mở toàn văn bài gốc trên iWiki hoặc thực hiện thao tác liên quan ngay sau đó.',
    ],
    wikiRoute: '/iwiki?article=w-product-ai',
  },
  {
    id: 'ai-report',
    title: 'Tổng hợp báo cáo tuần từ tiến độ My EKS trên iGoal',
    appLabel: 'iGoal',
    brandId: 'igoal',
    image: PRODUCT_MEDIA.igoal.heroImage,
    prompt: 'Viết nháp báo cáo tuần 48',
    summary:
      'AI tự tổng hợp tiến độ mục tiêu My EKS 3 nhóm và các đầu việc đã hoàn thành trong tuần, mở sẵn khung soạn thảo ngay bên cạnh để bạn chỉnh sửa, rút gọn và gửi thẳng sang iGoal.',
    steps: [
      'AI lấy tiến độ tuần từ My EKS kỳ H2/2026 trên iGoal cùng danh sách đầu việc đã hoàn tất.',
      'Chỉnh sửa trực tiếp từng dòng hoặc bấm Rút gọn / Bổ sung số liệu / Văn phong báo cáo.',
      'Gửi thẳng sang báo cáo tuần trên iGoal hoặc sao chép chỉ với một lần bấm.',
    ],
    wikiRoute: '/iwiki?article=w-okr-cfr',
  },
  {
    id: 'ai-it',
    title: 'Gửi yêu cầu thiết bị & hỗ trợ kỹ thuật lên ITPlatform',
    appLabel: 'ITPlatform',
    brandId: 'itplatform',
    image: PRODUCT_MEDIA.itplatform.heroImage,
    prompt: 'Tạo ticket ITPlatform nâng cấp RAM laptop',
    summary:
      'Không cần tìm biểu mẫu rời rạc — chỉ cần mô tả nhu cầu cấp máy, phần mềm hay quyền VPN để AI phân loại đúng nhóm xử lý, điền sẵn phiếu và theo dõi tiến độ tập trung tại Đề xuất của tôi.',
    steps: [
      'Mô tả ngắn gọn vấn đề kỹ thuật hoặc thiết bị cần hỗ trợ ngay trong khung chat.',
      'AI tự phân loại đúng hạng mục IT / Phần mềm / Thiết bị và hiển thị thời gian xử lý dự kiến.',
      'Xác nhận gửi sang ITPlatform và theo dõi tập trung cùng các đề xuất iCheck, iFinance.',
    ],
    wikiRoute: '/my-requests',
  },
  {
    id: 'ai-icom',
    title: 'Không bỏ lỡ tin chính thống & sự kiện công ty',
    appLabel: 'iCom',
    brandId: 'icom',
    image: PRODUCT_MEDIA.icom.heroImage,
    prompt: 'Thông báo nào tôi chưa xác nhận?',
    summary:
      'Rà soát tức thì các thông báo bắt buộc xác nhận đọc từ COM (như Platform SSO, bảo mật IT), lịch sự kiện Learn & Share và hoạt động CLB dành cho team của bạn.',
    steps: [
      'Hỏi nhanh các thông báo cần xác nhận hoặc sự kiện nội bộ sắp diễn ra.',
      'AI lọc chính xác các bản tin thuộc phạm vi phòng ban của bạn trên iCom.',
      'Mở đọc nhanh và xác nhận ngay mà không cần lội lại hàng loạt nhóm chat.',
    ],
    wikiRoute: '/icom/feed',
  },
  {
    id: 'ai-checkpoint',
    title: 'Chuẩn bị đánh giá Checkpoint 5 bước & Feedback 360',
    appLabel: 'iGoal',
    brandId: 'igoal',
    image: PRODUCT_MEDIA.igoal.bentoImages[1],
    prompt: 'Quy trình Checkpoint trên iGoal thế nào?',
    summary:
      'Nắm rõ quy trình Performance Checkpoint 5 bước, công thức 70% iKameWHAT / 30% iKameHOW, cách tổng hợp minh chứng Check-in và viết Feedback 360 ẩn danh theo mẫu EARN.',
    steps: [
      'Hỏi quy trình Checkpoint 5 bước hoặc cách chuẩn bị tự đánh giá cuối kỳ H1/H2.',
      'AI đối chiếu trực tiếp hướng dẫn chuẩn P&OD từ iWiki.',
      'Đi thẳng tới trang Checkpoint & Feedback 360 trên iGoal để thực hiện.',
    ],
    wikiRoute: '/iwiki?article=w-eks-mgr',
  },
  {
    id: 'ai-hris',
    title: 'Tra cứu hồ sơ cá nhân & số dư phép năm',
    appLabel: 'HRIS',
    brandId: 'hris',
    image: PRODUCT_MEDIA.hris.heroImage,
    prompt: 'Số dư phép năm của tôi',
    summary:
      'Xem tức thì số ngày phép năm còn lại, tình trạng hồ sơ cá nhân và tài sản được cấp phát — mọi dữ liệu nhạy cảm đều chỉ đọc từ nguồn sự thật HRIS theo đúng phân quyền SSO.',
    steps: [
      'Hỏi số ngày phép còn lại, tình trạng thiếu công tháng này hoặc hồ sơ cần bổ sung.',
      'AI chỉ đọc dữ liệu của riêng tài khoản iKame SSO đang đăng nhập.',
      'Chuyển nhanh sang iCheck hoặc Hồ sơ để thao tác tiếp khi cần.',
    ],
    wikiRoute: '/profile',
  },
];

/* ============================================================================
   2. 5 Rich Editorial Support Center Sub-Pages (/support/:topic)
   ============================================================================ */
export interface SupportGuideLink {
  title: string;
  desc: string;
  source: string;
  readTime: string;
  to: string;
  tag?: string;
}

export interface SupportPillar {
  icon: LucideIcon;
  title: string;
  desc: string;
}

export interface SupportQuickRow {
  label: string;
  value: string;
  note: string;
  to?: string;
}

export interface SupportTopicConfig {
  slug: 'about' | 'goals' | 'knowledge' | 'learning' | 'policies';
  navLabel: string;
  eyebrow: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  toneBg: string;
  toneFg: string;
  heroImage: string;
  heroCaption: string;
  primaryAction: { label: string; to: string };
  secondaryAction: { label: string; to?: string; aiPrompt?: string };
  pillarsTitle: string;
  pillars: SupportPillar[];
  referenceTitle: string;
  referenceSub: string;
  referenceRows: SupportQuickRow[];
  guidesTitle: string;
  guidesSub: string;
  guides: SupportGuideLink[];
  aiPrompts: string[];
}

export const SUPPORT_TOPICS_DATA: SupportTopicConfig[] = [
  {
    slug: 'about',
    navLabel: 'Về iKame',
    eyebrow: 'Tầm nhìn · Sứ mệnh · Văn hoá & Con người',
    title: 'Về iKame Global',
    tagline:
      'Câu chuyện từ 2014 đến hơn 4 tỷ lượt tải toàn cầu: Tầm nhìn, Sứ mệnh, 6 Giá trị cốt lõi, văn hoá con người iKame và ngôi nhà Peak View.',
    icon: Building2,
    toneBg: 'var(--info-bg)',
    toneFg: 'var(--info-fg)',
    heroImage: HOME_OVERVIEW_SHOT,
    heroCaption: 'My iKame · Điểm truy cập tập trung kết nối thông tin, tri thức, mục tiêu & nghiệp vụ',
    primaryAction: { label: 'Mở Trang chủ My iKame', to: '/home' },
    secondaryAction: { label: 'Khám phá hệ sinh thái App', to: '/apps' },
    pillarsTitle: '3 điều cốt lõi mọi iKamer nên nắm',
    pillars: [
      {
        icon: Sparkles,
        title: '6 Giá trị cốt lõi của iKame',
        desc: 'Ngọn lửa chung · Tôn trọng · Nghĩ lớn · Trao quyền - Tự chủ · Sáng tạo - Cải tiến - Đổi mới · Khát khao Nâng tầm — kim chỉ nam trong mọi hành vi và đánh giá iKameHOW.',
      },
      {
        icon: Compass,
        title: 'Lộ trình Hội nhập Newbie 4 bước',
        desc: '(1) Kết nối team & công ty → (2) Kết nối công việc & công cụ → (3) Thể hiện năng lực qua kết quả cụ thể → (4) Hòa nhập & phát triển tự chủ. Kèm khoá Orientation 4 phần & iKame Unlocked.',
      },
      {
        icon: Laptop,
        title: 'Platform SSO & Không gian Peak View (4 tầng)',
        desc: 'Đăng nhập 1 lần Platform SSO (18/11/2026) xuyên suốt iGoal, iWiki, iCheck. Văn phòng Peak View gồm 8 phòng họp tại Tầng 9 (Creative Space, Autonomy Space, Recognition booth - Yellow), Tầng 10 (Passion, Think Big), Tầng 19 (Innovation) và Tầng 20 (Grow Everyday, Level Up).',
      },
    ],
    referenceTitle: 'Đầu mối hỗ trợ & Không gian văn phòng',
    referenceSub: 'Liên hệ đúng đầu mối công việc hoặc bấm để mở trực tiếp hệ thống tương ứng.',
    referenceRows: [
      { label: 'My iKame · iCheck', value: 'Linh Hà (linhhg@ikameglobal.com)', note: 'Hồ sơ cá nhân, chấm công iCheck & đồng bộ trải nghiệm', to: '/icheck' },
      { label: 'iGoal · BM Platform', value: 'Dũng Nguyễn Việt · Long Nguyễn Đức', note: 'Sản phẩm iGoal (OKR, My EKS, Báo cáo) & Tech Lead BM', to: '/igoal/my-eks' },
      { label: 'IT Platform', value: 'Sang Trần (sangtvn@ikameglobal.com) · Thanh Chung', note: 'Ticket IT, thiết bị, tài khoản, FortiClient VPN (it.ikameglobal.com)', to: '/my-requests' },
      { label: 'Chốt công · iFinance', value: 'Thảo Nguyễn (thaontp@ikameglobal.com)', note: 'Thông báo chốt công định kỳ & đề nghị thanh toán iFinance', to: '/product/ifinance' },
      { label: 'COM · L&D · Checkpoint', value: 'Mi Mi · Trang Đinh · Đỗ Ngọc Anh', note: 'mytt@ · trangdth@ · anhdn@ikameglobal.com', to: '/icom/feed' },
    ],
    guidesTitle: 'Tài liệu hướng dẫn & Sổ tay trên iWiki',
    guidesSub: 'Các bài viết nền tảng trong thư mục My iKame dành cho thành viên mới và toàn thể iKamers.',
    guides: [
      {
        title: 'Checklist Newbie 4 bước, Orientation Training & Văn hoá 6 Giá trị cốt lõi',
        desc: 'Lộ trình hội nhập từ Ngày đầu tiên, 4 phần khoá Orientation + quiz và buổi kết nối iKame Unlocked.',
        source: 'iWiki · My iKame',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-onboarding',
        tag: 'Quan trọng',
      },
      {
        title: 'Hướng dẫn không gian văn phòng Peak View (Tầng 9, 10, 19, 20) & Quy định văn phòng',
        desc: '8 phòng họp chuẩn Peak View (Creative Space, Autonomy Space, Passion, Think Big, Innovation, Grow Everyday, Level Up, Booth Yellow), thư viện & Lost & Found.',
        source: 'iWiki · My iKame',
        readTime: '3 phút đọc',
        to: '/iwiki?article=w-apps-launch',
        tag: 'Peak View',
      },
      {
        title: 'Bộ tiêu chuẩn phát triển ứng dụng Native trên My iKame (iKame App Kit)',
        desc: 'Lộ trình từ Quick Link cộng đồng đến ứng dụng Native tích hợp trực tiếp vào My iKame.',
        source: 'iWiki · Technology',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-app-kit',
        tag: 'App Hub',
      },
      {
        title: 'Khám phá Không gian Câu lạc bộ (iRace, Bóng đá, Cầu lông) & Sự kiện iCom',
        desc: 'Kết nối cộng đồng chạy bộ 5 km/tuần iRace, CLB Bóng đá Thứ Ba và CLB Cầu lông Thứ Năm.',
        source: 'iCom · Văn hoá',
        readTime: 'Mở trực tiếp',
        to: '/icom/clubs',
      },
    ],
    aiPrompts: [
      'Nhân sự mới gia nhập iKame cần làm gì trong tuần đầu?',
      'Công ty có cho phép sử dụng Tailscale hoặc AnyDesk không?',
      'Sắp tới công ty có chương trình đào tạo AI nào không?',
    ],
  },
  {
    slug: 'goals',
    navLabel: 'Mục tiêu',
    eyebrow: 'iGoal · My EKS · Performance Checkpoint',
    title: 'Mục tiêu & Đánh giá trên iGoal',
    tagline:
      'Đồng bộ My EKS 3 nhóm (Grow Your Team · Grow Yourself · Grow iKame), 4 loại báo cáo, Feedback 360 mẫu EARN và quy trình Performance Checkpoint 5 bước minh bạch.',
    icon: Target,
    toneBg: 'var(--ikame-orange-subtle)',
    toneFg: 'var(--ikame-orange)',
    heroImage: PRODUCT_MEDIA.igoal.heroImage,
    heroCaption: 'iGoal (igoal.ikameglobal.com) · Hoàn tất nâng cấp 04/11/2026 với My EKS & AI Nhận xét',
    primaryAction: { label: 'Mở iGoal · My EKS', to: '/igoal/my-eks' },
    secondaryAction: { label: 'Viết nháp báo cáo tuần với AI', aiPrompt: 'Giúp tôi viết báo cáo tuần dựa trên kết quả công việc' },
    pillarsTitle: '3 trụ cột vận hành mục tiêu tại iKame',
    pillars: [
      {
        icon: Target,
        title: 'My EKS 3 nhóm · Trọng số 100/100',
        desc: 'Gồm Grow Your Team (theo mục tiêu team/công ty), Grow Yourself (phát triển bản thân) và Grow iKame (nền tảng tổ chức). Mỗi KS có đơn vị đo rõ, chu kỳ 6 tháng (rà soát sau 3 tháng, 1:1 mỗi 2 tuần, Check-in mỗi tháng).',
      },
      {
        icon: FileCheck2,
        title: '4 loại báo cáo & Check-in có minh chứng',
        desc: 'Sổ tay iGoal quy định 4 loại: Báo cáo tuần, Báo cáo tức thời, Báo cáo cuộc họp và Báo cáo check-in (ghi rõ kết quả + minh chứng, vướng mắc/hỗ trợ, việc tiếp theo & thời hạn).',
      },
      {
        icon: Award,
        title: 'Checkpoint 5 bước · Rating 70% WHAT / 30% HOW',
        desc: 'Thang 1–5 sao kết hợp iKameWHAT (70% kết quả & tác động) và iKameHOW (30% cách làm việc & 6 giá trị cốt lõi). Đạt mức 4–5 sao yêu cầu iKameHOW ≥ 3; có AI Nhận xét hỗ trợ rà soát tự đánh giá.',
      },
    ],
    referenceTitle: 'Quy trình Performance Checkpoint 5 bước & Feedback 360',
    referenceSub: 'Hai kỳ thường diễn ra vào tháng 6 và tháng 12 · Đầu mối nghiệp vụ: Đỗ Ngọc Anh (anhdn@ikameglobal.com), công cụ: Lê Đăng Hoàng Đạt.',
    referenceRows: [
      { label: 'Bước 1 – 2', value: 'P&OD kích hoạt → iKamer tự đánh giá', note: 'Mô tả kết quả, dẫn chứng, nỗ lực & bài học; AI Nhận xét gợi ý thông tin còn thiếu', to: '/igoal/checkpoint' },
      { label: 'Bước 3', value: 'Viết Feedback 360 ẩn danh (Mẫu EARN)', note: 'Ghi rõ Bối cảnh · Hành động quan sát được · Tác động · Hướng thay đổi/phát huy', to: '/igoal/feedback-360' },
      { label: 'Bước 4', value: 'iKamer và Manager gặp 1:1', note: 'Đối thoại minh bạch dựa trên căn cứ báo cáo Check-in & Feedback 360', to: '/igoal/checkpoint' },
      { label: 'Bước 5', value: 'Hội đồng Review Rating & Chốt kết quả', note: 'Hiệu chỉnh công bằng theo tỷ trọng 70% iKameWHAT + 30% iKameHOW (xử lý khiếu nại nếu có)', to: '/iwiki?article=w-eks-mgr' },
    ],
    guidesTitle: 'Cẩm nang & Sổ tay iGoal trên iWiki',
    guidesSub: 'Tài liệu hướng dẫn chính thức từ P&OD và BM Platform giúp thao tác chuẩn xác.',
    guides: [
      {
        title: 'Những điều iKamer cần biết về Performance Checkpoint & Feedback 360 (EARN)',
        desc: 'Quy trình 5 bước, công thức Rating 70/30, điều kiện đạt 4–5 sao và cách viết Feedback 360 ẩn danh.',
        source: 'iWiki · P&OD',
        readTime: '5 phút đọc',
        to: '/iwiki?article=w-eks-mgr',
        tag: 'Quan trọng',
      },
      {
        title: 'iGoal – Sổ tay iKamer: Tạo My EKS, Phân bổ trọng số 100/100 & 4 loại báo cáo',
        desc: 'Hướng dẫn tạo EKS onboarding/chính thức, viết báo cáo Check-in kèm minh chứng và lưu nháp.',
        source: 'iWiki · My iKame',
        readTime: '5 phút đọc',
        to: '/iwiki?article=w-okr-cfr',
        tag: 'Nâng cấp 11/2026',
      },
      {
        title: 'Thực hành trực tiếp: Mở bảng Checkpoint kỳ H2/2026 trên iGoal',
        desc: 'Kiểm tra tiến trình tự đánh giá, AI Nhận xét và các mốc quan trọng của cá nhân.',
        source: 'iGoal · Checkpoint',
        readTime: 'Mở ứng dụng',
        to: '/igoal/checkpoint',
      },
      {
        title: 'Thực hành trực tiếp: Gửi Feedback 360 theo cấu trúc EARN',
        desc: 'Tập trung vào giao tiếp, cam kết chất lượng, tiếp nhận phản hồi và cải tiến.',
        source: 'iGoal · Feedback 360',
        readTime: 'Mở ứng dụng',
        to: '/igoal/feedback-360',
      },
    ],
    aiPrompts: [
      'Tổng hợp tiến độ My EKS kỳ H2.2026 của tôi',
      'Giúp tôi viết báo cáo tuần dựa trên kết quả công việc',
      'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360',
    ],
  },
  {
    slug: 'knowledge',
    navLabel: 'Tri thức',
    eyebrow: 'iWiki · 7 Thư mục công ty & iWiki AI',
    title: 'Kho tri thức iWiki & Câu hỏi thực tế',
    tagline:
      'Tra cứu tài liệu chính thức theo 7 thư mục công ty, lọc theo Folder/Tác giả, hỏi đáp cùng iWiki AI và giải đáp nhanh các tình huống vận hành hằng ngày.',
    icon: BookOpen,
    toneBg: 'var(--warning-bg)',
    toneFg: 'var(--warning-fg)',
    heroImage: PRODUCT_MEDIA.iwiki.heroImage,
    heroCaption: 'iWiki (iwiki.ikameglobal.com) · Bản nâng cấp công bố 11/09/2026 tích hợp iWiki AI',
    primaryAction: { label: 'Mở iWiki Home', to: '/iwiki' },
    secondaryAction: { label: 'Hỏi iWiki AI ngay', to: '/iwiki/ai' },
    pillarsTitle: 'Khai thác kho tri thức iWiki hiệu quả',
    pillars: [
      {
        icon: BookOpen,
        title: '7 thư mục công ty chuẩn hoá',
        desc: 'My iKame, iKame Apps, iKame Games, Technology, P&OD, Finance & Accounting và Legal & Compliance — hỗ trợ lọc nhanh theo Folder và Tác giả.',
      },
      {
        icon: Sparkles,
        title: 'iWiki AI tra cứu nhanh kèm nguồn gốc',
        desc: 'Đặt câu hỏi bằng ngôn ngữ tự nhiên về chính sách, quy trình hay sổ tay công cụ để nhận tóm tắt kèm link bài viết đã xuất bản trên iWiki.',
      },
      {
        icon: ShieldCheck,
        title: 'Nguyên tắc an toàn dữ liệu khi dùng AI',
        desc: 'Theo chính sách IT (06/11/2026): không dán API key, secret token, private key, mật khẩu, file .env hoặc PII vào AI; luôn mock/ẩn dữ liệu nhạy cảm và ưu tiên tài khoản công ty.',
      },
    ],
    referenceTitle: '7 Thư mục công ty chính trên iWiki',
    referenceSub: 'Thư mục My iKame bao gồm 6 mục con: Vision/Mission/Core Values, iKame Structure, Internal Policies, Tools & Systems, iKamer Benefits và Grow Everyday.',
    referenceRows: [
      { label: 'My iKame', value: '6 mục con: Văn hoá · Chính sách · Công cụ · Phúc lợi', note: 'Điểm xuất phát cho mọi iKamer & Checklist Newbie', to: '/iwiki/space/my-ikame' },
      { label: 'P&OD', value: 'Chấm công · Phép · Phúc lợi · Checkpoint · Đào tạo', note: 'Các quy định nhân sự, tuyển dụng và lộ trình phát triển', to: '/iwiki/space/pod' },
      { label: 'Technology', value: 'Bảo mật IT · FortiClient VPN · AI · Kiến trúc', note: 'Quy định bảo mật IT 06/11, IT Platform Home Tour & AI', to: '/iwiki/space/technology' },
      { label: 'iKame Apps & iKame Games', value: 'Playbook sản phẩm · QA · Vận hành tăng trưởng', note: 'Hai thư mục chuyên sâu cho khối Apps & Games', to: '/iwiki/space/ikame-apps' },
      { label: 'Finance & Accounting · Legal', value: 'Quy định thanh toán iFinance · Phối hợp Legal & BUs', note: 'Quy trình chi phí và giảm thiểu rủi ro pháp lý', to: '/iwiki/space/finance' },
    ],
    guidesTitle: 'Danh mục tài liệu ưu tiên trên iWiki',
    guidesSub: 'Các sổ tay và quy định được tra cứu thường xuyên nhất trong vận hành thực tế.',
    guides: [
      {
        title: 'Giờ làm việc, Chấm công iCheck, Nghỉ phép & Hệ thống Phúc lợi iKame',
        desc: 'Khung giờ 08:30–18:00, quy tắc phép năm 12 ngày (+1 ngày/2 năm), bảo hiểm 2026 và trợ cấp ăn trưa.',
        source: 'iWiki · P&OD',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-leave-policy',
        tag: 'Tra cứu nhiều nhất',
      },
      {
        title: 'Chính sách bảo mật IT (06/11/2026): FortiClient VPN, 2FA & Nguyên tắc dùng AI',
        desc: 'Quy định truy cập từ xa bằng FortiClient VPN, ngoại lệ cần ticket IT và danh mục dữ liệu cấm dán vào AI.',
        source: 'iWiki · Technology',
        readTime: '3 phút đọc',
        to: '/iwiki?article=w-ai-mcp',
        tag: 'Quan trọng',
      },
      {
        title: 'Hướng dẫn thanh toán chi phí qua iFinance & Quy trình phối hợp Legal – BUs',
        desc: 'Tạo đề nghị tại ifinance.ikameglobal.com/expense-requests và tiếp nhận hỗ trợ từ Legal.',
        source: 'iWiki · Finance & Legal',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-finance',
      },
      {
        title: 'Hướng dẫn dùng iWiki AI tra cứu & Đóng góp bài viết mới',
        desc: 'Cách đặt câu hỏi chuẩn xác với iWiki AI và xuất bản tài liệu chia sẻ kinh nghiệm cho team.',
        source: 'iWiki · Technology',
        readTime: '3 phút đọc',
        to: '/iwiki?article=w-product-ai',
      },
    ],
    aiPrompts: [
      'Công ty có cho phép sử dụng Tailscale hoặc AnyDesk không?',
      'Tôi cần thanh toán một khoản chi phí công việc, phải làm gì?',
      'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360',
    ],
  },
  {
    slug: 'learning',
    navLabel: 'Học tập & phát triển',
    eyebrow: 'Learning Pioneer · Learn & Share · Chính sách đào tạo',
    title: 'Học tập, Lan toả Tri thức & Phát triển',
    tagline:
      'Nuôi dưỡng văn hoá học hỏi thực chiến tại iKame: từ Learning Pioneer 2026, chuỗi Learn & Share Làm chủ AI, Mentor’s Day đến chính sách tài trợ 30%–100% học phí bên ngoài.',
    icon: GraduationCap,
    toneBg: 'var(--violet-bg)',
    toneFg: 'var(--violet-fg)',
    heroImage: PRODUCT_MEDIA.icom.bentoImages[1],
    heroCaption: 'Learn & Share 2026 · Mentor’s Day & Chương trình ghi nhận Learning Pioneer',
    primaryAction: { label: 'Xem lịch Learn & Share & Sự kiện', to: '/icom/events' },
    secondaryAction: { label: 'Hỏi AI về lịch đào tạo AI', aiPrompt: 'Sắp tới công ty có chương trình đào tạo AI nào không?' },
    pillarsTitle: '3 chương trình học tập thực tế tại iKame 2026',
    pillars: [
      {
        icon: Award,
        title: 'Learning Pioneer 2026',
        desc: 'Ghi nhận hoạt động training, sharing, mentoring, đúc kết và lan tỏa tri thức nội bộ. Mốc thưởng theo thông báo tháng 10: 120 điểm = quà 500.000đ · 200 điểm = quà 5.000.000đ.',
      },
      {
        icon: Sparkles,
        title: 'Learn & Share 2026 – Làm chủ AI',
        desc: 'Dự kiến 09 và 11/12/2026 (09:30–12:00, offline) cùng chuyên gia AI team Tech: AI Mindset, Claude Project, Skill, Connector với 30% thời lượng thực hành trực tiếp.',
      },
      {
        icon: GraduationCap,
        title: 'Tài trợ 30%–100% học phí khóa bên ngoài',
        desc: 'Áp dụng cho CBNV đã qua thử việc khi nội dung khóa học phù hợp IDP hoặc nhu cầu phát triển năng lực của đơn vị/công ty (phê duyệt qua Quản lý trực tiếp → GĐ Khối/Đơn vị → CHRO).',
      },
    ],
    referenceTitle: 'Các mốc & chính sách Học tập năm 2026',
    referenceSub: 'Đầu mối Learning & Development: Trang Đinh (trangdth@ikameglobal.com).',
    referenceRows: [
      { label: 'Learn & Share 2026', value: '09 & 11/12/2026 · 09:30–12:00 (Offline)', note: 'Làm chủ AI: AI Mindset, Claude Project, Skill, Connector (30% thực hành)', to: '/icom/events/ev-yearend-2026' },
      { label: 'Learning Pioneer 2026', value: '120 điểm = 500.000đ · 200 điểm = 5.000.000đ', note: 'Tích điểm qua training, sharing, mentoring & lan tỏa tri thức trên Learning Board', to: '/iwiki?article=w-idp-career' },
      { label: 'Mentor’s Day 2026', value: '20/11/2026 · 16:00 · Sân khấu tầng 9 PeakView', note: 'Tri ân Mentor, Trainer, đồng đội · Vinh danh Learning Pioneer & 3 giải tri ân', to: '/icom/events/ev-autumn-run' },
      { label: 'Tài trợ khóa học ngoài', value: '30% – 100% học phí (CBNV chính thức)', note: 'Phù hợp IDP/năng lực đơn vị · Duyệt bởi QL trực tiếp, GĐ Khối & CHRO', to: '/iwiki?article=w-mobility' },
      { label: 'Orientation & iKame Unlocked', value: '4 phần đào tạo + Quiz · Kết nối định kỳ', note: 'Công ty · Đãi ngộ · Quy trình/Chính sách · Truyền thông/Văn hóa', to: '/iwiki?article=w-onboarding' },
    ],
    guidesTitle: 'Tài liệu đào tạo & Không gian chia sẻ trên iWiki',
    guidesSub: 'Nắm rõ quyền lợi tài trợ đào tạo và cách tích điểm Learning Pioneer 2026.',
    guides: [
      {
        title: 'Chương trình Learning Pioneer 2026 & Chuỗi Learn & Share Làm chủ AI',
        desc: 'Cách ghi nhận điểm training/sharing/mentoring (mốc 120 & 200 điểm) và nội dung khóa Làm chủ AI tháng 12.',
        source: 'iWiki · L&D (Trang Đinh)',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-idp-career',
        tag: 'Mở đăng ký',
      },
      {
        title: 'Chính sách Đào tạo & Quy trình đề xuất tài trợ 30%–100% học phí khóa bên ngoài',
        desc: 'Điều kiện áp dụng sau thử việc, tiêu chí phù hợp IDP và 3 cấp xét duyệt hồ sơ.',
        source: 'iWiki · P&OD Policy',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-mobility',
        tag: 'Quyền lợi',
      },
      {
        title: 'Xem lại dấu ấn Mentor’s Day 2026 tại sân khấu tầng 9 PeakView',
        desc: 'Album ảnh và các hạng mục vinh danh Mentor, Trainer và Learning Pioneer năm 2026.',
        source: 'iCom · Sự kiện',
        readTime: 'Mở trực tiếp',
        to: '/icom/events/ev-autumn-run',
      },
      {
        title: 'Tham gia AI & Vibe Coding Guild cùng cộng đồng Builders iKame',
        desc: 'Chia sẻ case study, prompt thực chiến và xây mini-app đưa lên Kho ứng dụng My iKame.',
        source: 'iCom · CLB',
        readTime: 'Mở trực tiếp',
        to: '/icom/clubs/club-ai',
      },
    ],
    aiPrompts: [
      'Sắp tới công ty có chương trình đào tạo AI nào không?',
      'Chính sách tài trợ học phí khóa bên ngoài của iKame thế nào?',
      'Mốc điểm thưởng Learning Pioneer 2026 là bao nhiêu?',
    ],
  },
  {
    slug: 'policies',
    navLabel: 'Chính sách & phúc lợi',
    eyebrow: 'P&OD · Quy định · Phúc lợi & Bảo mật IT',
    title: 'Chính sách, Phúc lợi & Quy định vận hành',
    tagline:
      'Tra cứu chính xác giờ làm việc, quy định chấm công & ngày phép iCheck, hệ thống phúc lợi, quy định văn phòng PeakView và chính sách bảo mật IT mới nhất.',
    icon: HeartHandshake,
    toneBg: 'var(--success-bg)',
    toneFg: 'var(--success-fg)',
    heroImage: PRODUCT_MEDIA.icheck.heroImage,
    heroCaption: 'iCheck (icheck.ikameglobal.com) & IT Platform (it.ikameglobal.com) · Minh bạch từng quy trình',
    primaryAction: { label: 'Mở iCheck chấm công & phép', to: '/icheck' },
    secondaryAction: { label: 'Kiểm tra ngày thiếu công với AI', aiPrompt: 'Kiểm tra xem tháng này tôi có ngày nào thiếu công không' },
    pillarsTitle: '3 nhóm quy định & quyền lợi trọng tâm',
    pillars: [
      {
        icon: Calendar,
        title: 'Giờ làm việc, Chấm công & Phép năm',
        desc: '08:30–12:00 & 13:30–18:00 (T2–T6, nghỉ trưa 12:00–13:30). Đủ 12 tháng có 12 ngày phép (+1 ngày mỗi 2 năm thâm niên), thử việc tối đa 2 ngày, phép dư dùng hết Q1 năm sau.',
      },
      {
        icon: HeartHandshake,
        title: 'Phúc lợi & Bảo hiểm sức khỏe 2026',
        desc: 'Bảo hiểm sức khỏe 2026 đã gia hạn & tăng mức chi trả ngoại trú. Trợ cấp ăn trưa 1.000.000đ/tháng, khám sức khỏe định kỳ, quà Sinh nhật/Tết/Trung thu, du lịch (100% chính thức / 50% thử việc & Intern).',
      },
      {
        icon: ShieldCheck,
        title: 'Quy định PeakView & Bảo mật IT',
        desc: 'Văn phòng PeakView (21/08/2026): bảo quản tài sản, dép công ty, Lost & Found qua form Asana (1–2 ngày). Bảo mật IT (06/11/2026): chỉ dùng FortiClient VPN, 2FA, không dán key/PII vào AI.',
      },
    ],
    referenceTitle: 'Bảng tra cứu nhanh Chính sách & Quy định iKame',
    referenceSub: 'Tổng hợp từ tài liệu iWiki & thông báo chính thức — chi tiết kỳ áp dụng theo thông báo P&OD / IT tương ứng.',
    referenceRows: [
      { label: 'Giờ làm việc & Chấm công', value: '08:30–12:00 & 13:30–18:00 (T2–T6)', note: 'Chấm công iCheck/Mobile qua mạng nội bộ · Đi muộn/nghỉ >2h tính nghỉ nửa ngày', to: '/icheck' },
      { label: 'Phép năm & Nghỉ việc riêng', value: '12 ngày/năm (+1 ngày/2 năm) · Kết hôn 4 ngày', note: 'Thử việc tối đa 2 ngày · Phép dư hết Q1 năm sau · Nghỉ ≥5 ngày gửi email trước 2 tuần', to: '/iwiki?article=w-leave-policy' },
      { label: 'Phúc lợi & Bảo hiểm 2026', value: 'Ăn trưa 1.000.000đ/tháng · BH tăng ngoại trú', note: 'Khám sức khỏe định kỳ · Quà Tết/Sinh nhật/Trung thu · Du lịch 100% / 50% · Ăn chiều iKame Connect', to: '/iwiki?article=w-leave-policy' },
      { label: 'Hỗ trợ IT & Bảo mật VPN', value: 'IT Platform (it.ikameglobal.com) · FortiClient VPN', note: 'Không tạo ticket IT mới trên Asana từ 15/09/2026 · Ngoại lệ VPN cần ticket ghi rõ thời hạn', to: '/my-requests' },
      { label: 'Thanh toán & Văn phòng', value: 'iFinance (ifinance.ikameglobal.com) · Lost & Found', note: 'Thanh toán chi phí theo quy trình Finance · Báo thất lạc đồ qua form Asana (phản hồi 1–2 ngày)', to: '/iwiki?article=w-finance' },
    ],
    guidesTitle: 'Quy định chính thức & Sổ tay vận hành trên iWiki',
    guidesSub: 'Đọc đầy đủ các văn bản tham chiếu từ P&OD, IT Team và Finance & Accounting.',
    guides: [
      {
        title: 'Giờ làm việc, Chấm công iCheck, Ngày phép & Hệ thống Phúc lợi iKame',
        desc: 'Chi tiết thủ tục gửi đơn trên iCheck, xử lý ngày thiếu công, chốt công tháng và quyền lợi phúc lợi.',
        source: 'iWiki · P&OD',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-leave-policy',
        tag: 'Tra cứu nhiều nhất',
      },
      {
        title: 'Chính sách bảo mật IT (06/11/2026): FortiClient VPN, 2FA & An toàn dữ liệu AI',
        desc: 'Quy định không dùng Tailscale/AnyDesk tự phát, cách xin ngoại lệ qua IT Platform và bảo mật dữ liệu AI.',
        source: 'iWiki · Technology',
        readTime: '3 phút đọc',
        to: '/iwiki?article=w-ai-mcp',
        tag: 'Bảo mật IT',
      },
      {
        title: 'Quy định văn phòng Peak View (Tầng 9, 10, 19, 20) & Quy trình Lost & Found',
        desc: 'Sử dụng 8 phòng họp chuẩn Peak View, bảo quản tài sản chung và báo thất lạc đồ với Admin & Cleaning.',
        source: 'iWiki · My iKame',
        readTime: '3 phút đọc',
        to: '/iwiki?article=w-apps-launch',
      },
      {
        title: 'Quy định thanh toán chi phí qua iFinance & Quy trình phối hợp Legal – BUs',
        desc: 'Tạo đề nghị chi tại ifinance.ikameglobal.com/expense-requests (đầu mối Thảo Nguyễn).',
        source: 'iWiki · Finance & Legal',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-finance',
      },
    ],
    aiPrompts: [
      'Kiểm tra xem tháng này tôi có ngày nào thiếu công không',
      'Công ty có cho phép sử dụng Tailscale hoặc AnyDesk không?',
      'Tôi cần thanh toán một khoản chi phí công việc, phải làm gì?',
    ],
  },
];
