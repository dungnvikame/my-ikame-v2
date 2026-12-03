import React, { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Sparkles, type LucideIcon } from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';

export interface TopicStatItem {
  value: string;
  label: string;
  sub: string;
}

export interface TopicOverviewStep {
  num: string;
  title: string;
  desc: string;
  toSectionId?: string;
}

export interface TopicOverviewFlow {
  kicker: string;
  heading: string;
  summary: string;
  steps: TopicOverviewStep[];
}

export interface TopicSectionDef {
  id: string;
  group?: string;
  groupDesc?: string;
  eyebrow: string;
  title: string;
  desc: string;
  icon: LucideIcon;
  meta?: string;
  renderDetail: () => React.ReactNode;
}

interface SupportTopicShellProps {
  topicSlug: string;
  topicLabel: string;
  sectionId?: string;
  eyebrowIcon: React.ReactNode;
  eyebrowText: string;
  title: string;
  subtitle: string;
  primaryCta: { label: string; to: string };
  secondaryCta?: { label: string; to?: string; aiPrompt?: string };
  stats?: TopicStatItem[];
  overviewFlow?: TopicOverviewFlow;
  sections: TopicSectionDef[];
  aiStrip?: {
    title: string;
    sub: string;
    prompts: { label: string; prompt: string }[];
  };
}

export const SupportTopicShell: React.FC<SupportTopicShellProps> = ({
  topicSlug,
  topicLabel,
  sectionId,
  eyebrowIcon,
  eyebrowText,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  stats,
  overviewFlow,
  sections,
  aiStrip,
}) => {
  const { phaseFlags } = useApp();
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [topicSlug, sectionId]);

  const activeIdx = sectionId ? sections.findIndex((s) => s.id === sectionId) : -1;
  const activeSection = activeIdx >= 0 ? sections[activeIdx] : null;

  // =========================================================================
  // LEVEL 2: FOCUSED DETAIL ARTICLE VIEW (/support/:topic/:sectionId)
  // =========================================================================
  if (activeSection) {
    const prevSec = activeIdx > 0 ? sections[activeIdx - 1] : null;
    const nextSec = activeIdx < sections.length - 1 ? sections[activeIdx + 1] : null;
    const ActiveIcon = activeSection.icon;

    return (
      <div className="sup-topic-detail">
        {/* Clean Return Bar + Sibling Quick Switcher */}
        <div className="sup-detail-topbar">
          <Link to={`/support/${topicSlug}`} className="sup-detail-back">
            <ArrowLeft size={14} />
            <span>Tổng quan {topicLabel}</span>
          </Link>

          <div className="sup-detail-siblings" role="navigation" aria-label={`Các mục trong ${topicLabel}`}>
            {sections.map((s) => (
              <Link
                key={s.id}
                to={`/support/${topicSlug}/${s.id}`}
                className={`sup-detail-pill ${s.id === activeSection.id ? 'active' : ''}`}
              >
                {s.title}
              </Link>
            ))}
          </div>
        </div>

        {/* Focused Chapter Header */}
        <header className="sup-detail-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="sup-topic-card-ic" style={{ width: 34, height: 34 }}>
              <ActiveIcon size={17} />
            </span>
            <span className="sup-detail-eyebrow">{activeSection.eyebrow}</span>
            {activeSection.meta && (
              <span className="badge badge-neutral" style={{ height: 22, fontSize: 11 }}>
                {activeSection.meta}
              </span>
            )}
          </div>
          <h1 className="sup-detail-title">{activeSection.title}</h1>
          <p className="sup-detail-desc">{activeSection.desc}</p>
        </header>

        {/* Dedicated Chapter Content (ONLY this article) */}
        <div className="sup-detail-content">{activeSection.renderDetail()}</div>

        {/* Clean Previous / Next Chapter Navigation */}
        <nav className="sup-detail-pager" aria-label="Chuyển nội dung liên quan">
          {prevSec ? (
            <Link to={`/support/${topicSlug}/${prevSec.id}`} className="sup-pager-card">
              <span className="sup-pager-dir">
                <ArrowLeft size={13} /> Bài trước
              </span>
              <strong className="sup-pager-title">{prevSec.title}</strong>
            </Link>
          ) : (
            <Link to={`/support/${topicSlug}`} className="sup-pager-card">
              <span className="sup-pager-dir">
                <ArrowLeft size={13} /> Quay lại trang chính
              </span>
              <strong className="sup-pager-title">{topicLabel}</strong>
            </Link>
          )}

          {nextSec ? (
            <Link to={`/support/${topicSlug}/${nextSec.id}`} className="sup-pager-card next">
              <span className="sup-pager-dir">
                Bài tiếp theo <ArrowRight size={13} />
              </span>
              <strong className="sup-pager-title">{nextSec.title}</strong>
            </Link>
          ) : (
            <Link to={primaryCta.to} className="sup-pager-card next">
              <span className="sup-pager-dir">
                Mở công cụ thao tác <ArrowRight size={13} />
              </span>
              <strong className="sup-pager-title">{primaryCta.label}</strong>
            </Link>
          )}
        </nav>
      </div>
    );
  }

  // =========================================================================
  // LEVEL 1: BEGINNER-FRIENDLY TOPIC MAIN PAGE (/support/:topic)
  // =========================================================================
  const grouped: { groupTitle?: string; groupDesc?: string; items: TopicSectionDef[] }[] = [];
  for (const sec of sections) {
    const existing = grouped.find((g) => g.groupTitle === sec.group);
    if (existing) existing.items.push(sec);
    else grouped.push({ groupTitle: sec.group, groupDesc: sec.groupDesc, items: [sec] });
  }

  return (
    <div className="sup-topic-hub">
      {/* 1. Compact Plain-Language Topic Header */}
      <header className="sup-topic-header-card">
        <div className="sup-topic-header-top">
          <div style={{ minWidth: 0, flex: 1 }}>
            <span className="sup-topic-eyebrow">
              {eyebrowIcon}
              <span>{eyebrowText}</span>
            </span>
            <h1 className="sup-topic-title">{title}</h1>
            <p className="sup-topic-sub">{subtitle}</p>
          </div>

          <div className="sup-topic-actions">
            <Link to={primaryCta.to} className="btn btn-primary">
              {primaryCta.label} <ArrowRight size={14} />
            </Link>
            {secondaryCta && secondaryCta.to && (
              <Link to={secondaryCta.to} className="btn btn-secondary">
                {secondaryCta.label}
              </Link>
            )}
            {secondaryCta && secondaryCta.aiPrompt && phaseFlags.hasAiAssistant && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() =>
                  navigate(`/assistant?prompt=${encodeURIComponent(secondaryCta.aiPrompt!)}`)
                }
              >
                <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> {secondaryCta.label}
              </button>
            )}
          </div>
        </div>

        {stats && stats.length > 0 && (
          <div className="sup-topic-stats">
            {stats.map((st) => (
              <div key={st.label} className="sup-topic-stat-cell">
                <div className="sup-topic-stat-val tabular">{st.value}</div>
                <div className="sup-topic-stat-lbl">{st.label}</div>
                <div className="sup-topic-stat-sub">{st.sub}</div>
              </div>
            ))}
          </div>
        )}
      </header>

      {/* 2. "Tại iKame vận hành ra sao?" — Clear 4-Step Overview Flow for Newcomers */}
      {overviewFlow && (
        <section className="sup-flow-card" aria-label={overviewFlow.heading}>
          <div className="sup-flow-head">
            <span className="sup-flow-kicker">{overviewFlow.kicker}</span>
            <h2 className="sup-flow-title">{overviewFlow.heading}</h2>
            <p className="sup-flow-summary">{overviewFlow.summary}</p>
          </div>

          <div className="sup-flow-steps">
            {overviewFlow.steps.map((st) => {
              const body = (
                <>
                  <div className="sup-flow-step-top">
                    <span className="sup-flow-num tabular">{st.num}</span>
                    {st.toSectionId && (
                      <ArrowRight size={14} className="sup-flow-arrow" aria-hidden="true" />
                    )}
                  </div>
                  <div className="sup-flow-step-title">{st.title}</div>
                  <p className="sup-flow-step-desc">{st.desc}</p>
                </>
              );

              return st.toSectionId ? (
                <Link
                  key={st.num}
                  to={`/support/${topicSlug}/${st.toSectionId}`}
                  className="sup-flow-step clickable"
                >
                  {body}
                </Link>
              ) : (
                <div key={st.num} className="sup-flow-step">
                  {body}
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. Logically Grouped Sub-Pages -> Click any card to view its dedicated guide */}
      {grouped.map((grp, idx) => {
        const isThreeCol = grp.items.length === 3 || grp.items.length >= 5;
        return (
          <section key={grp.groupTitle || idx} className="sup-hub-section">
            {grp.groupTitle && (
              <div className="sup-hub-sec-head">
                <h2 className="sup-hub-sec-title" style={{ fontSize: 17.5 }}>
                  {grp.groupTitle}
                </h2>
                {grp.groupDesc && <p className="sup-hub-sec-sub">{grp.groupDesc}</p>}
              </div>
            )}

            <div className={`sup-topic-cards-grid ${isThreeCol ? 'cols-3' : 'cols-2'}`}>
              {grp.items.map((sec) => {
                const Icon = sec.icon;
                return (
                  <Link
                    key={sec.id}
                    to={`/support/${topicSlug}/${sec.id}`}
                    className="sup-topic-nav-card"
                  >
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <span className="sup-topic-card-ic">
                        <Icon size={17} />
                      </span>
                      {sec.meta && (
                        <span className="badge badge-neutral" style={{ height: 21, fontSize: 11 }}>
                          {sec.meta}
                        </span>
                      )}
                    </div>

                    <div style={{ flex: 1 }}>
                      <div className="sup-topic-card-eyebrow">{sec.eyebrow}</div>
                      <h3 className="sup-topic-card-title">{sec.title}</h3>
                      <p className="sup-topic-card-desc">{sec.desc}</p>
                    </div>

                    <div className="sup-topic-card-foot">
                      <span className="sup-topic-card-cta">Đọc hướng dẫn</span>
                      <span className="ghub-discover-arrow" aria-hidden="true">
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}

      {/* 4. Optional Compact AI Prompt Strip (Phase 3+ only) */}
      {aiStrip && phaseFlags.hasAiAssistant && (
        <section className="abx-ai-strip">
          <div className="abx-ai-strip-top">
            <img src={ikameMascot} alt="" style={{ width: 32, height: 32, objectFit: 'contain', flexShrink: 0 }} />
            <div>
              <div className="abx-ai-strip-title">{aiStrip.title}</div>
              <div className="abx-ai-strip-sub">{aiStrip.sub}</div>
            </div>
          </div>

          <div className="abx-closing-chips">
            {aiStrip.prompts.map((item) => (
              <button
                key={item.label}
                type="button"
                className="abx-ai-chip"
                onClick={() => navigate(`/assistant?prompt=${encodeURIComponent(item.prompt)}`)}
              >
                <Sparkles size={13} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
