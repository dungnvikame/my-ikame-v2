import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  ChevronsUpDown,
  ExternalLink,
  Layers,
  MessageSquare,
  Pin,
  ShieldCheck,
  Ticket,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CORE_PRODUCT_ORDER,
  PRODUCT_DETAIL_CATALOG,
  PRODUCT_EXPERIENCE_PROFILES,
  ProductBrandId,
} from '../lib/productCatalog';
import {
  OFFICIAL_WORKSPACE_APPS,
  OfficialAppGlyph,
  toLaunchableInternalApp,
} from '../lib/workspaceApps';
import { PRODUCT_MEDIA } from '../lib/productScreenshots';
import { ProductStageVisual } from '../components/ProductVisuals';

const FIXED_TOPBAR_APP_IDS = new Set(['app-icheck', 'app-igoal', 'app-icom', 'app-iwiki']);

export const ProductDetailPage: React.FC = () => {
  const { brandId } = useParams();
  const navigate = useNavigate();
  const {
    launchApp,
    openAiWithPrompt,
    topbarPinnedIds,
    maxTopbarPins,
    toggleTopbarPin,
  } = useApp();

  const resolvedId: ProductBrandId =
    brandId && brandId in PRODUCT_DETAIL_CATALOG
      ? (brandId as ProductBrandId)
      : 'icheck';

  const spec = PRODUCT_DETAIL_CATALOG[resolvedId];
  const profile = PRODUCT_EXPERIENCE_PROFILES[resolvedId];
  const media = PRODUCT_MEDIA[resolvedId];
  const officialMeta = OFFICIAL_WORKSPACE_APPS.find((a) => a.brandId === resolvedId);

  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [expandedFaqs, setExpandedFaqs] = useState<number[]>([0]);
  const [activeAnchor, setActiveAnchor] = useState<string>(profile.anchors[0]?.id || 'sec-stage');

  useEffect(() => {
    setActiveTabIdx(0);
    setExpandedFaqs([0]);
    setActiveAnchor(profile.anchors[0]?.id || 'sec-stage');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [resolvedId, profile.anchors]);

  // Scroll-spy for Google's Floating Sticky Pill Anchor Bar
  useEffect(() => {
    const ids = profile.anchors.map((a) => a.id);
    const els = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveAnchor(visible[0].target.id);
        }
      },
      { rootMargin: '-18% 0px -62% 0px', threshold: 0.01 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [resolvedId, profile.anchors]);

  const scrollToSection = (id: string) => {
    setActiveAnchor(id);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const activeTab = spec.tabs[activeTabIdx] || spec.tabs[0];
  const isFixedTopbar = FIXED_TOPBAR_APP_IDS.has(spec.appId);
  const isPinnedTopbar = topbarPinnedIds.includes(spec.appId);
  const allFaqsExpanded = expandedFaqs.length === spec.faqs.length;

  const toggleFaq = (idx: number) => {
    setExpandedFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  const toggleAllFaqs = () => {
    setExpandedFaqs(allFaqsExpanded ? [] : spec.faqs.map((_, i) => i));
  };

  const handleOpenProduct = () => {
    if (spec.internalRoute) {
      navigate(spec.internalRoute);
      return;
    }
    launchApp(
      toLaunchableInternalApp({
        id: spec.appId,
        name: spec.name,
        shortDesc: spec.heroSubtitle,
        url: spec.ssoUrl,
        category: officialMeta?.category || 'Công việc',
      })
    );
  };

  const handleOpenSlackSupport = () => {
    launchApp(
      toLaunchableInternalApp({
        id: `slack-support-${spec.brandId}`,
        name: `Slack ${spec.slackChannel}`,
        shortDesc: `Kênh hỗ trợ trực tiếp cho ${spec.name} (${spec.supportTeam})`,
        url: spec.slackUrl,
        category: 'Vận hành',
      })
    );
  };

  const handleOpenSupportTicket = () => {
    launchApp(
      toLaunchableInternalApp({
        id: `ticket-${spec.brandId}`,
        name: `Tạo ticket hỗ trợ ${spec.name}`,
        shortDesc: `Gửi yêu cầu xử lý kỹ thuật / phân quyền trên ITPlatform`,
        url: spec.ticketUrl,
        category: 'Vận hành',
      })
    );
  };

  const handleClosingSecondary = () => {
    if (spec.closingSecondaryRoute) {
      navigate(spec.closingSecondaryRoute);
      return;
    }
    openAiWithPrompt(spec.aiPrompt);
  };

  const benefitIcons = [Zap, Layers, ShieldCheck];

  const renderHeroActions = (centered = false) => (
    <div className={`gp-hero-actions ${centered ? 'centered' : ''}`}>
      <button type="button" className="gp-btn-primary" onClick={handleOpenProduct}>
        Mở {spec.name} {spec.internalRoute ? <ArrowRight size={15} /> : <ExternalLink size={14} />}
      </button>
      <button
        type="button"
        className="gp-btn-outline"
        onClick={() => openAiWithPrompt(spec.aiPrompt)}
      >
        Hỏi AI về {spec.name}
      </button>
      {!isFixedTopbar && (
        <button
          type="button"
          className={`gp-btn-ghost-pin ${isPinnedTopbar ? 'pinned' : ''}`}
          title={
            isPinnedTopbar
              ? 'Đang ghim trên thanh Topbar · Bấm để gỡ'
              : `Ghim lên thanh Topbar (${topbarPinnedIds.length}/${maxTopbarPins})`
          }
          onClick={() => toggleTopbarPin(spec.appId, spec.name)}
        >
          <Pin size={14} fill={isPinnedTopbar ? 'currentColor' : 'none'} />
          <span>{isPinnedTopbar ? 'Đã ghim' : 'Ghim Topbar'}</span>
        </button>
      )}
    </div>
  );

  // Floating Google Pill Section Anchor Bar
  const renderFloatingAnchorBar = () => (
    <div className="gp-anchor-sticky-wrap">
      <nav className="gp-anchor-pill" aria-label={`Các mục trên trang ${spec.name}`}>
        {profile.anchors.map((a) => (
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

  // Section A: Full-Width Real Screenshot / Interactive Showcase Stage
  const renderVisualHeroStage = () => (
    <section id="sec-stage" className="gp-section gp-anchor-target">
      <div className="gp-section-head">
        <h2 className="gp-heading-center">{profile.stageHeading}</h2>
        <p className="gp-section-sub">{profile.stageSub}</p>
      </div>
      <div className={`gp-shot-stage tint-${profile.tint}`}>
        <div className="gp-browser-frame">
          <div className="gp-browser-chrome" aria-hidden="true">
            <span />
            <span />
            <span />
            <div className="gp-browser-url">{spec.name} · My iKame Workspace</div>
          </div>
          <img
            src={media.heroImage}
            alt={media.heroCaption}
            className="gp-browser-img"
          />
        </div>
      </div>
    </section>
  );

  // Section A2: Interactive Live Demo Stage (for iGoal 6-step, iWiki AI/Themes, HRIS Privacy, iNews Tabs, iCheck Presence)
  const renderInteractiveStageSection = () => (
    <section id="sec-stage" className="gp-section gp-anchor-target">
      <div className="gp-section-head">
        <h2 className="gp-heading-center">{profile.stageHeading}</h2>
        <p className="gp-section-sub">{profile.stageSub}</p>
      </div>
      <div className={`gp-wide-stage tint-${profile.tint}`}>
        <ProductStageVisual spec={spec} />
      </div>
    </section>
  );

  // Section B: Visual-First 2-Up Bento (Real Screenshot on Top, Ultra-Concise Copy Below!)
  const renderVisualBentoSection = (asymmetric = false) => (
    <section id="sec-bento" className="gp-section gp-anchor-target">
      <div className="gp-section-head">
        <h2 className="gp-heading-center">{spec.spotlightTitle}</h2>
      </div>

      <div className={`gp-bento-2 ${asymmetric ? 'asymmetric' : ''}`}>
        {profile.bentoCards.map((card, idx) => (
          <article
            key={card.title}
            className={`gp-bento-visual-card ${idx === 0 ? `tint-${profile.tint}` : 'plain'}`}
          >
            <div className="gp-bento-shot-wrap">
              <img
                src={media.bentoImages[idx]}
                alt={card.title}
                className="gp-bento-shot-img"
                loading="lazy"
              />
            </div>
            <div className="gp-bento-copy">
              <span className="gp-bento-kicker">{card.label}</span>
              <h3 className="gp-bento-title">{card.title}</h3>
              <p className="gp-bento-desc">{card.desc}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );

  // Section C: Interactive Vertical Tabs + Real Switching App Screenshot (Google Docs Signature!)
  const renderVisualAccordionTabsSection = () => (
    <section id="sec-tabs" className="gp-section gp-anchor-target">
      <div className="gp-section-head">
        <h2 className="gp-heading-center">{spec.tabsHeading}</h2>
      </div>

      <div className="gp-tabs-grid visual">
        <div className="gp-tab-rail" role="tablist" aria-label={`Tính năng ${spec.name}`}>
          {spec.tabs.map((tab, idx) => {
            const active = idx === activeTabIdx;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                className={`gp-tab-btn ${active ? 'active' : ''}`}
                onClick={() => setActiveTabIdx(idx)}
              >
                <div className="gp-tab-label">{tab.title}</div>
                {active && <p className="gp-tab-copy">{tab.desc}</p>}
              </button>
            );
          })}
        </div>

        <div className={`gp-tab-shot-stage tint-${profile.tint}`} key={activeTab.id}>
          <div className="gp-browser-frame compact">
            <img
              src={media.tabImages[activeTabIdx] || media.heroImage}
              alt={activeTab.title}
              className="gp-browser-img"
            />
          </div>
        </div>
      </div>
    </section>
  );

  // Section D: 3-Step Numbered Horizontal Journey Strip
  const renderWorkflowStripSection = () => (
    <section id="sec-flow" className="gp-section gp-anchor-target">
      <div className="gp-section-head">
        <h2 className="gp-heading-center">{profile.workflowHeading || spec.tabsHeading}</h2>
      </div>

      <div className="gp-flow-strip">
        {profile.workflowSteps.map((step) => (
          <div key={step.num} className="gp-flow-step">
            <span className="gp-flow-num tabular">{step.num}</span>
            <h3 className="gp-flow-title">{step.title}</h3>
            <p className="gp-flow-desc">{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );

  // Section E: Open 3-Column Typographic Pillars
  const renderOpenPillarsSection = () => (
    <section id="sec-pillars" className="gp-section gp-anchor-target">
      <div className="gp-section-head">
        <h2 className="gp-heading-center">{spec.productivityHeading}</h2>
      </div>

      <div className="gp-open-cols">
        {spec.productivityCards.map((card, idx) => {
          const Icon = benefitIcons[idx % benefitIcons.length];
          return (
            <div key={card.title} className="gp-open-col">
              <span className="gp-open-icon">
                <Icon size={20} />
              </span>
              <h3>{card.title}</h3>
              <p>{card.desc}</p>
            </div>
          );
        })}
      </div>
    </section>
  );

  return (
    <div className="gp-page">
      {/* 1. Whisper-Clean Product Switcher Bar */}
      <nav className="gp-topbar-nav" aria-label="Điều hướng sản phẩm lõi My iKame">
        <Link to="/apps" className="gp-back-link">
          <ArrowLeft size={15} />
          <span>Tất cả ứng dụng</span>
        </Link>

        <div className="gp-switcher-strip">
          {CORE_PRODUCT_ORDER.map((id) => {
            const item = PRODUCT_DETAIL_CATALOG[id];
            const active = id === resolvedId;
            return (
              <Link
                key={id}
                to={`/product/${id}`}
                className={`gp-switch-pill ${active ? 'active' : ''}`}
              >
                <OfficialAppGlyph brandId={id} size={15} />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* 2. Distinct Visual-First Hero per Google Archetype */}
      {profile.archetype === 'chrome' && (
        <section className="gp-hero-centered">
          <OfficialAppGlyph brandId={spec.brandId} size={56} />
          <h1 className="gp-hero-title centered">{spec.heroTitle}</h1>
          <p className="gp-hero-sub centered">{spec.heroSubtitle}</p>
          {renderHeroActions(true)}
          <div className={`gp-hero-showcase-frame tint-${profile.tint}`}>
            <div className="gp-browser-frame">
              <div className="gp-browser-chrome" aria-hidden="true">
                <span />
                <span />
                <span />
                <div className="gp-browser-url">{spec.name} · My iKame</div>
              </div>
              <img
                src={media.heroImage}
                alt={media.heroCaption}
                className="gp-browser-img"
              />
            </div>
          </div>
        </section>
      )}

      {profile.archetype === 'docs' && (
        <section className="gp-hero">
          <div className="gp-hero-copy">
            <div className="gp-product-lockup">
              <OfficialAppGlyph brandId={spec.brandId} size={34} />
              <span>{spec.name}</span>
            </div>
            <h1 className="gp-hero-title">{spec.heroTitle}</h1>
            <p className="gp-hero-sub">{spec.heroSubtitle}</p>
            {renderHeroActions(false)}
          </div>
          <div className={`gp-hero-split-shot tint-${profile.tint}`}>
            <div className="gp-browser-frame compact">
              <img
                src={media.heroImage}
                alt={media.heroCaption}
                className="gp-browser-img"
              />
            </div>
          </div>
        </section>
      )}

      {profile.archetype === 'gmail' && (
        <section className="gp-hero">
          <div className="gp-hero-copy">
            <div className="gp-product-lockup">
              <OfficialAppGlyph brandId={spec.brandId} size={34} />
              <span>{spec.name}</span>
            </div>
            <h1 className="gp-hero-title">{spec.heroTitle}</h1>
            <p className="gp-hero-sub">{spec.heroSubtitle}</p>
            {renderHeroActions(false)}
            <div className="gp-inline-stats-row">
              {spec.heroMetrics.map((m) => (
                <div key={m.label}>
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className={`gp-hero-split-shot tint-${profile.tint}`}>
            <div className="gp-browser-frame compact">
              <img
                src={media.heroImage}
                alt={media.heroCaption}
                className="gp-browser-img"
              />
            </div>
          </div>
        </section>
      )}

      {/* 3. Signature Google Floating Sticky Pill Anchor Bar */}
      {renderFloatingAnchorBar()}

      {/* 4. Varied, Visual-First Section Cadence per Archetype */}
      {profile.archetype === 'chrome' && (
        <>
          {resolvedId === 'icheck' || resolvedId === 'iwiki' || resolvedId === 'hris'
            ? renderInteractiveStageSection()
            : renderVisualHeroStage()}
          {renderVisualBentoSection(false)}
          {renderWorkflowStripSection()}
          {renderOpenPillarsSection()}
        </>
      )}

      {profile.archetype === 'docs' && (
        <>
          {resolvedId === 'igoal' ? renderInteractiveStageSection() : renderVisualHeroStage()}
          {renderVisualAccordionTabsSection()}
          {renderVisualBentoSection(true)}
          {renderOpenPillarsSection()}
        </>
      )}

      {profile.archetype === 'gmail' && (
        <>
          {renderVisualBentoSection(true)}
          {resolvedId === 'icom' ? renderInteractiveStageSection() : renderVisualAccordionTabsSection()}
          {renderWorkflowStripSection()}
        </>
      )}

      {/* 5. Google Workspace 2-Column FAQ + Support Cards Rail */}
      <section id="sec-faq" className="gp-section gp-anchor-target">
        <div className="gp-section-head">
          <h2 className="gp-heading-center">Bạn muốn tìm hiểu về {spec.name}?</h2>
          <p className="gp-faq-sub">Hãy xem phần Câu hỏi thường gặp để tìm hiểu thêm.</p>
        </div>

        <div className="gp-faq-layout">
          <div className="gp-faq-col">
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
              {spec.faqs.map((faq, idx) => {
                const open = expandedFaqs.includes(idx);
                return (
                  <div key={faq.q} className="gp-faq-item">
                    <button
                      type="button"
                      className="gp-faq-trigger"
                      aria-expanded={open}
                      onClick={() => toggleFaq(idx)}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        size={18}
                        className={`gp-faq-chevron ${open ? 'open' : ''}`}
                      />
                    </button>
                    {open && <div className="gp-faq-answer">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="gp-help-rail" aria-label={`Hỗ trợ cho ${spec.name}`}>
            <div className="gp-help-card">
              <h3 className="gp-help-title">Bạn cần được trợ giúp thêm?</h3>
              <p className="gp-help-desc">
                Duyệt xem hướng dẫn từng bước, quy định và mẹo sử dụng hiệu quả cho {spec.name}.
              </p>
              <Link to={spec.guidelineRoute} className="gp-help-btn">
                Guideline {spec.name}
              </Link>
            </div>

            <div className="gp-help-card">
              <h3 className="gp-help-title">Gửi yêu cầu hỗ trợ</h3>
              <p className="gp-help-desc">
                Liên hệ trực tiếp đội ngũ {spec.supportTeam} qua kênh Slack hoặc gửi ticket hỗ trợ kỹ thuật.
              </p>
              <div className="gp-help-actions">
                <button
                  type="button"
                  className="gp-help-btn"
                  onClick={handleOpenSlackSupport}
                >
                  <MessageSquare size={13.5} />
                  <span>Slack {spec.slackChannel}</span>
                </button>
                <button
                  type="button"
                  className="gp-help-btn"
                  onClick={handleOpenSupportTicket}
                >
                  <Ticket size={13.5} />
                  <span>Tạo ticket hỗ trợ</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 6. Role-Specific Closing CTA (Google Calendar Signature Rhythm) */}
      <section className="gp-closing-clean">
        <OfficialAppGlyph brandId={spec.brandId} size={52} />
        <h2 className="gp-closing-title">{spec.closingHeadline}</h2>
        <div className="gp-closing-actions">
          <button type="button" className="gp-btn-primary" onClick={handleOpenProduct}>
            {spec.closingPrimaryLabel}{' '}
            {spec.internalRoute ? <ArrowRight size={15} /> : <ExternalLink size={14} />}
          </button>
          <button
            type="button"
            className="gp-btn-outline gp-closing-secondary"
            onClick={handleClosingSecondary}
          >
            {spec.closingSecondaryLabel}
          </button>
        </div>
      </section>
    </div>
  );
};
