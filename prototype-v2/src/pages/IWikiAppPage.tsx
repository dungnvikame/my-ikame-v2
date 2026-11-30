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
    title: 'Chính sách Bảo mật IT (06/11/2026): FortiClient VPN, 2FA & Nguyên tắc dùng AI',
    author: 'Sang Trần',
    authorRole: 'IT Team · Technology',
    topic: 'AI & Công nghệ',
    space: 'technology',
    spaceLabel: 'Technology',
    readMinutes: 4,
    updatedAt: '06/11/2026',
    cover: 'ai-mcp',
    summary:
      'Quy định bắt buộc từ IT Team về truy cập nội bộ từ xa bằng FortiClient VPN, xác thực 2FA, báo sự cố và bảo vệ dữ liệu nhạy cảm khi sử dụng công cụ AI.',
    takeaways: [
      'Truy cập hệ thống nội bộ từ xa chỉ được dùng FortiClient VPN do IT cấp; không tự cài Tailscale/AnyDesk tự phát.',
      'Mọi trường hợp ngoại lệ bắt buộc tạo ticket trên IT Platform (it.ikameglobal.com) ghi rõ lý do và thời hạn.',
      'Không dán API key, secret token, private key, mật khẩu, file .env hoặc PII vào AI; luôn xóa/mock trước khi gửi.',
    ],
    body: [
      'Theo thông báo bảo mật IT khẩn cấp ngày 06/11/2026 trên #ikame-global, toàn bộ iKamer khi truy cập hệ thống nội bộ từ xa chỉ sử dụng FortiClient VPN do IT Team cấp phát. Các phần mềm remote desktop hoặc mạng riêng ảo tự phát (như Tailscale, AnyDesk...) không được phép sử dụng nếu chưa có phê duyệt ngoại lệ.',
      'Khi sử dụng các công cụ AI trong công việc, tuyệt đối không dán API key, secret token, private key, mật khẩu, file .env hoặc dữ liệu cá nhân nhạy cảm (PII). Hãy xóa bỏ hoặc thay thế bằng dữ liệu giả lập (mock) trước khi gửi và ưu tiên tài khoản do công ty cấp.',
      'Từ ngày 15/09/2026, mọi yêu cầu hỗ trợ IT mới (VPN, thiết bị, tài khoản, license, ngoại lệ bảo mật) đều tạo trực tiếp tại IT Platform (it.ikameglobal.com) thay vì Asana. Đầu mối hỗ trợ: Sang Trần (sangtvn@ikameglobal.com) và Thanh Chung.',
    ],
    recommendedFor: ['ikamer', 'manager'],
    trending: true,
    relevanceLabel: 'Thông báo bảo mật IT 06/11',
  },
  {
    id: 'w-eks-mgr',
    title: 'Những điều iKamer cần biết về Performance Checkpoint & Feedback 360 (EARN)',
    author: 'Đỗ Ngọc Anh',
    authorRole: 'P&OD · Đầu mối Checkpoint (anhdn@ikameglobal.com)',
    topic: 'EKS & OKR',
    space: 'pod',
    spaceLabel: 'P&OD · Chính sách',
    readMinutes: 5,
    updatedAt: '18/06/2026',
    cover: 'eks-manager',
    summary:
      'Cẩm nang đầy đủ về quy trình Performance Checkpoint 5 bước (tháng 6 & tháng 12), công thức Rating 70% iKameWHAT + 30% iKameHOW, AI Nhận xét và mẫu Feedback 360 EARN.',
    takeaways: [
      '5 bước chuẩn: P&OD kích hoạt → Tự đánh giá (có AI Nhận xét) → Feedback 360 → Gặp 1:1 Manager → Hội đồng Review Rating & chốt.',
      'Thang đánh giá 1–5 sao dựa trên 70% iKameWHAT (kết quả & tác động) + 30% iKameHOW (cách làm việc & 6 giá trị cốt lõi); đạt 4–5 sao yêu cầu iKameHOW ≥ 3.',
      'Feedback 360 ẩn danh từ người trực tiếp phối hợp theo mẫu EARN: Bối cảnh · Hành động quan sát được · Tác động · Hướng thay đổi/phát huy.',
    ],
    body: [
      'Performance Checkpoint tại iKame thường diễn ra hai kỳ mỗi năm vào tháng 6 (H1) và tháng 12 (H2). Ở kỳ H1.2026 (18/06–16/07/2026), phạm vi áp dụng cho iKamer ký hợp đồng chính thức từ 28/02/2026 trở về trước.',
      'Trong bước Tự đánh giá, iKamer mô tả kết quả, dẫn chứng, nỗ lực và bài học để Manager có căn cứ đánh giá. Tính năng AI Nhận xét trên iGoal giúp phát hiện thông tin còn thiếu và gợi ý cải thiện, trong đó nhân sự chịu trách nhiệm nội dung cuối cùng.',
      'Kết quả Rating theo thang 1–5 sao được tính từ iKameWHAT (70%) và iKameHOW (30%), sau đó hiệu chỉnh với Hội đồng Review Rating và chốt kết quả. Đầu mối nghiệp vụ: Đỗ Ngọc Anh (anhdn@ikameglobal.com); hỗ trợ công cụ: Lê Đăng Hoàng Đạt.',
    ],
    recommendedFor: ['manager', 'ikamer'],
    trending: true,
    relevanceLabel: 'Cẩm nang Checkpoint chuẩn',
  },
  {
    id: 'w-onboarding',
    title: 'Checklist Newbie 4 bước, Orientation Training & 6 Giá trị cốt lõi iKame',
    author: 'Lê Bảo Ngọc',
    authorRole: 'COM × P&OD Onboarding',
    topic: 'Văn hóa & Hội nhập',
    space: 'my-ikame',
    spaceLabel: 'My iKame',
    readMinutes: 4,
    updatedAt: '24/11/2026',
    cover: 'onboarding',
    summary:
      'Lộ trình hội nhập 4 bước từ Checklist Newbie, khoá Orientation 4 phần + quiz, buổi kết nối iKame Unlocked và 6 Giá trị cốt lõi của văn hoá iKame.',
    takeaways: [
      '4 bước Checklist Newbie: (1) Kết nối team & công ty → (2) Kết nối công việc & công cụ → (3) Thể hiện năng lực → (4) Hòa nhập & phát triển tự chủ.',
      'Khóa Orientation gồm 4 phần (Công ty · Đãi ngộ · Quy trình/Chính sách · Truyền thông/Văn hóa) kèm bài quiz và buổi iKame Unlocked.',
      '6 Giá trị cốt lõi: Ngọn lửa chung · Tôn trọng · Nghĩ lớn · Trao quyền - Tự chủ · Sáng tạo - Cải tiến - Đổi mới · Khát khao Nâng tầm.',
    ],
    body: [
      'Checklist Newbie trên iWiki thiết kế lộ trình hội nhập rõ ràng qua 4 bước: (1) Kết nối với team và công ty, làm quen đồng nghiệp và bắt đầu công việc sớm; (2) Kết nối với công việc, nắm kỳ vọng, mục tiêu, công cụ, trao đổi với Manager/Mentor và chủ động xin phản hồi.',
      '(3) Thể hiện năng lực qua việc thử thách, cải tiến và tạo kết quả cụ thể; (4) Hòa nhập và phát triển, làm việc tự chủ, tạo dấu ấn đầu tiên và tìm cơ hội phát triển dài hạn.',
      'Song song đó, mọi thành viên mới tham gia khoá Orientation 4 phần (kèm quiz) và buổi kết nối iKame Unlocked để thẩm thấu 6 Giá trị cốt lõi của đại gia đình iKame.',
    ],
    recommendedFor: ['ikamer_new', 'com_admin'],
    trending: true,
    relevanceLabel: 'Checklist Newbie chuẩn',
  },
  {
    id: 'w-leave-policy',
    title: 'Giờ làm việc, Chấm công iCheck, Ngày phép & Hệ thống Phúc lợi iKame',
    author: 'Thảo Nguyễn',
    authorRole: 'P&OD · C&B (thaontp@ikameglobal.com)',
    topic: 'Chính sách',
    space: 'pod',
    spaceLabel: 'P&OD · Chính sách',
    readMinutes: 4,
    updatedAt: '05/11/2026',
    cover: 'leave-policy',
    summary:
      'Tổng hợp giờ làm việc 08:30–18:00, chấm công iCheck & chốt công tháng, quy định phép năm 12 ngày (+1 ngày/2 năm), nghỉ việc riêng và hệ thống phúc lợi iKame.',
    takeaways: [
      'Giờ làm việc: Thứ 2–Thứ 6, 08:30–12:00 & 13:30–18:00 (nghỉ trưa 12:00–13:30). Đi muộn hoặc nghỉ trên 2 giờ/ngày tính nghỉ nửa ngày.',
      'Phép năm: đủ 12 tháng có 12 ngày hưởng nguyên lương, mỗi 2 năm cộng thêm 1 ngày, thử việc tối đa 2 ngày, phép dư dùng đến hết Quý I năm sau.',
      'Phúc lợi: trợ cấp ăn trưa 1.000.000đ/tháng, bảo hiểm sức khỏe 2026 đã gia hạn & tăng mức chi trả ngoại trú, khám sức khỏe định kỳ, du lịch (100% chính thức / 50% thử việc & Intern).',
    ],
    body: [
      'Chấm công thực hiện khi bắt đầu ngày làm việc qua iCheck (icheck.ikameglobal.com) hoặc Mobile iKame bằng mạng nội bộ tại công ty. Trên iCheck, nhân sự có thể kiểm tra ngày thiếu công và nguyên nhân, tạo đề xuất Quên chấm công (tự chọn ngày), đăng ký nhiều trạng thái trong cùng một ngày và để Manager phê duyệt nhanh qua Slack.',
      'Hàng tháng, nhân sự kiểm tra và chốt công theo đúng deadline từng kỳ (ví dụ công tháng 10 có hạn 10h ngày 05/11/2026; quá hạn công ty mặc định nhân sự chấp nhận kết quả chấm công để tính lương). Nghỉ việc riêng hưởng lương: bản thân kết hôn 4 ngày, con kết hôn 2 ngày, thân nhân qua đời 3 ngày. Nghỉ từ 5 ngày gửi email trước 2 tuần; khẩn cấp gọi cấp trên trước 08:00.',
      'Về phúc lợi, Bảo hiểm sức khỏe iKame 2026 đã được gia hạn và tăng mức chi trả ngoại trú (thông tin đăng ký người thân gửi qua email). Ngoài ra gồm trợ cấp ăn trưa 1.000.000đ/tháng, khám sức khỏe định kỳ, quà Tết/Sinh nhật/Trung thu, ăn chiều kết hợp iKame Connect và du lịch công ty.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new', 'manager', 'com_admin'],
    trending: true,
    relevanceLabel: 'Tra cứu nhiều nhất',
  },
  {
    id: 'w-okr-cfr',
    title: 'iGoal – Sổ tay iKamer: My EKS 3 nhóm, Trọng số 100/100 & 4 loại báo cáo',
    author: 'Dũng Nguyễn Việt',
    authorRole: 'BM Platform · Sản phẩm iGoal',
    topic: 'EKS & OKR',
    space: 'my-ikame',
    spaceLabel: 'My iKame',
    readMinutes: 5,
    updatedAt: '05/11/2026',
    cover: 'okr-cfr',
    summary:
      'Hướng dẫn thao tác trên phiên bản iGoal nâng cấp (04/11/2026): tạo My EKS theo 3 nhóm, phân bổ trọng số KS 100/100, viết 4 loại báo cáo và gửi Check-in kèm minh chứng.',
    takeaways: [
      '3 nhóm EKS chuẩn: Grow Your Team (mục tiêu team/công ty) · Grow Yourself (phát triển bản thân) · Grow iKame (nền tảng tổ chức).',
      'Tổng trọng số các Key Success (KS) bằng 100/100; có luồng tạo riêng cho EKS onboarding và EKS chính thức.',
      '4 loại báo cáo: Báo cáo tuần, Báo cáo tức thời, Báo cáo cuộc họp, Báo cáo check-in — hỗ trợ lưu nháp và gửi tới cá nhân/đơn vị/dự án.',
    ],
    body: [
      'Phiên bản iGoal nâng cấp hoàn tất ngày 04/11/2026 và chính thức sử dụng từ 05/11 tại igoal.ikameglobal.com. Chu kỳ EKS tiêu chuẩn kéo dài 6 tháng, có thể rà soát sau 3 tháng, khuyến nghị catch-up 1:1 mỗi 2 tuần và thực hiện Check-in mỗi tháng.',
      'Khi cập nhật Báo cáo Check-in cá nhân hoặc team, iKamer ghi rõ 4 thành phần: (1) Kết quả đạt được & minh chứng, (2) Vướng mắc/đề xuất hỗ trợ, (3) Việc tiếp theo và (4) Thời hạn hoàn thành.',
    ],
    recommendedFor: ['ikamer', 'manager'],
    relevanceLabel: 'Sổ tay iGoal 11/2026',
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
    title: 'Quy định thanh toán chi phí qua iFinance & Quy trình phối hợp Legal – BUs',
    author: 'Thảo Nguyễn',
    authorRole: 'Finance & Accounting (thaontp@ikameglobal.com)',
    topic: 'Sản phẩm & Vận hành',
    space: 'finance',
    spaceLabel: 'Finance & Accounting',
    readMinutes: 4,
    updatedAt: '13/11/2026',
    cover: 'finance-guide',
    summary:
      'Hướng dẫn tạo và xử lý đề nghị thanh toán chi phí trên iFinance (ra mắt 13/11/2026 tại ifinance.ikameglobal.com/expense-requests) cùng quy trình phối hợp Legal & BUs.',
    takeaways: [
      'Tạo đề nghị thanh toán chi phí trực tiếp trên iFinance: https://ifinance.ikameglobal.com/expense-requests.',
      'Tuân thủ đầy đủ chứng từ và quy trình phê duyệt của bộ phận Finance & Accounting.',
      'Với các yêu cầu liên quan hợp đồng/tuân thủ, phối hợp theo quy trình Legal & BUs (đầu mối Ngân Phạm) để giảm rủi ro pháp lý.',
    ],
    body: [
      'Ngày 13/11/2026, phiên bản iFinance nâng cấp chính thức ra mắt giúp các team khởi tạo và theo dõi đề nghị thanh toán chi phí nhanh gọn và minh bạch hơn theo chuẩn Finance & Accounting.',
      'Đối với các nghiệp vụ cần rà soát hợp đồng, điều khoản đối tác hoặc tuân thủ sản phẩm, các BU gửi yêu cầu theo Quy trình phối hợp Legal & BUs để được hỗ trợ kịp thời.',
    ],
    recommendedFor: ['manager', 'com_admin'],
    relevanceLabel: 'Ra mắt 13/11/2026',
  },
  {
    id: 'w-apps-launch',
    title: 'Hướng dẫn Văn phòng PeakView (Tầng 9, 10, 19) & Quy định Lost & Found',
    author: 'Mai Phạm Thùy',
    authorRole: 'Admin & Office Ops (maipt@ikameglobal.com)',
    topic: 'Sản phẩm & Vận hành',
    space: 'my-ikame',
    spaceLabel: 'My iKame',
    readMinutes: 3,
    updatedAt: '21/08/2026',
    cover: 'games-ops',
    summary:
      'Bản đồ tiện ích PeakView (tầng 9 có Creative Space & sân khấu, tầng 10 có thư viện & iKame Games, tầng 19 mở rộng) cùng quy định văn phòng và quy trình báo thất lạc đồ.',
    takeaways: [
      'Tầng 9 PeakView: 2 phòng họp (gồm Creative Space), sân khấu tầng 9, khu pantry & tiện ích chung; tầng 10 có thư viện & khu iKame Games; tầng 19 công bố tháng 04/2026.',
      'Không tự ý lấy/di chuyển tài sản người khác; dép công ty chỉ dùng trong văn phòng; không để giày dép cá nhân tại tủ dép công ty hoặc kệ khách.',
      'Admin & Cleaning thu gom đồ để quên hàng ngày; báo thất lạc qua form Asana Lost & Found, phản hồi dự kiến 1–2 ngày làm việc.',
    ],
    body: [
      'Quy định văn phòng cập nhật ngày 21/08/2026 nhằm giữ không gian PeakView luôn ngăn nắp, an toàn và tôn trọng tài sản chung: luôn kiểm tra đồ cá nhân trước khi rời khỏi pantry, phòng họp hay khu ăn uống.',
      'Khi phát hiện thất lạc đồ dùng cá nhân, iKamer điền form Asana báo thất lạc kèm mô tả chi tiết để đội ngũ Admin & Cleaning kiểm tra kho đồ để quên và phản hồi trong 1–2 ngày làm việc.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new'],
    relevanceLabel: 'Quy định PeakView 21/08',
  },
  {
    id: 'w-idp-career',
    title: 'Learning Pioneer 2026 & Chuỗi Learn & Share Làm chủ AI (09 & 11/12)',
    author: 'Trang Đinh',
    authorRole: 'Learning & Development (trangdth@ikameglobal.com)',
    topic: 'EKS & OKR',
    space: 'pod',
    spaceLabel: 'P&OD · Learning',
    readMinutes: 4,
    updatedAt: '26/11/2026',
    cover: 'eks-manager',
    summary:
      'Cơ chế ghi nhận & thưởng Learning Pioneer 2026 (120 điểm = 500.000đ · 200 điểm = 5.000.000đ) và lịch chương trình Learn & Share Làm chủ AI tháng 12/2026.',
    takeaways: [
      'Learning Pioneer 2026 ghi nhận mọi hoạt động training, sharing, mentoring, đúc kết và lan tỏa tri thức trên Learning Board.',
      'Mốc thưởng theo thông báo tháng 10: đạt 120 điểm nhận quà trị giá 500.000đ; đạt 200 điểm nhận quà trị giá 5.000.000đ.',
      'Learn & Share 2026 – Làm chủ AI: dự kiến 09 & 11/12/2026 (09:30–12:00, offline) cùng chuyên gia AI team Tech (AI Mindset, Claude Project, Skill, Connector · 30% thực hành).',
    ],
    body: [
      'Chương trình Learning Pioneer 2026 khuyến khích mỗi iKamer không chỉ học hỏi cho bản thân mà còn chủ động chia sẻ, làm Mentor/Trainer và đóng góp tri thức cho cộng đồng nội bộ. Điểm tích lũy được cập nhật minh bạch trên Learning Board và vinh danh tại Mentor’s Day.',
      'Tiếp nối tinh thần đó, chương trình Learn & Share 2026 – "Làm chủ AI: Từ tư duy đến thực chiến" dự kiến diễn ra vào 09 và 11/12/2026 (09:30–12:00, offline) dành cho toàn thể iKamer với 30% thời lượng thực hành trực tiếp.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new', 'manager'],
    trending: true,
    relevanceLabel: 'Mở đăng ký tháng 12',
  },
  {
    id: 'w-mobility',
    title: 'Chính sách Đào tạo: Tài trợ 30%–100% học phí khóa học bên ngoài',
    author: 'Trang Đinh',
    authorRole: 'P&OD · Learning & Development',
    topic: 'Văn hóa & Hội nhập',
    space: 'pod',
    spaceLabel: 'P&OD · Chính sách',
    readMinutes: 3,
    updatedAt: '23/11/2026',
    cover: 'onboarding',
    summary:
      'Quy định tài trợ 30%–100% học phí các khóa đào tạo bên ngoài dành cho CBNV đã qua thử việc khi nội dung phù hợp IDP hoặc nhu cầu phát triển năng lực của đơn vị.',
    takeaways: [
      'Đối tượng áp dụng: CBNV đã hoàn thành giai đoạn thử việc tại iKame.',
      'Mức hỗ trợ từ 30% đến 100% học phí tùy điều kiện và mức độ gắn kết với IDP / nhu cầu năng lực của đơn vị & công ty.',
      'Quy trình xét duyệt 3 cấp: Quản lý trực tiếp → Giám đốc Khối/Đơn vị → CHRO.',
    ],
    body: [
      'Nhằm đồng hành cùng hành trình nâng tầm chuyên môn của mỗi iKamer, Chính sách Đào tạo quy định mức tài trợ từ 30% đến 100% học phí cho các khóa học bên ngoài phù hợp với kế hoạch phát triển cá nhân (IDP) hoặc định hướng năng lực của đơn vị/công ty.',
      'CBNV gửi đề xuất kèm thông tin khóa học, mục tiêu áp dụng thực tế sau đào tạo để Quản lý trực tiếp, Giám đốc Khối/Đơn vị và CHRO xem xét phê duyệt. Mọi thắc mắc liên hệ đầu mối L&D: Trang Đinh (trangdth@ikameglobal.com).',
    ],
    recommendedFor: ['ikamer', 'manager'],
    relevanceLabel: 'Quyền lợi đào tạo',
  },
  {
    id: 'w-app-kit',
    title: 'Bộ tiêu chuẩn phát triển ứng dụng Native trên My iKame (iKame App Kit)',
    author: 'Nguyễn Việt Dũng',
    authorRole: 'Product Manager · BM Platform',
    topic: 'AI & Công nghệ',
    space: 'technology',
    spaceLabel: 'Technology & AI',
    readMinutes: 5,
    updatedAt: '30/11/2026',
    cover: 'ai-mcp',
    summary:
      'Đóng gói trọn bộ quy tắc Design System, UI/UX, Codebase mẫu, AI Coding Rules và phân quyền SSO/HRIS giúp mọi cá nhân và team tại iKame xây dựng ứng dụng chạy Native ngay bên trong My iKame.',
    takeaways: [
      'Giai đoạn 1 (Quick Link): Bất kỳ app nào build bằng AI coding đều có thể đăng link lên App Hub để đồng nghiệp dùng và ghim lên Topbar trong 1 phút.',
      'Giai đoạn 2 (Native In-App): Tuân thủ 4 chuẩn của iKame App Kit để nhúng trực tiếp vào My iKame liền mạch như iCheck, iGoal, iWiki — không mở tab rời.',
      'Cung cấp sẵn Design Tokens (Cam iKame + Quiet Neutrals), React starter template và bộ rules cho AI coding tools.',
    ],
    body: [
      'Trong kỷ nguyên AI Coding, bất kỳ iKamer hay team nào cũng có thể tự xây dựng công cụ giải quyết bài toán thực tế chỉ trong vài giờ. Định hướng của My iKame là trở thành nền tảng mở để những sáng tạo này không nằm rời rạc mà có thể phục vụ rộng rãi toàn công ty.',
      'Với mô hình 2 cấp độ: ở Mức 1 (Quick Link), tác giả chỉ cần chia sẻ URL lên App Hub để kiểm chứng nhu cầu thực tế. Khi công cụ được nhiều đồng đội tin dùng, tác giả có thể nâng lên Mức 2 (Tích hợp Native) bằng bộ iKame App Kit.',
      'iKame App Kit chuẩn hoá 4 thành phần cốt lõi: (1) Design System & Theme Sáng/Tối dùng chung, (2) Quy chuẩn bố cục & điều hướng không làm lệch trải nghiệm tổng thể, (3) Codebase & AI Rules sẵn sàng sinh giao diện đúng chuẩn, và (4) Tích hợp sẵn iKame SSO & phân quyền theo HRIS.',
    ],
    recommendedFor: ['ikamer', 'ikamer_new', 'manager'],
    trending: true,
    relevanceLabel: 'Chuẩn phát triển mở rộng',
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
