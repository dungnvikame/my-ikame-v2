import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Cake,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileText,
  Flame,
  Heart,
  History,
  Newspaper,
  Search,
  Send,
  Snowflake,
  Sparkles,
  User,
  Video,
  Zap,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { KNOWLEDGE_DOCS } from '../data/mockData';
import { QUICK_ACTIONS_CATALOG } from '../lib/quickActions';
import { rankFeedPostsForUser } from '../lib/ranking';
import { QuickActionsBar } from '../components/QuickActionsBar';
import { FullPageCheckInCelebration } from '../components/FestiveEffects';
import { DiscoveryArtKind, HomeDiscoveryArtwork } from '../components/HomeDiscoveryArtwork';
import { Avatar, Modal } from '../components/UI';

interface CelebrationItem {
  id: string;
  personId: string;
  kind: 'birthday' | 'anniversary';
  tag: string;
  subtitle: string;
  placeholder: string;
  starters: string[];
}

const TODAY_CELEBRATIONS: CelebrationItem[] = [
  {
    id: 'cel-linh-bday',
    personId: 'u-linh',
    kind: 'birthday',
    tag: 'Sinh nhật',
    subtitle: 'Chúc mừng sinh nhật · 27/11/2026',
    placeholder: 'Viết vài dòng chúc mừng sinh nhật gửi tới Linh...',
    starters: [
      'Chúc mừng sinh nhật Linh! Tuổi mới thật nhiều sức khoẻ và niềm vui nhé!',
      'Happy Birthday Linh! Chúc bạn luôn rạng rỡ và bứt phá cùng team BM!',
      'Chúc Linh tuổi mới vạn sự như ý, luôn giữ năng lượng tích cực mỗi ngày!',
    ],
  },
  {
    id: 'cel-khoa-2y',
    personId: 'u-khoa',
    kind: 'anniversary',
    tag: 'Tròn 2 năm',
    subtitle: 'Kỷ niệm 2 năm đồng hành tại iKame · 27/11/2026',
    placeholder: 'Viết vài dòng chúc mừng kỷ niệm 2 năm gửi tới Khoa...',
    starters: [
      'Chúc mừng Khoa tròn 2 năm rực rỡ tại iKame!',
      'Cảm ơn Khoa luôn hết mình và đồng hành cùng anh chị em trong team!',
      'Chúc Khoa thêm nhiều dấu ấn bùng nổ trong chặng đường sắp tới nhé!',
    ],
  },
];

const WEEK_ON_TIME_LOG = [
  { day: 'T2', time: '08:19' },
  { day: 'T3', time: '08:24' },
  { day: 'T4', time: '08:21' },
  { day: 'T5', time: '08:25' },
];

interface InstantSuggestion {
  id: string;
  section?: 'recent' | 'suggest';
  group: 'Gần đây' | 'Lệnh nhanh' | 'Đồng nghiệp' | 'Tri thức' | 'Tin tức' | 'Trợ lý AI';
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  run: () => void;
}

interface RecentSearchItem {
  id: string;
  title: string;
  subtitle: string;
  kind: 'ai' | 'route';
  payload: string;
}

const RECENT_STORAGE_KEY = 'my-ikame-home-recent-v1';

const DEFAULT_RECENTS: RecentSearchItem[] = [
  {
    id: 'rec-care-2027',
    title: 'Chính sách bảo hiểm iKame Care 2027',
    subtitle: 'Tri thức · Phúc lợi',
    kind: 'route',
    payload: '/support/policies',
  },
  {
    id: 'rec-weekly-report',
    title: 'Viết báo cáo tuần này',
    subtitle: 'Trợ lý AI · Tổng hợp tuần 48',
    kind: 'ai',
    payload: 'Viết báo cáo tuần này',
  },
];

function loadRecentSearches(): RecentSearchItem[] {
  try {
    const raw = localStorage.getItem(RECENT_STORAGE_KEY);
    if (!raw) return DEFAULT_RECENTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.slice(0, 4) : DEFAULT_RECENTS;
  } catch {
    return DEFAULT_RECENTS;
  }
}

function getTimeGreeting(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Chào buổi sáng';
  if (hour >= 12 && hour < 18) return 'Chào buổi chiều';
  return 'Chào buổi tối';
}

export const HomePage: React.FC = () => {
  const {
    noelMode,
    currentPerson,
    people,
    posts,
    events,
    actionQueue,
    quests,
    checkedInByPerson,
    isCheckedInToday,
    performCheckIn,
    openAiWithPrompt,
    wishBirthday,
    pushToast,
    lens,
    phaseFlags,
  } = useApp();

  const navigate = useNavigate();
  const [aiQuery, setAiQuery] = useState('');
  const [omniOpen, setOmniOpen] = useState(false);
  const [omniIdx, setOmniIdx] = useState(0);
  const [recentSearches, setRecentSearches] = useState<RecentSearchItem[]>(() => loadRecentSearches());
  const omniRef = useRef<HTMLDivElement>(null);
  const omniInputRef = useRef<HTMLInputElement>(null);

  const [celebrating, setCelebrating] = useState(false);
  const [justCheckedIn, setJustCheckedIn] = useState(false);
  const [celebrationCount, setCelebrationCount] = useState(0);
  const [celebrationTime, setCelebrationTime] = useState('');
  const [mascotNoteIdx, setMascotNoteIdx] = useState<number | null>(null);

  // Live minute ticker for dynamic greeting & next-meeting countdown
  const [nowDate, setNowDate] = useState<Date>(() => new Date());
  const [minutesLeft, setMinutesLeft] = useState<number>(15);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setNowDate(new Date());
      setMinutesLeft((m) => (m > 1 ? m - 1 : 1));
    }, 60000);
    return () => window.clearInterval(timer);
  }, []);

  // Close Google Instant Dropdown on click outside
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (omniRef.current && !omniRef.current.contains(e.target as Node)) {
        setOmniOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // Wish Modal state (supports switching between today's celebrants cleanly)
  const [wishModalOpen, setWishModalOpen] = useState(false);
  const [activeWishId, setActiveWishId] = useState<string>(TODAY_CELEBRATIONS[0].id);
  const [wishMessage, setWishMessage] = useState('');
  const [wishedIds, setWishedIds] = useState<Record<string, boolean>>({});

  // Collapsible "Khám phá My iKame" public-launch guide section
  const [discoveryCollapsed, setDiscoveryCollapsed] = useState<boolean>(() => {
    try {
      return localStorage.getItem('my-ikame-home-discovery-collapsed-v1') === 'true';
    } catch {
      return false;
    }
  });

  const toggleDiscovery = () => {
    setDiscoveryCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('my-ikame-home-discovery-collapsed-v1', String(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const discoveryCards = useMemo<
    { id: string; art: DiscoveryArtKind; eyebrow: string; title: string; desc: string; to: string }[]
  >(() => {
    return [
      {
        id: 'disc-guide',
        art: 'guide',
        eyebrow: 'TRUNG TÂM HƯỚNG DẪN',
        title: 'Luật chơi & Cách làm tại iKame',
        desc: 'Một chỗ duy nhất giải thích làm thế nào và vì sao: EKS, phép năm, phúc lợi và từng công cụ cốt lõi.',
        to: '/support',
      },
      phaseFlags.hasIWiki
        ? {
            id: 'disc-iwiki',
            art: 'iwiki',
            eyebrow: 'TRI THỨC NỘI BỘ',
            title: 'Cẩm nang trên iWiki',
            desc: 'Tài liệu, quy trình và sổ tay chuẩn hoá theo 5 không gian tri thức cho công việc hằng ngày.',
            to: '/iwiki',
          }
        : {
            id: 'disc-policies',
            art: 'policies',
            eyebrow: 'CHÍNH SÁCH & PHÚC LỢI',
            title: 'Phúc lợi & Ngày phép',
            desc: 'Tra cứu giờ làm việc, quỹ phép năm, bảo hiểm iKame Care 2027 và lịch nghỉ công ty.',
            to: '/support/policies',
          },
      phaseFlags.hasAiAssistant
        ? {
            id: 'disc-ai',
            art: 'assistant',
            eyebrow: 'TRỢ LÝ AI QUA MCP',
            title: 'Trợ lý AI iKame',
            desc: 'Hỏi đáp chính sách trích nguồn, soạn sẵn đơn từ có xác nhận và tổng hợp việc cần làm trong 15 giây.',
            to: '/assistant',
          }
        : {
            id: 'disc-requests',
            art: 'requests',
            eyebrow: 'ĐỀ XUẤT & PHÒNG HỌP',
            title: 'Đề xuất & Đặt phòng',
            desc: 'Gửi đơn tập trung theo đúng quy tắc tự động và tìm đặt nhanh 8 phòng họp tòa nhà Peak View.',
            to: '/my-requests',
          },
    ];
  }, [phaseFlags.hasIWiki, phaseFlags.hasAiAssistant]);

  // Global "/" shortcut -> focus Hero Omni-Bar
  useEffect(() => {
    const handleSlashShortcut = (e: KeyboardEvent) => {
      if (e.key !== '/' || e.metaKey || e.ctrlKey || e.altKey || wishModalOpen) return;
      const active = document.activeElement as HTMLElement | null;
      const tag = active?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || active?.isContentEditable) return;

      e.preventDefault();
      omniInputRef.current?.focus();
      setOmniOpen(true);
      setOmniIdx(0);
    };
    window.addEventListener('keydown', handleSlashShortcut);
    return () => window.removeEventListener('keydown', handleSlashShortcut);
  }, [wishModalOpen]);

  const recordRecent = (item: Omit<RecentSearchItem, 'id'>) => {
    setRecentSearches((prev) => {
      const next: RecentSearchItem[] = [
        { ...item, id: `rec-${Date.now()}` },
        ...prev.filter((r) => r.title.toLowerCase() !== item.title.toLowerCase()),
      ].slice(0, 4);
      try {
        localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
  };

  const clearRecentSearches = () => {
    setRecentSearches([]);
    try {
      localStorage.setItem(RECENT_STORAGE_KEY, JSON.stringify([]));
    } catch {
      // ignore
    }
  };

  const isNoel = noelMode;
  const firstName = currentPerson.name.split(' ').slice(-1)[0];
  const checkInTime = checkedInByPerson[currentPerson.id] || '';
  const timeGreeting = getTimeGreeting(nowDate.getHours());

  // On-time check-in streak (strictly before 08:30 or live check-in in prototype)
  const baseOnTimeStreak = currentPerson.id === 'u-huy' ? 6 : 12;
  const isTodayOnTime = useMemo(() => {
    if (!isCheckedInToday || !checkInTime) return false;
    const [hh, mm] = checkInTime.split(':').map((n) => parseInt(n, 10));
    if (Number.isNaN(hh) || Number.isNaN(mm)) return true;
    return hh < 8 || (hh === 8 && mm <= 30) || celebrationCount > 0;
  }, [isCheckedInToday, checkInTime, celebrationCount]);
  const onTimeStreakDays = baseOnTimeStreak + (isTodayOnTime ? 1 : 0);

  // Derived signals for Quiet Hub (zero heavy lists on Home!)
  const urgentItems = useMemo(
    () => actionQueue.filter((item) => item.priorityGroup <= 1),
    [actionQueue]
  );
  const topAction = actionQueue[0] || null;
  const secondAction = actionQueue[1] || null;

  const rankedFeed = useMemo(
    () => rankFeedPostsForUser(posts, currentPerson),
    [posts, currentPerson]
  );
  const unackedCount = useMemo(
    () =>
      posts.filter(
        (p) =>
          p.mandatoryAck &&
          (p.audience === 'all' || p.audience === currentPerson.team) &&
          !p.ackedBy[currentPerson.id]
      ).length,
    [posts, currentPerson]
  );
  const leadPost = rankedFeed[0] || null;

  const nextEvent = useMemo(
    () =>
      events.find(
        (e) =>
          (e.audience === 'all' || e.audience === currentPerson.team) &&
          (e.status === 'upcoming' || e.status === 'ongoing')
      ) || null,
    [events, currentPerson.team]
  );

  const celebrants = useMemo(
    () =>
      TODAY_CELEBRATIONS.map((cel) => ({
        ...cel,
        person: people.find((p) => p.id === cel.personId),
      })).filter((c): c is CelebrationItem & { person: (typeof people)[number] } => Boolean(c.person)),
    [people]
  );

  const activeWishEntry =
    celebrants.find((c) => c.id === activeWishId) || celebrants[0] || null;
  const allWished = celebrants.length > 0 && celebrants.every((c) => wishedIds[c.id]);

  const completedQuests = quests.filter((q) => q.completed).length;
  const nextQuest = quests.find((q) => !q.completed);

  const triggerMascotBounce = () => {
    setCelebrating(false);
    requestAnimationFrame(() => setCelebrating(true));
    window.setTimeout(() => setCelebrating(false), 1100);
  };

  const handleCheckIn = () => {
    if (isCheckedInToday) {
      navigate('/icheck');
      return;
    }
    const nowLabel = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    performCheckIn();
    setCelebrationTime(nowLabel);
    setCelebrationCount((c) => c + 1);
    setJustCheckedIn(true);
    setMascotNoteIdx(null);
    triggerMascotBounce();
    window.setTimeout(() => setJustCheckedIn(false), 2600);
  };

  const mascotLines = phaseFlags.hasAiAssistant
    ? [
        'Hôm nay làm gọn từng việc một nhé! 🔥',
        'Cần tìm gì cứ gõ thanh tìm kiếm & AI bên dưới nha ✨',
        'Đừng quên uống nước và nghỉ mắt 5 phút!',
      ]
    : [
        'Hôm nay làm gọn từng việc một nhé! 🔥',
        'Cần tìm gì cứ nhấn "/" để mở nhanh nha 🔎',
        'Đừng quên uống nước và nghỉ mắt 5 phút!',
      ];

  const handleTapMascot = () => {
    setMascotNoteIdx((prev) => (prev === null ? 0 : (prev + 1) % mascotLines.length));
    triggerMascotBounce();
  };

  // Google-style Live Instant Dropdown suggestions
  const instantSuggestions = useMemo<InstantSuggestion[]>(() => {
    const q = aiQuery.trim().normalize('NFC').toLowerCase();
    const list: InstantSuggestion[] = [];

    if (!q) {
      recentSearches
        .filter((rec) => phaseFlags.hasAiAssistant || rec.kind !== 'ai')
        .slice(0, 2)
        .forEach((rec) => {
          list.push({
            id: rec.id,
            section: 'recent',
            group: 'Gần đây',
            title: rec.title,
            subtitle: rec.subtitle,
            icon: <History size={14} style={{ color: 'var(--text-tertiary)' }} />,
            run: () => {
              recordRecent({ title: rec.title, subtitle: rec.subtitle, kind: rec.kind, payload: rec.payload });
              if (rec.kind === 'ai') openAiWithPrompt(rec.payload);
              else navigate(rec.payload);
            },
          });
        });

      const defaults: InstantSuggestion[] = [
        {
          id: 'sug-tasks',
          section: 'suggest',
          group: 'Lệnh nhanh',
          title: `Xem ${actionQueue.length} việc cần xử lý hôm nay`,
          subtitle: 'Mở danh sách việc ưu tiên từ hệ thống',
          icon: <Zap size={14} style={{ color: 'var(--ikame-orange)' }} />,
          run: () => navigate('/my-tasks'),
        },
        {
          id: 'sug-leave',
          section: 'suggest',
          group: 'Lệnh nhanh',
          title: 'Xin nghỉ phép năm',
          subtitle: 'Mở form xin nghỉ phép trực tiếp trên iCheck',
          icon: <Zap size={14} style={{ color: 'var(--brand-primary-fg)' }} />,
          run: () => {
            recordRecent({
              title: 'Xin nghỉ phép năm',
              subtitle: 'iCheck · Form nghỉ phép',
              kind: 'route',
              payload: '/icheck?action=leave',
            });
            navigate('/icheck?action=leave');
          },
        },
        {
          id: 'sug-room',
          section: 'suggest',
          group: 'Lệnh nhanh',
          title: 'Đặt phòng họp chiều nay',
          subtitle: 'Mở lịch & chọn phòng họp trống Peak View',
          icon: <Calendar size={14} style={{ color: 'var(--ikame-orange)' }} />,
          run: () => {
            recordRecent({
              title: 'Đặt phòng họp chiều nay',
              subtitle: 'Lịch · Đặt phòng họp',
              kind: 'route',
              payload: '/calendar?action=book-room',
            });
            navigate('/calendar?action=book-room');
          },
        },
      ];

      return [...list, ...defaults.filter((d) => !list.some((r) => r.title === d.title)).slice(0, 3)];
    }

    // 1. Matching Quick Actions
    QUICK_ACTIONS_CATALOG.filter((a) => {
      if (a.id === 'qa-iwiki' && !phaseFlags.hasIWiki) return false;
      if (a.id === 'qa-onboarding' && !phaseFlags.hasOnboarding) return false;
      if (a.id === 'qa-irequest' && !phaseFlags.hasMultiSystemRequests) return false;
      if (a.kind === 'ai' && !phaseFlags.hasAiAssistant) return false;
      return a.label.toLowerCase().includes(q);
    })
      .slice(0, 2)
      .forEach((a) => {
        list.push({
          id: `qa-${a.id}`,
          group: 'Lệnh nhanh',
          title: a.label,
          subtitle: a.category,
          icon: <Zap size={14} style={{ color: 'var(--brand-primary-fg)' }} />,
          run: () => {
            if (a.kind === 'ai' && a.aiPrompt) {
              recordRecent({ title: a.label, subtitle: `Trợ lý AI · ${a.category}`, kind: 'ai', payload: a.aiPrompt });
              openAiWithPrompt(a.aiPrompt);
            } else if (a.kind === 'route' && a.route) {
              recordRecent({ title: a.label, subtitle: a.category, kind: 'route', payload: a.route });
              navigate(a.route);
            } else if (a.kind === 'checkin') {
              handleCheckIn();
            }
          },
        });
      });

    // 2. Matching People
    people
      .filter((p) => (p.name + ' ' + p.title + ' ' + p.team).toLowerCase().includes(q))
      .slice(0, 2)
      .forEach((p) => {
        const canOpen360 = phaseFlags.hasManagerSuite && lens === 'manager' && p.managerId === 'u-mai';
        const route = canOpen360
          ? `/manager/team/${p.id}`
          : p.id === currentPerson.id
            ? '/profile'
            : `/search?q=${encodeURIComponent(p.name)}&tab=people`;
        list.push({
          id: `peo-${p.id}`,
          group: 'Đồng nghiệp',
          title: p.name,
          subtitle: `${p.title} · ${p.team}`,
          icon: <User size={14} style={{ color: 'var(--success-fg)' }} />,
          run: () => {
            recordRecent({ title: p.name, subtitle: `${p.title} · ${p.team}`, kind: 'route', payload: route });
            navigate(route);
          },
        });
      });

    // 3. Matching Knowledge Docs (Phase 2+)
    if (phaseFlags.hasIWiki) {
      KNOWLEDGE_DOCS.filter((d) => (d.title + ' ' + d.summary).toLowerCase().includes(q))
        .slice(0, 2)
        .forEach((d) => {
          const route = `/search?q=${encodeURIComponent(d.title)}&tab=knowledge`;
          list.push({
            id: `doc-${d.id}`,
            group: 'Tri thức',
            title: d.title,
            subtitle: `iWiki · ${d.category}`,
            icon: <BookOpen size={14} style={{ color: 'var(--info-fg)' }} />,
            run: () => {
              recordRecent({ title: d.title, subtitle: `iWiki · ${d.category}`, kind: 'route', payload: route });
              navigate(route);
            },
          });
        });
    }

    // 4. Matching News / Feed posts
    posts
      .filter((p) => (p.audience === 'all' || p.audience === currentPerson.team) && ((p.title || '') + ' ' + p.content).toLowerCase().includes(q))
      .slice(0, 1)
      .forEach((p) => {
        const title = p.title || p.content.slice(0, 62);
        const route = p.kind === 'official' ? `/feed/article/${p.id}` : '/icom/feed';
        list.push({
          id: `post-${p.id}`,
          group: 'Tin tức',
          title,
          subtitle: `${p.authorName} · ${p.timeLabel}`,
          icon: <FileText size={14} />,
          run: () => {
            recordRecent({ title, subtitle: `Tin tức · ${p.authorName}`, kind: 'route', payload: route });
            navigate(route);
          },
        });
      });

    // 5. Direct Ask AI (Phase 3+) or Full Search fallback (Phase 1-2)
    if (phaseFlags.hasAiAssistant) {
      list.push({
        id: 'ask-ai-direct',
        group: 'Trợ lý AI',
        title: `Hỏi Trợ lý AI: "${aiQuery.trim()}"`,
        subtitle: 'Trả lời tức thì có trích nguồn & đề xuất hành động',
        icon: <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} />,
        run: () => {
          const clean = aiQuery.trim();
          recordRecent({ title: clean, subtitle: 'Trợ lý AI', kind: 'ai', payload: clean });
          openAiWithPrompt(clean);
        },
      });
    } else {
      list.push({
        id: 'search-all-direct',
        group: 'Lệnh nhanh',
        title: `Tìm toàn bộ: "${aiQuery.trim()}"`,
        subtitle: 'Xem tất cả kết quả đồng nghiệp, tin tức & sự kiện',
        icon: <Search size={14} style={{ color: 'var(--brand-primary-fg)' }} />,
        run: () => {
          const clean = aiQuery.trim();
          const route = `/search?q=${encodeURIComponent(clean)}`;
          recordRecent({ title: clean, subtitle: 'Tìm kiếm nhanh', kind: 'route', payload: route });
          navigate(route);
        },
      });
    }

    return list.slice(0, 5);
  }, [aiQuery, recentSearches, people, posts, currentPerson, lens, openAiWithPrompt, navigate, phaseFlags, actionQueue.length]);

  const runInstantItem = (item: InstantSuggestion) => {
    setOmniOpen(false);
    setAiQuery('');
    item.run();
  };

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = aiQuery.trim();
    if (!clean) return;
    if (omniOpen && instantSuggestions[omniIdx]) {
      runInstantItem(instantSuggestions[omniIdx]);
      return;
    }
    setOmniOpen(false);
    if (phaseFlags.hasAiAssistant) {
      recordRecent({ title: clean, subtitle: 'Trợ lý AI', kind: 'ai', payload: clean });
      openAiWithPrompt(clean);
    } else {
      const route = `/search?q=${encodeURIComponent(clean)}`;
      recordRecent({ title: clean, subtitle: 'Tìm kiếm nhanh', kind: 'route', payload: route });
      navigate(route);
    }
    setAiQuery('');
  };

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    const text = wishMessage.trim();
    if (!text || !activeWishEntry) return;
    wishBirthday(activeWishEntry.person.name, text);
    setWishedIds((prev) => ({ ...prev, [activeWishEntry.id]: true }));
    setWishMessage('');
    const nextUnwished = celebrants.find((c) => c.id !== activeWishEntry.id && !wishedIds[c.id]);
    if (nextUnwished) {
      setActiveWishId(nextUnwished.id);
    } else {
      setWishModalOpen(false);
    }
  };

  const moodLine =
    mascotNoteIdx !== null
      ? mascotLines[mascotNoteIdx]
      : justCheckedIn
        ? isNoel
          ? 'Giáng sinh an lành! Ngọn lửa hôm nay đã bùng cháy 🎄✨'
          : 'Tuyệt vời! Chuỗi chấm công đúng giờ vừa tăng thêm 1 ngày 🔥'
        : lens === 'ikamer_new' && phaseFlags.hasOnboarding
          ? `Ngày ${currentPerson.onboardingDay}/60 · Còn ${quests.length - completedQuests} bước nữa trong hành trình hội nhập`
          : isCheckedInToday
            ? `Thứ 6, 27/11 · Chúc bạn một ngày làm việc nhẹ nhàng và tập trung`
            : isNoel
              ? 'Thứ 6, 27/11 · Chấm công trước 08:30 để giữ lửa nhé! ❄️'
              : 'Thứ 6, 27/11 · Chấm công trước 08:30 để giữ chuỗi đúng giờ nhé!';

  const leadPostTitle = leadPost
    ? leadPost.title ||
      (leadPost.kind === 'kudos'
        ? `${leadPost.authorName} gửi Kudos cho ${leadPost.kudosRecipientName}`
        : leadPost.content.slice(0, 74))
    : 'Chưa có bài viết mới';
  const leadPostRoute = leadPost?.kind === 'official' ? `/feed/article/${leadPost.id}` : '/icom/feed';

  return (
    <div className="ghub-page">
      {/* Refined Full-Page Confetti + Frosted Banner Celebration */}
      <FullPageCheckInCelebration
        triggerId={celebrationCount}
        firstName={firstName}
        timeLabel={celebrationTime || checkInTime}
        isNoel={isNoel}
      />

      {/* LAYER 1: Quiet Greeting Header + 1-Tap Check-in */}
      <header className="ghub-hero">
        <div className="mascot-greeting">
          <button
            type="button"
            className={`mascot-stage ${celebrating ? 'celebrating' : ''}`}
            onClick={handleTapMascot}
            title="Chạm vào bạn Lửa iKame"
            aria-label="Mascot ngọn lửa iKame"
          >
            <span className="mascot-aura" />
            <span className="mascot-bob">
              <img src={ikameMascot} alt="iKame Flame Mascot" className="mascot-img" />
              {isNoel && (
                <svg className="mascot-santa-hat" viewBox="0 0 42 28" aria-hidden="true">
                  <path d="M7 21 C10 7, 23 1, 35 11 C31 12, 29 16, 31 20 Z" fill="#C41E3A" />
                  <path d="M4 21 Q18 16 33 21 Q34 25 31 26 Q18 22 6 26 Q3 25 4 21 Z" fill="#FFFFFF" />
                  <circle cx="36.5" cy="12.5" r="3.8" fill="#FFFFFF" />
                </svg>
              )}
            </span>
          </button>

          <div style={{ minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <h1 className="page-title" style={{ fontSize: 26, lineHeight: 1.2 }}>
                {timeGreeting}, {firstName}
              </h1>

              {/* Quiet On-Time Check-in Streak Pill */}
              <div className="streak-wrap">
                <span className={`streak-pill ${justCheckedIn ? 'bumped' : ''}`}>
                  🔥 {onTimeStreakDays} ngày đúng giờ
                </span>
                <div className="streak-tooltip">
                  <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-strong)', marginBottom: 6 }}>
                    Chuỗi chấm công đúng giờ (trước 08:30)
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', gap: 4 }}>
                    {WEEK_ON_TIME_LOG.map((d) => (
                      <div key={d.day} style={{ textAlign: 'center', flex: 1 }}>
                        <div style={{ fontSize: 10.5, color: 'var(--text-tertiary)' }}>{d.day}</div>
                        <div
                          style={{
                            width: 24,
                            height: 24,
                            margin: '3px auto 2px',
                            borderRadius: 'var(--r-full)',
                            background: 'var(--success-bg)',
                            color: 'var(--success-fg)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: 11,
                            fontWeight: 700,
                          }}
                        >
                          ✓
                        </div>
                        <div className="tabular" style={{ fontSize: 10, color: 'var(--text-secondary)' }}>
                          {d.time}
                        </div>
                      </div>
                    ))}
                    <div style={{ textAlign: 'center', flex: 1 }}>
                      <div style={{ fontSize: 10.5, fontWeight: 700, color: 'var(--text-strong)' }}>T6</div>
                      <div
                        style={{
                          width: 24,
                          height: 24,
                          margin: '3px auto 2px',
                          borderRadius: 'var(--r-full)',
                          background: isTodayOnTime ? 'rgba(247, 98, 38, 0.16)' : 'var(--bg-subtle)',
                          color: isTodayOnTime ? '#f76226' : 'var(--text-tertiary)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: 11,
                          fontWeight: 700,
                        }}
                      >
                        {isTodayOnTime ? '🔥' : '•'}
                      </div>
                      <div className="tabular" style={{ fontSize: 10, color: 'var(--text-secondary)' }}>
                        {isTodayOnTime ? checkInTime : '--:--'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <p className="page-desc" style={{ marginTop: 4, fontSize: 13.5 }}>
              {moodLine}
            </p>
          </div>
        </div>

        {/* Prominent Check-in CTA -> shrinks into a calm green chip once checked in */}
        <div className="checkin-wrap">
          {isCheckedInToday ? (
            <button
              type="button"
              className={`checkin-btn-done ${justCheckedIn ? 'just-checked' : ''}`}
              onClick={handleCheckIn}
              title="Mở chi tiết chấm công trên iCheck"
            >
              <CheckCircle2 size={16} />
              <span className="tabular">Đã chấm công · {checkInTime}</span>
            </button>
          ) : (
            <button type="button" className="checkin-btn-fire" onClick={handleCheckIn}>
              {isNoel ? <Snowflake size={17} /> : <Flame size={17} />}
              <span>Chấm công ngay</span>
            </button>
          )}
        </div>
      </header>

      {/* LAYER 2: Centerpiece Google-Style Search / AI Omni-Bar + Compact Quick Actions */}
      <section className="ghub-search-zone" aria-label="Tìm kiếm và lối tắt nhanh">
        <div className="home-omni-wrap" ref={omniRef}>
          <form onSubmit={handleAsk} className="home-omni-bar ghub-omni-elevated">
            {phaseFlags.hasAiAssistant ? (
              <Sparkles size={17} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
            ) : (
              <Search size={17} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
            )}
            <input
              ref={omniInputRef}
              className="home-omni-input"
              value={aiQuery}
              onFocus={() => {
                setOmniOpen(true);
                setOmniIdx(0);
              }}
              onChange={(e) => {
                setAiQuery(e.target.value);
                setOmniOpen(true);
                setOmniIdx(0);
              }}
              onKeyDown={(e) => {
                if (!omniOpen) return;
                if (e.key === 'Escape') {
                  setOmniOpen(false);
                  omniInputRef.current?.blur();
                } else if (e.key === 'ArrowDown' && instantSuggestions.length > 0) {
                  e.preventDefault();
                  setOmniIdx((i) => (i + 1) % instantSuggestions.length);
                } else if (e.key === 'ArrowUp' && instantSuggestions.length > 0) {
                  e.preventDefault();
                  setOmniIdx((i) => (i - 1 + instantSuggestions.length) % instantSuggestions.length);
                }
              }}
              placeholder={
                phaseFlags.hasAiAssistant
                  ? 'Nhấn "/" để hỏi Trợ lý AI, tìm đồng nghiệp, tài liệu hoặc gõ lệnh...'
                  : phaseFlags.hasIWiki
                    ? 'Nhấn "/" để tìm nhanh tài liệu iWiki, đồng nghiệp, tin tức hoặc lệnh...'
                    : 'Nhấn "/" để tìm nhanh đồng nghiệp, tin tức, sự kiện hoặc lệnh...'
              }
            />
            {aiQuery.trim() ? (
              <button type="submit" className="btn btn-primary btn-sm" style={{ height: 32, padding: '0 14px' }}>
                {phaseFlags.hasAiAssistant ? 'Hỏi AI' : 'Tìm kiếm'}
              </button>
            ) : (
              <button
                type="button"
                className="kbd"
                style={{ cursor: 'pointer', height: 24, minWidth: 26, padding: '0 7px' }}
                onClick={() => {
                  omniInputRef.current?.focus();
                  setOmniOpen(true);
                  setOmniIdx(0);
                }}
                title={phaseFlags.hasAiAssistant ? 'Nhấn phím "/" để tìm nhanh & hỏi AI' : 'Nhấn phím "/" để tìm nhanh'}
              >
                /
              </button>
            )}
          </form>

          {omniOpen && instantSuggestions.length > 0 && (
            <div className="home-omni-dropdown" role="listbox" aria-label="Gợi ý tức thì">
              {instantSuggestions.map((item, idx) => {
                const prevSection = idx > 0 ? instantSuggestions[idx - 1].section : undefined;
                const showRecentHeader = !aiQuery.trim() && item.section === 'recent' && idx === 0;
                const showSuggestHeader =
                  !aiQuery.trim() && item.section === 'suggest' && prevSection !== 'suggest';

                return (
                  <React.Fragment key={item.id}>
                    {showRecentHeader && (
                      <div className="home-omni-section-head">
                        <span>Gần đây</span>
                        <button
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            clearRecentSearches();
                          }}
                          style={{
                            border: 'none',
                            background: 'transparent',
                            color: 'var(--text-tertiary)',
                            fontSize: 11,
                            fontWeight: 600,
                            padding: 0,
                          }}
                        >
                          Xoá
                        </button>
                      </div>
                    )}
                    {showSuggestHeader && (
                      <div
                        className="home-omni-section-head"
                        style={
                          prevSection === 'recent'
                            ? { marginTop: 4, paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }
                            : undefined
                        }
                      >
                        <span>Gợi ý nhanh</span>
                      </div>
                    )}
                    <button
                      type="button"
                      role="option"
                      aria-selected={idx === omniIdx}
                      className={`home-omni-row ${idx === omniIdx ? 'active' : ''}`}
                      onMouseEnter={() => setOmniIdx(idx)}
                      onMouseDown={(e) => {
                        e.preventDefault();
                        runInstantItem(item);
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0, flex: 1 }}>
                        <span style={{ display: 'inline-flex', flexShrink: 0 }}>{item.icon}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {item.subtitle}
                          </div>
                        </div>
                      </div>
                      <span className="badge badge-neutral" style={{ height: 20, fontSize: 11, flexShrink: 0 }}>
                        {item.group}
                      </span>
                    </button>
                  </React.Fragment>
                );
              })}
            </div>
          )}
        </div>

        <QuickActionsBar variant="strip" excludeIds={['qa-checkin']} />
      </section>

      {/* LAYER 3: The Google Signal Strip — "Bạn có N việc cần xử lý -> Xem chi tiết" */}
      <section className="ghub-signals-stack" aria-label="Tín hiệu ưu tiên hôm nay">
        <Link
          to="/my-tasks"
          className={`ghub-signal-strip ${
            actionQueue.length === 0 ? 'is-clear' : urgentItems.length > 0 ? 'has-urgent' : ''
          }`}
        >
          <div className="ghub-signal-main">
            <span
              className={`ghub-signal-dot ${
                actionQueue.length === 0
                  ? 'clear'
                  : urgentItems.length > 0
                    ? 'urgent'
                    : 'normal'
              }`}
              aria-hidden="true"
            >
              {actionQueue.length === 0 ? <Check size={12} /> : null}
            </span>

            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="ghub-signal-title">
                  {actionQueue.length > 0 ? (
                    <>
                      Bạn có <strong className="tabular">{actionQueue.length} việc cần xử lý</strong>
                    </>
                  ) : (
                    'Bạn đã xử lý xong toàn bộ việc ưu tiên hôm nay'
                  )}
                </span>
                {urgentItems.length > 0 && (
                  <span className="badge badge-error tabular" style={{ height: 20, fontSize: 11 }}>
                    {urgentItems.length} khẩn
                  </span>
                )}
              </div>

              <div className="ghub-signal-sub">
                {topAction ? (
                  <>
                    <span>Ưu tiên nhất: {topAction.title}</span>
                    {secondAction && (
                      <span className="hide-mobile"> · {secondAction.source}</span>
                    )}
                  </>
                ) : (
                  'Mọi thông báo bắt buộc, chấm công và mục tiêu tuần đều đã gọn gàng.'
                )}
              </div>
            </div>
          </div>

          <span className="ghub-signal-cta">
            <span>{actionQueue.length > 0 ? 'Xem chi tiết' : 'Mở danh sách'}</span>
            <ArrowRight size={14} />
          </span>
        </Link>

        {/* Adaptive 1-Row Onboarding Companion Strip (Phase 2+ & New Joiners only) */}
        {lens === 'ikamer_new' && phaseFlags.hasOnboarding && (
          <Link to="/onboarding" className="ghub-onboarding-strip">
            <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0, flex: 1 }}>
              <Compass size={17} style={{ color: 'var(--info-fg)', flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-strong)' }}>
                    Hành trình 60 ngày · Ngày {currentPerson.onboardingDay}/60
                  </span>
                  <span className="tabular" style={{ fontSize: 12, fontWeight: 600, color: 'var(--info-fg)' }}>
                    {completedQuests}/{quests.length} bước
                  </span>
                </div>
                {nextQuest && (
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    Tiếp theo: {nextQuest.title}
                  </div>
                )}
              </div>
            </div>
            <span className="ghub-signal-cta" style={{ color: 'var(--info-fg)' }}>
              <span>Tiếp tục</span>
              <ArrowRight size={14} />
            </span>
          </Link>
        )}
      </section>

      {/* LAYER 4: 3 Glanceable Navigation Hub Cards (1 primary signal each -> dedicated spoke page) */}
      <section className="ghub-cards-grid" aria-label="Điều hướng nhanh theo ngữ cảnh">
        {/* Card 1: Next Meeting -> /calendar */}
        <article className="ghub-card">
          <div className="ghub-card-head">
            <span className="ghub-card-eyebrow">
              <Clock size={13.5} style={{ color: 'var(--brand-primary-fg)' }} />
              <span>Lịch tiếp theo</span>
            </span>
            <span className="ghub-live-tag tabular">
              <span className="live-pulse-dot" />
              Sau {minutesLeft}p
            </span>
          </div>

          <div className="ghub-card-body">
            <div className="ghub-card-title">Daily Sync · Team BM</div>
            <div className="ghub-card-meta tabular">10:00 – 10:45 · Google Meet</div>
          </div>

          <div className="ghub-card-foot">
            <button
              type="button"
              className="btn btn-tonal-accent btn-sm"
              style={{ height: 28, padding: '0 11px', fontSize: 12 }}
              onClick={() =>
                pushToast({
                  title: 'Đang mở Google Meet · Daily Sync Team BM',
                  description: 'Đã chuẩn bị phòng họp trực tuyến cho bạn.',
                  tone: 'info',
                })
              }
            >
              <Video size={12.5} /> Meet
            </button>
            <Link to="/calendar" className="ghub-card-link">
              Xem lịch (3) <ArrowRight size={13} />
            </Link>
          </div>
        </article>

        {/* Card 2: Top News / Mandatory Comms -> /icom/feed */}
        <article className="ghub-card">
          <div className="ghub-card-head">
            <span className="ghub-card-eyebrow">
              <Newspaper size={13.5} style={{ color: 'var(--ikame-orange)' }} />
              <span>Tin mới · iCom</span>
            </span>
            {unackedCount > 0 ? (
              <span className="badge badge-error tabular" style={{ height: 20, fontSize: 10.5 }}>
                {unackedCount} cần xác nhận
              </span>
            ) : (
              <span className="badge badge-neutral" style={{ height: 20, fontSize: 10.5 }}>
                Mới nhất
              </span>
            )}
          </div>

          <div className="ghub-card-body">
            <Link to={leadPostRoute} className="ghub-card-title ghub-card-title-link">
              {leadPostTitle}
            </Link>
            <div className="ghub-card-meta">
              {leadPost ? `${leadPost.authorName} · ${leadPost.timeLabel}` : 'Bản tin nội bộ iKame'}
            </div>
          </div>

          <div className="ghub-card-foot">
            <Link to={leadPostRoute} className="ghub-card-link primary">
              {unackedCount > 0 ? 'Đọc & xác nhận' : 'Đọc chi tiết'} <ArrowRight size={13} />
            </Link>
            <Link to="/icom/feed" className="ghub-card-link">
              iCom Feed
            </Link>
          </div>
        </article>

        {/* Card 3: People Moments & Upcoming Event -> Wish Modal / /icom/events */}
        <article className="ghub-card">
          <div className="ghub-card-head">
            <span className="ghub-card-eyebrow">
              <Cake size={13.5} style={{ color: 'var(--ikame-orange)' }} />
              <span>Kết nối hôm nay</span>
            </span>
            <span className="ghome-cel-date">27/11</span>
          </div>

          <div className="ghub-card-body">
            <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
              <div style={{ display: 'flex', alignItems: 'center' }}>
                {celebrants.map((c, idx) => (
                  <span
                    key={c.id}
                    style={{
                      marginLeft: idx > 0 ? -8 : 0,
                      borderRadius: 'var(--r-full)',
                      border: '2px solid var(--bg-surface)',
                      display: 'inline-flex',
                    }}
                  >
                    <Avatar person={c.person} size={28} />
                  </span>
                ))}
              </div>
              <div className="ghub-card-title" style={{ WebkitLineClamp: 2 }}>
                Sinh nhật Khánh Linh &amp; 2 năm Minh Khoa
              </div>
            </div>
            {nextEvent && (
              <div className="ghub-card-meta" style={{ whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Sắp tới: {nextEvent.title}
              </div>
            )}
          </div>

          <div className="ghub-card-foot">
            <button
              type="button"
              className={`btn btn-sm ${allWished ? 'btn-dim' : 'btn-secondary'}`}
              style={{ height: 28, padding: '0 11px', fontSize: 12 }}
              onClick={() => {
                setWishMessage('');
                setWishModalOpen(true);
              }}
            >
              {allWished ? (
                <>
                  <Check size={12.5} /> Đã gửi chúc
                </>
              ) : (
                <>
                  <Heart size={12.5} style={{ color: 'var(--ikame-orange)' }} /> Gửi lời chúc
                </>
              )}
            </button>
            <Link to="/icom/events" className="ghub-card-link">
              Sự kiện <ArrowRight size={13} />
            </Link>
          </div>
        </article>
      </section>

      {/* LAYER 5: Public Launch Guided Discovery Grid ("Khám phá My iKame") */}
      <section className="ghub-discover-section" aria-label="Khám phá sản phẩm và công cụ iKame">
        <div className="ghub-discover-header">
          <div>
            <h2 className="ghub-discover-heading">Khám phá My iKame</h2>
            <p className="ghub-discover-sub">
              Điểm điều hướng nhanh giúp bạn làm quen các công cụ và hướng dẫn cốt lõi
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Link to="/support" className="btn btn-ghost btn-sm" style={{ fontSize: 12.5 }}>
              Trung tâm Hướng dẫn <ArrowRight size={13} />
            </Link>
            <button
              type="button"
              className="btn btn-dim btn-sm"
              style={{ fontSize: 12 }}
              onClick={toggleDiscovery}
            >
              {discoveryCollapsed ? 'Hiện hướng dẫn' : 'Thu gọn'}
            </button>
          </div>
        </div>

        {!discoveryCollapsed && (
          <div className="ghub-discover-grid">
            {discoveryCards.map((card) => (
              <Link key={card.id} to={card.to} className="ghub-discover-card">
                <div className="ghub-discover-media">
                  <HomeDiscoveryArtwork kind={card.art} />
                </div>
                <div className="ghub-discover-body">
                  <div className="ghub-discover-eyebrow">{card.eyebrow}</div>
                  <h3 className="ghub-discover-title">{card.title}</h3>
                  <p className="ghub-discover-desc">{card.desc}</p>
                  <div className="ghub-discover-foot">
                    <span className="ghub-discover-arrow" aria-hidden="true">
                      <ArrowRight size={17} />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Clean Wish Pop-up Form Modal */}
      <Modal
        open={wishModalOpen && activeWishEntry !== null}
        onClose={() => {
          setWishModalOpen(false);
          setWishMessage('');
        }}
        title="Gửi lời chúc tới đồng nghiệp"
        subtitle="Lời chúc sẽ xuất hiện trong thông báo của đồng nghiệp"
        maxWidth={480}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setWishModalOpen(false);
                setWishMessage('');
              }}
            >
              Đóng
            </button>
            <button
              type="submit"
              form="home-wish-form"
              className="btn btn-primary"
              disabled={!wishMessage.trim()}
            >
              <Send size={14} /> Gửi lời chúc
            </button>
          </>
        }
      >
        {activeWishEntry && (
          <form id="home-wish-form" onSubmit={handleSubmitWish} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {/* Switcher between today's celebrants */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {celebrants.map((c) => {
                const isSelected = c.id === activeWishEntry.id;
                const done = Boolean(wishedIds[c.id]);
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`m3-chip ${isSelected ? 'active' : ''}`}
                    style={{ height: 34, gap: 7, padding: '0 12px' }}
                    onClick={() => {
                      setActiveWishId(c.id);
                      setWishMessage('');
                    }}
                  >
                    <Avatar person={c.person} size={20} />
                    <span>{c.person.name}</span>
                    <span style={{ fontSize: 11, opacity: 0.8 }}>
                      · {done ? 'Đã chúc ✓' : c.tag}
                    </span>
                  </button>
                );
              })}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '10px 12px', borderRadius: 'var(--r-10)', background: 'var(--bg-subtle)' }}>
              <Avatar person={activeWishEntry.person} size={36} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)', display: 'flex', alignItems: 'center', gap: 6 }}>
                  {activeWishEntry.person.name}
                  <span className={`ghome-cel-pill ${activeWishEntry.kind === 'birthday' ? 'bday' : 'anniv'}`}>
                    {activeWishEntry.kind === 'birthday' ? <Cake size={10} /> : <Award size={10} />} {activeWishEntry.tag}
                  </span>
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{activeWishEntry.subtitle}</div>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <label htmlFor="wish-textarea" style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                Lời chúc của bạn
              </label>
              <textarea
                id="wish-textarea"
                className="textarea"
                rows={3}
                value={wishMessage}
                onChange={(e) => setWishMessage(e.target.value)}
                placeholder={activeWishEntry.placeholder}
                autoFocus
              />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)' }}>
                Gợi ý nhanh (bấm để chọn):
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {activeWishEntry.starters.map((text) => (
                  <button
                    key={text}
                    type="button"
                    className="wish-starter-btn"
                    onClick={() => setWishMessage(text)}
                  >
                    {text}
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};
