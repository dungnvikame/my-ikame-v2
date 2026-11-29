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
    tagline: 'Chấm công 1 chạm, phép rõ từng giờ',
    shortDesc: 'Chấm công thời gian thực, theo dõi ngày phép, gửi đề xuất và phê duyệt nhanh qua Slack.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/icheck',
    ssoUrl: 'https://icheck.ikame.vn/sso',
    baseStars: 174,
    statusNote: 'Tích hợp Home',
    accentHex: '#0F9D58',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(52, 211, 153, 0.2), transparent 72%)',
  },
  {
    id: 'app-igoal',
    brandId: 'igoal',
    name: 'iGoal',
    tagline: 'Đích đến rõ ràng, phản hồi 360°',
    shortDesc: 'Quản trị OKR, My EKS theo 3 hướng, báo cáo 4 hạng mục, Checkpoint 6 bước và Feedback 360.',
    category: 'Công việc',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/igoal/my-eks',
    ssoUrl: 'https://igoal.ikame.vn/sso',
    baseStars: 162,
    statusNote: 'Phiên bản V2',
    accentHex: '#1A73E8',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(66, 133, 244, 0.2), transparent 72%)',
  },
  {
    id: 'app-iwiki',
    brandId: 'iwiki',
    name: 'iWiki',
    tagline: 'Bộ não tri thức tích hợp iWiki AI',
    shortDesc: 'Tìm kiếm toàn văn theo Space và hỏi đáp iWiki AI trích nguồn trực tiếp từ tài liệu chuẩn.',
    category: 'Tri thức',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/iwiki',
    ssoUrl: 'https://iwiki.ikame.vn/sso',
    baseStars: 149,
    statusNote: 'iWiki AI',
    accentHex: '#EA580C',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(251, 191, 36, 0.22), transparent 72%)',
  },
  {
    id: 'app-icom',
    brandId: 'icom',
    name: 'iCom',
    tagline: 'Truyền thông chính thống & Kudos',
    shortDesc: 'Kênh bản tin COM chính thống, gửi Kudos ghi nhận đồng đội và Hub Sự kiện toàn công ty.',
    category: 'Vận hành',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/icom/feed',
    ssoUrl: 'https://icom.ikame.vn/sso',
    baseStars: 136,
    statusNote: 'Bản tin COM',
    accentHex: '#7C3AED',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(192, 132, 252, 0.2), transparent 72%)',
  },
  {
    id: 'app-itplatform',
    brandId: 'itplatform',
    name: 'ITPlatform',
    tagline: 'Hỗ trợ IT & thiết bị chuẩn 5/5',
    shortDesc: 'Cổng tiếp nhận tập trung mọi yêu cầu IT, cấp thiết bị, tài khoản cho từng iKamer & Team.',
    category: 'Vận hành',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/my-requests',
    ssoUrl: 'https://it.ikame.vn/sso',
    baseStars: 121,
    statusNote: '★ 5/5 hài lòng',
    accentHex: '#4F46E5',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(129, 140, 248, 0.2), transparent 72%)',
  },
  {
    id: 'app-irefer',
    brandId: 'irefer',
    name: 'iRefer',
    tagline: 'Đại sứ góp lửa kết nối nhân tài',
    shortDesc: 'Giới thiệu ứng viên tài năng, theo dõi tiến trình CV minh bạch, tích điểm và Leaderboard.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    ssoUrl: 'https://irefer.ikame.vn/sso',
    baseStars: 108,
    statusNote: 'SSO tự động',
    accentHex: '#DB2777',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(244, 114, 182, 0.2), transparent 72%)',
  },
  {
    id: 'app-ifinance',
    brandId: 'ifinance',
    name: 'iFinance',
    tagline: 'Dự toán, hạn mức & thanh toán gọn',
    shortDesc: 'Quản lý dự toán sự kiện, yêu cầu chi, kiểm tra hạn mức, phê duyệt thanh toán và chứng từ.',
    category: 'Vận hành',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    ssoUrl: 'https://ifinance.ikame.vn/sso',
    baseStars: 94,
    statusNote: 'SSO tự động',
    accentHex: '#047857',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(16, 185, 129, 0.19), transparent 72%)',
  },
  {
    id: 'app-ihiring',
    brandId: 'ihiring',
    name: 'iHiring',
    tagline: 'Tuyển dụng số hoá cùng đội ngũ TA',
    shortDesc: 'Quản lý phễu ứng viên, đánh giá CV và điều phối lịch phỏng vấn cho Hiring Manager.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    ssoUrl: 'https://ihiring.ikame.vn/sso',
    baseStars: 82,
    statusNote: 'TA & Manager',
    accentHex: '#0284C7',
    auraSoft: 'radial-gradient(240px 115px at 90% 0%, rgba(56, 189, 248, 0.2), transparent 72%)',
  },
  {
    id: 'app-ihrm',
    brandId: 'hris',
    name: 'Hồ sơ HRIS',
    tagline: 'Hồ sơ, hợp đồng & tài sản cá nhân',
    shortDesc: 'Hệ thống nhân sự gốc: xem thông tin cá nhân, cơ cấu phòng ban, hợp đồng và tài liệu.',
    category: 'Nhân sự',
    allowedRoles: ['member', 'manager', 'com_admin', 'finance'],
    internalRoute: '/profile',
    ssoUrl: 'https://ihrm.ikame.vn/sso',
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
    id: 'capp-ai-prompts',
    name: 'iKame Prompt Library',
    shortDesc: 'Thư viện mẫu prompt AI giúp viết báo cáo tuần, review tài liệu và tóm tắt họp cực nhanh.',
    url: 'https://iwiki.ikame.vn/prompts',
    category: 'Tri thức',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-mai',
    createdByName: 'Nguyễn Đức Long',
    iconMode: 'preset',
    presetIcon: 'bot',
    presetColor: 'violet',
    baseStars: 134,
    createdAt: '20/11/2026',
    builtWithAI: true,
    impactTag: 'Tiết kiệm 3h/tuần',
  },
  {
    id: 'capp-meeting-action-ai',
    name: 'Meeting Notes → Action AI',
    shortDesc: 'Dán biên bản họp, AI tự bóc đầu việc, gán owner và deadline sẵn để đẩy sang Asana trong 10 giây.',
    url: 'https://apps.ikame.vn/meeting-ai',
    category: 'Công việc',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-huy',
    createdByName: 'Phạm Gia Huy',
    iconMode: 'preset',
    presetIcon: 'code',
    presetColor: 'orange',
    baseStars: 118,
    createdAt: '22/11/2026',
    builtWithAI: true,
    impactTag: 'Vibe-coded · 10s/biên bản',
  },
  {
    id: 'capp-lunch-order',
    name: 'Đặt cơm trưa iKame',
    shortDesc: 'Tổng hợp thực đơn trưa mỗi ngày và chốt suất ăn nhanh trước 10:30 cho toàn công ty.',
    url: 'https://forms.gle/ikame-lunch',
    category: 'Tiện ích',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-ngoc',
    createdByName: 'Lê Bảo Ngọc',
    iconMode: 'preset',
    presetIcon: 'sparkles',
    presetColor: 'amber',
    baseStars: 112,
    createdAt: '18/11/2026',
    builtWithAI: false,
    impactTag: '180+ suất/ngày',
  },
  {
    id: 'capp-ux-tone-ai',
    name: 'UX Copy & Tone Studio AI',
    shortDesc: 'Kiểm tra và viết lại câu chữ UI, thông báo COM và email nội bộ chuẩn giọng văn iKame thân thiện.',
    url: 'https://apps.ikame.vn/ux-tone-ai',
    category: 'Tri thức',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-an',
    createdByName: 'Nguyễn Việt Dũng',
    iconMode: 'preset',
    presetIcon: 'sparkles',
    presetColor: 'blue',
    baseStars: 96,
    createdAt: '24/11/2026',
    builtWithAI: true,
    impactTag: 'AI Studio · Chuẩn giọng iKame',
  },
  {
    id: 'capp-cv-matcher-ai',
    name: 'CV Matcher AI cho Hiring Manager',
    shortDesc: 'So khớp nhanh CV ứng viên với JD vị trí đang tuyển, tóm tắt điểm nổi bật và gợi ý câu hỏi phỏng vấn.',
    url: 'https://apps.ikame.vn/cv-matcher',
    category: 'Nhân sự',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-mai',
    createdByName: 'Nguyễn Đức Long',
    iconMode: 'preset',
    presetIcon: 'rocket',
    presetColor: 'rose',
    baseStars: 88,
    createdAt: '23/11/2026',
    builtWithAI: true,
    impactTag: 'Rút 60% thời gian lọc CV',
  },
  {
    id: 'capp-bi-platform',
    name: 'BI Platform · KPI Pulse',
    shortDesc: 'Cổng phân tích dữ liệu tăng trưởng Apps & Games, theo dõi doanh thu và cảnh báo bất thường tự động.',
    url: 'https://bi.ikame.vn/sso',
    category: 'Vận hành',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-huy',
    createdByName: 'Phạm Gia Huy',
    iconMode: 'preset',
    presetIcon: 'chart',
    presetColor: 'green',
    baseStars: 83,
    createdAt: '19/11/2026',
    builtWithAI: true,
    impactTag: 'Hệ sinh thái Data iKame',
  },
  {
    id: 'capp-iqa-triage',
    name: 'iQA · Bug Triage Assistant',
    shortDesc: 'Tự động gom nhóm lỗi phát sinh từ Crashlytics/QA, đề xuất mức ưu tiên và gán nhanh vào Sprint.',
    url: 'https://iqa.ikame.vn/sso',
    category: 'Công việc',
    visibility: 'public',
    sharedWithIds: [],
    createdBy: 'u-an',
    createdByName: 'Nguyễn Việt Dũng',
    iconMode: 'preset',
    presetIcon: 'shield',
    presetColor: 'blue',
    baseStars: 76,
    createdAt: '21/11/2026',
    builtWithAI: true,
    impactTag: 'Hệ sinh thái QA · AI Triage',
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

  // 4. iCom — Interlocking Dual Folded Speech Ribbon in iKame Flame Orange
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

/** Renders either an uploaded custom image or a Material Design 3 gradient preset icon */
export const CustomAppGlyph: React.FC<{
  app: Pick<CustomWorkspaceApp, 'iconMode' | 'presetIcon' | 'presetColor' | 'uploadedIconDataUrl' | 'name'>;
  size?: number;
}> = ({ app, size = 44 }) => {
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
