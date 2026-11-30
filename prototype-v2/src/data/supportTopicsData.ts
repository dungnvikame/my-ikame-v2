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
import { HOME_OVERVIEW_SHOT, PRODUCT_MEDIA } from '../lib/productScreenshots';
import { ProductBrandId } from '../lib/productCatalog';

/* ============================================================================
   1. Google Workspace AI Solutions Showcase Cards (Overview Page #ov-ai)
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
    id: 'ai-daily',
    title: 'Để AI hỗ trợ bạn mỗi ngày',
    appLabel: 'Trợ lý AI',
    brandId: 'assistant',
    image: HOME_OVERVIEW_SHOT,
    prompt: 'Hôm nay tôi cần làm gì?',
    summary:
      'Mở một câu hỏi tự nhiên mỗi sáng để AI tự gom việc cần ưu tiên, trạng thái chấm công iCheck, tin bắt buộc từ iCom và lịch họp trong ngày sang bảng điều phối Canvas.',
    steps: [
      'Gõ câu hỏi tự nhiên trên AI Spotlight (Ctrl+J) hoặc Trợ lý AI toàn màn hình.',
      'AI đối chiếu dữ liệu đúng quyền HRIS từ iCheck, iGoal, iCom & Google Calendar.',
      'Mở ngay Bảng điều phối Việc hôm nay bên cạnh chat để chấm công & xử lý 1 chạm.',
    ],
    wikiRoute: '/iwiki?article=w-ai-mcp',
  },
  {
    id: 'ai-leave',
    title: 'Tạo đơn nghỉ phép & WFH trong 15 giây',
    appLabel: 'iCheck',
    brandId: 'icheck',
    image: PRODUCT_MEDIA.icheck.heroImage,
    prompt: 'Xin nghỉ phép ngày thứ 6',
    summary:
      'Không cần nhớ nhiều biểu mẫu — chỉ cần nhắn ngày muốn nghỉ hoặc WFH, AI tự kiểm tra quỹ phép năm thực tế và mở sẵn Form Canvas để bạn tinh chỉnh rồi gửi duyệt.',
    steps: [
      'Nhắn yêu cầu nghỉ phép, WFH hoặc đi muộn/về sớm bằng tiếng Việt tự nhiên.',
      'Xem ngay quỹ phép còn lại, chọn cả ngày hoặc nửa ngày trực tiếp trên Canvas.',
      'Xác nhận gửi sang iCheck — quản lý nhận thông báo duyệt 1 chạm trên Slack.',
    ],
    wikiRoute: '/iwiki?article=w-leave-policy',
  },
  {
    id: 'ai-iwiki',
    title: 'Trích xuất chính sách & tri thức nhanh hơn',
    appLabel: 'iWiki',
    brandId: 'iwiki',
    image: PRODUCT_MEDIA.iwiki.bentoImages[0],
    prompt: 'Chính sách bảo hiểm iKame 2027',
    summary:
      'Tra cứu nhanh quy định phúc lợi, bảo hiểm iKame Care, quy trình kỹ thuật hay tài liệu phòng ban — mọi câu trả lời đều kèm trích dẫn bài viết gốc chuẩn xác trên iWiki.',
    steps: [
      'Đặt câu hỏi về bất kỳ chính sách P&OD, tài chính hay quy trình nội bộ nào.',
      'Trình đọc Chính sách mở ngay bên cạnh khung chat với các con số nổi bật.',
      'Bấm 1 chạm để mở toàn văn bài gốc trên iWiki hoặc tạo đơn áp dụng ngay.',
    ],
    wikiRoute: '/iwiki?article=w-product-ai',
  },
  {
    id: 'ai-room',
    title: 'Đưa các cuộc họp vào thực tiễn hành động',
    appLabel: 'Calendar',
    brandId: 'calendar',
    image: PRODUCT_MEDIA.icheck.bentoImages[1],
    prompt: 'Đặt phòng họp chiều nay',
    summary:
      'AI kiểm tra phòng trống theo sức chứa & thiết bị, mở trình chọn phòng trực quan kèm thanh khung giờ 09:00–17:00 và tự động đính kèm link Google Meet.',
    steps: [
      'Nhắn khung giờ hoặc buổi họp bạn cần đặt (ví dụ: chiều nay, 15:00).',
      'Chọn phòng họp trống (Sao Hoả, Hải Âu, Mặt Trăng, Focus Booth) trên Canvas.',
      'Xác nhận để đồng bộ lịch mời và link Google Meet ngay lập tức.',
    ],
    wikiRoute: '/calendar',
  },
  {
    id: 'ai-it',
    title: 'Tự động hoá yêu cầu thiết bị & hỗ trợ',
    appLabel: 'ITPlatform',
    brandId: 'itplatform',
    image: PRODUCT_MEDIA.itplatform.heroImage,
    prompt: 'Tạo ticket ITPlatform nâng cấp RAM laptop',
    summary:
      'Thay thế hoàn toàn các form rời rạc — nhắn nhu cầu cấp máy, nâng cấp thiết bị, cấp quyền truy cập để AI điền sẵn phiếu yêu cầu đúng nhóm xử lý trên ITPlatform.',
    steps: [
      'Mô tả vấn đề kỹ thuật hoặc thiết bị cần hỗ trợ ngay trong khung chat.',
      'AI phân loại đúng hạng mục IT / Phần mềm / Thiết bị & điền sẵn phiếu.',
      'Xác nhận gửi và theo dõi tiến độ xử lý tập trung tại Đề xuất của tôi.',
    ],
    wikiRoute: '/my-requests',
  },
  {
    id: 'ai-report',
    title: 'Từ ghi chú rời rạc đến báo cáo tuần sắc nét',
    appLabel: 'iGoal',
    brandId: 'igoal',
    image: PRODUCT_MEDIA.igoal.heroImage,
    prompt: 'Viết nháp báo cáo tuần 48',
    summary:
      'Tổng hợp tự động các đầu việc đã hoàn thành cùng tiến độ mục tiêu EKS, mở thẳng trình soạn thảo trực tiếp trên Canvas để bạn rút gọn, bổ sung số liệu và gửi sang iGoal.',
    steps: [
      'AI tổng hợp kết quả tuần từ mục tiêu My EKS trên iGoal và đầu việc đã xong.',
      'Chỉnh sửa từng câu trực tiếp trên Canvas hoặc bấm Rút gọn / Văn phong quản lý.',
      'Gửi thẳng sang báo cáo tuần trên iGoal hoặc sao chép chỉ với 1 cú bấm.',
    ],
    wikiRoute: '/iwiki?article=w-okr-cfr',
  },
  {
    id: 'ai-icom',
    title: 'Không bỏ lỡ tin chính thống & sự kiện công ty',
    appLabel: 'iCom',
    brandId: 'icom',
    image: PRODUCT_MEDIA.icom.heroImage,
    prompt: 'Thông báo nào tôi chưa xác nhận?',
    summary:
      'Nhanh chóng rà soát các thông báo bắt buộc xác nhận đọc từ COM, lịch sự kiện sắp diễn ra và những cập nhật quan trọng dành riêng cho team của bạn.',
    steps: [
      'Hỏi nhanh các thông báo quan trọng hoặc sự kiện nội bộ trong tuần.',
      'AI lọc đúng bản tin thuộc phạm vi phòng ban của bạn trên iCom.',
      'Mở đọc nhanh và xác nhận ngay mà không cần lội lại hàng loạt nhóm chat.',
    ],
    wikiRoute: '/icom/feed',
  },
  {
    id: 'ai-checkpoint',
    title: 'Chuẩn bị đánh giá Checkpoint & Feedback 360',
    appLabel: 'iGoal',
    brandId: 'igoal',
    image: PRODUCT_MEDIA.igoal.bentoImages[1],
    prompt: 'Quy trình Checkpoint trên iGoal thế nào?',
    summary:
      'Nắm rõ 6 bước Checkpoint, cách tổng hợp Nhật ký đóng góp xuyên suốt kỳ và hướng dẫn gửi Feedback 360 ẩn danh mang tính xây dựng cao.',
    steps: [
      'Hỏi quy trình Checkpoint hoặc cách chuẩn bị tự đánh giá cuối kỳ H1/H2.',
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
      'Xem tức thì số ngày phép năm còn lại, tình trạng hồ sơ cá nhân và tài sản được cấp phát — mọi dữ liệu nhạy cảm đều tuân thủ phân quyền chặt chẽ của HRIS.',
    steps: [
      'Hỏi số ngày phép còn lại hoặc giấy tờ hồ sơ cần bổ sung.',
      'AI chỉ đọc dữ liệu của riêng tài khoản iKame SSO đang đăng nhập.',
      'Chuyển nhanh sang trang Hồ sơ để cập nhật thông tin trong phạm vi cho phép.',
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
    eyebrow: 'Giới thiệu & Hội nhập',
    title: 'Về iKame & Hệ sinh thái My iKame',
    tagline:
      'Hiểu rõ văn hoá làm việc, bản đồ các công cụ nội bộ và hành trình 60 ngày dành cho New iKamer — tất cả khởi đầu từ một cửa vào duy nhất.',
    icon: Building2,
    toneBg: 'var(--info-bg)',
    toneFg: 'var(--info-fg)',
    heroImage: HOME_OVERVIEW_SHOT,
    heroCaption: 'My iKame · Điểm bắt đầu ngày làm việc trên Web & Mobile App',
    primaryAction: { label: 'Mở Trang chủ My iKame', to: '/home' },
    secondaryAction: { label: 'Khám phá hệ sinh thái App', to: '/apps' },
    pillarsTitle: '3 điều cốt lõi mọi iKamer nên nắm',
    pillars: [
      {
        icon: Compass,
        title: 'Một điểm khởi đầu duy nhất',
        desc: 'My iKame gom toàn bộ việc ưu tiên, chấm công 1 chạm, thông báo chính thống và lối tắt sang từng ứng dụng chuyên sâu qua một tài khoản SSO.',
      },
      {
        icon: Laptop,
        title: 'Hệ sinh thái công cụ chuyên biệt',
        desc: 'iCheck (Chấm công & Phép), iGoal (OKR/EKS), iWiki (Tri thức & AI), iCom (Truyền thông & CLB), ITPlatform, HRIS, iFinance, iHiring và iRefer.',
      },
      {
        icon: Users,
        title: 'Hành trình 60 ngày ấm áp',
        desc: 'Nhân sự mới được đồng hành bởi Buddy, bộ checklist 4 cột mốc rõ ràng, tài liệu chuẩn trên iWiki và kỳ EKS Onboarding riêng trên iGoal.',
      },
    ],
    referenceTitle: 'Bản đồ sản phẩm nội bộ iKame',
    referenceSub: 'Chọn nhanh ứng dụng để xem chi tiết tính năng và hướng dẫn sử dụng tương ứng.',
    referenceRows: [
      { label: 'iCheck', value: 'Chấm công · Phép năm · WFH', note: 'Đồng bộ thời gian thực & duyệt đơn qua Slack', to: '/product/icheck' },
      { label: 'iGoal', value: 'OKR · My EKS · Checkpoint', note: 'Quản trị mục tiêu 3 hướng & Feedback 360', to: '/product/igoal' },
      { label: 'iWiki', value: 'Kho tri thức & iWiki AI', note: 'Tìm kiếm toàn văn theo Space, trích nguồn chuẩn', to: '/product/iwiki' },
      { label: 'iCom', value: 'Bản tin · Sự kiện · CLB', note: 'Thông báo chính thống, Kudos & cộng đồng iKamers', to: '/product/icom' },
      { label: 'ITPlatform', value: 'Thiết bị · Tài khoản · Hỗ trợ IT', note: 'Gửi & theo dõi mọi yêu cầu kỹ thuật tập trung', to: '/product/itplatform' },
    ],
    guidesTitle: 'Tài liệu hướng dẫn & Sổ tay trên iWiki',
    guidesSub: 'Đi sâu vào từng cẩm nang chuẩn hoá dành cho iKamer và thành viên mới.',
    guides: [
      {
        title: 'Sổ tay Hội nhập 60 ngày & Kỳ EKS Onboarding dành cho New iKamer',
        desc: 'Lộ trình 4 chặng từ Ngày 1 nhận thiết bị, gặp Buddy, cài công cụ đến mốc 30 – 60 ngày.',
        source: 'iWiki · My iKame',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-onboarding',
        tag: 'Quan trọng',
      },
      {
        title: 'Kiến trúc AI-Native & Trợ lý AI dùng chung toàn hệ sinh thái My iKame',
        desc: 'Cách sử dụng Trợ lý AI an toàn, chuẩn phân quyền HRIS và tận dụng AI Canvas trong công việc.',
        source: 'iWiki · Technology & AI',
        readTime: '5 phút đọc',
        to: '/iwiki?article=w-ai-mcp',
        tag: 'AI-Native',
      },
      {
        title: 'Playbook Phát hành sản phẩm & Văn hoá làm việc tại iKame Apps & Games',
        desc: 'Tiêu chuẩn chất lượng, quy trình chạy pilot 4 tuần và cách phối hợp liên phòng ban.',
        source: 'iWiki · Apps & Games',
        readTime: '6 phút đọc',
        to: '/iwiki?article=w-apps-launch',
      },
      {
        title: 'Khám phá Không gian Câu lạc bộ & Sự kiện văn hoá iKame',
        desc: 'Kết nối đồng đội qua các CLB thể thao, học thuật, AI Guild và các sự kiện lớn trong năm.',
        source: 'iCom · Văn hoá',
        readTime: 'Mở trực tiếp',
        to: '/icom/clubs',
      },
    ],
    aiPrompts: [
      'Nhân sự mới gia nhập iKame cần làm gì trong tuần đầu?',
      'Giới thiệu các công cụ nội bộ chính tại iKame',
      'Hôm nay tôi cần làm gì?',
    ],
  },
  {
    slug: 'goals',
    navLabel: 'Mục tiêu',
    eyebrow: 'Quản trị mục tiêu & Hiệu suất',
    title: 'Mục tiêu & Hiệu suất trên iGoal',
    tagline:
      'Đồng bộ OKR & My EKS theo 3 hướng (Bản thân · Team · Công ty), duy trì nhịp báo cáo có căn cứ và bước vào kỳ Checkpoint minh bạch.',
    icon: Target,
    toneBg: 'var(--ikame-orange-subtle)',
    toneFg: 'var(--ikame-orange)',
    heroImage: PRODUCT_MEDIA.igoal.heroImage,
    heroCaption: 'iGoal · Quản trị My EKS 3 hướng, Báo cáo 4 hạng mục & Checkpoint 6 bước',
    primaryAction: { label: 'Mở iGoal · My EKS', to: '/igoal/my-eks' },
    secondaryAction: { label: 'Viết nháp báo cáo tuần với AI', aiPrompt: 'Viết nháp báo cáo tuần 48' },
    pillarsTitle: '3 trụ cột vận hành mục tiêu tại iKame',
    pillars: [
      {
        icon: Target,
        title: 'OKR & My EKS theo 3 hướng',
        desc: 'Mỗi iKamer xác lập 2–3 Kỳ vọng (E) gắn kết chặt chẽ giữa mục tiêu Công ty, Team và Phát triển bản thân; có kỳ EKS Onboarding riêng cho thử việc.',
      },
      {
        icon: FileCheck2,
        title: 'Báo cáo 4 hạng mục & CFRs đều đặn',
        desc: 'Hỗ trợ báo cáo Tuần, Tức thời, Cuộc họp và Check-in — lưu dấu căn cứ rõ ràng, tháo gỡ vướng mắc sớm thay vì đợi đến cuối kỳ.',
      },
      {
        icon: Award,
        title: 'Checkpoint 6 bước & Feedback 360',
        desc: 'Quy trình đánh giá minh bạch từ tự đánh giá, đối chiếu Nhật ký đóng góp, nhận Feedback 360 ẩn danh đến đối thoại 1:1 và xác nhận công bằng.',
      },
    ],
    referenceTitle: 'Nhịp vận hành một kỳ mục tiêu (H1 / H2)',
    referenceSub: '4 chặng chuẩn giúp bạn chủ động theo sát mục tiêu mà không dồn việc cuối kỳ.',
    referenceRows: [
      { label: 'Bước 1 · Đầu kỳ', value: 'Thiết lập My EKS 3 hướng', note: 'Thống nhất 2–3 kỳ vọng trọng tâm cùng Quản lý trực tiếp', to: '/igoal/my-eks' },
      { label: 'Bước 2 · Hằng tuần', value: 'Check-in & Báo cáo 4 hạng mục', note: 'Cập nhật tiến độ 15 phút mỗi tuần & nhờ AI soạn nháp nhanh', to: '/assistant?prompt=Vi%E1%BA%BFt%20nh%C3%A1p%20b%C3%A1o%20c%C3%A1o%20tu%E1%BA%A7n%2048' },
      { label: 'Bước 3 · Xuyên suốt', value: 'Gửi & nhận Feedback 360 ẩn danh', note: 'Ghi nhận điểm mạnh và góc nhìn đa chiều mang tính xây dựng', to: '/igoal/feedback-360' },
      { label: 'Bước 4 · Cuối kỳ', value: 'Checkpoint 6 bước & 8 tiêu chí', note: 'Tự đánh giá → Quản lý chấm → Họp 1:1 → Xác nhận kết quả', to: '/igoal/checkpoint' },
    ],
    guidesTitle: 'Guideline chuyên sâu về iGoal trên iWiki',
    guidesSub: 'Các bài viết hướng dẫn chuẩn từ P&OD và OD giúp bạn viết OKR/EKS sắc nét.',
    guides: [
      {
        title: 'Checklist viết & Check-in EKS, chấm Checkpoint 6 bước chuẩn',
        desc: 'Hướng dẫn chi tiết 5 tiêu chí rà soát kỳ vọng đầu kỳ và quy trình đối thoại Checkpoint 1:1.',
        source: 'iWiki · P&OD',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-eks-mgr',
        tag: 'Đang vào mùa H2',
      },
      {
        title: 'Hỏi đáp OKRs #2: CFRs thực chiến và nghệ thuật Check-in không hình thức',
        desc: 'Cách viết Key Results đo lường được và tổ chức buổi check-in 15–25 phút thực chất.',
        source: 'iWiki · My iKame',
        readTime: '5 phút đọc',
        to: '/iwiki?article=w-okr-cfr',
        tag: 'Khuyên đọc',
      },
      {
        title: 'Thực hành trực tiếp: Mở bảng đánh giá Checkpoint kỳ H2/2026',
        desc: 'Kiểm tra tiến trình 6 bước, Nhật ký đóng góp và 8 tiêu chí đánh giá của cá nhân.',
        source: 'iGoal · Checkpoint',
        readTime: 'Mở ứng dụng',
        to: '/igoal/checkpoint',
      },
      {
        title: 'Thực hành trực tiếp: Gửi Feedback 360 ẩn danh cho đồng đội',
        desc: 'Đóng góp góc nhìn xây dựng giúp đồng nghiệp phát triển nhanh hơn trong kỳ mới.',
        source: 'iGoal · Feedback 360',
        readTime: 'Mở ứng dụng',
        to: '/igoal/feedback-360',
      },
    ],
    aiPrompts: [
      'Viết nháp báo cáo tuần 48',
      'Quy trình Checkpoint trên iGoal thế nào?',
      'Check-in OKR tuần 48',
    ],
  },
  {
    slug: 'knowledge',
    navLabel: 'Tri thức',
    eyebrow: 'Bộ não tri thức tổ chức',
    title: 'Kho tri thức & iWiki AI',
    tagline:
      'Tra cứu nhanh chính sách, quy trình kỹ thuật và bài học sản phẩm theo từng Space đơn vị — kết hợp iWiki AI 3 chế độ luôn trích nguồn minh bạch.',
    icon: BookOpen,
    toneBg: 'var(--warning-bg)',
    toneFg: 'var(--warning-fg)',
    heroImage: PRODUCT_MEDIA.iwiki.heroImage,
    heroCaption: 'iWiki · Trải nghiệm đọc chuẩn editorial & iWiki AI trích nguồn theo quyền',
    primaryAction: { label: 'Mở iWiki Home', to: '/iwiki' },
    secondaryAction: { label: 'Hỏi iWiki AI ngay', to: '/iwiki/ai' },
    pillarsTitle: 'Khai thác tối đa sức mạnh iWiki',
    pillars: [
      {
        icon: BookOpen,
        title: 'Cấu trúc theo Space đơn vị rõ ràng',
        desc: 'Mọi tài liệu được phân loại gọn vào các Space (My iKame, P&OD, Technology & AI, Apps & Games, Finance & Legal) giúp tìm đúng bản chuẩn mới nhất.',
      },
      {
        icon: Sparkles,
        title: 'iWiki AI 3 chế độ: Nhanh · Tư duy · Pro',
        desc: 'Hỏi đáp bằng ngôn ngữ tự nhiên, tải tài liệu cho AI tổng hợp và luôn đi kèm tỷ lệ khớp cùng link trực tiếp tới bài viết gốc để kiểm chứng.',
      },
      {
        icon: ShieldCheck,
        title: 'Đọc dễ chịu, soạn & duyệt chuẩn hoá',
        desc: 'Tuỳ chỉnh nền đọc Sáng/Tối/Sepia/Paper, lưu bài đọc sau (Bookmark) và quy trình gửi duyệt xuất bản bài viết chặt chẽ theo quyền.',
      },
    ],
    referenceTitle: '5 Không gian tri thức (Spaces) chính trên iWiki',
    referenceSub: 'Bấm trực tiếp vào từng Space để khám phá toàn bộ tài liệu thuộc lĩnh vực bạn quan tâm.',
    referenceRows: [
      { label: 'My iKame', value: 'Sổ tay hội nhập · Cẩm nang dùng chung', note: 'Hướng dẫn hệ sinh thái, OKRs và văn hoá làm việc', to: '/iwiki/space/my-ikame' },
      { label: 'P&OD · Chính sách', value: 'Chấm công · Phép · Phúc lợi · Checkpoint', note: 'Các quy định nhân sự chính thức luôn cập nhật mới nhất', to: '/iwiki/space/pod' },
      { label: 'Technology & AI', value: 'Kiến trúc hệ thống · AI-Native · Vibe Coding', note: 'Tài liệu kỹ thuật, bảo mật và thư viện prompt nội bộ', to: '/iwiki/space/technology' },
      { label: 'Apps & Games', value: 'Playbook sản phẩm · QA · Pilot', note: 'Kinh nghiệm phát triển, tối ưu tăng trưởng và phát hành', to: '/iwiki/space/ikame-apps' },
      { label: 'Finance & Legal', value: 'Dự toán iFinance · Thanh toán · Pháp chế', note: 'Quy trình chứng từ, ngân sách sự kiện và tuân thủ', to: '/iwiki/space/finance' },
    ],
    guidesTitle: 'Hướng dẫn sử dụng & Bài viết nổi bật trên iWiki',
    guidesSub: 'Bắt đầu với các tài liệu được iKamers tra cứu nhiều nhất trong tháng.',
    guides: [
      {
        title: 'Hướng dẫn dùng iWiki AI đa chế độ (Nhanh · Tư duy · Pro) trích nguồn chuẩn',
        desc: 'Chọn đúng chế độ AI cho từng nhu cầu: tra cứu nhanh 3 giây, tổng hợp đa Space hay phân tích tài liệu dài.',
        source: 'iWiki · Technology & AI',
        readTime: '3 phút đọc',
        to: '/iwiki?article=w-product-ai',
        tag: 'Mẹo hay',
      },
      {
        title: 'Kiến trúc AI-Native & 7 hệ thống dùng chung trên My iKame',
        desc: 'Hiểu cách hệ sinh thái đồng bộ dữ liệu và đảm bảo nguyên tắc quyền đọc theo HRIS.',
        source: 'iWiki · Technology & AI',
        readTime: '5 phút đọc',
        to: '/iwiki?article=w-ai-mcp',
      },
      {
        title: 'Mở kho Đã lưu & Đọc tiếp của bạn',
        desc: 'Quay lại nhanh các chính sách và tài liệu quan trọng bạn đã đánh dấu bookmark.',
        source: 'iWiki · Cá nhân',
        readTime: 'Mở trực tiếp',
        to: '/iwiki/saved',
      },
      {
        title: 'Đóng góp & chia sẻ tri thức của bạn lên iWiki',
        desc: 'Tạo bản nháp bài viết mới hoặc nhờ Trợ lý AI lên dàn ý bài chia sẻ kinh nghiệm cho team.',
        source: 'iWiki · Đóng góp',
        readTime: 'Mở trực tiếp',
        to: '/iwiki/my-docs',
      },
    ],
    aiPrompts: [
      'Soạn nháp tài liệu iWiki mới',
      'Hướng dẫn dùng iWiki AI 3 chế độ',
      'Chính sách bảo hiểm iKame 2027',
    ],
  },
  {
    slug: 'learning',
    navLabel: 'Học tập & phát triển',
    eyebrow: 'Phát triển năng lực iKamer',
    title: 'Học tập, Lộ trình nghề nghiệp & Phát triển',
    tagline:
      'Gắn mục tiêu trưởng thành vào công việc mỗi ngày: từ Khung năng lực & IDP trên iGoal, chuỗi Workshop chuyên môn, Coaching 1:1 đến cơ hội luân chuyển nội bộ.',
    icon: GraduationCap,
    toneBg: 'var(--violet-bg)',
    toneFg: 'var(--violet-fg)',
    heroImage: PRODUCT_MEDIA.icom.bentoImages[1],
    heroCaption: 'Học hỏi cùng đồng đội qua Workshop, Câu lạc bộ học thuật & Lộ trình phát triển iKame',
    primaryAction: { label: 'Xem lịch Workshop & Sự kiện', to: '/icom/events' },
    secondaryAction: { label: 'Tham gia AI & Vibe Coding Guild', to: '/icom/clubs/club-ai' },
    pillarsTitle: '3 trụ cột phát triển sự nghiệp tại iKame',
    pillars: [
      {
        icon: Target,
        title: 'Khung năng lực & Kế hoạch IDP gắn EKS',
        desc: 'Định vị rõ bậc năng lực theo nhóm nghề (Product, Engineering, Design, Data, Growth) và đưa mục tiêu học tập trực tiếp vào kế hoạch IDP/EKS 6 tháng.',
      },
      {
        icon: Sparkles,
        title: 'Workshop thực chiến & Cộng đồng học thuật',
        desc: 'Chuỗi Lunch & Demo, AI & Vibe Coding Guild, English Toastmasters và CLB Đọc sách tổ chức định kỳ giúp học nhanh từ bài toán thật tại iKame.',
      },
      {
        icon: Award,
        title: 'Coaching 1:1, Feedback 360 & Luân chuyển',
        desc: 'Kết nối Mentor chuyên môn, nhận phản hồi đa chiều 360° và mở rộng cơ hội luân chuyển dự án hoặc vai trò nội bộ khi bạn sẵn sàng cho thử thách mới.',
      },
    ],
    referenceTitle: 'Bản đồ kênh học tập & phát triển đang mở',
    referenceSub: 'Chọn mục bạn quan tâm để đọc hướng dẫn chuẩn trên iWiki hoặc tham gia trực tiếp.',
    referenceRows: [
      { label: 'Khung năng lực & IDP', value: 'Định vị nhóm nghề & Lộ trình 6 tháng', note: 'Cách xây Kế hoạch Phát triển Cá nhân (IDP) song hành kỳ EKS', to: '/iwiki?article=w-idp-career' },
      { label: 'Coaching 1:1 & Luân chuyển', value: 'Mentor nội bộ · Luân chuyển dự án/vai trò', note: 'Đăng ký cố vấn chuyên môn & quy trình chuyển đổi vai trò minh bạch', to: '/iwiki?article=w-mobility' },
      { label: 'AI & Vibe Coding Guild', value: '12:15 Thứ 4 cách tuần · Tầng 4 & Meet', note: 'Thực hành AI Agent, Prompt & mini-app phục vụ công việc thật', to: '/icom/clubs/club-ai' },
      { label: 'iKame English Toastmasters', value: '17:30 Thứ 4 hằng tuần · Phòng Hải Âu', note: 'Luyện giao tiếp tiếng Anh công sở, thuyết trình & phản biện', to: '/icom/clubs/club-english' },
      { label: 'Chuỗi Workshop chuyên môn', value: 'Cập nhật liên tục trên iCom Sự kiện', note: 'Đăng ký 1 chạm, tự thêm Google Calendar & lưu tài liệu lên iWiki', to: '/icom/events' },
    ],
    guidesTitle: 'Tài liệu lộ trình nghề nghiệp & Không gian học tập',
    guidesSub: 'Các cẩm nang phát triển năng lực chuẩn hoá từ P&OD và đội ngũ chuyên môn trên iWiki.',
    guides: [
      {
        title: 'Khung năng lực theo nhóm nghề & Hướng dẫn lập Kế hoạch Phát triển Cá nhân (IDP)',
        desc: 'Cách tự đánh giá khoảng trống kỹ năng, chọn 2 năng lực trọng tâm mỗi kỳ và gắn vào EKS.',
        source: 'iWiki · P&OD × Learning',
        readTime: '5 phút đọc',
        to: '/iwiki?article=w-idp-career',
        tag: 'Nên đọc',
      },
      {
        title: 'Chương trình Coaching 1:1 & Quy trình Luân chuyển Vai trò / Dự án nội bộ',
        desc: 'Điều kiện tham gia, cách đặt lịch Mentor và lộ trình 3 bước thử sức ở dự án mới tại iKame.',
        source: 'iWiki · P&OD Policy',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-mobility',
        tag: 'Cơ hội mới',
      },
      {
        title: 'Playbook Phát hành sản phẩm & Checklist chất lượng Apps & Games',
        desc: 'Tổng hợp 18 tiêu chí thực chiến từ Product, Design, Engineering và QA tại iKame.',
        source: 'iWiki · Apps & Games',
        readTime: '6 phút đọc',
        to: '/iwiki?article=w-apps-launch',
      },
      {
        title: 'Hỏi đáp OKRs & CFRs: Biến các buổi 1:1 thành đòn bẩy trưởng thành',
        desc: 'Bộ câu hỏi thực tế giúp nhân sự và quản lý khai thác tối đa giá trị của đối thoại định kỳ.',
        source: 'iWiki · My iKame',
        readTime: '5 phút đọc',
        to: '/iwiki?article=w-okr-cfr',
      },
    ],
    aiPrompts: [
      'Gợi ý kế hoạch phát triển cá nhân (IDP) cho vai trò của tôi',
      'Sắp tới có workshop hoặc sự kiện nào tại iKame?',
      'Quy trình Checkpoint trên iGoal thế nào?',
    ],
  },
  {
    slug: 'policies',
    navLabel: 'Chính sách & phúc lợi',
    eyebrow: 'P&OD · Quy định & Quyền lợi',
    title: 'Chính sách, Phúc lợi & Quy trình vận hành',
    tagline:
      'Tra cứu rõ ràng giờ làm việc, chế độ Hybrid WFH, quỹ phép năm, bảo hiểm sức khoẻ iKame Care 2027 cùng các quy trình chấm công, IT và tài chính.',
    icon: HeartHandshake,
    toneBg: 'var(--success-bg)',
    toneFg: 'var(--success-fg)',
    heroImage: PRODUCT_MEDIA.icheck.heroImage,
    heroCaption: 'iCheck & ITPlatform · Minh bạch quyền lợi, tạo đơn & theo dõi tập trung',
    primaryAction: { label: 'Mở iCheck chấm công & phép', to: '/icheck' },
    secondaryAction: { label: 'Tạo đơn nhanh với AI', aiPrompt: 'Xin nghỉ phép ngày thứ 6' },
    pillarsTitle: 'Quyền lợi & quy trình quan trọng nhất',
    pillars: [
      {
        icon: Calendar,
        title: 'Chấm công, Phép năm & Hybrid WFH',
        desc: 'Giờ chuẩn 08:30–17:30 (T2–T6), 12–16 ngày phép năm theo thâm niên, tối đa 2 ngày WFH/tuần — tạo đơn trên iCheck & duyệt 1 chạm qua Slack.',
      },
      {
        icon: HeartHandshake,
        title: 'Phúc lợi & Bảo hiểm iKame Care 2027',
        desc: 'Nâng hạn mức ngoại trú lên 18 triệu/năm, bổ sung 6 phiên tư vấn tinh thần EAP miễn phí và tài trợ 50% phí bảo hiểm cho 01 người thân trực hệ.',
      },
      {
        icon: ShieldCheck,
        title: 'Hỗ trợ ITPlatform & Bảo mật HRIS',
        desc: 'Gửi mọi yêu cầu thiết bị, cấp quyền tập trung trên ITPlatform; dữ liệu hồ sơ cá nhân nhạy cảm đồng bộ từ HRIS với lớp bảo vệ xác thực riêng.',
      },
    ],
    referenceTitle: 'Bảng tra cứu nhanh quyền lợi & hạn mức 2026–2027',
    referenceSub: 'Các con số chính thức từ P&OD — bấm vào từng dòng để xem hướng dẫn hoặc thực hiện ngay.',
    referenceRows: [
      { label: 'Giờ làm việc chuẩn', value: '08:30 – 17:30 · T2 đến T6', note: 'Nghỉ trưa 12:00 – 13:30 · Chấm công 1 chạm trên My iKame', to: '/icheck' },
      { label: 'Chế độ WFH Hybrid', value: 'Tối đa 2 ngày / tuần', note: 'Đăng ký trước 08:30 sáng cùng ngày qua iCheck hoặc Trợ lý AI', to: '/my-requests' },
      { label: 'Quỹ phép năm & Bảo lưu', value: '12 – 16 ngày/năm · Bảo lưu tối đa 3 ngày', note: 'Phép dư bảo lưu sử dụng đến hết Quý 1 năm kế tiếp', to: '/iwiki?article=w-leave-policy' },
      { label: 'Bảo hiểm iKame Care 2027', value: '18 triệu/năm ngoại trú · 6 phiên EAP', note: 'Hỗ trợ 50% phí cho 01 người thân (đăng ký trước 04/12/2026)', to: '/assistant?prompt=Ch%C3%ADnh%20s%C3%A1ch%20b%E1%BA%A3o%20hi%E1%BB%83m%20iKame%202027' },
      { label: 'Yêu cầu thiết bị & Tài chính', value: 'ITPlatform & iFinance v1.3', note: 'Lập dự toán trước 5 ngày làm việc · Thanh toán hoá đơn trong 48h', to: '/iwiki?article=w-finance' },
    ],
    guidesTitle: 'Quy định chính thức & Guideline chi tiết trên iWiki',
    guidesSub: 'Đọc toàn văn các chính sách P&OD, IT và Tài chính chuẩn hoá.',
    guides: [
      {
        title: 'Giờ làm việc, Chấm công iCheck, WFH Hybrid và Quy định Ngày phép 2026',
        desc: 'Quy định đầy đủ về thời hạn gửi đơn nghỉ ≤2 ngày / ≥3 ngày, bù công và bảo lưu phép năm.',
        source: 'iWiki · P&OD Policy',
        readTime: '3 phút đọc',
        to: '/iwiki?article=w-leave-policy',
        tag: 'Tra cứu nhiều nhất',
      },
      {
        title: 'Quy trình lập dự toán sự kiện, kiểm tra hạn mức & thanh toán trên iFinance',
        desc: 'Hướng dẫn tạo dự toán, đính kèm hoá đơn VAT điện tử và theo dõi trạng thái duyệt chi.',
        source: 'iWiki · Finance & Legal',
        readTime: '4 phút đọc',
        to: '/iwiki?article=w-finance',
      },
      {
        title: 'Đề xuất của tôi: Tạo đơn nghỉ phép, WFH, ITPlatform & Đặt phòng họp',
        desc: 'Một màn hình hợp nhất để gửi mới và theo dõi toàn bộ đề xuất cá nhân đang chờ duyệt.',
        source: 'My iKame · Đề xuất',
        readTime: 'Mở trực tiếp',
        to: '/my-requests',
      },
      {
        title: 'Hồ sơ nhân sự, Hợp đồng, Thiết bị & Thông tin nhạy cảm (HRIS)',
        desc: 'Kiểm tra thiết bị được cấp, giấy tờ hồ sơ cần bổ sung và phiếu lương được bảo mật 2 lớp.',
        source: 'My iKame · Hồ sơ',
        readTime: 'Mở trực tiếp',
        to: '/profile',
      },
    ],
    aiPrompts: [
      'Chính sách bảo hiểm iKame 2027',
      'Số dư phép năm của tôi',
      'Xin nghỉ phép ngày thứ 6',
    ],
  },
];
