// Customizable Quick Actions catalog & per-person defaults
// Every operational Quick Action switches straight to its native app & opens the manual form directly.
export type QuickActionCategory = 'Phổ biến' | 'Chấm công & Đơn từ' | 'Công việc & Mục tiêu' | 'Văn hoá & Công cụ';

export interface QuickActionDef {
  id: string;
  label: string;
  category: QuickActionCategory;
  iconKey:
    | 'clock'
    | 'plane'
    | 'home'
    | 'timer'
    | 'calendarClock'
    | 'award'
    | 'door'
    | 'target'
    | 'ticket'
    | 'calendarDays'
    | 'book'
    | 'users'
    | 'calendar'
    | 'user'
    | 'compass'
    | 'filePen'
    | 'fileText';
  accentBg: string;
  accentFg: string;
  kind: 'checkin' | 'ai' | 'route' | 'sso_app';
  aiPrompt?: string;
  route?: string;
  appId?: string;
  onlyNewJoiner?: boolean;
}

export const QUICK_ACTIONS_CATALOG: QuickActionDef[] = [
  // 6 Phổ biến — điều hướng thẳng sang công cụ & mở form nghiệp vụ thủ công
  {
    id: 'qa-leave',
    label: 'Xin nghỉ phép',
    category: 'Phổ biến',
    iconKey: 'plane',
    accentBg: 'var(--info-bg)',
    accentFg: 'var(--info-fg)',
    kind: 'route',
    route: '/icheck?action=leave',
  },
  {
    id: 'qa-room',
    label: 'Đặt phòng họp',
    category: 'Phổ biến',
    iconKey: 'door',
    accentBg: 'var(--info-bg)',
    accentFg: 'var(--info-fg)',
    kind: 'route',
    route: '/calendar?action=book-room',
  },
  {
    id: 'qa-weekly-report',
    label: 'Viết báo cáo tuần',
    category: 'Phổ biến',
    iconKey: 'filePen',
    accentBg: 'var(--brand-primary-subtle)',
    accentFg: 'var(--brand-primary-fg)',
    kind: 'route',
    route: '/igoal/my-eks?action=weekly-report',
  },
  {
    id: 'qa-kudos',
    label: 'Gửi Kudos',
    category: 'Phổ biến',
    iconKey: 'award',
    accentBg: 'var(--violet-bg)',
    accentFg: 'var(--violet-fg)',
    kind: 'route',
    route: '/icom/feed?compose=kudos',
  },
  {
    id: 'qa-requests',
    label: 'Đề xuất',
    category: 'Phổ biến',
    iconKey: 'fileText',
    accentBg: 'var(--success-bg)',
    accentFg: 'var(--success-fg)',
    kind: 'route',
    route: '/my-requests',
  },
  {
    id: 'qa-late',
    label: 'Đi muộn / Về sớm',
    category: 'Phổ biến',
    iconKey: 'calendarClock',
    accentBg: 'var(--warning-bg)',
    accentFg: 'var(--warning-fg)',
    kind: 'route',
    route: '/icheck?action=late',
  },

  // Chấm công & Đơn từ (mở form trực tiếp trên iCheck)
  {
    id: 'qa-checkin',
    label: 'Chấm công',
    category: 'Chấm công & Đơn từ',
    iconKey: 'clock',
    accentBg: 'var(--brand-primary-subtle)',
    accentFg: 'var(--brand-primary-fg)',
    kind: 'checkin',
  },
  {
    id: 'qa-wfh',
    label: 'Đăng ký WFH',
    category: 'Chấm công & Đơn từ',
    iconKey: 'home',
    accentBg: 'var(--success-bg)',
    accentFg: 'var(--success-fg)',
    kind: 'route',
    route: '/icheck?action=wfh',
  },
  {
    id: 'qa-forgot',
    label: 'Quên chấm công',
    category: 'Chấm công & Đơn từ',
    iconKey: 'timer',
    accentBg: 'var(--warning-bg)',
    accentFg: 'var(--warning-fg)',
    kind: 'route',
    route: '/icheck?action=forgot',
  },
  {
    id: 'qa-balance',
    label: 'Số dư phép',
    category: 'Chấm công & Đơn từ',
    iconKey: 'calendarDays',
    accentBg: 'var(--success-bg)',
    accentFg: 'var(--success-fg)',
    kind: 'route',
    route: '/icheck?action=balance',
  },

  // Công việc & Mục tiêu (mở form trực tiếp trên iGoal / Đề xuất)
  {
    id: 'qa-okr',
    label: 'Check-in OKR',
    category: 'Công việc & Mục tiêu',
    iconKey: 'target',
    accentBg: 'var(--brand-primary-subtle)',
    accentFg: 'var(--brand-primary-fg)',
    kind: 'route',
    route: '/igoal/my-eks?action=update-progress',
  },
  {
    id: 'qa-irequest',
    label: 'Tạo ticket IT',
    category: 'Công việc & Mục tiêu',
    iconKey: 'ticket',
    accentBg: 'var(--violet-bg)',
    accentFg: 'var(--violet-fg)',
    kind: 'route',
    route: '/my-requests?action=it',
  },

  // Văn hoá & Công cụ
  {
    id: 'qa-onboarding',
    label: 'Hành trình 60 ngày',
    category: 'Văn hoá & Công cụ',
    iconKey: 'compass',
    accentBg: 'var(--info-bg)',
    accentFg: 'var(--info-fg)',
    kind: 'route',
    route: '/onboarding',
    onlyNewJoiner: true,
  },
  {
    id: 'qa-iwiki',
    label: 'Mở iWiki',
    category: 'Văn hoá & Công cụ',
    iconKey: 'book',
    accentBg: 'var(--success-bg)',
    accentFg: 'var(--success-fg)',
    kind: 'route',
    route: '/iwiki',
  },
  {
    id: 'qa-people',
    label: 'Danh bạ',
    category: 'Văn hoá & Công cụ',
    iconKey: 'users',
    accentBg: 'var(--bg-subtle)',
    accentFg: 'var(--text-strong)',
    kind: 'route',
    route: '/search?tab=people',
  },
  {
    id: 'qa-events',
    label: 'Sự kiện',
    category: 'Văn hoá & Công cụ',
    iconKey: 'calendar',
    accentBg: 'var(--brand-primary-subtle)',
    accentFg: 'var(--brand-primary-fg)',
    kind: 'route',
    route: '/icom/events',
  },
  {
    id: 'qa-profile',
    label: 'Hồ sơ HRIS',
    category: 'Văn hoá & Công cụ',
    iconKey: 'user',
    accentBg: 'var(--bg-subtle)',
    accentFg: 'var(--text-strong)',
    kind: 'route',
    route: '/profile',
  },
];

export const DEFAULT_QUICK_ACTION_IDS: Record<string, string[]> = {
  'u-an': ['qa-leave', 'qa-room', 'qa-weekly-report', 'qa-kudos', 'qa-requests', 'qa-late'],
  'u-huy': ['qa-leave', 'qa-room', 'qa-weekly-report', 'qa-kudos', 'qa-requests', 'qa-late'],
  'u-mai': ['qa-leave', 'qa-room', 'qa-weekly-report', 'qa-kudos', 'qa-requests', 'qa-late'],
  'u-ngoc': ['qa-leave', 'qa-room', 'qa-weekly-report', 'qa-kudos', 'qa-requests', 'qa-late'],
};
