import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Check,
  Clock,
  FileCheck2,
  Folder,
  Link2,
  PenLine,
  Search,
  Sparkles,
  Star,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, Modal } from '../components/UI';
import { OfficialAppGlyph } from '../lib/workspaceApps';

const SPACE_FOLDERS: Record<string, { name: string; desc: string }[]> = {
  'my-ikame': [
    { name: 'Vision, Mission, Core Values', desc: 'Tầm nhìn, sứ mệnh & giá trị cốt lõi' },
    { name: 'iKame Structure', desc: 'Cơ cấu tổ chức & sơ đồ khối phòng ban' },
    { name: 'Internal Policies & Guidelines', desc: 'Chính sách & hướng dẫn nội bộ' },
    { name: 'Tools & Systems', desc: 'Hướng dẫn sử dụng công cụ nội bộ' },
    { name: 'iKamer Benefits', desc: 'Phúc lợi, bảo hiểm & đãi ngộ' },
    { name: 'Grow Everyday', desc: 'Học tập, EKS & phát triển bản thân' },
  ],
  pod: [
    { name: 'Chính sách Công & Phép', desc: 'Quy định iCheck, WFH Hybrid, bảo lưu phép' },
    { name: 'Performance Checkpoint', desc: 'Cẩm nang EKS & Checkpoint 5 bước' },
    { name: 'Hội nhập 60 ngày', desc: 'Sổ tay dành cho New iKamer & Buddy' },
  ],
  technology: [
    { name: 'AI-Native & MCP', desc: 'Kiến trúc 7 MCP Server & Agents Kit' },
    { name: 'VPN & Bảo mật', desc: 'Hướng dẫn FortiClient, SSO & phân quyền' },
    { name: 'Vibe Coding Playbook', desc: 'Hướng dẫn xây mini-app nội bộ' },
  ],
  'ikame-apps': [
    { name: 'Release & QA Checklist', desc: 'Tiêu chuẩn kiểm thử App Store / Google Play' },
    { name: 'Monetization & IAA', desc: 'Kịch bản tối ưu doanh thu & trải nghiệm' },
    { name: 'Product Playbook', desc: 'Quy trình vận hành & đo lường sản phẩm' },
  ],
  finance: [
    { name: 'Dự toán & Hạn mức', desc: 'Quy trình lập dự toán sự kiện & phòng ban' },
    { name: 'Hoá đơn & Thanh toán', desc: 'Chứng từ VAT điện tử & quy định giải ngân' },
    { name: 'Pháp chế & Tuân thủ', desc: 'NDA, hợp đồng & kiểm toán nội bộ' },
  ],
};

type WikiTopic =
  | 'EKS & OKR'
  | 'Chính sách'
  | 'AI & Công nghệ'
  | 'Văn hóa & Hội nhập'
  | 'Sản phẩm & Vận hành';

type CoverVariant = 'ai-mcp' | 'eks-manager' | 'onboarding' | 'leave-policy' | 'okr-cfr' | 'product-ai' | 'finance-guide' | 'games-ops';
type ReadingTheme = 'light' | 'paper' | 'sepia' | 'dawn' | 'dark';
type AiMode = 'Nhanh' | 'Tư duy' | 'Pro';

interface WikiArticle {
  id: string;
  title: string;
  author: string;
  authorRole: string;
  topic: WikiTopic;
  space: string;
  spaceLabel: string;
  readMinutes: number;
  updatedAt: string;
  cover: CoverVariant;
  summary: string;
  takeaways: string[];
  body: string[];
  recommendedFor: ('ikamer' | 'ikamer_new' | 'manager' | 'com_admin')[];
  trending?: boolean;
  relevanceLabel?: string;
}

const WIKI_ARTICLES: WikiArticle[] = [
  {
    id: 'w-ai-mcp',
    title: 'Kiến trúc AI-Native & 7 MCP Server dùng chung toàn hệ sinh thái My iKame',
    author: 'Tâm Trần',
    authorRole: 'Principal Architect · Technology',
    topic: 'AI & Công nghệ',
    space: 'technology',
    spaceLabel: 'Technology & AI',
    readMinutes: 5,
    updatedAt: '27/11/2026',
    cover: 'ai-mcp',
    summary:
      'Cách My iKame kết nối chuẩn MCP tới HRIS, iCheck, iGoal, iWiki, ITPlatform, Asana và Google Calendar với nguyên tắc xác nhận từ con người (human-in-the-loop).',
    takeaways: [
      'Mọi AI Agent nội bộ đi qua 1 MCP Gateway thống nhất, tôn trọng phân quyền HRIS theo thời gian thực.',
      'Mọi thao tác ghi dữ liệu (tạo đơn phép, đặt lịch, cập nhật EKS) luôn có bước preview & xác nhận.',
      'iKamers có thể tái sử dụng prompt và mini-app AI nội bộ ngay trên App Hub.',
    ],
    body: [
      'Trong chiến lược AI-Native 2026, iKame chuẩn hoá toàn bộ lớp tích hợp giữa các ứng dụng nội bộ thông qua Model Context Protocol (MCP). Thay vì mỗi sản phẩm viết từng connector rời rạc, 7 MCP Server cốt lõi cung cấp giao diện truy vấn và hành động nhất quán.',
      'Khi bạn hỏi Trợ lý AI hoặc iWiki AI, hệ thống chỉ truy xuất đúng tập tài liệu và dữ liệu thuộc phạm vi quyền hạn của tài khoản iKame SSO, kèm trích nguồn minh bạch và tỷ lệ liên quan.',
      'Đội ngũ Product & Engineering cũng đã mở bộ hướng dẫn Vibe Coding để bất kỳ iKamer nào có thể xây dựng mini-app AI cho nhóm và xuất bản Public lên App Hub.',
    ],
    recommendedFor: ['ikamer', 'manager'],
    trending: true,
    relevanceLabel: 'Phù hợp Product & Platform',
  },
  {
    id: 'w-eks-mgr',
    title: 'Checklist viết & Check-in EKS, chấm Checkpoint 6 bước chuẩn cho Managers',
    author: 'Nguyễn Thị Nguyệt',
    authorRole: 'P&OD Partner',
    topic: 'EKS & OKR',
    space: 'pod',
    spaceLabel: 'P&OD · Chính sách',
    readMinutes: 4,
    updatedAt: '25/11/2026',
    cover: 'eks-manager',
    summary:
      '5 tiêu chí rà soát giúp Manager đồng bộ kỳ vọng 3 hướng ngay đầu kỳ H2, duy trì nhịp CFRs và chấm Checkpoint 6 bước minh bạch, công bằng.',
    takeaways: [
      'Mỗi thành viên có 2–3 Kỳ vọng (E) theo 3 hướng: Bản thân, Team và Công ty.',
      'Báo cáo 4 hạng mục trên iGoal (Tuần, Tức thời, Cuộc họp, Check-in) giúp lưu dấu căn cứ rõ ràng.',
      'Checkpoint 6 bước khép kín từ Tự đánh giá → Quản lý chấm 8 tiêu chí → Nhân viên xác nhận.',
    ],
    body: [
      'Trên iGoal, EKS (Expectations & Key Standards) không chỉ là bảng giao chỉ tiêu cuối kỳ mà là ngôn ngữ chung để Quản lý và iKamer cùng tháo gỡ vướng mắc hàng tuần.',
      'Trước khi bước vào kỳ Checkpoint 6 bước, Manager nên dành 25 phút đối thoại 1:1 đối chiếu Nhật ký đóng góp và Feedback 360 ẩn danh để đánh giá toàn diện trên 8 tiêu chí năng lực.',
      'Các nhân sự mới gia nhập sẽ được mở kỳ EKS Onboarding riêng, bám sát mốc 30 ngày và 60 ngày thử việc.',
    ],
    recommendedFor: ['manager', 'ikamer'],
    trending: true,
    relevanceLabel: 'Đang vào mùa Checkpoint H2',
  },
  {
    id: 'w-onboarding',
    title: 'Sổ tay Hội nhập 60 ngày & Kỳ EKS Onboarding dành cho New iKamer',
    author: 'Lê Bảo Ngọc',
    authorRole: 'COM × P&OD Onboarding',
    topic: 'Văn hóa & Hội nhập',
    space: 'my-ikame',
    spaceLabel: 'My iKame',
    readMinutes: 4,
    updatedAt: '24/11/2026',
    cover: 'onboarding',
    summary:
      'Mọi mốc quan trọng từ Ngày 1 nhận máy, kết nối Buddy, hoàn thành bộ công cụ iCheck · iGoal · iWiki cho đến lễ tốt nghiệp 60 ngày.',
    takeaways: [
      '4 chặng rõ ràng: Ngày 1–7 (Khởi động), Ngày 8–30 (Hoà nhập), Ngày 31–45 (Tăng tốc), Ngày 46–60 (Về đích).',
      'Kỳ EKS Onboarding trên iGoal giúp bạn hiểu rõ kỳ vọng đầu ra của thử việc ngay từ tuần đầu.',
      'Mọi thắc mắc về Wi-Fi, thiết bị, gửi xe, ăn trưa hay chính sách đều có thể hỏi ngay iWiki AI.',
    ],
    body: [
      'Chào mừng bạn gia nhập đại gia đình iKame! Hành trình 60 ngày được thiết kế tinh gọn ngay trên My iKame để bạn luôn biết bước tiếp theo cần làm mà không bị ngợp giữa hàng chục tài liệu rời rạc.',
      'Trong 30 ngày đầu, hãy đặt lịch cà phê 1:1 cùng Buddy và Quản lý trực tiếp để đồng bộ mục tiêu EKS Onboarding, đồng thời làm quen cách chấm công trên iCheck và gửi yêu cầu thiết bị qua ITPlatform.',
      'Khi hoàn thành mốc 30 ngày và 60 ngày, đừng quên chia sẻ cảm nhận 1 chạm để P&OD tiếp tục nâng cấp trải nghiệm hội nhập cho các thế hệ iKamer tiếp theo.',
    ],
    recommendedFor: ['ikamer_new', 'com_admin'],
    trending: true,
    relevanceLabel: 'Thiết yếu cho 60 ngày đầu',
  },
  {
    id: 'w-leave-policy',
    title: 'Giờ làm việc, Chấm công iCheck, WFH Hybrid và Quy định Ngày phép 2026',
    author: 'Nguyễn Thị Nguyệt',
    authorRole: 'P&OD Policy Team',
    topic: 'Chính sách',
    space: 'pod',
    spaceLabel: 'P&OD · Chính sách',
    readMinutes: 3,
    updatedAt: '22/11/2026',
    cover: 'leave-policy',
    summary:
      'Tra cứu nhanh khung giờ chuẩn 08:30–17:30, chính sách Hybrid 3 ngày văn phòng, số ngày phép theo thâm niên và duyệt đơn tức thì qua Slack.',
    takeaways: [
      'Giờ làm việc chuẩn: 08:30 – 17:30 từ T2–T6 (nghỉ trưa 12:00 – 13:30).',
      'Nhân sự chính thức hưởng 12–16 ngày phép năm; bảo lưu tối đa 3 ngày phép dư sang Q1 năm sau.',
      'Tạo đề xuất nghỉ phép, WFH hoặc bổ sung chấm công ngay trên iCheck — quản lý duyệt 1 chạm qua Slack.',
    ],
    body: [
      'Khung giờ làm việc tiêu chuẩn tại iKame là 08:30 – 17:30 từ Thứ 2 đến Thứ 6. Với mô hình làm việc Hybrid linh hoạt, mỗi iKamer chính thức có tối đa 2 ngày WFH/tuần theo lịch thống nhất với trưởng nhóm.',
      'Đơn nghỉ ≤ 2 ngày vui lòng gửi trước 24 giờ; đơn nghỉ từ 3 ngày trở lên gửi trước 3 ngày làm việc. Trường hợp WFH đột xuất, cần đăng ký trước 08:30 sáng cùng ngày.',
      'Toàn bộ lịch sử công và số dư phép năm được đồng bộ thời gian thực từ iCheck sang bảng Quick Actions và Hồ sơ cá nhân trên My iKame.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new', 'manager', 'com_admin'],
    trending: true,
    relevanceLabel: 'Tra cứu nhiều nhất tháng 11',
  },
  {
    id: 'w-okr-cfr',
    title: 'Hỏi đáp OKRs #2: CFRs thực chiến và nghệ thuật Check-in không hình thức',
    author: 'Ngô Thị Thùy Linh',
    authorRole: 'Organizational Development',
    topic: 'EKS & OKR',
    space: 'my-ikame',
    spaceLabel: 'My iKame',
    readMinutes: 5,
    updatedAt: '19/11/2026',
    cover: 'okr-cfr',
    summary:
      'Giải đáp tình huống thường gặp khi viết Key Results đo lường được, tổ chức buổi CFRs 25 phút hiệu quả và giữ nhịp check-in hàng tuần.',
    takeaways: [
      'Check-in tuần nhằm phát hiện sớm rủi ro trước khi trễ mốc quý — không phải báo cáo đối phó.',
      'Một buổi CFRs hiệu quả tập trung vào 3 câu hỏi: Tiến độ? Vướng mắc? Hành động tuần tới?',
      'Dùng Feedback 360 trên iGoal để ghi nhận kịp thời thay vì chờ đến cuối kỳ.',
    ],
    body: [
      'Nhiều nhóm gặp tình trạng đặt OKR đầu quý rất hào hứng nhưng đến giữa quý lại rơi vào quên lãng. Chìa khoá của các team đạt hiệu suất cao tại iKame nằm ở nhịp Check-in ngắn 15 phút mỗi sáng Thứ 2.',
      'CFRs (Conversation – Feedback – Recognition) giúp biến các con số khô khan thành cuộc trò chuyện hai chiều có giá trị giữa Quản lý và thành viên.',
    ],
    recommendedFor: ['ikamer', 'manager'],
    relevanceLabel: 'Đề xuất theo kỳ OKR',
  },
  {
    id: 'w-product-ai',
    title: 'Hướng dẫn dùng iWiki AI đa chế độ (Nhanh · Tư duy · Pro) trích nguồn chuẩn',
    author: 'Nguyễn Việt Dũng',
    authorRole: 'Product Manager · BM Platform',
    topic: 'AI & Công nghệ',
    space: 'technology',
    spaceLabel: 'Technology & AI',
    readMinutes: 3,
    updatedAt: '17/11/2026',
    cover: 'product-ai',
    summary:
      'Khi nào nên dùng chế độ Nhanh, Tư duy hay Pro trên iWiki AI, cách tải tài liệu cho AI tổng hợp và kiểm chứng độ tin cậy từ nguồn trích dẫn.',
    takeaways: [
      'Chế độ Nhanh: tra cứu chính sách, biểu mẫu, thông tin cụ thể trong dưới 3 giây.',
      'Chế độ Tư duy: tổng hợp chéo nhiều bài viết trong các Space khác nhau.',
      'Chế độ Pro: phân tích sâu tài liệu dài tải lên và đề xuất dàn ý viết bài mới.',
    ],
    body: [
      'iWiki AI được tích hợp trực tiếp trên kho tri thức chuẩn hoá của iKame. Mọi câu trả lời đều đi kèm danh sách bài viết nguồn và chỉ số độ liên quan để bạn kiểm chứng trong 1 cú click.',
      'Mẹo hay: Khi tìm kiếm trên thanh Search của iWiki, bạn có thể gõ thẳng câu hỏi tự nhiên như "Quy định bảo lưu phép năm?" để nhận bản tóm tắt AI ngay phía trên danh sách bài viết.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new', 'com_admin'],
    relevanceLabel: 'Mẹo tăng tốc đọc & tìm',
  },
  {
    id: 'w-finance',
    title: 'Quy trình lập dự toán sự kiện, kiểm tra hạn mức & thanh toán trên iFinance',
    author: 'Phạm Minh Châu',
    authorRole: 'Finance & Accounting',
    topic: 'Sản phẩm & Vận hành',
    space: 'finance',
    spaceLabel: 'Finance & Legal',
    readMinutes: 4,
    updatedAt: '15/11/2026',
    cover: 'finance-guide',
    summary:
      'Hướng dẫn trọn vòng đời chứng từ trên iFinance v1.3: từ tạo dự toán sự kiện, đối chiếu hạn mức phòng ban đến phê duyệt giải ngân nhanh.',
    takeaways: [
      'Mọi khoản chi sự kiện/team cần khởi tạo dự toán trên iFinance trước tối thiểu 5 ngày làm việc.',
      'Hệ thống tự động đối chiếu hạn mức ngân sách còn lại của phòng ban theo quý.',
      'Đính kèm hoá đơn VAT điện tử trực tiếp để Kế toán xử lý thanh toán trong 48h.',
    ],
    body: [
      'iFinance phiên bản v1.3 giúp minh bạch hoá toàn bộ quy trình đề nghị tạm ứng, thanh toán và quyết toán dự toán cho các team COM, P&OD, Apps và Games.',
      'Người đề xuất có thể theo dõi trạng thái duyệt theo từng cấp (Trưởng bộ phận → Kiểm soát ngân sách → Kế toán trưởng) mà không cần nhắn tin hỏi thủ công.',
    ],
    recommendedFor: ['manager', 'com_admin'],
    relevanceLabel: 'Quy trình tài chính chuẩn',
  },
  {
    id: 'w-apps-launch',
    title: 'Playbook Phát hành sản phẩm & Checklist QA trên iKame Apps & Games',
    author: 'Phạm Gia Huy',
    authorRole: 'Product Engineering · iKame Apps',
    topic: 'Sản phẩm & Vận hành',
    space: 'ikame-apps',
    spaceLabel: 'Apps & Games',
    readMinutes: 6,
    updatedAt: '11/11/2026',
    cover: 'games-ops',
    summary:
      'Tiêu chuẩn kiểm thử hiệu năng, Core Web Vitals, theo dõi pilot 4 tuần và cách phối hợp giữa Product, Design, Engineering và QA trước ngày Go-live.',
    takeaways: [
      'Mọi tính năng mới đều chạy Pilot 4 tuần với tiêu chí đo lường thành công rõ ràng.',
      'Ưu tiên animation thuần GPU (translate3d/opacity), giữ độ mượt 60/120fps trên mọi thiết bị.',
      'Ghi nhận phản hồi pilot hàng tuần và cập nhật trực tiếp lên Space sản phẩm trên iWiki.',
    ],
    body: [
      'Chất lượng sản phẩm tại iKame Apps & Games bắt đầu từ sự chỉn chu trong từng chi tiết nhỏ nhất: tốc độ phản hồi, độ mượt chuyển động và tính nhất quán của hệ thống thiết kế.',
      'Playbook này tổng hợp danh sách 18 hạng mục nghiệm thu trước khi mở rộng triển khai từ nhóm pilot ra toàn bộ người dùng.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new'],
    relevanceLabel: 'Đề xuất cho team Product',
  },
  {
    id: 'w-idp-career',
    title: 'Khung năng lực theo nhóm nghề & Hướng dẫn lập Kế hoạch Phát triển Cá nhân (IDP)',
    author: 'Nguyễn Thị Nguyệt',
    authorRole: 'P&OD · Talent Development',
    topic: 'EKS & OKR',
    space: 'pod',
    spaceLabel: 'P&OD · Chính sách',
    readMinutes: 5,
    updatedAt: '26/11/2026',
    cover: 'eks-manager',
    summary:
      'Cách đối chiếu bậc năng lực hiện tại theo nhóm nghề (Product, Engineering, Design, Data, Growth), chọn 2 kỹ năng trọng tâm mỗi 6 tháng và tích hợp trực tiếp vào kỳ EKS trên iGoal.',
    takeaways: [
      'Áp dụng công thức 70-20-10: 70% học qua bài toán dự án thật, 20% từ Mentor & Feedback 360, 10% từ Workshop & tài liệu iWiki.',
      'Mỗi kỳ H1/H2 chỉ nên chọn tối đa 2 năng lực trọng tâm để đo lường được kết quả rõ ràng vào dịp Checkpoint.',
      'Thống nhất kế hoạch IDP cùng Quản lý trực tiếp ngay trong buổi 1:1 đầu kỳ để được phân bổ thời gian & nguồn lực hỗ trợ.',
    ],
    body: [
      'Tại iKame, phát triển sự nghiệp không chỉ nằm trên giấy mà gắn trực tiếp vào mục tiêu Bản thân của kỳ EKS trên iGoal. Khung năng lực theo từng nhóm nghề giúp mỗi iKamer nhìn rõ tiêu chí từ Junior → Middle → Senior → Lead / Manager.',
      'Bước 1: Đối chiếu năng lực hiện tại cùng kết quả Feedback 360 của kỳ gần nhất. Bước 2: Chọn 1 kỹ năng chuyên môn sâu và 1 kỹ năng phối hợp/lãnh đạo để tập trung trong 6 tháng tới.',
      'Bước 3: Gắn mốc rà soát tiến độ IDP định kỳ mỗi tháng trong buổi 1:1 cùng Quản lý hoặc Mentor nội bộ.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new', 'manager'],
    trending: true,
    relevanceLabel: 'Định hướng phát triển H1/2027',
  },
  {
    id: 'w-mobility',
    title: 'Chương trình Coaching 1:1 & Quy trình Luân chuyển Vai trò / Dự án nội bộ',
    author: 'Ngô Thị Thùy Linh',
    authorRole: 'Organizational Development',
    topic: 'Văn hóa & Hội nhập',
    space: 'pod',
    spaceLabel: 'P&OD · Chính sách',
    readMinutes: 4,
    updatedAt: '23/11/2026',
    cover: 'onboarding',
    summary:
      'Hướng dẫn đăng ký kết nối Mentor chuyên môn (Product Lead, Tech Lead, Design Lead) và quy trình 3 bước minh bạch khi iKamer muốn thử sức ở dự án hoặc vai trò mới trong công ty.',
    takeaways: [
      'Mọi iKamer chính thức đều có thể đăng ký 3 phiên Coaching 1:1 mỗi quý với chuyên gia nội bộ khác team.',
      'Nhân sự làm việc từ 12 tháng trở lên được ưu tiên ứng tuyển luân chuyển nội bộ (Internal Mobility) trước khi mở tuyển ngoài.',
      'Quy trình 3 bước minh bạch: Trao đổi định hướng với Quản lý/P&OD → Phỏng vấn & bài toán thực tế với team mới → Bàn giao mượt trong 2–4 tuần.',
    ],
    body: [
      'iKame khuyến khích tinh thần trưởng thành lâu dài ngay trong hệ sinh thái. Khi bạn muốn mở rộng góc nhìn từ Product sang Data, từ Mobile sang Platform hoặc thử thách ở dòng sản phẩm mới, chương trình Luân chuyển nội bộ luôn mở cửa công khai.',
      'Với chương trình Coaching 1:1, bạn có thể chọn Mentor theo chủ đề cụ thể (viết PRD sắc bén, kiến trúc hệ thống, thuyết trình lãnh đạo hoặc chuyển dịch sang quản lý nhóm) và đặt lịch trực tiếp qua Google Calendar.',
    ],
    recommendedFor: ['ikamer', 'manager'],
    relevanceLabel: 'Cơ hội phát triển nội bộ',
  },
];

const TOPIC_FILTERS: ('Tất cả' | 'Đề xuất cho bạn' | WikiTopic)[] = [
  'Tất cả',
  'Đề xuất cho bạn',
  'EKS & OKR',
  'Chính sách',
  'AI & Công nghệ',
  'Văn hóa & Hội nhập',
  'Sản phẩm & Vận hành',
];

const TOPIC_COLOR: Record<WikiTopic, { fg: string; bg: string }> = {
  'EKS & OKR': { fg: '#1967D2', bg: 'rgba(26, 115, 232, 0.11)' },
  'Chính sách': { fg: '#188038', bg: 'rgba(24, 128, 56, 0.11)' },
  'AI & Công nghệ': { fg: '#7C3AED', bg: 'rgba(124, 58, 237, 0.12)' },
  'Văn hóa & Hội nhập': { fg: '#D9531E', bg: 'rgba(247, 98, 38, 0.12)' },
  'Sản phẩm & Vận hành': { fg: '#0284C7', bg: 'rgba(2, 132, 199, 0.11)' },
};

const SPACE_META: Record<string, { title: string; desc: string }> = {
  'my-ikame': {
    title: 'My iKame',
    desc: 'Cẩm nang hội nhập, văn hoá, OKR/EKS và hướng dẫn sử dụng hệ sinh thái công việc chung.',
  },
  pod: {
    title: 'P&OD · Chính sách',
    desc: 'Chính sách nhân sự, chấm công iCheck, phép năm, phúc lợi và quy trình Checkpoint.',
  },
  technology: {
    title: 'Technology & AI',
    desc: 'Kiến trúc kỹ thuật, chuẩn MCP, iWiki AI và hướng dẫn Vibe Coding nội bộ.',
  },
  'ikame-apps': {
    title: 'Apps & Games',
    desc: 'Playbook phát hành sản phẩm, tiêu chuẩn QA, tăng trưởng và vận hành sản phẩm số.',
  },
  'ikame-games': {
    title: 'Apps & Games',
    desc: 'Playbook phát hành sản phẩm, tiêu chuẩn QA, tăng trưởng và vận hành sản phẩm số.',
  },
  finance: {
    title: 'Finance & Legal',
    desc: 'Dự toán iFinance, quy trình thanh toán, hạn mức ngân sách và tuân thủ pháp lý.',
  },
  legal: {
    title: 'Finance & Legal',
    desc: 'Dự toán iFinance, quy trình thanh toán, hạn mức ngân sách và tuân thủ pháp lý.',
  },
};

const READING_THEMES: { id: ReadingTheme; label: string; bg: string; fg: string; border: string }[] = [
  { id: 'light', label: 'Sáng', bg: '#FFFFFF', fg: '#1F2937', border: '#E5E7EB' },
  { id: 'paper', label: 'Paper', bg: '#F8F9FA', fg: '#202124', border: '#DADCE0' },
  { id: 'sepia', label: 'Sepia', bg: '#F6EFE2', fg: '#433422', border: '#E2D4BC' },
  { id: 'dawn', label: 'Dawn', bg: '#EEF4FF', fg: '#1E293B', border: '#CBDDFB' },
  { id: 'dark', label: 'Tối', bg: '#161B26', fg: '#E5E7EB', border: '#2A3347' },
];

/** Bespoke Minimalist Google Workspace Blog Editorial Cover Art (Pure SVG/CSS — Zero Emojis!) */
const EditorialCoverArt: React.FC<{ variant: CoverVariant; large?: boolean }> = ({ variant, large }) => {
  if (variant === 'ai-mcp') {
    return (
      <div className={`iw-cover-art v-ai ${large ? 'large' : ''}`}>
        <div className="iw-cover-grid-bg" />
        <div className="iw-art-card-stack">
          <div className="iw-art-pill-row">
            <span className="iw-art-dot" style={{ background: '#4285F4' }} />
            <span className="iw-art-dot" style={{ background: '#34A853' }} />
            <span className="iw-art-dot" style={{ background: '#FBBC04' }} />
            <span className="iw-art-dot" style={{ background: '#EA4335' }} />
            <span className="iw-art-code">MCP Gateway · 7/7 Active</span>
          </div>
          <div className="iw-art-nodes">
            <span className="iw-art-chip blue">iWiki AI</span>
            <span className="iw-art-chip violet">HRIS</span>
            <span className="iw-art-chip green">iCheck</span>
            <span className="iw-art-chip amber">iGoal</span>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'eks-manager') {
    return (
      <div className={`iw-cover-art v-blue ${large ? 'large' : ''}`}>
        <div className="iw-art-card-stack">
          <div className="iw-art-code" style={{ color: '#1967D2' }}>iGoal · Checkpoint 6 bước</div>
          <div className="iw-art-bars">
            <span style={{ width: '88%', background: '#4285F4' }} />
            <span style={{ width: '74%', background: '#34A853' }} />
            <span style={{ width: '62%', background: '#FBBC04' }} />
          </div>
          <div className="iw-art-pill-row">
            <span className="iw-art-chip blue">3 hướng EKS</span>
            <span className="iw-art-chip green">Feedback 360</span>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'onboarding') {
    return (
      <div className={`iw-cover-art v-warm ${large ? 'large' : ''}`}>
        <div className="iw-art-card-stack">
          <div className="iw-art-code" style={{ color: '#C2410C' }}>Hành trình 60 ngày · New iKamer</div>
          <div className="iw-art-steps">
            <span className="done">D1</span>
            <span className="done">D7</span>
            <span className="active">D30</span>
            <span>D60</span>
          </div>
          <div className="iw-art-pill-row">
            <span className="iw-art-chip amber">Buddy 1:1</span>
            <span className="iw-art-chip green">EKS Onboarding</span>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'leave-policy') {
    return (
      <div className={`iw-cover-art v-green ${large ? 'large' : ''}`}>
        <div className="iw-art-card-stack">
          <div className="iw-art-code" style={{ color: '#188038' }}>iCheck · Chính sách 2026</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: large ? 30 : 24, fontWeight: 700, color: '#137333' }}>08:30</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: '#334155' }}>Hybrid · 12–16 ngày phép</span>
          </div>
          <div className="iw-art-pill-row">
            <span className="iw-art-chip green">Duyệt qua Slack</span>
            <span className="iw-art-chip blue">Chấm công 1 chạm</span>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'okr-cfr') {
    return (
      <div className={`iw-cover-art v-blue ${large ? 'large' : ''}`}>
        <div className="iw-art-card-stack">
          <div className="iw-art-code" style={{ color: '#1967D2' }}>OKRs × CFRs Thực chiến</div>
          <div className="iw-art-pill-row">
            <span className="iw-art-chip blue">Conversation</span>
            <span className="iw-art-chip green">Feedback</span>
            <span className="iw-art-chip amber">Recognition</span>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'product-ai') {
    return (
      <div className={`iw-cover-art v-ai ${large ? 'large' : ''}`}>
        <div className="iw-art-card-stack">
          <div className="iw-art-code" style={{ color: '#6D28D9' }}>✦ iWiki AI · Trích nguồn chuẩn</div>
          <div className="iw-art-pill-row">
            <span className="iw-art-chip blue">Nhanh</span>
            <span className="iw-art-chip violet">Tư duy</span>
            <span className="iw-art-chip amber">Pro</span>
          </div>
        </div>
      </div>
    );
  }
  if (variant === 'finance-guide') {
    return (
      <div className={`iw-cover-art v-green ${large ? 'large' : ''}`}>
        <div className="iw-art-card-stack">
          <div className="iw-art-code" style={{ color: '#047857' }}>iFinance v1.3 · Ngân sách</div>
          <div className="iw-art-bars">
            <span style={{ width: '92%', background: '#34A853' }} />
            <span style={{ width: '68%', background: '#4285F4' }} />
          </div>
        </div>
      </div>
    );
  }
  return (
    <div className={`iw-cover-art v-warm ${large ? 'large' : ''}`}>
      <div className="iw-art-card-stack">
        <div className="iw-art-code" style={{ color: '#0369A1' }}>iKame Apps & Games · QA Playbook</div>
        <div className="iw-art-pill-row">
          <span className="iw-art-chip blue">Pilot 4 tuần</span>
          <span className="iw-art-chip green">60/120fps</span>
        </div>
      </div>
    </div>
  );
};

export const IWikiAppPage: React.FC = () => {
  const { section, space } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const { currentPerson, lens, openAiWithPrompt, pushToast } = useApp();

  const [articles, setArticles] = useState<WikiArticle[]>(WIKI_ARTICLES);
  const [query, setQuery] = useState('');
  const [selectedTopic, setSelectedTopic] = useState<'Tất cả' | 'Đề xuất cho bạn' | WikiTopic>('Tất cả');
  const [readingDoc, setReadingDoc] = useState<WikiArticle | null>(null);
  const [readingTheme, setReadingTheme] = useState<ReadingTheme>('light');

  // Support deep-links like /iwiki?article=w-leave-policy from Support Center sub-pages
  useEffect(() => {
    const articleId = searchParams.get('article');
    if (!articleId) return;
    const found = articles.find((a) => a.id === articleId);
    if (found) {
      setReadingDoc(found);
      setRecentIds((prev) => [found.id, ...prev.filter((id) => id !== found.id)].slice(0, 6));
      const next = new URLSearchParams(searchParams);
      next.delete('article');
      setSearchParams(next, { replace: true });
    }
  }, [searchParams, articles, setSearchParams]);

  // Persisted Bookmarks & Recently Read History
  const [savedIds, setSavedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('my-ikame-iwiki-saved-v1');
      return raw ? JSON.parse(raw) : ['w-leave-policy', 'w-ai-mcp'];
    } catch {
      return ['w-leave-policy', 'w-ai-mcp'];
    }
  });
  const [recentIds, setRecentIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('my-ikame-iwiki-recent-v1');
      return raw ? JSON.parse(raw) : ['w-eks-mgr', 'w-product-ai'];
    } catch {
      return ['w-eks-mgr', 'w-product-ai'];
    }
  });

  // iWiki AI Dedicated View State
  const [aiMode, setAiMode] = useState<AiMode>('Nhanh');
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiResult, setAiResult] = useState<{
    question: string;
    answer: string;
    sources: WikiArticle[];
    mode: AiMode;
  } | null>(null);

  // My Docs / Review Tab State
  const [myDocsTab, setMyDocsTab] = useState<'mine' | 'review'>('mine');

  // Write Article Modal State
  const [writeOpen, setWriteOpen] = useState(false);
  const [draftTitle, setDraftTitle] = useState('');
  const [draftSummary, setDraftSummary] = useState('');
  const [draftTopic, setDraftTopic] = useState<WikiTopic>('AI & Công nghệ');

  useEffect(() => {
    localStorage.setItem('my-ikame-iwiki-saved-v1', JSON.stringify(savedIds));
  }, [savedIds]);

  useEffect(() => {
    localStorage.setItem('my-ikame-iwiki-recent-v1', JSON.stringify(recentIds));
  }, [recentIds]);

  const firstName = currentPerson.name.split(' ').slice(-1)[0];

  const toggleSave = (docId: string, docTitle: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    const exists = savedIds.includes(docId);
    setSavedIds((prev) => (exists ? prev.filter((id) => id !== docId) : [docId, ...prev]));
    pushToast({
      title: exists ? `Đã bỏ lưu "${docTitle}"` : `Đã lưu "${docTitle}"`,
      description: exists ? undefined : 'Xem lại bất cứ lúc nào tại mục Đã lưu & Đọc tiếp.',
      tone: 'info',
    });
  };

  const openArticle = (doc: WikiArticle) => {
    setReadingDoc(doc);
    setRecentIds((prev) => [doc.id, ...prev.filter((id) => id !== doc.id)].slice(0, 6));
  };

  // Personalized Ranking Score per Persona Lens (ikamer / ikamer_new / manager / com_admin)
  const personalizedArticles = useMemo(() => {
    return [...articles].sort((a, b) => {
      const aMatch = a.recommendedFor.includes(lens) ? 2 : 0;
      const bMatch = b.recommendedFor.includes(lens) ? 2 : 0;
      const aTrend = a.trending ? 1 : 0;
      const bTrend = b.trending ? 1 : 0;
      return bMatch + bTrend - (aMatch + aTrend);
    });
  }, [articles, lens]);

  const filteredArticles = useMemo(() => {
    return personalizedArticles.filter((a) => {
      if (space) {
        if (space === 'ikame-apps' || space === 'ikame-games') {
          if (a.space !== 'ikame-apps' && a.space !== 'my-ikame') return false;
        } else if (space === 'finance' || space === 'legal') {
          if (a.space !== 'finance' && a.space !== 'pod') return false;
        } else if (space !== 'my-ikame' && a.space !== space) {
          return false;
        }
      }
      if (selectedTopic === 'Đề xuất cho bạn') {
        if (!a.recommendedFor.includes(lens)) return false;
      } else if (selectedTopic !== 'Tất cả') {
        if (a.topic !== selectedTopic) return false;
      }
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q) ||
          a.topic.toLowerCase().includes(q) ||
          a.author.toLowerCase().includes(q) ||
          a.spaceLabel.toLowerCase().includes(q) ||
          a.takeaways.some((t) => t.toLowerCase().includes(q))
        );
      }
      return true;
    });
  }, [personalizedArticles, space, selectedTopic, query, lens]);

  const handleAskInlineAi = (questionText: string) => {
    const clean = questionText.trim();
    if (!clean) return;
    const q = clean.toLowerCase();
    const matched = articles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.topic.toLowerCase().includes(q) ||
        a.takeaways.some((t) => t.toLowerCase().includes(q))
    );
    const sources = (matched.length > 0 ? matched : personalizedArticles).slice(0, 3);
    const summaryText =
      sources.length > 0
        ? `Tổng hợp nhanh (${aiMode}) từ ${sources.length} tài liệu chuẩn trên iWiki: ${sources[0].takeaways[0]} ${sources[0].takeaways[1] || ''}`
        : 'Hiện chưa có tài liệu khớp chính xác, bạn có thể thử mở Trợ lý AI toàn hệ thống.';
    setAiQuestion(clean);
    setAiResult({ question: clean, answer: summaryText, sources, mode: aiMode });
  };

  const handlePublishDraft = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftTitle.trim()) return;
    const next: WikiArticle = {
      id: `w-${Date.now()}`,
      title: draftTitle.trim(),
      author: currentPerson.name,
      authorRole: `${currentPerson.title} · ${currentPerson.team}`,
      topic: draftTopic,
      space: space || 'my-ikame',
      spaceLabel: SPACE_META[space || 'my-ikame']?.title || 'My iKame',
      readMinutes: 3,
      updatedAt: 'Vừa xong',
      cover: 'product-ai',
      summary: draftSummary.trim() || 'Tài liệu mới được chia sẻ trên kho tri thức iWiki.',
      takeaways: [draftSummary.trim() || 'Bài viết mới đóng góp cho kho tri thức chung của iKame.'],
      body: [draftSummary.trim() || 'Nội dung tài liệu đang được cập nhật chi tiết.'],
      recommendedFor: ['ikamer', 'manager', 'ikamer_new', 'com_admin'],
      relevanceLabel: 'Mới xuất bản',
    };
    setArticles((prev) => [next, ...prev]);
    setDraftTitle('');
    setDraftSummary('');
    setWriteOpen(false);
    pushToast({ title: 'Đã xuất bản bài viết lên iWiki', tone: 'success' });
  };

  const activeReaderTheme = READING_THEMES.find((t) => t.id === readingTheme) || READING_THEMES[0];

  /* ========================================================================
     VIEW A: Dedicated iWiki AI Studio (/iwiki/ai)
     ======================================================================== */
  if (section === 'ai') {
    const quickPrompts = [
      'Quy định nghỉ phép năm & WFH Hybrid?',
      'Quy trình Checkpoint 6 bước trên iGoal?',
      'Kiến trúc 7 MCP Server của My iKame?',
      'Lộ trình 60 ngày hội nhập cho New iKamer?',
    ];

    return (
      <div className="iw-page" style={{ maxWidth: 860, margin: '0 auto' }}>
        <div className="iw-ai-studio-hero">
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
            <span className="m3-logo-tile" style={{ width: 40, height: 40, borderRadius: 12 }}>
              <OfficialAppGlyph brandId="iwiki" size={28} />
            </span>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>
              iWiki AI
            </span>
          </div>

          <h1 className="iw-masthead-title" style={{ textAlign: 'center', marginTop: 4 }}>
            Hỏi bất cứ điều gì về tri thức & quy trình iKame
          </h1>
          <p className="iw-masthead-sub" style={{ textAlign: 'center', maxWidth: 560 }}>
            Tổng hợp tức thì từ mọi Space trên iWiki, đính kèm bài viết gốc để bạn kiểm chứng trong 1 chạm.
          </p>

          {/* 3 Authentic iWiki AI Modes: Nhanh / Tư duy / Pro */}
          <div className="m3-segmented" role="tablist" aria-label="Chế độ iWiki AI">
            {(['Nhanh', 'Tư duy', 'Pro'] as AiMode[]).map((m) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={aiMode === m}
                className={`m3-seg-btn ${aiMode === m ? 'active' : ''}`}
                onClick={() => setAiMode(m)}
              >
                {m === 'Nhanh' && <Zap size={13} />}
                {m === 'Tư duy' && <BookOpen size={13} />}
                {m === 'Pro' && <Sparkles size={13} />}
                <span>{m}</span>
              </button>
            ))}
          </div>

          <form
            className="iw-search-shell"
            style={{ maxWidth: 660, width: '100%' }}
            onSubmit={(e) => {
              e.preventDefault();
              handleAskInlineAi(aiQuestion);
            }}
          >
            <Search size={17} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
            <input
              className="iw-search-input"
              value={aiQuestion}
              onChange={(e) => setAiQuestion(e.target.value)}
              placeholder={`Hỏi iWiki AI (chế độ ${aiMode})... VD: Bảo lưu phép năm tối đa mấy ngày?`}
            />
            <button type="submit" className="iw-ai-submit">
              <Sparkles size={14} /> Hỏi AI
            </button>
          </form>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 8 }}>
            {quickPrompts.map((p) => (
              <button
                key={p}
                type="button"
                className="iw-topic-pill"
                onClick={() => handleAskInlineAi(p)}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {aiResult && (
          <section className="iw-ai-answer-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: 'var(--brand-primary-fg)' }}>
                <Sparkles size={12} /> Trả lời · Chế độ {aiResult.mode}
              </span>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => openAiWithPrompt(aiResult.question)}
              >
                Mở hội thoại sâu <ArrowRight size={13} />
              </button>
            </div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>
              {aiResult.question}
            </div>
            <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--text-primary)' }}>
              {aiResult.answer}
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                Nguồn trích dẫn từ iWiki
              </span>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10 }}>
                {aiResult.sources.map((src, idx) => (
                  <button
                    key={src.id}
                    type="button"
                    className="iw-cite-chip"
                    onClick={() => openArticle(src)}
                  >
                    <span className="iw-cite-score">{96 - idx * 5}% khớp</span>
                    <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-strong)', textAlign: 'left', lineHeight: 1.35 }}>
                      {src.title}
                    </span>
                    <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{src.spaceLabel} · {src.readMinutes} phút đọc</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    );
  }

  /* ========================================================================
     VIEW B: Đã lưu & Đọc tiếp (/iwiki/saved)
     ======================================================================== */
  if (section === 'saved') {
    const savedDocs = articles.filter((a) => savedIds.includes(a.id));
    const recentDocs = recentIds
      .map((id) => articles.find((a) => a.id === id))
      .filter((d): d is WikiArticle => Boolean(d));

    return (
      <div className="iw-page">
        <header className="iw-subhead">
          <div>
            <h1 className="iw-masthead-title">Đã lưu & Đọc tiếp</h1>
            <p className="iw-masthead-sub">
              Thư viện tài liệu cá nhân của {firstName} — mở lại trong 1 chạm không cần tìm lại.
            </p>
          </div>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => navigate('/iwiki')}>
            Khám phá thêm bài mới <ArrowRight size={13} />
          </button>
        </header>

        <section className="iw-section">
          <div className="iw-section-head">
            <h2 className="iw-section-title">Bài viết bạn đã đánh dấu ({savedDocs.length})</h2>
          </div>
          {savedDocs.length === 0 ? (
            <div className="card empty-state">
              Bạn chưa lưu bài viết nào. Bấm biểu tượng đánh dấu trên bất kỳ bài viết iWiki nào để lưu vào đây!
            </div>
          ) : (
            <div className="iw-grid-3">
              {savedDocs.map((doc) => (
                <article key={doc.id} className="iw-story-card" onClick={() => openArticle(doc)}>
                  <EditorialCoverArt variant={doc.cover} />
                  <div className="iw-story-body">
                    <span className="iw-cat-tag" style={{ color: TOPIC_COLOR[doc.topic].fg }}>
                      {doc.topic}
                    </span>
                    <h3 className="iw-story-title">{doc.title}</h3>
                    <p className="iw-story-excerpt">{doc.summary}</p>
                    <div className="iw-story-meta">
                      <span>{doc.author} · {doc.readMinutes} phút đọc</span>
                      <button
                        type="button"
                        className="iw-bookmark-btn saved"
                        title="Bỏ lưu"
                        onClick={(e) => toggleSave(doc.id, doc.title, e)}
                      >
                        <Bookmark size={14} fill="currentColor" />
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        {recentDocs.length > 0 && (
          <section className="iw-section">
            <div className="iw-section-head">
              <h2 className="iw-section-title">Đọc gần đây</h2>
            </div>
            <div className="iw-latest-list">
              {recentDocs.map((doc) => (
                <div key={doc.id} className="iw-latest-row" onClick={() => openArticle(doc)}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span className="iw-cat-tag" style={{ color: TOPIC_COLOR[doc.topic].fg }}>
                        {doc.topic}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{doc.spaceLabel}</span>
                    </div>
                    <div className="iw-latest-title">{doc.title}</div>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--text-tertiary)', flexShrink: 0 }}>
                    {doc.readMinutes} phút đọc
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    );
  }

  /* ========================================================================
     VIEW C: Bài viết của tôi — Authentic 2-Column Author Card + 6 Status Tabs!
     ======================================================================== */
  if (section === 'my-docs' || section === 'review' || section === 'delete-requests' || section === 'archived' || section === 'notifications') {
    const activeTab = section === 'review' ? 'review' : myDocsTab;
    return (
      <div className="iw-page">
        <div className="iw-author-layout">
          {/* Left Author Summary Card (Authentic iWiki Profile Rail) */}
          <aside className="ux-card" style={{ gap: 14, alignItems: 'flex-start' }}>
            <Avatar person={currentPerson} size={54} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
                {currentPerson.name}
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                {currentPerson.title}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                Business Management Platform
              </div>
            </div>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8, padding: '12px 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Số lượng bài viết</span>
                <strong className="tabular">{articles.length + 12}</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Lượt xem</span>
                <strong className="tabular">183</strong>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Lượt like</span>
                <strong className="tabular">14</strong>
              </div>
            </div>

            <button
              type="button"
              className="m3-cta-primary"
              style={{ width: '100%', height: 38, justifyContent: 'center', fontSize: 13 }}
              onClick={() => setWriteOpen(true)}
            >
              <PenLine size={14} /> Tạo bài viết mới
            </button>
          </aside>

          {/* Right Status Tabs & Articles */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <h1 className="iw-masthead-title" style={{ margin: 0 }}>Bài viết của tôi</h1>

            <div className="m3-chips" role="tablist">
              {(
                [
                  { id: 'mine', label: `Đã đăng (${articles.slice(0, 5).length})` },
                  { id: 'review', label: 'Chờ duyệt (2)' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === t.id}
                  className={`m3-chip ${activeTab === t.id ? 'active' : ''}`}
                  onClick={() => setMyDocsTab(t.id)}
                >
                  {t.label}
                </button>
              ))}
              <button type="button" className="m3-chip" onClick={() => pushToast({ title: 'Không có bài chờ xoá', tone: 'info' })}>
                Chờ xoá (0)
              </button>
              <button type="button" className="m3-chip" onClick={() => setWriteOpen(true)}>
                Nháp (4)
              </button>
              <button type="button" className="m3-chip" onClick={() => navigate('/iwiki/saved')}>
                Đã lưu ({savedIds.length})
              </button>
            </div>

            <div className="iw-latest-list">
              {articles.slice(0, 5).map((a) => (
                <div key={a.id} className="iw-latest-row" onClick={() => openArticle(a)}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div className="iw-latest-title">{a.title}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 4 }}>
                      {a.updatedAt} · {a.spaceLabel} · {a.readMinutes} phút đọc
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <button type="button" className="btn btn-secondary btn-sm" onClick={(e) => { e.stopPropagation(); openArticle(a); }}>
                      Đọc
                    </button>
                    {activeTab === 'review' && (
                      <button
                        type="button"
                        className="btn btn-primary btn-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          pushToast({ title: `Đã duyệt bài "${a.title}"`, tone: 'success' });
                        }}
                      >
                        <Check size={13} /> Duyệt
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* ========================================================================
     VIEW D: MAIN GOOGLE WORKSPACE BLOG EDITORIAL HOME & SPACES (/iwiki)
     ======================================================================== */
  const heroArticle = filteredArticles[0] || null;
  const featuredRow = filteredArticles.slice(1, 4);
  const latestRows = filteredArticles.slice(4);
  const spaceInfo = space ? SPACE_META[space] : null;

  return (
    <div className="iw-page">
      {/* 1. Google Workspace Blog Editorial Masthead + Instant Search & AI Bar */}
      <header className="iw-masthead">
        <div className="iw-masthead-top">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 40, height: 40, borderRadius: 12 }}>
              <OfficialAppGlyph brandId="iwiki" size={28} />
            </span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h1 className="iw-masthead-title">
                  {spaceInfo ? spaceInfo.title : `Chào ${firstName}, bạn muốn tìm hiểu gì hôm nay?`}
                </h1>
                {spaceInfo && (
                  <button
                    type="button"
                    className="btn-icon"
                    style={{ width: 30, height: 30 }}
                    title="Đánh dấu Space yêu thích"
                    onClick={() => pushToast({ title: `Đã ghim không gian ${spaceInfo.title}`, tone: 'info' })}
                  >
                    <Star size={15} />
                  </button>
                )}
              </div>
              <p className="iw-masthead-sub">
                {spaceInfo
                  ? spaceInfo.desc
                  : `Đề xuất cá nhân hoá cho ${currentPerson.title} · Tìm kiếm tức thì kèm tóm tắt iWiki AI trích nguồn`}
              </p>
            </div>
          </div>

          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => setWriteOpen(true)}
          >
            <PenLine size={14} /> Chia sẻ bài viết
          </button>
        </div>

        {/* Sleek Instant Search + 1-Click iWiki AI Ask Bar */}
        <form
          className="iw-search-shell"
          onSubmit={(e) => {
            e.preventDefault();
            if (query.trim()) handleAskInlineAi(query);
          }}
        >
          <Search size={17} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
          <input
            className="iw-search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Tìm chính sách phép năm, hướng dẫn EKS, kiến trúc MCP, quy trình iFinance..."
          />
          {query && (
            <button
              type="button"
              className="btn-icon"
              style={{ width: 28, height: 28 }}
              aria-label="Xoá tìm kiếm"
              onClick={() => {
                setQuery('');
                setAiResult(null);
              }}
            >
              <X size={14} />
            </button>
          )}
          <button
            type="button"
            className="iw-ai-submit"
            onClick={() => {
              if (query.trim()) {
                handleAskInlineAi(query);
              } else {
                navigate('/iwiki/ai');
              }
            }}
          >
            <Sparkles size={13.5} /> {query.trim() ? 'Tóm tắt AI' : 'Hỏi iWiki AI'}
          </button>
        </form>

        {/* Google Workspace Blog Horizontal Topic Pill Strip */}
        <div className="iw-topic-strip" role="tablist" aria-label="Chủ đề tri thức">
          {TOPIC_FILTERS.map((topic) => {
            const active = selectedTopic === topic;
            return (
              <button
                key={topic}
                type="button"
                role="tab"
                aria-selected={active}
                className={`iw-topic-pill ${active ? 'active' : ''}`}
                onClick={() => setSelectedTopic(topic)}
              >
                {topic === 'Đề xuất cho bạn' && <Sparkles size={12} />}
                <span>{topic}</span>
              </button>
            );
          })}
        </div>
      </header>

      {/* Authentic 2-Column Google AI Overview Panel when Searching */}
      {query.trim().length >= 2 && (
        <section className="iw-ai-overview-2col">
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>
                <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Thông tin tổng quan do AI tạo
              </span>
              {aiResult && (
                <button type="button" className="btn-icon" style={{ width: 24, height: 24 }} onClick={() => setAiResult(null)}>
                  <X size={13} />
                </button>
              )}
            </div>
            <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.65, color: 'var(--text-primary)' }}>
              {aiResult
                ? aiResult.answer
                : filteredArticles[0]
                  ? `${filteredArticles[0].summary} [1] ${filteredArticles[0].takeaways[0] || ''} [2]`
                  : `Đang tổng hợp tri thức liên quan tới "${query}" từ các không gian iWiki được cấp quyền cho bạn.`}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 8, borderLeft: '1px solid var(--border-subtle)', paddingLeft: 18 }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)' }}>
              Nguồn tham khảo ({Math.max(1, Math.min(3, filteredArticles.length))} nguồn)
            </span>
            {filteredArticles.slice(0, 2).map((src, idx) => (
              <button
                key={src.id}
                type="button"
                className="iw-cite-chip"
                onClick={() => openArticle(src)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', fontSize: 11, color: 'var(--text-tertiary)' }}>
                  <span>[{idx + 1}] {src.spaceLabel}</span>
                  <strong style={{ color: 'var(--success-fg)' }}>{94 - idx * 8}%</strong>
                </div>
                <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-strong)', textAlign: 'left', lineHeight: 1.35 }}>
                  {src.title}
                </span>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Authentic Space Sub-Folders Grid (3x2 on Space pages!) */}
      {space && SPACE_FOLDERS[space] && !query.trim() && (
        <section className="iw-folders-grid" aria-label="Thư mục trong không gian tri thức">
          {SPACE_FOLDERS[space].map((f) => (
            <button
              key={f.name}
              type="button"
              className="iw-folder-card"
              onClick={() => setQuery(f.name.split(' ')[0])}
            >
              <Folder size={20} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  {f.name} <ArrowRight size={12.5} style={{ color: 'var(--text-tertiary)' }} />
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>{f.desc}</div>
              </div>
            </button>
          ))}
        </section>
      )}

      {filteredArticles.length === 0 ? (
        <div className="card empty-state">
          Không tìm thấy bài viết khớp "{query}". Bấm <strong>Tóm tắt AI</strong> để hỏi trực tiếp iWiki AI nhé!
        </div>
      ) : (
        <>
          {/* 2. SIGNATURE GOOGLE WORKSPACE BLOG ASYMMETRIC HERO FEATURE STORY */}
          {heroArticle && (
            <article className="iw-hero-story" onClick={() => openArticle(heroArticle)}>
              <EditorialCoverArt variant={heroArticle.cover} large />

              <div className="iw-hero-story-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span className="iw-cat-tag" style={{ color: TOPIC_COLOR[heroArticle.topic].fg }}>
                    {heroArticle.topic}
                  </span>
                  {heroArticle.relevanceLabel && (
                    <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                      · {heroArticle.relevanceLabel}
                    </span>
                  )}
                </div>

                <h2 className="iw-hero-headline">{heroArticle.title}</h2>
                <p className="iw-hero-excerpt">{heroArticle.summary}</p>

                <div className="iw-hero-meta-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', fontSize: 12.5, color: 'var(--text-tertiary)' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-secondary)' }}>{heroArticle.author}</span>
                    <span>·</span>
                    <span>{heroArticle.readMinutes} phút đọc</span>
                    <span>·</span>
                    <span>{heroArticle.updatedAt}</span>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <button
                      type="button"
                      className={`iw-bookmark-btn ${savedIds.includes(heroArticle.id) ? 'saved' : ''}`}
                      title={savedIds.includes(heroArticle.id) ? 'Đã lưu' : 'Lưu để đọc sau'}
                      onClick={(e) => toggleSave(heroArticle.id, heroArticle.title, e)}
                    >
                      <Bookmark size={14} fill={savedIds.includes(heroArticle.id) ? 'currentColor' : 'none'} />
                    </button>
                    <span className="iw-read-link">
                      Đọc bài viết <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* 3. "ĐỀ XUẤT HÀNG ĐẦU CHO BẠN" — 3-COLUMN GOOGLE BLOG STORY GRID */}
          {featuredRow.length > 0 && (
            <section className="iw-section">
              <div className="iw-section-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <h2 className="iw-section-title">
                    {selectedTopic === 'Tất cả' ? `Đề xuất nổi bật cho ${firstName}` : `Nổi bật · ${selectedTopic}`}
                  </h2>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ color: 'var(--brand-primary-fg)' }}
                  onClick={() => navigate('/iwiki/saved')}
                >
                  <Bookmark size={13} /> Đã lưu ({savedIds.length})
                </button>
              </div>

              <div className="iw-grid-3">
                {featuredRow.map((doc) => {
                  const isSaved = savedIds.includes(doc.id);
                  return (
                    <article key={doc.id} className="iw-story-card" onClick={() => openArticle(doc)}>
                      <EditorialCoverArt variant={doc.cover} />
                      <div className="iw-story-body">
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                          <span className="iw-cat-tag" style={{ color: TOPIC_COLOR[doc.topic].fg }}>
                            {doc.topic}
                          </span>
                          <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={11} /> {doc.readMinutes}p
                          </span>
                        </div>
                        <h3 className="iw-story-title">{doc.title}</h3>
                        <p className="iw-story-excerpt">{doc.summary}</p>
                        <div className="iw-story-meta">
                          <span>{doc.author} · {doc.spaceLabel}</span>
                          <button
                            type="button"
                            className={`iw-bookmark-btn ${isSaved ? 'saved' : ''}`}
                            title={isSaved ? 'Đã lưu' : 'Lưu bài viết'}
                            onClick={(e) => toggleSave(doc.id, doc.title, e)}
                          >
                            <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}

          {/* 4. CHRONOLOGICAL LATEST STORIES + TRENDING READS (Google Workspace Blog Rhythm) */}
          {latestRows.length > 0 && (
            <section className="iw-section">
              <div className="iw-section-head">
                <h2 className="iw-section-title">Cập nhật mới nhất trên iWiki</h2>
                <span style={{ fontSize: 12.5, color: 'var(--text-tertiary)', display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <TrendingUp size={13} /> Sắp xếp theo mức độ liên quan & cập nhật
                </span>
              </div>

              <div className="iw-latest-list">
                {latestRows.map((doc) => {
                  const isSaved = savedIds.includes(doc.id);
                  return (
                    <article key={doc.id} className="iw-latest-row" onClick={() => openArticle(doc)}>
                      <div style={{ flex: 1, minWidth: 0 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4, flexWrap: 'wrap' }}>
                          <span className="iw-cat-tag" style={{ color: TOPIC_COLOR[doc.topic].fg }}>
                            {doc.topic}
                          </span>
                          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{doc.spaceLabel}</span>
                          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>· {doc.updatedAt}</span>
                        </div>
                        <h3 className="iw-latest-title">{doc.title}</h3>
                        <p className="iw-latest-excerpt">{doc.summary}</p>
                        <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 6 }}>
                          {doc.author} · {doc.readMinutes} phút đọc
                        </div>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                        <button
                          type="button"
                          className={`iw-bookmark-btn ${isSaved ? 'saved' : ''}`}
                          title={isSaved ? 'Đã lưu' : 'Lưu bài viết'}
                          onClick={(e) => toggleSave(doc.id, doc.title, e)}
                        >
                          <Bookmark size={14} fill={isSaved ? 'currentColor' : 'none'} />
                        </button>
                        <span className="iw-read-link">
                          Đọc <ArrowRight size={13} />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </>
      )}

      {/* 5. CLEAN GOOGLE BLOG CLOSING CONTRIBUTOR BANNER */}
      <section className="iw-closing-banner">
        <div style={{ maxWidth: 540 }}>
          <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-primary-fg)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: 6 }}>
            Cộng đồng tri thức iKame
          </div>
          <h2 className="iw-section-title" style={{ fontSize: 21 }}>
            Đừng để kiến thức của bạn ngừng cháy
          </h2>
          <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
            Đó chính là kho báu mà đồng nghiệp đang tìm kiếm. Viết lại hôm nay để ngày mai không ai phải "mò kim đáy bể" nữa.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <button type="button" className="m3-cta-primary" onClick={() => setWriteOpen(true)}>
            <PenLine size={15} /> Chia sẻ bí kíp ngay
          </button>
          <button type="button" className="m3-cta-tonal" onClick={() => navigate('/iwiki/ai')}>
            <Sparkles size={15} /> Hỏi iWiki AI
          </button>
        </div>
      </section>

      {/* IMMERSIVE EDITORIAL READER MODAL WITH 5 IWIKI READING THEMES */}
      <Modal
        open={Boolean(readingDoc)}
        onClose={() => setReadingDoc(null)}
        title={readingDoc?.title || ''}
        subtitle={
          readingDoc
            ? `${readingDoc.author} (${readingDoc.authorRole}) · ${readingDoc.readMinutes} phút đọc · Cập nhật ${readingDoc.updatedAt}`
            : ''
        }
        maxWidth={720}
        footer={
          readingDoc ? (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => {
                  const title = readingDoc.title;
                  setReadingDoc(null);
                  openAiWithPrompt(`Tóm tắt những điểm quan trọng nhất từ bài viết "${title}"`);
                }}
              >
                <Sparkles size={13} /> Hỏi iWiki AI về bài này
              </button>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => pushToast({ title: 'Đã sao chép đường dẫn bài viết', tone: 'info' })}
                >
                  <Link2 size={13} /> Copy link
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={(e) => toggleSave(readingDoc.id, readingDoc.title, e)}
                >
                  <Bookmark size={13} fill={savedIds.includes(readingDoc.id) ? 'currentColor' : 'none'} />
                  {savedIds.includes(readingDoc.id) ? 'Đã lưu' : 'Lưu bài'}
                </button>
                <button type="button" className="btn btn-primary btn-sm" onClick={() => setReadingDoc(null)}>
                  Đóng
                </button>
              </div>
            </div>
          ) : undefined
        }
      >
        {readingDoc && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {/* 5 Authentic iWiki Reading Surface Swatches (Sáng / Paper / Sepia / Dawn / Tối) */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <span className="iw-cat-tag" style={{ color: TOPIC_COLOR[readingDoc.topic].fg }}>
                {readingDoc.topic} · {readingDoc.spaceLabel}
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', marginRight: 2 }}>Nền đọc:</span>
                {READING_THEMES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setReadingTheme(t.id)}
                    title={`Chế độ đọc ${t.label}`}
                    style={{
                      height: 24,
                      padding: '0 9px',
                      borderRadius: 'var(--r-full)',
                      background: t.bg,
                      color: t.fg,
                      border: `1.5px solid ${readingTheme === t.id ? '#1A73E8' : t.border}`,
                      fontSize: 11,
                      fontWeight: 600,
                    }}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Paper Reading Surface */}
            <div
              style={{
                padding: '22px 24px',
                borderRadius: 18,
                background: activeReaderTheme.bg,
                color: activeReaderTheme.fg,
                border: `1px solid ${activeReaderTheme.border}`,
                display: 'flex',
                flexDirection: 'column',
                gap: 14,
                transition: 'background 200ms ease, color 200ms ease',
              }}
            >
              <p style={{ margin: 0, fontSize: 15, fontWeight: 600, lineHeight: 1.65 }}>
                {readingDoc.summary}
              </p>

              {/* Key Takeaways Box */}
              <div
                style={{
                  padding: '13px 16px',
                  borderRadius: 12,
                  background: readingTheme === 'dark' ? 'rgba(255,255,255,0.06)' : 'rgba(26, 115, 232, 0.06)',
                  borderLeft: '3px solid #1A73E8',
                }}
              >
                <div style={{ fontSize: 11.5, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6, color: readingTheme === 'dark' ? '#93C5FD' : '#1967D2' }}>
                  Tóm tắt ý chính (Đọc nhanh 15 giây)
                </div>
                <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 13.5, lineHeight: 1.55 }}>
                  {readingDoc.takeaways.map((tk, idx) => (
                    <li key={idx}>{tk}</li>
                  ))}
                </ul>
              </div>

              {readingDoc.body.map((para, i) => (
                <p key={i} style={{ margin: 0, fontSize: 14.5, lineHeight: 1.75, opacity: 0.92 }}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        )}
      </Modal>

      {/* SHARE KNOWLEDGE MODAL */}
      <Modal
        open={writeOpen}
        onClose={() => setWriteOpen(false)}
        title="Chia sẻ bài viết lên iWiki"
        subtitle="Bài viết mới sẽ xuất hiện ngay trong không gian tri thức và hỗ trợ tìm kiếm qua iWiki AI"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setWriteOpen(false)}>Huỷ</button>
            <button type="submit" form="wiki-create-form" className="btn btn-primary">Xuất bản ngay</button>
          </>
        }
      >
        <form id="wiki-create-form" onSubmit={handlePublishDraft} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label className="field-label">Tiêu đề tài liệu *</label>
            <input
              className="input"
              required
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              placeholder="VD: Checklist review thiết kế Material 3 tại iKame"
            />
          </div>
          <div>
            <label className="field-label">Chủ đề</label>
            <select
              className="select"
              value={draftTopic}
              onChange={(e) => setDraftTopic(e.target.value as WikiTopic)}
            >
              <option value="AI & Công nghệ">AI & Công nghệ</option>
              <option value="EKS & OKR">EKS & OKR</option>
              <option value="Chính sách">Chính sách</option>
              <option value="Văn hóa & Hội nhập">Văn hóa & Hội nhập</option>
              <option value="Sản phẩm & Vận hành">Sản phẩm & Vận hành</option>
            </select>
          </div>
          <div>
            <label className="field-label">Tóm tắt & nội dung chính *</label>
            <textarea
              className="textarea"
              rows={4}
              required
              value={draftSummary}
              onChange={(e) => setDraftSummary(e.target.value)}
              placeholder="Viết hướng dẫn ngắn gọn, rõ ràng để đồng nghiệp dễ tra cứu..."
            />
          </div>
        </form>
      </Modal>
    </div>
  );
};
