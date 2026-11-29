import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  ExternalLink,
  Globe,
  ImagePlus,
  LayoutGrid,
  Lock,
  Pencil,
  Pin,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  Trophy,
  Upload,
  User,
  Users,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  AI_STARTER_BLUEPRINTS,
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
import { CoreAppsDock } from '../components/CoreAppsDock';
import { Avatar, Modal } from '../components/UI';

type AppsViewMode = 'explore' | 'hub';
type CategoryFilter = 'Tất cả' | WorkspaceAppCategory;
type MyAppsTab = 'all' | 'favorites' | 'shared' | 'mine';

const FIXED_TOPBAR_APP_IDS = new Set(['app-icheck', 'app-igoal', 'app-icom', 'app-iwiki']);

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

  const [viewMode, setViewMode] = useState<AppsViewMode>('explore');
  const [category, setCategory] = useState<CategoryFilter>('Tất cả');
  const [myAppsTab, setMyAppsTab] = useState<MyAppsTab>('all');
  const [query, setQuery] = useState('');

  // Create / Edit Modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingAppId, setEditingAppId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formDesc, setFormDesc] = useState('');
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
    if (searchParams.get('create') === '1') {
      openCreateModal();
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, setSearchParams]);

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

  const officialApps = useMemo<UnifiedApp[]>(() => {
    return OFFICIAL_WORKSPACE_APPS.filter((a) =>
      a.allowedRoles.some((r) => currentPerson.roleKeys.includes(r))
    )
      .filter((a) => matchesFilter({ name: a.name, shortDesc: a.shortDesc, category: a.category }))
      .map((a) => ({
        kind: 'official' as const,
        id: a.id,
        name: a.name,
        shortDesc: a.shortDesc,
        category: a.category,
        starCount: getLiveStarCount(a.id, a.baseStars),
        isStarred: pinnedAppIds.includes(a.id),
        raw: a,
      }));
  }, [currentPerson.roleKeys, category, query, pinnedAppIds, pinnedAppsByPerson]);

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

  // Public Community, AI Maker & Optional Ecosystem Apps (drives both Community Grid & App Hub Leaderboard!)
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

  const openCreateModal = (preset?: Partial<AiStarterBlueprint>) => {
    setEditingAppId(null);
    setFormName(preset?.defaultName ?? '');
    setFormUrl(preset?.defaultUrl ?? 'https://');
    setFormDesc(preset?.defaultDesc ?? '');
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
    };

    if (editingAppId) updateCustomApp(editingAppId, payload);
    else createCustomApp(payload);
    setModalOpen(false);
  };

  const renderAppIcon = (item: UnifiedApp, size = 42) => {
    if (item.kind === 'official') {
      return (
        <span className="m3-logo-tile" style={{ width: size, height: size, borderRadius: Math.round(size * 0.28) }}>
          <OfficialAppGlyph brandId={item.raw.brandId} size={Math.round(size * 0.7)} />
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

  const renderCleanCard = (item: UnifiedApp, showOwnerControls = false) => {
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
      <article key={item.id} className="gapp-card" onClick={() => openAppItem(item)}>
        <div className="gapp-card-head">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
            {renderAppIcon(item, 42)}
            <div style={{ minWidth: 0 }}>
              <div className="gapp-card-name">{item.name}</div>
              <div className="gapp-card-meta">
                <span>{item.category}</span>
                {item.kind === 'custom' && item.raw.builtWithAI && <span className="gapp-ai-tag">AI</span>}
                {showOwnerControls && <span>· {visText}</span>}
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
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

        <p className="gapp-card-desc">{item.shortDesc}</p>

        <div className="gapp-card-foot">
          {showOwnerControls && isCreator ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <button
                type="button"
                className="btn-icon"
                style={{ width: 26, height: 26 }}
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
                style={{ width: 26, height: 26, color: 'var(--error-fg)' }}
                title="Xoá"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteCustomApp(item.id);
                }}
              >
                <Trash2 size={12.5} />
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
              {maker && <Avatar person={maker} size={20} />}
              <span className="gapp-creator">
                {item.kind === 'custom' ? item.raw.createdByName : 'My iKame'}
              </span>
            </div>
          )}

          <span className="gapp-open-link">
            Mở {item.kind === 'official' && item.raw.internalRoute ? <ArrowRight size={12} /> : <ExternalLink size={11} />}
          </span>
        </div>
      </article>
    );
  };

  const colleagues = people.filter((p) => p.id !== currentPerson.id);

  return (
    <div className="gapp-page">
      {/* 1. Ultra-Clean Google Header (Zero Giant Gradient Boxes) */}
      <header className="gapp-header">
        <div>
          <h1 className="gapp-title">
            {viewMode === 'hub' ? 'App Hub' : 'Tất cả ứng dụng'}
          </h1>
          <p className="gapp-sub">
            {viewMode === 'hub'
              ? 'Bảng xếp hạng ứng dụng sáng tạo & tiện ích cộng đồng được iKamers yêu thích nhất'
              : 'Khám phá hệ sinh thái My iKame, ghim Quick Link lên Topbar và tự tạo ứng dụng AI cho team'}
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <div className="m3-segmented" role="tablist" aria-label="Chế độ xem">
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'explore'}
              className={`m3-seg-btn ${viewMode === 'explore' ? 'active' : ''}`}
              onClick={() => setViewMode('explore')}
            >
              <LayoutGrid size={14} /> Khám phá
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={viewMode === 'hub'}
              className={`m3-seg-btn ${viewMode === 'hub' ? 'active' : ''}`}
              onClick={() => setViewMode('hub')}
            >
              <Trophy size={14} /> App Hub
            </button>
          </div>

          <button type="button" className="gp-btn-primary" style={{ height: 38, padding: '0 16px', fontSize: 13 }} onClick={() => openCreateModal()}>
            <Plus size={15} /> Tạo ứng dụng
          </button>
        </div>
      </header>

      {/* 2. EXPLORE MODE */}
      {viewMode === 'explore' ? (
        <>
          {/* 2A. Core Ecosystem Apps — Identical Silky Pure-GPU Expanding Dock as /support! */}
          <section className="gapp-core-section">
            <div className="gapp-sec-head" style={{ justifyContent: 'center', textAlign: 'center', marginBottom: 4 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)', letterSpacing: '0.03em', textTransform: 'uppercase' }}>
                Hệ sinh thái lõi My iKame
              </span>
            </div>
            <CoreAppsDock />
          </section>

          {/* 2B. Clean Search & Category Filter Row */}
          <div className="m3-toolbar">
            <div className="m3-chips" role="tablist" aria-label="Lọc danh mục">
              {(['Tất cả', ...WORKSPACE_APP_CATEGORIES] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`m3-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {category === cat && <Check size={12} />}
                  <span>{cat}</span>
                </button>
              ))}
            </div>

            <div className="m3-search-wrap">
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
                className="m3-search-input"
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
                    right: 10,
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

          {/* 2C. Ứng dụng của tôi (3 Clean Filters: Được yêu thích · Được chia sẻ · Của tôi) */}
          <section className="gapp-section">
            <div className="gapp-sec-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <h2 className="gapp-sec-title">Ứng dụng của tôi</h2>
                <div className="gapp-mini-tabs" role="tablist" aria-label="Bộ lọc Ứng dụng của tôi">
                  {(
                    [
                      { id: 'all', label: `Tất cả (${myAllApps.length})` },
                      { id: 'favorites', label: `Yêu thích (${myFavoriteApps.length})`, icon: <Star size={11.5} /> },
                      { id: 'shared', label: `Được chia sẻ (${sharedWithMeApps.length})`, icon: <Users size={11.5} /> },
                      { id: 'mine', label: `Của tôi (${myCreatedApps.length})`, icon: <User size={11.5} /> },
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
              </div>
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
              <div className="gapp-grid">
                {displayedMyApps.map((item) =>
                  renderCleanCard(item, item.kind === 'custom' && item.raw.createdBy === currentPerson.id)
                )}
              </div>
            )}
          </section>

          {/* 2D. Sáng tạo từ iKamers & Ứng dụng mở rộng */}
          <section className="gapp-section">
            <div className="gapp-sec-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 className="gapp-sec-title">Khám phá từ iKamers & Mở rộng</h2>
                <span className="tab-count">{communityPublicApps.length}</span>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ color: 'var(--brand-primary-fg)' }}
                onClick={() => setViewMode('hub')}
              >
                Xem Bảng xếp hạng <ArrowRight size={13} />
              </button>
            </div>

            {communityPublicApps.length === 0 ? (
              <div className="gapp-empty">Không tìm thấy ứng dụng phù hợp với "{query}".</div>
            ) : (
              <div className="gapp-grid">
                {communityPublicApps.map((item) => renderCleanCard(item, false))}
              </div>
            )}
          </section>

          {/* 2E. Whisper-Clean Minimal AI Creation Strip (Zero Gradient!) */}
          <section className="gapp-maker-strip">
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontWeight: 700, color: 'var(--text-strong)' }}>
                Tạo ứng dụng AI của riêng bạn cho đồng đội
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
                Đóng gói Gemini Gem, Dashboard hay mini-app Vibe Coding và xuất bản lên App Hub.
              </div>
            </div>
            <button type="button" className="gp-btn-outline" onClick={() => openCreateModal()}>
              <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> Bắt đầu từ mẫu AI
            </button>
          </section>
        </>
      ) : (
        /* 3. APP HUB LEADERBOARD MODE — Pure Google Play Top Charts Cleanliness (Zero Gradients!) */
        <section className="gapp-section" style={{ gap: 22 }}>
          <div className="m3-toolbar">
            <div className="m3-chips" role="tablist" aria-label="Danh mục xếp hạng">
              {(['Tất cả', ...WORKSPACE_APP_CATEGORIES] as CategoryFilter[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={category === cat}
                  className={`m3-chip ${category === cat ? 'active' : ''}`}
                  onClick={() => setCategory(cat)}
                >
                  {category === cat && <Check size={12} />}
                  <span>{cat}</span>
                </button>
              ))}
            </div>

            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
              Xếp hạng ứng dụng cộng đồng & AI (không tính app lõi bắt buộc)
            </span>
          </div>

          {communityPublicApps.length === 0 ? (
            <div className="gapp-empty">Chưa có ứng dụng cộng đồng nào trong danh mục này.</div>
          ) : (
            <>
              {/* Clean Minimalist Top 3 Row — Pure White, Zero Gaudy Gold/Bronze Gradients */}
              <div className="ghub-top3">
                {communityPublicApps.slice(0, 3).map((item, idx) => {
                  const rank = idx + 1;
                  const maker = item.kind === 'custom' ? peopleMap.get(item.raw.createdBy) : undefined;
                  return (
                    <article
                      key={item.id}
                      className={`ghub-top-card ${rank === 1 ? 'is-first' : ''}`}
                      onClick={() => openAppItem(item)}
                    >
                      <div className="ghub-top-head">
                        <span className={`ghub-rank-pill ${rank === 1 ? 'first' : ''}`}>#{rank}</span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                          {renderPinControl(item)}
                          <button
                            type="button"
                            className={`m3-star-pill ${item.isStarred ? 'starred' : ''}`}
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

                      <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
                        {renderAppIcon(item, 48)}
                        <div style={{ minWidth: 0 }}>
                          <div className="gapp-card-name" style={{ fontSize: 16 }}>{item.name}</div>
                          <div className="gapp-card-meta">
                            <span>{item.category}</span>
                            {item.kind === 'custom' && item.raw.builtWithAI && <span className="gapp-ai-tag">AI</span>}
                          </div>
                        </div>
                      </div>

                      <p className="gapp-card-desc">{item.shortDesc}</p>

                      <div className="gapp-card-foot">
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, minWidth: 0 }}>
                          {maker && <Avatar person={maker} size={20} />}
                          <span className="gapp-creator">
                            {item.kind === 'custom' ? item.raw.createdByName : 'My iKame'}
                          </span>
                        </div>
                        <span className="gapp-open-link">
                          Mở <ExternalLink size={11} />
                        </span>
                      </div>
                    </article>
                  );
                })}
              </div>

              {/* Clean Google Play Style Ranked Table (#4+) */}
              {communityPublicApps.length > 3 && (
                <div className="ghub-list">
                  {communityPublicApps.slice(3).map((item, i) => {
                    const rank = i + 4;
                    const maker = item.kind === 'custom' ? peopleMap.get(item.raw.createdBy) : undefined;
                    return (
                      <div key={item.id} className="ghub-row" onClick={() => openAppItem(item)}>
                        <span className="ghub-row-rank tabular">{rank}</span>
                        {renderAppIcon(item, 40)}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                            <span className="gapp-card-name">{item.name}</span>
                            <span className="gapp-card-meta">· {item.category}</span>
                            {item.kind === 'custom' && item.raw.builtWithAI && <span className="gapp-ai-tag">AI</span>}
                          </div>
                          <div className="ghub-row-sub">
                            {item.shortDesc}
                            {maker ? ` · ${maker.name}` : ''}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                          {renderPinControl(item)}
                          <button
                            type="button"
                            className={`m3-star-pill ${item.isStarred ? 'starred' : ''}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              togglePinApp(item.id, item.name);
                            }}
                          >
                            <Star size={12} fill={item.isStarred ? 'currentColor' : 'none'} />
                            <span>{item.starCount}</span>
                          </button>
                          <span className="gapp-open-link" style={{ marginLeft: 4 }}>Mở</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          )}
        </section>
      )}

      {/* 4. Create / Edit Custom App Modal (includes clean 1-click AI Starter Templates inside!) */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingAppId ? 'Chỉnh sửa ứng dụng' : 'Tạo ứng dụng mới'}
        subtitle="Thêm Quick Link riêng, chia sẻ cho đồng đội hoặc xuất bản Public lên App Hub"
        maxWidth={560}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setModalOpen(false)}>
              Huỷ
            </button>
            <button
              type="submit"
              form="custom-app-form"
              className="btn btn-primary"
              disabled={!formName.trim()}
            >
              {editingAppId ? 'Lưu thay đổi' : 'Tạo ứng dụng'}
            </button>
          </>
        }
      >
        <form id="custom-app-form" onSubmit={handleSaveCustomApp} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Quick 1-click AI Starter Chips (only when creating new) */}
          {!editingAppId && (
            <div>
              <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', marginBottom: 6 }}>
                Gợi ý mẫu nhanh:
              </div>
              <div className="m3-chips">
                {AI_STARTER_BLUEPRINTS.map((bp) => (
                  <button
                    key={bp.id}
                    type="button"
                    className="m3-chip"
                    style={{ height: 28, fontSize: 12 }}
                    onClick={() => {
                      setFormName(bp.defaultName);
                      setFormUrl(bp.defaultUrl);
                      setFormDesc(bp.defaultDesc);
                      setFormCategory(bp.category);
                      setFormPresetIcon(bp.presetIcon);
                      setFormPresetColor(bp.presetColor);
                      setFormBuiltWithAI(bp.builtWithAI);
                    }}
                  >
                    <Sparkles size={11} style={{ color: 'var(--ikame-orange)' }} />
                    {bp.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Clean Live Preview */}
          <div
            style={{
              padding: '12px 14px',
              borderRadius: 14,
              background: 'var(--bg-subtle)',
              border: '1px solid var(--border-primary)',
              display: 'flex',
              alignItems: 'center',
              gap: 12,
            }}
          >
            <CustomAppGlyph
              app={{
                name: formName || 'Ứng dụng mới',
                iconMode: formIconMode,
                presetIcon: formPresetIcon,
                presetColor: formPresetColor,
                uploadedIconDataUrl: formUploadedIcon,
              }}
              size={44}
            />
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)' }}>
                  {formName.trim() || 'Tên ứng dụng của bạn'}
                </span>
                <span className="gapp-card-meta">· {formCategory}</span>
                {formBuiltWithAI && <span className="gapp-ai-tag">AI</span>}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', marginTop: 2 }}>
                {formDesc.trim() || 'Mô tả ngắn gọn về ứng dụng...'}
              </div>
            </div>
          </div>

          <div className="grid-2" style={{ gap: 10 }}>
            <div>
              <label className="field-label">Tên ứng dụng *</label>
              <input
                className="input"
                required
                value={formName}
                onChange={(e) => setFormName(e.target.value)}
                placeholder="VD: Trợ lý AI Review PRD"
              />
            </div>
            <div>
              <label className="field-label">Đường dẫn (URL) *</label>
              <input
                className="input"
                required
                value={formUrl}
                onChange={(e) => setFormUrl(e.target.value)}
                placeholder="https://..."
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
              placeholder="Ứng dụng này giúp giải quyết việc gì?"
            />
          </div>

          {/* Icon Selector: Preset OR Upload */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
              <label className="field-label" style={{ marginBottom: 0 }}>Biểu tượng (Icon)</label>
              <div className="m3-segmented" style={{ padding: 2 }}>
                <button
                  type="button"
                  className={`m3-seg-btn ${formIconMode === 'preset' ? 'active' : ''}`}
                  style={{ height: 26, fontSize: 11.5, padding: '0 10px' }}
                  onClick={() => setFormIconMode('preset')}
                >
                  Icon có sẵn
                </button>
                <button
                  type="button"
                  className={`m3-seg-btn ${formIconMode === 'upload' ? 'active' : ''}`}
                  style={{ height: 26, fontSize: 11.5, padding: '0 10px' }}
                  onClick={() => setFormIconMode('upload')}
                >
                  <Upload size={11} /> Tải ảnh lên
                </button>
              </div>
            </div>

            {formIconMode === 'preset' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  {(Object.keys(PRESET_COLORS) as PresetColorKey[]).map((colKey) => (
                    <button
                      key={colKey}
                      type="button"
                      title={PRESET_COLORS[colKey].label}
                      onClick={() => setFormPresetColor(colKey)}
                      style={{
                        width: 24,
                        height: 24,
                        borderRadius: 'var(--r-full)',
                        background: PRESET_COLORS[colKey].grad,
                        border: formPresetColor === colKey ? '2.5px solid var(--text-strong)' : '2px solid transparent',
                        padding: 0,
                      }}
                    />
                  ))}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(6, 1fr)', gap: 6 }}>
                  {PRESET_ICONS.map((ic) => (
                    <button
                      key={ic.key}
                      type="button"
                      title={ic.label}
                      onClick={() => setFormPresetIcon(ic.key)}
                      style={{
                        height: 38,
                        borderRadius: 10,
                        border: `1.5px solid ${formPresetIcon === ic.key ? 'var(--brand-primary)' : 'var(--border-primary)'}`,
                        background: formPresetIcon === ic.key ? 'var(--brand-primary-subtle)' : 'var(--bg-subtle)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <CustomAppGlyph
                        app={{
                          name: ic.label,
                          iconMode: 'preset',
                          presetIcon: ic.key,
                          presetColor: formPresetColor,
                        }}
                        size={24}
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div
                style={{
                  padding: 12,
                  borderRadius: 12,
                  border: '1.5px dashed var(--border-strong)',
                  background: 'var(--bg-subtle)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  {formUploadedIcon ? (
                    <img src={formUploadedIcon} alt="Preview" style={{ width: 40, height: 40, borderRadius: 10, objectFit: 'cover' }} />
                  ) : (
                    <span style={{ width: 40, height: 40, borderRadius: 10, background: 'var(--bg-surface)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-tertiary)' }}>
                      <ImagePlus size={18} />
                    </span>
                  )}
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    {formUploadedIcon ? 'Đã tải ảnh icon lên' : 'PNG, JPG, SVG hoặc WebP (tối đa 1.5MB)'}
                  </div>
                </div>
                <input ref={fileInputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleUploadIcon} />
                <button type="button" className="btn btn-secondary btn-sm" onClick={() => fileInputRef.current?.click()}>
                  {formUploadedIcon ? 'Đổi ảnh' : 'Chọn ảnh'}
                </button>
              </div>
            )}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <div>
              <label className="field-label">Danh mục</label>
              <div className="m3-chips">
                {WORKSPACE_APP_CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`m3-chip ${formCategory === cat ? 'active' : ''}`}
                    style={{ height: 28, fontSize: 12 }}
                    onClick={() => setFormCategory(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFormBuiltWithAI((v) => !v)}
              className={`m3-chip ${formBuiltWithAI ? 'active' : ''}`}
              style={{ height: 30, fontSize: 12, marginTop: 18 }}
            >
              <Sparkles size={12} /> Ứng dụng AI {formBuiltWithAI && <Check size={12} />}
            </button>
          </div>

          {/* Visibility */}
          <div>
            <label className="field-label">Chế độ hiển thị</label>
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
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: active ? 'var(--brand-primary-fg)' : 'var(--text-strong)', fontWeight: 700, fontSize: 13 }}>
                      {opt.icon}
                      <span>{opt.label}</span>
                    </div>
                    <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{opt.desc}</span>
                  </button>
                );
              })}
            </div>

            {formVisibility === 'shared' && (
              <div style={{ marginTop: 10, padding: 10, borderRadius: 12, background: 'var(--bg-subtle)', border: '1px solid var(--border-primary)' }}>
                <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 7 }}>
                  Chọn người được xem ({formSharedWith.length} người):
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
        </form>
      </Modal>
    </div>
  );
};
