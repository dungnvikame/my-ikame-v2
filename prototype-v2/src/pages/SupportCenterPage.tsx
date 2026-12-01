import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  ChevronDown,
  ChevronUp,
  ChevronsUpDown,
  Compass,
  Layers,
  Maximize2,
  Megaphone,
  Play,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Users,
  X,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { LensKey } from '../types';
import { OfficialAppGlyph } from '../lib/workspaceApps';
import {
  HOME_OVERVIEW_SHOT,
  MANAGER_OVERVIEW_SHOT,
  ONBOARDING_OVERVIEW_SHOT,
  PRODUCT_MEDIA,
  ROOM_FINDER_SHOT,
} from '../lib/productScreenshots';
import { ProductBrandId } from '../lib/productCatalog';
import { CoreAppsDock } from '../components/CoreAppsDock';
import { AboutIkameView } from '../components/AboutIkameView';
import {
  AI_SHOWCASE_CARDS,
  AiShowcaseCard,
  SUPPORT_TOPICS_DATA,
} from '../data/supportTopicsData';

const OVERVIEW_ANCHORS = [
  { id: 'ov-day', label: 'Một ngày cùng My iKame' },
  { id: 'ov-ai', label: 'Trợ lý AI' },
  { id: 'ov-journey', label: 'Hành trình & Vai trò' },
  { id: 'ov-ecosystem', label: 'Hệ sinh thái' },
  { id: 'ov-faq', label: 'Hướng dẫn & FAQ' },
];

const HERO_VALUE_PILLARS = [
  {
    value: 'Một nền tảng, xuyên suốt mọi ứng dụng',
    label: 'Kết nối mượt mà My iKame, iCheck, iGoal, iCom và iWiki trên cùng một tài khoản SSO — chuyển việc trong tích tắc, không còn mở nhiều tab rời rạc.',
  },
  {
    value: 'Cá nhân hoá theo từng vai trò',
    label: 'Dù bạn là nhân sự mới, thành viên chuyên môn, quản lý hay đội ngũ truyền thông, My iKame tự sắp xếp đúng thông tin và công cụ cần thiết.',
  },
  {
    value: 'Trợ lý AI hiểu việc, luôn chờ bạn duyệt',
    label: 'Gọi nhanh ở bất cứ đâu (Ctrl+J) để hỏi chính sách hay soạn sẵn đơn từ. AI tự rà quỹ phép, kiểm tra trùng lịch và chỉ gửi khi bạn xác nhận.',
  },
];

const BEFORE_AFTER_SHIFTS = [
  {
    before: 'Mỗi sáng phải mở 5–7 tab rời rạc, lội nhiều nhóm chat mới nắm hết thông báo quan trọng',
    after: 'Mở một trang duy nhất là nắm trọn chấm công, việc cần ưu tiên, lịch họp và tin chính thức',
  },
  {
    before: 'Phải bấm thử từng khung giờ mới biết phòng họp Peak View nào còn trống',
    after: 'Thấy ngay số phòng trống ở từng khung giờ và chọn đặt cả 8 phòng Peak View trong vài giây',
  },
  {
    before: 'Phải nhớ nhiều hệ thống và biểu mẫu riêng cho nghỉ phép, WFH, hỗ trợ IT hay thanh toán',
    after: 'Tạo và theo dõi đề xuất tập trung một chỗ — hoặc nhắn Trợ lý AI điền sẵn, kiểm tra giúp lịch trùng',
  },
];

const DAILY_MOMENTS = [
  {
    id: 'morning',
    time: '08:20 · Bắt đầu ngày làm việc',
    title: 'Một trang duy nhất để nắm trọn nhịp việc hôm nay',
    desc: 'Chấm công một chạm kèm chuỗi ngày đúng giờ ngay đầu trang, mở nhanh các biểu mẫu quen thuộc, xử lý danh sách việc ưu tiên và xem lịch họp trong ngày.',
    image: HOME_OVERVIEW_SHOT,
    caption: 'Trang chủ My iKame · Nơi bắt đầu ngày làm việc',
    to: '/home',
    cta: 'Mở Trang chủ ngay',
    tint: 'tint-warm',
  },
  {
    id: 'knowledge',
    time: '10:00 · Tra cứu tri thức tức thì',
    title: 'Hỏi iWiki AI, nhận câu trả lời kèm nguồn gốc rõ ràng',
    desc: 'Tìm nhanh chính sách P&OD, quy định bảo mật IT hay tài liệu chuyên môn theo 7 thư mục chuẩn với 3 chế độ Nhanh · Tư duy · Pro — luôn dẫn về bài viết gốc.',
    image: PRODUCT_MEDIA.iwiki.bentoImages[0],
    caption: 'iWiki AI · Trích dẫn trực tiếp từ tài liệu nội bộ iKame',
    to: '/iwiki/ai',
    cta: 'Thử iWiki AI',
    tint: 'tint-blue',
  },
  {
    id: 'room',
    time: '13:30 · Đặt phòng họp Peak View',
    title: 'Đặt phòng họp gọn gàng, không còn phải dò giờ trống',
    desc: 'Xem tình trạng cả 8 phòng họp tại tòa nhà Peak View (Tầng 9, 10, 19, 20) qua thanh khung giờ hiển thị sẵn số phòng trống hoặc chuyển sang Bảng giờ 09h–17h để chọn phòng và giờ cùng lúc.',
    image: ROOM_FINDER_SHOT,
    caption: 'Lịch & Đặt phòng họp · 8 phòng Peak View kèm Bảng giờ 09h–17h',
    to: '/calendar?action=book-room',
    cta: 'Thử đặt phòng ngay',
    tint: 'tint-green',
  },
  {
    id: 'goals',
    time: '15:00 · Bám sát mục tiêu công việc',
    title: 'Cập nhật My EKS đều đặn, báo cáo nhẹ nhàng và có căn cứ',
    desc: 'Theo dõi My EKS theo 3 nhóm (Grow Your Team · Grow Yourself · Grow iKame), ghi nhận kết quả qua 4 loại báo cáo để kỳ Checkpoint 5 bước luôn rõ ràng, công bằng.',
    image: PRODUCT_MEDIA.igoal.heroImage,
    caption: 'iGoal · My EKS 3 nhóm & Báo cáo tiến độ đồng bộ',
    to: '/igoal/my-eks',
    cta: 'Xem My EKS',
    tint: 'tint-warm',
  },
  {
    id: 'culture',
    time: '17:00 · Gắn kết cộng đồng iKame',
    title: 'Không bỏ lỡ tin quan trọng, gửi lời cảm ơn mỗi ngày',
    desc: 'Đọc và xác nhận các thông báo chính thức từ COM, gửi Kudos ghi nhận đồng đội, đăng ký sự kiện Learn & Share và tham gia sinh hoạt cùng 6 câu lạc bộ trên iCom.',
    image: PRODUCT_MEDIA.icom.heroImage,
    caption: 'iCom · Bản tin chính thức, Kudos & Đời sống iKamers',
    to: '/icom/feed',
    cta: 'Khám phá iCom',
    tint: 'tint-neutral',
  },
];

const AI_TRUST_PILLARS = [
  {
    title: 'Hiển thị rõ từng bước & có thể dừng ngay',
    desc: 'Luôn cho bạn thấy AI đang tra cứu nguồn nào (iCheck, iGoal, iWiki, Calendar) và cho phép bấm Dừng bất cứ lúc nào.',
  },
  {
    title: 'Tự kiểm tra trước khi tạo đơn',
    desc: 'Tự tính số ngày phép còn lại, báo trước nếu trùng lịch họp và nhắc đúng quy định nội bộ trước khi bạn xác nhận.',
  },
  {
    title: 'Bạn luôn giữ quyền quyết định',
    desc: 'AI không bao giờ tự ý gửi đơn thay bạn. Sau khi duyệt luôn có biên nhận, đường dẫn tới ứng dụng gốc và nút Thu hồi nhanh.',
  },
];

const ROLE_LENSES_OVERVIEW: {
  lens: LensKey;
  title: string;
  tag: string;
  question: string;
  highlight: string;
  to: string;
  icon: typeof Users;
}[] = [
  {
    lens: 'ikamer',
    title: 'iKamer',
    tag: 'Mặc định',
    question: '“Hôm nay mình cần làm gì, có tin gì đáng chú ý?”',
    highlight: 'Chấm công một chạm, danh sách việc cần ưu tiên, đề xuất tập trung, đặt phòng Peak View và Trợ lý AI.',
    to: '/home',
    icon: UserCheck,
  },
  {
    lens: 'ikamer_new',
    title: 'Thành viên mới (<60 ngày)',
    tag: 'Tự động bật',
    question: '“Trong 60 ngày đầu mình cần làm những gì tiếp theo?”',
    highlight: 'Hành trình hội nhập 60 ngày (4 chặng · 12 bước), kết nối Buddy, cẩm nang người mới và mục tiêu thử việc.',
    to: '/onboarding',
    icon: Compass,
  },
  {
    lens: 'manager',
    title: 'Quản lý (Manager)',
    tag: 'Đồng hành đội ngũ',
    question: '“Đội ngũ đang cần mình hỗ trợ hay duyệt những gì?”',
    highlight: 'Theo dõi nhịp làm việc của team, nhận gợi ý quan tâm sớm (không giám sát), Hồ sơ 360° cho buổi 1:1 và duyệt đơn tập trung.',
    to: '/manager/overview',
    icon: Users,
  },
  {
    lens: 'com_admin',
    title: 'Truyền thông (COM)',
    tag: 'Vận hành nội bộ',
    question: '“Thông báo chính thức đã đến đủ mọi người chưa?”',
    highlight: 'Theo dõi tỷ lệ đọc và xác nhận thông báo bắt buộc (mục tiêu ≥95%), tổ chức Sự kiện và vận hành 6 Câu lạc bộ.',
    to: '/icom/admin',
    icon: Megaphone,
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
    title: '60 ngày đầu tiên rõ ràng, ấm áp và không còn bỡ ngỡ',
    desc: 'Thành viên mới được đồng hành trọn vẹn qua Hành trình 60 ngày với 4 chặng rõ ràng (Welcome Pack → Hoà nhập → Vững vàng → Chính thức), có Buddy kề bên, cẩm nang sẵn sàng và mục tiêu thử việc minh bạch.',
    stat: '80% quyết định gắn bó hình thành trong 90 ngày đầu · Quản lý đồng hành giúp tăng 3,4× hiệu quả hội nhập',
    bullets: [
      'Thiết bị và tài khoản qua ITPlatform sẵn sàng ngay từ ngày đầu đi làm',
      '12 bước hội nhập gắn trực tiếp các tài liệu hướng dẫn chuẩn trên iWiki',
      'Huy hiệu cột mốc 30/60 ngày, khảo sát cảm nhận ẩn danh và nhắn Buddy chỉ với một chạm',
    ],
    image: ONBOARDING_OVERVIEW_SHOT,
    caption: 'Hành trình 60 ngày · 4 chặng rõ ràng, Buddy đồng hành & Cẩm nang người mới',
    cta: 'Trải nghiệm Hành trình 60 ngày',
    to: '/onboarding',
    lensTarget: 'ikamer_new',
  },
  {
    id: 'daily',
    num: '02',
    shortLabel: 'Công việc hằng ngày',
    title: 'Gọn nhẹ mọi thao tác lặp lại mỗi ngày',
    desc: 'Chấm công iCheck một chạm, gửi đơn nghỉ phép/WFH/đi muộn, xem đồng đội đang làm việc ở văn phòng hay từ xa và đặt 8 phòng họp Peak View trên cùng một không gian.',
    stat: 'Thay thế 5–7 tab rời rạc mỗi sáng bằng một trải nghiệm liền mạch duy nhất',
    bullets: [
      'Chấm công một chạm và giữ chuỗi đi làm đúng giờ ngay tại Trang chủ',
      'Thanh Thao tác nhanh tuỳ chỉnh giúp mở thẳng biểu mẫu nghiệp vụ bạn hay dùng',
      'Gom gọn toàn bộ đơn từ từ iCheck, ITPlatform, iFinance và Google Calendar về một nơi',
    ],
    image: PRODUCT_MEDIA.icheck.heroImage,
    caption: 'iCheck · Chấm công, quỹ phép và tình trạng làm việc của team',
    cta: 'Mở iCheck & Đề xuất',
    to: '/icheck',
    lensTarget: 'ikamer',
  },
  {
    id: 'growth',
    num: '03',
    shortLabel: 'Mục tiêu & Phát triển',
    title: 'Minh bạch kỳ vọng, rõ ràng lộ trình trưởng thành',
    desc: 'Thiết lập My EKS 3 nhóm trên iGoal, lưu lại minh chứng qua từng kỳ Check-in, nhận góp ý ẩn danh Feedback 360 (mẫu EARN) và bước vào kỳ Checkpoint 5 bước công bằng.',
    stat: 'Đánh giá minh bạch theo tỷ trọng 70% iKameWHAT (Kết quả) + 30% iKameHOW (Cách làm việc)',
    bullets: [
      '4 loại báo cáo trên iGoal tự tổng hợp thành minh chứng rõ ràng cho kỳ đánh giá',
      'Feedback 360 ẩn danh theo mẫu EARN khuyến khích góp ý chân thành, mang tính xây dựng',
      'Kho tri thức iWiki, chuỗi Learn & Share AI và chính sách tài trợ 30%–100% học phí bên ngoài',
    ],
    image: PRODUCT_MEDIA.igoal.bentoImages[1],
    caption: 'iGoal · Quy trình Checkpoint 5 bước minh bạch & Feedback 360',
    cta: 'Khám phá iGoal',
    to: '/igoal/checkpoint',
    lensTarget: 'ikamer',
  },
  {
    id: 'culture',
    num: '04',
    shortLabel: 'Văn hoá & Cộng đồng',
    title: 'Giữ trọn nhịp đập cộng đồng, lan toả năng lượng tích cực',
    desc: 'iCom mang đến kênh thông tin chính thức rõ ràng và ấm áp: bản tin có xác nhận đọc, lời cảm ơn Kudos, trang Sự kiện đăng ký nhanh và không gian của 6 Câu lạc bộ.',
    stat: 'Thông báo quan trọng luôn có xác nhận đọc · Kudos lan toả 6 Giá trị cốt lõi iKame',
    bullets: [
      'Tin chính thức từ COM luôn nổi bật, không bị trôi giữa dòng tin nhắn hằng ngày',
      'Đăng ký sự kiện Learn & Share, iKame Connect chỉ trong một chạm và tự lưu vào Lịch',
      'Kết nối đồng đội cùng đam mê qua 6 CLB: iRace, AI Guild, Bóng đá, Cầu lông, Boardgame…',
    ],
    image: PRODUCT_MEDIA.icom.bentoImages[1],
    caption: 'iCom · Không gian Sự kiện & 6 Câu lạc bộ iKamers',
    cta: 'Vào không gian CLB',
    to: '/icom/clubs',
    lensTarget: 'ikamer',
  },
  {
    id: 'leadership',
    num: '05',
    shortLabel: 'Đồng hành & Dẫn dắt',
    title: 'Nắm bắt nhịp đội ngũ, hỗ trợ kịp thời mỗi tuần',
    desc: 'Không gian Quản lý tổng hợp toàn cảnh nhịp làm việc của team: mức độ gắn kết WAER, tiến độ Check-in mục tiêu, thành viên mới đang hội nhập và các gợi ý quan tâm sớm.',
    stat: 'Nguyên tắc nhân văn từ P&OD: Tín hiệu sớm để kịp thời gỡ vướng, tuyệt đối không giám sát hay chấm điểm',
    bullets: [
      'Bản tin AI đầu tuần giúp quản lý nhìn nhanh những điểm cần quan tâm của đội ngũ',
      'Hồ sơ 360° đầy đủ ngữ cảnh để mỗi buổi trao đổi 1:1 thực sự chất lượng',
      'Duyệt đề xuất iCheck và theo dõi đầu việc nhóm gọn gàng trên cùng một không gian',
    ],
    image: MANAGER_OVERVIEW_SHOT,
    caption: 'Không gian Quản lý · Nhịp đội ngũ WAER, Bản tin AI & Hỗ trợ kịp thời',
    cta: 'Trải nghiệm không gian Quản lý',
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
    name: 'iGoal',
    category: 'Mục tiêu & Hiệu suất',
    desc: 'Quản trị My EKS 3 hướng, báo cáo 4 hạng mục, Feedback 360 ẩn danh và quy trình Checkpoint rõ ràng.',
    shot: PRODUCT_MEDIA.igoal.heroImage,
  },
  {
    brandId: 'iwiki',
    name: 'iWiki',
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

const WORKSPACE_FAQS = [
  {
    q: 'Đặt phòng họp tại văn phòng Peak View (Tầng 9, 10, 19, 20) thế nào cho nhanh nhất?',
    a: 'Mở Lịch làm việc (/calendar) hoặc bấm nhanh Đặt phòng họp trên Trang chủ — hệ thống hiển thị đủ 8 phòng họp chuẩn (Creative Space, Autonomy Space, Recognition booth - Yellow ở Tầng 9; Passion, Think Big ở Tầng 10; Innovation ở Tầng 19; Grow Everyday, Level Up ở Tầng 20) kèm Thanh giờ báo sẵn số phòng trống và Bảng giờ 09h–17h bấm chọn 1 chạm.',
  },
  {
    q: 'Trợ lý AI có tự ý gửi đơn hoặc đọc dữ liệu ngoài quyền của tôi không?',
    a: 'Không. Trợ lý AI kết nối qua hạ tầng chuẩn và tuân thủ tuyệt đối phân quyền tài khoản Platform SSO / HRIS của bạn. Mọi thao tác ghi dữ liệu (nghỉ phép, WFH, đặt phòng, ticket IT) đều hiển thị kết quả kiểm tra trước khi gửi, bắt buộc bạn xác nhận và luôn có nút Thu hồi nhanh.',
  },
  {
    q: 'Quên chấm công hoặc bị thiếu công thì xử lý thế nào?',
    a: 'Mở iCheck (icheck.ikameglobal.com) để xem ngày thiếu công và nguyên nhân, sau đó tạo đề xuất Quên chấm công (hệ thống hỗ trợ tự chọn đúng ngày và nhiều trạng thái trong một ngày). Lưu ý kiểm tra và chốt công đúng hạn theo thông báo từng kỳ.',
  },
  {
    q: 'Cần yêu cầu hỗ trợ IT, thiết bị hay license thì tạo ticket ở đâu?',
    a: 'Tạo trực tiếp trên IT Platform (it.ikameglobal.com) hoặc mục Đề xuất (/my-requests) bằng tài khoản Google Workspace iKame Global. Từ ngày 15/09/2026, toàn bộ ticket IT mới không còn tạo trên Asana (đầu mối hỗ trợ: Sang Trần, Thanh Chung).',
  },
  {
    q: 'Thanh toán chi phí công việc thực hiện trên hệ thống nào?',
    a: 'Tạo đề nghị thanh toán chi phí trên iFinance (ifinance.ikameglobal.com/expense-requests) — phiên bản nâng cấp ra mắt 13/11/2026 — và thực hiện theo quy định của Finance & Accounting (đầu mối: Thảo Nguyễn).',
  },
  {
    q: 'Thất lạc đồ tại văn phòng Peak View thì báo ở đâu?',
    a: 'Theo quy định văn phòng (21/08/2026), Admin & Cleaning thu gom đồ để quên hàng ngày tại pantry, phòng họp và khu ăn uống. Bạn kiểm tra mục Lost & Found hoặc gửi form Asana báo thất lạc — dự kiến phản hồi trong 1–2 ngày làm việc.',
  },
  {
    q: 'Công ty có cho phép dùng VPN cá nhân (Tailscale, AnyDesk...) để truy cập nội bộ không?',
    a: 'Theo thông báo bảo mật IT ngày 06/11/2026, mọi truy cập nội bộ từ xa chỉ được sử dụng FortiClient VPN do IT cấp. Các trường hợp ngoại lệ bắt buộc phải tạo ticket trên IT Platform ghi rõ lý do và thời hạn sử dụng.',
  },
  {
    q: 'Có được dán dữ liệu nhạy cảm vào công cụ AI không?',
    a: 'Tuyệt đối không dán API key, secret token, private key, mật khẩu, file .env hoặc dữ liệu cá nhân (PII) vào AI. Hãy xóa hoặc thay bằng dữ liệu mock trước khi gửi và luôn ưu tiên sử dụng tài khoản công ty.',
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
  const { openAiWithPrompt, switchLens, noelMode } = useApp();
  const navigate = useNavigate();

  const [activeDayIdx, setActiveDayIdx] = useState<number>(0);
  const [showAllAiCards, setShowAllAiCards] = useState<boolean>(false);
  const [activeAiPreview, setActiveAiPreview] = useState<AiShowcaseCard | null>(null);
  const [activeJourneyIdx, setActiveJourneyIdx] = useState<number>(0);
  const [expandedFaqs, setExpandedFaqs] = useState<number[]>([0]);
  const [zoomedShot, setZoomedShot] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!zoomedShot && !activeAiPreview) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedShot(null);
        setActiveAiPreview(null);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomedShot, activeAiPreview]);

  const currentTopic = topic ? SUPPORT_TOPICS_DATA.find((t) => t.slug === topic) : null;

  const allFaqsExpanded = expandedFaqs.length === WORKSPACE_FAQS.length;
  const toggleFaq = (idx: number) => {
    setExpandedFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };
  const toggleAllFaqs = () => {
    setExpandedFaqs(allFaqsExpanded ? [] : WORKSPACE_FAQS.map((_, i) => i));
  };

  // =========================================================================
  // UPGRADED EDITORIAL SUB-PAGES (/support/about, goals, knowledge, learning, policies)
  // =========================================================================
  if (currentTopic) {
    const Icon = currentTopic.icon;
    return (
      <div className="sup-page">
        {/* Top Breadcrumb + Instant 5-Topic Switcher */}
        <div className="sup-top-bar">
          <nav className="sup-breadcrumb" aria-label="Đường dẫn">
            <Link to="/support">Tổng quan My iKame</Link>
            <span>/</span>
            <strong>{currentTopic.navLabel}</strong>
          </nav>

          <div className="sup-topic-pills" role="navigation" aria-label="Chuyển nhanh chủ đề hỗ trợ">
            {SUPPORT_TOPICS_DATA.map((item) => (
              <Link
                key={item.slug}
                to={`/support/${item.slug}`}
                className={`sup-topic-pill ${item.slug === currentTopic.slug ? 'active' : ''}`}
              >
                {item.navLabel}
              </Link>
            ))}
          </div>
        </div>

        {/* Dedicated Magazine-Grade Brand & Culture Story for /support/about */}
        {currentTopic.slug === 'about' ? (
          <AboutIkameView />
        ) : (
        <>

        {/* 1. Editorial Split Hero */}
        <section className="sup-hero">
          <div className="sup-hero-copy">
            <span className="sup-eyebrow" style={{ background: currentTopic.toneBg, color: currentTopic.toneFg }}>
              <Icon size={14} />
              <span>{currentTopic.eyebrow}</span>
            </span>
            <h1 className="sup-hero-title">{currentTopic.title}</h1>
            <p className="sup-hero-desc">{currentTopic.tagline}</p>

            <div className="sup-hero-actions">
              <Link to={currentTopic.primaryAction.to} className="gp-btn-primary">
                {currentTopic.primaryAction.label} <ArrowRight size={15} />
              </Link>
              <button
                type="button"
                className="gp-btn-outline"
                onClick={() => {
                  if (currentTopic.secondaryAction.to) {
                    navigate(currentTopic.secondaryAction.to);
                  } else if (currentTopic.secondaryAction.aiPrompt) {
                    navigate(`/assistant?prompt=${encodeURIComponent(currentTopic.secondaryAction.aiPrompt)}`);
                  }
                }}
              >
                {currentTopic.secondaryAction.aiPrompt && (
                  <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} />
                )}
                <span>{currentTopic.secondaryAction.label}</span>
              </button>
            </div>
          </div>

          <div className="sup-hero-media">
            <div className="ov-browser-frame compact">
              <div className="gp-browser-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <div className="gp-browser-url">{currentTopic.heroCaption}</div>
              </div>
              <button
                type="button"
                className="ov-shot-trigger"
                aria-label={`Phóng to ảnh ${currentTopic.heroCaption}`}
                onClick={() => setZoomedShot({ src: currentTopic.heroImage, title: currentTopic.heroCaption })}
              >
                <img
                  src={currentTopic.heroImage}
                  alt={currentTopic.heroCaption}
                  className="ov-shot-img"
                />
                <span className="ov-zoom-pill">
                  <Maximize2 size={12} /> Phóng to
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 2. 3 Clean Core Pillars */}
        <section className="sup-section">
          <div className="sup-section-head">
            <h2 className="sup-section-title">{currentTopic.pillarsTitle}</h2>
          </div>
          <div className="sup-pillars-grid">
            {currentTopic.pillars.map((pillar) => {
              const PIcon = pillar.icon;
              return (
                <article key={pillar.title} className="sup-pillar-card">
                  <span className="sup-pillar-icon" style={{ background: currentTopic.toneBg, color: currentTopic.toneFg }}>
                    <PIcon size={19} />
                  </span>
                  <h3 className="sup-pillar-title">{pillar.title}</h3>
                  <p className="sup-pillar-desc">{pillar.desc}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* 3. Structured Quick-Reference Map / Table */}
        <section className="sup-section">
          <div className="sup-section-head">
            <h2 className="sup-section-title">{currentTopic.referenceTitle}</h2>
            <p className="sup-section-sub">{currentTopic.referenceSub}</p>
          </div>
          <div className="sup-ref-card">
            {currentTopic.referenceRows.map((row) => {
              const content = (
                <>
                  <div className="sup-ref-label">{row.label}</div>
                  <div className="sup-ref-main">
                    <div className="sup-ref-value">{row.value}</div>
                    <div className="sup-ref-note">{row.note}</div>
                  </div>
                  {row.to && <ArrowRight size={15} className="sup-ref-arrow" />}
                </>
              );
              return row.to ? (
                <Link key={row.label} to={row.to} className="sup-ref-row clickable">
                  {content}
                </Link>
              ) : (
                <div key={row.label} className="sup-ref-row">
                  {content}
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. Curated Deep-Links to iWiki Articles & Operational Guidelines */}
        <section className="sup-section">
          <div className="sup-section-head" style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 className="sup-section-title">{currentTopic.guidesTitle}</h2>
              <p className="sup-section-sub">{currentTopic.guidesSub}</p>
            </div>
            <Link to="/iwiki" className="gprod-link-open" style={{ fontSize: 13.5 }}>
              Xem toàn bộ kho iWiki <ArrowRight size={14} />
            </Link>
          </div>

          <div className="sup-guides-grid">
            {currentTopic.guides.map((guide) => (
              <Link key={guide.title} to={guide.to} className="sup-guide-card">
                <div className="sup-guide-meta">
                  <span className="sup-guide-source">
                    <BookOpen size={12} /> {guide.source}
                  </span>
                  {guide.tag && <span className="sup-guide-tag">{guide.tag}</span>}
                </div>
                <h3 className="sup-guide-title">{guide.title}</h3>
                <p className="sup-guide-desc">{guide.desc}</p>
                <div className="sup-guide-foot">
                  <span>{guide.readTime}</span>
                  <span className="gprod-link-open" style={{ fontSize: 12.5 }}>
                    Mở hướng dẫn <ArrowRight size={13} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 5. Clean Topic-Specific AI Assistant Banner */}
        <section className="sup-ai-banner">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <img src={ikameMascot} alt="" style={{ width: 36, height: 36, objectFit: 'contain', flexShrink: 0 }} />
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>
                Cần hỏi chi tiết hơn về {currentTopic.navLabel.toLowerCase()}?
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                Chọn nhanh một câu hỏi bên dưới để mở thẳng Trợ lý AI iKame kèm trích dẫn chuẩn từ iWiki.
              </div>
            </div>
          </div>

          <div className="sup-ai-chips">
            {currentTopic.aiPrompts.map((p) => (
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

        {/* Full-Resolution Lightbox for Sub-Page Hero Shot */}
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
        </>
        )}
      </div>
    );
  }

  const activeDay = DAILY_MOMENTS[activeDayIdx] || DAILY_MOMENTS[0];
  const visibleAiCards = showAllAiCards ? AI_SHOWCASE_CARDS : AI_SHOWCASE_CARDS.slice(0, 6);
  const activeJourney = JOURNEY_STAGES[activeJourneyIdx] || JOURNEY_STAGES[0];

  return (
    <div className="ov-page">
      {/* 1. Centered Editorial Mission Hero + 3-Pillar Essence + Full-Width Retina Showcase */}
      <header className="ov-hero">
        <span className="ov-hero-eyebrow">
          <img src={ikameMascot} alt="" style={{ width: 20, height: 20, objectFit: 'contain' }} />
          <span>My iKame · Không gian làm việc hợp nhất của iKamers</span>
        </span>

        <h1 className="ov-hero-title">
          Một điểm khởi đầu.
          <br />
          Trọn vẹn hành trình iKamer.
        </h1>

        <p className="ov-hero-sub">
          Nền tảng trải nghiệm nhân sự thống nhất của iKame — nơi công việc hằng ngày, mục tiêu My EKS, tri thức iWiki, đời sống văn hoá và Trợ lý AI liền mạch trên cùng một không gian.
        </p>

        <div className="ov-hero-actions">
          <Link to="/home" className="gp-btn-primary">
            Vào Trang chủ ngay <ArrowRight size={16} />
          </Link>
          <button
            type="button"
            className="gp-btn-outline"
            onClick={() => openAiWithPrompt('Xin nghỉ phép chiều thứ 6 và kiểm tra lịch họp')}
          >
            <Sparkles size={15} style={{ color: 'var(--ikame-orange)' }} />
            <span>Thử Trợ lý AI (Ctrl+J)</span>
          </button>
        </div>

        {/* 3-Pillar "Hiểu My iKame trong 10 giây" Strip */}
        <div className="ov-metrics-bar" aria-label="3 giá trị cốt lõi của My iKame">
          {HERO_VALUE_PILLARS.map((pillar) => (
            <div key={pillar.value} className="ov-metric-item">
              <div className="ov-metric-value">{pillar.value}</div>
              <div className="ov-metric-label">{pillar.label}</div>
            </div>
          ))}
        </div>

        {/* Full-Width Showcase Video Stage (source + re-render script: /showcase-video) */}
        <div className="ov-hero-stage tint-warm">
          <div className="ov-browser-frame">
            <video
              className="ov-hero-video"
              src="/showcase/my-ikame-showcase.mp4"
              poster="/showcase/my-ikame-showcase-poster.jpg"
              width={1920}
              height={1080}
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
              aria-label="Video giới thiệu nhanh My iKame: Trang chủ, Trợ lý AI, đặt phòng họp, kho ứng dụng và giao diện Tối / Noel"
            />
          </div>
        </div>
      </header>

      {/* Isolated Floating Sticky Pill Section Anchor Bar */}
      <OverviewAnchorBar />

      {/* 2. Before vs. After Shift + Interactive 5-Moment Daily Accordion */}
      <section id="ov-day" className="ov-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">Nhịp sống &amp; làm việc hằng ngày</span>
          <h2 className="ov-heading">Một ngày làm việc nhẹ nhàng hơn cùng My iKame</h2>
          <p className="ov-sub">
            Những thông tin bạn cần được sắp xếp gọn gàng đúng lúc — bớt thời gian tìm kiếm, dành trọn năng lượng cho công việc tạo ra giá trị.
          </p>
        </div>

        {/* Inspiring Before -> After Contrast Strip */}
        <div className="ov-shift-grid" aria-label="Thay đổi trước và sau khi dùng My iKame">
          {BEFORE_AFTER_SHIFTS.map((s) => (
            <div key={s.after} className="ov-shift-card">
              <div className="ov-shift-before">
                <span className="ov-shift-tag muted">Trước đây</span>
                <p>{s.before}</p>
              </div>
              <div className="ov-shift-after">
                <span className="ov-shift-tag brand">Với My iKame</span>
                <p>{s.after}</p>
              </div>
            </div>
          ))}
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

      {/* 3. My iKame AI Assistant Solutions Showcase (Cam iKame Flame Cards + Trust Strip + Interactive Live Demo) */}
      <section id="ov-ai" className="ov-section gp-anchor-target">
        <div className="ov-gai-head" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <svg className="ov-gai-sparkle" viewBox="0 0 28 28" aria-hidden="true">
              <defs>
                <linearGradient id="ovGaiSparkGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF9A62" />
                  <stop offset="52%" stopColor="#F26522" />
                  <stop offset="100%" stopColor="#C2410C" />
                </linearGradient>
              </defs>
              <path
                d="M14 2C14.8 9.2 18.8 13.2 26 14C18.8 14.8 14.8 18.8 14 26C13.2 18.8 9.2 14.8 2 14C9.2 13.2 13.2 9.2 14 2Z"
                fill="url(#ovGaiSparkGrad)"
              />
            </svg>
            <h2 className="ov-gai-title">Trợ lý AI hiểu việc &amp; luôn chờ bạn xác nhận</h2>
          </div>
          <p className="ov-sub" style={{ maxWidth: 740 }}>
            Không dừng lại ở hỏi đáp — Trợ lý AI hiểu quy trình tại iKame, giúp bạn kiểm tra quỹ phép, phát hiện trùng lịch họp và soạn sẵn đơn từ chỉ sau một câu nhắn.
          </p>
        </div>

        {/* 3 AI Trust Pillars */}
        <div className="ov-ai-trust-strip">
          {AI_TRUST_PILLARS.map((item) => (
            <div key={item.title} className="ov-ai-trust-item">
              <ShieldCheck size={16} style={{ color: 'var(--primary-text)', flexShrink: 0, marginTop: 2 }} />
              <div>
                <div className="ov-ai-trust-title">{item.title}</div>
                <div className="ov-ai-trust-desc">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="ov-gai-grid">
          {visibleAiCards.map((card) => (
            <button
              key={card.id}
              type="button"
              className="ov-gai-card"
              onClick={() => setActiveAiPreview(card)}
            >
              <div className="ov-gai-frame">
                <img
                  src={card.image}
                  alt={card.title}
                  loading="lazy"
                  decoding="async"
                  className="ov-gai-img"
                />
                <span className="ov-gai-play" aria-hidden="true">
                  <Play size={18} fill="currentColor" style={{ marginLeft: 2 }} />
                </span>
                <span className="ov-gai-prompt-pill" aria-hidden="true">
                  “{card.prompt}”
                </span>
              </div>

              <div className="ov-gai-body">
                <h3 className="ov-gai-card-title">{card.title}</h3>
                <span className="ov-gai-app-pill">
                  {card.brandId === 'assistant' ? (
                    <img src={ikameMascot} alt="" style={{ width: 16, height: 16, objectFit: 'contain' }} />
                  ) : card.brandId === 'calendar' ? (
                    <Calendar size={14} style={{ color: 'var(--primary-text)' }} />
                  ) : (
                    <OfficialAppGlyph brandId={card.brandId} size={15} />
                  )}
                  <span>{card.appLabel}</span>
                </span>
              </div>
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', marginTop: 4 }}>
          <button
            type="button"
            className="ov-gai-more-btn"
            onClick={() => setShowAllAiCards((v) => !v)}
          >
            <span>{showAllAiCards ? 'Thu gọn' : 'Hiện thêm'}</span>
            {showAllAiCards ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
          </button>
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

        {/* 4 Interactive Role-Adaptive Views */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginTop: 12 }}>
          <div style={{ textAlign: 'center', maxWidth: 640, margin: '0 auto' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 20, fontWeight: 700, color: 'var(--text-strong)' }}>
              Thiết kế riêng cho từng vai trò tại iKame
            </div>
            <p style={{ margin: '6px 0 0', fontSize: 14, color: 'var(--text-secondary)' }}>
              Giao diện, quyền truy cập và danh sách việc cần ưu tiên tự điều chỉnh theo vị trí công việc của bạn. Chọn một vai trò bên dưới để trải nghiệm ngay:
            </p>
          </div>

          <div className="ov-role-grid">
            {ROLE_LENSES_OVERVIEW.map((role) => {
              const RIcon = role.icon;
              return (
                <article key={role.lens} className="ov-role-card">
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 11,
                        background: 'var(--primary-light)',
                        color: 'var(--primary-text)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <RIcon size={18} />
                    </span>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 600,
                        padding: '3px 9px',
                        borderRadius: 999,
                        background: 'var(--bg-surface)',
                        border: '1px solid var(--border-primary)',
                        color: 'var(--text-secondary)',
                      }}
                    >
                      {role.tag}
                    </span>
                  </div>

                  <div>
                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>
                      {role.title}
                    </h3>
                    <div style={{ fontSize: 12.5, fontStyle: 'italic', color: 'var(--primary-text)', marginTop: 4, lineHeight: 1.45 }}>
                      {role.question}
                    </div>
                  </div>

                  <p style={{ margin: 0, fontSize: 13, lineHeight: 1.55, color: 'var(--text-secondary)', flex: 1 }}>
                    {role.highlight}
                  </p>

                  <button
                    type="button"
                    className="gprod-link-open"
                    style={{ background: 'none', border: 'none', padding: 0, fontSize: 13, alignSelf: 'flex-start' }}
                    onClick={() => {
                      switchLens(role.lens);
                      navigate(role.to);
                    }}
                  >
                    Trải nghiệm ngay <ArrowRight size={13.5} />
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Ecosystem Showcase: CoreAppsDock + Large Crisp 2-Up Flagship Cards + Clean 4-App Strip */}
      <section id="ov-ecosystem" className="ov-section ov-lazy-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">Hệ sinh thái sản phẩm nội bộ</span>
          <h2 className="ov-heading">Hệ sinh thái ứng dụng chuyên sâu, trải nghiệm liền mạch</h2>
          <p className="ov-sub">
            Mỗi ứng dụng giải quyết trọn vẹn một nghiệp vụ, kết nối thông suốt với nhau bằng một tài khoản iKame duy nhất.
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

        {/* Open Platform & Personalization Inspiration Banner */}
        <div className="ov-open-platform">
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, flex: 1, minWidth: 240 }}>
            <span
              style={{
                width: 42,
                height: 42,
                borderRadius: 13,
                background: 'var(--primary-light)',
                color: 'var(--primary-text)',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Layers size={20} />
            </span>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16.5, fontWeight: 700, color: 'var(--text-strong)' }}>
                Kho ứng dụng mở — Tự do tuỳ biến &amp; chia sẻ công cụ nội bộ
              </div>
              <p style={{ margin: '4px 0 0', fontSize: 13.5, lineHeight: 1.55, color: 'var(--text-secondary)' }}>
                Ghim tối đa <strong>4 công cụ hay dùng</strong> lên thanh điều hướng cá nhân. Các đội ngũ cũng có thể chia sẻ những tiện ích và công cụ AI tự xây lên <strong>Kho ứng dụng My iKame</strong> theo bộ chuẩn <strong>iKame App Kit</strong>.
              </p>
            </div>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', flexShrink: 0 }}>
            <Link to="/apps" className="gp-btn-primary">
              Khám phá App Hub <ArrowRight size={15} />
            </Link>
            <Link to="/iwiki?article=w-app-kit" className="gp-btn-outline">
              Xem iKame App Kit
            </Link>
          </div>
        </div>
      </section>

      {/* 6. Guide Topics + 2-Column Google FAQ & Support Rail */}
      <section id="ov-faq" className="ov-section ov-lazy-section gp-anchor-target">
        <div className="ov-section-head">
          <span className="ov-kicker">Trung tâm hướng dẫn &amp; Hỗ trợ</span>
          <h2 className="ov-heading">Tìm câu trả lời bạn cần trong vài giây</h2>
        </div>

        <div className="gprod-directory-rows">
          {SUPPORT_TOPICS_DATA.map((item) => {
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
                  <h3 className="gprod-dir-name">{item.navLabel}</h3>
                  <p className="gprod-dir-desc">{item.tagline}</p>
                  <span className="gprod-link-open" style={{ fontSize: 12.5 }}>
                    Xem hướng dẫn <ArrowRight size={12.5} />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>

        <div className="gp-faq-col" style={{ maxWidth: 820, width: '100%', margin: '12px auto 0' }}>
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
        <h2 className="gp-heading-center" style={{ maxWidth: 620 }}>
          Sẵn sàng cho một ngày làm việc nhẹ nhàng và hiệu quả hơn cùng My iKame?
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

      {/* Interactive AI Scenario Demo Modal (Launch directly into Live AI Canvas!) */}
      {activeAiPreview && (
        <div
          className="ov-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeAiPreview.title}
          onClick={() => setActiveAiPreview(null)}
        >
          <div className="ov-gai-modal" onClick={(e) => e.stopPropagation()}>
            <div className="ov-gai-modal-head">
              <span className="ov-gai-app-pill light-border">
                {activeAiPreview.brandId === 'assistant' ? (
                  <img src={ikameMascot} alt="" style={{ width: 16, height: 16, objectFit: 'contain' }} />
                ) : activeAiPreview.brandId === 'calendar' ? (
                  <Calendar size={14} style={{ color: 'var(--primary-text)' }} />
                ) : (
                  <OfficialAppGlyph brandId={activeAiPreview.brandId} size={15} />
                )}
                <span>{activeAiPreview.appLabel}</span>
              </span>
              <button
                type="button"
                className="btn-icon"
                aria-label="Đóng xem trước"
                onClick={() => setActiveAiPreview(null)}
              >
                <X size={16} />
              </button>
            </div>

            <div className="ov-gai-modal-body">
              <div className="ov-gai-modal-media">
                <img src={activeAiPreview.image} alt={activeAiPreview.title} className="ov-shot-img" />
              </div>

              <div className="ov-gai-modal-info">
                <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 22, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.25 }}>
                  {activeAiPreview.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  {activeAiPreview.summary}
                </p>

                <div className="ov-gai-prompt-box">
                  <Sparkles size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  <span>Câu lệnh mẫu: <strong>“{activeAiPreview.prompt}”</strong></span>
                </div>

                <ul className="ov-journey-list" style={{ marginTop: 2 }}>
                  {activeAiPreview.steps.map((step) => (
                    <li key={step}>
                      <Check size={15} style={{ color: 'var(--success-fg)', flexShrink: 0, marginTop: 3 }} />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 6 }}>
                  <button
                    type="button"
                    className="gp-btn-primary"
                    onClick={() => {
                      const prompt = activeAiPreview.prompt;
                      setActiveAiPreview(null);
                      navigate(`/assistant?prompt=${encodeURIComponent(prompt)}`);
                    }}
                  >
                    <Sparkles size={15} /> Trải nghiệm ngay với Trợ lý AI <ArrowRight size={15} />
                  </button>
                  {activeAiPreview.wikiRoute && (
                    <button
                      type="button"
                      className="gp-btn-outline"
                      onClick={() => {
                        const route = activeAiPreview.wikiRoute!;
                        setActiveAiPreview(null);
                        navigate(route);
                      }}
                    >
                      <BookOpen size={14} /> Xem hướng dẫn chi tiết
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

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
