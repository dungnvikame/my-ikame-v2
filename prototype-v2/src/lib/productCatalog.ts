import { OfficialWorkspaceApp } from './workspaceApps';

export type ProductBrandId = OfficialWorkspaceApp['brandId'];

export interface ProductTabItem {
  id: string;
  title: string;
  desc: string;
  previewBadge: string;
  previewHeadline: string;
  previewRows: { label: string; meta: string; status: string }[];
}

export interface ProductDetailSpec {
  brandId: ProductBrandId;
  appId: string;
  name: string;
  category: string;
  eyebrow: string;
  heroTitle: string;
  heroSubtitle: string;
  internalRoute?: string;
  ssoUrl: string;
  aiPrompt: string;
  heroMetrics: { label: string; value: string }[];
  spotlightEyebrow: string;
  spotlightTitle: string;
  spotlightDesc: string;
  spotlightBullets: string[];
  tabsHeading: string;
  tabs: ProductTabItem[];
  productivityHeading: string;
  productivityCards: { title: string; desc: string }[];
  faqs: { q: string; a: string }[];
  guidelineRoute: string;
  supportTeam: string;
  slackChannel: string;
  slackUrl: string;
  ticketUrl: string;
  closingHeadline: string;
  closingPrimaryLabel: string;
  closingSecondaryLabel: string;
  closingSecondaryRoute?: string;
}

export const PRODUCT_DETAIL_CATALOG: Record<ProductBrandId, ProductDetailSpec> = {
  icheck: {
    brandId: 'icheck',
    appId: 'app-icheck',
    name: 'iCheck',
    category: 'Nhân sự & Chấm công',
    eyebrow: 'iCheck · My iKame Workspace',
    heroTitle: 'Chấm công 1 chạm, phép rõ từng giờ.',
    heroSubtitle:
      'Ghi nhận công thời gian thực ngay tại Trang chủ, theo dõi đồng đội đang ở văn phòng hay WFH và gửi đề xuất duyệt nhanh qua Slack.',
    internalRoute: '/icheck',
    ssoUrl: 'https://icheck.ikame.vn/sso',
    aiPrompt: 'Quy trình chấm công, WFH và nghỉ phép trên iCheck thế nào?',
    heroMetrics: [
      { label: 'Chấm công', value: '1 chạm' },
      { label: 'Duyệt qua Slack', value: '< 2 giờ' },
      { label: 'Đồng bộ HRIS', value: 'Thời gian thực' },
    ],
    spotlightEyebrow: 'Trợ lý AI × Slack 1 chạm',
    spotlightTitle: 'Tạo đơn nghỉ phép & WFH trong 10 giây bằng câu nói tự nhiên',
    spotlightDesc:
      'Chỉ cần nhắn "Xin nghỉ phép thứ 6" hoặc "Đăng ký WFH thứ 2" cho Trợ lý AI My iKame — hệ thống tự kiểm tra số dư phép, điền sẵn biểu mẫu và đẩy thẳng sang Slack để Quản lý duyệt 1 chạm.',
    spotlightBullets: [
      'Tự động tính số ngày phép còn lại & ngày phép bảo lưu năm cũ',
      'Kiểm tra xung đột lịch họp & nhắc đồng đội trước ngày vắng',
      'Quản lý phê duyệt ngay trên Slack không cần chuyển nhiều màn hình',
    ],
    tabsHeading: 'Kết nối liền mạch khắp My iKame',
    tabs: [
      {
        id: 'presence',
        title: 'Biết ngay hôm nay team ai ở văn phòng · WFH',
        desc: 'Xem nhanh trạng thái làm việc của các đồng nghiệp bạn quan tâm trước khi rủ họp hoặc trao đổi trực tiếp.',
        previewBadge: 'Hôm nay · 27/11',
        previewHeadline: 'Trạng thái làm việc của team',
        previewRows: [
          { label: 'Phạm Gia Huy · Product Eng', meta: 'Tầng 5', status: 'Văn phòng · 08:24' },
          { label: 'Nguyễn Đức Long · BM', meta: 'Tầng 6', status: 'Văn phòng · 08:18' },
          { label: 'Đặng Quốc Minh · Tech', meta: 'Online Slack', status: 'WFH hôm nay' },
        ],
      },
      {
        id: 'calendar',
        title: 'Bảng công tháng trực quan & chốt công nhanh',
        desc: 'Từng ngày làm việc hiển thị rõ Đúng giờ, WFH, Đi muộn/Về sớm hay Nghỉ phép — kiểm tra và chốt công cuối tháng chỉ bằng 1 nút bấm.',
        previewBadge: 'Tháng 11/2026',
        previewHeadline: 'Kiểm tra công 20/20 ngày hợp lệ',
        previewRows: [
          { label: 'Chuỗi đúng giờ tuần này', meta: 'T2 – T6', status: '5/5 ngày' },
          { label: 'Ngày WFH Hybrid', meta: 'Đã duyệt', status: '3 ngày' },
          { label: 'Phép năm còn lại', meta: 'Đồng bộ HRIS', status: '2,5 ngày' },
        ],
      },
      {
        id: 'home-sync',
        title: 'Chấm công ngay tại Trang chủ không cần mở app',
        desc: 'Nút chấm công thông minh cùng chuỗi đúng giờ gắn liền với linh vật ngọn lửa iKame ngay trên màn hình Home.',
        previewBadge: 'My iKame Home',
        previewHeadline: 'Điểm bắt đầu ngày làm việc',
        previewRows: [
          { label: 'Ca tiêu chuẩn', meta: '08:30 – 17:30', status: 'Đã ghi nhận' },
          { label: 'Đơn bổ sung quên công', meta: 'Tự tạo qua AI', status: 'Đã duyệt' },
        ],
      },
    ],
    productivityHeading: 'Tối đa hoá sự chủ động mỗi ngày',
    productivityCards: [
      { title: 'Minh bạch quỹ phép 2026', desc: 'Tách bạch phép năm hiện tại, phép bảo lưu, phép ốm và phép hỉ đồng bộ từ HRIS.' },
      { title: 'Nhắc nhẹ trước khi trễ công', desc: 'Hệ thống nhắc tinh tế trên My iKame khi bạn quên chấm công vào/ra để không bị trừ công oan.' },
      { title: 'Quản lý duyệt đơn 1 chạm', desc: 'Tất cả đơn phép, WFH, đi muộn/về sớm gom về một luồng duyệt duy nhất trên Web, App và Slack.' },
    ],
    faqs: [
      { q: 'Quên chấm công sáng nay thì xử lý thế nào?', a: 'Bấm "Quên chấm công" trên iCheck hoặc nhắn Trợ lý AI — đơn bổ sung sẽ tự điền ngày giờ và gửi Quản lý duyệt.' },
      { q: 'Quy định đăng ký WFH Hybrid tại iKame là gì?', a: 'Nhân sự chính thức có tối đa 2 ngày WFH/tuần theo lịch thống nhất với trưởng nhóm; WFH đột xuất đăng ký trước 08:30 cùng ngày.' },
      { q: 'Ngày phép năm dư có được chuyển sang năm sau không?', a: 'Tối đa 3 ngày phép năm dư được bảo lưu sang hết Quý 1 của năm tiếp theo.' },
    ],
    guidelineRoute: '/iwiki/space/pod',
    supportTeam: 'P&OD · Vận hành công phép',
    slackChannel: '#support-icheck',
    slackUrl: 'https://ikame.slack.com/archives/support-icheck',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=icheck',
    closingHeadline: 'Chấm công đúng nhịp và chủ động ngày làm việc cùng iCheck',
    closingPrimaryLabel: 'Vào iCheck ngay',
    closingSecondaryLabel: 'Gửi đề xuất phép / WFH',
    closingSecondaryRoute: '/my-requests',
  },

  igoal: {
    brandId: 'igoal',
    appId: 'app-igoal',
    name: 'iGoal',
    category: 'Công việc & Mục tiêu',
    eyebrow: 'iGoal · My iKame Workspace',
    heroTitle: 'Biến mục tiêu OKR & EKS thành kết quả thực.',
    heroSubtitle:
      'Thiết lập My EKS & trọng số 100/100, viết báo cáo 4 hạng mục đối chiếu song song báo cáo cũ, Feedback 360 linh vật ẩn danh và Checkpoint 5 bước minh bạch.',
    internalRoute: '/igoal/my-eks',
    ssoUrl: 'https://igoal.ikame.vn/sso',
    aiPrompt: 'Hướng dẫn đặt My EKS, chỉnh trọng số và Checkpoint 5 bước trên iGoal?',
    heroMetrics: [
      { label: 'Chỉnh trọng số', value: '100 / 100' },
      { label: 'Báo cáo chuẩn', value: '4 hạng mục' },
      { label: 'Checkpoint', value: '5 bước' },
    ],
    spotlightEyebrow: 'iGoal · Minh bạch xuyên suốt kỳ',
    spotlightTitle: 'Từ thiết lập EKS đầu kỳ đến Checkpoint 5 bước cuối kỳ không còn đứt gãy',
    spotlightDesc:
      'Kỳ vọng và Tổng hợp báo cáo đặt chung một màn hình thân thuộc — hỗ trợ chỉnh sửa trọng số KS 100/100, đối chiếu Báo cáo cũ khi viết tuần mới và thu thập Feedback 360 ẩn danh qua linh vật.',
    spotlightBullets: [
      'Hỗ trợ riêng kỳ EKS Onboarding dành cho New iKamer trong 60 ngày thử việc',
      '4 hạng mục báo cáo: Tuần · Tức thời · Cuộc họp · Check-in, lưu nháp & xem Báo cáo cũ song song',
      'Feedback 360 dùng bí danh linh vật ẩn danh (Thỏ, Cá mập, Báo…) để khuyến khích góp ý chân thành',
    ],
    tabsHeading: 'Liên kết mục tiêu trên toàn hệ sinh thái iKame',
    tabs: [
      {
        id: 'eks3',
        title: 'My EKS theo 3 hướng: Công ty · Team · Bản thân',
        desc: 'Nhìn rõ từng Kết quả then chốt (KS) của bạn đóng góp trực tiếp vào mục tiêu Team và định hướng Công ty như thế nào.',
        previewBadge: 'My EKS · H2 2026',
        previewHeadline: 'Cây mục tiêu đồng bộ 3 tầng',
        previewRows: [
          { label: 'E1 · Hệ sinh thái My iKame & iWiki', meta: 'Hướng Công ty', status: '62%' },
          { label: 'E2 · Team BM chuẩn AI-Native', meta: 'Hướng Team', status: '58%' },
          { label: 'E3 · Chuẩn mực Design Craft M3', meta: 'Hướng Bản thân', status: '78%' },
        ],
      },
      {
        id: 'checkpoint',
        title: 'Checkpoint 6 bước khép kín & minh bạch',
        desc: 'Theo dõi chính xác kỳ đánh giá đang ở bước nào: Tự đánh giá → Feedback 360 → Chấm 8 tiêu chí → Hiệu chỉnh → 1:1 → Xác nhận.',
        previewBadge: 'Checkpoint H2/2026',
        previewHeadline: 'Tiến trình 6 bước rõ ràng',
        previewRows: [
          { label: 'Bước 1–2 · Tự đánh giá & Feedback 360', meta: 'Đã tổng hợp căn cứ', status: 'Hoàn tất' },
          { label: 'Bước 3 · Quản lý chấm 8 tiêu chí', meta: 'Đang diễn ra', status: 'Đang xử lý' },
          { label: 'Bước 5–6 · Đối thoại 1:1 & Xác nhận', meta: 'Tháng 12/2026', status: 'Sắp tới' },
        ],
      },
      {
        id: 'reports',
        title: 'Báo cáo 4 hạng mục & Check-in bằng AI',
        desc: 'Cập nhật tiến độ nhanh bằng thanh kéo trực quan hoặc nhờ Trợ lý AI tóm tắt đầu việc trong tuần thành bản nháp Check-in.',
        previewBadge: 'Báo cáo tuần 48',
        previewHeadline: 'Lưu vết căn cứ xuyên suốt kỳ',
        previewRows: [
          { label: 'Báo cáo Tuần', meta: 'Gửi Team BM', status: 'Đúng hạn' },
          { label: 'Báo cáo Check-in', meta: 'Đồng bộ My EKS', status: '+12% tiến độ' },
        ],
      },
    ],
    productivityHeading: 'Giữ nhịp tăng trưởng bền vững cho cả đội ngũ',
    productivityCards: [
      { title: 'Cảnh báo sớm mục tiêu có rủi ro', desc: 'Nhắc nhẹ khi một KS chậm nhịp so với mốc kỳ để kịp thời trao đổi CFRs cùng Quản lý.' },
      { title: 'Feedback 360 ẩn danh & xây dựng', desc: 'Gửi và nhận góc nhìn đa chiều theo khung Keep doing / Even better if bảo mật danh tính.' },
      { title: 'Kỳ EKS Onboarding cho người mới', desc: 'Giúp New iKamer hiểu rõ kỳ vọng đầu ra của mốc 30 ngày & 60 ngày ngay từ tuần đầu tiên.' },
    ],
    faqs: [
      { q: 'Khác biệt giữa OKR và EKS trên iGoal là gì?', a: 'EKS (Expectations & Key Standards) bổ trợ cho OKR bằng cách làm rõ kỳ vọng chuẩn đầu ra và mục tiêu phát triển cá nhân theo 3 hướng Công ty · Team · Bản thân.' },
      { q: 'Feedback 360 có hiển thị tên người góp ý không?', a: 'Không. Danh tính người gửi được ẩn hoàn toàn với người nhận để đảm bảo góp ý khách quan và thẳng thắn.' },
      { q: 'Nhân sự thử việc có dùng iGoal ngay không?', a: 'Có, iGoal mở riêng kỳ EKS Onboarding gắn liền với Hành trình 60 ngày trên My iKame.' },
    ],
    guidelineRoute: '/iwiki/space/pod',
    supportTeam: 'P&OD · BM Platform',
    slackChannel: '#support-igoal',
    slackUrl: 'https://ikame.slack.com/archives/support-igoal',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=igoal',
    closingHeadline: 'Đồng bộ mục tiêu EKS và phát triển rõ ràng với iGoal',
    closingPrimaryLabel: 'Mở My EKS của bạn',
    closingSecondaryLabel: 'Xem Checkpoint 5 bước',
    closingSecondaryRoute: '/igoal/checkpoint',
  },

  iwiki: {
    brandId: 'iwiki',
    appId: 'app-iwiki',
    name: 'iWiki',
    category: 'Tri thức & AI',
    eyebrow: 'iWiki · My iKame Workspace',
    heroTitle: 'Bộ não tri thức chung — hỏi là có nguồn chuẩn.',
    heroSubtitle:
      'Khám phá tài liệu cá nhân hoá theo phong cách editorial, tìm kiếm toàn văn theo Space đơn vị và hỏi đáp cùng iWiki AI đa chế độ có trích nguồn.',
    internalRoute: '/iwiki',
    ssoUrl: 'https://iwiki.ikame.vn/sso',
    aiPrompt: 'Cách dùng iWiki AI 3 chế độ Nhanh, Tư duy và Pro?',
    heroMetrics: [
      { label: 'Chế độ AI', value: 'Nhanh · Tư duy · Pro' },
      { label: 'Nền đọc dịu mắt', value: '5 chủ đề' },
      { label: 'Trích nguồn', value: '100% kiểm chứng' },
    ],
    spotlightEyebrow: 'iWiki AI · Trích nguồn minh bạch',
    spotlightTitle: 'Không còn "mò kim đáy bể" giữa hàng trăm trang tài liệu',
    spotlightDesc:
      'Gõ câu hỏi bằng ngôn ngữ tự nhiên trên iWiki — AI tự động tổng hợp câu trả lời chuẩn xác từ đúng các Space bạn được quyền truy cập, kèm danh sách tài liệu gốc và % độ khớp.',
    spotlightBullets: [
      '3 chế độ AI linh hoạt: Nhanh (<3s), Tư duy (tổng hợp đa Space) và Pro (phân tích file đính kèm)',
      'Cá nhân hoá đề xuất bài đọc ngay trên trang chủ theo vai trò & phòng ban của bạn',
      'Trình đọc 5 chế độ nền: Sáng · Paper · Sepia · Dawn · Tối giúp đọc tài liệu dài không mỏi mắt',
    ],
    tabsHeading: 'Tri thức sống động, dễ tìm và luôn cập nhật',
    tabs: [
      {
        id: 'ai-modes',
        title: 'iWiki AI 3 chế độ: Nhanh · Tư duy · Pro',
        desc: 'Chọn tốc độ tức thì cho tra cứu chính sách hoặc chế độ chuyên sâu khi cần tổng hợp nhiều tài liệu kỹ thuật & sản phẩm.',
        previewBadge: 'iWiki AI Studio',
        previewHeadline: 'Trả lời kèm nguồn & % độ khớp',
        previewRows: [
          { label: 'Chính sách Nghỉ phép & Hybrid 2026', meta: 'P&OD · 3 phút đọc', status: '96% khớp' },
          { label: 'Kiến trúc 7 MCP Server My iKame', meta: 'Technology · 5 phút', status: '91% khớp' },
        ],
      },
      {
        id: 'spaces',
        title: 'Tổ chức gọn theo Không gian tri thức (Space)',
        desc: '5 không gian tinh lọc (My iKame, P&OD, Technology & AI, Apps & Games, Finance & Legal) giúp tìm đúng tài liệu chính thống.',
        previewBadge: 'Không gian tri thức',
        previewHeadline: 'Đề xuất cá nhân hoá theo vai trò',
        previewRows: [
          { label: 'My iKame · Sổ tay hội nhập 60 ngày', meta: 'Ưu tiên New iKamer', status: 'Đề xuất' },
          { label: 'Technology & AI · Vibe Coding Playbook', meta: 'Ưu tiên Product/Eng', status: 'Mới nhất' },
        ],
      },
      {
        id: 'reading',
        title: 'Đánh dấu đọc tiếp & 5 nền đọc dịu mắt',
        desc: 'Lưu nhanh những tài liệu hay dùng vào mục Đã lưu & Đọc tiếp, đọc mượt trên cả Sáng, Paper, Sepia, Dawn và Tối.',
        previewBadge: 'Trải nghiệm đọc chuẩn',
        previewHeadline: 'Tóm tắt 15 giây + Đọc chuyên sâu',
        previewRows: [
          { label: 'Tóm tắt ý chính đầu bài', meta: 'Đọc lướt trong 15 giây', status: 'Có sẵn' },
          { label: '5 nền đọc bảo vệ mắt', meta: 'Sáng · Paper · Sepia · Dawn · Tối', status: 'Tuỳ chọn' },
        ],
      },
    ],
    productivityHeading: 'Để tri thức luôn chảy xuyên suốt tổ chức',
    productivityCards: [
      { title: 'Tìm kiếm & tóm tắt AI tức thì', desc: 'Vừa lọc bài viết theo từ khoá, vừa bấm Tóm tắt AI ngay trên cùng một thanh tìm kiếm.' },
      { title: 'Chia sẻ bí kíp chỉ trong 2 phút', desc: 'Mọi iKamer đều có thể đóng góp bài viết hướng dẫn để cả công ty cùng hưởng lợi.' },
      { title: 'Phân quyền chuẩn theo đơn vị', desc: 'Tôn trọng tuyệt đối quyền truy cập của từng Space và từng tài khoản iKame SSO.' },
    ],
    faqs: [
      { q: 'iWiki AI lấy dữ liệu từ đâu để trả lời?', a: 'iWiki AI chỉ truy xuất các tài liệu chính thức trên iWiki thuộc phạm vi quyền đọc của bạn và luôn đính kèm đường dẫn tới bài gốc.' },
      { q: 'Tôi có thể lưu lại tài liệu hay tra cứu không?', a: 'Có, bấm biểu tượng Bookmark trên bất kỳ bài nào để lưu vào mục Đã lưu & Đọc tiếp trên thanh sidebar iWiki.' },
      { q: 'Làm sao để đóng góp một bài viết mới?', a: 'Bấm "Chia sẻ bài viết" ở góc trên phải trang iWiki hoặc vào mục Đóng góp của tôi để soạn và xuất bản.' },
    ],
    guidelineRoute: '/iwiki/space/my-ikame',
    supportTeam: 'BM Platform · AI Knowledge',
    slackChannel: '#support-iwiki',
    slackUrl: 'https://ikame.slack.com/archives/support-iwiki',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=iwiki',
    closingHeadline: 'Tìm đúng tri thức và quy trình chuẩn chỉ trong vài giây với iWiki',
    closingPrimaryLabel: 'Khám phá kho tri thức',
    closingSecondaryLabel: 'Hỏi iWiki AI',
    closingSecondaryRoute: '/iwiki/ai',
  },

  icom: {
    brandId: 'icom',
    appId: 'app-icom',
    name: 'iNews',
    category: 'Truyền thông & Văn hoá',
    eyebrow: 'iNews · My iKame Workspace',
    heroTitle: 'Không bỏ lỡ tin quan trọng, lan toả văn hoá iKame.',
    heroSubtitle:
      'Kênh truyền thông chính thống của COM kết hợp Kudos ghi nhận đồng đội, Hub Sự kiện toàn công ty và cộng đồng Câu lạc bộ sôi nổi.',
    internalRoute: '/icom/feed',
    ssoUrl: 'https://icom.ikame.vn/sso',
    aiPrompt: 'Trên iNews có những tính năng gì cho truyền thông nội bộ và Kudos?',
    heroMetrics: [
      { label: 'Bản tin COM', value: 'Đúng đối tượng' },
      { label: 'Ghi nhận', value: 'Kudos 1 chạm' },
      { label: 'Cộng đồng', value: 'Sự kiện & CLB' },
    ],
    spotlightEyebrow: 'Giải pháp thay thế tin trôi trên Slack & Facebook',
    spotlightTitle: 'Thông báo quan trọng luôn nổi bật & xác nhận đọc rõ ràng',
    spotlightDesc:
      'iNews gom toàn bộ thông báo chính thống từ Ban Điều hành & truyền thông nội bộ về một luồng đọc sạch sẽ không xao nhãng, hỗ trợ ghim tin quan trọng và phân phối đúng theo phòng ban.',
    spotlightBullets: [
      'Tin bắt buộc xác nhận nổi lên đầu bảng tin cho đến khi bạn xác nhận đã đọc',
      'Gửi Kudos ghi nhận đồng đội ngay trên Feed, gắn giá trị cốt lõi iKame',
      'Đăng ký tham gia sự kiện, nhận lịch nhắc tự động và góp ý sau sự kiện trên cùng 1 trang',
    ],
    tabsHeading: 'Gắn kết mọi iKamer trong một không gian sống động',
    tabs: [
      {
        id: 'feed',
        title: 'Bản tin chính thống & Bảng tin cộng đồng',
        desc: 'Tách rõ thông báo chính thức của COM với bài chia sẻ cộng đồng và Kudos để bạn không bao giờ bỏ sót thông tin quan trọng.',
        previewBadge: 'iKame Feed',
        previewHeadline: 'Đúng tin, đúng người, đúng thời điểm',
        previewRows: [
          { label: 'Thông báo Bảo hiểm sức khoẻ 2027', meta: 'COM · Bắt buộc xác nhận', status: 'Ghim đầu trang' },
          { label: 'Kudos cho team Product & Design', meta: 'Ghi nhận đồng đội', status: '24 cảm xúc' },
        ],
      },
      {
        id: 'events',
        title: 'Hub Sự kiện nội bộ & RSVP 1 chạm',
        desc: 'Theo dõi Workshop, Coffee Talk, Year-End Summit — bấm Tham gia để tự động đồng bộ vào Lịch làm việc của bạn.',
        previewBadge: 'Sự kiện iKame',
        previewHeadline: 'Đăng ký nhanh · Tự thêm vào Lịch',
        previewRows: [
          { label: 'iKame Coffee Talk: AI-Native Culture', meta: 'Pantry T4 · 09:30', status: 'Đang diễn ra' },
          { label: 'iKame Year-End Summit 2026', meta: 'Toàn công ty', status: 'Đã đăng ký' },
        ],
      },
      {
        id: 'clubs',
        title: 'Câu lạc bộ & Đời sống iKamers',
        desc: 'Gia nhập iKame Runners, AI & Vibe Coding Guild, Cầu lông, Boardgame, Toastmasters hoặc đề xuất mở CLB mới.',
        previewBadge: '5+ CLB hoạt động',
        previewHeadline: 'Kết nối đam mê ngoài giờ làm',
        previewRows: [
          { label: 'iKame Runners Club', meta: '06:30 Thứ 7 · Hồ Tây', status: '64 thành viên' },
          { label: 'AI & Vibe Coding Guild', meta: '12:15 Thứ 4 · Tầng 4', status: '58 thành viên' },
        ],
      },
    ],
    productivityHeading: 'Văn hoá ghi nhận & kết nối thực chất',
    productivityCards: [
      { title: 'Không còn trôi thông báo quan trọng', desc: 'COM theo dõi tỷ lệ tiếp cận theo thời gian thực và gửi nhắc tự động chỉ cho người chưa đọc.' },
      { title: 'Kudos gắn liền với Hồ sơ 360°', desc: 'Mọi lời ghi nhận đồng đội đều lưu lại để làm nguồn năng lượng tích cực cho cả team.' },
      { title: 'Kiểm duyệt tự động thân thiện', desc: 'Đăng bài tức thì không cần chờ duyệt thủ công, kèm bộ lọc ngôn từ tiếng Việt thông minh.' },
    ],
    faqs: [
      { q: 'Tin bắt buộc xác nhận khác gì tin thường?', a: 'Tin bắt buộc từ COM sẽ được ghim ưu tiên trên Home & Feed kèm nút "Tôi đã đọc & nắm rõ" để đảm bảo 100% iKamer nhận đủ thông tin.' },
      { q: 'Tôi có thể đề xuất mở Câu lạc bộ mới trên iNews không?', a: 'Có! Vào mục Câu lạc bộ trong iNews và bấm "Đề xuất mở CLB" để gửi ý tưởng ngay tới COM.' },
      { q: 'Đăng ký sự kiện trên iNews có tự vào Lịch không?', a: 'Có, các sự kiện bạn xác nhận tham gia sẽ hiển thị đồng bộ trên trang Lịch làm việc của My iKame.' },
    ],
    guidelineRoute: '/iwiki/space/my-ikame',
    supportTeam: 'COM · Truyền thông nội bộ',
    slackChannel: '#support-icom',
    slackUrl: 'https://ikame.slack.com/archives/support-icom',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=icom',
    closingHeadline: 'Đón tin chính thống và lan toả văn hoá đội ngũ cùng iNews',
    closingPrimaryLabel: 'Mở Bảng tin iNews',
    closingSecondaryLabel: 'Xem Sự kiện & CLB',
    closingSecondaryRoute: '/icom/events',
  },

  itplatform: {
    brandId: 'itplatform',
    appId: 'app-itplatform',
    name: 'ITPlatform',
    category: 'Vận hành & Hỗ trợ IT',
    eyebrow: 'ITPlatform · My iKame Workspace',
    heroTitle: 'Mọi yêu cầu IT & thiết bị trên một cổng duy nhất.',
    heroSubtitle:
      'Thay thế hoàn toàn Form Asana rời rạc — gửi yêu cầu cấp máy, tài khoản, hỗ trợ kỹ thuật và theo dõi tiến độ xử lý minh bạch đạt 5/5 hài lòng.',
    internalRoute: '/my-requests',
    ssoUrl: 'https://it.ikame.vn/sso',
    aiPrompt: 'Cách gửi yêu cầu hỗ trợ thiết bị hoặc tài khoản trên ITPlatform?',
    heroMetrics: [
      { label: 'Độ hài lòng', value: '5 / 5 ★' },
      { label: 'Phạm vi', value: 'iKamer · Team · Cty con' },
      { label: 'Liên thông', value: 'IT · Kế toán · TA' },
    ],
    spotlightEyebrow: 'Chuẩn hoá vận hành IT toàn công ty',
    spotlightTitle: 'Không còn phải đoán xem ticket của mình đang nằm ở khâu nào',
    spotlightDesc:
      'Mỗi yêu cầu trên ITPlatform đều có mã theo dõi, người phụ trách rõ ràng và tự động liên thông giữa IT, Kế toán (tài sản) và TA (onboarding nhân sự mới).',
    spotlightBullets: [
      'Phục vụ đồng thời nhu cầu cá nhân iKamer, cấp Team và các Công ty thành viên',
      'Tự động cấp bộ thiết bị & tài khoản chuẩn ngay khi TA chốt nhân sự mới gia nhập',
      'Gửi yêu cầu nhanh trực tiếp qua Trợ lý AI My iKame hoặc cổng Đề xuất của tôi',
    ],
    tabsHeading: 'Xử lý trơn tru mọi nhu cầu công nghệ',
    tabs: [
      {
        id: 'tickets',
        title: 'Tiếp nhận & theo dõi ticket tập trung',
        desc: 'Tạo yêu cầu sửa máy, nâng cấp RAM, cấp phần mềm bản quyền hay mở quyền hệ thống chỉ trong 30 giây.',
        previewBadge: 'IT Ticket Portal',
        previewHeadline: 'Minh bạch SLA từng bước xử lý',
        previewRows: [
          { label: 'Cấp tài khoản Figma & GitHub', meta: 'IT Support', status: 'Hoàn thành · 15p' },
          { label: 'Mượn màn hình 4K Studio', meta: 'Quản lý tài sản', status: 'Đang bàn giao' },
        ],
      },
      {
        id: 'onboarding-it',
        title: 'Phối hợp liền mạch cùng TA & Accounting',
        desc: 'Tự động chuẩn bị laptop, email, Slack, SSO cho New iKamer sẵn sàng từ sáng Ngày 1 đi làm.',
        previewBadge: 'Auto Onboarding',
        previewHeadline: 'Sẵn sàng thiết bị trước Ngày 1',
        previewRows: [
          { label: 'MacBook Pro + Email SSO', meta: 'Phạm Gia Huy · Ngày 1', status: 'Đã bàn giao' },
          { label: 'Ghi nhận tài sản HRIS', meta: 'Đồng bộ Kế toán', status: 'Tự động' },
        ],
      },
      {
        id: 'assets',
        title: 'Quản lý tài sản & thiết bị cá nhân rõ ràng',
        desc: 'Toàn bộ thiết bị đang được bàn giao hiển thị đồng bộ trên Hồ sơ cá nhân của bạn trên My iKame.',
        previewBadge: 'Tài sản cá nhân',
        previewHeadline: 'Đối chiếu serial & bảo hành dễ dàng',
        previewRows: [
          { label: 'MacBook Pro 14" M3 Pro', meta: 'IKM-MBP-0891', status: 'Đang sử dụng' },
          { label: 'Dell UltraSharp 27" 4K', meta: 'IKM-MON-0412', status: 'Đang sử dụng' },
        ],
      },
    ],
    productivityHeading: 'Hỗ trợ nhanh gọn để bạn tập trung vào công việc chính',
    productivityCards: [
      { title: 'Thay thế hoàn toàn Form Asana cũ', desc: 'Một giao diện thống nhất, không còn lạc link biểu mẫu hay phải nhắn tin giục tiến độ.' },
      { title: 'Tích hợp Trợ lý AI My iKame', desc: 'Chỉ cần mô tả sự cố kỹ thuật — AI tự phân loại và đề xuất tạo ticket đúng nhóm phụ trách.' },
      { title: 'Chuẩn dịch vụ 5/5 sao', desc: 'Đánh giá chất lượng hỗ trợ ngay sau khi đóng ticket giúp đội ngũ IT liên tục nâng chuẩn SLA.' },
    ],
    faqs: [
      { q: 'Khi laptop gặp sự cố đột xuất tôi gửi yêu cầu ở đâu?', a: 'Vào Đề xuất của tôi → Thiết bị / IT hoặc nhắn trực tiếp Trợ lý AI để mở ticket ưu tiên trên ITPlatform.' },
      { q: 'Làm sao xem danh sách thiết bị tôi đang được cấp?', a: 'Mở Hồ sơ cá nhân trên My iKame để xem đầy đủ mã serial và ngày bàn giao đồng bộ từ ITPlatform.' },
      { q: 'Team muốn mua phần mềm bản quyền mới có tạo trên ITPlatform được không?', a: 'Có, chọn loại yêu cầu Cấp bản quyền phần mềm để ITPlatform phối hợp duyệt tự động cùng Kế toán.' },
    ],
    guidelineRoute: '/iwiki/space/technology',
    supportTeam: 'IT Operations · Helpdesk',
    slackChannel: '#it-helpdesk',
    slackUrl: 'https://ikame.slack.com/archives/it-helpdesk',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=itplatform',
    closingHeadline: 'Xử lý gọn mọi yêu cầu thiết bị và hạ tầng trên ITPlatform',
    closingPrimaryLabel: 'Tạo yêu cầu IT ngay',
    closingSecondaryLabel: 'Xem thiết bị đang dùng',
    closingSecondaryRoute: '/profile',
  },

  irefer: {
    brandId: 'irefer',
    appId: 'app-irefer',
    name: 'iRefer',
    category: 'Nhân sự & Tuyển dụng',
    eyebrow: 'iRefer · Đại sứ góp lửa',
    heroTitle: 'Đại sứ góp lửa — kết nối nhân tài cùng iKame.',
    heroSubtitle:
      'Chương trình Đại sứ góp lửa của iKame: giới thiệu nhân tài, chia sẻ link JD affiliate, tích lửa thăng 6 hạng từ Tân Binh đến Huyền Thoại với mức thưởng tới 10.000.000đ.',
    ssoUrl: 'https://irefer.ikame.vn/sso',
    aiPrompt: 'Cơ chế tích lửa 6 hạng và cách giới thiệu ứng viên trên iRefer như thế nào?',
    heroMetrics: [
      { label: 'Lộ trình thăng hạng', value: '6 hạng Lửa' },
      { label: 'Mốc thưởng tối đa', value: '10.000.000đ' },
      { label: 'Thưởng Hot Job', value: '+5 🔥 Onboard' },
    ],
    spotlightEyebrow: 'Chương trình Đại sứ góp lửa',
    spotlightTitle: 'Những đồng đội tuyệt vời nhất thường đến từ chính lời giới thiệu của bạn',
    spotlightDesc:
      'iRefer hiển thị đầy đủ các vị trí đang tuyển gấp, mức thưởng giới thiệu rõ ràng và cập nhật từng chặng phỏng vấn của ứng viên bạn giới thiệu theo thời gian thực.',
    spotlightBullets: [
      'Gửi CV hoặc chia sẻ link giới thiệu cá nhân hoá có gắn mã theo dõi riêng',
      'Theo dõi trực tiếp trạng thái: Đã nhận CV → Phỏng vấn → Offer → Onboard',
      'Tích điểm Đại sứ góp lửa, đổi thưởng hấp dẫn và lên Bảng vinh danh công ty',
    ],
    tabsHeading: 'Giới thiệu nhân tài dễ dàng & đầy hứng khởi',
    tabs: [
      {
        id: 'jobs',
        title: 'Danh sách vị trí đang tuyển & thưởng minh bạch',
        desc: 'Lọc nhanh vị trí hot theo khối Product, Engineering, Art, Growth kèm mức thưởng đại sứ ngay trên thẻ job.',
        previewBadge: 'Vị trí ưu tiên',
        previewHeadline: 'Tuyển dụng đồng đội chất lượng cao',
        previewRows: [
          { label: 'Senior AI / Backend Engineer', meta: 'Technology · Gấp', status: 'Thưởng hot' },
          { label: 'Product Designer (M3/Mobile)', meta: 'iKame Apps', status: 'Đang mở' },
        ],
      },
      {
        id: 'track',
        title: 'Theo dõi tiến trình CV theo thời gian thực',
        desc: 'Không cần nhắn tin hỏi TA từng vòng — hệ thống tự đồng bộ trạng thái ứng viên trực tiếp từ iHiring.',
        previewBadge: 'Đồng bộ iHiring',
        previewHeadline: 'Cập nhật minh bạch từng vòng phỏng vấn',
        previewRows: [
          { label: 'Nguyễn Minh Quân · Senior FE', meta: 'Vòng phỏng vấn kỹ thuật', status: 'Đang đánh giá' },
          { label: 'Lê Thảo Vy · Game Artist', meta: 'Chốt Offer thành công', status: 'Đã nhận thưởng' },
        ],
      },
      {
        id: 'board',
        title: 'Tích điểm & Leaderboard Đại sứ góp lửa',
        desc: 'Vinh danh những iKamer tích cực lan toả văn hoá và mang về những mảnh ghép xuất sắc cho công ty.',
        previewBadge: 'Bảng vinh danh Q4',
        previewHeadline: 'Top Đại sứ góp lửa iKame',
        previewRows: [
          { label: 'Hạng #1 · Nguyễn Đức Long', meta: '3 ứng viên onboard', status: '450 điểm' },
          { label: 'Hạng #2 · Phạm Gia Huy', meta: '2 ứng viên onboard', status: '310 điểm' },
        ],
      },
    ],
    productivityHeading: 'Càng nhiều đồng đội giỏi, hành trình càng bứt phá',
    productivityCards: [
      { title: 'Gửi CV cực gọn 1 chạm', desc: 'Tải CV hoặc dán link LinkedIn — hệ thống tự trích xuất thông tin ứng viên nhanh chóng.' },
      { title: 'Đồng bộ trực tiếp với iHiring', desc: 'Mọi cập nhật của TA trên iHiring phản hồi ngay về bảng theo dõi của người giới thiệu.' },
      { title: 'Thông báo tự động qua My iKame', desc: 'Nhận thông báo tức thì khi ứng viên bạn giới thiệu vượt qua từng vòng phỏng vấn.' },
    ],
    faqs: [
      { q: 'Khi nào tôi được nhận thưởng giới thiệu trên iRefer?', a: 'Thưởng giới thiệu được chi trả minh bạch theo chính sách P&OD sau khi ứng viên nhận việc và hoàn tất mốc thử việc quy định.' },
      { q: 'Tôi có thể giới thiệu bạn bè cho vị trí ở phòng ban khác không?', a: 'Hoàn toàn được! Mọi iKamer đều có thể giới thiệu cho bất kỳ vị trí nào đang mở trên toàn iKame.' },
      { q: 'Cách theo dõi CV tôi đã gửi?', a: 'Mở iRefer qua SSO từ My iKame để xem trạng thái thời gian thực của tất cả ứng viên bạn đã giới thiệu.' },
    ],
    guidelineRoute: '/support/policies',
    supportTeam: 'Talent Acquisition (TA)',
    slackChannel: '#ta-irefer-support',
    slackUrl: 'https://ikame.slack.com/archives/ta-irefer-support',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=irefer',
    closingHeadline: 'Kết nối nhân tài phù hợp về chung đội ngũ cùng iRefer',
    closingPrimaryLabel: 'Giới thiệu ứng viên ngay',
    closingSecondaryLabel: 'Hỏi chính sách thưởng đại sứ',
  },

  ifinance: {
    brandId: 'ifinance',
    appId: 'app-ifinance',
    name: 'iFinance',
    category: 'Vận hành & Tài chính',
    eyebrow: 'iFinance v1.3 · My iKame Workspace',
    heroTitle: 'Dự toán rõ ràng, phê duyệt chi gọn nhẹ.',
    heroSubtitle:
      'Vận hành trọn luồng Dự toán sự kiện → Yêu cầu chi → Kiểm tra hạn mức & phê duyệt linh hoạt → Thanh toán, đính kèm chứng từ và Dashboard thực chi.',
    ssoUrl: 'https://ifinance.ikame.vn/sso',
    aiPrompt: 'Quy trình lập dự toán sự kiện và yêu cầu thanh toán trên iFinance?',
    heroMetrics: [
      { label: 'Phiên bản', value: 'v1.3' },
      { label: 'Kiểm soát', value: 'Hạn mức tự động' },
      { label: 'Thanh toán', value: 'Theo dõi 48h' },
    ],
    spotlightEyebrow: 'Số hoá trọn vòng đời chi phí',
    spotlightTitle: 'Tạm biệt bảng tính rời rạc và giấy tờ trình ký thủ công',
    spotlightDesc:
      'iFinance kết nối tự động giữa Dự toán ngân sách của team, luồng duyệt theo hạn mức và giải ngân của phòng Tài chính — Kế toán, giúp mọi khoản chi minh bạch từ lúc đề xuất đến khi hoàn chứng từ.',
    spotlightBullets: [
      'Tạo Dự toán sự kiện / chiến dịch và tự động trừ dần hạn mức khi phát sinh yêu cầu chi',
      'Cấu hình luồng duyệt linh hoạt theo cấp quản lý và ngưỡng ngân sách',
      'Dashboard so sánh Ngân sách kế hoạch vs Thực chi theo thời gian thực cho Trưởng bộ phận',
    ],
    tabsHeading: 'Quản trị tài chính tinh gọn cho mọi phòng ban',
    tabs: [
      {
        id: 'budget',
        title: 'Lập dự toán & kiểm tra hạn mức tự động',
        desc: 'Hệ thống tự đối chiếu ngân sách quý còn lại của phòng ban ngay khi bạn lập đề xuất dự toán.',
        previewBadge: 'Dự toán Q4/2026',
        previewHeadline: 'Kiểm soát hạn mức ngay từ đầu vào',
        previewRows: [
          { label: 'Dự toán Year-End Summit 2026', meta: 'COM · Trong hạn mức', status: 'Đã duyệt' },
          { label: 'Ngân sách Workshop AI Team BM', meta: 'BM Platform', status: 'Còn 38% quỹ' },
        ],
      },
      {
        id: 'payment',
        title: 'Yêu cầu chi, tạm ứng & gắn chứng từ số',
        desc: 'Tải lên hoá đơn VAT điện tử, phiếu thu và theo dõi trạng thái duyệt theo từng cấp minh bạch.',
        previewBadge: 'Luồng thanh toán',
        previewHeadline: 'Duyệt đa cấp · Giải ngân rõ lịch',
        previewRows: [
          { label: 'Thanh toán thuê hội trường', meta: 'Đã đủ hoá đơn VAT', status: 'Đã giải ngân' },
          { label: 'Tạm ứng quà New iKamer', meta: 'Chờ Kế toán trưởng', status: 'Bước 2/3' },
        ],
      },
      {
        id: 'dashboard',
        title: 'Dashboard thực chi cho Quản lý & Kế toán',
        desc: 'Nhìn nhanh tỷ lệ sử dụng ngân sách theo hạng mục, dự án và phòng ban mà không cần tổng hợp tay.',
        previewBadge: 'Finance Insights',
        previewHeadline: 'Thực chi vs Kế hoạch thời gian thực',
        previewRows: [
          { label: 'Tỷ lệ giải ngân Q4', meta: 'Toàn khối vận hành', status: '74% kế hoạch' },
          { label: 'Chứng từ đúng hạn', meta: 'Chuẩn kiểm toán', status: '98%' },
        ],
      },
    ],
    productivityHeading: 'Nhanh cho người đề xuất, chặt cho kiểm soát tài chính',
    productivityCards: [
      { title: 'Không sợ sai mẫu biểu', desc: 'Các trường thông tin bắt buộc và quy tắc chứng từ được kiểm tra tự động trước khi gửi duyệt.' },
      { title: 'Duyệt mọi lúc qua SSO', desc: 'Quản lý nắm rõ ngữ cảnh dự toán và hạn mức còn lại ngay trên cùng một màn hình phê duyệt.' },
      { title: 'Lưu trữ chứng từ tập trung', desc: 'Dễ dàng tra cứu lại lịch sử thanh toán của các sự kiện cũ làm tham chiếu cho năm sau.' },
    ],
    faqs: [
      { q: 'Cần tạo dự toán trước khi chi sự kiện bao lâu?', a: 'Nên khởi tạo dự toán trên iFinance trước tối thiểu 5 ngày làm việc để kịp hoàn tất phê duyệt và tạm ứng.' },
      { q: 'Hoá đơn điện tử nộp ở đâu?', a: 'Đính kèm trực tiếp file PDF/XML hoá đơn VAT ngay trong phiếu Yêu cầu chi hoặc Quyết toán trên iFinance.' },
      { q: 'Tôi có thể ghim iFinance lên thanh Topbar không?', a: 'Có! Bấm nút Ghim ngay trên trang này hoặc từ thanh Topbar để mở nhanh iFinance 1 chạm.' },
    ],
    guidelineRoute: '/iwiki/space/finance',
    supportTeam: 'Tài chính — Kế toán',
    slackChannel: '#finance-support',
    slackUrl: 'https://ikame.slack.com/archives/finance-support',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=ifinance',
    closingHeadline: 'Lập dự toán, kiểm soát hạn mức và thanh toán rõ ràng trên iFinance',
    closingPrimaryLabel: 'Mở cổng iFinance',
    closingSecondaryLabel: 'Xem quy trình dự toán',
    closingSecondaryRoute: '/iwiki/space/finance',
  },

  ihiring: {
    brandId: 'ihiring',
    appId: 'app-ihiring',
    name: 'iHiring',
    category: 'Nhân sự & Tuyển dụng',
    eyebrow: 'iHiring · My iKame Workspace',
    heroTitle: 'Tuyển đúng nhân tài, đồng nhịp cùng đội ngũ TA.',
    heroSubtitle:
      'Số hoá toàn bộ quy trình tuyển dụng từ yêu cầu mở vị trí, sàng lọc phễu ứng viên, đặt lịch phỏng vấn đến đánh giá tập trung giữa TA và Hiring Manager.',
    ssoUrl: 'https://ihiring.ikame.vn/sso',
    aiPrompt: 'Hiring Manager phối hợp phỏng vấn và đánh giá ứng viên trên iHiring như thế nào?',
    heroMetrics: [
      { label: 'Phễu ứng viên', value: 'Tập trung' },
      { label: 'Phối hợp', value: 'TA × Manager' },
      { label: 'Liên thông', value: 'iRefer & HRIS' },
    ],
    spotlightEyebrow: 'Trải nghiệm mượt cho Hiring Manager & TA',
    spotlightTitle: 'Xem CV, chấm điểm phỏng vấn và chốt Offer trên một màn hình duy nhất',
    spotlightDesc:
      'Hiring Manager không còn phải lội email tìm CV hay nhắn tin chốt lịch thủ công — iHiring đồng bộ lịch Google Calendar, phiếu đánh giá chuẩn hoá và tự đẩy hồ sơ trúng tuyển sang HRIS.',
    spotlightBullets: [
      'Quản lý phễu ứng viên trực quan theo từng vị trí và từng vòng phỏng vấn',
      'Phiếu chấm điểm phỏng vấn chuẩn hoá giúp so sánh ứng viên khách quan',
      'Liên thông hai chiều với iRefer (nguồn giới thiệu) và HRIS (chuyển sang Onboarding)',
    ],
    tabsHeading: 'Kết nối chặt chẽ toàn bộ hành trình tuyển dụng',
    tabs: [
      {
        id: 'pipeline',
        title: 'Phễu ứng viên trực quan theo từng vòng',
        desc: 'Nắm tức thì số lượng CV mới, số ứng viên đang chờ phỏng vấn chuyên môn và tiến độ chốt Offer.',
        previewBadge: 'Hiring Pipeline',
        previewHeadline: 'Quản trị phễu minh bạch cùng TA',
        previewRows: [
          { label: 'Senior Frontend Engineer', meta: '4 ứng viên vòng cuối', status: 'Đúng tiến độ' },
          { label: 'AI Platform Engineer', meta: '12 CV đang sàng lọc', status: 'Ưu tiên cao' },
        ],
      },
      {
        id: 'interview',
        title: 'Lịch phỏng vấn & phiếu đánh giá tức thì',
        desc: 'Lịch phỏng vấn tự đồng bộ vào Lịch làm việc của bạn kèm sẵn CV ứng viên và khung câu hỏi đánh giá.',
        previewBadge: 'Đồng bộ Calendar',
        previewHeadline: 'Chuẩn bị phỏng vấn chỉ trong 2 phút',
        previewRows: [
          { label: 'Phỏng vấn chuyên môn · 14:00', meta: 'Passion (10th) · Kèm CV', status: 'Sắp diễn ra' },
          { label: 'Gửi scorecard sau phỏng vấn', meta: '8 tiêu chí chuẩn', status: 'Hoàn tất 1 chạm' },
        ],
      },
      {
        id: 'handoff',
        title: 'Chuyển mượt sang Onboarding 60 ngày',
        desc: 'Khi ứng viên nhận Offer, hồ sơ tự động bàn giao sang HRIS & ITPlatform để chuẩn bị chào đón Ngày 1.',
        previewBadge: 'Hiring → Onboarding',
        previewHeadline: 'Không đứt gãy trải nghiệm ứng viên',
        previewRows: [
          { label: 'Khởi tạo hồ sơ HRIS', meta: 'Tự động đồng bộ', status: 'Sẵn sàng' },
          { label: 'Mở ticket thiết bị ITPlatform', meta: 'Trước 5 ngày nhận việc', status: 'Tự động' },
        ],
      },
    ],
    productivityHeading: 'Rút ngắn thời gian tuyển dụng, nâng cao chất lượng đội ngũ',
    productivityCards: [
      { title: 'Không thất lạc CV hay nhận xét', desc: 'Toàn bộ lịch sử phỏng vấn và góp ý của hội đồng được lưu tập trung theo từng hồ sơ.' },
      { title: 'Gắn kết nguồn Đại sứ iRefer', desc: 'Tự động gắn nhãn ứng viên do iKamer giới thiệu để cập nhật tiến độ minh bạch.' },
      { title: 'Dữ liệu phễu cho Trưởng bộ phận', desc: 'Nhìn rõ tỷ lệ chuyển đổi qua từng vòng để tối ưu JD và tốc độ phản hồi ứng viên.' },
    ],
    faqs: [
      { q: 'Ai được cấp quyền truy cập iHiring?', a: 'Đội ngũ TA, P&OD và các Hiring Manager / Interviewer tham gia hội đồng phỏng vấn theo phân quyền phòng ban.' },
      { q: 'Lịch phỏng vấn có tự hiển thị trên My iKame không?', a: 'Có, lịch phỏng vấn đồng bộ qua Google Calendar sẽ xuất hiện ngay tại mục Lịch hôm nay trên My iKame.' },
      { q: 'Ứng viên từ iRefer có đổ về iHiring không?', a: 'Có, mọi CV giới thiệu trên iRefer tự động vào đúng vị trí trên iHiring kèm thông tin người giới thiệu.' },
    ],
    guidelineRoute: '/support/policies',
    supportTeam: 'Talent Acquisition (TA)',
    slackChannel: '#ta-hiring-ops',
    slackUrl: 'https://ikame.slack.com/archives/ta-hiring-ops',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=ihiring',
    closingHeadline: 'Sàng lọc ứng viên và điều phối phỏng vấn nhịp nhàng với iHiring',
    closingPrimaryLabel: 'Mở phễu tuyển dụng iHiring',
    closingSecondaryLabel: 'Xem lịch phỏng vấn của bạn',
    closingSecondaryRoute: '/calendar',
  },

  hris: {
    brandId: 'hris',
    appId: 'app-ihrm',
    name: 'Hồ sơ HRIS',
    category: 'Nhân sự & Dữ liệu gốc',
    eyebrow: 'HRIS · Single Source of Truth',
    heroTitle: 'Hồ sơ cá nhân, hợp đồng & tài sản — chuẩn xác và bảo mật.',
    heroSubtitle:
      'Nguồn dữ liệu nhân sự gốc của toàn hệ sinh thái My iKame: xem thông tin cá nhân, cơ cấu tổ chức, hợp đồng, tài sản bàn giao và bảo vệ dữ liệu nhạy cảm 2 lớp.',
    internalRoute: '/profile',
    ssoUrl: 'https://ihrm.ikame.vn/sso',
    aiPrompt: 'Cách cập nhật thông tin cá nhân hoặc xem hợp đồng trên Hồ sơ HRIS?',
    heroMetrics: [
      { label: 'Nguồn gốc', value: 'Single Source' },
      { label: 'Bảo mật', value: 'Khoá 2 lớp 5p' },
      { label: 'Đồng bộ', value: 'Toàn hệ sinh thái' },
    ],
    spotlightEyebrow: 'Bảo mật tuyệt đối dữ liệu nhạy cảm',
    spotlightTitle: 'Xác thực 2 lớp tự động khoá sau 5 phút cho CCCD, BHXH & Thu nhập',
    spotlightDesc:
      'Mọi thông tin nhạy cảm (CCCD, tài khoản ngân hàng, phiếu lương) mặc định được che mờ an toàn, chỉ mở sau bước xác thực chủ sở hữu và tự động khoá lại sau 5 phút.',
    spotlightBullets: [
      'Một nguồn dữ liệu gốc duy nhất cấp quyền chính xác cho iCheck, iGoal, iWiki, iNews',
      'Chủ động cập nhật các trường thông tin được P&OD cho phép hoặc báo sai sót trong 1 chạm',
      'Theo dõi tình trạng giấy tờ hồ sơ (Hợp đồng, NDA, Khám sức khoẻ định kỳ) đầy đủ',
    ],
    tabsHeading: 'Mọi thông tin nhân sự cá nhân trong tầm tay',
    tabs: [
      {
        id: 'profile',
        title: 'Hồ sơ, vai trò & cơ cấu tổ chức minh bạch',
        desc: 'Xem rõ mã nhân viên, vị trí, cấp bậc, quản lý trực tiếp, cột mốc thâm niên và huy hiệu đạt được.',
        previewBadge: 'Hồ sơ chuẩn HRIS',
        previewHeadline: 'Định danh thống nhất toàn công ty',
        previewRows: [
          { label: 'Cột mốc thâm niên & Huy hiệu', meta: 'Tốt nghiệp 60 ngày · 2 năm', status: 'Đã ghi nhận' },
          { label: 'Chế độ làm việc', meta: 'Hybrid · 3 ngày văn phòng', status: 'Đồng bộ iCheck' },
        ],
      },
      {
        id: 'docs',
        title: 'Quản lý hợp đồng, NDA & giấy tờ định kỳ',
        desc: 'Nhắc sớm khi giấy khám sức khoẻ hay hồ sơ đầu vào sắp đến hạn bổ sung — nộp bản scan trực tuyến gọn nhẹ.',
        previewBadge: 'Hồ sơ điện tử',
        previewHeadline: 'Nhắc hạn tự động, không sợ thiếu giấy tờ',
        previewRows: [
          { label: 'Hợp đồng lao động & NDA v2.1', meta: 'Lưu trữ bảo mật', status: 'Hoàn tất' },
          { label: 'Khám sức khoẻ định kỳ 2026', meta: 'Hạn 05/12/2026', status: 'Cần bổ sung' },
        ],
      },
      {
        id: 'security',
        title: 'Bảo vệ dữ liệu nhạy cảm 2 lớp (Step-up Auth)',
        desc: 'Quản lý cấp trên không bao giờ thấy lương hay dữ liệu nhạy cảm của nhân viên — chuẩn bảo mật P&OD.',
        previewBadge: 'Step-up Security',
        previewHeadline: 'Quyền riêng tư đặt lên hàng đầu',
        previewRows: [
          { label: 'CCCD · BHXH · Tài khoản ngân hàng', meta: 'Mặc định che mờ', status: 'Chỉ mình bạn' },
          { label: 'Tự động khoá lại', meta: 'Sau 5 phút hoặc đổi phiên', status: 'Đang bật' },
        ],
      },
    ],
    productivityHeading: 'Nền tảng tin cậy cho toàn bộ hệ sinh thái',
    productivityCards: [
      { title: 'Không phải khai báo lại nhiều nơi', desc: 'Cập nhật một lần trên HRIS, toàn bộ các ứng dụng My iKame tự động đồng bộ chính xác.' },
      { title: 'Minh bạch thiết bị đang sử dụng', desc: 'Xem đầy đủ danh sách laptop, màn hình, mã tài sản đã bàn giao từ ITPlatform.' },
      { title: 'Báo sai sót dữ liệu trong 10 giây', desc: 'Phát hiện thông tin chưa khớp? Bấm báo sai sót để P&OD đối chiếu và cập nhật ngay.' },
    ],
    faqs: [
      { q: 'Quản lý của tôi có xem được thông tin lương trên Hồ sơ HRIS không?', a: 'Tuyệt đối không. Phạm vi Quản lý chỉ hiển thị thông tin công việc và đồng hành phát triển, hoàn toàn tách biệt dữ liệu nhạy cảm.' },
      { q: 'Tôi muốn đổi số tài khoản nhận lương hoặc địa chỉ thì làm thế nào?', a: 'Mở Hồ sơ cá nhân trên My iKame để chỉnh sửa các trường trong danh mục cho phép hoặc gửi yêu cầu cập nhật tới P&OD.' },
      { q: 'Tại sao mục thông tin nhạy cảm bị khoá lại sau một lúc?', a: 'Đó là cơ chế bảo vệ tự động sau 5 phút giúp giữ an toàn thông tin cá nhân ngay cả khi bạn rời khỏi bàn làm việc.' },
    ],
    guidelineRoute: '/support/policies',
    supportTeam: 'P&OD · Quản trị nhân sự',
    slackChannel: '#pod-hris-support',
    slackUrl: 'https://ikame.slack.com/archives/pod-hris-support',
    ticketUrl: 'https://it.ikame.vn/tickets/new?product=hris',
    closingHeadline: 'Tra cứu hồ sơ, hợp đồng và dữ liệu cá nhân an toàn trên HRIS',
    closingPrimaryLabel: 'Mở Hồ sơ cá nhân',
    closingSecondaryLabel: 'Xem chính sách P&OD',
    closingSecondaryRoute: '/support/policies',
  },
};

export const CORE_PRODUCT_ORDER: ProductBrandId[] = [
  'icheck',
  'igoal',
  'iwiki',
  'icom',
  'itplatform',
  'irefer',
  'ifinance',
  'ihiring',
  'hris',
];

export type ProductLayoutArchetype = 'chrome' | 'docs' | 'gmail';
export type ProductSurfaceTint = 'neutral' | 'blue' | 'warm' | 'green';

export interface ProductAnchorItem {
  id: string;
  label: string;
}

export interface ProductExperienceProfile {
  archetype: ProductLayoutArchetype;
  tint: ProductSurfaceTint;
  stageHeading: string;
  stageSub: string;
  anchors: ProductAnchorItem[];
  workflowHeading?: string;
  workflowSteps: { num: string; title: string; desc: string }[];
  bentoCards: [
    { label: string; title: string; desc: string; highlight: string },
    { label: string; title: string; desc: string; highlight: string }
  ];
}

export const PRODUCT_EXPERIENCE_PROFILES: Record<ProductBrandId, ProductExperienceProfile> = {
  icheck: {
    archetype: 'chrome',
    tint: 'green',
    stageHeading: 'Chấm công tức thì & nắm nhịp đội ngũ trong một cái nhìn',
    stageSub: 'Thử chuyển bộ lọc Văn phòng / WFH ngay bên dưới để xem cách iCheck hiển thị lịch công và hiện diện đội ngũ.',
    anchors: [
      { id: 'sec-stage', label: 'Chấm công & Team' },
      { id: 'sec-bento', label: 'AI & Quỹ phép' },
      { id: 'sec-flow', label: 'Quy trình 3 bước' },
      { id: 'sec-pillars', label: 'Lợi ích' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowHeading: 'Gọn nhẹ từ lúc mở máy đến cuối tháng chốt công',
    workflowSteps: [
      { num: '01', title: 'Chấm công 1 chạm tại Home', desc: 'Ghi nhận giờ vào ngay trên màn hình bắt đầu ngày mới cùng chuỗi ngày đúng giờ.' },
      { num: '02', title: 'Gửi đề xuất bằng ngôn ngữ tự nhiên', desc: 'Nhắn Trợ lý AI tạo đơn phép/WFH — hệ thống tự đối chiếu số dư phép và đẩy sang Slack.' },
      { num: '03', title: 'Duyệt nhanh & chốt công minh bạch', desc: 'Quản lý duyệt 1 chạm trên Slack, bảng công tháng tự động cập nhật thời gian thực.' },
    ],
    bentoCards: [
      {
        label: 'Trợ lý AI × Slack',
        title: 'Tạo đơn nghỉ phép & WFH trong 10 giây',
        desc: 'Không cần điền form dài — hệ thống tự điền ngày, kiểm tra xung đột lịch họp và gửi Quản lý duyệt ngay trên Slack.',
        highlight: 'Thời gian duyệt trung bình < 2 giờ',
      },
      {
        label: 'Quỹ phép đồng bộ HRIS',
        title: 'Minh bạch phép năm, phép bảo lưu & Hybrid',
        desc: 'Tách rõ từng loại quỹ phép, nhắc sớm trước khi hết hạn bảo lưu Q1 và nhắc nhẹ nếu bạn quên chấm công.',
        highlight: 'Đồng bộ 100% thời gian thực từ HRIS',
      },
    ],
  },
  igoal: {
    archetype: 'docs',
    tint: 'warm',
    stageHeading: 'Khép kín quy trình Checkpoint 5 bước rõ căn cứ',
    stageSub: 'Bấm vào từng bước bên dưới để xem cách iGoal nối liền Cập nhật EKS, Tự đánh giá, Họp 1-1 và Xác nhận kết quả.',
    anchors: [
      { id: 'sec-stage', label: 'Checkpoint 5 bước' },
      { id: 'sec-tabs', label: 'My EKS & Báo cáo' },
      { id: 'sec-bento', label: 'Feedback 360' },
      { id: 'sec-pillars', label: 'Giá trị' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowSteps: [
      { num: '01', title: 'Thiết lập EKS & Trọng số 100/100', desc: 'Rõ kỳ vọng Bản thân · Team · Công ty cùng thanh tỷ trọng KS trực quan.' },
      { num: '02', title: 'Báo cáo tuần đối chiếu Báo cáo cũ', desc: 'Viết 4 loại báo cáo gọn gàng và tự động gom tiến độ vào check-in.' },
      { num: '03', title: 'Checkpoint 5 bước & Feedback 360', desc: 'Minh bạch từ Tự đánh giá, Họp 1-1 đến Xác nhận kết quả cuối kỳ.' },
    ],
    bentoCards: [
      {
        label: 'Feedback 360 ẩn danh',
        title: 'Góp ý thẳng thắn, bảo mật tuyệt đối danh tính',
        desc: 'Khung Keep doing / Even better if giúp đồng đội chia sẻ góc nhìn xây dựng mà không ngại va chạm.',
        highlight: 'Ẩn danh 100% với người nhận',
      },
      {
        label: 'EKS Onboarding',
        title: 'Kỳ mục tiêu riêng cho 60 ngày thử việc',
        desc: 'Gắn liền với Hành trình hội nhập trên My iKame để New iKamer rõ kỳ vọng đầu ra từ tuần đầu.',
        highlight: 'Đồng bộ mốc 30 ngày & 60 ngày',
      },
    ],
  },
  iwiki: {
    archetype: 'chrome',
    tint: 'blue',
    stageHeading: 'Hỏi iWiki AI trích nguồn chuẩn & đọc dịu mắt với 5 chủ đề nền',
    stageSub: 'Thử chuyển 3 chế độ AI (Nhanh · Tư duy · Pro) và 5 bảng màu đọc ngay trong khung mô phỏng bên dưới.',
    anchors: [
      { id: 'sec-stage', label: 'iWiki AI & Đọc' },
      { id: 'sec-bento', label: 'Không gian tri thức' },
      { id: 'sec-flow', label: 'Cách vận hành' },
      { id: 'sec-pillars', label: 'Điểm khác biệt' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowHeading: 'Từ tìm kiếm đến ứng dụng thực tế chỉ trong 3 nhịp',
    workflowSteps: [
      { num: '01', title: 'Đề xuất đúng vai trò của bạn', desc: 'Trang chủ iWiki ưu tiên tài liệu khớp phòng ban và giai đoạn công việc hiện tại.' },
      { num: '02', title: 'Hỏi tự nhiên — AI trích nguồn', desc: 'Nhận tóm tắt tức thì kèm danh sách bài gốc và % độ khớp để kiểm chứng trong 1 click.' },
      { num: '03', title: 'Lưu đọc tiếp & đóng góp bài mới', desc: 'Đánh dấu tài liệu quan trọng hoặc chia sẻ playbook của bạn cho cả công ty trong 2 phút.' },
    ],
    bentoCards: [
      {
        label: '5 Không gian tinh lọc',
        title: 'Đúng tài liệu chính thống theo từng đơn vị',
        desc: 'My iKame, P&OD, Technology & AI, Apps & Games, Finance & Legal — phân quyền chuẩn theo tài khoản SSO.',
        highlight: '100% tôn trọng phân quyền HRIS',
      },
      {
        label: 'Editorial Reading Craft',
        title: 'Tóm tắt 15 giây trước khi đi vào chi tiết',
        desc: 'Mỗi bài viết đều có khung Ý chính nổi bật ở đầu bài và 5 chủ đề nền đọc giúp không mỏi mắt.',
        highlight: 'Sáng · Paper · Sepia · Dawn · Tối',
      },
    ],
  },
  icom: {
    archetype: 'gmail',
    tint: 'warm',
    stageHeading: 'Một điểm hẹn duy nhất cho Bản tin, Sự kiện và Câu lạc bộ',
    stageSub: 'Thử chuyển tab bên dưới để xem cách iNews tách bạch thông báo quan trọng với đời sống cộng đồng.',
    anchors: [
      { id: 'sec-bento', label: 'Truyền thông' },
      { id: 'sec-stage', label: 'Không gian iNews' },
      { id: 'sec-flow', label: 'Văn hoá kết nối' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowHeading: 'Lan toả thông tin chuẩn và năng lượng tích cực mỗi ngày',
    workflowSteps: [
      { num: '01', title: 'Không bỏ sót tin bắt buộc', desc: 'Thông báo quan trọng từ COM & Ban Điều hành ghim nổi kèm nút xác nhận đã đọc.' },
      { num: '02', title: 'Ghi nhận đồng đội bằng Kudos', desc: 'Gửi lời cảm ơn tức thì gắn giá trị cốt lõi, lưu lại trên Hồ sơ 360° của đồng đội.' },
      { num: '03', title: 'RSVP sự kiện & gia nhập CLB', desc: 'Đăng ký Workshop, Coffee Talk tự đồng bộ Lịch làm việc và tham gia hơn 5 CLB sôi nổi.' },
    ],
    bentoCards: [
      {
        label: 'Thông báo chính thống',
        title: 'Tạm biệt tin quan trọng bị trôi trên nhóm chat',
        desc: 'COM phân phối tin đúng đối tượng phòng ban và gửi nhắc tự động chỉ cho người chưa xác nhận đọc.',
        highlight: 'Tỷ lệ tiếp cận theo thời gian thực',
      },
      {
        label: 'Văn hoá ghi nhận',
        title: 'Kudos 1 chạm gắn kết toàn đội ngũ',
        desc: 'Đăng bài chia sẻ tức thì không cần chờ duyệt thủ công, lan toả những câu chuyện đẹp mỗi tuần.',
        highlight: 'Đồng bộ thẳng về Bảng tin Home',
      },
    ],
  },
  itplatform: {
    archetype: 'chrome',
    tint: 'neutral',
    stageHeading: 'Minh bạch từng ticket hỗ trợ & danh mục thiết bị cá nhân',
    stageSub: 'Thay thế hoàn toàn Form Asana cũ bằng cổng xử lý tập trung đạt mức hài lòng 5/5 sao.',
    anchors: [
      { id: 'sec-stage', label: 'Ticket & Tài sản' },
      { id: 'sec-flow', label: 'Luồng SLA' },
      { id: 'sec-bento', label: 'Liên thông' },
      { id: 'sec-pillars', label: 'Ưu điểm' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowHeading: 'Xử lý trơn tru mọi yêu cầu thiết bị và quyền hệ thống',
    workflowSteps: [
      { num: '01', title: 'Mở yêu cầu trong 30 giây', desc: 'Tạo ticket từ cổng Đề xuất của tôi hoặc mô tả sự cố trực tiếp với Trợ lý AI.' },
      { num: '02', title: 'Liên thông IT · Kế toán · TA', desc: 'Yêu cầu cấp máy, bản quyền phần mềm hay onboarding nhân sự mới tự động chuyển đúng nhóm.' },
      { num: '03', title: 'Theo dõi SLA & đánh giá 5 sao', desc: 'Cập nhật trạng thái rõ ràng từng bước và đồng bộ mã serial thiết bị vào Hồ sơ cá nhân.' },
    ],
    bentoCards: [
      {
        label: 'Auto Onboarding Kit',
        title: 'Thiết bị & tài khoản sẵn sàng trước Ngày 1',
        desc: 'Ngay khi TA chốt ứng viên nhận việc, ITPlatform tự khởi tạo quy trình chuẩn bị laptop, email và SSO.',
        highlight: 'Không trễ thiết bị ngày đầu đi làm',
      },
      {
        label: 'Quản lý tài sản rõ ràng',
        title: 'Đối chiếu laptop, màn hình & bảo hành 1 chạm',
        desc: 'Mọi thiết bị đang bàn giao hiển thị đồng bộ trên Hồ sơ HRIS của bạn để dễ dàng kiểm kê và bảo trì.',
        highlight: 'Phục vụ cá nhân, Team & Cty thành viên',
      },
    ],
  },
  irefer: {
    archetype: 'gmail',
    tint: 'warm',
    stageHeading: 'Theo dõi hành trình từng CV bạn giới thiệu theo thời gian thực',
    stageSub: 'Mọi cập nhật của đội ngũ TA từ iHiring tự động đồng bộ về bảng theo dõi Đại sứ góp lửa.',
    anchors: [
      { id: 'sec-bento', label: 'Đại sứ góp lửa' },
      { id: 'sec-stage', label: 'Vị trí & Tiến trình' },
      { id: 'sec-flow', label: '3 bước giới thiệu' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowHeading: 'Giới thiệu đồng đội giỏi nhanh gọn trong 3 bước',
    workflowSteps: [
      { num: '01', title: 'Chọn vị trí đang tuyển gấp', desc: 'Xem rõ yêu cầu công việc và mức thưởng Đại sứ góp lửa ngay trên từng vị trí.' },
      { num: '02', title: 'Gửi CV trong dưới 1 phút', desc: 'Tải CV hoặc chia sẻ link giới thiệu cá nhân hoá có gắn mã theo dõi riêng của bạn.' },
      { num: '03', title: 'Theo dõi & tích điểm vinh danh', desc: 'Nhận thông báo từng vòng phỏng vấn và thăng hạng trên Leaderboard Đại sứ iKame.' },
    ],
    bentoCards: [
      {
        label: 'Minh bạch thưởng đại sứ',
        title: 'Rõ mức thưởng ngay từ khi xem tin tuyển dụng',
        desc: 'Lọc nhanh vị trí hot theo khối Product, Engineering, Art, Growth với chính sách thưởng rõ ràng.',
        highlight: 'Chi trả minh bạch theo chính sách P&OD',
      },
      {
        label: 'Đồng bộ hai chiều iHiring',
        title: 'Không cần nhắn tin hỏi tiến độ CV thủ công',
        desc: 'Trạng thái CV cập nhật tức thì qua từng chặng: Đã nhận → Phỏng vấn → Offer → Onboard.',
        highlight: 'Thông báo tự động trên My iKame',
      },
    ],
  },
  ifinance: {
    archetype: 'docs',
    tint: 'blue',
    stageHeading: 'Số hoá trọn vòng đời Dự toán → Duyệt hạn mức → Giải ngân',
    stageSub: 'Tạm biệt bảng tính rời rạc và trình ký giấy tờ thủ công với phiên bản iFinance v1.3.',
    anchors: [
      { id: 'sec-stage', label: 'Tổng quan tài chính' },
      { id: 'sec-tabs', label: 'Dự toán & Thanh toán' },
      { id: 'sec-bento', label: 'Kiểm soát thực chi' },
      { id: 'sec-pillars', label: 'Chuẩn vận hành' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowSteps: [
      { num: '01', title: 'Lập dự toán đối chiếu hạn mức', desc: 'Hệ thống tự kiểm tra ngân sách quý còn lại ngay khi tạo đề xuất.' },
      { num: '02', title: 'Duyệt đa cấp linh hoạt', desc: 'Luồng phê duyệt tự động định tuyến theo ngưỡng ngân sách phòng ban.' },
      { num: '03', title: 'Gắn VAT điện tử & giải ngân 48h', desc: 'Hoàn chứng từ số tập trung và theo dõi lịch thanh toán minh bạch.' },
    ],
    bentoCards: [
      {
        label: 'Chứng từ điện tử',
        title: 'Đính kèm hoá đơn VAT trực tiếp trên phiếu chi',
        desc: 'Kiểm tra tự động các trường bắt buộc trước khi gửi duyệt, giảm tối đa sai sót hoàn chứng từ.',
        highlight: '98% chứng từ đạt chuẩn đúng hạn',
      },
      {
        label: 'Dashboard thực chi',
        title: 'So sánh Ngân sách kế hoạch vs Thực chi tức thì',
        desc: 'Trưởng bộ phận và Kế toán nắm bức tranh chi phí theo sự kiện, dự án và quý không cần tổng hợp tay.',
        highlight: 'Dữ liệu cập nhật theo thời gian thực',
      },
    ],
  },
  ihiring: {
    archetype: 'chrome',
    tint: 'blue',
    stageHeading: 'Phễu ứng viên tập trung & phối hợp nhịp nhàng giữa TA và Manager',
    stageSub: 'Xem CV, đồng bộ lịch Google Calendar và chấm scorecard 8 tiêu chí trên cùng một nền tảng.',
    anchors: [
      { id: 'sec-stage', label: 'Phễu tuyển dụng' },
      { id: 'sec-bento', label: 'Phỏng vấn & Bàn giao' },
      { id: 'sec-flow', label: 'Chu trình tuyển' },
      { id: 'sec-pillars', label: 'Lợi thế' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowHeading: 'Rút ngắn thời gian tuyển dụng mà không giảm chuẩn chất lượng',
    workflowSteps: [
      { num: '01', title: 'Gom CV từ mọi nguồn & iRefer', desc: 'Ứng viên tự động xếp đúng phễu vị trí kèm đầy đủ ghi chú từ người giới thiệu.' },
      { num: '02', title: 'Đặt lịch & chấm Scorecard chuẩn', desc: 'Lịch phỏng vấn tự vào Google Calendar kèm sẵn CV và khung đánh giá 8 tiêu chí.' },
      { num: '03', title: 'Chuyển mượt sang Onboarding', desc: 'Hồ sơ trúng tuyển tự bàn giao sang HRIS & ITPlatform sẵn sàng cho Ngày 1.' },
    ],
    bentoCards: [
      {
        label: 'Đồng bộ Google Calendar',
        title: 'Chuẩn bị phỏng vấn chỉ trong 2 phút',
        desc: 'Lịch phỏng vấn hiển thị trực tiếp trên Lịch làm việc My iKame kèm link CV và phiếu chấm điểm.',
        highlight: 'Không còn lội email tìm hồ sơ',
      },
      {
        label: 'Hiring → Onboarding',
        title: 'Trải nghiệm ứng viên liền mạch không đứt gãy',
        desc: 'Khi ứng viên nhận Offer, hệ thống tự động tạo hồ sơ HRIS và ticket cấp thiết bị ITPlatform.',
        highlight: 'Chuẩn bị sẵn sàng trước 5 ngày nhận việc',
      },
    ],
  },
  hris: {
    archetype: 'chrome',
    tint: 'green',
    stageHeading: 'Bảo mật dữ liệu cá nhân 2 lớp & đồng bộ chuẩn toàn hệ sinh thái',
    stageSub: 'Bấm thử nút "Thử xác thực mở khoá" bên dưới để trải nghiệm cơ chế che mờ & tự khoá sau 5 phút của HRIS.',
    anchors: [
      { id: 'sec-stage', label: 'Bảo mật 2 lớp' },
      { id: 'sec-bento', label: 'Hồ sơ & Giấy tờ' },
      { id: 'sec-flow', label: 'Nguyên tắc dữ liệu' },
      { id: 'sec-pillars', label: 'Cam kết' },
      { id: 'sec-faq', label: 'Câu hỏi thường gặp' },
    ],
    workflowHeading: 'Khai báo một lần, tin cậy và an toàn ở mọi nơi',
    workflowSteps: [
      { num: '01', title: 'Một nguồn dữ liệu gốc duy nhất', desc: 'Cập nhật thông tin trên HRIS tự động đồng bộ chuẩn tới iCheck, iGoal, iWiki và ITPlatform.' },
      { num: '02', title: 'Tách biệt tuyệt đối quyền xem', desc: 'Quản lý chỉ thấy thông tin công việc — không bao giờ truy cập CCCD, BHXH hay thu nhập.' },
      { num: '03', title: 'Tự động khoá lại sau 5 phút', desc: 'Cơ chế Step-up Auth tự che mờ lại dữ liệu nhạy cảm ngay khi bạn rời khỏi màn hình.' },
    ],
    bentoCards: [
      {
        label: 'Hồ sơ điện tử thông minh',
        title: 'Nhắc sớm hợp đồng, NDA & khám sức khoẻ định kỳ',
        desc: 'Theo dõi đầy đủ giấy tờ cá nhân và nộp bản scan bổ sung trực tuyến trong vài thao tác.',
        highlight: 'Không bỏ sót giấy tờ quan trọng',
      },
      {
        label: 'Chủ động cập nhật',
        title: 'Sửa thông tin cho phép hoặc báo sai sót 1 chạm',
        desc: 'Phát hiện thông tin chưa khớp? Gửi yêu cầu đối chiếu trực tiếp tới P&OD ngay trên trang Hồ sơ.',
        highlight: 'Minh bạch tài sản & mốc thâm niên',
      },
    ],
  },
};
