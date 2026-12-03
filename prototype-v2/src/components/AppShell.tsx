import React, { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BarChart3,
  Bell,
  Bookmark,
  BookOpen,
  Building2,
  Calendar,
  CalendarDays,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Clock,
  Compass,
  Cpu,
  ExternalLink,
  FileText,
  Flag,
  FolderKanban,
  GraduationCap,
  Grid,
  HeartHandshake,
  HelpCircle,
  Home,
  Inbox,
  Layers,
  LayoutDashboard,
  LayoutGrid,
  LifeBuoy,
  LogOut,
  Menu,
  MessageSquarePlus,
  MessageSquareText,
  Moon,
  Newspaper,
  PenLine,
  Pin,
  Plus,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Snowflake,
  Sparkles,
  Sun,
  Target,
  Trophy,
  UserCheck,
  Users,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';
import ikameLogo from '../assets/ikame-logo.png';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { useAuth } from '../context/AuthContext';
import {
  CustomAppGlyph,
  OFFICIAL_WORKSPACE_APPS,
  OfficialAppGlyph,
  toLaunchableInternalApp,
} from '../lib/workspaceApps';
import { LensKey } from '../types';
import { Avatar, ToastStack } from './UI';
import { CommandSearchModal } from './CommandSearchModal';
import { NoelEffectsLayer } from './FestiveEffects';
import { NotificationDrawer, ProductFeedbackModal, QuickAskDrawer, SsoHandoffModal, WhatsNewModal } from './Overlays';
import { PhaseSwitcherBar } from './PhaseSwitcherBar';

export type SubAppId = 'my-ikame' | 'icheck' | 'igoal' | 'icom' | 'iwiki';

interface NavEntry {
  to?: string;
  onClick?: () => void;
  label: string;
  icon: LucideIcon;
  badge?: string | number;
  badgeTone?: 'urgent' | 'neutral';
  end?: boolean;
  children?: NavEntry[];
}

interface NavSection {
  title?: string;
  items: NavEntry[];
}

const SUITE_APPS: { id: SubAppId; label: string; to: string; dotColor: string }[] = [
  { id: 'my-ikame', label: 'My iKame', to: '/home', dotColor: '#F26522' },
  { id: 'icheck', label: 'iCheck', to: '/icheck', dotColor: '#137333' },
  { id: 'igoal', label: 'iGoal', to: '/igoal/my-eks', dotColor: '#C2410C' },
  { id: 'icom', label: 'iCom', to: '/icom/feed', dotColor: '#7627BB' },
  { id: 'iwiki', label: 'iWiki', to: '/iwiki', dotColor: '#9A5200' },
];

export function detectSubApp(pathname: string): SubAppId {
  if (pathname.startsWith('/icheck')) return 'icheck';
  if (pathname.startsWith('/igoal') || pathname.startsWith('/goals')) return 'igoal';
  if (
    pathname.startsWith('/icom') ||
    pathname.startsWith('/feed') ||
    pathname.startsWith('/events') ||
    pathname.startsWith('/admin')
  ) {
    return 'icom';
  }
  if (pathname.startsWith('/iwiki')) return 'iwiki';
  return 'my-ikame';
}

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user: authUser, signOut } = useAuth();
  const {
    theme,
    setTheme,
    noelMode,
    toggleNoelMode,
    sidebarCollapsed,
    setSidebarCollapsed,
    ssoLocked,
    setSsoLocked,
    phase,
    phaseFlags,
    phaseBarVisible,
    setPhaseBarVisible,
    lens,
    switchLens,
    currentPerson,
    posts,
    requests,
    quests,
    actionQueue,
    unreadCount,
    setSearchOpen,
    setNotifDrawerOpen,
    quickAskOpen,
    setQuickAskOpen,
    setWhatsNewOpen,
    setFeedbackOpen,
    launchApp,
    pinnedAppIds,
    topbarPinnedIds,
    maxTopbarPins,
    toggleTopbarPin,
    reorderTopbarPin,
    topbarCompactMode,
    setTopbarCompactMode,
    customApps,
    toasts,
    dismissToast,
  } = useApp();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [launcherOpen, setLauncherOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [helpMenuOpen, setHelpMenuOpen] = useState(false);
  const [lensMenuOpen, setLensMenuOpen] = useState(false);
  const [topbarCustomOpen, setTopbarCustomOpen] = useState(false);
  const [topbarQuery, setTopbarQuery] = useState('');
  const topbarMenusRef = useRef<HTMLDivElement>(null);
  const topbarDockRef = useRef<HTMLDivElement>(null);
  const prevSidebarBeforeAiRef = useRef<boolean | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const [supportMenuOpen, setSupportMenuOpen] = useState<boolean>(() =>
    location.pathname.startsWith('/support')
  );

  useEffect(() => {
    if (location.pathname.startsWith('/support')) {
      setSupportMenuOpen(true);
    }
  }, [location.pathname]);

  const activeApp = detectSubApp(location.pathname);
  const isAssistantFull = location.pathname.startsWith('/assistant');

  // Auto-collapse left navigation sidebar when entering full-screen AI Workspace (/assistant)
  useEffect(() => {
    if (isAssistantFull) {
      if (prevSidebarBeforeAiRef.current === null) {
        prevSidebarBeforeAiRef.current = sidebarCollapsed;
      }
      if (!sidebarCollapsed) {
        setSidebarCollapsed(true);
      }
    } else if (prevSidebarBeforeAiRef.current !== null) {
      setSidebarCollapsed(prevSidebarBeforeAiRef.current);
      prevSidebarBeforeAiRef.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isAssistantFull]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setLauncherOpen(false);
    setThemeMenuOpen(false);
    setHelpMenuOpen(false);
    setLensMenuOpen(false);
    setTopbarCustomOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (topbarMenusRef.current && !topbarMenusRef.current.contains(e.target as Node)) {
        setLauncherOpen(false);
        setThemeMenuOpen(false);
        setHelpMenuOpen(false);
      }
      if (topbarDockRef.current && !topbarDockRef.current.contains(e.target as Node)) {
        setTopbarCustomOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const visibleSuiteApps = SUITE_APPS.filter(
    (app) => app.id !== 'iwiki' || phaseFlags.hasIWiki
  );

  // Fast Alt+1..Alt+5 switching + Ctrl/Cmd+J for Centered AI Spotlight (Phase 3+)!
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'j') {
        if (!phaseFlags.hasAiAssistant) return;
        e.preventDefault();
        setQuickAskOpen(true);
        return;
      }
      if (!e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const idx = Number(e.key) - 1;
      if (idx >= 0 && idx < visibleSuiteApps.length) {
        e.preventDefault();
        navigate(visibleSuiteApps[idx].to);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [navigate, setQuickAskOpen, phaseFlags.hasAiAssistant, visibleSuiteApps]);

  // All pinnable Quick Link apps (non-fixed Official apps + accessible Custom apps)
  const FIXED_INAPP_IDS = ['app-icheck', 'app-igoal', 'app-icom', 'app-iwiki'];
  const pinnableCatalog = [
    ...OFFICIAL_WORKSPACE_APPS.filter(
      (a) =>
        !FIXED_INAPP_IDS.includes(a.id) &&
        a.allowedRoles.some((r) => currentPerson.roleKeys.includes(r))
    ).map((a) => ({ kind: 'official' as const, id: a.id, name: a.name, subtitle: a.category, app: a })),
    ...customApps
      .filter(
        (c) =>
          c.visibility === 'public' ||
          c.createdBy === currentPerson.id ||
          (c.visibility === 'shared' && c.sharedWithIds.includes(currentPerson.id))
      )
      .map((c) => ({ kind: 'custom' as const, id: c.id, name: c.name, subtitle: c.category, app: c })),
  ];

  const pinnedQuickLinks = phaseFlags.hasOpenPlatform
    ? topbarPinnedIds
        .map((id) => pinnableCatalog.find((entry) => entry.id === id))
        .filter((x): x is (typeof pinnableCatalog)[number] => Boolean(x))
    : [];

  const isTopbarCompact =
    phaseFlags.hasOpenPlatform &&
    (topbarCompactMode === 'compact' ||
      (topbarCompactMode === 'auto' && pinnedQuickLinks.length > 0));

  const openQuickLinkEntry = (entry: (typeof pinnableCatalog)[number]) => {
    if (entry.kind === 'official') {
      if (entry.app.internalRoute) {
        navigate(entry.app.internalRoute);
      } else {
        launchApp(
          toLaunchableInternalApp({
            id: entry.app.id,
            name: entry.app.name,
            shortDesc: entry.app.shortDesc,
            url: entry.app.ssoUrl,
            category: entry.app.category,
          })
        );
      }
      return;
    }
    if (entry.app.url.startsWith('/')) {
      navigate(entry.app.url);
    } else {
      launchApp(
        toLaunchableInternalApp({
          id: entry.app.id,
          name: entry.app.name,
          shortDesc: entry.app.shortDesc,
          url: entry.app.url,
          category: entry.app.category,
        })
      );
    }
  };

  const unackedMandatoryCount = posts.filter(
    (p) =>
      p.mandatoryAck &&
      (p.audience === 'all' || p.audience === currentPerson.team) &&
      !p.ackedBy[currentPerson.id]
  ).length;

  const pendingApprovals = requests.filter((r) => r.status === 'Chờ duyệt').length;
  const allowedApps = OFFICIAL_WORKSPACE_APPS.filter(
    (a) =>
      (a.brandId !== 'iwiki' || phaseFlags.hasIWiki) &&
      a.allowedRoles.some((r) => currentPerson.roleKeys.includes(r))
  ).sort((a, b) => (pinnedAppIds.includes(a.id) ? 0 : 1) - (pinnedAppIds.includes(b.id) ? 0 : 1));

  // Context-aware dynamic sidebar per active sub-app!
  const sidebarSections: NavSection[] = (() => {
    if (activeApp === 'igoal') {
      return [
        {
          title: 'OKR chung',
          items: [
            { to: '/igoal/company', label: 'iKame', icon: Building2 },
            { to: '/igoal/technology', label: 'Technology', icon: Cpu },
            { to: '/igoal/team', label: 'Team OKR', icon: Users },
            { to: '/igoal/projects', label: 'Dự án', icon: FolderKanban },
          ],
        },
        {
          title: 'Cá nhân',
          items: [
            { to: '/igoal/my-eks', label: 'My EKS', icon: Target },
            { to: '/igoal/checkpoint', label: 'Checkpoint', icon: Flag },
            { to: '/igoal/feedback-360', label: 'Feedback 360', icon: MessageSquareText },
          ],
        },
      ];
    }

    if (activeApp === 'icheck') {
      return [
        {
          title: 'Chấm công',
          items: [
            { to: '/icheck', label: 'Trang chủ', icon: Home, end: true },
            { to: '/icheck/watchers', label: 'Người quan tâm', icon: Users },
          ],
        },
      ];
    }

    if (activeApp === 'icom') {
      return [
        {
          title: 'Truyền thông & Văn hoá',
          items: [
            {
              to: '/icom/feed',
              label: 'iKame Feed',
              icon: Newspaper,
              badge: unackedMandatoryCount > 0 ? unackedMandatoryCount : undefined,
              badgeTone: 'urgent',
            },
            { to: '/icom/events', label: 'Sự kiện', icon: Calendar },
            ...(phaseFlags.hasComOps
              ? [{ to: '/icom/clubs', label: 'Câu lạc bộ', icon: Trophy }]
              : []),
          ],
        },
        ...(phaseFlags.hasComOps
          ? [
              {
                title: 'Điều phối COM',
                items: [{ to: '/icom/admin', label: 'Tổng quan COM', icon: BarChart3 }],
              },
            ]
          : []),
      ];
    }

    if (activeApp === 'iwiki') {
      return [
        {
          title: 'Đọc & Tìm nhanh',
          items: [
            { to: '/iwiki', label: 'Khám phá', icon: Compass, end: true },
            ...(phaseFlags.hasIWikiAi
              ? [{ to: '/iwiki/ai', label: 'iWiki AI', icon: Sparkles }]
              : []),
            { to: '/iwiki/saved', label: 'Đã lưu & Đọc tiếp', icon: Bookmark },
            { to: '/iwiki/my-docs', label: 'Đóng góp của tôi', icon: PenLine },
          ],
        },
        {
          title: 'Không gian tri thức',
          items: [
            { to: '/iwiki/space/my-ikame', label: 'My iKame', icon: BookOpen },
            { to: '/iwiki/space/pod', label: 'P&OD · Chính sách', icon: UserCheck },
            { to: '/iwiki/space/technology', label: 'Technology & AI', icon: Cpu },
            { to: '/iwiki/space/ikame-apps', label: 'Apps & Games', icon: Smartphone },
            { to: '/iwiki/space/finance', label: 'Finance & Legal', icon: Wallet },
          ],
        },
      ];
    }

    // Default: My iKame App Tổng (Google-clean 4 core personal items + collapsible Support)
    const showManager =
      phaseFlags.hasManagerSuite &&
      (lens === 'manager' || currentPerson.roleKeys.includes('manager'));
    const hasUrgentActions = actionQueue.some((i) => i.priorityGroup <= 1);
    return [
      {
        title: 'Cá nhân',
        items: [
          { to: '/home', label: 'Trang chủ', icon: Home },
          {
            to: '/my-tasks',
            label: 'Việc cần xử lý',
            icon: CheckSquare,
            badge: actionQueue.length > 0 ? actionQueue.length : undefined,
            badgeTone: hasUrgentActions ? ('urgent' as const) : ('neutral' as const),
          },
          { to: '/my-requests', label: 'Đề xuất của tôi', icon: Inbox },
          { to: '/calendar', label: 'Lịch', icon: CalendarDays },
        ],
      },
      ...(showManager
        ? [
            {
              title: 'Quản lý',
              items: [
                { to: '/manager/overview', label: 'Trang chủ quản lý', icon: LayoutDashboard },
                { to: '/manager/team', label: 'Team của tôi', icon: Users, badge: 5 },
                {
                  to: '/manager/tasks',
                  label: 'Việc cần làm',
                  icon: CheckSquare,
                  badge: pendingApprovals > 0 ? pendingApprovals : undefined,
                  badgeTone: 'urgent' as const,
                },
              ],
            },
          ]
        : []),
      {
        items: [
          {
            to: '/support',
            label: 'Hỗ trợ & Cẩm nang',
            icon: LifeBuoy,
            children: [
              { to: '/support/overview', label: 'Tổng quan', icon: LifeBuoy },
              { to: '/support/about', label: 'Về iKame', icon: Building2 },
              { to: '/support/goals', label: 'Mục tiêu', icon: Target },
              ...(phaseFlags.hasIWiki
                ? [
                    { to: '/support/knowledge', label: 'Tri thức', icon: BookOpen },
                    { to: '/support/learning', label: 'Học tập & phát triển', icon: GraduationCap },
                  ]
                : []),
              { to: '/support/policies', label: 'Chính sách & phúc lợi', icon: HeartHandshake },
            ],
          },
        ],
      },
    ];
  })();

  const lensChoices: { key: LensKey; label: string; sub: string; initials: string; bg: string; fg: string }[] = [
    { key: 'ikamer', label: 'Nguyễn Việt Dũng', sub: 'iKamer · Product', initials: 'VD', bg: '#FFF3EC', fg: '#C2410C' },
    { key: 'ikamer_new', label: 'Phạm Gia Huy', sub: 'Người mới · Ngày 32/60', initials: 'GH', bg: '#E6F4EA', fg: '#137333' },
    { key: 'manager', label: 'Nguyễn Đức Long', sub: 'Manager · Product', initials: 'DL', bg: '#FEF7E0', fg: '#B06000' },
    { key: 'com_admin', label: 'Lê Bảo Ngọc', sub: 'COM Admin · Comms', initials: 'BN', bg: '#F3E8FD', fg: '#7627BB' },
  ];

  const appDisplayTitle =
    activeApp === 'igoal'
      ? 'iGoal'
      : activeApp === 'icheck'
        ? 'iCheck'
        : activeApp === 'icom'
          ? 'iCom'
          : activeApp === 'iwiki'
            ? 'iWiki'
            : 'My iKame';

  if (ssoLocked) {
    return (
      <div
        style={{
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: 20,
          background: 'var(--bg-shell)',
        }}
      >
        <div className="card" style={{ maxWidth: 420, width: '100%', padding: 32, textAlign: 'center', borderRadius: 24 }}>
          <img
            src={ikameLogo}
            alt="iKame"
            style={{ width: 54, height: 54, borderRadius: 14, border: '1px solid var(--border-primary)', background: '#fff', padding: 4, marginBottom: 14 }}
          />
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 600, color: 'var(--text-strong)' }}>
            Đăng nhập My iKame
          </h1>
          <p style={{ margin: '8px 0 22px', fontSize: 13.5, color: 'var(--text-secondary)' }}>
            Một tài khoản Google / iKame SSO cho toàn bộ hệ sinh thái iCheck, iGoal, iCom và iWiki.
          </p>
          <button
            type="button"
            className="btn btn-primary btn-lg"
            style={{ width: '100%' }}
            onClick={() => setSsoLocked(false)}
          >
            <ShieldCheck size={18} /> Tiếp tục với {currentPerson.email}
          </button>
        </div>
      </div>
    );
  }

  if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('shot') === '1') {
    return (
      <div style={{ background: '#ffffff', minHeight: '100vh', padding: '24px 36px' }}>
        <div style={{ maxWidth: 1120, margin: '0 auto' }}>
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`g-shell ${phaseBarVisible ? 'has-phase-bar' : ''}`}>
      <PhaseSwitcherBar />
      <a href="#main-content" className="skip-link">
        Chuyển tới nội dung chính
      </a>

      {/* Unified Google Workspace Top Navigation Bar */}
      <header className="g-topbar">
        <div className="g-topbar-left">
          <button
            type="button"
            className="btn-icon hide-mobile"
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            aria-label="Thu gọn hoặc mở rộng menu bên trái"
            title="Menu chính"
          >
            <Menu size={20} />
          </button>
          <button
            type="button"
            className="btn-icon show-mobile"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Mở menu điều hướng"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link to="/home" className="g-brand-link">
            {activeApp === 'my-ikame' ? (
              <img src={ikameMascot} alt="My iKame" className="g-brand-logo" />
            ) : (
              <span className="m3-logo-tile" style={{ width: 30, height: 30, borderRadius: 9 }}>
                <OfficialAppGlyph brandId={activeApp} size={21} />
              </span>
            )}
            <span className="g-brand-title hide-mobile">{appDisplayTitle}</span>
          </Link>
        </div>

        {/* Center Smart Adaptive Topbar Dock: Fixed In-App Suite + Up to 4 User-Pinned Quick Links (Phase 4) */}
        <div className="g-suite-dock-wrap" ref={topbarDockRef}>
          <nav className="g-suite-nav" aria-label="Điều hướng giữa các ứng dụng iKame">
            {/* Zone A: Fixed In-App Experiences (4 in Phase 1, 5 in Phase 2+) */}
            {visibleSuiteApps.map((app, idx) => {
              const isActive = activeApp === app.id;
              const compactIcon = isTopbarCompact && !isActive;
              return (
                <button
                  key={app.id}
                  type="button"
                  className={`g-suite-pill ${isActive ? 'active' : ''} ${compactIcon ? 'compact-icon' : ''}`}
                  aria-label={`${app.label} (Alt+${idx + 1})`}
                  onClick={() => navigate(app.to)}
                >
                  {app.id === 'my-ikame' ? (
                    <img
                      src={ikameMascot}
                      alt=""
                      aria-hidden="true"
                      style={{ width: 17, height: 17, objectFit: 'contain', flexShrink: 0 }}
                    />
                  ) : (
                    <OfficialAppGlyph brandId={app.id} size={17} />
                  )}
                  {!compactIcon && <span>{app.label}</span>}
                  {compactIcon && (
                    <span className="g-suite-tip">
                      {app.label} <kbd>Alt+{idx + 1}</kbd>
                    </span>
                  )}
                </button>
              );
            })}

            {/* Zone B: Hairline Divider + User-Pinned Quick Links (Max 4) */}
            {pinnedQuickLinks.length > 0 && <span className="g-suite-divider" aria-hidden="true" />}

            {pinnedQuickLinks.map((entry) => (
              <button
                key={entry.id}
                type="button"
                className="g-suite-pill g-suite-quick"
                aria-label={`Mở nhanh ${entry.name}`}
                onClick={() => openQuickLinkEntry(entry)}
              >
                {entry.kind === 'official' ? (
                  <OfficialAppGlyph brandId={entry.app.brandId} size={17} />
                ) : (
                  <CustomAppGlyph app={entry.app} size={18} />
                )}
                <ExternalLink size={10} className="g-suite-ext" />
                <span className="g-suite-tip">
                  {entry.name} · Quick Link
                </span>
              </button>
            ))}

            {/* Zone C: + Customize Topbar Dock Button (Phase 4 Open Platform) */}
            {phaseFlags.hasOpenPlatform && (
              <button
                type="button"
                className={`g-suite-add-btn ${topbarCustomOpen ? 'active' : ''}`}
                aria-label="Tuỳ chỉnh thanh ứng dụng Topbar"
                onClick={() => {
                  setTopbarCustomOpen((v) => !v);
                  setLauncherOpen(false);
                  setThemeMenuOpen(false);
                }}
              >
                <Plus size={14} />
                <span className="g-suite-tip">Tuỳ chỉnh Topbar ({pinnedQuickLinks.length}/{maxTopbarPins})</span>
              </button>
            )}
          </nav>

          {/* M3 Topbar Dock Customize Popover */}
          {phaseFlags.hasOpenPlatform && topbarCustomOpen && (
            <div className="popover-menu g-topbar-pop">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>
                  <SlidersHorizontal size={14} style={{ color: 'var(--ikame-orange)' }} />
                  <span>Tuỳ chỉnh thanh Topbar</span>
                </div>
                <span className="m3-mini-pill spark tabular">
                  {pinnedQuickLinks.length}/{maxTopbarPins} Quick Link
                </span>
              </div>

              {/* Compact vs Expanded Switcher for the 5 fixed In-App Experiences */}
              <div style={{ marginBottom: 12 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>
                  5 app in-app cố định (Alt+1..5)
                </div>
                <div className="m3-segmented" style={{ width: '100%', padding: 2 }}>
                  <button
                    type="button"
                    className={`m3-seg-btn ${topbarCompactMode !== 'expanded' ? 'active' : ''}`}
                    style={{ flex: 1, justifyContent: 'center', height: 27, fontSize: 11.5 }}
                    onClick={() => setTopbarCompactMode('compact')}
                  >
                    Thu gọn thông minh
                  </button>
                  <button
                    type="button"
                    className={`m3-seg-btn ${topbarCompactMode === 'expanded' ? 'active' : ''}`}
                    style={{ flex: 1, justifyContent: 'center', height: 27, fontSize: 11.5 }}
                    onClick={() => setTopbarCompactMode('expanded')}
                  >
                    Hiện đủ tên
                  </button>
                </div>
              </div>

              {/* Currently Pinned Quick Links (Reorder + Unpin) */}
              {pinnedQuickLinks.length > 0 && (
                <div style={{ marginBottom: 10 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 6 }}>
                    Đang ghim trên Topbar
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                    {pinnedQuickLinks.map((entry, i) => (
                      <div key={entry.id} className="g-topbar-pop-row pinned">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
                          {entry.kind === 'official' ? (
                            <OfficialAppGlyph brandId={entry.app.brandId} size={20} />
                          ) : (
                            <CustomAppGlyph app={entry.app} size={20} />
                          )}
                          <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {entry.name}
                          </span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ width: 24, height: 24 }}
                            disabled={i === 0}
                            aria-label="Di chuyển lên"
                            onClick={() => reorderTopbarPin(entry.id, 'up')}
                          >
                            <ArrowUp size={12} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ width: 24, height: 24 }}
                            disabled={i === pinnedQuickLinks.length - 1}
                            aria-label="Di chuyển xuống"
                            onClick={() => reorderTopbarPin(entry.id, 'down')}
                          >
                            <ArrowDown size={12} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ width: 24, height: 24, color: 'var(--error-fg)' }}
                            aria-label={`Gỡ ${entry.name}`}
                            onClick={() => toggleTopbarPin(entry.id, entry.name)}
                          >
                            <X size={12.5} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Search & Add Quick Links */}
              <div style={{ marginBottom: 8 }}>
                <input
                  className="input"
                  style={{ height: 32, borderRadius: 'var(--r-full)', fontSize: 12, paddingLeft: 12 }}
                  value={topbarQuery}
                  onChange={(e) => setTopbarQuery(e.target.value)}
                  placeholder="Tìm ứng dụng để ghim thêm..."
                />
              </div>

              <div style={{ maxHeight: 170, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 3 }}>
                {pinnableCatalog
                  .filter(
                    (e) =>
                      !topbarPinnedIds.includes(e.id) &&
                      (!topbarQuery.trim() ||
                        (e.name + ' ' + e.subtitle).toLowerCase().includes(topbarQuery.trim().toLowerCase()))
                  )
                  .map((entry) => (
                    <button
                      key={entry.id}
                      type="button"
                      className="g-topbar-pop-row"
                      onClick={() => toggleTopbarPin(entry.id, entry.name)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
                        {entry.kind === 'official' ? (
                          <OfficialAppGlyph brandId={entry.app.brandId} size={20} />
                        ) : (
                          <CustomAppGlyph app={entry.app} size={20} />
                        )}
                        <div style={{ minWidth: 0, textAlign: 'left' }}>
                          <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {entry.name}
                          </div>
                          <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{entry.subtitle}</div>
                        </div>
                      </div>
                      <span className="m3-mini-pill info">
                        <Pin size={10} /> Ghim
                      </span>
                    </button>
                  ))}
              </div>

              <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)', display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => {
                    setTopbarCustomOpen(false);
                    navigate('/apps?create=1');
                  }}
                >
                  <Plus size={13} /> Tạo Quick Link mới
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  onClick={() => {
                    setTopbarCustomOpen(false);
                    navigate('/apps');
                  }}
                >
                  Tất cả
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Right Google Workspace Utilities — Clean, Uniform & Balanced */}
        <div className="g-topbar-right" ref={topbarMenusRef}>
          {/* Dedicated 60-Day Onboarding Journey Pill (Exclusive to Probation / New Joiners in Phase 2+) */}
          {lens === 'ikamer_new' && phaseFlags.hasOnboarding && (() => {
            const doneQ = quests.filter((q) => q.completed).length;
            const totalQ = Math.max(1, quests.length);
            const pctQ = Math.round((doneQ / totalQ) * 100);
            const dashOffset = 44 - (44 * pctQ) / 100;
            const isOnbActive = location.pathname.startsWith('/onboarding');
            return (
              <Link
                to="/onboarding"
                className={`g-onb-topbar-pill ${isOnbActive ? 'active' : ''}`}
                title={`Hành trình hội nhập 60 ngày · Ngày ${currentPerson.onboardingDay || 32}/60 · Hoàn thành ${doneQ}/${totalQ} bước (${pctQ}%)`}
              >
                <span className="g-onb-ring" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 18 18">
                    <circle cx="9" cy="9" r="7" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="2.2" />
                    <circle
                      cx="9"
                      cy="9"
                      r="7"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeDasharray="44"
                      strokeDashoffset={dashOffset}
                      transform="rotate(-90 9 9)"
                    />
                  </svg>
                </span>
                <span className="g-onb-topbar-text">
                  <span className="hide-mobile">Hành trình</span>
                  <strong className="tabular">
                    {currentPerson.onboardingDay || 32}/60d
                  </strong>
                </span>
                <span className="g-onb-topbar-step tabular hide-tablet">
                  {doneQ}/{totalQ}
                </span>
              </Link>
            );
          })()}

          <button
            type="button"
            className="g-search-pill"
            onClick={() => setSearchOpen(true)}
            aria-label="Tìm kiếm và lệnh nhanh"
            title="Tìm kiếm nhanh (⌘K)"
          >
            <Search size={15} />
            <span className="kbd hide-mobile">⌘K</span>
          </button>

          <button
            type="button"
            className="btn-icon"
            onClick={() => setNotifDrawerOpen(true)}
            aria-label="Thông báo"
            title="Thông báo"
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                className="tabular"
                style={{
                  position: 'absolute',
                  top: 4,
                  right: 4,
                  minWidth: 16,
                  height: 16,
                  padding: '0 4px',
                  borderRadius: 'var(--r-full)',
                  background: 'var(--error-solid)',
                  color: '#fff',
                  fontSize: 10,
                  fontWeight: 700,
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>

          {/* Google-style Help / What's New / Product Feedback Menu */}
          <div style={{ position: 'relative' }} className="hide-mobile">
            <button
              type="button"
              className="btn-icon"
              onClick={() => {
                setHelpMenuOpen((v) => !v);
                setThemeMenuOpen(false);
                setLauncherOpen(false);
              }}
              aria-label="Hỗ trợ, Có gì mới và Góp ý sản phẩm"
              title="Có gì mới & Góp ý sản phẩm"
              style={{
                background: helpMenuOpen ? 'var(--hover-neutral)' : undefined,
              }}
            >
              <HelpCircle size={18} />
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: 7,
                  right: 7,
                  width: 7,
                  height: 7,
                  borderRadius: 'var(--r-full)',
                  background: 'var(--ikame-orange)',
                }}
              />
            </button>

            {helpMenuOpen && (
              <div className="popover-menu" style={{ width: 256, padding: 8 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em', padding: '4px 10px 6px' }}>
                  Cập nhật &amp; Phản hồi
                </div>

                <button
                  type="button"
                  className="g-nav-item"
                  style={{ height: 42, padding: '0 10px' }}
                  onClick={() => {
                    setHelpMenuOpen(false);
                    setWhatsNewOpen(true);
                  }}
                >
                  <Sparkles size={16} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                  <span style={{ flex: 1, fontWeight: 600 }}>Có gì mới</span>
                  <span className="g-nav-badge">v2.4</span>
                </button>

                <button
                  type="button"
                  className="g-nav-item"
                  style={{ height: 42, padding: '0 10px' }}
                  onClick={() => {
                    setHelpMenuOpen(false);
                    setFeedbackOpen(true);
                  }}
                >
                  <MessageSquarePlus size={16} style={{ color: 'var(--brand-primary-fg)', flexShrink: 0 }} />
                  <span style={{ flex: 1, fontWeight: 600 }}>Góp ý sản phẩm</span>
                </button>

                <div style={{ borderTop: '1px solid var(--border-subtle)', margin: '6px 0' }} />

                <button
                  type="button"
                  className="g-nav-item"
                  style={{ height: 38, padding: '0 10px' }}
                  onClick={() => {
                    setHelpMenuOpen(false);
                    navigate('/support');
                  }}
                >
                  <LifeBuoy size={15} style={{ flexShrink: 0 }} />
                  <span style={{ flex: 1 }}>Trung tâm hỗ trợ</span>
                </button>
              </div>
            )}
          </div>

          {/* Single Unified Theme & Noel Popover Button */}
          <div style={{ position: 'relative' }} className="hide-mobile">
            <button
              type="button"
              className="btn-icon"
              onClick={() => {
                setThemeMenuOpen((v) => !v);
                setHelpMenuOpen(false);
                setLauncherOpen(false);
              }}
              aria-label="Tuỳ chỉnh giao diện"
              title="Giao diện (Sáng / Tối / Noel)"
              style={{
                background: themeMenuOpen ? 'var(--hover-neutral)' : undefined,
              }}
            >
              {theme === 'light' ? (
                <Sun size={18} />
              ) : theme === 'dark' ? (
                <Moon size={18} />
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4.5 16.5 C6 8.5, 13 4.5, 19.2 9.8 C17 10.4, 16.2 12.8, 17 15.8 Z" fill="#E03553" />
                  <rect x="3" y="15.5" width="15.2" height="3.6" rx="1.8" fill="#FFFFFF" />
                  <circle cx="20" cy="10.8" r="2.1" fill="#FFFFFF" />
                </svg>
              )}
            </button>

            {themeMenuOpen && (
              <div className="popover-menu" style={{ width: 244, padding: 12 }}>
                <div style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em', marginBottom: 8 }}>
                  Chế độ giao diện
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6, marginBottom: 12 }}>
                  {(
                    [
                      { id: 'light' as const, label: 'Sáng' },
                      { id: 'dark' as const, label: 'Tối' },
                      { id: 'noel' as const, label: 'Noel' },
                    ]
                  ).map((opt) => {
                    const active = theme === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setTheme(opt.id)}
                        style={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          gap: 5,
                          padding: '9px 6px',
                          borderRadius: 'var(--r-10)',
                          border: `1.5px solid ${active ? 'var(--brand-primary)' : 'var(--border-primary)'}`,
                          background: active ? 'var(--brand-primary-subtle)' : 'var(--bg-subtle)',
                          color: active ? 'var(--brand-primary-fg)' : 'var(--text-secondary)',
                          fontSize: 12,
                          fontWeight: 600,
                        }}
                      >
                        {opt.id === 'light' ? (
                          <Sun size={16} />
                        ) : opt.id === 'dark' ? (
                          <Moon size={16} />
                        ) : (
                          <svg width="17" height="17" viewBox="0 0 24 24" aria-hidden="true">
                            <path
                              d="M4.5 16.5 C6 8.5, 13 4.5, 19.2 9.8 C17 10.4, 16.2 12.8, 17 15.8 Z"
                              fill="#E03553"
                            />
                            <rect x="3" y="15.5" width="15.2" height="3.6" rx="1.8" fill="#FFFFFF" />
                            <circle cx="20" cy="10.8" r="2.1" fill="#FFFFFF" />
                          </svg>
                        )}
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    paddingTop: 10,
                    borderTop: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                    <Snowflake size={14} style={{ color: noelMode ? 'var(--brand-primary-fg)' : 'var(--text-tertiary)' }} />
                    <span>Hiệu ứng Noel</span>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={noelMode}
                    className={`switch ${noelMode ? 'on' : ''}`}
                    onClick={toggleNoelMode}
                  >
                    <span className="switch-thumb" />
                  </button>
                </div>

                {noelMode && (
                  <div
                    data-snow-preview="true"
                    style={{
                      marginTop: 10,
                      paddingTop: 9,
                      borderTop: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: 6,
                    }}
                  >
                    <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Thử tuyết đọng:</span>
                    <div style={{ display: 'flex', gap: 4 }}>
                      {(
                        [
                          { lvl: 1, label: '1p' },
                          { lvl: 2, label: '5p' },
                          { lvl: 3, label: '10p' },
                        ] as const
                      ).map((p) => (
                        <button
                          key={p.lvl}
                          type="button"
                          data-snow-preview="true"
                          className="btn btn-dim btn-sm"
                          style={{ height: 22, padding: '0 7px', fontSize: 11 }}
                          onClick={() =>
                            window.dispatchEvent(new CustomEvent('ikame:snow-preview', { detail: p.lvl }))
                          }
                        >
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* 9-dot Google App Launcher */}
          <div style={{ position: 'relative' }}>
            <button
              type="button"
              className="btn-icon"
              onClick={() => {
                setLauncherOpen((v) => !v);
                setThemeMenuOpen(false);
                setHelpMenuOpen(false);
              }}
              aria-label="Mở tất cả ứng dụng iKame"
              title="Ứng dụng iKame"
              style={{
                background: launcherOpen ? 'var(--hover-neutral)' : undefined,
              }}
            >
              <Grid size={18} />
            </button>
            {launcherOpen && (
              <div className="popover-menu" style={{ width: 320, padding: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>
                    Hệ sinh thái iKame
                  </span>
                  <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)', fontWeight: 500 }}>
                    {allowedApps.length} sản phẩm lõi
                  </span>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
                  {allowedApps.map((app) => (
                    <button
                      key={app.id}
                      type="button"
                      onClick={() => {
                        setLauncherOpen(false);
                        if (app.internalRoute) {
                          navigate(app.internalRoute);
                        } else {
                          launchApp(
                            toLaunchableInternalApp({
                              id: app.id,
                              name: app.name,
                              shortDesc: app.shortDesc,
                              url: app.ssoUrl,
                              category: app.category,
                            })
                          );
                        }
                      }}
                      style={{
                        border: 'none',
                        background: 'var(--bg-subtle)',
                        borderRadius: 'var(--r-12)',
                        padding: '10px 6px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        gap: 6,
                        textAlign: 'center',
                      }}
                    >
                      <span
                        className="m3-logo-tile"
                        style={{ width: 38, height: 38, borderRadius: 11 }}
                      >
                        <OfficialAppGlyph brandId={app.brandId} size={27} />
                      </span>
                      <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                        {app.name}
                      </span>
                    </button>
                  ))}
                </div>
                <div style={{ marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%', justifyContent: 'center' }}
                    onClick={() => {
                      setLauncherOpen(false);
                      navigate('/apps');
                    }}
                  >
                    <LayoutGrid size={13.5} />
                    <span>{phaseFlags.hasOpenPlatform ? 'Khám phá Kho ứng dụng & AI' : 'Xem tất cả ứng dụng'}</span>
                    <ArrowRight size={13.5} />
                  </button>
                </div>
              </div>
            )}
          </div>

          <Link to="/profile" title={`${currentPerson.name} · Hồ sơ`} style={{ marginLeft: 4 }}>
            <Avatar person={currentPerson} size={32} />
          </Link>
        </div>
      </header>

      {/* Body: Dynamic Material 3 Navigation Drawer + Floating White Workspace Sheet */}
      <div className="g-body">
        {mobileMenuOpen && (
          <div className="backdrop show-mobile" style={{ zIndex: 42 }} onClick={() => setMobileMenuOpen(false)} />
        )}

        <aside
          className={`g-sidebar ${sidebarCollapsed ? 'collapsed' : ''} ${mobileMenuOpen ? 'mobile-open' : ''}`}
          aria-label={`Điều hướng ${appDisplayTitle}`}
        >
          <div className="g-nav-sections">
            {sidebarSections.map((sec, sIdx) => (
              <div key={sec.title || sIdx} className="g-nav-group">
                {!sidebarCollapsed && sec.title && <div className="g-nav-label">{sec.title}</div>}
                {sec.items.map((item) => {
                  const Icon = item.icon;
                  if (item.children && item.children.length > 0) {
                    const isHubActive = location.pathname === '/support';
                    const isAnySupportActive = location.pathname.startsWith('/support');
                    return (
                      <div key={item.label} style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <button
                            type="button"
                            className={`g-nav-item ${isHubActive || (isAnySupportActive && !supportMenuOpen) ? 'active' : ''}`}
                            style={{ flex: 1, minWidth: 0 }}
                            onClick={() => {
                              navigate('/support');
                              if (!sidebarCollapsed) {
                                setSupportMenuOpen(true);
                              }
                            }}
                            title={sidebarCollapsed ? item.label : undefined}
                          >
                            <Icon size={18} style={{ flexShrink: 0 }} />
                            {!sidebarCollapsed && (
                              <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                {item.label}
                              </span>
                            )}
                          </button>

                          {!sidebarCollapsed && (
                            <button
                              type="button"
                              className="btn-icon"
                              style={{ width: 28, height: 28, flexShrink: 0, color: 'var(--text-tertiary)' }}
                              aria-label={supportMenuOpen ? 'Thu gọn danh mục Hỗ trợ' : 'Mở rộng danh mục Hỗ trợ'}
                              aria-expanded={supportMenuOpen}
                              onClick={() => setSupportMenuOpen((v) => !v)}
                            >
                              {supportMenuOpen ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                            </button>
                          )}
                        </div>

                        {!sidebarCollapsed && supportMenuOpen && (
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: 1,
                              marginLeft: 18,
                              paddingLeft: 10,
                              borderLeft: '1px solid var(--border-subtle)',
                            }}
                          >
                            {item.children.map((sub) => {
                              const SubIcon = sub.icon;
                              return (
                                <NavLink
                                  key={sub.to}
                                  to={sub.to!}
                                  end={sub.end}
                                  className={({ isActive }) => `g-nav-item ${isActive ? 'active' : ''}`}
                                  style={{ height: 34, fontSize: 13, paddingLeft: 10, paddingRight: 10 }}
                                >
                                  <SubIcon size={15} style={{ flexShrink: 0, opacity: 0.85 }} />
                                  <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                                    {sub.label}
                                  </span>
                                </NavLink>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }
                  if (item.onClick) {
                    return (
                      <button
                        key={item.label}
                        type="button"
                        className="g-nav-item"
                        onClick={item.onClick}
                        title={sidebarCollapsed ? item.label : undefined}
                      >
                        <Icon size={18} style={{ flexShrink: 0 }} />
                        {!sidebarCollapsed && (
                          <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.label}
                          </span>
                        )}
                        {!sidebarCollapsed && item.badge !== undefined && (
                          <span className={`g-nav-badge ${item.badgeTone || ''}`}>{item.badge}</span>
                        )}
                      </button>
                    );
                  }
                  return (
                    <NavLink
                      key={item.to}
                      to={item.to!}
                      end={item.end}
                      className={({ isActive }) => `g-nav-item ${isActive ? 'active' : ''}`}
                      title={sidebarCollapsed ? item.label : undefined}
                    >
                      <Icon size={18} style={{ flexShrink: 0 }} />
                      {!sidebarCollapsed && (
                        <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                          {item.label}
                        </span>
                      )}
                      {!sidebarCollapsed && item.badge !== undefined && (
                        <span className={`g-nav-badge ${item.badgeTone || ''}`}>{item.badge}</span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            ))}
          </div>

          {/* Bottom Compact Profile / Role Switcher Popover */}
          <div style={{ paddingTop: 12, position: 'relative' }}>
            {lensMenuOpen && (
              <div
                className="popover-menu"
                style={{ top: 'auto', bottom: 'calc(100% + 6px)', left: 0, right: 0, padding: 8 }}
              >
                {authUser && (
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 7,
                      padding: '6px 10px 8px',
                      marginBottom: 4,
                      borderBottom: '1px solid var(--border-subtle)',
                      fontSize: 11.5,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <ShieldCheck size={13} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {authUser.email}
                    </span>
                  </div>
                )}
                <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)', padding: '4px 10px 6px', textTransform: 'uppercase' }}>
                  Đổi vai trò (Demo)
                </div>
                {lensChoices.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    className="g-nav-item"
                    style={{
                      height: 44,
                      padding: '0 10px',
                      background: lens === opt.key ? 'var(--brand-primary-tint)' : 'transparent',
                    }}
                    onClick={() => {
                      switchLens(opt.key);
                      setLensMenuOpen(false);
                    }}
                  >
                    <span className="avatar" style={{ width: 28, height: 28, fontSize: 11, background: opt.bg, color: opt.fg }}>
                      {opt.initials}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)', lineHeight: 1.2 }}>
                        {opt.label}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{opt.sub}</div>
                    </div>
                    {lens === opt.key && <Check size={14} style={{ color: 'var(--brand-primary-fg)' }} />}
                  </button>
                ))}
                <div style={{ borderTop: '1px solid var(--border-subtle)', marginTop: 6, paddingTop: 6, display: 'flex', flexDirection: 'column', gap: 4 }}>
                  {!phaseBarVisible && (
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ width: '100%', justifyContent: 'flex-start' }}
                      onClick={() => {
                        setPhaseBarVisible(true);
                        setLensMenuOpen(false);
                      }}
                    >
                      <Layers size={13} style={{ color: 'var(--ikame-orange)' }} /> Hiện thanh Phase (P{phase})
                    </button>
                  )}
                  <div style={{ display: 'flex', gap: 4 }}>
                    {phaseFlags.hasAiAssistant && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => {
                          setLensMenuOpen(false);
                          navigate('/assistant');
                        }}
                      >
                        <HelpCircle size={13} /> Trợ lý AI
                      </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => {
                        setLensMenuOpen(false);
                        void signOut();
                      }}
                    >
                      <LogOut size={13} /> Đăng xuất
                    </button>
                  </div>
                </div>
              </div>
            )}

            {!sidebarCollapsed ? (
              <button
                type="button"
                onClick={() => setLensMenuOpen((v) => !v)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '8px 12px',
                  borderRadius: 'var(--r-full)',
                  border: '1px solid var(--border-primary)',
                  background: 'var(--bg-surface)',
                  textAlign: 'left',
                }}
              >
                <Avatar person={currentPerson} size={30} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {currentPerson.name}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-tertiary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {currentPerson.email}
                  </div>
                </div>
                <ChevronsUpDown size={14} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
              </button>
            ) : (
              <button
                type="button"
                className="btn-icon"
                style={{ margin: '0 auto' }}
                onClick={() => setSidebarCollapsed(false)}
                title={currentPerson.name}
              >
                <Avatar person={currentPerson} size={30} />
              </button>
            )}
          </div>
        </aside>

        {/* Main Floating White Material 3 Sheet */}
        <div className="g-workspace-wrap">
          <main
            id="main-content"
            className={`g-workspace-sheet ${isAssistantFull ? 'is-ai-full' : ''}`}
          >
            <div className={`g-workspace-inner ${isAssistantFull ? 'is-ai-full' : ''}`}>
              {children}
            </div>
            <NoelEffectsLayer active={noelMode} dark={theme !== 'light'} />
          </main>
        </div>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="mobile-bottom-nav" aria-label="Điều hướng di động">
        {[
          { to: '/home', label: 'My iKame', icon: LayoutGrid },
          { to: '/icheck', label: 'iCheck', icon: Clock },
          { to: '/igoal/my-eks', label: 'iGoal', icon: Target },
          { to: '/icom/feed', label: 'iCom', icon: Newspaper },
          ...(phaseFlags.hasIWiki ? [{ to: '/iwiki', label: 'iWiki', icon: BookOpen }] : []),
        ].map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) => `mobile-nav-item ${isActive ? 'active' : ''}`}
            >
              <Icon size={19} />
              <span>{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* Floating Bottom-Right iKame AI Launcher FAB (Phase 3+ only) */}
      {phaseFlags.hasAiAssistant && !isAssistantFull && !quickAskOpen && (
        <button
          type="button"
          className="gai-fab"
          onClick={() => setQuickAskOpen(true)}
          aria-label="Mở Trợ lý AI iKame (Ctrl+J)"
        >
          <span className="gai-fab-tip" aria-hidden="true">
            <span>Trợ lý AI iKame</span>
            <kbd>⌘J</kbd>
          </span>
          <span className="gai-fab-circle">
            <img src={ikameMascot} alt="Trợ lý AI iKame" className="gai-fab-logo" />
            <span className="gai-fab-spark" aria-hidden="true">
              <Sparkles size={10} />
            </span>
          </span>
        </button>
      )}

      <CommandSearchModal />
      <NotificationDrawer />
      {phaseFlags.hasAiAssistant && <QuickAskDrawer />}
      <WhatsNewModal />
      <ProductFeedbackModal />
      <SsoHandoffModal />
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </div>
  );
};
