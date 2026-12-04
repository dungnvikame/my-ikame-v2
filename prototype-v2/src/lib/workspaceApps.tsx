import React from 'react';
import {
  BarChart3,
  BookOpen,
  Bot,
  Briefcase,
  Calendar,
  Code2,
  FolderKanban,
  Globe,
  MessageSquare,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wallet,
} from 'lucide-react';
import { InternalApp, RoleKey } from '../types';

export type WorkspaceAppCategory = 'Công việc' | 'Nhân sự' | 'Tri thức' | 'Vận hành' | 'Tiện ích';
export type AppVisibility = 'private' | 'shared' | 'public';

export type PresetIconKey =
  | 'rocket'
  | 'sparkles'
  | 'chart'
  | 'calendar'
  | 'folder'
  | 'shield'
  | 'bot'
  | 'globe'
  | 'code'
  | 'message'
  | 'book'
  | 'wallet';

export type PresetColorKey = 'blue' | 'green' | 'orange' | 'violet' | 'rose' | 'amber';

export interface OfficialWorkspaceApp {
  id: string;
  brandId: 'icheck' | 'igoal' | 'iwiki' | 'icom' | 'itplatform' | 'irefer' | 'ifinance' | 'ihiring' | 'hris';
  name: string;
  tagline: string;
  shortDesc: string;
  category: WorkspaceAppCategory;
  allowedRoles: RoleKey[];
  internalRoute?: string;
  ssoUrl: string;
  baseStars: number;
  statusNote?: string;
  accentHex: string;
  auraSoft: string;
}

export interface CustomWorkspaceApp {
  id: string;
  name: string;
  shortDesc: string;
  url: string;
  category: WorkspaceAppCategory;
  visibility: AppVisibility;
  sharedWithIds: string[];
  createdBy: string;
  createdByName: string;
  iconMode: 'preset' | 'upload';
  presetIcon: PresetIconKey;
  presetColor: PresetColorKey;
  uploadedIconDataUrl?: string;
  baseStars: number;
  createdAt: string;
  builtWithAI?: boolean;
  impactTag?: string;
}

export interface AiStarterBlueprint {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  defaultName: string;
  defaultDesc: string;
  defaultUrl: string;
  defaultImpact: string;
  category: WorkspaceAppCategory;
  presetIcon: PresetIconKey;
  presetColor: PresetColorKey;
  builtWithAI: boolean;
}

export const WORKSPACE_APP_CATEGORIES: WorkspaceAppCategory[] = [
  'Công việc',
  'Nhân sự',
  'Tri thức',
  'Vận hành',
  'Tiện ích',
];

export const PRESET_COLORS: Record<
  PresetColorKey,
  { label: string; grad: string; tint: string; auraSoft: string; fg: string }
> = {
  blue: {
    label: 'Google Blue',
    grad: 'linear-gradient(135deg, #4285F4 0%, #1A73E8 100%)',
    tint: 'rgba(26, 115, 232, 0.14)',
    auraSoft: 'radial-gradient(240px 110px at 88% 0%, rgba(66, 133, 244, 0.18), transparent 72%)',
    fg: '#1A73E8',
  },
  green: {
    label: 'Emerald',
    grad: 'linear-gradient(135deg, #34D399 0%, #0F9D58 100%)',
    tint: 'rgba(15, 157, 88, 0.14)',
    auraSoft: 'radial-gradient(240px 110px at 88% 0%, rgba(52, 211, 153, 0.18), transparent 72%)',
    fg: '#0F9D58',
  },
  orange: {
    label: 'Cam iKame',
    grad: 'linear-gradient(135deg, #FF8A4C 0%, #F76226 100%)',
    tint: 'rgba(247, 98, 38, 0.14)',
    auraSoft: 'radial-gradient(240px 110px at 88% 0%, rgba(247, 98, 38, 0.18), transparent 72%)',
    fg: '#F76226',
  },
  violet: {
    label: 'Gemini Violet',
    grad: 'linear-gradient(135deg, #A855F7 0%, #6D28D9 100%)',
    tint: 'rgba(124, 58, 237, 0.15)',
    auraSoft: 'radial-gradient(240px 110px at 88% 0%, rgba(168, 85, 247, 0.2), transparent 72%)',
    fg: '#7C3AED',
  },
  rose: {
    label: 'Hồng Ruby',
    grad: 'linear-gradient(135deg, #FB7185 0%, #E11D48 100%)',
    tint: 'rgba(225, 29, 72, 0.14)',
    auraSoft: 'radial-gradient(240px 110px at 88% 0%, rgba(251, 113, 133, 0.18), transparent 72%)',
    fg: '#E11D48',
  },
  amber: {
    label: 'Hổ phách',
    grad: 'linear-gradient(135deg, #FBBF24 0%, #EA580C 100%)',
    tint: 'rgba(234, 88, 12, 0.14)',
    auraSoft: 'radial-gradient(240px 110px at 88% 0%, rgba(251, 191, 36, 0.2), transparent 72%)',
    fg: '#D97706',
  },
};

export const PRESET_ICONS: { key: PresetIconKey; label: string }[] = [
  { key: 'rocket', label: 'Khởi chạy' },
  { key: 'sparkles', label: 'AI / Sáng tạo' },
  { key: 'chart', label: 'Báo cáo' },
  { key: 'calendar', label: 'Lịch trình' },
  { key: 'folder', label: 'Dự án' },
  { key: 'shield', label: 'Kiểm thử' },
  { key: 'bot', label: 'Trợ lý' },
  { key: 'globe', label: 'Web App' },
  { key: 'code', label: 'Vibe Code' },
  { key: 'message', label: 'Trao đổi' },
  { key: 'book', label: 'Tài liệu' },
  { key: 'wallet', label: 'Chi phí' },
];

export const AI_STARTER_BLUEPRINTS: AiStarterBlueprint[] = [
  {
    id: 'bp-ai-assistant',
    badge: 'Gemini Gem · GPT',
    title: 'Trợ lý AI cho Team',
    subtitle: 'Biến quy trình lặp lại thành trợ lý hỏi đáp 24/7 cho đồng đội.',
    defaultName: 'Trợ lý AI Quy trình Team',
    defaultDesc: 'Trợ lý AI được huấn luyện trên tài liệu nội bộ giúp giải đáp quy trình và soạn biểu mẫu trong 5 giây.',
    defaultUrl: 'https://gemini.google.com/gem/ikame-team',
    defaultImpact: 'Trả lời tức thì 24/7',
    category: 'Tri thức',
    presetIcon: 'bot',
    presetColor: 'violet',
    builtWithAI: true,
  },
  {
    id: 'bp-vibe-app',
    badge: 'Vibe Coding · AI Studio',
    title: 'Mini-App tự build bằng AI',
    subtitle: 'Đóng gói web app nội bộ bạn tạo từ AI Studio, Cursor hay Lovable.',
    defaultName: 'Mini-App Tự động hoá',
    defaultDesc: 'Ứng dụng web nhẹ tự xây cùng AI giúp rút gọn thao tác thủ công hàng ngày cho cả team.',
    defaultUrl: 'https://apps.ikame.vn/custom-tool',
    defaultImpact: 'Xây trong 1 buổi chiều',
    category: 'Công việc',
    presetIcon: 'code',
    presetColor: 'orange',
    builtWithAI: true,
  },
  {
    id: 'bp-smart-dashboard',
    badge: 'Data · Live Insights',
    title: 'Dashboard KPI Thời gian thực',
    subtitle: 'Gắn báo cáo Looker, BigQuery hay Google Sheets để team mở 1 chạm.',
    defaultName: 'Dashboard Chỉ số Team',
    defaultDesc: 'Tổng hợp tiến độ Sprint, KPI tuần và cảnh báo bất thường tự động cho cả nhóm.',
    defaultUrl: 'https://lookerstudio.google.com/ikame',
    defaultImpact: 'Cập nhật realtime',
    category: 'Vận hành',
    presetIcon: 'chart',
    presetColor: 'blue',
    builtWithAI: true,
  },
  {
    id: 'bp-culture-utility',
    badge: 'Văn hoá · Tiện ích',
    title: 'Tiện ích kết nối iKamers',
    subtitle: 'Đặt cơm, bình chọn sự kiện, chia nhóm teambuilding hay mini-game.',
    defaultName: 'Tiện ích Kết nối Team',
    defaultDesc: 'Công cụ nhỏ gọn giúp hoạt động gắn kết hàng ngày của team vui hơn và nhanh hơn.',
    defaultUrl: 'https://apps.ikame.vn/team-fun',
    defaultImpact: 'Gắn kết mỗi ngày',
    category: 'Tiện ích',
    presetIcon: 'sparkles',
    presetColor: 'green',
    builtWithAI: false,
  },
];

export const OFFICIAL_WORKSPACE_APPS: OfficialWorkspaceApp[] = [
  {
    id: 'app-icheck',
    brandId: 'icheck',
    name: 'iCheck',
    tagline: 'Chấm công real-time, chốt công & phép rõ ràng',
    shortDesc: 'Chấm công real-time, xem ngày thiếu công & nguyên nhân, tạo đề xuất Quên chấm công, nhiều trạng thái trong ngày và phê duyệt qua Slack.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/icheck',
    ssoUrl: 'https://icheck.ikameglobal.com',
    baseStars: 174,
    statusNote: 'Đồng bộ SSO',
    accentHex: '#0F9D58',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(52, 211, 153, 0.2), transparent 72%)',
  },
  {
    id: 'app-igoal',
    brandId: 'igoal',
    name: 'iGoal',
    tagline: 'Mục tiêu rõ ràng, EKS 3 hướng & Checkpoint',
    shortDesc: 'Thiết lập OKR, My EKS (Grow Your Team · Grow Yourself · Grow iKame), 4 loại báo cáo, Check-in, Checkpoint 5 bước & AI nhận xét tự đánh giá.',
    category: 'Công việc',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/igoal/my-eks',
    ssoUrl: 'https://igoal.ikameglobal.com/',
    baseStars: 162,
    statusNote: 'Nâng cấp 11/2026',
    accentHex: '#1A73E8',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(66, 133, 244, 0.2), transparent 72%)',
  },
  {
    id: 'app-iwiki',
    brandId: 'iwiki',
    name: 'iWiki',
    tagline: 'Kho tri thức 7 thư mục & iWiki AI',
    shortDesc: 'Tìm kiếm & duyệt tài liệu chuẩn theo 7 thư mục công ty (My iKame, Apps, Games, Tech, P&OD, Finance, Legal) tích hợp iWiki AI.',
    category: 'Tri thức',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/iwiki',
    ssoUrl: 'https://iwiki.ikameglobal.com',
    baseStars: 149,
    statusNote: 'iWiki AI',
    accentHex: '#EA580C',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(251, 191, 36, 0.22), transparent 72%)',
  },
  {
    id: 'app-icom',
    brandId: 'icom',
    name: 'iNews',
    tagline: 'Bản tin iNews, Sự kiện & Văn hoá iKame',
    shortDesc: 'Kênh truyền thông nội bộ, ghi nhận đồng đội, lịch sự kiện công ty (Learn & Share, Mentor’s Day, iKame Connect) và các CLB.',
    category: 'Vận hành',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/icom/feed',
    ssoUrl: 'https://inews.ikameglobal.com',
    baseStars: 136,
    statusNote: 'Bản tin iNews',
    accentHex: '#7C3AED',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(192, 132, 252, 0.2), transparent 72%)',
  },
  {
    id: 'app-itplatform',
    brandId: 'itplatform',
    name: 'ITPlatform',
    tagline: 'Cổng ticket IT, thiết bị & license tập trung',
    shortDesc: 'Phát triển bởi IT Team (đầu mối Sang Trần, Thanh Chung): tạo ticket IT, cấp tài khoản, thiết bị & license thay Asana từ 15/09/2026.',
    category: 'Vận hành',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/my-requests',
    ssoUrl: 'https://it.ikameglobal.com',
    baseStars: 121,
    statusNote: 'Google SSO',
    accentHex: '#4F46E5',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(129, 140, 248, 0.2), transparent 72%)',
  },
  {
    id: 'app-irefer',
    brandId: 'irefer',
    name: 'iRefer',
    tagline: 'Chương trình giới thiệu ứng viên & vinh danh',
    shortDesc: 'Giới thiệu ứng viên tài năng, tham gia thi đua, theo dõi bảng xếp hạng tháng và nhận thưởng hấp dẫn cùng cộng đồng iKame.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    ssoUrl: 'https://irefer.ikameglobal.com',
    baseStars: 108,
    statusNote: 'Thi đua tháng',
    accentHex: '#DB2777',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(244, 114, 182, 0.2), transparent 72%)',
  },
  {
    id: 'app-ifinance',
    brandId: 'ifinance',
    name: 'iFinance',
    tagline: 'Đề nghị thanh toán chi phí chuẩn Finance',
    shortDesc: 'Tạo và xử lý đề nghị thanh toán chi phí theo quy trình Finance & Accounting — phiên bản nâng cấp ra mắt ngày 13/11/2026.',
    category: 'Vận hành',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    ssoUrl: 'https://ifinance.ikameglobal.com/expense-requests',
    baseStars: 94,
    statusNote: 'Ra mắt 13/11',
    accentHex: '#047857',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(16, 185, 129, 0.19), transparent 72%)',
  },
  {
    id: 'app-ihiring',
    brandId: 'ihiring',
    name: 'iHiring',
    tagline: 'Nghiệp vụ tuyển dụng, JD & đánh giá ứng viên',
    shortDesc: 'Quản lý nghiệp vụ tuyển dụng, hồ sơ ứng viên, JD, đánh giá qua các vòng phỏng vấn và hỗ trợ chốt Offer cùng đội ngũ TA.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    ssoUrl: 'https://ihiring.ikameglobal.com',
    baseStars: 82,
    statusNote: 'TA & Manager',
    accentHex: '#0284C7',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(56, 189, 248, 0.2), transparent 72%)',
  },
  {
    id: 'app-ihrm',
    brandId: 'hris',
    name: 'Hồ sơ HRIS',
    tagline: 'Quản trị thông tin nhân sự & hồ sơ cá nhân',
    shortDesc: 'Quản trị thông tin nhân sự tập trung: cập nhật hồ sơ cá nhân, hợp đồng, thiết bị bàn giao và dữ liệu C&B đồng bộ My iKame.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/profile',
    ssoUrl: 'https://hris.ikameglobal.com',
    baseStars: 89,
    statusNote: 'Đồng bộ HRIS',
    accentHex: '#E11D48',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(251, 113, 133, 0.19), transparent 72%)',
  },
];

export const INITIAL_CUSTOM_APPS: CustomWorkspaceApp[] = [
  {
    id: 'capp-sprint-board',
    name: 'Sprint 24 Tracker',
    shortDesc: 'Bảng theo dõi tiến độ task Sprint 24 và lịch bàn giao Web & App cá nhân.',
    url: 'https://app.asana.com/ikame/sprint-24',
    category: 'Công việc',
    visibility: 'private',
    sharedWithIds: [],
    createdBy: 'u-an',
    createdByName: 'Nguyễn Việt Dũng',
    iconMode: 'preset',
    presetIcon: 'chart',
    presetColor: 'blue',
    baseStars: 1,
    createdAt: '25/11/2026',
    builtWithAI: false,
    impactTag: 'Không gian cá nhân',
  },
  {
    id: 'capp-qa-checklist',
    name: 'QA Release Checklist',
    shortDesc: 'Danh sách kiểm thử nghiệm thu Web & App trước pilot cho team Product & QA.',
    url: 'https://docs.google.com/spreadsheets/ikame-qa',
    category: 'Công việc',
    visibility: 'shared',
    sharedWithIds: ['u-mai', 'u-huy'],
    createdBy: 'u-an',
    createdByName: 'Nguyễn Việt Dũng',
    iconMode: 'preset',
    presetIcon: 'shield',
    presetColor: 'green',
    baseStars: 14,
    createdAt: '26/11/2026',
    builtWithAI: true,
    impactTag: 'Chuẩn hoá nghiệm thu',
  },
  {
    id: 'capp-imarket',
    name: 'iMarket · Chợ nội bộ iKame',
    shortDesc: 'Chợ online nội bộ mua bán, thanh lý đồ cũ, đặc sản, handmade và tạo shop đăng nhập bằng email công ty.',
    url: 'https://imarket.begamob.com',
    category: 'Tiện ích',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-ngoc',
    createdByName: 'Chung Hoàng Anh · DEV Apps',
    iconMode: 'preset',
    presetIcon: 'sparkles',
    presetColor: 'amber',
    baseStars: 142,
    createdAt: '06/10/2026',
    builtWithAI: false,
    impactTag: 'DEV iKame Apps · Ra mắt 06/10',
  },
  {
    id: 'capp-ikamera',
    name: 'iKamera · AI Studio Làm phim',
    shortDesc: 'AI Agent hỗ trợ nhà sản xuất phim iKame từ phim ngắn đến tác phẩm dài — thành quả sau 2 tháng R&D của AI App Team.',
    url: 'https://ikamera.ikameglobal.com',
    category: 'Tri thức',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-mai',
    createdByName: 'AI App Team',
    iconMode: 'preset',
    presetIcon: 'bot',
    presetColor: 'violet',
    baseStars: 128,
    createdAt: '09/11/2026',
    builtWithAI: true,
    impactTag: 'AI App Team · R&D thử nghiệm',
  },
  {
    id: 'capp-nms',
    name: 'NMS · Network Management',
    shortDesc: 'Quản lý & tạo campaign dữ liệu real-time của Platform – BS Team; 100% team UA đã chuyển sang tạo campaign trực tiếp thay Meta thủ công.',
    url: 'https://nms.ikameglobal.com',
    category: 'Vận hành',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-huy',
    createdByName: 'Platform – BS Team',
    iconMode: 'preset',
    presetIcon: 'rocket',
    presetColor: 'orange',
    baseStars: 116,
    createdAt: '23/04/2026',
    builtWithAI: true,
    impactTag: '100% team UA sử dụng',
  },
  {
    id: 'capp-bi-platform',
    name: 'BI Platform · Data Explorer',
    shortDesc: 'Dashboard tập trung của Data Team tích hợp Proactive Insight (cảnh báo biến động & gợi ý hành động), Explorer không cần code và Segmentation.',
    url: 'https://bi.ikameglobal.com',
    category: 'Vận hành',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-huy',
    createdByName: 'Data Team',
    iconMode: 'preset',
    presetIcon: 'chart',
    presetColor: 'green',
    baseStars: 104,
    createdAt: '02/07/2026',
    builtWithAI: true,
    impactTag: 'Proactive Insight · No-code',
  },
  {
    id: 'capp-iqa-triage',
    name: 'iQA · AI Test & Auto Click',
    shortDesc: 'Công cụ của Platform – BS Team giúp AI học từ test case có sẵn để mở rộng case tương tự, kết hợp Auto Click tăng tốc kiểm thử cùng BE.',
    url: 'https://iqa.ikameglobal.com',
    category: 'Công việc',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-an',
    createdByName: 'Platform – BS Team',
    iconMode: 'preset',
    presetIcon: 'shield',
    presetColor: 'blue',
    baseStars: 96,
    createdAt: '23/04/2026',
    builtWithAI: true,
    impactTag: 'AI mở rộng test case',
  },
  {
    id: 'capp-ai-prompts',
    name: 'iKame Prompt Library',
    shortDesc: 'Thư viện mẫu prompt AI giúp viết báo cáo tuần, review tài liệu và tóm tắt họp cực nhanh cho các team.',
    url: 'https://iwiki.ikameglobal.com',
    category: 'Tri thức',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-mai',
    createdByName: 'Nguyễn Đức Long',
    iconMode: 'preset',
    presetIcon: 'code',
    presetColor: 'rose',
    baseStars: 88,
    createdAt: '20/11/2026',
    builtWithAI: true,
    impactTag: 'Tiết kiệm 3h/tuần',
  },
  {
    id: 'capp-mentors-day-app',
    name: 'Tri ân Mentor’s Day 20/11',
    shortDesc: 'Mini-app Google Apps Script gửi lời cảm ơn tới Mentor, Trainer và đồng đội nhân dịp Mentor’s Day 2026 (đã chốt gửi 12h 20/11).',
    url: 'https://script.google.com/a/macros/ikameglobal.com/s/AKfycbzPlXj5dr6tgsU7C8rzrJx-aPLpx_7tOFihDwPDAad1M8qR1CALL_RsPViHRFNvN8y7/exec',
    category: 'Tiện ích',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-ngoc',
    createdByName: 'Lê Bảo Ngọc · COM',
    iconMode: 'preset',
    presetIcon: 'message',
    presetColor: 'blue',
    baseStars: 79,
    createdAt: '18/11/2026',
    builtWithAI: false,
    impactTag: 'Google Apps Script · 20/11',
  },
];

const PresetGlyph: React.FC<{ iconKey: PresetIconKey; size: number }> = ({ iconKey, size }) => {
  switch (iconKey) {
    case 'rocket':
      return <Rocket size={size} />;
    case 'sparkles':
      return <Sparkles size={size} />;
    case 'chart':
      return <BarChart3 size={size} />;
    case 'calendar':
      return <Calendar size={size} />;
    case 'folder':
      return <FolderKanban size={size} />;
    case 'shield':
      return <ShieldCheck size={size} />;
    case 'bot':
      return <Bot size={size} />;
    case 'globe':
      return <Globe size={size} />;
    case 'code':
      return <Code2 size={size} />;
    case 'message':
      return <MessageSquare size={size} />;
    case 'book':
      return <BookOpen size={size} />;
    case 'wallet':
      return <Wallet size={size} />;
  }
};

/**
 * Unified iKame Brand Folded-Ribbon Product Logos (Google Geometric Craft × iKame Flame Orange).
 * Shared DNA: transparent 48x48 geometric grid, signature iKame Orange palette
 * (#F76226 primary, #FF8F4C bright ember, #FFB347 warm gold highlight, #D9480F & #C2410C fold creases).
 */
export const OfficialAppGlyph: React.FC<{
  brandId: OfficialWorkspaceApp['brandId'];
  size?: number;
}> = ({ brandId, size = 44 }) => {
  // 1. iCheck — Folded interlocking frame + crisp verified checkmark in iKame Flame Orange
  if (brandId === 'icheck') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Top bar (Primary iKame Orange) */}
        <path d="M12 7 H36 C38.8 7 41 9.2 41 12 V13.5 H7 V12 C7 9.2 9.2 7 12 7 Z" fill="#F76226" />
        {/* Left bar (Bright Ember) */}
        <rect x="7" y="13.5" width="6.5" height="21" fill="#FF8F4C" />
        {/* Right bar (Primary iKame Orange) */}
        <rect x="34.5" y="13.5" width="6.5" height="21" fill="#F76226" />
        {/* Bottom bar (Warm Flame Gold) */}
        <rect x="13.5" y="34.5" width="21" height="6.5" fill="#FFB347" />
        {/* Dimensional Folded Corner Overlaps */}
        <path d="M12 7 H13.5 V13.5 H7 V12 C7 9.2 9.2 7 12 7 Z" fill="#D9480F" />
        <path d="M34.5 7 H36 C38.8 7 41 9.2 41 12 V13.5 H34.5 V7 Z" fill="#C2410C" />
        <path d="M7 34.5 H13.5 V41 H12 C9.2 41 7 38.8 7 36 Z" fill="#E8590C" />
        {/* Signature folded dog-ear bottom-right corner */}
        <path d="M34.5 34.5 H41 L34.5 41 Z" fill="#C2410C" />
        {/* Crisp Verified Checkmark */}
        <path
          d="M17.5 24.5 L22 29 L31 19"
          fill="none"
          stroke="#F76226"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  // 2. iGoal — Concentric Orbit Target + Ascending 45° Growth Arrow in iKame Flame Orange
  if (brandId === 'igoal') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Top-left arc (Primary Orange) */}
        <path d="M9.5 24 A14.5 14.5 0 0 1 24 9.5" fill="none" stroke="#F76226" strokeWidth="5.8" strokeLinecap="round" />
        {/* Top-right arc opening for arrow (Bright Ember) */}
        <path d="M24 9.5 A14.5 14.5 0 0 1 31.6 11.6" fill="none" stroke="#FF8F4C" strokeWidth="5.8" strokeLinecap="round" />
        {/* Bottom-right arc (Warm Flame) */}
        <path d="M38.5 24 A14.5 14.5 0 0 1 24 38.5" fill="none" stroke="#FF7A33" strokeWidth="5.8" strokeLinecap="round" />
        {/* Bottom-left arc (Sunlit Gold-Orange) */}
        <path d="M24 38.5 A14.5 14.5 0 0 1 9.5 24" fill="none" stroke="#FFB347" strokeWidth="5.8" strokeLinecap="round" />
        {/* Fold overlap accents at cardinal joints */}
        <circle cx="24" cy="9.5" r="2.9" fill="#D9480F" />
        <circle cx="9.5" cy="24" r="2.9" fill="#E8590C" />
        <circle cx="24" cy="38.5" r="2.9" fill="#D9480F" />
        {/* Inner precision target ring + bullseye */}
        <circle cx="24" cy="24" r="6.2" fill="none" stroke="#FF8F4C" strokeWidth="3.2" />
        <circle cx="24" cy="24" r="2.6" fill="#C2410C" />
        {/* 45° Precision Trajectory Arrow piercing cleanly from top-right */}
        <path d="M28.2 19.8 L40.5 7.5" stroke="#C2410C" strokeWidth="3.6" strokeLinecap="round" />
        <path d="M33.2 7.5 H40.5 V14.8" fill="none" stroke="#F76226" strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  // 3. iWiki — Folded Open Knowledge Book + 4-Point AI Flame Spark
  if (brandId === 'iwiki') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Left page outer ribbon (Primary iKame Orange) */}
        <path
          d="M7 16.5 C7 14 9 12 11.5 12 H19.5 C22 12 24 14 24 16.5 V38.5 C24 36.2 22 34.5 19.5 34.5 H11.5 C9 34.5 7 32.5 7 30 Z"
          fill="#F76226"
        />
        {/* Left page inner clean paper cutout */}
        <path
          d="M12.2 17.2 H18.8 C19.7 17.2 20.5 18 20.5 18.9 V29.6 H12.2 Z"
          fill="#FFFFFF"
          opacity="0.94"
        />
        {/* Right page outer ribbon (Warm Flame Gold) */}
        <path
          d="M41 16.5 C41 14 39 12 36.5 12 H28.5 C26 12 24 14 24 16.5 V38.5 C24 36.2 26 34.5 28.5 34.5 H36.5 C39 34.5 41 32.5 41 30 Z"
          fill="#FFB347"
        />
        {/* Right page folded lower edge (Bright Ember) */}
        <path
          d="M24 38.5 C24 36.2 26 34.5 28.5 34.5 H36.5 C39 34.5 41 32.5 41 30 V26.5 H24 Z"
          fill="#FF823A"
        />
        {/* Right page inner clean paper cutout */}
        <path
          d="M27.5 18.9 C27.5 18 28.3 17.2 29.2 17.2 H35.8 V29.6 H27.5 Z"
          fill="#FFFFFF"
          opacity="0.94"
        />
        {/* Deep folded center spine */}
        <path d="M22.2 15.5 C22.2 13.8 23 12.6 24 12.6 C25 12.6 25.8 13.8 25.8 15.5 V38.5 H22.2 Z" fill="#C2410C" />
        {/* 4-point iWiki AI Spark crowning the open book */}
        <path
          d="M24 3.5 C24.6 7.1 26.4 8.9 30 9.5 C26.4 10.1 24.6 11.9 24 15.5 C23.4 11.9 21.6 10.1 18 9.5 C21.6 8.9 23.4 7.1 24 3.5 Z"
          fill="#F76226"
        />
      </svg>
    );
  }

  // 4. iNews — Interlocking Dual Folded Speech Ribbon in iKame Flame Orange
  if (brandId === 'icom') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Back/top-right offset broadcast ribbon (Warm Gold-Orange) */}
        <path
          d="M17 8 H37 C39.8 8 42 10.2 42 13 V25 C42 27.8 39.8 30 37 30 H35 V15 C35 12.8 33.2 11 31 11 H17 Z"
          fill="#FFB347"
        />
        {/* Left vertical bar of front bubble (Bright Ember) */}
        <path d="M11 13 H12.5 V33 H6 V18 C6 15.2 8.2 13 11 13 Z" fill="#FF8F4C" />
        {/* Top bar of front bubble (Primary iKame Orange) */}
        <path d="M11 13 H31 C33.8 13 36 15.2 36 18 V19.5 H12.5 V13 Z" fill="#F76226" />
        {/* Right bar of front bubble (Warm Ember) */}
        <rect x="29.5" y="19.5" width="6.5" height="10" fill="#FF823A" />
        {/* Bottom bar + signature speech tail (Primary iKame Orange) */}
        <path d="M6 29.5 H36 V31 C36 33.8 33.8 36 31 36 H15.5 L6 42.5 Z" fill="#F76226" />
        {/* Dimensional Folded Corner Overlaps */}
        <path d="M11 13 H12.5 V19.5 H6 V18 C6 15.2 8.2 13 11 13 Z" fill="#D9480F" />
        <path d="M29.5 13 H31 C33.8 13 36 15.2 36 18 V19.5 H29.5 Z" fill="#C2410C" />
        <path d="M6 29.5 H12.5 V36 H6 Z" fill="#D9480F" />
        <path d="M29.5 29.5 H36 V31 C36 33.8 33.8 36 31 36 H29.5 Z" fill="#C2410C" />
        {/* Clean signal line inside white center */}
        <rect x="16" y="23.2" width="10" height="3" rx="1.5" fill="#F76226" />
      </svg>
    );
  }

  // 5. ITPlatform — 3-Layer Geometric Isometric Prism Stack in iKame Flame Orange
  if (brandId === 'itplatform') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Top Isometric Diamond (Split Left Primary Orange / Right Deep Fold) */}
        <path d="M24 6.5 L41 15.5 L24 24.5 L7 15.5 Z" fill="#F76226" />
        <path d="M24 6.5 L41 15.5 L24 24.5 Z" fill="#D9480F" />
        {/* Crisp center diamond aperture */}
        <path d="M24 12 L31.2 15.5 L24 19 L16.8 15.5 Z" fill="#FFFFFF" />
        {/* Middle Chevron Ribbon (Bright Ember + Warm Gold) */}
        <path d="M8.5 23.5 L24 31.8" fill="none" stroke="#FF8F4C" strokeWidth="5.2" strokeLinecap="round" />
        <path d="M24 31.8 L39.5 23.5" fill="none" stroke="#FFB347" strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="24" cy="31.8" r="2.6" fill="#D9480F" />
        {/* Bottom Chevron Ribbon (Primary Orange + Deep Burnt Tangerine) */}
        <path d="M8.5 32.5 L24 40.8" fill="none" stroke="#F76226" strokeWidth="5.2" strokeLinecap="round" />
        <path d="M24 40.8 L39.5 32.5" fill="none" stroke="#E8590C" strokeWidth="5.2" strokeLinecap="round" />
        <circle cx="24" cy="40.8" r="2.6" fill="#C2410C" />
      </svg>
    );
  }

  // 6. iRefer — Interlocking Ribbon Link & Ambassador Flame Spark
  if (brandId === 'irefer') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Left-Bottom Capsule Arc (Primary Orange + Bright Ember) */}
        <path
          d="M21 15.5 L12.5 24 C8.8 27.7 8.8 33.8 12.5 37.5 C16.2 41.2 22.3 41.2 26 37.5 L30.5 33"
          fill="none"
          stroke="#F76226"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M12.5 37.5 C16.2 41.2 22.3 41.2 26 37.5 L30.5 33"
          fill="none"
          stroke="#FF8F4C"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Right-Top Capsule Arc (Warm Gold + Primary Orange) */}
        <path
          d="M27 32.5 L35.5 24 C39.2 20.3 39.2 14.2 35.5 10.5 C31.8 6.8 25.7 6.8 22 10.5 L17.5 15"
          fill="none"
          stroke="#FFB347"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M35.5 10.5 C31.8 6.8 25.7 6.8 22 10.5 L17.5 15"
          fill="none"
          stroke="#F76226"
          strokeWidth="6"
          strokeLinecap="round"
        />
        {/* Crisp Folded Interlock Bridge */}
        <path d="M18.5 29.5 L29.5 18.5" stroke="#C2410C" strokeWidth="5.6" strokeLinecap="round" />
        {/* Warm Ambassador Flame Spark */}
        <circle cx="13" cy="13" r="3.4" fill="#F76226" />
      </svg>
    );
  }

  // 7. iFinance — 4-Layer Stacked Folded Wallet Cards in Graduated iKame Flame Tones
  if (brandId === 'ifinance') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Back layer 1 (Soft Apricot Highlight) */}
        <rect x="7" y="9" width="34" height="14" rx="4.8" fill="#FDBA74" />
        {/* Layer 2 (Warm Flame Gold) */}
        <rect x="7" y="14.5" width="34" height="14" rx="4.8" fill="#FFA04C" />
        {/* Layer 3 (Bright Tangerine) */}
        <rect x="7" y="20" width="34" height="14" rx="4.8" fill="#FF7E36" />
        {/* Front Wallet Pocket with curved notch (Primary iKame Orange) */}
        <path
          d="M7 25.2 H17 C18.7 29.2 21.1 31 24 31 C26.9 31 29.3 29.2 31 25.2 H41 V34.8 C41 37.7 38.7 40 35.8 40 H12.2 C9.3 40 7 37.7 7 34.8 Z"
          fill="#F76226"
        />
        {/* Subtle deep fold lip along notch */}
        <path
          d="M17 25.2 C18.7 29.2 21.1 31 24 31 C26.9 31 29.3 29.2 31 25.2"
          fill="none"
          stroke="#C2410C"
          strokeWidth="1.8"
        />
      </svg>
    );
  }

  // 8. iHiring — Folded Talent Briefcase & Envelope Prism in iKame Flame Orange
  if (brandId === 'ihiring') {
    return (
      <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
        {/* Top Handle Arch (Deep Burnt Tangerine) */}
        <path
          d="M17.5 15 V11.5 C17.5 9.6 19.1 8 21 8 H27 C28.9 8 30.5 9.6 30.5 11.5 V15"
          fill="none"
          stroke="#C2410C"
          strokeWidth="4.4"
          strokeLinecap="round"
        />
        {/* Left Body Ribbon (Bright Ember) */}
        <path d="M11 15 H13.5 V39 H11 C8.2 39 6 36.8 6 34 V20 C6 17.2 8.2 15 11 15 Z" fill="#FF8F4C" />
        {/* Right Body Ribbon (Warm Flame Gold) */}
        <path d="M34.5 15 H37 C39.8 15 42 17.2 42 20 V34 C42 36.8 39.8 39 37 39 H34.5 Z" fill="#FFB347" />
        {/* Bottom Ribbon (Deep Tangerine) */}
        <rect x="13.5" y="32.5" width="21" height="6.5" fill="#E8590C" />
        {/* Top Folded V-Flap Ribbon (Primary iKame Orange) */}
        <path d="M11 15 H37 L24 26.5 Z" fill="#F76226" />
        {/* Corner Fold Overlaps */}
        <path d="M6 32.5 H13.5 V39 H11 C8.2 39 6 36.8 6 34 Z" fill="#C2410C" />
        <path d="M34.5 32.5 H42 V34 C42 36.8 39.8 39 37 39 H34.5 Z" fill="#D9480F" />
        <path d="M11 15 H13.5 V21.5 L6 18.5 C6.5 16.5 8.5 15 11 15 Z" fill="#D9480F" />
        <path d="M34.5 15 H37 C39.5 15 41.5 16.5 42 18.5 L34.5 21.5 Z" fill="#D9480F" />
        {/* Center Diamond Clasp */}
        <rect x="21" y="23.2" width="6" height="6" rx="1.6" transform="rotate(45 24 26.2)" fill="#FFB347" stroke="#FFFFFF" strokeWidth="1.5" />
      </svg>
    );
  }

  // 9. Hồ sơ HRIS — Segmented iKame Flame Halo Ring + Clean Person Mark
  return (
    <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" style={{ flexShrink: 0, display: 'block' }}>
      {/* 4-Arc Graduated iKame Flame Halo Ring */}
      <path d="M9.5 17.5 A17 17 0 0 1 32 9" fill="none" stroke="#F76226" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M36 12.2 A17 17 0 0 1 39.2 31.5" fill="none" stroke="#FF8F4C" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M36.2 35.6 A17 17 0 0 1 13.8 37.6" fill="none" stroke="#D9480F" strokeWidth="4.6" strokeLinecap="round" />
      <path d="M10.2 34 A17 17 0 0 1 7.8 21.8" fill="none" stroke="#FFB347" strokeWidth="4.6" strokeLinecap="round" />
      {/* Clean Geometric Person Silhouette */}
      <circle cx="24" cy="19.5" r="4.8" fill="#D9480F" />
      <path d="M15.2 32.8 C16.4 28 19.8 26 24 26 C28.2 26 31.6 28 32.8 32.8" fill="#F76226" />
    </svg>
  );
};

/** Renders either an uploaded custom image, a bespoke indie brand logo for featured iKamer-built apps, or a preset icon */
export const CustomAppGlyph: React.FC<{
  app: Pick<CustomWorkspaceApp, 'iconMode' | 'presetIcon' | 'presetColor' | 'uploadedIconDataUrl' | 'name'> & {
    id?: string;
  };
  size?: number;
}> = ({ app, size = 44 }) => {
  const uid = React.useId().replace(/:/g, '');
  const radius = Math.round(size * 0.27);

  if (app.iconMode === 'upload' && app.uploadedIconDataUrl) {
    return (
      <img
        src={app.uploadedIconDataUrl}
        alt={app.name}
        style={{
          width: size,
          height: size,
          borderRadius: radius,
          objectFit: 'cover',
          display: 'block',
          flexShrink: 0,
          border: '1px solid var(--border-subtle)',
        }}
      />
    );
  }

  const wrapStyle: React.CSSProperties = {
    width: size,
    height: size,
    borderRadius: radius,
    overflow: 'hidden',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.14)',
  };

  // 1. iMarket — Playful Boutique Storefront & Striped Market Awning
  if (app.id === 'capp-imarket') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id={`mk-bg-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF7ED" />
              <stop offset="100%" stopColor="#FDE68A" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill={`url(#mk-bg-${uid})`} />
          {/* Market Stall Body */}
          <rect x="11" y="21" width="26" height="17" rx="4" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.6" />
          {/* Striped Awning */}
          <path d="M9 17.5 C9 13.5 11.5 11 15 11 H33 C36.5 11 39 13.5 39 17.5 V21 H9 V17.5 Z" fill="#FF5A36" />
          <path d="M16 11 H22 V21 H16 Z" fill="#FFFFFF" />
          <path d="M26 11 H32 V21 H26 Z" fill="#FFFFFF" />
          {/* Scalloped Awning Trim */}
          <circle cx="12.5" cy="21" r="3.5" fill="#FF5A36" />
          <circle cx="19" cy="21" r="3.5" fill="#FDE047" />
          <circle cx="24" cy="21" r="3.5" fill="#FF5A36" />
          <circle cx="29" cy="21" r="3.5" fill="#FDE047" />
          <circle cx="35.5" cy="21" r="3.5" fill="#FF5A36" />
          {/* Smiling Shopping Bag Tag */}
          <path d="M19.5 29 C20.5 32 27.5 32 28.5 29" stroke="#EA580C" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="19" cy="27" r="1.4" fill="#EA580C" />
          <circle cx="29" cy="27" r="1.4" fill="#EA580C" />
        </svg>
      </span>
    );
  }

  // 2. iKamera — Obsidian Cinema Lens + Iridescent AI Optical Flare + REC Dot
  if (app.id === 'capp-ikamera') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id={`km-bg-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#2E1065" />
            </linearGradient>
            <linearGradient id={`km-ring-${uid}`} x1="10" y1="10" x2="38" y2="38" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="52%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#F472B6" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill={`url(#km-bg-${uid})`} />
          {/* Outer Cinema Aperture Ring */}
          <circle cx="24" cy="25" r="14" stroke={`url(#km-ring-${uid})`} strokeWidth="3.2" fill="#0B1120" />
          {/* Inner Optical Glass */}
          <circle cx="24" cy="25" r="8.2" fill={`url(#km-ring-${uid})`} opacity="0.22" />
          <circle cx="24" cy="25" r="5.4" stroke="#E879F9" strokeWidth="1.5" fill="#1E1B4B" />
          {/* 4-point AI Star Glint */}
          <path d="M24 19.2 L25.3 23.7 L29.8 25 L25.3 26.3 L24 30.8 L22.7 26.3 L18.2 25 L22.7 23.7 Z" fill="#FFFFFF" />
          {/* Specular Lens Highlight */}
          <circle cx="29.5" cy="19.5" r="1.8" fill="#38BDF8" opacity="0.85" />
          {/* Live REC Indicator */}
          <circle cx="37.5" cy="10.5" r="2.8" fill="#EF4444" />
        </svg>
      </span>
    );
  }

  // 3. NMS — Electric Teal AdTech Network Constellation & Live Campaign Bolt
  if (app.id === 'capp-nms') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id={`nms-bg-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#042F2E" />
              <stop offset="100%" stopColor="#0D9488" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill={`url(#nms-bg-${uid})`} />
          {/* Radar Rings */}
          <circle cx="24" cy="24" r="16" stroke="#5EEAD4" strokeOpacity="0.24" strokeWidth="1.2" strokeDasharray="3 3" />
          {/* Constellation Links */}
          <path d="M13 31 L22 22 L30 26 L36 14" stroke="#2DD4BF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M13 17 L22 22 L21 35" stroke="#99F6E4" strokeOpacity="0.55" strokeWidth="1.6" strokeLinecap="round" />
          {/* Network Nodes */}
          <circle cx="13" cy="31" r="3.2" fill="#5EEAD4" />
          <circle cx="13" cy="17" r="2.4" fill="#99F6E4" />
          <circle cx="21" cy="35" r="2.4" fill="#99F6E4" />
          <circle cx="22" cy="22" r="3.6" fill="#FFFFFF" />
          <circle cx="30" cy="26" r="3.2" fill="#34D399" />
          {/* Peak Campaign Pulse Star */}
          <circle cx="36" cy="14" r="4.2" fill="#FACC15" />
          <circle cx="36" cy="14" r="2" fill="#FFFFFF" />
        </svg>
      </span>
    );
  }

  // 4. BI Platform — Modern Cobalt Glass Bars + Proactive Insight Curve
  if (app.id === 'capp-bi-platform') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id={`bi-bg-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E3A8A" />
              <stop offset="100%" stopColor="#0284C7" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill={`url(#bi-bg-${uid})`} />
          {/* Glass Metric Bars */}
          <rect x="10" y="27" width="6.5" height="11" rx="2.5" fill="#93C5FD" fillOpacity="0.55" />
          <rect x="20.5" y="21" width="6.5" height="17" rx="2.5" fill="#BAE6FD" fillOpacity="0.82" />
          <rect x="31" y="14" width="6.5" height="24" rx="2.5" fill="#FFFFFF" />
          {/* Rising Proactive Insight Curve */}
          <path d="M11 22 C17 21 20 14 26 15 C30 15.6 33 12 36 9.5" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="36.5" cy="9.5" r="3.3" fill="#FBBF24" stroke="#1E3A8A" strokeWidth="1.2" />
        </svg>
      </span>
    );
  }

  // 5. iQA — Cyber Slate-Indigo Hex Shield + Emerald Pass Check + Auto-Click Ripple
  if (app.id === 'capp-iqa-triage') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id={`qa-bg-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#3730A3" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill={`url(#qa-bg-${uid})`} />
          {/* Hexagonal Quality Shield */}
          <path
            d="M24 9 L36 14.5 V24.5 C36 31.8 30.8 36.8 24 39.5 C17.2 36.8 12 31.8 12 24.5 V14.5 Z"
            fill="#0F172A"
            fillOpacity="0.65"
            stroke="#818CF8"
            strokeWidth="2.2"
          />
          {/* Neon Emerald Verification Check */}
          <path d="M18.5 24.2 L22.2 28 L30.2 19.6" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
          {/* Auto-Click Target Ripple at Bottom Right */}
          <circle cx="35.5" cy="35.5" r="4.8" fill="#6366F1" stroke="#E0E7FF" strokeWidth="1.4" />
          <circle cx="35.5" cy="35.5" r="1.7" fill="#FFFFFF" />
        </svg>
      </span>
    );
  }

  // 6. iKame Prompt Library — Rich Magenta-Plum Editorial Terminal & Spark
  if (app.id === 'capp-ai-prompts') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id={`pr-bg-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4C1D95" />
              <stop offset="55%" stopColor="#9333EA" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill={`url(#pr-bg-${uid})`} />
          {/* Prompt Glass Card */}
          <rect x="9" y="13" width="30" height="23" rx="6" fill="#FFFFFF" fillOpacity="0.14" stroke="#FFFFFF" strokeOpacity="0.34" strokeWidth="1.4" />
          {/* Command Chevron >_ */}
          <path d="M15.5 21 L20.5 25 L15.5 29" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M23.5 29 H31" stroke="#FDE68A" strokeWidth="2.8" strokeLinecap="round" />
          {/* Floating AI Spark */}
          <path d="M34 9.5 L35.2 13.3 L39 14.5 L35.2 15.7 L34 19.5 L32.8 15.7 L29 14.5 L32.8 13.3 Z" fill="#FDE047" />
        </svg>
      </span>
    );
  }

  // 7. Tri ân Mentor's Day — Warm Blush Gratitude Envelope & Coral Heart Wax Seal
  if (app.id === 'capp-mentors-day-app') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <defs>
            <linearGradient id={`md-bg-${uid}`} x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFF1F2" />
              <stop offset="100%" stopColor="#FECDD3" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" fill={`url(#md-bg-${uid})`} />
          {/* Crisp Paper Envelope */}
          <rect x="9" y="14" width="30" height="21" rx="4.5" fill="#FFFFFF" stroke="#FB7185" strokeWidth="1.8" />
          <path d="M10.5 15.5 L24 26 L37.5 15.5" stroke="#FDA4AF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          {/* Coral-Rose Heart Seal */}
          <path
            d="M24 30.8 C24 30.8 18.2 27.2 18.2 23.7 C18.2 21.8 19.7 20.5 21.4 20.5 C22.6 20.5 23.5 21.1 24 22 C24.5 21.1 25.4 20.5 26.6 20.5 C28.3 20.5 29.8 21.8 29.8 23.7 C29.8 27.2 24 30.8 24 30.8 Z"
            fill="#E11D48"
          />
          {/* Golden Gratitude Sparkle */}
          <circle cx="37" cy="11" r="2.2" fill="#F59E0B" />
          <circle cx="11.5" cy="11" r="1.5" fill="#FB7185" />
        </svg>
      </span>
    );
  }

  // 8. Sprint 24 Tracker — Crisp Kanban Sky Board
  if (app.id === 'capp-sprint-board') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" fill="#EFF6FF" />
          <rect x="9" y="11" width="8.5" height="26" rx="3" fill="#3B82F6" />
          <rect x="19.8" y="11" width="8.5" height="19" rx="3" fill="#06B6D4" />
          <rect x="30.5" y="11" width="8.5" height="13" rx="3" fill="#10B981" />
        </svg>
      </span>
    );
  }

  // 9. QA Release Checklist — Crisp Mint Clipboard
  if (app.id === 'capp-qa-checklist') {
    return (
      <span style={wrapStyle} aria-hidden="true">
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none">
          <rect width="48" height="48" fill="#ECFDF5" />
          <rect x="12" y="11" width="24" height="28" rx="4.5" fill="#FFFFFF" stroke="#10B981" strokeWidth="2" />
          <rect x="19" y="8" width="10" height="5" rx="2" fill="#059669" />
          <path d="M17 20 L19.2 22.2 L23 18.4" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 20.5 H31" stroke="#6EE7B7" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M17 28 L19.2 30.2 L23 26.4" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M26 28.5 H31" stroke="#6EE7B7" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </span>
    );
  }

  // Fallback for user-created custom apps using Preset Icon + Color picker
  const palette = PRESET_COLORS[app.presetColor] || PRESET_COLORS.blue;
  return (
    <span
      style={{
        width: size,
        height: size,
        borderRadius: radius,
        background: palette.grad,
        color: '#FFFFFF',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.28), 0 4px 12px rgba(15, 23, 42, 0.14)',
      }}
    >
      <PresetGlyph iconKey={app.presetIcon} size={Math.round(size * 0.48)} />
    </span>
  );
};

/** Helper to convert an OfficialWorkspaceApp or CustomWorkspaceApp into InternalApp for SSO Handoff Modal */
export function toLaunchableInternalApp(
  item: { id: string; name: string; shortDesc: string; url: string; category: WorkspaceAppCategory }
): InternalApp {
  return {
    id: item.id,
    name: item.name,
    shortDesc: item.shortDesc,
    category: item.category === 'Nhân sự' ? 'Nhân sự' : item.category === 'Tri thức' ? 'Tri thức' : 'Công việc',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    ssoUrl: item.url,
    iconKey: 'layers',
    accentBg: '#E8F0FE',
    accentFg: '#1A73E8',
  };
}

export const BriefcaseFallback = Briefcase;
