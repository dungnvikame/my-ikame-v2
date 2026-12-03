import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  EyeOff,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  ALL_PHASES,
  DEFAULT_PHASE,
  PHASE_CATALOG,
  ProductPhase,
} from '../lib/phaseConfig';
import { Modal } from './UI';

export const PhaseSwitcherBar: React.FC = () => {
  const { phase, setPhase, phaseBarVisible, setPhaseBarVisible, pushToast } = useApp();
  const [scopeOpen, setScopeOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();

  if (!phaseBarVisible) return null;

  const activeMeta = PHASE_CATALOG[phase];

  const handleCopyPhaseLink = async () => {
    try {
      const url = new URL(window.location.href);
      if (phase === DEFAULT_PHASE) {
        url.searchParams.delete('phase');
      } else {
        url.searchParams.set('phase', String(phase));
      }
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      pushToast({
        title: `Đã sao chép link ${activeMeta.code} (${activeMeta.timeline})`,
        description: 'Gửi link này cho team để mở thẳng đúng phiên bản Phase này.',
        tone: 'success',
      });
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      pushToast({
        title: 'Không thể tự động sao chép',
        description: `Thêm ?phase=${phase} vào cuối đường dẫn để chia sẻ.`,
        tone: 'info',
      });
    }
  };

  const handleHideBar = () => {
    setPhaseBarVisible(false);
    pushToast({
      title: 'Đã ẩn thanh chọn Phase',
      description: 'Mở lại bất cứ lúc nào trong menu Đổi vai trò (góc dưới trái Sidebar).',
      tone: 'info',
    });
  };

  const handleSelectPhase = (target: ProductPhase) => {
    if (target === phase) return;
    setPhase(target);
  };

  return (
    <>
      <div className="phase-dev-bar" role="region" aria-label="Bộ chuyển phiên bản theo giai đoạn phát triển">
        <div className="phase-dev-left">
          <span className="phase-dev-badge">
            <Layers size={12.5} />
            <span className="hide-mobile">Phiên bản theo Phase</span>
          </span>
          <span className="phase-dev-caption hide-tablet">
            {activeMeta.title} · <strong className="tabular">{activeMeta.timeline}</strong>
          </span>
        </div>

        <div className="phase-dev-tabs" role="tablist" aria-label="Chọn giai đoạn sản phẩm">
          {ALL_PHASES.map((pId) => {
            const item = PHASE_CATALOG[pId];
            const isActive = phase === pId;
            return (
              <button
                key={pId}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`phase-dev-pill ${isActive ? 'active' : ''}`}
                onClick={() => handleSelectPhase(pId)}
                title={`${item.code} (${item.timeline}): ${item.title} — ${item.goal}`}
              >
                <span className="phase-dev-pill-label">{item.shortLabel}</span>
                <span className="phase-dev-pill-time tabular hide-mobile">{item.timeline}</span>
              </button>
            );
          })}
        </div>

        <div className="phase-dev-actions">
          <button
            type="button"
            className="phase-dev-action-btn"
            onClick={() => setScopeOpen(true)}
            title="Xem danh sách tính năng theo từng Phase"
          >
            <Sparkles size={12.5} />
            <span>Phạm vi</span>
          </button>

          <button
            type="button"
            className="phase-dev-action-btn hide-mobile"
            onClick={handleCopyPhaseLink}
            title="Sao chép đường dẫn mở thẳng Phase đang chọn"
          >
            {copied ? <Check size={12.5} /> : <Copy size={12.5} />}
            <span>{copied ? 'Đã chép' : 'Link'}</span>
          </button>

          <button
            type="button"
            className="phase-dev-icon-btn"
            onClick={handleHideBar}
            aria-label="Ẩn thanh chọn Phase"
            title="Ẩn thanh Phase (dùng ?clean=1 khi demo sạch)"
          >
            <EyeOff size={13} />
          </button>
        </div>
      </div>

      <Modal
        open={scopeOpen}
        onClose={() => setScopeOpen(false)}
        title={`Lộ trình 4 Phase · Đang xem ${activeMeta.code} (${activeMeta.timeline})`}
        maxWidth={760}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* 4-column clickable roadmap strip */}
          <div className="phase-roadmap-grid">
            {ALL_PHASES.map((pId) => {
              const meta = PHASE_CATALOG[pId];
              const isCurrent = pId === phase;
              const isIncluded = pId <= phase;
              return (
                <button
                  key={pId}
                  type="button"
                  className={`phase-roadmap-card ${isCurrent ? 'current' : ''} ${isIncluded ? 'included' : 'future'}`}
                  onClick={() => handleSelectPhase(pId)}
                >
                  <div className="phase-roadmap-bar" />
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                    <span className="phase-roadmap-code">{meta.code.toUpperCase()}</span>
                    <span className="phase-roadmap-status">
                      {isCurrent ? 'Đang xem' : isIncluded ? 'Đã gồm' : 'Sau'}
                    </span>
                  </div>
                  <div className="phase-roadmap-time tabular">{meta.timeline}</div>
                  <div className="phase-roadmap-title">{meta.title}</div>
                  <div className="phase-roadmap-goal">{meta.goal}</div>
                  <ul className="phase-roadmap-list">
                    {meta.highlights.map((h) => (
                      <li key={h}>— {h}</li>
                    ))}
                  </ul>
                </button>
              );
            })}
          </div>

          {/* Active Phase detail breakdown */}
          <div
            style={{
              border: '1px solid var(--border-primary)',
              borderRadius: 'var(--r-14)',
              padding: 16,
              background: 'var(--bg-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: 12,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>
                  Hạng mục trọng tâm ở {activeMeta.code} — {activeMeta.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>
                  {phase === 1
                    ? 'Phiên bản MVP gọn, tập trung toàn bộ giá trị nền tảng cho công việc hằng ngày.'
                    : `Bao gồm 100% tính năng Phase 1${phase > 2 ? `–${phase - 1}` : ''} và mở rộng thêm các hạng mục mới dưới đây:`}
                </div>
              </div>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleCopyPhaseLink}>
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>Chép link {activeMeta.code}</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 10 }}>
              {activeMeta.newCapabilities.map((cap) => (
                <div
                  key={cap.label}
                  style={{
                    background: 'var(--bg-surface)',
                    border: '1px solid var(--border-primary)',
                    borderRadius: 'var(--r-10)',
                    padding: '10px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                      <CheckCircle2 size={14} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
                      {cap.label}
                    </span>
                    {cap.route && (
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        style={{ height: 22, padding: '0 6px', fontSize: 11 }}
                        onClick={() => {
                          setScopeOpen(false);
                          navigate(cap.route!);
                        }}
                      >
                        Mở <ArrowRight size={11} />
                      </button>
                    )}
                  </div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                    {cap.detail}
                  </div>
                </div>
              ))}
            </div>

            {activeMeta.excludedSummary.length > 0 && (
              <div
                style={{
                  paddingTop: 10,
                  borderTop: '1px dashed var(--border-primary)',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 6,
                }}
              >
                <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                  <Lock size={12} /> Chưa mở ở {activeMeta.code} (đã ẩn gọn khỏi giao diện)
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {activeMeta.excludedSummary.map((line) => (
                    <span
                      key={line}
                      className="badge badge-neutral"
                      style={{ height: 'auto', padding: '4px 9px', fontSize: 11.5, fontWeight: 500 }}
                    >
                      <Clock size={11} /> {line}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </Modal>
    </>
  );
};
