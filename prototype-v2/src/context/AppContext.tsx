import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  AiActionProposal,
  AiMessage,
  AppNotification,
  EventItem,
  FeedPost,
  InternalApp,
  LensKey,
  McpServerStatus,
  NotificationGroupKey,
  NotificationPref,
  ObjectiveItem,
  OnboardingQuest,
  PersonProfile,
  TodayActionItem,
  WorkRequest,
} from '../types';
import {
  INITIAL_EVENTS,
  INITIAL_NOTIFICATION_PREFS,
  INITIAL_NOTIFICATIONS,
  INITIAL_OBJECTIVES,
  INITIAL_POSTS,
  INITIAL_QUESTS,
  INITIAL_REQUESTS,
  INTERNAL_APPS,
  KNOWLEDGE_DOCS,
  PEOPLE,
} from '../data/mockData';
import { buildTodayItems } from '../lib/ranking';
import { buildThinkingPreview, INITIAL_MCP_SERVERS, routeAiPrompt } from '../lib/mcp';
import { DEFAULT_QUICK_ACTION_IDS } from '../lib/quickActions';
import { CustomWorkspaceApp, INITIAL_CUSTOM_APPS } from '../lib/workspaceApps';
import { ClubItem, INITIAL_CLUBS } from '../lib/clubsData';
import { CLUB_MEDIA } from '../lib/feedMedia';
import {
  DEFAULT_PHASE,
  getPhaseFlags,
  parsePhaseParam,
  PHASE_CATALOG,
  PhaseFlags,
  ProductPhase,
} from '../lib/phaseConfig';

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  tone?: 'success' | 'info' | 'warning' | 'error';
}

export interface AgentMetrics {
  tasksCompleted: number;
  avgSecondsToReceipt: number;
  systemsWritten: string[];
}

export type AppTheme = 'light' | 'dark' | 'noel';

interface AppContextValue {
  // Theme & Shell
  theme: AppTheme;
  setTheme: (next: AppTheme) => void;
  toggleTheme: () => void;
  noelMode: boolean;
  toggleNoelMode: () => void;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (v: boolean) => void;
  ssoLocked: boolean;
  setSsoLocked: (v: boolean) => void;

  // Release Phase Mode (Phase 1 MVP -> Phase 4 Full)
  phase: ProductPhase;
  setPhase: (next: ProductPhase) => void;
  phaseFlags: PhaseFlags;
  phaseBarVisible: boolean;
  setPhaseBarVisible: (v: boolean) => void;

  // Lens & Persona
  lens: LensKey;
  switchLens: (next: LensKey) => void;
  currentPerson: PersonProfile;
  people: PersonProfile[];
  teamMembers: PersonProfile[];

  // Overlays
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  notifDrawerOpen: boolean;
  setNotifDrawerOpen: (v: boolean) => void;
  quickAskOpen: boolean;
  setQuickAskOpen: (v: boolean) => void;
  whatsNewOpen: boolean;
  setWhatsNewOpen: (v: boolean) => void;
  feedbackOpen: boolean;
  setFeedbackOpen: (v: boolean) => void;
  openAiWithPrompt: (prompt: string) => void;
  handoffApp: InternalApp | null;
  launchApp: (app: InternalApp) => void;
  closeHandoff: () => void;
  appLaunchCount: Record<string, number>;

  // Core Data & Derived
  posts: FeedPost[];
  events: EventItem[];
  requests: WorkRequest[];
  objectives: ObjectiveItem[];
  quests: OnboardingQuest[];
  todayItems: TodayActionItem[];
  actionQueue: TodayActionItem[];
  completedActionIds: string[];
  completeActionItem: (id: string, title?: string) => void;
  restoreCompletedActions: () => void;
  notifications: AppNotification[];
  unreadCount: number;
  notifPrefs: NotificationPref[];
  quietHours: { enabled: boolean; start: string; end: string };
  setQuietHours: (q: { enabled: boolean; start: string; end: string }) => void;

  // Attendance
  checkedInByPerson: Record<string, string | null>;
  isCheckedInToday: boolean;
  performCheckIn: () => void;

  // Customizable Quick Actions, Starred (Favorites), Topbar Pinned Quick Links & Custom Apps (persisted)
  quickActionIds: string[];
  setQuickActionIds: (ids: string[]) => void;
  pinnedAppIds: string[];
  pinnedAppsByPerson: Record<string, string[]>;
  togglePinApp: (appId: string, appName?: string) => void;
  topbarPinnedIds: string[];
  maxTopbarPins: number;
  toggleTopbarPin: (appId: string, appName?: string) => void;
  reorderTopbarPin: (appId: string, dir: 'up' | 'down') => void;
  topbarCompactMode: 'auto' | 'compact' | 'expanded';
  setTopbarCompactMode: (mode: 'auto' | 'compact' | 'expanded') => void;
  customApps: CustomWorkspaceApp[];
  createCustomApp: (app: Omit<CustomWorkspaceApp, 'id' | 'createdBy' | 'createdByName' | 'baseStars' | 'createdAt'>) => void;
  updateCustomApp: (appId: string, patch: Partial<Omit<CustomWorkspaceApp, 'id' | 'createdBy' | 'createdByName'>>) => void;
  deleteCustomApp: (appId: string) => void;

  // Feed Actions
  acknowledgePost: (postId: string) => void;
  toggleReaction: (postId: string, kind: 'heart' | 'clap') => void;
  toggleSavePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  votePoll: (postId: string, optionId: string) => void;
  createPost: (params: {
    kind: 'community' | 'kudos' | 'official';
    mediaType?: FeedPost['mediaType'];
    title?: string;
    content: string;
    audience: string;
    imageUrl?: string;
    imageCaption?: string;
    album?: FeedPost['album'];
    poll?: FeedPost['poll'];
    eventId?: string;
    kudosRecipientId?: string;
    kudosTag?: string;
    mandatoryAck?: boolean;
    ackDeadline?: string;
    pinned?: boolean;
  }) => void;
  togglePinPost: (postId: string) => void;
  sendComPush: (postId: string) => void;
  sendComReminder: (postId: string) => void;
  wishBirthday: (personName: string, message?: string) => void;

  // Events Actions
  toggleEventRsvp: (eventId: string) => void;
  submitEventSurvey: (eventId: string, rating: number, note: string) => void;
  createEvent: (params: {
    title: string;
    tagline: string;
    dateLabel: string;
    timeLabel: string;
    format: 'Trực tiếp' | 'Online' | 'Hybrid';
    location: string;
    capacity: number;
  }) => void;

  // Clubs Actions (Directory + Dedicated Club Space)
  clubs: ClubItem[];
  joinedClubIds: string[];
  rsvpedClubSessionIds: string[];
  toggleJoinClub: (clubId: string) => void;
  toggleClubSessionRsvp: (clubId: string, sessionId: string) => void;
  createClub: (params: {
    name: string;
    category: ClubItem['category'];
    schedule: string;
    location: string;
    desc: string;
  }) => ClubItem;
  addClubPost: (
    clubId: string,
    params: { title?: string; content: string; imageUrl?: string; imageCaption?: string }
  ) => void;
  toggleClubPostLike: (clubId: string, postId: string) => void;
  addClubPostComment: (clubId: string, postId: string, content: string) => void;

  // Work & Manager Actions
  resolveRequest: (requestId: string, decision: 'Đã duyệt' | 'Từ chối') => void;
  createRequest: (
    payload: Omit<WorkRequest, 'id' | 'personId' | 'personName' | 'status' | 'createdAt'>
  ) => WorkRequest;
  cancelRequest: (requestId: string) => void;
  schedule1on1: (memberName: string) => void;

  // Profile & Sensitive Gate (PF-3, PF-4, PF-8)
  sensitiveUnlockedUntil: number | null;
  unlockSensitiveData: () => void;
  lockSensitiveData: () => void;
  submitHrDocument: (docId: string) => void;
  reportHrDataIssue: (field: string, note: string) => void;

  // Onboarding Actions
  toggleQuestComplete: (questId: string) => void;
  onboardingSurvey: { day30?: number; day60?: number };
  submitOnboardingSurvey: (milestone: 'day30' | 'day60', score?: number, note?: string) => void;

  // Notification Actions
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  toggleNotifPref: (group: NotificationGroupKey) => void;
  notify: (params: {
    recipientId: string;
    group: NotificationGroupKey;
    eventType: string;
    priority: AppNotification['priority'];
    title: string;
    body: string;
    actionRoute: string;
    actionLabel?: string;
    source: string;
  }) => void;

  // AI & MCP
  mcpServers: McpServerStatus[];
  cycleMcpStatus: (serverId: string) => void;
  aiMessages: AiMessage[];
  aiThinking: { active: boolean; steps: { label: string; source: string; done: boolean }[] };
  stopAiThinking: () => void;
  sendAiMessage: (prompt: string) => void;
  approveAiProposal: (messageId: string, updatedFields: Record<string, string>) => void;
  cancelAiProposal: (messageId: string) => void;
  withdrawAiProposal: (messageId: string) => void;
  rateAiMessage: (messageId: string, rating: 'up' | 'down') => void;
  resetAiChat: () => void;
  agentMetrics: AgentMetrics;
  recentSearches: string[];
  addRecentSearch: (q: string) => void;

  // Toasts
  toasts: ToastItem[];
  pushToast: (t: Omit<ToastItem, 'id'>) => void;
  dismissToast: (id: string) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const isShotMode =
    typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('shot') === '1';

  const [theme, setTheme] = useState<AppTheme>(() => {
    if (isShotMode) return 'light';
    const saved = localStorage.getItem('my-ikame-ds-theme');
    return saved === 'light' || saved === 'dark' || saved === 'noel' ? saved : 'light';
  });

  const [noelMode, setNoelMode] = useState<boolean>(() => {
    if (isShotMode) return false;
    const saved = localStorage.getItem('my-ikame-ds-noel');
    return saved === 'true';
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    if (!isShotMode) localStorage.setItem('my-ikame-ds-theme', theme);
  }, [theme, isShotMode]);

  useEffect(() => {
    if (noelMode) {
      document.documentElement.setAttribute('data-season', 'noel');
    } else {
      document.documentElement.removeAttribute('data-season');
    }
    if (!isShotMode) localStorage.setItem('my-ikame-ds-noel', String(noelMode));
  }, [noelMode, isShotMode]);

  const setThemeSafe = useCallback((next: AppTheme) => {
    setTheme(next);
    if (next === 'noel') {
      setNoelMode(true);
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'light' ? 'dark' : prev === 'dark' ? 'noel' : 'light'));
  }, []);

  const toggleNoelMode = useCallback(() => {
    setNoelMode((prev) => {
      const next = !prev;
      if (!next && theme === 'noel') {
        setTheme('dark');
      }
      return next;
    });
  }, [theme]);

  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [ssoLocked, setSsoLocked] = useState(false);

  // Release Phase Mode: default to Phase 4 (Full) unless ?phase=1..4 is explicitly specified
  const [phase, setPhaseState] = useState<ProductPhase>(() => {
    if (typeof window !== 'undefined') {
      const parsed = parsePhaseParam(new URLSearchParams(window.location.search).get('phase'));
      if (parsed) return parsed;
    }
    return DEFAULT_PHASE;
  });

  const [phaseBarVisible, setPhaseBarVisible] = useState<boolean>(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('shot') === '1' || params.get('clean') === '1') return false;
    }
    return true;
  });

  const phaseFlags = useMemo(() => getPhaseFlags(phase), [phase]);

  const [lens, setLens] = useState<LensKey>(() => {
    if (typeof window !== 'undefined') {
      const q = new URLSearchParams(window.location.search).get('lens');
      if (q === 'ikamer' || q === 'ikamer_new' || q === 'manager' || q === 'com_admin') {
        return q;
      }
    }
    return 'ikamer';
  });
  const [people, setPeople] = useState<PersonProfile[]>(PEOPLE);
  const [posts, setPosts] = useState<FeedPost[]>(INITIAL_POSTS);
  const [events, setEvents] = useState<EventItem[]>(INITIAL_EVENTS);
  const [clubs, setClubs] = useState<ClubItem[]>(INITIAL_CLUBS);
  const [joinedClubIds, setJoinedClubIds] = useState<string[]>(['club-run', 'club-ai']);
  const [rsvpedClubSessionIds, setRsvpedClubSessionIds] = useState<string[]>(['ses-ai-1']);
  const [requests, setRequests] = useState<WorkRequest[]>(INITIAL_REQUESTS);
  const [objectives, setObjectives] = useState<ObjectiveItem[]>(INITIAL_OBJECTIVES);
  const [quests, setQuests] = useState<OnboardingQuest[]>(INITIAL_QUESTS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [notifPrefsByPerson, setNotifPrefsByPerson] = useState<Record<string, NotificationPref[]>>({});
  const [quietHours, setQuietHours] = useState({ enabled: true, start: '21:00', end: '07:00' });

  const [checkedInByPerson, setCheckedInByPerson] = useState<Record<string, string | null>>({
    'u-an': null,
    'u-huy': '08:24',
    'u-mai': '08:18',
    'u-ngoc': '08:27',
  });

  const [quickActionsByPerson, setQuickActionsByPerson] = useState<Record<string, string[]>>(() => {
    try {
      const saved = localStorage.getItem('my-ikame-quick-actions-v2');
      return saved ? { ...DEFAULT_QUICK_ACTION_IDS, ...JSON.parse(saved) } : DEFAULT_QUICK_ACTION_IDS;
    } catch {
      return DEFAULT_QUICK_ACTION_IDS;
    }
  });

  const [pinnedAppsByPerson, setPinnedAppsByPerson] = useState<Record<string, string[]>>(() => {
    const defaults: Record<string, string[]> = {
      'u-an': ['app-icheck', 'app-igoal', 'capp-imarket'],
      'u-huy': ['app-icheck', 'app-iwiki', 'capp-nms'],
      'u-mai': ['app-igoal', 'app-ihiring', 'capp-ikamera'],
      'u-ngoc': ['app-icom', 'app-iwiki', 'capp-imarket'],
    };
    try {
      const saved = localStorage.getItem('my-ikame-pinned-apps-v3');
      return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    } catch {
      return defaults;
    }
  });

  const MAX_TOPBAR_PINS = 4;
  const FIXED_INAPP_IDS = useMemo(() => new Set(['app-icheck', 'app-igoal', 'app-icom', 'app-iwiki']), []);

  const [topbarPinnedByPerson, setTopbarPinnedByPerson] = useState<Record<string, string[]>>(() => {
    const defaults: Record<string, string[]> = {
      'u-an': ['app-itplatform', 'capp-imarket'],
      'u-huy': ['app-itplatform', 'capp-nms'],
      'u-mai': ['app-ifinance', 'capp-ikamera'],
      'u-ngoc': ['app-irefer', 'capp-imarket'],
    };
    try {
      const saved = localStorage.getItem('my-ikame-topbar-pinned-v2');
      return saved ? { ...defaults, ...JSON.parse(saved) } : defaults;
    } catch {
      return defaults;
    }
  });

  const [topbarCompactMode, setTopbarCompactModeState] = useState<'auto' | 'compact' | 'expanded'>(() => {
    const saved = localStorage.getItem('my-ikame-topbar-compact-v2');
    if (saved === 'auto' || saved === 'compact' || saved === 'expanded') return saved;
    return 'expanded';
  });

  const setTopbarCompactMode = useCallback((mode: 'auto' | 'compact' | 'expanded') => {
    setTopbarCompactModeState(mode);
    try {
      localStorage.setItem('my-ikame-topbar-compact-v2', mode);
    } catch {
      // ignore
    }
  }, []);

  const [customApps, setCustomApps] = useState<CustomWorkspaceApp[]>(() => {
    try {
      const saved = localStorage.getItem('my-ikame-custom-apps-v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          const existingIds = new Set(parsed.map((item: CustomWorkspaceApp) => item.id));
          const enriched = parsed.map((item: CustomWorkspaceApp) => {
            const seed = INITIAL_CUSTOM_APPS.find((s) => s.id === item.id);
            return seed
              ? {
                  ...item,
                  builtWithAI: item.builtWithAI ?? seed.builtWithAI,
                  impactTag: item.impactTag ?? seed.impactTag,
                }
              : item;
          });
          const newlySeeded = INITIAL_CUSTOM_APPS.filter((s) => !existingIds.has(s.id));
          return [...enriched, ...newlySeeded];
        }
      }
      return INITIAL_CUSTOM_APPS;
    } catch {
      return INITIAL_CUSTOM_APPS;
    }
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [notifDrawerOpen, setNotifDrawerOpen] = useState(false);
  const [quickAskOpen, setQuickAskOpen] = useState(false);
  const [whatsNewOpen, setWhatsNewOpen] = useState(false);
  const [feedbackOpen, setFeedbackOpen] = useState(false);
  const [handoffApp, setHandoffApp] = useState<InternalApp | null>(null);
  const [appLaunchCount, setAppLaunchCount] = useState<Record<string, number>>({
    'app-icheck': 14,
    'app-igoal': 9,
    'app-iwiki': 11,
  });

  // Sensitive data step-up auth timer (5 min auto-lock + auto-lock on lens switch per PRD §7.9 PF-3)
  const [sensitiveUnlockedUntil, setSensitiveUnlockedUntil] = useState<number | null>(null);

  useEffect(() => {
    if (!sensitiveUnlockedUntil) return;
    const remaining = sensitiveUnlockedUntil - Date.now();
    if (remaining <= 0) {
      setSensitiveUnlockedUntil(null);
      return;
    }
    const timer = window.setTimeout(() => {
      setSensitiveUnlockedUntil(null);
    }, remaining);
    return () => window.clearTimeout(timer);
  }, [sensitiveUnlockedUntil]);

  // Onboarding surveys
  const [onboardingSurvey, setOnboardingSurvey] = useState<{ day30?: number; day60?: number }>({});

  // MCP & AI Assistant
  const [mcpServers, setMcpServers] = useState<McpServerStatus[]>(INITIAL_MCP_SERVERS);
  const [aiThinking, setAiThinking] = useState<{
    active: boolean;
    steps: { label: string; source: string; done: boolean }[];
  }>({ active: false, steps: [] });
  const aiTimersRef = useRef<number[]>([]);
  const [aiMessages, setAiMessages] = useState<AiMessage[]>([
    {
      id: 'ai-welcome',
      role: 'assistant',
      timestamp: '08:30',
      text: 'Chào bạn! Mình là **Trợ lý AI My iKame**, kết nối trực tiếp với iCheck, iGoal, iWiki, ITPlatform và Google Calendar. Bạn muốn tổng hợp **việc cần làm hôm nay**, tra cứu quy định nội bộ hay tạo nhanh một đơn từ?',
      sources: ['iCheck', 'iGoal', 'iWiki', 'ITPlatform', 'Google Calendar'],
    },
  ]);
  const [agentMetrics, setAgentMetrics] = useState<AgentMetrics>({
    tasksCompleted: 4,
    avgSecondsToReceipt: 18,
    systemsWritten: ['iCheck', 'Google Calendar', 'iGoal'],
  });
  const [recentSearches, setRecentSearches] = useState<string[]>([
    'Bảo hiểm sức khoẻ 2027',
    'Year-End Summit',
    'Chính sách WFH',
  ]);
  const [toasts, setToasts] = useState<ToastItem[]>([]);

  const pushToast = useCallback((t: Omit<ToastItem, 'id'>) => {
    const id = `toast-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`;
    setToasts((prev) => [...prev.slice(-3), { ...t, id }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id));
    }, 3800);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const currentPerson = useMemo(() => {
    return people.find((p) => p.lensKey === lens) || people[0];
  }, [people, lens]);

  const teamMembers = useMemo(() => {
    return people.filter((p) => p.managerId === 'u-mai');
  }, [people]);

  const notifPrefs = useMemo(() => {
    return notifPrefsByPerson[currentPerson.id] || INITIAL_NOTIFICATION_PREFS;
  }, [notifPrefsByPerson, currentPerson.id]);

  // Centralized notify(event) engine respecting recipient settings (PRD §7.8 NT-1, NT-4)
  const notify = useCallback(
    (params: {
      recipientId: string;
      group: NotificationGroupKey;
      eventType: string;
      priority: AppNotification['priority'];
      title: string;
      body: string;
      actionRoute: string;
      actionLabel?: string;
      source: string;
    }) => {
      const recipientPrefs = notifPrefsByPerson[params.recipientId] || INITIAL_NOTIFICATION_PREFS;
      const pref = recipientPrefs.find((p) => p.group === params.group);
      // Mandatory group is always allowed even if anything else is off
      if (pref && !pref.locked && !pref.enabled) {
        return;
      }
      const next: AppNotification = {
        id: `n-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
        recipientId: params.recipientId,
        group: params.group,
        eventType: params.eventType,
        priority: params.priority,
        channels: params.priority === 'critical' ? ['push', 'in-app'] : ['in-app', 'digest'],
        title: params.title,
        body: params.body,
        timeLabel: 'Vừa xong',
        read: false,
        actionRoute: params.actionRoute,
        actionLabel: params.actionLabel,
        source: params.source,
      };
      setNotifications((prev) => [next, ...prev]);
    },
    [notifPrefsByPerson]
  );

  const setPhase = useCallback(
    (next: ProductPhase) => {
      setPhaseState(next);
      // Close AI spotlight if switching below Phase 3
      if (next < 3) {
        setQuickAskOpen(false);
      }
      // Sync URL ?phase= param so links can be copied & shared directly per phase
      if (typeof window !== 'undefined') {
        try {
          const url = new URL(window.location.href);
          if (next === DEFAULT_PHASE) {
            url.searchParams.delete('phase');
          } else {
            url.searchParams.set('phase', String(next));
          }
          window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
        } catch {
          // ignore history errors
        }
      }
      const meta = PHASE_CATALOG[next];
      pushToast({
        title: `Đang xem ${meta.code} · ${meta.title}`,
        description: `${meta.timeline} — ${meta.goal}`,
        tone: 'info',
      });
    },
    [pushToast]
  );

  const switchLens = useCallback(
    (next: LensKey) => {
      setLens(next);
      // PRD §7.9 PF-3: immediately lock sensitive profile data on lens switch
      setSensitiveUnlockedUntil(null);
      const nextPerson = people.find((p) => p.lensKey === next);
      if (nextPerson) {
        pushToast({
          title: `Đã chuyển sang lăng kính ${
            next === 'ikamer'
              ? 'iKamer'
              : next === 'ikamer_new'
                ? 'iKamer · Người mới'
                : next === 'manager'
                  ? 'Manager'
                  : 'COM Admin'
          }`,
          description: `${nextPerson.name} — ${nextPerson.title}`,
          tone: 'info',
        });
      }
    },
    [people, pushToast]
  );

  const isCheckedInToday = Boolean(checkedInByPerson[currentPerson.id]);

  const quickActionIds = useMemo(
    () => quickActionsByPerson[currentPerson.id] || DEFAULT_QUICK_ACTION_IDS[currentPerson.id] || DEFAULT_QUICK_ACTION_IDS['u-an'],
    [quickActionsByPerson, currentPerson.id]
  );

  const setQuickActionIds = useCallback(
    (ids: string[]) => {
      setQuickActionsByPerson((prev) => {
        const next = { ...prev, [currentPerson.id]: ids };
        try {
          localStorage.setItem('my-ikame-quick-actions-v2', JSON.stringify(next));
        } catch {
          // ignore storage quota errors
        }
        return next;
      });
    },
    [currentPerson.id]
  );

  const pinnedAppIds = useMemo(
    () => pinnedAppsByPerson[currentPerson.id] || ['app-icheck', 'app-igoal'],
    [pinnedAppsByPerson, currentPerson.id]
  );

  const togglePinApp = useCallback(
    (appId: string, appName?: string) => {
      let added = false;
      setPinnedAppsByPerson((prev) => {
        const list = prev[currentPerson.id] || [];
        const exists = list.includes(appId);
        added = !exists;
        const nextList = exists ? list.filter((id) => id !== appId) : [...list, appId];
        const next = { ...prev, [currentPerson.id]: nextList };
        try {
          localStorage.setItem('my-ikame-pinned-apps-v3', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      pushToast({
        title: added
          ? `Đã thêm${appName ? ` ${appName}` : ''} vào Yêu thích ★`
          : `Đã bỏ yêu thích${appName ? ` ${appName}` : ''}`,
        description: added
          ? 'Hiển thị tại Ứng dụng của tôi → Yêu thích & cộng điểm xếp hạng App Hub.'
          : 'Đã gỡ khỏi danh sách Yêu thích của bạn.',
        tone: added ? 'success' : 'info',
      });
    },
    [currentPerson.id, pushToast]
  );

  const topbarPinnedIds = useMemo(
    () => topbarPinnedByPerson[currentPerson.id] || [],
    [topbarPinnedByPerson, currentPerson.id]
  );

  const toggleTopbarPin = useCallback(
    (appId: string, appName?: string) => {
      if (FIXED_INAPP_IDS.has(appId)) {
        pushToast({
          title: `${appName || 'Ứng dụng này'} đã cố định sẵn trên Topbar`,
          description: '5 trải nghiệm in-app lõi luôn hiển thị sẵn để chuyển nhanh.',
          tone: 'info',
        });
        return;
      }

      const currentList = topbarPinnedByPerson[currentPerson.id] || [];
      const exists = currentList.includes(appId);
      if (!exists && currentList.length >= MAX_TOPBAR_PINS) {
        pushToast({
          title: `Topbar chỉ ghim tối đa ${MAX_TOPBAR_PINS} Quick Link`,
          description: 'Gỡ bớt 1 ứng dụng đang ghim trên Topbar trước khi thêm ứng dụng mới nhé.',
          tone: 'warning',
        });
        return;
      }

      setTopbarPinnedByPerson((prev) => {
        const list = prev[currentPerson.id] || [];
        const nextList = exists ? list.filter((id) => id !== appId) : [...list, appId];
        const next = { ...prev, [currentPerson.id]: nextList };
        try {
          localStorage.setItem('my-ikame-topbar-pinned-v2', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });

      pushToast({
        title: exists
          ? `Đã gỡ${appName ? ` ${appName}` : ''} khỏi Topbar`
          : `Đã ghim${appName ? ` ${appName}` : ''} lên Topbar 📌`,
        description: exists
          ? 'Bạn có thể ghim lại bất cứ lúc nào từ mục Tất cả ứng dụng hoặc nút + trên Topbar.'
          : 'Bấm trực tiếp trên thanh Topbar để mở nhanh từ mọi màn hình.',
        tone: exists ? 'info' : 'success',
      });
    },
    [FIXED_INAPP_IDS, topbarPinnedByPerson, currentPerson.id, pushToast]
  );

  const reorderTopbarPin = useCallback(
    (appId: string, dir: 'up' | 'down') => {
      setTopbarPinnedByPerson((prev) => {
        const list = [...(prev[currentPerson.id] || [])];
        const idx = list.indexOf(appId);
        if (idx === -1) return prev;
        const swap = dir === 'up' ? idx - 1 : idx + 1;
        if (swap < 0 || swap >= list.length) return prev;
        [list[idx], list[swap]] = [list[swap], list[idx]];
        const next = { ...prev, [currentPerson.id]: list };
        try {
          localStorage.setItem('my-ikame-topbar-pinned-v2', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [currentPerson.id]
  );

  const persistCustomApps = (next: CustomWorkspaceApp[]) => {
    try {
      localStorage.setItem('my-ikame-custom-apps-v2', JSON.stringify(next));
    } catch {
      // ignore quota error
    }
  };

  const createCustomApp = useCallback(
    (app: Omit<CustomWorkspaceApp, 'id' | 'createdBy' | 'createdByName' | 'baseStars' | 'createdAt'>) => {
      const created: CustomWorkspaceApp = {
        ...app,
        id: `capp-${Date.now()}`,
        createdBy: currentPerson.id,
        createdByName: currentPerson.name,
        baseStars: 0,
        createdAt: 'Hôm nay',
      };
      setCustomApps((prev) => {
        const next = [created, ...prev];
        persistCustomApps(next);
        return next;
      });
      pushToast({
        title: `Đã tạo ứng dụng "${created.name}"`,
        description:
          created.visibility === 'public'
            ? 'Đã hiển thị trên App Hub toàn công ty.'
            : created.visibility === 'shared'
              ? `Đã chia sẻ cho ${created.sharedWithIds.length} đồng nghiệp.`
              : 'Đã lưu trong mục Ứng dụng của tôi (Riêng tư).',
        tone: 'success',
      });
    },
    [currentPerson.id, currentPerson.name, pushToast]
  );

  const updateCustomApp = useCallback(
    (appId: string, patch: Partial<Omit<CustomWorkspaceApp, 'id' | 'createdBy' | 'createdByName'>>) => {
      setCustomApps((prev) => {
        const next = prev.map((item) => (item.id === appId ? { ...item, ...patch } : item));
        persistCustomApps(next);
        return next;
      });
      pushToast({ title: 'Đã cập nhật ứng dụng của bạn', tone: 'success' });
    },
    [pushToast]
  );

  const deleteCustomApp = useCallback(
    (appId: string) => {
      setCustomApps((prev) => {
        const next = prev.filter((item) => item.id !== appId);
        persistCustomApps(next);
        return next;
      });
      // Also clean up any star and topbar pin references
      setPinnedAppsByPerson((prev) => {
        const next: Record<string, string[]> = {};
        for (const [k, list] of Object.entries(prev)) {
          next[k] = list.filter((id) => id !== appId);
        }
        try {
          localStorage.setItem('my-ikame-pinned-apps-v3', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      setTopbarPinnedByPerson((prev) => {
        const next: Record<string, string[]> = {};
        for (const [k, list] of Object.entries(prev)) {
          next[k] = list.filter((id) => id !== appId);
        }
        try {
          localStorage.setItem('my-ikame-topbar-pinned-v2', JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      pushToast({ title: 'Đã xoá ứng dụng tuỳ chỉnh', tone: 'info' });
    },
    [pushToast]
  );

  const [completedActionIds, setCompletedActionIds] = useState<string[]>([]);

  const completeActionItem = useCallback(
    (id: string, title?: string) => {
      setCompletedActionIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      pushToast({
        title: 'Đã hoàn thành đầu việc',
        description: title,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const restoreCompletedActions = useCallback(() => {
    setCompletedActionIds([]);
    pushToast({ title: 'Đã khôi phục các đầu việc đã đánh dấu xong', tone: 'info' });
  }, [pushToast]);

  const todayItems = useMemo(() => {
    return buildTodayItems({
      person: currentPerson,
      posts,
      events,
      objectives,
      quests,
      checkedInToday: isCheckedInToday,
      isComAdmin: lens === 'com_admin',
      includeOnboarding: phaseFlags.hasOnboarding,
      includeAi: phaseFlags.hasAiAssistant,
      includeMultiSystem: phaseFlags.hasMultiSystemRequests,
    });
  }, [currentPerson, posts, events, objectives, quests, isCheckedInToday, lens, phaseFlags]);

  // Unified Action Queue shared 1:1 between Home Signal Strip, Sidebar badge & /my-tasks
  const actionQueue = useMemo(() => {
    const core = todayItems.filter(
      (item) =>
        item.actionKind !== 'checkin' &&
        !(item.source === 'Lịch' && item.actionLabel === 'Xem sự kiện')
    );
    const extras: TodayActionItem[] = [];

    // 1. iCheck missing attendance use case
    if (!core.some((i) => i.source === 'iCheck')) {
      extras.push({
        id: 'home-icheck-missing',
        priorityGroup: 1,
        severity: 86,
        deadlineSort: 1,
        official: true,
        recency: 92,
        title: 'Xử lý thiếu công ngày 24/11 trên iCheck (Quên chấm công chiều)',
        subtitle: 'Tạo đề xuất Quên chấm công trước kỳ chốt công tháng',
        source: 'iCheck',
        urgencyLabel: 'Cần bổ sung',
        urgencyTone: 'warning',
        actionLabel: 'Bổ sung công',
        actionKind: 'open_route',
        actionRoute: '/icheck?action=forgot',
      });
    }

    // 2. iGoal My EKS + Weekly Report use cases
    if (!core.some((i) => i.source === 'iGoal')) {
      extras.push({
        id: 'home-eks-checkin',
        priorityGroup: 2,
        severity: 72,
        deadlineSort: 2,
        official: true,
        recency: 90,
        title: 'Check-in tiến độ My EKS tuần 48',
        subtitle: 'Cập nhật tiến độ mục tiêu H2/2026 trên iGoal',
        source: 'iGoal',
        urgencyLabel: 'Hạn 30/11',
        urgencyTone: 'warning',
        actionLabel: 'Check-in',
        actionKind: 'open_route',
        actionRoute: '/igoal/my-eks?action=update-progress',
      });
    }
    extras.push({
      id: 'home-weekly-report',
      priorityGroup: 3,
      severity: 62,
      deadlineSort: 3,
      official: false,
      recency: 86,
      title: 'Viết báo cáo tuần 48 (4 hạng mục iGoal)',
      subtitle: 'Cập nhật kết quả, vướng mắc & kế hoạch tuần tới trên iGoal',
      source: 'iGoal',
      urgencyLabel: 'Thứ 6 · 17:00',
      urgencyTone: 'info',
      actionLabel: 'Viết báo cáo',
      actionKind: 'open_route',
      actionRoute: '/igoal/my-eks?action=weekly-report',
    });

    // 3. Multi-system & iWiki tasks (Phase 2 iWiki / Phase 3 Multi-system)
    if (phaseFlags.hasMultiSystemRequests) {
      extras.push({
        id: 'home-asana-pilot',
        priorityGroup: 1,
        severity: 84,
        deadlineSort: 2,
        official: false,
        recency: 88,
        title: 'Đồng bộ phạm vi Pilot 4 tuần My iKame với team COM & Engineering',
        subtitle: 'Chốt danh sách nhóm pilot đợt 1 và kịch bản khảo sát tuần 2',
        source: 'Asana',
        urgencyLabel: 'Hạn 30/11',
        urgencyTone: 'warning',
        actionLabel: 'Hoàn thành',
        actionKind: 'complete_quest',
      });
    }
    if (phaseFlags.hasIWiki) {
      extras.push({
        id: 'home-iwiki-appkit',
        priorityGroup: 2,
        severity: 68,
        deadlineSort: 3,
        official: false,
        recency: 82,
        title: 'Hoàn thiện tài liệu chuẩn iKame App Kit trên iWiki',
        subtitle: 'Bổ sung hướng dẫn phân quyền SSO & quy chuẩn đóng gói ứng dụng Native',
        source: 'iWiki',
        urgencyLabel: 'Hôm nay · 16:00',
        urgencyTone: 'info',
        actionLabel: 'Mở iWiki',
        actionKind: 'open_route',
        actionRoute: '/iwiki?article=w-app-kit',
      });
    }
    if (phaseFlags.hasMultiSystemRequests) {
      extras.push({
        id: 'home-asana-ai-demo',
        priorityGroup: 3,
        severity: 54,
        deadlineSort: 6,
        official: false,
        recency: 75,
        title: 'Chuẩn bị slide demo cho Learn & Share – Làm chủ AI (09/12)',
        subtitle: 'Phối hợp chuyên gia AI team Tech chốt kịch bản thực hành',
        source: 'Asana',
        urgencyLabel: 'Hạn 08/12',
        urgencyTone: 'neutral',
        actionLabel: 'Hoàn thành',
        actionKind: 'complete_quest',
      });
    }

    // 4. HRIS expiring/missing doc fallback
    const expiringDoc = currentPerson.documents.find((d) => d.status === 'expiring' || d.status === 'missing');
    if (expiringDoc && !core.some((i) => i.source === 'HRIS')) {
      extras.push({
        id: `home-doc-${expiringDoc.id}`,
        priorityGroup: 3,
        severity: 55,
        deadlineSort: 4,
        official: true,
        recency: 80,
        title: `Bổ sung ${expiringDoc.title}`,
        subtitle: 'Hoàn tất hồ sơ nhân sự trên HRIS',
        source: 'HRIS',
        urgencyLabel: expiringDoc.dueDate ? `Hạn ${expiringDoc.dueDate}` : 'Cần cập nhật',
        urgencyTone: 'info',
        actionLabel: 'Cập nhật',
        actionKind: 'open_route',
        actionRoute: '/profile?tab=documents',
      });
    }

    return [...core, ...extras]
      .filter((item) => !completedActionIds.includes(item.id))
      .sort((a, b) => a.priorityGroup - b.priorityGroup || b.severity - a.severity);
  }, [todayItems, currentPerson.documents, completedActionIds, phaseFlags]);

  const userNotifications = useMemo(
    () =>
      notifications.filter((n) => {
        if (n.recipientId !== currentPerson.id) return false;
        if (!phaseFlags.hasOnboarding && (n.group === 'onboarding' || n.actionRoute.startsWith('/onboarding'))) {
          return false;
        }
        if (!phaseFlags.hasIWiki && n.actionRoute.startsWith('/iwiki')) return false;
        if (
          !phaseFlags.hasComOps &&
          (n.actionRoute.startsWith('/icom/clubs') || n.actionRoute.startsWith('/icom/admin'))
        ) {
          return false;
        }
        if (
          !phaseFlags.hasMultiSystemRequests &&
          (n.source.toLowerCase().includes('itplatform') || n.source.toLowerCase().includes('ifinance'))
        ) {
          return false;
        }
        if (!phaseFlags.hasManagerSuite && n.actionRoute.startsWith('/manager')) return false;
        return true;
      }),
    [notifications, currentPerson.id, phaseFlags]
  );

  const unreadCount = useMemo(
    () => userNotifications.filter((n) => !n.read).length,
    [userNotifications]
  );

  const performCheckIn = useCallback(() => {
    const now = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    setCheckedInByPerson((prev) => ({ ...prev, [currentPerson.id]: now }));
    pushToast({
      title: `Đã chấm công thành công lúc ${now}`,
      description: 'Trạng thái chấm công đã đồng bộ trực tiếp về iCheck.',
      tone: 'success',
    });
  }, [currentPerson.id, pushToast]);

  const acknowledgePost = useCallback(
    (postId: string) => {
      if (lens === 'com_admin') {
        pushToast({
          title: 'COM Admin không thể xác nhận hộ',
          description: 'Theo quy định phân quyền, COM chỉ theo dõi tỷ lệ phân phối.',
          tone: 'warning',
        });
        return;
      }
      const stamp = `27/11 · ${new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}`;
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId || p.ackedBy[currentPerson.id]) return p;
          return {
            ...p,
            ackedBy: { ...p.ackedBy, [currentPerson.id]: stamp },
            readCount: Math.min(p.totalAudienceCount, p.readCount + 1),
          };
        })
      );
      pushToast({
        title: 'Đã xác nhận đã đọc thông báo',
        description: `Ghi nhận lúc ${stamp} · Số liệu COM đã cập nhật tức thì.`,
        tone: 'success',
      });
    },
    [currentPerson.id, lens, pushToast]
  );

  const toggleReaction = useCallback(
    (postId: string, kind: 'heart' | 'clap') => {
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const list = p.reactions[kind];
          const exists = list.includes(currentPerson.id);
          return {
            ...p,
            reactions: {
              ...p.reactions,
              [kind]: exists ? list.filter((id) => id !== currentPerson.id) : [...list, currentPerson.id],
            },
          };
        })
      );
    },
    [currentPerson.id]
  );

  const toggleSavePost = useCallback(
    (postId: string) => {
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const exists = p.savedBy.includes(currentPerson.id);
          return {
            ...p,
            savedBy: exists ? p.savedBy.filter((id) => id !== currentPerson.id) : [...p.savedBy, currentPerson.id],
          };
        })
      );
      pushToast({ title: 'Đã cập nhật danh sách Đã lưu', tone: 'info' });
    },
    [currentPerson.id, pushToast]
  );

  const addComment = useCallback(
    (postId: string, content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          return {
            ...p,
            comments: [
              ...p.comments,
              {
                id: `c-${Date.now()}`,
                authorId: currentPerson.id,
                authorName: currentPerson.name,
                authorTitle: currentPerson.title,
                content: trimmed,
                createdAt: 'Vừa xong',
              },
            ],
          };
        })
      );
      pushToast({ title: 'Đã đăng bình luận', tone: 'success' });
    },
    [currentPerson, pushToast]
  );

  const votePoll = useCallback(
    (postId: string, optionId: string) => {
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId || !p.poll) return p;
          const alreadyVotedSame = p.poll.options.some(
            (opt) => opt.id === optionId && opt.votedBy.includes(currentPerson.id)
          );
          return {
            ...p,
            poll: {
              ...p.poll,
              options: p.poll.options.map((opt) => {
                const cleaned = opt.votedBy.filter((id) => id !== currentPerson.id);
                if (opt.id === optionId && !alreadyVotedSame) {
                  return { ...opt, votedBy: [...cleaned, currentPerson.id] };
                }
                return { ...opt, votedBy: cleaned };
              }),
            },
          };
        })
      );
    },
    [currentPerson.id]
  );

  const createPost = useCallback(
    (params: {
      kind: 'community' | 'kudos' | 'official';
      mediaType?: FeedPost['mediaType'];
      title?: string;
      content: string;
      audience: string;
      imageUrl?: string;
      imageCaption?: string;
      album?: FeedPost['album'];
      poll?: FeedPost['poll'];
      eventId?: string;
      kudosRecipientId?: string;
      kudosTag?: string;
      mandatoryAck?: boolean;
      ackDeadline?: string;
      pinned?: boolean;
    }) => {
      const recipient = params.kudosRecipientId
        ? people.find((p) => p.id === params.kudosRecipientId)
        : undefined;
      const newPost: FeedPost = {
        id: `post-${Date.now()}`,
        kind: params.kind,
        mediaType: params.mediaType,
        title: params.title,
        summary: params.content.slice(0, 140),
        content: params.content,
        imageUrl: params.imageUrl,
        imageCaption: params.imageCaption,
        album: params.album,
        poll: params.poll,
        eventId: params.eventId,
        keyTakeaways:
          params.kind === 'official'
            ? ['Thông báo mới vừa được phát hành từ COM CMS.', 'Hiệu lực ngay từ thời điểm đăng tải.']
            : undefined,
        whyYouSeeThis:
          params.kind === 'official'
            ? `Thông báo chính thức từ COM gửi tới ${params.audience === 'all' ? 'Toàn công ty' : `Team ${params.audience}`}.`
            : undefined,
        authorId: currentPerson.id,
        authorName: currentPerson.name,
        authorTitle: currentPerson.title,
        authorTeam: currentPerson.team,
        audience: params.audience,
        createdAt: new Date().toISOString(),
        timeLabel: 'Vừa xong',
        pinned: params.pinned,
        pinExpiresAt: params.pinned ? '10/12/2026' : undefined,
        mandatoryAck: params.mandatoryAck,
        ackReason: params.mandatoryAck ? 'Thông báo chính thức cần xác nhận đã đọc' : undefined,
        ackDeadline: params.ackDeadline || '05/12/2026',
        ackOverdue: false,
        ackedBy: {},
        reachCount: params.audience === 'all' ? 184 : 24,
        readCount: 1,
        totalAudienceCount: params.audience === 'all' ? 184 : 24,
        reminderCount: 0,
        pushSent: params.mandatoryAck,
        kudosRecipientId: recipient?.id,
        kudosRecipientName: recipient?.name,
        kudosTag: params.kudosTag,
        reactions: { heart: [], clap: [] },
        comments: [],
        savedBy: [],
        tags:
          params.kind === 'kudos'
            ? ['Kudos', params.kudosTag || 'Ghi nhận']
            : params.kind === 'official'
              ? ['Tin COM', params.mandatoryAck ? 'Bắt buộc' : 'Chính thức']
              : ['Chia sẻ', params.audience === 'all' ? 'Toàn công ty' : params.audience],
      };

      setPosts((prev) => [newPost, ...prev]);

      if (recipient) {
        notify({
          recipientId: recipient.id,
          group: 'feed',
          eventType: 'Kudos',
          priority: 'informational',
          title: `${currentPerson.name} vừa gửi Kudos cho bạn 🎉`,
          body: params.content.slice(0, 90),
          actionRoute: '/feed',
          actionLabel: 'Xem Kudos',
          source: 'iKame Feed',
        });
      }

      if (params.kind === 'official' && params.mandatoryAck) {
        for (const p of people) {
          if (p.id !== currentPerson.id && (params.audience === 'all' || p.team === params.audience)) {
            notify({
              recipientId: p.id,
              group: 'mandatory',
              eventType: 'Tin bắt buộc xác nhận',
              priority: 'critical',
              title: `[Bắt buộc] ${params.title || 'Thông báo mới từ COM'}`,
              body: `Hạn xác nhận ${params.ackDeadline || '05/12/2026'}`,
              actionRoute: `/feed/article/${newPost.id}`,
              actionLabel: 'Đọc & xác nhận',
              source: 'COM',
            });
          }
        }
      }

      pushToast({
        title:
          params.kind === 'kudos'
            ? `Đã gửi ghi nhận tới ${recipient?.name}`
            : params.kind === 'official'
              ? 'Đã xuất bản thông báo chính thức'
              : 'Đã đăng bài lên iKame Feed',
        tone: 'success',
      });
    },
    [currentPerson, people, notify, pushToast]
  );

  const togglePinPost = useCallback(
    (postId: string) => {
      setPosts((prev) =>
        prev.map((p) => {
          if (p.id !== postId) return p;
          const nextPinned = !p.pinned;
          return { ...p, pinned: nextPinned, pinExpiresAt: nextPinned ? '10/12/2026' : undefined };
        })
      );
      pushToast({ title: 'Đã cập nhật trạng thái ghim bài viết', tone: 'info' });
    },
    [pushToast]
  );

  const sendComPush = useCallback(
    (postId: string) => {
      const target = posts.find((p) => p.id === postId);
      if (!target) return;
      setPosts((prev) => prev.map((p) => (p.id === postId ? { ...p, pushSent: true } : p)));
      pushToast({
        title: 'Đã gửi Web/In-app Push thông báo',
        description: `Phân phối tới ${target.totalAudienceCount} iKamer thuộc đối tượng nhận.`,
        tone: 'success',
      });
    },
    [posts, pushToast]
  );

  const sendComReminder = useCallback(
    (postId: string) => {
      const target = posts.find((p) => p.id === postId);
      if (!target) return;
      if (target.reminderCount >= 3) {
        pushToast({
          title: 'Đã đạt trần 3 lần nhắc (quy tắc NT-6)',
          description: 'Hệ thống giới hạn tối đa 3 lần nhắc cách nhau 24h để tránh làm phiền.',
          tone: 'warning',
        });
        return;
      }
      setPosts((prev) =>
        prev.map((p) => (p.id === postId ? { ...p, reminderCount: p.reminderCount + 1 } : p))
      );
      for (const p of people) {
        if (p.lensKey !== 'com_admin' && !target.ackedBy[p.id]) {
          notify({
            recipientId: p.id,
            group: 'mandatory',
            eventType: 'Nhắc xác nhận',
            priority: 'critical',
            title: `Nhắc lần ${target.reminderCount + 1}/3: ${target.title}`,
            body: 'Vui lòng đọc và xác nhận đã nắm thông báo bắt buộc.',
            actionRoute: `/feed/article/${target.id}`,
            actionLabel: 'Đọc & xác nhận',
            source: 'COM',
          });
        }
      }
      pushToast({
        title: `Đã gửi nhắc xác nhận lần ${target.reminderCount + 1}/3`,
        description: 'Chỉ gửi tới những iKamer chưa xác nhận.',
        tone: 'success',
      });
    },
    [posts, people, notify, pushToast]
  );

  const wishBirthday = useCallback(
    (personName: string, message?: string) => {
      pushToast({
        title: `Đã gửi lời chúc tới ${personName} 🎉`,
        description: message?.trim()
          ? `"${message.trim()}"`
          : 'Lời chúc đã xuất hiện dưới bài chúc mừng hôm nay.',
        tone: 'success',
      });
    },
    [pushToast]
  );

  const toggleEventRsvp = useCallback(
    (eventId: string) => {
      const ev = events.find((e) => e.id === eventId);
      if (!ev || ev.status === 'cancelled' || ev.status === 'past') return;
      const isReg = ev.registeredIds.includes(currentPerson.id);
      const isWait = ev.waitlistIds.includes(currentPerson.id);

      setEvents((prev) =>
        prev.map((e) => {
          if (e.id !== eventId) return e;
          if (isReg) {
            // Promote first waitlist member if any
            const nextReg = e.registeredIds.filter((id) => id !== currentPerson.id);
            const [promoted, ...restWait] = e.waitlistIds;
            return {
              ...e,
              registeredIds: promoted ? [...nextReg, promoted] : nextReg,
              waitlistIds: restWait,
            };
          }
          if (isWait) {
            return { ...e, waitlistIds: e.waitlistIds.filter((id) => id !== currentPerson.id) };
          }
          if (e.registeredIds.length >= e.capacity) {
            return { ...e, waitlistIds: [...e.waitlistIds, currentPerson.id] };
          }
          return { ...e, registeredIds: [...e.registeredIds, currentPerson.id] };
        })
      );

      if (isReg || isWait) {
        pushToast({ title: 'Đã huỷ đăng ký sự kiện', description: ev.title, tone: 'info' });
      } else if (ev.registeredIds.length >= ev.capacity) {
        pushToast({
          title: 'Đã ghi tên vào Danh sách chờ',
          description: 'Hệ thống sẽ tự động báo khi có suất trống.',
          tone: 'warning',
        });
      } else {
        notify({
          recipientId: currentPerson.id,
          group: 'events',
          eventType: 'Xác nhận đăng ký',
          priority: 'transactional',
          title: `Đăng ký thành công: ${ev.title}`,
          body: `${ev.dateLabel} · ${ev.timeLabel}. Nhắc trước sự kiện 1 ngày đã bật.`,
          actionRoute: `/events/${ev.id}`,
          actionLabel: 'Xem chi tiết',
          source: 'Sự kiện',
        });
        pushToast({
          title: 'Đăng ký sự kiện thành công!',
          description: 'Bạn có thể bấm "Thêm vào lịch (.ics)" ngay trên thẻ sự kiện.',
          tone: 'success',
        });
      }
    },
    [events, currentPerson.id, notify, pushToast]
  );

  const submitEventSurvey = useCallback(
    (eventId: string, rating: number, _note: string) => {
      setEvents((prev) =>
        prev.map((e) =>
          e.id === eventId && !e.surveySubmittedBy.includes(currentPerson.id)
            ? { ...e, surveySubmittedBy: [...e.surveySubmittedBy, currentPerson.id] }
            : e
        )
      );
      pushToast({
        title: `Cảm ơn bạn đã đánh giá ${rating}/5 sao!`,
        description: 'Phản hồi đã gửi tới ban tổ chức COM.',
        tone: 'success',
      });
    },
    [currentPerson.id, pushToast]
  );

  const createEvent = useCallback(
    (params: {
      title: string;
      tagline: string;
      dateLabel: string;
      timeLabel: string;
      format: 'Trực tiếp' | 'Online' | 'Hybrid';
      location: string;
      capacity: number;
    }) => {
      const next: EventItem = {
        id: `ev-${Date.now()}`,
        title: params.title,
        tagline: params.tagline,
        description: params.tagline,
        status: 'upcoming',
        audience: 'all',
        startAt: '2026-12-12T15:00:00+07:00',
        endAt: '2026-12-12T17:00:00+07:00',
        dateLabel: params.dateLabel,
        monthGroup: 'Tháng 12 / 2026',
        timeLabel: params.timeLabel,
        format: params.format,
        location: params.location,
        organizer: 'Internal Comms (COM)',
        capacity: params.capacity,
        registeredIds: [currentPerson.id],
        waitlistIds: [],
        rsvpDeadline: '10/12/2026',
        agenda: [{ time: '15:00', title: 'Đón khách & Khai mạc chương trình' }],
        coverGradient: 'linear-gradient(135deg, #27221F 0%, #63311B 60%, #F76226 100%)',
        coverAccent: '#F76226',
        surveySubmittedBy: [],
      };
      setEvents((prev) => [next, ...prev]);
      pushToast({ title: 'Đã tạo sự kiện mới thành công', description: params.title, tone: 'success' });
    },
    [currentPerson.id, pushToast]
  );

  const toggleJoinClub = useCallback(
    (clubId: string) => {
      const target = clubs.find((c) => c.id === clubId);
      if (!target) return;
      const already = joinedClubIds.includes(clubId);
      setJoinedClubIds((prev) =>
        already ? prev.filter((id) => id !== clubId) : [...prev, clubId]
      );
      setClubs((prev) =>
        prev.map((c) => {
          if (c.id !== clubId) return c;
          const nextMembers = Math.max(1, c.members + (already ? -1 : 1));
          const hasRole = c.memberRoles.some((mr) => mr.personId === currentPerson.id);
          const nextRoles = already
            ? c.memberRoles.filter((mr) => mr.personId !== currentPerson.id)
            : hasRole
              ? c.memberRoles
              : [...c.memberRoles, { personId: currentPerson.id, clubRole: 'Thành viên mới', joinedLabel: 'Hôm nay' }];
          return { ...c, members: nextMembers, memberRoles: nextRoles };
        })
      );
      pushToast({
        title: already ? `Đã rời ${target.name}` : `Chào mừng bạn gia nhập ${target.name}!`,
        description: already ? undefined : `Lịch sinh hoạt: ${target.schedule} · ${target.slackChannel}`,
        tone: already ? 'info' : 'success',
      });
    },
    [clubs, joinedClubIds, currentPerson.id, pushToast]
  );

  const toggleClubSessionRsvp = useCallback(
    (clubId: string, sessionId: string) => {
      const club = clubs.find((c) => c.id === clubId);
      const ses = club?.sessions.find((s) => s.id === sessionId);
      const isGoing = rsvpedClubSessionIds.includes(sessionId);
      setRsvpedClubSessionIds((prev) =>
        isGoing ? prev.filter((id) => id !== sessionId) : [...prev, sessionId]
      );
      if (club && ses) {
        pushToast({
          title: isGoing
            ? `Đã huỷ giữ chỗ buổi sinh hoạt ${club.name}`
            : `Đã giữ chỗ buổi sinh hoạt ${club.name}`,
          description: isGoing ? undefined : `${ses.timeLabel} · ${ses.location}`,
          tone: isGoing ? 'info' : 'success',
        });
      }
    },
    [clubs, rsvpedClubSessionIds, pushToast]
  );

  const createClub = useCallback(
    (params: {
      name: string;
      category: ClubItem['category'];
      schedule: string;
      location: string;
      desc: string;
    }): ClubItem => {
      const coverByCat: Record<ClubItem['category'], string> = {
        'Thể thao': CLUB_MEDIA.runners,
        'Học thuật': CLUB_MEDIA.aiGuild,
        'Kỹ năng': CLUB_MEDIA.english,
        'Giải trí': CLUB_MEDIA.boardgame,
      };
      const id = `club-${Date.now()}`;
      const newClub: ClubItem = {
        id,
        name: params.name,
        slogan: 'Không gian mới nơi các iKamer cùng đam mê gặp gỡ và truyền cảm hứng mỗi tuần.',
        category: params.category,
        desc: params.desc || 'Câu lạc bộ mới được khởi xướng bởi thành viên iKame.',
        fullDesc: params.desc || 'Câu lạc bộ mới được khởi xướng để kết nối các iKamer cùng sở thích.',
        supportPolicy: 'COM hỗ trợ truyền thông toàn công ty & đồng hành ngân sách khi đủ 10 thành viên.',
        coverImage: coverByCat[params.category],
        members: 1,
        memberRoles: [{ personId: currentPerson.id, clubRole: 'Chủ nhiệm · Sáng lập', joinedLabel: 'Hôm nay' }],
        schedule: params.schedule || 'Thống nhất theo tuần',
        location: params.location || 'Văn phòng iKame',
        leadId: currentPerson.id,
        leadName: currentPerson.name,
        slackChannel: `#club-${params.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 18)}`,
        sessions: [
          {
            id: `ses-${Date.now()}`,
            title: 'Buổi gặp mặt làm quen & thống nhất lịch sinh hoạt',
            dayTile: { month: 'TH12', day: '05' },
            timeLabel: params.schedule || 'Tuần tới',
            location: params.location || 'Văn phòng iKame',
            hostName: currentPerson.name,
            goingCount: 1,
            status: 'upcoming',
            highlights: ['Làm quen thành viên sáng lập', 'Thống nhất lịch sinh hoạt cố định & kế hoạch tháng đầu'],
          },
        ],
        posts: [
          {
            id: `cp-${Date.now()}`,
            authorId: currentPerson.id,
            authorName: currentPerson.name,
            authorRole: 'Chủ nhiệm · Sáng lập',
            timeLabel: 'Vừa xong',
            pinned: true,
            title: `Chào mừng đến với không gian ${params.name}!`,
            content:
              params.desc ||
              'Rất vui được khởi xướng câu lạc bộ mới cùng cả nhà. Mọi người bấm Tham gia và để lại lời chào bên dưới nhé!',
            likedBy: [currentPerson.id],
            comments: [],
          },
        ],
        gallery: [
          {
            id: `g-${Date.now()}`,
            url: coverByCat[params.category],
            caption: `Khởi động không gian ${params.name}`,
            dateLabel: 'Hôm nay',
          },
        ],
      };
      setClubs((prev) => [newClub, ...prev]);
      setJoinedClubIds((prev) => [id, ...prev]);
      pushToast({
        title: `Đã khởi xướng ${newClub.name}`,
        description: 'Bạn đã được chuyển vào không gian riêng của CLB.',
        tone: 'success',
      });
      return newClub;
    },
    [currentPerson, pushToast]
  );

  const addClubPost = useCallback(
    (
      clubId: string,
      params: { title?: string; content: string; imageUrl?: string; imageCaption?: string }
    ) => {
      setClubs((prev) =>
        prev.map((c) => {
          if (c.id !== clubId) return c;
          const myRole =
            c.memberRoles.find((mr) => mr.personId === currentPerson.id)?.clubRole || 'Thành viên';
          return {
            ...c,
            posts: [
              {
                id: `cp-${Date.now()}`,
                authorId: currentPerson.id,
                authorName: currentPerson.name,
                authorRole: myRole,
                timeLabel: 'Vừa xong',
                title: params.title,
                content: params.content,
                imageUrl: params.imageUrl,
                imageCaption: params.imageCaption,
                likedBy: [],
                comments: [],
              },
              ...c.posts,
            ],
            gallery: params.imageUrl
              ? [
                  {
                    id: `g-${Date.now()}`,
                    url: params.imageUrl,
                    caption: params.imageCaption || params.title || 'Khoảnh khắc thành viên chia sẻ',
                    dateLabel: 'Hôm nay',
                  },
                  ...c.gallery,
                ]
              : c.gallery,
          };
        })
      );
      pushToast({ title: 'Đã đăng bài vào không gian CLB', tone: 'success' });
    },
    [currentPerson, pushToast]
  );

  const toggleClubPostLike = useCallback(
    (clubId: string, postId: string) => {
      setClubs((prev) =>
        prev.map((c) => {
          if (c.id !== clubId) return c;
          return {
            ...c,
            posts: c.posts.map((p) => {
              if (p.id !== postId) return p;
              const exists = p.likedBy.includes(currentPerson.id);
              return {
                ...p,
                likedBy: exists
                  ? p.likedBy.filter((id) => id !== currentPerson.id)
                  : [...p.likedBy, currentPerson.id],
              };
            }),
          };
        })
      );
    },
    [currentPerson.id]
  );

  const addClubPostComment = useCallback(
    (clubId: string, postId: string, content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;
      setClubs((prev) =>
        prev.map((c) => {
          if (c.id !== clubId) return c;
          return {
            ...c,
            posts: c.posts.map((p) => {
              if (p.id !== postId) return p;
              return {
                ...p,
                comments: [
                  ...p.comments,
                  {
                    id: `cpc-${Date.now()}`,
                    authorId: currentPerson.id,
                    authorName: currentPerson.name,
                    content: trimmed,
                    timeLabel: 'Vừa xong',
                  },
                ],
              };
            }),
          };
        })
      );
      pushToast({ title: 'Đã gửi bình luận trong CLB', tone: 'success' });
    },
    [currentPerson, pushToast]
  );

  const createRequest = useCallback(
    (payload: Omit<WorkRequest, 'id' | 'personId' | 'personName' | 'status' | 'createdAt'>): WorkRequest => {
      const nowTime = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      const newReq: WorkRequest = {
        ...payload,
        id: `req-${Date.now()}`,
        personId: currentPerson.id,
        personName: currentPerson.name,
        status: 'Chờ duyệt',
        createdAt: `Hôm nay · ${nowTime}`,
      };
      setRequests((prev) => [newReq, ...prev]);
      pushToast({
        title: `Đã gửi đề xuất ${payload.type}`,
        description: `${payload.approverName ? `Đã chuyển tới ${payload.approverName}` : 'Đã đồng bộ hệ thống nguồn'} để phê duyệt.`,
        tone: 'success',
      });
      return newReq;
    },
    [currentPerson.id, currentPerson.name, pushToast]
  );

  const cancelRequest = useCallback(
    (requestId: string) => {
      const target = requests.find((r) => r.id === requestId);
      setRequests((prev) => prev.filter((r) => r.id !== requestId));
      if (target) {
        pushToast({
          title: `Đã rút lại đề xuất ${target.type}`,
          description: 'Yêu cầu đã được huỷ và thông báo tới người duyệt.',
          tone: 'info',
        });
      }
    },
    [requests, pushToast]
  );

  const resolveRequest = useCallback(
    (requestId: string, decision: 'Đã duyệt' | 'Từ chối') => {
      const target = requests.find((r) => r.id === requestId);
      setRequests((prev) =>
        prev.map((r) =>
          r.id === requestId
            ? { ...r, status: decision, reviewerNote: `${decision} bởi ${currentPerson.name}` }
            : r
        )
      );
      if (target) {
        notify({
          recipientId: target.personId,
          group: 'work_icheck',
          eventType: 'Đơn có kết quả',
          priority: 'transactional',
          title: `Đơn ${target.type} của bạn đã được ${decision.toLowerCase()}`,
          body: `${target.summary} (${target.dateRange}) · xử lý bởi ${currentPerson.name}.`,
          actionRoute: '/work',
          actionLabel: 'Xem đề xuất',
          source: 'iCheck / Manager',
        });
        pushToast({
          title: `Đã ${decision.toLowerCase()} yêu cầu của ${target.personName}`,
          description: 'Người gửi đã nhận thông báo tự động.',
          tone: decision === 'Đã duyệt' ? 'success' : 'warning',
        });
      }
    },
    [requests, currentPerson.name, notify, pushToast]
  );

  const schedule1on1 = useCallback(
    (memberName: string) => {
      pushToast({
        title: `Đã gửi lời mời 1:1 tới ${memberName}`,
        description: 'Gợi ý khung giờ trống 20 phút vào Thứ 2 tới qua Google Calendar.',
        tone: 'success',
      });
    },
    [pushToast]
  );

  const unlockSensitiveData = useCallback(() => {
    setSensitiveUnlockedUntil(Date.now() + 5 * 60 * 1000);
    pushToast({
      title: 'Đã xác thực bảo mật thành công',
      description: 'Dữ liệu nhạy cảm mở khoá trong 5 phút và tự khoá khi đổi lăng kính.',
      tone: 'success',
    });
  }, [pushToast]);

  const lockSensitiveData = useCallback(() => {
    setSensitiveUnlockedUntil(null);
    pushToast({ title: 'Đã khoá lại thông tin nhạy cảm', tone: 'info' });
  }, [pushToast]);

  const submitHrDocument = useCallback(
    (docId: string) => {
      setPeople((prev) =>
        prev.map((p) => {
          if (p.id !== currentPerson.id) return p;
          return {
            ...p,
            documents: p.documents.map((d) =>
              d.id === docId ? { ...d, status: 'complete', updatedAt: '27/11/2026', note: 'Đã nộp bản điện tử — P&OD xác nhận' } : d
            ),
          };
        })
      );
      pushToast({
        title: 'Đã nộp bổ sung giấy tờ thành công',
        description: 'Mục tương ứng trong Việc hôm nay đã được hoàn tất.',
        tone: 'success',
      });
    },
    [currentPerson.id, pushToast]
  );

  const reportHrDataIssue = useCallback(
    (field: string, note: string) => {
      pushToast({
        title: 'Đã gửi yêu cầu rà soát dữ liệu tới P&OD',
        description: `Trường "${field}": ${note}`,
        tone: 'success',
      });
    },
    [pushToast]
  );

  const toggleQuestComplete = useCallback(
    (questId: string) => {
      const target = quests.find((q) => q.id === questId);
      if (!target) return;
      const nextCompleted = !target.completed;
      const updatedQuests = quests.map((q) => (q.id === questId ? { ...q, completed: nextCompleted } : q));
      setQuests(updatedQuests);

      // PRD §7.10 OB-7: Completing all M3 (30-day) quests awards badge + auto-generates Feed lifecycle post + notification!
      const m3Done = updatedQuests.filter((q) => q.milestoneId === 'm3').every((q) => q.completed);
      if (nextCompleted && target.milestoneId === 'm3' && m3Done) {
        const alreadyHasBadge = people
          .find((p) => p.id === 'u-huy')
          ?.badges.some((b) => b.id === 'b-huy-30d');

        if (!alreadyHasBadge) {
          setPeople((prev) =>
            prev.map((p) =>
              p.id === 'u-huy'
                ? {
                    ...p,
                    badges: [
                      {
                        id: 'b-huy-30d',
                        label: 'Vững vàng 30 ngày',
                        kind: 'onboarding',
                        earnedAt: '27/11/2026',
                        description: 'Hoàn thành trọn vẹn cột mốc 30 ngày hội nhập',
                      },
                      ...p.badges,
                    ],
                  }
                : p
            )
          );

          const autoPost: FeedPost = {
            id: `post-lifecycle-huy-30d-${Date.now()}`,
            kind: 'lifecycle',
            title: 'Chúc mừng Phạm Gia Huy hoàn thành cột mốc Vững vàng 30 ngày!',
            content:
              'Phạm Gia Huy (Frontend Engineer · Product Engineering) vừa hoàn thành trọn vẹn 9/9 nhiệm vụ giai đoạn 30 ngày đầu tiên tại iKame cùng Buddy Nguyễn Hoàng An. Cùng gửi lời chúc mừng chặng đường sắp tới nhé!',
            authorId: 'system-onboarding',
            authorName: 'My iKame · Hành trình 60 ngày',
            authorTitle: 'Bài tự động từ cột mốc hội nhập',
            authorTeam: 'Toàn công ty',
            audience: 'all',
            createdAt: new Date().toISOString(),
            timeLabel: 'Vừa xong',
            ackedBy: {},
            reachCount: 184,
            readCount: 1,
            totalAudienceCount: 184,
            reminderCount: 0,
            lifecycleSource: 'Hành trình 60 ngày · Mốc 30 ngày',
            reactions: { heart: [], clap: [] },
            comments: [],
            savedBy: [],
            tags: ['Hành trình 60 ngày', 'Mốc 30 ngày'],
          };
          setPosts((prev) => [autoPost, ...prev]);

          notify({
            recipientId: 'u-huy',
            group: 'onboarding',
            eventType: 'Đạt cột mốc',
            priority: 'informational',
            title: 'Chúc mừng bạn đạt huy hiệu "Vững vàng 30 ngày" 🏅',
            body: 'Huy hiệu đã xuất hiện trên Hồ sơ và bài chúc mừng đã đăng lên iKame Feed!',
            actionRoute: '/profile',
            actionLabel: 'Xem huy hiệu',
            source: 'Hành trình 60 ngày',
          });

          pushToast({
            title: 'Mở khoá huy hiệu "Vững vàng 30 ngày" 🏅',
            description: 'Đã tự động đăng bài chúc mừng trên iKame Feed và gắn vào Hồ sơ!',
            tone: 'success',
          });
          return;
        }
      }

      // Completing all 12 quests unlocks 60-day Graduation badge + auto lifecycle post
      const allDone = updatedQuests.every((q) => q.completed);
      if (nextCompleted && allDone) {
        const alreadyGraduated = people
          .find((p) => p.id === 'u-huy')
          ?.badges.some((b) => b.id === 'b-huy-60d');

        if (!alreadyGraduated) {
          setPeople((prev) =>
            prev.map((p) =>
              p.id === 'u-huy'
                ? {
                    ...p,
                    badges: [
                      {
                        id: 'b-huy-60d',
                        label: 'Chính thức 60 ngày',
                        kind: 'onboarding',
                        earnedAt: '27/11/2026',
                        description: 'Tốt nghiệp xuất sắc Hành trình 60 ngày tại iKame',
                      },
                      ...p.badges,
                    ],
                  }
                : p
            )
          );

          const gradPost: FeedPost = {
            id: `post-lifecycle-huy-60d-${Date.now()}`,
            kind: 'lifecycle',
            title: 'Chúc mừng Phạm Gia Huy tốt nghiệp Hành trình 60 ngày tại iKame! 🎓',
            content:
              'Phạm Gia Huy (Frontend Engineer · Product Engineering) đã hoàn thành trọn vẹn 12/12 nhiệm vụ hội nhập và chính thức khép lại 60 ngày thử việc rực rỡ cùng team!',
            authorId: 'system-onboarding',
            authorName: 'My iKame · Hành trình 60 ngày',
            authorTitle: 'Bài tự động từ cột mốc hội nhập',
            authorTeam: 'Toàn công ty',
            audience: 'all',
            createdAt: new Date().toISOString(),
            timeLabel: 'Vừa xong',
            ackedBy: {},
            reachCount: 184,
            readCount: 1,
            totalAudienceCount: 184,
            reminderCount: 0,
            lifecycleSource: 'Hành trình 60 ngày · Tốt nghiệp 60 ngày',
            reactions: { heart: [], clap: [] },
            comments: [],
            savedBy: [],
            tags: ['Hành trình 60 ngày', 'Tốt nghiệp'],
          };
          setPosts((prev) => [gradPost, ...prev]);

          pushToast({
            title: 'Chúc mừng tốt nghiệp Hành trình 60 ngày! 🎓',
            description: 'Huy hiệu "Chính thức 60 ngày" đã gắn vào Hồ sơ & đăng tin chúc mừng.',
            tone: 'success',
          });
          return;
        }
      }

      pushToast({
        title: nextCompleted ? 'Đã hoàn thành nhiệm vụ' : 'Đã đánh dấu chưa xong',
        description: target.title,
        tone: 'info',
      });
    },
    [quests, people, notify, pushToast]
  );

  const submitOnboardingSurvey = useCallback(
    (milestone: 'day30' | 'day60', score?: number, note?: string) => {
      setOnboardingSurvey((prev) => ({ ...prev, [milestone]: score }));
      if (score === undefined) return;
      pushToast({
        title: `Đã gửi khảo sát mốc ${milestone === 'day30' ? '30 ngày' : '60 ngày'}`,
        description: note?.trim()
          ? 'P&OD đã nhận phản hồi và ghi chú hỗ trợ của bạn.'
          : 'Phản hồi được tổng hợp ẩn danh gửi về P&OD.',
        tone: 'success',
      });
    },
    [pushToast]
  );

  const markNotificationRead = useCallback((id: string) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  }, []);

  const markAllNotificationsRead = useCallback(() => {
    setNotifications((prev) =>
      prev.map((n) => (n.recipientId === currentPerson.id ? { ...n, read: true } : n))
    );
    pushToast({ title: 'Đã đánh dấu đọc tất cả thông báo', tone: 'info' });
  }, [currentPerson.id, pushToast]);

  const toggleNotifPref = useCallback(
    (group: NotificationGroupKey) => {
      setNotifPrefsByPerson((prev) => {
        const list = prev[currentPerson.id] || INITIAL_NOTIFICATION_PREFS;
        return {
          ...prev,
          [currentPerson.id]: list.map((item) =>
            item.group === group && !item.locked ? { ...item, enabled: !item.enabled } : item
          ),
        };
      });
    },
    [currentPerson.id]
  );

  const launchApp = useCallback((app: InternalApp) => {
    setAppLaunchCount((prev) => ({ ...prev, [app.id]: (prev[app.id] || 0) + 1 }));
    setHandoffApp(app);
  }, []);

  const closeHandoff = useCallback(() => setHandoffApp(null), []);

  const cycleMcpStatus = useCallback(
    (serverId: string) => {
      setMcpServers((prev) =>
        prev.map((s) => {
          if (s.id !== serverId) return s;
          const next = s.status === 'connected' ? 'degraded' : s.status === 'degraded' ? 'offline' : 'connected';
          pushToast({
            title: `MCP ${s.name}: ${next}`,
            description:
              next === 'connected'
                ? 'Kết nối ổn định.'
                : 'Mô phỏng sự cố nguồn ngoài để kiểm chứng AI báo lỗi minh bạch.',
            tone: next === 'connected' ? 'success' : 'warning',
          });
          return { ...s, status: next };
        })
      );
    },
    [pushToast]
  );

  const clearAiTimers = useCallback(() => {
    aiTimersRef.current.forEach((t) => window.clearTimeout(t));
    aiTimersRef.current = [];
  }, []);

  const stopAiThinking = useCallback(() => {
    clearAiTimers();
    setAiThinking({ active: false, steps: [] });
    pushToast({ title: 'Đã dừng xử lý yêu cầu', tone: 'info' });
  }, [clearAiTimers, pushToast]);

  const sendAiMessage = useCallback(
    (prompt: string) => {
      const trimmed = prompt.trim();
      if (!trimmed) return;
      clearAiTimers();

      const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      const userMsg: AiMessage = {
        id: `u-${Date.now()}`,
        role: 'user',
        text: trimmed,
        timestamp: nowStr,
      };
      const reply = routeAiPrompt({
        prompt: trimmed,
        lens,
        person: currentPerson,
        todayItems,
        servers: mcpServers,
        posts,
        events,
        objectives,
        requests,
        teamMembers,
        knowledgeDocs: KNOWLEDGE_DOCS,
      });

      setAiMessages((prev) => [...prev, userMsg]);

      const previewSteps = buildThinkingPreview(trimmed);
      setAiThinking({
        active: true,
        steps: previewSteps.map((s) => ({ ...s, done: false })),
      });

      if (previewSteps.length >= 2) {
        const t1 = window.setTimeout(() => {
          setAiThinking((prev) => ({
            ...prev,
            steps: prev.steps.map((s, idx) => (idx === 0 ? { ...s, done: true } : s)),
          }));
        }, 320);
        aiTimersRef.current.push(t1);
      }

      const totalDelay = previewSteps.length >= 2 ? 720 : 420;
      const tDone = window.setTimeout(() => {
        setAiThinking({ active: false, steps: [] });
        setAiMessages((prev) => [...prev, reply]);
      }, totalDelay);
      aiTimersRef.current.push(tDone);
    },
    [clearAiTimers, lens, currentPerson, todayItems, mcpServers, posts, events, objectives, requests, teamMembers]
  );

  const openAiWithPrompt = useCallback(
    (prompt: string) => {
      if (!phaseFlags.hasAiAssistant) {
        pushToast({
          title: 'Trợ lý AI iKame mở từ Phase 3 (02/2027)',
          description: 'Chuyển sang Phase 3 trên thanh chọn Phase để trải nghiệm tính năng AI qua MCP.',
          tone: 'info',
        });
        return;
      }
      if (!window.location.pathname.startsWith('/assistant')) {
        setQuickAskOpen(true);
      }
      sendAiMessage(prompt);
    },
    [phaseFlags.hasAiAssistant, pushToast, sendAiMessage]
  );

  const approveAiProposal = useCallback(
    (messageId: string, updatedFields: Record<string, string>) => {
      const targetMsg = aiMessages.find((m) => m.id === messageId);
      const prop = targetMsg?.actionProposal;
      if (!prop || prop.status !== 'pending') return;

      const receiptId = `IKM-${Math.floor(1000 + Math.random() * 8999)}`;
      const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      const dur = 12 + Math.floor(Math.random() * 11);
      const createdRequestId = `req-${Date.now()}`;

      // Mutate real app state so MyRequests / Manager / Objectives stay in sync
      let didCreateReq = false;
      if (
        prop.server === 'iCheck' ||
        prop.server === 'ITPlatform' ||
        prop.server === 'iRequest' ||
        prop.server === 'Google Calendar'
      ) {
        didCreateReq = true;
        const reqType: WorkRequest['type'] =
          prop.tool === 'Đơn nghỉ phép' || prop.tool === 'create_leave_request'
            ? 'Nghỉ phép'
            : prop.tool === 'Đăng ký WFH' || prop.tool === 'create_wfh_request'
              ? 'WFH'
              : prop.tool === 'Giải trình chấm công' || prop.tool === 'report_missing_checkin'
                ? 'Quên chấm công'
                : prop.tool === 'Đi muộn / Về sớm' || prop.tool === 'create_late_early_request'
                  ? 'Đi muộn / Về sớm'
                  : prop.tool === 'Đặt phòng họp' || prop.tool === 'book_room'
                    ? 'Đặt phòng họp'
                    : 'Thiết bị / IT';

        const isRoomBooking = reqType === 'Đặt phòng họp';
        const newReq: WorkRequest = {
          id: createdRequestId,
          personId: currentPerson.id,
          personName: currentPerson.name,
          type: reqType,
          summary: prop.title,
          dateRange: updatedFields.dateRange || updatedFields.room || 'Hôm nay',
          reason: updatedFields.reason || 'Tạo nhanh qua Trợ lý AI My iKame',
          status: isRoomBooking ? 'Đã duyệt' : 'Chờ duyệt',
          createdAt: `Hôm nay · ${nowStr}`,
          sourceTool: `${prop.server} · ${prop.tool}`,
          approverName: isRoomBooking ? 'Google Calendar' : currentPerson.managerName,
        };
        setRequests((prev) => [newReq, ...prev]);

        if (currentPerson.managerId && !isRoomBooking) {
          notify({
            recipientId: currentPerson.managerId,
            group: 'manager',
            eventType: 'Đơn chờ duyệt',
            priority: 'required',
            title: `${currentPerson.name} vừa gửi ${reqType}`,
            body: `${newReq.dateRange} — ${newReq.reason}`,
            actionRoute: '/my-requests',
            actionLabel: 'Duyệt ngay',
            source: prop.server,
          });
        }
      } else if (prop.server === 'iGoal') {
        const numeric = parseInt((updatedFields.progress || '82').replace(/\D/g, ''), 10) || 82;
        setObjectives((prev) =>
          prev.map((o) =>
            o.ownerId === currentPerson.id
              ? { ...o, progress: Math.min(100, numeric), needsCheckin: false, lastCheckin: '27/11/2026' }
              : o
          )
        );
      }

      setAiMessages((prev) =>
        prev.map((m) => {
          if (m.id !== messageId || !m.actionProposal) return m;
          return {
            ...m,
            multiStepPlan: m.multiStepPlan?.map((st) =>
              st.step === 2 ? { ...st, status: 'done', detail: `Đã gửi thành công · Mã ${receiptId}` } : st
            ),
            actionProposal: {
              ...m.actionProposal,
              fields: m.actionProposal.fields.map((f) => ({
                ...f,
                value: updatedFields[f.key] ?? f.value,
              })),
              status: 'approved',
              receiptId,
              executedAt: nowStr,
              durationSec: dur,
              createdRequestId: didCreateReq ? createdRequestId : undefined,
            },
          };
        })
      );

      setAgentMetrics((prev) => ({
        tasksCompleted: prev.tasksCompleted + 1,
        avgSecondsToReceipt: Math.round((prev.avgSecondsToReceipt + dur) / 2),
        systemsWritten: prev.systemsWritten.includes(prop.server)
          ? prev.systemsWritten
          : [...prev.systemsWritten, prop.server],
      }));

      notify({
        recipientId: currentPerson.id,
        group: 'work_icheck',
        eventType: 'Đơn đã gửi',
        priority: 'transactional',
        title: `Đã gửi ${prop.title} (${receiptId})`,
        body: `Đã chuyển trực tiếp sang ${prop.server} để xử lý.`,
        actionRoute: prop.sourceRoute || '/my-requests',
        actionLabel: prop.sourceRouteLabel || 'Xem đề xuất',
        source: prop.server,
      });

      pushToast({
        title: `Đã gửi thành công sang ${prop.server}`,
        description: `${prop.title} · Mã ${receiptId}`,
        tone: 'success',
      });
    },
    [aiMessages, currentPerson, notify, pushToast]
  );

  const cancelAiProposal = useCallback((messageId: string) => {
    setAiMessages((prev) =>
      prev.map((m) =>
        m.id === messageId && m.actionProposal
          ? { ...m, actionProposal: { ...m.actionProposal, status: 'cancelled' } }
          : m
      )
    );
  }, []);

  const withdrawAiProposal = useCallback(
    (messageId: string) => {
      const targetMsg = aiMessages.find((m) => m.id === messageId);
      const prop = targetMsg?.actionProposal;
      if (!prop || prop.status !== 'approved') return;

      if (prop.createdRequestId) {
        setRequests((prev) => prev.filter((r) => r.id !== prop.createdRequestId));
      }

      setAiMessages((prev) =>
        prev.map((m) =>
          m.id === messageId && m.actionProposal
            ? { ...m, actionProposal: { ...m.actionProposal, status: 'withdrawn' } }
            : m
        )
      );

      pushToast({
        title: `Đã thu hồi ${prop.title}`,
        description: `Mã ${prop.receiptId} đã được huỷ trên ${prop.server}.`,
        tone: 'info',
      });
    },
    [aiMessages, pushToast]
  );

  const rateAiMessage = useCallback(
    (messageId: string, rating: 'up' | 'down') => {
      setAiMessages((prev) =>
        prev.map((m) => (m.id === messageId ? { ...m, feedback: m.feedback === rating ? undefined : rating } : m))
      );
      pushToast({
        title: rating === 'up' ? 'Cảm ơn đánh giá của bạn!' : 'Đã ghi nhận góp ý để cải thiện Trợ lý AI',
        tone: 'info',
      });
    },
    [pushToast]
  );

  const resetAiChat = useCallback(() => {
    clearAiTimers();
    setAiThinking({ active: false, steps: [] });
    setAiMessages([
      {
        id: `ai-reset-${Date.now()}`,
        role: 'assistant',
        timestamp: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        text: 'Đã mở cuộc trò chuyện mới. Bạn cần mình hỗ trợ việc gì lúc này?',
        sources: ['Trợ lý AI My iKame'],
      },
    ]);
  }, [clearAiTimers]);

  const addRecentSearch = useCallback((q: string) => {
    const trimmed = q.trim();
    if (!trimmed) return;
    setRecentSearches((prev) => [trimmed, ...prev.filter((item) => item !== trimmed)].slice(0, 6));
  }, []);

  const value: AppContextValue = {
    theme,
    setTheme: setThemeSafe,
    toggleTheme,
    noelMode,
    toggleNoelMode,
    sidebarCollapsed,
    setSidebarCollapsed,
    ssoLocked,
    setSsoLocked,
    phase,
    setPhase,
    phaseFlags,
    phaseBarVisible,
    setPhaseBarVisible,
    lens,
    switchLens,
    currentPerson,
    people,
    teamMembers,
    searchOpen,
    setSearchOpen,
    notifDrawerOpen,
    setNotifDrawerOpen,
    quickAskOpen,
    setQuickAskOpen,
    whatsNewOpen,
    setWhatsNewOpen,
    feedbackOpen,
    setFeedbackOpen,
    openAiWithPrompt,
    handoffApp,
    launchApp,
    closeHandoff,
    appLaunchCount,
    posts,
    events,
    requests,
    objectives,
    quests,
    todayItems,
    actionQueue,
    completedActionIds,
    completeActionItem,
    restoreCompletedActions,
    notifications: userNotifications,
    unreadCount,
    notifPrefs,
    quietHours,
    setQuietHours,
    checkedInByPerson,
    isCheckedInToday,
    performCheckIn,
    quickActionIds,
    setQuickActionIds,
    pinnedAppIds,
    pinnedAppsByPerson,
    togglePinApp,
    topbarPinnedIds,
    maxTopbarPins: MAX_TOPBAR_PINS,
    toggleTopbarPin,
    reorderTopbarPin,
    topbarCompactMode,
    setTopbarCompactMode,
    customApps,
    createCustomApp,
    updateCustomApp,
    deleteCustomApp,
    acknowledgePost,
    toggleReaction,
    toggleSavePost,
    addComment,
    votePoll,
    createPost,
    togglePinPost,
    sendComPush,
    sendComReminder,
    wishBirthday,
    toggleEventRsvp,
    submitEventSurvey,
    createEvent,
    clubs,
    joinedClubIds,
    rsvpedClubSessionIds,
    toggleJoinClub,
    toggleClubSessionRsvp,
    createClub,
    addClubPost,
    toggleClubPostLike,
    addClubPostComment,
    resolveRequest,
    createRequest,
    cancelRequest,
    schedule1on1,
    sensitiveUnlockedUntil,
    unlockSensitiveData,
    lockSensitiveData,
    submitHrDocument,
    reportHrDataIssue,
    toggleQuestComplete,
    onboardingSurvey,
    submitOnboardingSurvey,
    markNotificationRead,
    markAllNotificationsRead,
    toggleNotifPref,
    notify,
    mcpServers,
    cycleMcpStatus,
    aiMessages,
    aiThinking,
    stopAiThinking,
    sendAiMessage,
    approveAiProposal,
    cancelAiProposal,
    withdrawAiProposal,
    rateAiMessage,
    resetAiChat,
    agentMetrics,
    recentSearches,
    addRecentSearch,
    toasts,
    pushToast,
    dismissToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
