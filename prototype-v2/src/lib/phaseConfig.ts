export type ProductPhase = 1 | 2 | 3 | 4;

export interface PhaseFlags {
  /** Phase 2+: Kudos peer recognition & Weekly Highlights on iNews Feed */
  hasKudos: boolean;
  /** Phase 2+: iWiki knowledge base (Explore, Spaces, Saved, My Docs) */
  hasIWiki: boolean;
  /** Phase 2+: 60-day Onboarding journey, milestones, checklist, Buddy & Manager companion */
  hasOnboarding: boolean;
  /** Phase 3+: AI Assistant via MCP (/assistant, Spotlight Cmd+J, FAB, Home AI Omni-bar) */
  hasAiAssistant: boolean;
  /** Phase 3+: iWiki AI 3 modes (Nhanh, Tư duy, Pro) */
  hasIWikiAi: boolean;
  /** Phase 3+: COM Dashboard (/icom/admin) & Clubs (/icom/clubs) */
  hasComOps: boolean;
  /** Phase 3+: Multi-system requests (ITPlatform, iFinance) & multi-system tasks (Asana, iWiki) */
  hasMultiSystemRequests: boolean;
  /** Phase 4: Manager Suite (/manager/*, Team Pulse, Early Signals, Member 360°) */
  hasManagerSuite: boolean;
  /** Phase 4: Open Platform (Custom Apps, Leaderboard, AI Blueprints, iKame App Kit, Topbar Quick Links) */
  hasOpenPlatform: boolean;
}

export interface PhaseMeta {
  id: ProductPhase;
  code: string;
  shortLabel: string;
  timeline: string;
  title: string;
  goal: string;
  highlights: string[];
  newCapabilities: { label: string; route?: string; detail: string }[];
  excludedSummary: string[];
}

export const DEFAULT_PHASE: ProductPhase = 4;

export const PHASE_CATALOG: Record<ProductPhase, PhaseMeta> = {
  1: {
    id: 1,
    code: 'Phase 1',
    shortLabel: 'P1 · MVP',
    timeline: '12/2026',
    title: 'Core Workplace Suite',
    goal: 'Tạo điểm bắt đầu hữu ích cho công việc hằng ngày.',
    highlights: [
      'Shell, SSO, Home',
      'iCheck, iGoal, iNews',
      'Đề xuất cơ bản, lịch',
      'Thông báo, hồ sơ HRIS',
    ],
    newCapabilities: [
      { label: 'Shell hợp nhất, SSO & Trang chủ tinh gọn', route: '/home', detail: 'Topbar 4 app lõi (Alt+1..4), Chấm công 1 chạm, thanh việc cần xử lý & 3 thẻ nhìn nhanh kiểu Google' },
      { label: 'Việc cần xử lý tập trung', route: '/my-tasks', detail: 'Trang chuyên biệt gom đầu việc từ iCheck, iGoal & HRIS kèm lọc Khẩn và xử lý 1 chạm' },
      { label: 'iCheck · Chấm công & Phép', route: '/icheck', detail: 'Chấm công, quỹ phép, lịch công tháng, 4 đơn cơ bản & Người quan tâm' },
      { label: 'iGoal · OKR & My EKS', route: '/igoal/my-eks', detail: 'OKR chung, My EKS 3 hướng (100/100), 4 loại báo cáo, Checkpoint & Feedback 360' },
      { label: 'iNews · Feed & Sự kiện', route: '/icom/feed', detail: 'Bản tin chính thống, bài chia sẻ cộng đồng, bình chọn & Hub Sự kiện' },
      { label: 'Đề xuất cơ bản, Lịch & Hồ sơ HRIS', route: '/my-requests', detail: 'Đơn iCheck + Đặt phòng họp Peak View, Lịch làm việc, Thông báo & 14 trường HRIS' },
    ],
    excludedSummary: [
      'Kudos, Nổi bật tuần, iWiki & Onboarding 60 ngày (mở ở Phase 2)',
      'Trợ lý AI MCP, iWiki AI, Tổng quan iNews, Câu lạc bộ & Đơn IT/Finance (mở ở Phase 3)',
      'Không gian Quản lý 360°, Custom Apps & iKame App Kit (mở ở Phase 4)',
    ],
  },
  2: {
    id: 2,
    code: 'Phase 2',
    shortLabel: 'P2 · Tri thức',
    timeline: '01/2027',
    title: 'Tri thức & Onboarding',
    goal: 'Giúp nhân sự tìm đúng tri thức và hội nhập thuận lợi.',
    highlights: [
      'iWiki · tri thức nội bộ',
      'Onboarding 60 ngày',
      'Mốc hội nhập & checklist',
      'Buddy & Manager đồng hành',
    ],
    newCapabilities: [
      { label: 'iWiki · Tri thức nội bộ', route: '/iwiki', detail: 'App thứ 5 trên Topbar (Alt+5), 5 Không gian tri thức, Đã lưu, Đóng góp & tìm kiếm tài liệu' },
      { label: 'Onboarding 60 ngày', route: '/onboarding', detail: 'Lăng kính Người mới (<60 ngày), dải tiến độ trên Home & hành trình 4 chặng' },
      { label: 'Mốc hội nhập & Checklist', route: '/onboarding', detail: '12 nhiệm vụ tương tác, Bộ sinh tồn (Survival Kit), khảo sát mốc 30/60 ngày' },
      { label: 'Buddy & Manager đồng hành', route: '/onboarding', detail: 'Kết nối Buddy, nhắc lịch 1:1 & theo dõi mốc thử việc cùng Quản lý trực tiếp' },
    ],
    excludedSummary: [
      'Trợ lý AI MCP, iWiki AI, COM Dashboard, Câu lạc bộ & Đề xuất đa hệ thống (mở ở Phase 3)',
      'Nhịp team, Tín hiệu sớm, Hồ sơ 360°, Custom Apps & iKame App Kit (mở ở Phase 4)',
    ],
  },
  3: {
    id: 3,
    code: 'Phase 3',
    shortLabel: 'P3 · AI & COM',
    timeline: '02/2027',
    title: 'AI Assistant & vận hành COM',
    goal: 'Hỗ trợ tác vụ bằng AI và tổ chức vận hành truyền thông.',
    highlights: [
      'AI Assistant qua MCP',
      'iWiki AI',
      'COM Dashboard, Câu lạc bộ',
      'Đề xuất & việc đa hệ thống',
    ],
    newCapabilities: [
      { label: 'AI Assistant qua MCP', route: '/assistant', detail: 'Không gian AI 3 vùng, Spotlight (⌘J), FAB nổi, AI Omni-bar & Human-in-the-loop qua 7 MCP Server' },
      { label: 'iWiki AI (3 chế độ)', route: '/iwiki/ai', detail: 'Hỏi đáp tri thức nội bộ theo 3 chế độ Nhanh · Tư duy · Pro có trích dẫn nguồn gốc' },
      { label: 'Tổng quan iNews & Câu lạc bộ', route: '/icom/admin', detail: 'Tổng quan iNews (WAER, lượt đọc, tương tác) & 6 không gian Câu lạc bộ (/icom/clubs)' },
      { label: 'Đề xuất & Việc đa hệ thống', route: '/my-requests', detail: 'Mở rộng đơn ITPlatform & iFinance (7 loại đơn/4 hệ thống) + đồng bộ việc Asana/iWiki' },
    ],
    excludedSummary: [
      'Nhịp team, Tín hiệu sớm & Hồ sơ 360° (mở ở Phase 4)',
      'Custom Apps, Bảng xếp hạng, Ghim Quick Link Topbar & iKame App Kit (mở ở Phase 4)',
    ],
  },
  4: {
    id: 4,
    code: 'Phase 4',
    shortLabel: 'P4 · Full',
    timeline: '03–04/2027',
    title: 'Manager & Open Platform',
    goal: 'Hỗ trợ quản lý và mở rộng hệ sinh thái ứng dụng.',
    highlights: [
      'Nhịp team, tín hiệu sớm',
      'Hồ sơ 360°',
      'Custom Apps',
      'iKame App Kit',
    ],
    newCapabilities: [
      { label: 'Nhịp team & Tín hiệu sớm', route: '/manager/overview', detail: 'Trang chủ Quản lý, Team WAER, Kudos, tiến độ OKR đội ngũ & gợi ý quan tâm sớm' },
      { label: 'Hồ sơ 360°', route: '/manager/team', detail: 'Góc nhìn toàn diện cho buổi 1:1 từng thành viên trực thuộc & duyệt việc tập trung' },
      { label: 'Custom Apps & Topbar Pins', route: '/apps', detail: 'Tạo/chia sẻ ứng dụng nội bộ, Bảng xếp hạng AI, AI Blueprints & ghim 4 Quick Link lên Topbar' },
      { label: 'iKame App Kit', route: '/apps', detail: 'Quy chuẩn đóng gói ứng dụng Native tích hợp SSO & Design System vào hệ sinh thái' },
    ],
    excludedSummary: [],
  },
};

export const ALL_PHASES: ProductPhase[] = [1, 2, 3, 4];

export function parsePhaseParam(raw: string | null | undefined): ProductPhase | null {
  if (!raw) return null;
  const cleaned = raw.trim().toLowerCase().replace(/^p(hase)?/, '');
  if (cleaned === '1') return 1;
  if (cleaned === '2') return 2;
  if (cleaned === '3') return 3;
  if (cleaned === '4') return 4;
  return null;
}

export function getPhaseFlags(phase: ProductPhase): PhaseFlags {
  return {
    hasKudos: phase >= 2,
    hasIWiki: phase >= 2,
    hasOnboarding: phase >= 2,
    hasAiAssistant: phase >= 3,
    hasIWikiAi: phase >= 3,
    hasComOps: phase >= 3,
    hasMultiSystemRequests: phase >= 3,
    hasManagerSuite: phase >= 4,
    hasOpenPlatform: phase >= 4,
  };
}

/**
 * Returns the minimum phase required to access a given pathname.
 * Routes not listed default to Phase 1 (Core Workplace Suite).
 */
export function getRouteMinPhase(pathname: string): ProductPhase {
  const path = pathname.toLowerCase();

  // Phase 4: Manager Suite
  if (path.startsWith('/manager')) return 4;

  // Phase 3: AI Assistant, iWiki AI, COM Dashboard & Clubs
  if (path.startsWith('/assistant')) return 3;
  if (path.startsWith('/iwiki/ai') || path === '/support/knowledge/iwiki-ai') return 3;
  if (path.startsWith('/icom/clubs')) return 3;
  if (path.startsWith('/icom/admin') || path.startsWith('/admin')) return 3;

  // Phase 2: iWiki & Onboarding 60 days
  if (path.startsWith('/iwiki') || path.startsWith('/knowledge')) return 2;
  if (path.startsWith('/onboarding')) return 2;
  if (path.startsWith('/support/knowledge') || path.startsWith('/support/learning')) return 2;

  return 1;
}

export function getFeatureLabelForRoute(pathname: string): string {
  const path = pathname.toLowerCase();
  if (path.startsWith('/manager/team/')) return 'Hồ sơ 360° thành viên';
  if (path.startsWith('/manager')) return 'Không gian Quản lý · Nhịp team & Tín hiệu sớm';
  if (path.startsWith('/assistant')) return 'Trợ lý AI iKame qua MCP';
  if (path.startsWith('/iwiki/ai') || path === '/support/knowledge/iwiki-ai') return 'iWiki AI (Nhanh · Tư duy · Pro)';
  if (path.startsWith('/icom/clubs')) return 'Không gian Câu lạc bộ iNews';
  if (path.startsWith('/icom/admin') || path.startsWith('/admin')) return 'Tổng quan iNews & Đo lường WAER';
  if (path.startsWith('/my-tasks')) return 'Việc cần làm đa hệ thống';
  if (path.startsWith('/iwiki') || path.startsWith('/knowledge')) return 'iWiki · Tri thức nội bộ';
  if (path.startsWith('/onboarding')) return 'Hành trình Onboarding 60 ngày';
  if (path.startsWith('/support/knowledge')) return 'Hướng dẫn Tri thức & iWiki';
  if (path.startsWith('/support/learning')) return 'Học tập & phát triển';
  return 'Tính năng mở rộng';
}
