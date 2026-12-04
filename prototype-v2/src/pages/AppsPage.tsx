import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Code2,
  Crown,
  ExternalLink,
  Flame,
  Globe,
  ImagePlus,
  Layers,
  LayoutGrid,
  Link2,
  Lock,
  Palette,
  Pause,
  Pencil,
  Pin,
  Play,
  Plus,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  TrendingUp,
  Trophy,
  Upload,
  User,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  AiStarterBlueprint,
  AppVisibility,
  CustomAppGlyph,
  CustomWorkspaceApp,
  OFFICIAL_WORKSPACE_APPS,
  OfficialAppGlyph,
  OfficialWorkspaceApp,
  PRESET_COLORS,
  PRESET_ICONS,
  PresetColorKey,
  PresetIconKey,
  WORKSPACE_APP_CATEGORIES,
  WorkspaceAppCategory,
  toLaunchableInternalApp,
} from '../lib/workspaceApps';
import { Avatar, Modal } from '../components/UI';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';

type DirectoryScope = 'all' | 'official' | 'community' | 'mine' | 'leaderboard';
type CategoryFilter = 'Tất cả' | WorkspaceAppCategory;
type MyAppsTab = 'all' | 'favorites' | 'shared' | 'mine';

const FIXED_TOPBAR_APP_IDS = new Set(['app-icheck', 'app-igoal', 'app-icom', 'app-iwiki']);

const NATIVE_SHOWCASE_META: Record<
  'icheck' | 'igoal' | 'iwiki' | 'icom',
  {
    stageBg: string;
    highlights: string[];
    ctaLabel: string;
  }
> = {
  icheck: {
    stageBg: 'linear-gradient(145deg, #1b2432 0%, #2c1e16 100%)',
    highlights: ['Chấm công 1 chạm', 'Quỹ phép theo thời gian thực', 'Duyệt đơn qua Slack'],
    ctaLabel: 'Mở iCheck ngay',
  },
  igoal: {
    stageBg: 'linear-gradient(145deg, #1e1b2e 0%, #2b1d14 100%)',
    highlights: ['My EKS 3 hướng', 'Báo cáo 4 hạng mục', 'Checkpoint & Feedback 360'],
    ctaLabel: 'Mở iGoal ngay',
  },
  iwiki: {
    stageBg: 'linear-gradient(145deg, #152238 0%, #1d2d27 100%)',
    highlights: ['Tìm kiếm theo Space', 'iWiki AI 3 chế độ', 'Trích nguồn chuẩn HRIS'],
    ctaLabel: 'Khám phá iWiki',
  },
  icom: {
    stageBg: 'linear-gradient(145deg, #251a2e 0%, #1b2434 100%)',
    highlights: ['Bản tin chính thống', 'Sự kiện & Kudos', 'Không gian riêng từng CLB'],
    ctaLabel: 'Vào không gian iNews',
  },
};

type PastelTone = 'sky' | 'butter' | 'mint' | 'rose' | 'lavender';

const SATELLITE_BENTO_META: Record<
  string,
  {
    tone: PastelTone;
    col: 'left' | 'right';
    order: number;
    tallVisual: boolean;
    eyebrow: string;
    editorialDesc: string;
  }
> = {
  'app-itplatform': {
    tone: 'sky',
    col: 'left',
    order: 1,
    tallVisual: true,
    eyebrow: 'ITPLATFORM · VẬN HÀNH & THIẾT BỊ',
    editorialDesc:
      'Gửi yêu cầu hỗ trợ IT, cấp phát thiết bị và mở tài khoản công cụ tập trung với quy trình xử lý minh bạch.',
  },
  'app-ifinance': {
    tone: 'butter',
    col: 'left',
    order: 2,
    tallVisual: true,
    eyebrow: 'IFINANCE · TÀI CHÍNH & DỰ TOÁN',
    editorialDesc:
      'Lập dự toán sự kiện, kiểm tra hạn mức ngân sách, gửi đề nghị thanh toán và theo dõi chứng từ đồng bộ SSO.',
  },
  'app-ihrm': {
    tone: 'mint',
    col: 'right',
    order: 1,
    tallVisual: false,
    eyebrow: 'HỒ SƠ HRIS · NHÂN SỰ GỐC',
    editorialDesc:
      'Tra cứu hồ sơ cá nhân, hợp đồng lao động, cơ cấu phòng ban và tài sản đang bàn giao trên một nguồn dữ liệu chuẩn.',
  },
  'app-irefer': {
    tone: 'rose',
    col: 'right',
    order: 2,
    tallVisual: true,
    eyebrow: 'IREFER · ĐẠI SỨ TUYỂN DỤNG',
    editorialDesc:
      'Giới thiệu ứng viên tài năng cho các vị trí Hot Jobs, theo dõi tiến độ từng vòng phỏng vấn và nhận thưởng minh bạch.',
  },
  'app-ihiring': {
    tone: 'lavender',
    col: 'right',
    order: 3,
    tallVisual: false,
    eyebrow: 'IHIRING · TUYỂN DỤNG SỐ HOÁ',
    editorialDesc:
      'Quản lý phễu ứng viên, chấm điểm CV cùng đội ngũ TA và điều phối lịch phỏng vấn dành riêng cho Hiring Manager.',
  },
};

type UnifiedApp =
  | {
      kind: 'official';
      id: string;
      name: string;
      shortDesc: string;
      category: WorkspaceAppCategory;
      starCount: number;
      isStarred: boolean;
      raw: OfficialWorkspaceApp;
    }
  | {
      kind: 'custom';
      id: string;
      name: string;
      shortDesc: string;
      category: WorkspaceAppCategory;
      starCount: number;
      isStarred: boolean;
      raw: CustomWorkspaceApp;
    };

const VISIBILITY_OPTIONS: {
  id: AppVisibility;
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  { id: 'private', label: 'Riêng tư', desc: 'Chỉ mình bạn thấy', icon: <Lock size={14} /> },
  { id: 'shared', label: 'Chia sẻ', desc: 'Chọn đồng nghiệp', icon: <Users size={14} /> },
  { id: 'public', label: 'Public', desc: 'Hiện trên App Hub', icon: <Globe size={14} /> },
];

export const AppsPage: React.FC = () => {
  const {
    currentPerson,
    people,
    phaseFlags,
    launchApp,
    pinnedAppIds,
    pinnedAppsByPerson,
    togglePinApp,
    topbarPinnedIds,
    maxTopbarPins,
    toggleTopbarPin,
    customApps,
    createCustomApp,
    updateCustomApp,
    deleteCustomApp,
    pushToast,
  } = useApp();

  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const directoryRef = useRef<HTMLElement>(null);

  const initialScopeParam = searchParams.get('scope');
  const [scope, setScope] = useState<DirectoryScope>(
    initialScopeParam === 'official' ||
      initialScopeParam === 'community' ||
      initialScopeParam === 'mine' ||
      initialScopeParam === 'leaderboard'
      ? initialScopeParam
      : 'all'
  );
  const [category, setCategory] = useState<CategoryFilter>('Tất cả');
  const [myAppsTab, setMyAppsTab] = useState<MyAppsTab>('all');
  const [leaderboardAiOnly, setLeaderboardAiOnly] = useState(false);
  const [query, setQuery] = useState('');
  const [isMarqueePaused, setIsMarqueePaused] = useState(false);
  const [activeNativeIdx, setActiveNativeIdx] = useState(0);

  // Create / Edit Modal & Native Standards Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [nativeKitOpen, setNativeKitOpen] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [formIntegrationMode, setFormIntegrationMode] = useState<'quicklink' | 'native'>('quicklink');
  const [formName, setFormName] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formImpact, setFormImpact] = useState('');
  const [formBuiltWithAI, setFormBuiltWithAI] = useState(true);
  const [formCategory, setFormCategory] = useState<WorkspaceAppCategory>('Công việc');
  const [formVisibility, setFormVisibility] = useState<AppVisibility>('public');
  const [formSharedWith, setFormSharedWith] = useState<string[]>([]);
  const [formIconMode, setFormIconMode] = useState<'preset' | 'upload'>('preset');
  const [formPresetIcon, setFormPresetIcon] = useState<PresetIconKey>('sparkles');
  const [formPresetColor, setFormPresetColor] = useState<PresetColorKey>('orange');
  const [formUploadedIcon, setFormUploadedIcon] = useState<string | undefined>(undefined);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchParams.get('create') === '1' && phaseFlags.hasOpenPlatform) {
      openCreateModal();
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams, phaseFlags.hasOpenPlatform]);

  const peopleMap = useMemo(() => {
    const map = new Map<string, (typeof people)[number]>();
    for (const p of people) map.set(p.id, p);
    return map;
  }, [people]);

  const getLiveStarCount = (appId: string, baseStars: number): number => {
    let extra = 0;
    for (const list of Object.values(pinnedAppsByPerson)) {
      if (list.includes(appId)) extra++;
    }
    return baseStars + extra;
  };

  const openAppItem = (item: UnifiedApp) => {
    if (item.kind === 'official') {
      if (item.raw.internalRoute) navigate(item.raw.internalRoute);
      else {
        launchApp(
          toLaunchableInternalApp({
            id: item.id,
            name: item.name,
            shortDesc: item.shortDesc,
            url: item.raw.ssoUrl,
            category: item.category,
          })
        );
      }
      return;
    }
    if (item.raw.url.startsWith('/')) navigate(item.raw.url);
    else {
      launchApp(
        toLaunchableInternalApp({
          id: item.id,
          name: item.name,
          shortDesc: item.shortDesc,
          url: item.raw.url,
          category: item.category,
        })
      );
    }
  };

  const matchesFilter = (item: {
    name: string;
    shortDesc: string;
    category: WorkspaceAppCategory;
    creatorName?: string;
  }) => {
    if (category !== 'Tất cả' && item.category !== category) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      return (
        item.name.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.creatorName?.toLowerCase().includes(q) ?? false)
      );
    }
    return true;
  };

  const accessibleOfficialApps = useMemo<UnifiedApp[]>(() => {
    return OFFICIAL_WORKSPACE_APPS.filter(
      (a) =>
        (a.brandId !== 'iwiki' || phaseFlags.hasIWiki) &&
        a.allowedRoles.some((r) => currentPerson.roleKeys.includes(r))
    ).map((a) => ({
      kind: 'official' as const,
      id: a.id,
      name: a.name,
      shortDesc: a.shortDesc,
      category: a.category,
      starCount: getLiveStarCount(a.id, a.baseStars),
      isStarred: pinnedAppIds.includes(a.id),
      raw: a,
    }));
  }, [currentPerson.roleKeys, pinnedAppIds, pinnedAppsByPerson, phaseFlags.hasIWiki]);

  const officialApps = useMemo<UnifiedApp[]>(() => {
    return accessibleOfficialApps.filter((a) =>
      matchesFilter({ name: a.name, shortDesc: a.shortDesc, category: a.category })
    );
  }, [accessibleOfficialApps, category, query]);

  // Split Official Apps into Native In-App Flagships (iCheck, iGoal, iWiki, iNews) vs SSO Satellite Systems
  const nativeFlagshipApps = useMemo(
    () =>
      accessibleOfficialApps.filter(
        (a): a is Extract<UnifiedApp, { kind: 'official' }> =>
          a.kind === 'official' && FIXED_TOPBAR_APP_IDS.has(a.id)
      ),
    [accessibleOfficialApps]
  );

  const satelliteOfficialApps = useMemo(
    () => officialApps.filter((a) => !FIXED_TOPBAR_APP_IDS.has(a.id)),
    [officialApps]
  );

  const myCreatedApps = useMemo<UnifiedApp[]>(() => {
    return customApps
      .filter((c) => c.createdBy === currentPerson.id)
      .filter((c) => matchesFilter({ name: c.name, shortDesc: c.shortDesc, category: c.category, creatorName: c.createdByName }))
      .map((c) => ({
        kind: 'custom' as const,
        id: c.id,
        name: c.name,
        shortDesc: c.shortDesc,
        category: c.category,
        starCount: getLiveStarCount(c.id, c.baseStars),
        isStarred: pinnedAppIds.includes(c.id),
        raw: c,
      }));
  }, [customApps, currentPerson.id, category, query, pinnedAppIds, pinnedAppsByPerson]);

  const sharedWithMeApps = useMemo<UnifiedApp[]>(() => {
    return customApps
      .filter((c) => c.createdBy !== currentPerson.id && c.visibility === 'shared' && c.sharedWithIds.includes(currentPerson.id))
      .filter((c) => matchesFilter({ name: c.name, shortDesc: c.shortDesc, category: c.category, creatorName: c.createdByName }))
      .map((c) => ({
        kind: 'custom' as const,
        id: c.id,
        name: c.name,
        shortDesc: c.shortDesc,
        category: c.category,
        starCount: getLiveStarCount(c.id, c.baseStars),
        isStarred: pinnedAppIds.includes(c.id),
        raw: c,
      }));
  }, [customApps, currentPerson.id, category, query, pinnedAppIds, pinnedAppsByPerson]);

  const myFavoriteApps = useMemo<UnifiedApp[]>(() => {
    const allAccessible: UnifiedApp[] = [
      ...officialApps,
      ...customApps
        .filter(
          (c) =>
            c.visibility === 'public' ||
            c.createdBy === currentPerson.id ||
            (c.visibility === 'shared' && c.sharedWithIds.includes(currentPerson.id))
        )
        .filter((c) => matchesFilter({ name: c.name, shortDesc: c.shortDesc, category: c.category, creatorName: c.createdByName }))
        .map((c) => ({
          kind: 'custom' as const,
          id: c.id,
          name: c.name,
          shortDesc: c.shortDesc,
          category: c.category,
          starCount: getLiveStarCount(c.id, c.baseStars),
          isStarred: pinnedAppIds.includes(c.id),
          raw: c,
        })),
    ];
    return allAccessible.filter((a) => pinnedAppIds.includes(a.id));
  }, [officialApps, customApps, currentPerson.id, category, query, pinnedAppIds, pinnedAppsByPerson]);

  const myAllApps = useMemo<UnifiedApp[]>(() => {
    const map = new Map<string, UnifiedApp>();
    for (const item of [...myFavoriteApps, ...myCreatedApps, ...sharedWithMeApps]) {
      if (!map.has(item.id)) map.set(item.id, item);
    }
    return Array.from(map.values());
  }, [myFavoriteApps, myCreatedApps, sharedWithMeApps]);

  const displayedMyApps = useMemo(() => {
    if (myAppsTab === 'favorites') return myFavoriteApps;
    if (myAppsTab === 'shared') return sharedWithMeApps;
    if (myAppsTab === 'mine') return myCreatedApps;
    return myAllApps;
  }, [myAppsTab, myFavoriteApps, sharedWithMeApps, myCreatedApps, myAllApps]);

  // Public Community, AI Maker & Optional Ecosystem Apps
  const communityPublicApps = useMemo<UnifiedApp[]>(() => {
    return customApps
      .filter((c) => c.visibility === 'public')
      .filter((c) => matchesFilter({ name: c.name, shortDesc: c.shortDesc, category: c.category, creatorName: c.createdByName }))
      .map((c) => ({
        kind: 'custom' as const,
        id: c.id,
        name: c.name,
        shortDesc: c.shortDesc,
        category: c.category,
        starCount: getLiveStarCount(c.id, c.baseStars),
        isStarred: pinnedAppIds.includes(c.id),
        raw: c,
      }))
      .sort((a, b) => b.starCount - a.starCount);
  }, [customApps, category, query, pinnedAppIds, pinnedAppsByPerson]);

  const leaderboardApps = useMemo(() => {
    if (!leaderboardAiOnly) return communityPublicApps;
    return communityPublicApps.filter((item) => item.kind === 'custom' && item.raw.builtWithAI);
  }, [communityPublicApps, leaderboardAiOnly]);

  const leaderboardMaxStars = useMemo(
    () => Math.max(1, ...leaderboardApps.map((a) => a.starCount)),
    [leaderboardApps]
  );

  const topBuilders = useMemo(() => {
    const map = new Map<
      string,
      {
        personId: string;
        name: string;
        person?: (typeof people)[number];
        totalStars: number;
        appCount: number;
        aiAppCount: number;
        topAppName: string;
        topAppStars: number;
      }
    >();

    for (const item of communityPublicApps) {
      if (item.kind !== 'custom') continue;
      const pid = item.raw.createdBy;
      const existing = map.get(pid);
      if (!existing) {
        map.set(pid, {
          personId: pid,
          name: item.raw.createdByName,
          person: peopleMap.get(pid),
          totalStars: item.starCount,
          appCount: 1,
          aiAppCount: item.raw.builtWithAI ? 1 : 0,
          topAppName: item.name,
          topAppStars: item.starCount,
        });
      } else {
        existing.totalStars += item.starCount;
        existing.appCount += 1;
        if (item.raw.builtWithAI) existing.aiAppCount += 1;
        if (item.starCount > existing.topAppStars) {
          existing.topAppName = item.name;
          existing.topAppStars = item.starCount;
        }
      }
    }

    return Array.from(map.values()).sort((a, b) => b.totalStars - a.totalStars);
  }, [communityPublicApps, peopleMap]);

  const getWeeklyDelta = (appId: string, rank: number): number => {
    const map: Record<string, number> = {
      'capp-imarket': 19,
      'capp-ikamera': 16,
      'capp-nms': 14,
      'capp-bi-platform': 11,
      'capp-iqa-triage': 9,
      'capp-ai-prompts': 8,
      'capp-mentors-day-app': 6,
    };
    return map[appId] ?? Math.max(3, 12 - rank);
  };

  // Interleaved marquee strip: official products + top public AI/community apps
  const marqueeItems = useMemo<UnifiedApp[]>(() => {
    const publicSorted = customApps
      .filter((c) => c.visibility === 'public')
      .map((c) => ({
        kind: 'custom' as const,
        id: c.id,
        name: c.name,
        shortDesc: c.shortDesc,
        category: c.category,
        starCount: getLiveStarCount(c.id, c.baseStars),
        isStarred: pinnedAppIds.includes(c.id),
        raw: c,
      }))
      .sort((a, b) => b.starCount - a.starCount);

    const mixed: UnifiedApp[] = [];
    const maxLen = Math.max(accessibleOfficialApps.length, publicSorted.length);
    for (let i = 0; i < maxLen; i++) {
      if (i < accessibleOfficialApps.length) mixed.push(accessibleOfficialApps[i]);
      if (i < publicSorted.length) mixed.push(publicSorted[i]);
    }
    return mixed;
  }, [accessibleOfficialApps, customApps, pinnedAppIds, pinnedAppsByPerson]);

  const openCreateModal = (preset?: Partial<AiStarterBlueprint>, mode: 'quicklink' | 'native' = 'quicklink') => {
    setEditingAppId(null);
    setFormIntegrationMode(mode);
    setFormName(preset?.defaultName ?? '');
    setFormUrl(preset?.defaultUrl ?? 'https://');
    setFormDesc(preset?.defaultDesc ?? '');
    setFormImpact(preset?.defaultImpact ?? '');
    setFormBuiltWithAI(preset?.builtWithAI ?? true);
    setFormCategory(preset?.category ?? 'Công việc');
    setFormVisibility('public');
    setFormSharedWith([]);
    setFormIconMode('preset');
    setFormPresetIcon(preset?.presetIcon ?? 'sparkles');
    setFormPresetColor(preset?.presetColor ?? 'orange');
    setFormUploadedIcon(undefined);
    setModalOpen(true);
  };

  const openEditModal = (app: CustomWorkspaceApp) => {
    setEditingAppId(app.id);
    setFormName(app.name);
    setFormUrl(app.url);
    setFormDesc(app.shortDesc);
    setFormImpact(app.impactTag ?? '');
    setFormBuiltWithAI(Boolean(app.builtWithAI));
    setFormCategory(app.category);
    setFormVisibility(app.visibility);
    setFormSharedWith(app.sharedWithIds);
    setFormIconMode(app.iconMode);
    setFormPresetIcon(app.presetIcon);
    setFormPresetColor(app.presetColor);
    setFormUploadedIcon(app.uploadedIconDataUrl);
    setModalOpen(true);
  };

  const handleUploadIcon = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 1.5 * 1024 * 1024) {
      pushToast({ title: 'Ảnh icon tối đa 1.5MB', description: 'Vui lòng chọn ảnh nhẹ hơn.', tone: 'warning' });
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setFormUploadedIcon(reader.result);
        setFormIconMode('upload');
      }
    };
    reader.readAsDataURL(file);
  };

  const toggleSharedPerson = (personId: string) => {
    setFormSharedWith((prev) =>
      prev.includes(personId) ? prev.filter((id) => id !== personId) : [...prev, personId]
    );
  };

  const handleSaveCustomApp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = formName.trim();
    const cleanUrl = formUrl.trim() || 'https://my.ikame.vn';
    const cleanDesc = formDesc.trim() || 'Ứng dụng sáng tạo trong không gian My iKame.';
    if (!cleanName) return;

    const payload = {
      name: cleanName,
      url: cleanUrl,
      shortDesc: cleanDesc,
      category: formCategory,
      visibility: formVisibility,
      sharedWithIds: formVisibility === 'shared' ? formSharedWith : [],
      iconMode: formIconMode === 'upload' && formUploadedIcon ? ('upload' as const) : ('preset' as const),
      presetIcon: formPresetIcon,
      presetColor: formPresetColor,
      uploadedIconDataUrl: formUploadedIcon,
      builtWithAI: formBuiltWithAI,
      impactTag: formImpact.trim() || undefined,
    };

    if (editingAppId) updateCustomApp(editingAppId, payload);
    else {
      createCustomApp(payload);
      if (formIntegrationMode === 'native') {
        pushToast({
          title: `Đã đăng "${cleanName}" & gửi yêu cầu xét duyệt Native`,
          description: 'Team Platform sẽ đối chiếu chuẩn iKame App Kit (Design System, SSO) để mở chạy trực tiếp trên My iKame.',
          tone: 'success',
        });
      }
    }
    setModalOpen(false);
  };

  const renderAppIcon = (item: UnifiedApp, size = 48) => {
    if (item.kind === 'official') {
      return (
        <span className="m3-logo-tile" style={{ width: size, height: size, borderRadius: Math.round(size * 0.28) }}>
          <OfficialAppGlyph brandId={item.raw.brandId} size={Math.round(size * 0.68)} />
        </span>
      );
    }
    return <CustomAppGlyph app={item.raw} size={size} />;
  };

  const renderPinControl = (item: UnifiedApp) => {
    const isFixed = FIXED_TOPBAR_APP_IDS.has(item.id);
    const isPinned = topbarPinnedIds.includes(item.id);
    return (
      <button
        type="button"
        className={`m3-pin-btn ${isPinned ? 'pinned' : ''} ${isFixed ? 'fixed-inapp' : ''}`}
        title={
          isFixed
            ? 'Cố định sẵn trên Topbar'
            : isPinned
              ? 'Gỡ khỏi Topbar'
              : `Ghim lên Topbar (${topbarPinnedIds.length}/${maxTopbarPins})`
        }
        onClick={(e) => {
          e.stopPropagation();
          toggleTopbarPin(item.id, item.name);
        }}
      >
        <Pin size={12.5} fill={isPinned || isFixed ? 'currentColor' : 'none'} />
      </button>
    );
  };

  const renderProductCard = (item: UnifiedApp, showOwnerControls = false) => {
    const isCreator = item.kind === 'custom' && item.raw.createdBy === currentPerson.id;
    const maker = item.kind === 'custom' ? peopleMap.get(item.raw.createdBy) : undefined;
    const visText =
      item.kind === 'custom'
        ? item.raw.visibility === 'private'
          ? 'Riêng tư'
          : item.raw.visibility === 'shared'
            ? `Chia sẻ (${item.raw.sharedWithIds.length})`
            : 'Public'
        : 'Sản phẩm lõi';

    return (
      <article key={item.id} className="gprod-card" onClick={() => openAppItem(item)}>
        <div className="gprod-card-top">
          {renderAppIcon(item, 48)}

          <div className="gprod-card-actions">
            {showOwnerControls && isCreator && (
              <>
                <button
                  type="button"
                  className="btn-icon"
                  style={{ width: 28, height: 28 }}
                  title="Chỉnh sửa"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEditModal(item.raw);
                  }}
                >
                  <Pencil size={12.5} />
                </button>
                <button
                  type="button"
                  className="btn-icon"
                  style={{ width: 28, height: 28, color: 'var(--error-fg)' }}
                  title="Xoá"
                  onClick={(e) => {
                    e.stopPropagation();
                    deleteCustomApp(item.id);
                  }}
                >
                  <Trash2 size={12.5} />
                </button>
              </>
            )}
            {renderPinControl(item)}
            <button
              type="button"
              className={`m3-star-pill ${item.isStarred ? 'starred' : ''}`}
              title={item.isStarred ? 'Bỏ yêu thích' : 'Đánh sao yêu thích'}
              onClick={(e) => {
                e.stopPropagation();
                togglePinApp(item.id, item.name);
              }}
            >
              <Star size={12} fill={item.isStarred ? 'currentColor' : 'none'} />
              <span>{item.starCount}</span>
            </button>
          </div>
        </div>

        <div className="gprod-card-body">
          <h3 className="gprod-card-title">{item.name}</h3>
          <div className="gapp-card-meta">
            <span>{item.category}</span>
            {item.kind === 'official' ? (
              <span>· {item.raw.internalRoute ? 'Native trên My iKame' : 'Đồng bộ SSO'}</span>
            ) : (
              <>
                <span>· Quick Link</span>
                {item.raw.builtWithAI && <span>· AI</span>}
              </>
            )}
            {showOwnerControls && <span>· {visText}</span>}
          </div>
          <p className="gprod-card-desc">{item.shortDesc}</p>
        </div>

        <div className="gprod-card-foot">
          {item.kind === 'official' ? (
            <Link
              to={`/product/${item.raw.brandId}`}
              className="gprod-link-subtle"
              onClick={(e) => e.stopPropagation()}
            >
              Tìm hiểu
            </Link>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
              {maker && <Avatar person={maker} size={20} />}
              <span className="gapp-creator">{item.raw.createdByName}</span>
            </div>
          )}

          <span className="gprod-link-open">
            {item.kind === 'official' ? 'Mở ứng dụng' : 'Mở'}{' '}
            {item.kind === 'official' && item.raw.internalRoute ? <ArrowRight size={13} /> : <ExternalLink size={12} />}
          </span>
        </div>
      </article>
    );
  };

  const colleagues = people.filter((p) => p.id !== currentPerson.id);
  const isDefaultExplore = scope === 'all' && category === 'Tất cả' && !query.trim();

  // Phase 1–3: Clean Official SSO Directory (Custom Apps, Leaderboard, AI Blueprints & iKame App Kit open in Phase 4)
  if (!phaseFlags.hasOpenPlatform) {
    const dirCategories: CategoryFilter[] = [
      'Tất cả',
      ...WORKSPACE_APP_CATEGORIES.filter((c) => c !== 'Tiện ích' && (c !== 'Tri thức' || phaseFlags.hasIWiki)),
    ];
    const inAppList = officialApps.filter(
      (a): a is Extract<UnifiedApp, { kind: 'official' }> =>
        a.kind === 'official' && FIXED_TOPBAR_APP_IDS.has(a.id)
    );
    const ssoList = officialApps.filter(
      (a): a is Extract<UnifiedApp, { kind: 'official' }> =>
        a.kind === 'official' && !FIXED_TOPBAR_APP_IDS.has(a.id)
    );

    return (
      <div className="ux-page">
        <header className="ux-header">
          <div>
            <h1 className="ux-title">Ứng dụng iKame</h1>
            <p className="ux-sub">
              Danh mục ứng dụng chính thức dùng chung một tài khoản Google / iKame SSO
            </p>
          </div>
          <div style={{ position: 'relative', width: 240 }}>
            <Search
              size={14}
              style={{
                position: 'absolute',
                left: 12,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-tertiary)',
              }}
            />
            <input
              className="input"
              style={{ height: 36, paddingLeft: 34, borderRadius: 'var(--r-full)', fontSize: 13 }}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm ứng dụng nội bộ..."
            />
          </div>
        </header>

        <div className="m3-chips" role="tablist" aria-label="Lọc danh mục ứng dụng">
          {dirCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={category === cat}
              className={`m3-chip ${category === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {inAppList.length > 0 && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <h2 className="card-title" style={{ margin: 0, fontSize: 15 }}>
                Tích hợp trực tiếp trong My iKame
              </h2>
              <span className="badge badge-info">{inAppList.length} ứng dụng lõi</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
              {inAppList.map((item) => (
                <article
                  key={item.id}
                  className="card"
                  style={{
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    cursor: 'pointer',
                  }}
                  onClick={() => openAppItem(item)}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                      <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 12, flexShrink: 0 }}>
                        <OfficialAppGlyph brandId={item.raw.brandId} size={28} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)' }}>{item.name}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{item.category} · In-App</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-icon"
                      style={{ width: 30, height: 30, color: item.isStarred ? '#EA8600' : 'var(--text-tertiary)' }}
                      aria-label={item.isStarred ? `Bỏ yêu thích ${item.name}` : `Yêu thích ${item.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePinApp(item.id, item.name);
                      }}
                    >
                      <Star size={15} fill={item.isStarred ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1 }}>
                    {item.raw.tagline}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
                    <span className="badge badge-neutral" style={{ fontSize: 11 }}>
                      {item.raw.statusNote || 'Đồng bộ SSO'}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
                      Mở ngay <ArrowRight size={13} />
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {ssoList.length > 0 && (
          <section style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <h2 className="card-title" style={{ margin: 0, fontSize: 15 }}>
                Hệ thống vệ tinh đồng bộ SSO
              </h2>
              <span className="badge badge-neutral">{ssoList.length} hệ thống</span>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 14 }}>
              {ssoList.map((item) => (
                <article
                  key={item.id}
                  className="card"
                  style={{
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    cursor: 'pointer',
                  }}
                  onClick={() => openAppItem(item)}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0 }}>
                      <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 12, flexShrink: 0 }}>
                        <OfficialAppGlyph brandId={item.raw.brandId} size={28} />
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)' }}>{item.name}</div>
                        <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{item.category}</div>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn-icon"
                      style={{ width: 30, height: 30, color: item.isStarred ? '#EA8600' : 'var(--text-tertiary)' }}
                      aria-label={item.isStarred ? `Bỏ yêu thích ${item.name}` : `Yêu thích ${item.name}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePinApp(item.id, item.name);
                      }}
                    >
                      <Star size={15} fill={item.isStarred ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5, flex: 1 }}>
                    {item.raw.tagline}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
                    <span className="badge badge-neutral" style={{ fontSize: 11 }}>
                      {item.raw.statusNote || 'Google SSO'}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12.5, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
                      {item.raw.internalRoute ? (
                        <>
                          Mở ngay <ArrowRight size={13} />
                        </>
                      ) : (
                        <>
                          Mở SSO <ExternalLink size={12} />
                        </>
                      )}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {inAppList.length === 0 && ssoList.length === 0 && (
          <div className="card empty-state" style={{ padding: 36 }}>
            <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>Không tìm thấy ứng dụng phù hợp "{query}"</div>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ marginTop: 10 }}
              onClick={() => {
                setCategory('Tất cả');
                setQuery('');
              }}
            >
              Xem tất cả ứng dụng
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="gprod-page">
      {/* 1. Centered Editorial Hero — Open Internal Platform & AI Innovation Vision */}
      <header className="gprod-hero" style={{ paddingTop: 12, paddingBottom: 0 }}>
        <h1 className="gprod-hero-title">
          Nền tảng ứng dụng mở cho mọi sáng tạo tại iKame.
        </h1>
        <p className="gprod-hero-sub">
          Hội tụ các sản phẩm lõi quản trị công ty cùng những công cụ do chính iKamers và các team tự xây dựng bằng AI — dễ dàng chia sẻ làm Quick Link và tiến tới tích hợp Native ngay trong My iKame.
        </p>

        <div className="gprod-hero-actions">
          <button type="button" className="gp-btn-primary" onClick={() => openCreateModal()}>
            <Plus size={15} /> Đưa ứng dụng lên My iKame
          </button>
          <button type="button" className="gp-btn-outline" onClick={() => setNativeKitOpen(true)}>
            <Layers size={15} /> Chuẩn tích hợp Native
          </button>
        </div>
      </header>

      {/* 2. Signature Horizontal Running App Logo Marquee */}
      <section className="gprod-marquee-section" aria-label="Dải biểu tượng các ứng dụng nổi bật">
        <div className="gprod-marquee-stage">
          <div className={`gprod-marquee-track ${isMarqueePaused ? 'is-paused' : ''}`}>
            {[0, 1].map((copyIdx) => (
              <div key={copyIdx} className="gprod-marquee-group" aria-hidden={copyIdx === 1}>
                {marqueeItems.map((item) => (
                  <button
                    key={`${copyIdx}-${item.id}`}
                    type="button"
                    tabIndex={copyIdx === 1 ? -1 : 0}
                    className="gprod-marquee-item"
                    title={
                      item.kind === 'official'
                        ? `${item.name} — Xem chi tiết sản phẩm`
                        : `${item.name} — Mở ứng dụng`
                    }
                    onClick={() => {
                      if (item.kind === 'official') navigate(`/product/${item.raw.brandId}`);
                      else openAppItem(item);
                    }}
                  >
                    <span className="gprod-marquee-tile">
                      {item.kind === 'official' ? (
                        <OfficialAppGlyph brandId={item.raw.brandId} size={42} />
                      ) : (
                        <CustomAppGlyph app={item.raw} size={46} />
                      )}
                    </span>
                    <span className="gprod-marquee-label">{item.name}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="gprod-marquee-foot">
          <button
            type="button"
            className="gprod-marquee-ctrl"
            aria-label={isMarqueePaused ? 'Tiếp tục chạy dải logo' : 'Tạm dừng dải logo'}
            title={isMarqueePaused ? 'Tiếp tục chạy' : 'Tạm dừng'}
            onClick={() => setIsMarqueePaused((p) => !p)}
          >
            {isMarqueePaused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>
      </section>

      {/* 3. Google about.google/products/ Editorial Spotlight Peek Carousel for Native Apps */}
      {isDefaultExplore && nativeFlagshipApps.length > 0 && (
        <section className="gprod-nat-section" aria-label="Ứng dụng Native trực tiếp trên My iKame">
          <div className="gprod-nat-header">
            <span className="gprod-nat-badge">
              <Layers size={14} /> Trải nghiệm Native trực tiếp
            </span>
            <h2 className="gprod-nat-title">
              Sản phẩm lõi chạy mượt ngay trong My iKame
            </h2>
            <p className="gprod-nat-sub">
              Không mở tab rời — được xây dựng theo bộ chuẩn iKame App Kit với giao diện, điều hướng và phân quyền thống nhất.
            </p>
          </div>

          <div className="gprod-nat-viewport">
            <div
              className="gprod-nat-track"
              style={{
                transform:
                  activeNativeIdx === nativeFlagshipApps.length - 1
                    ? `translate3d(calc(-1 * (${activeNativeIdx} * 76% + ${activeNativeIdx} * 20px - 24%)), 0, 0)`
                    : `translate3d(calc(-1 * (${activeNativeIdx} * 76% + ${activeNativeIdx} * 20px)), 0, 0)`,
              }}
            >
              {nativeFlagshipApps.map((item, idx) => {
                const brand = item.raw.brandId as 'icheck' | 'igoal' | 'iwiki' | 'icom';
                const meta = NATIVE_SHOWCASE_META[brand];
                const media = PRODUCT_MEDIA[brand];
                const isActive = idx === activeNativeIdx;

                return (
                  <article
                    key={item.id}
                    className={`gprod-nat-card ${isActive ? 'is-active' : 'is-peek'}`}
                    onClick={() => {
                      if (!isActive) {
                        setActiveNativeIdx(idx);
                      } else {
                        openAppItem(item);
                      }
                    }}
                  >
                    <div className="gprod-nat-visual" style={{ background: meta.stageBg }}>
                      <span className="gprod-nat-pill-overlay">
                        <Sparkles size={11} /> Native trên My iKame
                      </span>
                      <div className="gprod-nat-frame">
                        <img
                          src={media.heroImage}
                          alt={`Giao diện ${item.name}`}
                          className="gprod-nat-img"
                          loading={idx === 0 ? 'eager' : 'lazy'}
                        />
                      </div>
                    </div>

                    <div className="gprod-nat-copy">
                      <div style={{ display: 'flex', alignItems: 'center', gap: 11 }}>
                        <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 12 }}>
                          <OfficialAppGlyph brandId={brand} size={27} />
                        </span>
                        <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-tertiary)' }}>
                          {item.category}
                        </span>
                      </div>

                      <h3 className="gprod-nat-card-title">{item.name}</h3>
                      <p className="gprod-nat-card-desc">{item.shortDesc}</p>

                      <div className="gprod-nat-tags">
                        {meta.highlights.map((h) => (
                          <span key={h}>{h}</span>
                        ))}
                      </div>

                      <div className="gprod-nat-actions" onClick={(e) => e.stopPropagation()}>
                        <button
                          type="button"
                          className="gp-btn-primary"
                          style={{ height: 40, padding: '0 20px', fontSize: 13.5 }}
                          onClick={() => openAppItem(item)}
                        >
                          {meta.ctaLabel} <ArrowRight size={14} />
                        </button>
                        <Link
                          to={`/product/${brand}`}
                          className="gprod-link-subtle"
                          style={{ fontSize: 13.5, fontWeight: 600 }}
                        >
                          Tìm hiểu thêm
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {activeNativeIdx > 0 && (
              <button
                type="button"
                className="gprod-nat-arrow prev"
                aria-label="Ứng dụng Native trước"
                onClick={() => setActiveNativeIdx((i) => Math.max(0, i - 1))}
              >
                <ChevronLeft size={20} />
              </button>
            )}
            {activeNativeIdx < nativeFlagshipApps.length - 1 && (
              <button
                type="button"
                className="gprod-nat-arrow next"
                aria-label="Ứng dụng Native tiếp theo"
                onClick={() => setActiveNativeIdx((i) => Math.min(nativeFlagshipApps.length - 1, i + 1))}
              >
                <ChevronRight size={20} />
              </button>
            )}
          </div>

          <div className="gprod-nat-dots" role="tablist" aria-label="Chọn ứng dụng Native nổi bật">
            {nativeFlagshipApps.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeNativeIdx}
                aria-label={item.name}
                className={`gprod-nat-dot ${idx === activeNativeIdx ? 'active' : ''}`}
                onClick={() => setActiveNativeIdx(idx)}
              />
            ))}
          </div>
        </section>
      )}

      {/* 4. Clean Single-Bar Airy Directory */}
      <section ref={directoryRef} id="gprod-directory" className="gprod-dir-section">
        <div className="gprod-clean-toolbar">
          <div className="gprod-scope-tabs" role="tablist" aria-label="Phạm vi ứng dụng">
            {(
              [
                { id: 'all', label: 'Tất cả', icon: <LayoutGrid size={14} /> },
                { id: 'official', label: `Sản phẩm iKame (${officialApps.length})` },
                { id: 'community', label: `Cộng đồng & AI (${communityPublicApps.length})` },
                { id: 'mine', label: `Của tôi (${myAllApps.length})` },
                { id: 'leaderboard', label: 'Xếp hạng', icon: <Trophy size={14} /> },
              ] as { id: DirectoryScope; label: string; icon?: React.ReactNode }[]
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={scope === tab.id}
                className={`gprod-scope-tab ${scope === tab.id ? 'active' : ''}`}
                onClick={() => setScope(tab.id)}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <div className="gprod-toolbar-right">
            <select
              className="gprod-cat-select"
              aria-label="Lọc theo lĩnh vực"
              value={category}
              onChange={(e) => setCategory(e.target.value as CategoryFilter)}
            >
              <option value="Tất cả">Mọi lĩnh vực</option>
              {WORKSPACE_APP_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            <div className="gprod-search-wrap" style={{ width: 215, minWidth: 180, flex: '0 0 auto' }}>
              <Search
                size={15}
                style={{
                  position: 'absolute',
                  left: 14,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-tertiary)',
                  pointerEvents: 'none',
                }}
              />
              <input
                className="gprod-search-input"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm ứng dụng, tác giả..."
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Xoá tìm kiếm"
                  style={{
                    position: 'absolute',
                    right: 11,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--text-tertiary)',
                    display: 'inline-flex',
                  }}
                >
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Scope Views */}
        {scope === 'all' && (
          <div className="gprod-groups">
            {officialApps.length === 0 && communityPublicApps.length === 0 ? (
              <div className="gapp-empty">Không tìm thấy ứng dụng phù hợp với bộ lọc hiện tại.</div>
            ) : isDefaultExplore ? (
              <>
                <div className="gprod-group">
                  <div className="gprod-group-head">
                    <div>
                      <h2 className="gprod-group-title">Hệ sinh thái nghiệp vụ iKame</h2>
                      <div className="gprod-group-sub" style={{ marginTop: 2 }}>
                        {satelliteOfficialApps.length} hệ thống chuyên sâu kết nối chung tài khoản · Bấm để xem trước hoặc mở nhanh
                      </div>
                    </div>
                  </div>
                  <div className="gprod-bento" aria-label="Hệ sinh thái nghiệp vụ iKame">
                    {(['left', 'right'] as const).map((colKey) => {
                      const colItems = satelliteOfficialApps
                        .filter((item) => (SATELLITE_BENTO_META[item.id]?.col ?? 'left') === colKey)
                        .sort(
                          (a, b) =>
                            (SATELLITE_BENTO_META[a.id]?.order ?? 99) -
                            (SATELLITE_BENTO_META[b.id]?.order ?? 99)
                        );
                      return (
                        <div key={colKey} className="gprod-bento-col">
                          {colItems.map((item) => {
                            if (item.kind !== 'official') return null;
                            const meta = SATELLITE_BENTO_META[item.id] ?? {
                              tone: 'sky' as PastelTone,
                              col: colKey,
                              order: 1,
                              tallVisual: false,
                              eyebrow: `${item.name.toUpperCase()} · ${item.category.toUpperCase()}`,
                              editorialDesc: item.shortDesc,
                            };
                            const media = PRODUCT_MEDIA[item.raw.brandId];
                            const isExternal = !item.raw.internalRoute;

                            return (
                              <article
                                key={item.id}
                                className={`gprod-bento-card tone-${meta.tone} ${meta.tallVisual ? 'is-tall' : 'is-compact'}`}
                                onClick={() => openAppItem(item)}
                              >
                                <div className="gprod-bento-tools">
                                  {renderPinControl(item)}
                                  <button
                                    type="button"
                                    className={`m3-star-pill ${item.isStarred ? 'starred' : ''}`}
                                    title={item.isStarred ? 'Bỏ yêu thích' : 'Đánh sao yêu thích'}
                                    onClick={(e) => {
                                      e.stopPropagation();
                                      togglePinApp(item.id, item.name);
                                    }}
                                  >
                                    <Star size={12} fill={item.isStarred ? 'currentColor' : 'none'} />
                                    <span>{item.starCount}</span>
                                  </button>
                                </div>

                                {meta.tallVisual && media && (
                                  <div className="gprod-bento-stage">
                                    <img
                                      src={media.heroImage}
                                      alt={media.heroCaption}
                                      className="gprod-bento-img"
                                    />
                                  </div>
                                )}

                                <div className="gprod-bento-copy">
                                  <div className="gprod-bento-eyebrow">
                                    <span className="gprod-bento-logo" aria-hidden="true">
                                      <OfficialAppGlyph brandId={item.raw.brandId} size={18} />
                                    </span>
                                    <span>{meta.eyebrow}</span>
                                  </div>
                                  <p className="gprod-bento-desc">{meta.editorialDesc}</p>
                                  <span
                                    className="gprod-bento-launch"
                                    aria-label={`Mở ${item.name}`}
                                    title={isExternal ? 'Xem trước & mở qua SSO' : `Mở ${item.name}`}
                                  >
                                    {isExternal ? <ExternalLink size={17} /> : <ArrowRight size={17} />}
                                  </span>
                                </div>
                              </article>
                            );
                          })}
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="gprod-group">
                  <div className="gprod-group-head">
                    <div>
                      <h2 className="gprod-group-title">Quick Link do iKamers &amp; Team xây dựng</h2>
                      <div className="gprod-group-sub" style={{ marginTop: 2 }}>
                        Công cụ AI Coding &amp; tiện ích cộng đồng · Bấm để xem điểm nổi bật, đánh sao hoặc ghim lên Topbar
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ color: 'var(--brand-primary-fg)' }}
                      onClick={() => setScope('leaderboard')}
                    >
                      Xem Bảng xếp hạng <ArrowRight size={13} />
                    </button>
                  </div>
                  <div className="gprod-grid">
                    {communityPublicApps.map((item) => renderProductCard(item, false))}
                  </div>
                </div>
              </>
            ) : (
              <div className="gprod-grid">
                {[...officialApps, ...communityPublicApps].map((item) => renderProductCard(item, false))}
              </div>
            )}
          </div>
        )}

        {scope === 'official' && (
          <div className="gprod-group">
            {officialApps.length === 0 ? (
              <div className="gapp-empty">Không có sản phẩm lõi nào khớp với bộ lọc hiện tại.</div>
            ) : (
              <div className="gprod-grid">{officialApps.map((item) => renderProductCard(item, false))}</div>
            )}
          </div>
        )}

        {scope === 'community' && (
          <div className="gprod-group">
            {communityPublicApps.length === 0 ? (
              <div className="gapp-empty">Chưa có ứng dụng cộng đồng nào khớp với bộ lọc hiện tại.</div>
            ) : (
              <div className="gprod-grid">{communityPublicApps.map((item) => renderProductCard(item, false))}</div>
            )}
          </div>
        )}

        {scope === 'mine' && (
          <div className="gprod-group">
            <div className="gapp-mini-tabs" role="tablist" aria-label="Bộ lọc Ứng dụng của tôi">
              {(
                [
                  { id: 'all', label: `Tất cả (${myAllApps.length})` },
                  { id: 'favorites', label: `Yêu thích (${myFavoriteApps.length})`, icon: <Star size={11.5} /> },
                  { id: 'shared', label: `Được chia sẻ (${sharedWithMeApps.length})`, icon: <Users size={11.5} /> },
                  { id: 'mine', label: `Tôi tạo (${myCreatedApps.length})`, icon: <User size={11.5} /> },
                ] as { id: MyAppsTab; label: string; icon?: React.ReactNode }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={myAppsTab === t.id}
                  className={`gapp-mini-tab ${myAppsTab === t.id ? 'active' : ''}`}
                  onClick={() => setMyAppsTab(t.id)}
                >
                  {t.icon}
                  <span>{t.label}</span>
                </button>
              ))}
            </div>

            {displayedMyApps.length === 0 ? (
              <div className="gapp-empty">
                {myAppsTab === 'favorites'
                  ? 'Chưa có ứng dụng nào được đánh sao ★.'
                  : myAppsTab === 'shared'
                    ? 'Chưa có đồng nghiệp nào chia sẻ ứng dụng riêng cho bạn.'
                    : 'Bạn chưa tạo ứng dụng nào — bấm "+ Tạo ứng dụng" để thêm ngay.'}
              </div>
            ) : (
              <div className="gprod-grid">
                {displayedMyApps.map((item) =>
                  renderProductCard(item, item.kind === 'custom' && item.raw.createdBy === currentPerson.id)
                )}
              </div>
            )}
          </div>
        )}

        {scope === 'leaderboard' && (
          <div className="glb-shell">
            {/* Editorial Header & Quick AI Filter */}
            <div className="glb-header">
              <div>
                <div className="glb-kicker">
                  <Trophy size={13} /> Vinh danh sáng tạo iKame · Tháng 11/2026
                </div>
                <h2 className="glb-title">Bảng xếp hạng Cộng đồng &amp; AI</h2>
                <p className="glb-sub">
                  Bình chọn trực tiếp bằng lượt đánh sao của iKamers (tách biệt với các sản phẩm lõi của Platform).
                </p>
              </div>

              <div className="glb-header-controls">
                <div className="glb-seg" role="tablist" aria-label="Lọc bảng xếp hạng">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={!leaderboardAiOnly}
                    className={`glb-seg-btn ${!leaderboardAiOnly ? 'active' : ''}`}
                    onClick={() => setLeaderboardAiOnly(false)}
                  >
                    Tất cả ({communityPublicApps.length})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={leaderboardAiOnly}
                    className={`glb-seg-btn ${leaderboardAiOnly ? 'active' : ''}`}
                    onClick={() => setLeaderboardAiOnly(true)}
                  >
                    <Sparkles size={12.5} /> Chỉ ứng dụng AI (
                    {communityPublicApps.filter((a) => a.kind === 'custom' && a.raw.builtWithAI).length})
                  </button>
                </div>

                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => openCreateModal(undefined, 'quicklink')}
                >
                  <Plus size={14} /> Đóng góp công cụ
                </button>
              </div>
            </div>

            {leaderboardApps.length === 0 ? (
              <div className="gapp-empty">Chưa có ứng dụng cộng đồng nào khớp với bộ lọc hiện tại.</div>
            ) : (
              <>
                {/* True Olympic Spotlight Podium: #2 Left · #1 Center Elevated · #3 Right */}
                <div className="glb-podium" aria-label="Top 3 ứng dụng được yêu thích nhất">
                  {leaderboardApps.slice(0, 3).map((item, idx) => {
                    const rank = idx + 1;
                    const maker = item.kind === 'custom' ? peopleMap.get(item.raw.createdBy) : undefined;
                    const impactTag = item.kind === 'custom' ? item.raw.impactTag : undefined;
                    const weeklyDelta = getWeeklyDelta(item.id, rank);
                    const medalLabel =
                      rank === 1 ? 'Quán quân · #1' : rank === 2 ? 'Á quân · #2' : 'Hạng 3 · #3';

                    return (
                      <article
                        key={item.id}
                        className={`glb-podium-card rank-${rank}`}
                        onClick={() => openAppItem(item)}
                      >
                        <div className="glb-podium-top">
                          <span className={`glb-medal rank-${rank}`}>
                            {rank === 1 ? <Crown size={13} /> : <Trophy size={12.5} />}
                            {medalLabel}
                          </span>
                          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                            <span className="glb-trend-pill" title="Lượt đánh sao tăng thêm tuần này">
                              <TrendingUp size={11.5} /> +{weeklyDelta}
                            </span>
                            {renderPinControl(item)}
                          </div>
                        </div>

                        <div className="glb-podium-app">
                          {renderAppIcon(item, rank === 1 ? 56 : 48)}
                          <div style={{ minWidth: 0, flex: 1 }}>
                            <h3 className="glb-podium-name">{item.name}</h3>
                            <div className="gapp-card-meta" style={{ marginTop: 3 }}>
                              <span>{item.category}</span>
                              {item.kind === 'custom' && item.raw.builtWithAI && (
                                <span className="glb-ai-inline">· Xây bằng AI</span>
                              )}
                            </div>
                          </div>
                        </div>

                        {impactTag && (
                          <div className="glb-impact-chip">
                            <Sparkles size={11.5} />
                            <span>{impactTag}</span>
                          </div>
                        )}

                        <p className="glb-podium-desc">{item.shortDesc}</p>

                        <div className="glb-podium-foot">
                          <div className="glb-maker-inline">
                            {maker && <Avatar person={maker} size={24} />}
                            <div style={{ minWidth: 0 }}>
                              <div className="glb-maker-name">
                                {item.kind === 'custom' ? item.raw.createdByName : 'My iKame'}
                              </div>
                              {maker && <div className="glb-maker-dept">{maker.department}</div>}
                            </div>
                          </div>

                          <button
                            type="button"
                            className={`glb-vote-btn ${item.isStarred ? 'starred' : ''}`}
                            title={item.isStarred ? 'Bỏ đánh sao' : 'Bình chọn đánh sao'}
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePinApp(item.id, item.name);
                            }}
                          >
                            <Star size={14} fill={item.isStarred ? 'currentColor' : 'none'} />
                            <span className="tabular">{item.starCount}</span>
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>

                {/* 2-Column Workspace: Detailed Chart (#4+) + Top Builders Rail */}
                <div className="glb-workspace">
                  <div className="glb-chart-card">
                    <div className="glb-chart-head">
                      <div>
                        <h3 className="glb-section-title">
                          {leaderboardApps.length > 3 ? 'Các ứng dụng theo sát (#4 trở đi)' : 'Chi tiết toàn bộ bảng xếp hạng'}
                        </h3>
                        <p className="glb-section-sub">
                          Bấm vào bất kỳ công cụ nào để xem điểm nổi bật, ghim lên Topbar hoặc mở dùng ngay.
                        </p>
                      </div>
                      <span className="glb-count-badge">
                        <Flame size={12.5} /> Cập nhật trực tiếp
                      </span>
                    </div>

                    {leaderboardApps.length <= 3 ? (
                      <div className="glb-chart-empty">
                        Tất cả {leaderboardApps.length} ứng dụng trong bộ lọc này đang góp mặt trên Bục vinh danh Top 3 phía trên.
                      </div>
                    ) : (
                      <div className="glb-chart-list">
                        {leaderboardApps.slice(3).map((item, i) => {
                          const rank = i + 4;
                          const maker = item.kind === 'custom' ? peopleMap.get(item.raw.createdBy) : undefined;
                          const impactTag = item.kind === 'custom' ? item.raw.impactTag : undefined;
                          const pct = Math.max(16, Math.round((item.starCount / leaderboardMaxStars) * 100));
                          const weeklyDelta = getWeeklyDelta(item.id, rank);

                          return (
                            <div key={item.id} className="glb-chart-row" onClick={() => openAppItem(item)}>
                              <span className="glb-chart-rank tabular">
                                {String(rank).padStart(2, '0')}
                              </span>

                              {renderAppIcon(item, 44)}

                              <div className="glb-chart-main">
                                <div className="glb-chart-title-row">
                                  <span className="glb-chart-name">{item.name}</span>
                                  <span className="glb-mini-tag">{item.category}</span>
                                  {item.kind === 'custom' && item.raw.builtWithAI && (
                                    <span className="glb-mini-tag ai">AI</span>
                                  )}
                                  {impactTag && (
                                    <span className="glb-mini-impact">{impactTag}</span>
                                  )}
                                </div>
                                <p className="glb-chart-desc">{item.shortDesc}</p>
                                <div className="glb-chart-meta-row">
                                  {maker && (
                                    <span className="glb-row-maker">
                                      <Avatar person={maker} size={18} />
                                      <span>{maker.name}</span>
                                    </span>
                                  )}
                                  <div className="glb-meter-wrap" title={`${pct}% so với vị trí #1`}>
                                    <div className="glb-meter-track">
                                      <div className="glb-meter-fill" style={{ width: `${pct}%` }} />
                                    </div>
                                    <span className="glb-meter-delta">+{weeklyDelta} tuần này</span>
                                  </div>
                                </div>
                              </div>

                              <div className="glb-chart-actions">
                                {renderPinControl(item)}
                                <button
                                  type="button"
                                  className={`glb-vote-btn compact ${item.isStarred ? 'starred' : ''}`}
                                  title={item.isStarred ? 'Bỏ đánh sao' : 'Bình chọn đánh sao'}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    togglePinApp(item.id, item.name);
                                  }}
                                >
                                  <Star size={13} fill={item.isStarred ? 'currentColor' : 'none'} />
                                  <span className="tabular">{item.starCount}</span>
                                </button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {/* Right Rail: Top iKame Builders (Aggregated Live) */}
                  <aside className="glb-makers-card" aria-label="Tác giả nổi bật tháng này">
                    <div className="glb-makers-head">
                      <h3 className="glb-section-title">Tác giả tiêu biểu</h3>
                      <p className="glb-section-sub">
                        Tổng lượt đánh sao từ các công cụ cộng đồng đã chia sẻ.
                      </p>
                    </div>

                    <div className="glb-makers-list">
                      {topBuilders.map((b, bIdx) => (
                        <button
                          key={b.personId}
                          type="button"
                          className="glb-builder-row"
                          title={`Xem các ứng dụng của ${b.name}`}
                          onClick={() => {
                            setQuery(b.name);
                            setScope('community');
                          }}
                        >
                          <span className={`glb-builder-rank ${bIdx === 0 ? 'top' : ''}`}>
                            {bIdx + 1}
                          </span>
                          {b.person && <Avatar person={b.person} size={34} />}
                          <div className="glb-builder-info">
                            <div className="glb-builder-name">{b.name}</div>
                            <div className="glb-builder-meta">
                              {b.appCount} ứng dụng · Nổi bật: {b.topAppName}
                            </div>
                          </div>
                          <div className="glb-builder-stars tabular">
                            <Star size={12} fill="currentColor" />
                            <span>{b.totalStars}</span>
                          </div>
                        </button>
                      ))}
                    </div>

                    <div className="glb-makers-cta">
                      <div className="glb-makers-cta-title">Bạn vừa build công cụ bằng AI?</div>
                      <p className="glb-makers-cta-desc">
                        Chia sẻ dưới dạng Quick Link để đồng đội dùng thử, đánh sao và góp mặt trên bảng vàng tháng này.
                      </p>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ width: '100%', justifyContent: 'center' }}
                        onClick={() => openCreateModal(undefined, 'quicklink')}
                      >
                        Đưa ứng dụng lên bảng xếp hạng <ArrowRight size={13.5} />
                      </button>
                    </div>
                  </aside>
                </div>
              </>
            )}
          </div>
        )}
      </section>

      {/* 5. Clean 2-Stage Open Platform Pathway (Quick Link -> Native Integration) */}
      <section className="gprod-pathway" aria-label="Lộ trình đưa ứng dụng lên My iKame">
        <div className="gprod-pathway-head">
          <div>
            <span className="gprod-pathway-kicker">Nền tảng mở rộng cho mọi iKamer</span>
            <h2 className="gprod-pathway-title">
              Từ công cụ tự build bằng AI đến ứng dụng dùng chung toàn công ty
            </h2>
          </div>
          <p className="gprod-pathway-sub">
            Không giới hạn ở các sản phẩm của team Platform — mọi cá nhân &amp; team đều có thể đóng góp công cụ lên My iKame theo 2 mức tích hợp.
          </p>
        </div>

        <div className="gprod-pathway-grid">
          <article className="gprod-pathway-card">
            <div className="gprod-pathway-top">
              <span className="gprod-stage-badge ready">
                <Link2 size={12} /> Mức 1 · Đang mở ngay
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Quick Link</span>
            </div>
            <h3 className="gprod-pathway-card-title">Đưa lên dạng Quick Link</h3>
            <p className="gprod-pathway-card-desc">
              Làm xong sản phẩm bằng công cụ AI coding? Chỉ cần dán đường dẫn, chọn icon và phạm vi chia sẻ (Riêng tư / Nhóm / Toàn công ty) — đồng nghiệp có thể ghim thẳng lên thanh Topbar để dùng mỗi ngày.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto', paddingTop: 4 }}>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => openCreateModal(undefined, 'quicklink')}
              >
                <Plus size={14} /> Đăng Quick Link ngay
              </button>
            </div>
          </article>

          <article className="gprod-pathway-card native">
            <div className="gprod-pathway-top">
              <span className="gprod-stage-badge native">
                <Layers size={12} /> Mức 2 · Chuẩn iKame App Kit
              </span>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Trải nghiệm Native</span>
            </div>
            <h3 className="gprod-pathway-card-title">Chạy trực tiếp trên My iKame như sản phẩm lõi</h3>
            <p className="gprod-pathway-card-desc">
              Áp dụng bộ tiêu chuẩn đóng gói sẵn của team Platform để ứng dụng chạy liền mạch ngay bên trong My iKame giống như iCheck, iGoal, iWiki — không cần mở tab ngoài.
            </p>
            <div className="gprod-kit-chips">
              <span><Palette size={11.5} /> Design System</span>
              <span><LayoutGrid size={11.5} /> Chuẩn UI/UX</span>
              <span><Code2 size={11.5} /> Codebase mẫu</span>
              <span><ShieldCheck size={11.5} /> SSO &amp; Phân quyền</span>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 'auto', paddingTop: 4 }}>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => setNativeKitOpen(true)}
              >
                Xem bộ tiêu chuẩn phát triển <ArrowRight size={14} />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* 6. Grand Finale: Inspiring iKame Maker Movement */}
      <section className="gprod-inspire" aria-label="Truyền cảm hứng sáng tạo ứng dụng cùng My iKame">
        <div className="gprod-inspire-glow" aria-hidden="true" />

        <div className="gprod-inspire-head">
          <span className="gprod-inspire-kicker">
            <Sparkles size={13} /> Thời đại AI · Kiến tạo cùng My iKame
          </span>
          <h2 className="gprod-inspire-title">
            Mỗi iKamer đều có thể tạo ra một công cụ khiến cả công ty làm việc tốt hơn.
          </h2>
          <p className="gprod-inspire-sub">
            Với các công cụ AI Coding ngày nay, khoảng cách từ một ý tưởng nhỏ trong buổi sáng đến một sản phẩm giúp hàng trăm đồng đội chỉ còn tính bằng vài giờ. Hãy bắt đầu thử nghiệm — ý tưởng tiếp theo trên My iKame có thể mang tên bạn.
          </p>

          <div className="gprod-inspire-actions" style={{ justifyContent: 'center', marginTop: 10 }}>
            <button
              type="button"
              className="gprod-inspire-btn-primary"
              onClick={() => openCreateModal(undefined, 'quicklink')}
            >
              <Rocket size={15} /> Đưa sản phẩm của bạn lên My iKame
            </button>
            <button
              type="button"
              className="gprod-inspire-btn-ghost"
              onClick={() => {
                setScope('leaderboard');
                directoryRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            >
              <Trophy size={14} /> Xem Bảng xếp hạng
            </button>
          </div>
        </div>
      </section>

      {/* Native Standards Modal (iKame App Kit) */}
      <Modal
        open={nativeKitOpen}
        onClose={() => setNativeKitOpen(false)}
        title="Bộ tiêu chuẩn tích hợp Native (iKame App Kit)"
        subtitle="Quy chuẩn đóng gói để mọi cá nhân & team phát triển ứng dụng chạy trực tiếp trên My iKame như iCheck, iGoal, iWiki"
        maxWidth={620}
        footer={
          <>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => {
                setNativeKitOpen(false);
                navigate('/iwiki?article=w-app-kit');
              }}
            >
              <BookOpen size={14} /> Đọc tài liệu trên iWiki
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                setNativeKitOpen(false);
                openCreateModal(undefined, 'native');
              }}
            >
              <Plus size={14} /> Đăng ký ứng dụng chuẩn Native
            </button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="gprod-kit-grid">
            {[
              {
                icon: Palette,
                title: '1. Design System & UI Tokens',
                desc: 'Dùng chung bảng màu Cam iKame + Google Quiet Neutrals, hỗ trợ tự động chế độ Sáng/Tối và bộ component chuẩn (Card, Modal, Table, Pill).',
              },
              {
                icon: LayoutGrid,
                title: '2. Chuẩn trải nghiệm UI/UX',
                desc: 'Đồng bộ bố cục khung trắng bo tròn, điều hướng sidebar theo ngữ cảnh, thông báo Toast nhất quán và tương thích Mobile.',
              },
              {
                icon: Code2,
                title: '3. Codebase & AI Coding Rules',
                desc: 'Template React/TypeScript sẵn cấu hình module, kèm file rules để các công cụ AI coding sinh giao diện đúng chuẩn ngay từ đầu.',
              },
              {
                icon: ShieldCheck,
                title: '4. SSO & Phân quyền HRIS',
                desc: 'Tự động thừa hưởng phiên đăng nhập iKame SSO và phân quyền theo phòng ban/vai trò từ HRIS mà không phải tự xây lại auth.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="gprod-kit-item">
                  <span className="gprod-kit-icon">
                    <Icon size={16} />
                  </span>
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>{item.title}</div>
                    <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5, marginTop: 3 }}>
                      {item.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              padding: '11px 14px',
              borderRadius: 12,
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-subtle)',
              fontSize: 12.5,
              color: 'var(--text-secondary)',
              lineHeight: 1.55,
            }}
          >
            <strong style={{ color: 'var(--text-strong)' }}>Cách bắt đầu nhanh:</strong> Bạn có thể đưa ứng dụng lên dưới dạng <strong>Quick Link</strong> ngay hôm nay để đồng nghiệp dùng thử và đánh sao; khi muốn trải nghiệm Native trực tiếp trên My iKame, chỉ cần áp dụng <strong>iKame App Kit</strong> và gửi duyệt tích hợp.
          </div>
        </div>
      </Modal>

      {/* 6. Create / Edit Custom App Modal — 2-Column Publishing Studio */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingAppId ? 'Chỉnh sửa ứng dụng' : 'Đưa ứng dụng lên My iKame'}
        subtitle="Chia sẻ công cụ bạn hoặc team vừa xây dựng để đồng nghiệp dùng thử, đánh sao và ghim lên Topbar"
        maxWidth={840}
        footer={
          <div className="app-studio-footer">
            <span className="app-studio-foot-hint">
              <Pin size={13} />
              <span>
                {formIntegrationMode === 'native' && !editingAppId
                  ? 'Đăng trước dưới dạng Quick Link & gửi yêu cầu xét duyệt chuẩn Native'
                  : 'Đồng nghiệp có thể ghim thẳng lên thanh Topbar ngay sau khi đăng'}
              </span>
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
                Huỷ
              </button>
              <button
                type="submit"
                form="custom-app-form"
                className="btn btn-primary"
                disabled={!formName.trim()}
              >
                {editingAppId
                  ? 'Lưu thay đổi'
                  : formIntegrationMode === 'native'
                    ? 'Đăng & gửi duyệt Native'
                    : 'Đưa lên My iKame'}
              </button>
            </div>
          </div>
        }
      >
        <form id="custom-app-form" onSubmit={handleSaveCustomApp} className="app-studio-grid">
          {/* LEFT COLUMN: Clean Structured Inputs */}
          <div className="app-studio-main">
            {/* 1. Integration Mode */}
            {!editingAppId && (
              <div className="app-studio-block">
                <label className="field-label">Hình thức đưa lên My iKame</label>
                <div className="app-studio-mode-grid">
                  <button
                    type="button"
                    className={`app-studio-mode-card ${formIntegrationMode === 'quicklink' ? 'active' : ''}`}
                    onClick={() => setFormIntegrationMode('quicklink')}
                  >
                    <div className="app-studio-mode-head">
                      <Link2 size={14} />
                      <span>Quick Link</span>
                      <span className="app-studio-mode-pill">Sẵn sàng ngay</span>
                    </div>
                    <p>Dán link web app để mở nhanh &amp; ghim lên Topbar ngay lập tức.</p>
                  </button>
                  <button
                    type="button"
                    className={`app-studio-mode-card ${formIntegrationMode === 'native' ? 'active' : ''}`}
                    onClick={() => setFormIntegrationMode('native')}
                  >
                    <div className="app-studio-mode-head">
                      <Layers size={14} />
                      <span>Tích hợp Native</span>
                      <span className="app-studio-mode-pill">App Kit</span>
                    </div>
                    <p>Chạy trực tiếp trên My iKame theo bộ chuẩn Design System &amp; SSO.</p>
                  </button>
                </div>

                {formIntegrationMode === 'native' && (
                  <div className="app-studio-native-tip">
                    <span>
                      Áp dụng <strong>iKame App Kit</strong> để đồng bộ giao diện và phân quyền HRIS.
                    </span>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ height: 24, padding: '0 8px', fontSize: 12, color: 'var(--brand-primary-fg)' }}
                      onClick={() => {
                        setModalOpen(false);
                        setNativeKitOpen(true);
                      }}
                    >
                      Xem chuẩn App Kit <ArrowRight size={12} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* 2. Core Identity */}
            <div className="app-studio-block">
              <div className="grid-2" style={{ gap: 12 }}>
                <div>
                  <label className="field-label">Tên ứng dụng *</label>
                  <input
                    className="input"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="VD: iMarket, BI Pulse, QA Helper..."
                  />
                </div>
                <div>
                  <label className="field-label">Đường dẫn (URL) *</label>
                  <input
                    className="input"
                    required
                    value={formUrl}
                    onChange={(e) => setFormUrl(e.target.value)}
                    placeholder="https://app.ikameglobal.com/..."
                  />
                </div>
              </div>

              <div>
                <label className="field-label">Mô tả ngắn</label>
                <textarea
                  className="textarea"
                  rows={2}
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  placeholder="Ứng dụng này giúp giải quyết bài toán gì cho iKamers?"
                />
              </div>

              <div>
                <label className="field-label">
                  Điểm nổi bật / Giá trị mang lại <span style={{ fontWeight: 400, color: 'var(--text-tertiary)' }}>(tuỳ chọn)</span>
                </label>
                <input
                  className="input"
                  value={formImpact}
                  onChange={(e) => setFormImpact(e.target.value)}
                  placeholder="VD: Tiết kiệm 30 phút/tuần · 100% team UA đang dùng"
                />
              </div>
            </div>

            {/* 3. Category */}
            <div className="app-studio-block">
              <label className="field-label" style={{ marginBottom: 0 }}>Danh mục</label>
              <div className="m3-chips">
                {WORKSPACE_APP_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`m3-chip ${formCategory === cat ? 'active' : ''}`}
                    style={{ height: 30, fontSize: 12.5 }}
                    onClick={() => setFormCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* 4. Visibility & Sharing */}
            <div className="app-studio-block">
              <label className="field-label">Phạm vi hiển thị</label>
              <div className="m3-vis-grid">
                {VISIBILITY_OPTIONS.map((opt) => {
                  const active = formVisibility === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={`m3-vis-card ${active ? 'active' : ''}`}
                      onClick={() => setFormVisibility(opt.id)}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: active ? 'var(--brand-primary-fg)' : 'var(--text-strong)', fontWeight: 700, fontSize: 12.5 }}>
                        {opt.icon}
                        <span>{opt.label}</span>
                      </div>
                      <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>{opt.desc}</span>
                    </button>
                  );
                })}
              </div>

              {formVisibility === 'shared' && (
                <div style={{ marginTop: 10, padding: 10, borderRadius: 12, background: 'var(--bg-subtle)', border: '1px solid var(--border-primary)' }}>
                  <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 7 }}>
                    Chọn đồng nghiệp được xem ({formSharedWith.length} người):
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {colleagues.map((p) => {
                      const selected = formSharedWith.includes(p.id);
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => toggleSharedPerson(p.id)}
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: 6,
                            padding: '4px 10px 4px 5px',
                            borderRadius: 'var(--r-full)',
                            border: `1px solid ${selected ? 'var(--brand-primary)' : 'var(--border-primary)'}`,
                            background: selected ? 'var(--brand-primary-subtle)' : 'var(--bg-surface)',
                            color: selected ? 'var(--brand-primary-fg)' : 'var(--text-primary)',
                            fontSize: 12,
                            fontWeight: selected ? 600 : 500,
                          }}
                        >
                          <Avatar person={p} size={20} />
                          <span>{p.name}</span>
                          {selected && <Check size={12} />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: Live App Card Preview + Compact Icon Studio */}
          <div className="app-studio-side">
            <div className="app-studio-preview-wrap">
              <div className="app-studio-side-label">Xem trước trên Kho ứng dụng</div>
              <div className="app-studio-preview-card">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                  <CustomAppGlyph
                    app={{
                      name: formName || 'Ứng dụng mới',
                      iconMode: formIconMode,
                      presetIcon: formPresetIcon,
                      presetColor: formPresetColor,
                      uploadedIconDataUrl: formUploadedIcon,
                    }}
                    size={48}
                  />
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <span className="m3-pin-btn" style={{ pointerEvents: 'none' }}>
                      <Pin size={12} />
                    </span>
                    <span className="m3-star-pill" style={{ pointerEvents: 'none' }}>
                      <Star size={11.5} /> 1
                    </span>
                  </div>
                </div>

                <div>
                  <div className="app-studio-preview-title">
                    {formName.trim() || 'Tên ứng dụng của bạn'}
                  </div>
                  <div className="gapp-card-meta" style={{ marginTop: 2 }}>
                    <span>{formCategory}</span>
                    <span>· {formIntegrationMode === 'native' && !editingAppId ? 'Đề xuất Native' : 'Quick Link'}</span>
                  </div>
                </div>

                {formImpact.trim() && (
                  <div className="app-studio-preview-impact">
                    <Sparkles size={11} />
                    <span>{formImpact.trim()}</span>
                  </div>
                )}

                <p className="app-studio-preview-desc">
                  {formDesc.trim() || 'Mô tả ngắn gọn giá trị ứng dụng sẽ hiển thị tại đây để đồng nghiệp dễ hiểu và dùng thử.'}
                </p>

                <div className="app-studio-preview-foot">
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                    <Avatar person={currentPerson} size={18} />
                    <span style={{ fontSize: 11.5, color: 'var(--text-secondary)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {currentPerson.name}
                    </span>
                  </div>
                  <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--brand-primary-fg)', display: 'inline-flex', alignItems: 'center', gap: 3 }}>
                    Mở <ExternalLink size={11} />
                  </span>
                </div>
              </div>

              {/* Tiny Topbar Pin Preview */}
              <div className="app-studio-topbar-preview">
                <span style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Khi ghim Topbar:</span>
                <span className="app-studio-topbar-chip">
                  <CustomAppGlyph
                    app={{
                      name: formName || 'Ứng dụng mới',
                      iconMode: formIconMode,
                      presetIcon: formPresetIcon,
                      presetColor: formPresetColor,
                      uploadedIconDataUrl: formUploadedIcon,
                    }}
                    size={16}
                  />
                  <span>{formName.trim() || 'Ứng dụng mới'}</span>
                </span>
              </div>
            </div>

            {/* Compact Icon Studio */}
            <div className="app-studio-icon-box">
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span className="app-studio-side-label" style={{ marginBottom: 0, whiteSpace: 'nowrap' }}>Biểu tượng</span>
                <div className="m3-segmented" style={{ padding: 2, flexShrink: 0 }}>
                  <button
                    type="button"
                    className={`m3-seg-btn ${formIconMode === 'preset' ? 'active' : ''}`}
                    style={{ height: 26, fontSize: 11.5, padding: '0 10px', whiteSpace: 'nowrap' }}
                    onClick={() => setFormIconMode('preset')}
                  >
                    Có sẵn
                  </button>
                  <button
                    type="button"
                    className={`m3-seg-btn ${formIconMode === 'upload' ? 'active' : ''}`}
                    style={{ height: 26, fontSize: 11.5, padding: '0 10px', whiteSpace: 'nowrap' }}
                    onClick={() => setFormIconMode('upload')}
                  >
                    <Upload size={11} /> Tải lên
                  </button>
                </div>
              </div>

              {formIconMode === 'preset' ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    {(Object.keys(PRESET_COLORS) as PresetColorKey[]).map((colKey) => (
                      <button
                        key={colKey}
                        type="button"
                        title={PRESET_COLORS[colKey].label}
                        onClick={() => setFormPresetColor(colKey)}
                        className={`app-studio-color-dot ${formPresetColor === colKey ? 'active' : ''}`}
                        style={{ background: PRESET_COLORS[colKey].grad }}
                      />
                    ))}
                  </div>
                  <div className="app-studio-icon-grid">
                    {PRESET_ICONS.map((ic) => (
                      <button
                        key={ic.key}
                        type="button"
                        title={ic.label}
                        onClick={() => setFormPresetIcon(ic.key)}
                        className={`app-studio-icon-btn ${formPresetIcon === ic.key ? 'active' : ''}`}
                      >
                        <CustomAppGlyph
                          app={{
                            name: ic.label,
                            iconMode: 'preset',
                            presetIcon: ic.key,
                            presetColor: formPresetColor,
                          }}
                          size={22}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="app-studio-upload-zone" onClick={() => fileInputRef.current?.click()}>
                  <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleUploadIcon} />
                  {formUploadedIcon ? (
                    <img src={formUploadedIcon} alt="Preview" style={{ width: 44, height: 44, borderRadius: 12, objectFit: 'cover' }} />
                  ) : (
                    <span className="app-studio-upload-ic">
                      <ImagePlus size={18} />
                    </span>
                  )}
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                      {formUploadedIcon ? 'Bấm để đổi logo khác' : 'Chọn file logo của ứng dụng'}
                    </div>
                    <div style={{ fontSize: 11, color: 'var(--text-tertiary)', marginTop: 2 }}>
                      PNG, SVG, JPG hoặc WebP · Tối đa 1.5MB
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
};
