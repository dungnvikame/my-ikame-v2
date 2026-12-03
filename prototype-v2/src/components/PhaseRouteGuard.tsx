import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowRight, Home, Layers, Lock } from 'lucide-react';
import { useApp } from '../context/AppContext';
import {
  getFeatureLabelForRoute,
  getRouteMinPhase,
  PHASE_CATALOG,
} from '../lib/phaseConfig';

export const PhaseRouteGuard: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { phase, setPhase } = useApp();
  const location = useLocation();
  const navigate = useNavigate();

  const minPhase = getRouteMinPhase(location.pathname);

  if (phase >= minPhase) {
    return <>{children}</>;
  }

  const targetMeta = PHASE_CATALOG[minPhase];
  const currentMeta = PHASE_CATALOG[phase];
  const featureName = getFeatureLabelForRoute(location.pathname);

  return (
    <div style={{ maxWidth: 620, margin: '48px auto', padding: '0 12px' }}>
      <div
        className="card"
        style={{
          padding: '32px 28px',
          textAlign: 'center',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 14,
        }}
      >
        <div
          style={{
            width: 52,
            height: 52,
            borderRadius: 'var(--r-16)',
            background: 'var(--brand-primary-subtle)',
            color: 'var(--brand-primary-fg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Lock size={22} />
        </div>

        <span className="badge badge-info" style={{ gap: 5 }}>
          <Layers size={12} /> {targetMeta.code} · {targetMeta.timeline} — {targetMeta.title}
        </span>

        <h1 style={{ margin: 0, fontSize: 20, fontWeight: 700, color: 'var(--text-strong)' }}>
          {featureName} chưa mở ở {currentMeta.code}
        </h1>

        <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55, maxWidth: 480 }}>
          Bạn đang xem phạm vi <strong>{currentMeta.code} ({currentMeta.title} · {currentMeta.timeline})</strong>.
          Màn hình này nằm trong kế hoạch phát hành của <strong>{targetMeta.code} ({targetMeta.timeline})</strong>:
          <em> “{targetMeta.goal}”</em>
        </p>

        <div
          style={{
            width: '100%',
            background: 'var(--bg-subtle)',
            borderRadius: 'var(--r-12)',
            padding: '12px 16px',
            textAlign: 'left',
            fontSize: 12.5,
            color: 'var(--text-secondary)',
          }}
        >
          <div style={{ fontWeight: 600, color: 'var(--text-strong)', marginBottom: 6 }}>
            Hạng mục mở ở {targetMeta.code} ({targetMeta.timeline}):
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
            {targetMeta.highlights.map((h) => (
              <span key={h} className="badge badge-neutral" style={{ fontWeight: 500 }}>
                {h}
              </span>
            ))}
          </div>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, justifyContent: 'center', marginTop: 4 }}>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setPhase(minPhase)}
          >
            <span>Chuyển sang {targetMeta.code} để xem</span>
            <ArrowRight size={15} />
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => navigate('/home')}
          >
            <Home size={15} />
            <span>Về Trang chủ ({currentMeta.shortLabel})</span>
          </button>
        </div>
      </div>
    </div>
  );
};
