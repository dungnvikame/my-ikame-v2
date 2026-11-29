import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  Layers,
  Pin,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  CORE_PRODUCT_ORDER,
  PRODUCT_DETAIL_CATALOG,
  ProductBrandId,
} from '../lib/productCatalog';
import {
  OFFICIAL_WORKSPACE_APPS,
  OfficialAppGlyph,
  toLaunchableInternalApp,
} from '../lib/workspaceApps';

const FIXED_TOPBAR_APP_IDS = new Set(['app-icheck', 'app-igoal', 'app-icom', 'app-iwiki']);

/**
 * Clean, Architectural Product Hero Illustrations (Google Workspace Calendar aesthetic:
 * pure #FFFFFF floating UI on serene #F8F9FA canvas — ZERO gaudy gradients!)
 */
const ProductHeroIllustration: React.FC<{ brandId: ProductBrandId }> = ({ brandId }) => {
  if (brandId === 'icheck') {
    return (
      <div className="gp-mock-frame">
        <div className="gp-mock-header">
          <span className="gp-mock-title">Tháng 11, 2026</span>
          <span className="gp-mock-pill green">Đã vào ca · 08:22</span>
        </div>
        <div className="gp-cal-mini-grid">
          {['T2', 'T3', 'T4', 'T5', 'T6'].map((d, i) => (
            <div key={d} className={`gp-cal-mini-day ${i === 4 ? 'today' : ''}`}>
              <span className="gp-cal-mini-dow">{d}</span>
              <strong>{23 + i}</strong>
              <span className={`gp-cal-dot ${i === 2 ? 'blue' : 'green'}`} />
            </div>
          ))}
        </div>
        <div className="gp-mock-divider" />
        <div className="gp-mock-row">
          <div>
            <div className="gp-mock-row-title">Đề xuất WFH Thứ 2</div>
            <div className="gp-mock-row-sub">Đã duyệt 1 chạm qua Slack · 09:04</div>
          </div>
          <CheckCircle2 size={17} style={{ color: '#188038', flexShrink: 0 }} />
        </div>
      </div>
    );
  }

  if (brandId === 'igoal') {
    return (
      <div className="gp-mock-frame">
        <div className="gp-mock-header">
          <span className="gp-mock-title">My EKS · H2 2026</span>
          <span className="gp-mock-pill">Checkpoint Bước 3/6</span>
        </div>
        {[
          { code: 'E1', label: 'Hệ sinh thái My iKame & iWiki', pct: 72, tag: 'Công ty' },
          { code: 'E2', label: 'Team BM chuẩn AI-Native', pct: 64, tag: 'Team' },
          { code: 'E3', label: 'Chuẩn mực Design Craft M3', pct: 84, tag: 'Bản thân' },
        ].map((item) => (
          <div key={item.code} className="gp-mock-prog-row">
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
              <span style={{ fontWeight: 600, color: '#202124' }}>
                <strong style={{ color: '#F76226', marginRight: 6 }}>{item.code}</strong>
                {item.label}
              </span>
              <span className="tabular" style={{ fontWeight: 700, color: '#202124' }}>{item.pct}%</span>
            </div>
            <div className="gp-mock-track">
              <div className="gp-mock-fill" style={{ width: `${item.pct}%` }} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (brandId === 'iwiki') {
    return (
      <div className="gp-mock-frame">
        <div className="gp-mock-search">
          <Sparkles size={14} style={{ color: '#1A73E8' }} />
          <span>Quy định bảo lưu phép năm tại iKame?</span>
        </div>
        <div className="gp-mock-answer">
          <div style={{ fontSize: 11, fontWeight: 700, color: '#1967D2', marginBottom: 4 }}>
            iWiki AI · Chế độ Nhanh
          </div>
          <p style={{ margin: 0, fontSize: 12.5, lineHeight: 1.55, color: '#3C4043' }}>
            Nhân sự chính thức được bảo lưu tối đa <strong>3 ngày phép dư</strong> sang hết Quý 1 năm tiếp theo.
          </p>
        </div>
        <div className="gp-mock-row">
          <div>
            <div className="gp-mock-row-title">Chính sách Nghỉ phép & Phúc lợi 2026</div>
            <div className="gp-mock-row-sub">Space P&OD · Cập nhật 22/11</div>
          </div>
          <span className="gp-mock-pill green">96% khớp</span>
        </div>
      </div>
    );
  }

  // Clean architectural preview for iCom, ITPlatform, iRefer, iFinance, iHiring, HRIS
  const spec = PRODUCT_DETAIL_CATALOG[brandId];
  return (
    <div className="gp-mock-frame">
      <div className="gp-mock-header">
        <span className="gp-mock-title">{spec.tabs[0].previewHeadline}</span>
        <span className="gp-mock-pill">{spec.tabs[0].previewBadge}</span>
      </div>
      {spec.tabs[0].previewRows.map((row) => (
        <div key={row.label} className="gp-mock-row">
          <div>
            <div className="gp-mock-row-title">{row.label}</div>
            <div className="gp-mock-row-sub">{row.meta}</div>
          </div>
          <span className="gp-mock-pill">{row.status}</span>
        </div>
      ))}
    </div>
  );
};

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
  const officialMeta = OFFICIAL_WORKSPACE_APPS.find((a) => a.brandId === resolvedId);

  const [activeTabIdx, setActiveTabIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);

  useEffect(() => {
    setActiveTabIdx(0);
    setOpenFaqIdx(0);
  }, [resolvedId]);

  const activeTab = spec.tabs[activeTabIdx] || spec.tabs[0];
  const isFixedTopbar = FIXED_TOPBAR_APP_IDS.has(spec.appId);
  const isPinnedTopbar = topbarPinnedIds.includes(spec.appId);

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

  const benefitIcons = [Zap, Layers, ShieldCheck];

  return (
    <div className="gp-page">
      {/* 1. Whisper-Clean Sub-Navigation (Exact Google Workspace Product Bar) */}
      <nav className="gp-topbar-nav" aria-label="Điều hướng sản phẩm lõi My iKame">
        <Link to="/support" className="gp-back-link">
          <ArrowLeft size={15} />
          <span>Hệ sinh thái</span>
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

      {/* 2. Serene Google Workspace Hero (Pure White + Crisp Typography + Floating Mockup) */}
      <section className="gp-hero">
        <div className="gp-hero-copy">
          <div className="gp-product-lockup">
            <OfficialAppGlyph brandId={spec.brandId} size={34} />
            <span>{spec.name}</span>
          </div>

          <h1 className="gp-hero-title">{spec.heroTitle}</h1>
          <p className="gp-hero-sub">{spec.heroSubtitle}</p>

          <div className="gp-hero-actions">
            <button type="button" className="gp-btn-primary" onClick={handleOpenProduct}>
              Mở {spec.name} {spec.internalRoute ? <ArrowRight size={16} /> : <ExternalLink size={15} />}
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
        </div>

        {/* Pure Neutral #F8F9FA Stage — Zero Gradients */}
        <div className="gp-stage-canvas">
          <ProductHeroIllustration brandId={spec.brandId} />
        </div>
      </section>

      {/* 3. Alternating Clean Feature Spotlight (Like Google Calendar "Gemini trong Gmail") */}
      <section className="gp-split">
        <div className="gp-stage-canvas">
          <div className="gp-mock-frame">
            <div className="gp-mock-header">
              <span className="gp-mock-title">{spec.spotlightEyebrow}</span>
              <Clock size={14} style={{ color: '#5F6368' }} />
            </div>
            {spec.spotlightBullets.map((b, idx) => (
              <div key={idx} className="gp-mock-bullet">
                <span className="gp-bullet-check">
                  <Check size={12} />
                </span>
                <span>{b}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="gp-split-copy">
          <span className="gp-eyebrow">{spec.spotlightEyebrow}</span>
          <h2 className="gp-heading-left">{spec.spotlightTitle}</h2>
          <p className="gp-body-text">{spec.spotlightDesc}</p>
        </div>
      </section>

      {/* 4. Signature Google Calendar Interactive 3-Tab Showcase */}
      <section className="gp-section">
        <div className="gp-section-head">
          <h2 className="gp-heading-center">{spec.tabsHeading}</h2>
        </div>

        <div className="gp-tabs-grid">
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

          <div className="gp-stage-canvas" key={activeTab.id}>
            <div className="gp-mock-frame">
              <div className="gp-mock-header">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <OfficialAppGlyph brandId={spec.brandId} size={18} />
                  <span className="gp-mock-title">{activeTab.previewHeadline}</span>
                </div>
                <span className="gp-mock-pill">{activeTab.previewBadge}</span>
              </div>

              {activeTab.previewRows.map((row) => (
                <div key={row.label} className="gp-mock-row">
                  <div>
                    <div className="gp-mock-row-title">{row.label}</div>
                    <div className="gp-mock-row-sub">{row.meta}</div>
                  </div>
                  <span className="gp-mock-pill">{row.status}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Pure Open 3-Column Benefits (Exact Google Calendar "Tối đa hoá năng suất" — NO heavy boxes!) */}
      <section className="gp-section">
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

      {/* 6. Clean Hairline FAQ Accordion */}
      <section className="gp-section">
        <div className="gp-section-head">
          <h2 className="gp-heading-center">Câu hỏi thường gặp về {spec.name}</h2>
        </div>

        <div className="gp-faq-clean">
          {spec.faqs.map((faq, idx) => {
            const open = openFaqIdx === idx;
            return (
              <div key={faq.q} className="gp-faq-item">
                <button
                  type="button"
                  className="gp-faq-trigger"
                  aria-expanded={open}
                  onClick={() => setOpenFaqIdx(open ? null : idx)}
                >
                  <span>{faq.q}</span>
                  <ChevronDown
                    size={18}
                    style={{
                      flexShrink: 0,
                      transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
                      transition: 'transform 180ms ease',
                      color: 'var(--text-tertiary)',
                    }}
                  />
                </button>
                {open && <div className="gp-faq-answer">{faq.a}</div>}
              </div>
            );
          })}
        </div>
      </section>

      {/* 7. Serene Closing CTA on Pure Neutral Surface */}
      <section className="gp-closing-clean">
        <OfficialAppGlyph brandId={spec.brandId} size={44} />
        <h2 className="gp-heading-center">{spec.closingHeadline}</h2>
        <p className="gp-body-text" style={{ textAlign: 'center', maxWidth: 480, margin: 0 }}>
          {spec.closingSub}
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center', marginTop: 8 }}>
          <button type="button" className="gp-btn-primary" onClick={handleOpenProduct}>
            Mở {spec.name} ngay {spec.internalRoute ? <ArrowRight size={16} /> : <ExternalLink size={15} />}
          </button>
          <Link to="/apps" className="gp-btn-outline">
            Xem tất cả ứng dụng
          </Link>
        </div>
      </section>
    </div>
  );
};
