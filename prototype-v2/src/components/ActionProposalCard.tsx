import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Info,
  Loader2,
  PanelRightOpen,
  RotateCcw,
  Send,
  ShieldCheck,
  Sparkles,
  Square,
  XCircle,
} from 'lucide-react';
import {
  AiActionProposal,
  AiClarificationPrompt,
  AiMultiStepItem,
  AiThinkingStep,
} from '../types';

/**
 * Live Streaming Progress Indicator shown while AI queries connected systems, with instant Stop button.
 */
export const AiThinkingBanner: React.FC<{
  steps: { label: string; source: string; done: boolean }[];
  onStop: () => void;
}> = ({ steps, onStop }) => {
  return (
    <div className="gai-msg-ai" role="status" aria-live="polite">
      <span className="gai-ai-avatar">
        <Loader2 size={15} className="spin" />
      </span>
      <div
        className="gai-ai-content"
        style={{
          border: '1px solid var(--border-primary)',
          background: 'var(--bg-subtle)',
          borderRadius: 14,
          padding: '11px 14px',
          display: 'flex',
          flexDirection: 'column',
          gap: 8,
          maxWidth: 520,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
          <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <Sparkles size={13} style={{ color: 'var(--primary)' }} />
            Đang kiểm tra dữ liệu liên quan…
          </span>
          <button
            type="button"
            className="btn btn-ghost btn-sm"
            style={{ height: 24, padding: '0 8px', fontSize: 11.5, color: 'var(--text-secondary)' }}
            onClick={onStop}
          >
            <Square size={10} fill="currentColor" /> Dừng
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          {steps.map((s, idx) => (
            <div
              key={`${s.label}-${idx}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                fontSize: 12.5,
                color: s.done ? 'var(--text-secondary)' : 'var(--text-strong)',
              }}
            >
              {s.done ? (
                <CheckCircle2 size={13} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
              ) : (
                <Loader2 size={13} className="spin" style={{ color: 'var(--primary)', flexShrink: 0 }} />
              )}
              <span style={{ flex: 1 }}>{s.label}</span>
              <span className="badge badge-neutral" style={{ height: 19, fontSize: 10.5 }}>
                {s.source}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/**
 * Collapsible 1-line "Live Steps" Transparency Summary above completed AI replies.
 */
export const AiStepsCollapsible: React.FC<{
  steps: AiThinkingStep[];
  durationLabel?: string;
}> = ({ steps, durationLabel }) => {
  const [open, setOpen] = useState(false);
  if (!steps || steps.length === 0) return null;

  const hasWarning = steps.some((s) => s.status === 'warning');

  return (
    <div style={{ marginBottom: 8 }}>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 6,
          padding: '4px 10px',
          borderRadius: 'var(--r-full)',
          border: '1px solid var(--border-primary)',
          background: 'var(--bg-subtle)',
          color: 'var(--text-secondary)',
          fontSize: 12,
          fontWeight: 500,
          cursor: 'pointer',
        }}
      >
        {hasWarning ? (
          <AlertTriangle size={12} style={{ color: 'var(--warning-fg)', flexShrink: 0 }} />
        ) : (
          <CheckCircle2 size={12} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
        )}
        <span>
          Đã kiểm tra {steps.length} bước{durationLabel ? ` · ${durationLabel}` : ''}
        </span>
        {open ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
      </button>

      {open && (
        <div
          style={{
            marginTop: 6,
            padding: '10px 12px',
            borderRadius: 12,
            border: '1px solid var(--border-primary)',
            background: 'var(--bg-subtle)',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
          }}
        >
          {steps.map((s) => (
            <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
              {s.status === 'warning' ? (
                <AlertTriangle size={13} style={{ color: 'var(--warning-fg)', flexShrink: 0 }} />
              ) : (
                <Check size={13} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
              )}
              <span style={{ color: 'var(--text-primary)', flex: 1 }}>
                {s.label}
                {s.detail && (
                  <span style={{ color: 'var(--text-tertiary)', marginLeft: 6 }}>· {s.detail}</span>
                )}
              </span>
              <span className="badge badge-neutral" style={{ height: 19, fontSize: 10.5 }}>
                {s.source}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

/**
 * Multi-step Orchestration Tracker for compound requests.
 */
export const AiMultiStepPlanCard: React.FC<{
  plan: AiMultiStepItem[];
}> = ({ plan }) => {
  if (!plan || plan.length === 0) return null;
  return (
    <div
      style={{
        marginTop: 10,
        marginBottom: 4,
        padding: '11px 14px',
        borderRadius: 12,
        border: '1px solid var(--border-primary)',
        background: 'var(--bg-subtle)',
        display: 'flex',
        flexDirection: 'column',
        gap: 7,
      }}
    >
      <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
        Kế hoạch xử lý ({plan.length} bước)
      </div>
      {plan.map((item) => (
        <div key={item.step} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12.5 }}>
          <span
            className="tabular"
            style={{
              width: 19,
              height: 19,
              borderRadius: 'var(--r-full)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 11,
              fontWeight: 600,
              flexShrink: 0,
              marginTop: 1,
              background:
                item.status === 'done'
                  ? 'var(--success-bg)'
                  : item.status === 'waiting'
                    ? 'var(--primary-light, #FFF3EC)'
                    : 'var(--bg-surface)',
              color:
                item.status === 'done'
                  ? 'var(--success-fg)'
                  : item.status === 'waiting'
                    ? 'var(--primary-text, #C2410C)'
                    : 'var(--text-tertiary)',
              border: '1px solid var(--border-primary)',
            }}
          >
            {item.status === 'done' ? <Check size={11} /> : item.step}
          </span>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>{item.title}</div>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{item.detail}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

/**
 * Smart 1-Tap Clarification Chips when user request is missing key slot info (e.g., date/time).
 */
export const AiClarificationChips: React.FC<{
  clarification: AiClarificationPrompt;
  onSelect: (prompt: string) => void;
}> = ({ clarification, onSelect }) => {
  return (
    <div
      style={{
        marginTop: 12,
        padding: '13px 15px',
        borderRadius: 14,
        border: '1px solid var(--primary-border, #FDBA74)',
        background: 'var(--bg-surface)',
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
      }}
    >
      <div>
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
          {clarification.question}
        </div>
        {clarification.hint && (
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
            {clarification.hint}
          </div>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))', gap: 8 }}>
        {clarification.options.map((opt) => (
          <button
            key={opt.label}
            type="button"
            onClick={() => onSelect(opt.prompt)}
            style={{
              textAlign: 'left',
              padding: '9px 12px',
              borderRadius: 10,
              border: '1px solid var(--border-primary)',
              background: 'var(--bg-subtle)',
              display: 'flex',
              flexDirection: 'column',
              gap: 2,
              cursor: 'pointer',
              transition: 'border-color 140ms ease, background 140ms ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = 'var(--primary-border, #FDBA74)';
              e.currentTarget.style.background = 'var(--primary-light, #FFF3EC)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = 'var(--border-primary)';
              e.currentTarget.style.background = 'var(--bg-subtle)';
            }}
          >
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{opt.label}</span>
            {opt.sub && <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{opt.sub}</span>}
          </button>
        ))}
      </div>
    </div>
  );
};

/**
 * Tier 2 Inline Approval Card with Pre-flight Checks, Inline Editing, Approver/SLA,
 * Post-Execution Receipt, Source App Link, and Quick Withdraw (Undo).
 */
export const ActionProposalCard: React.FC<{
  proposal: AiActionProposal;
  liveFieldOverride?: Record<string, string>;
  onApprove: (fields: Record<string, string>) => void;
  onCancel: () => void;
  onWithdraw?: () => void;
  onTriggerPrompt?: (prompt: string) => void;
  onExpandSide?: () => void;
  onNavigateClose?: () => void;
}> = ({
  proposal,
  liveFieldOverride,
  onApprove,
  onCancel,
  onWithdraw,
  onTriggerPrompt,
  onExpandSide,
  onNavigateClose,
}) => {
  const navigate = useNavigate();
  const [values, setValues] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const f of proposal.fields) map[f.key] = f.value;
    return map;
  });

  useEffect(() => {
    if (!liveFieldOverride) return;
    setValues((prev) => ({ ...prev, ...liveFieldOverride }));
  }, [liveFieldOverride]);

  const isPending = proposal.status === 'pending';
  const isApproved = proposal.status === 'approved';
  const isWithdrawn = proposal.status === 'withdrawn';
  const isCancelled = proposal.status === 'cancelled';

  return (
    <div
      style={{
        marginTop: 12,
        borderRadius: 16,
        border: `1px solid ${
          isApproved
            ? 'var(--success-border)'
            : isPending
              ? 'var(--border-strong)'
              : 'var(--border-primary)'
        }`,
        background: isApproved ? 'var(--success-bg)' : 'var(--bg-surface)',
        padding: '16px 18px',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)' }}>
          {isApproved ? (
            <CheckCircle2 size={17} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
          ) : isWithdrawn || isCancelled ? (
            <XCircle size={17} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
          ) : (
            <ShieldCheck size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          )}
          <span>{proposal.title}</span>
        </div>

        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
          <span className="badge badge-neutral" style={{ fontSize: 11, height: 21 }}>
            {proposal.server}
          </span>
          {onExpandSide && isPending && (
            <button
              type="button"
              className="btn-icon"
              style={{ width: 26, height: 26 }}
              title="Mở rộng sang bảng bên phải"
              onClick={onExpandSide}
            >
              <PanelRightOpen size={14} />
            </button>
          )}
        </div>
      </div>

      {/* Pre-flight Intelligence Checks (Conflict Alerts, Balance Delta, Policy Guards) */}
      {proposal.preflightChecks && proposal.preflightChecks.length > 0 && !isCancelled && !isWithdrawn && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {proposal.preflightChecks.map((chk) => {
            const bg =
              chk.tone === 'warning'
                ? 'var(--warning-bg)'
                : chk.tone === 'success'
                  ? 'var(--success-bg)'
                  : 'var(--info-bg)';
            const fg =
              chk.tone === 'warning'
                ? 'var(--warning-fg)'
                : chk.tone === 'success'
                  ? 'var(--success-fg)'
                  : 'var(--info-fg)';
            const Icon = chk.tone === 'warning' ? AlertTriangle : chk.tone === 'success' ? CheckCircle2 : Info;

            return (
              <div
                key={chk.title}
                style={{
                  padding: '9px 12px',
                  borderRadius: 10,
                  background: isApproved && chk.tone === 'success' ? 'var(--bg-surface)' : bg,
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 9,
                }}
              >
                <Icon size={14} style={{ color: fg, flexShrink: 0, marginTop: 2 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12.5, fontWeight: 600, color: fg }}>{chk.title}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 1, lineHeight: 1.45 }}>
                    {chk.detail}
                  </div>
                  {chk.actionLabel && chk.actionPrompt && onTriggerPrompt && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ marginTop: 7, height: 26, fontSize: 11.5 }}
                      onClick={() => onTriggerPrompt(chk.actionPrompt!)}
                    >
                      <Sparkles size={11.5} style={{ color: 'var(--primary)' }} /> {chk.actionLabel}
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Editable Form Fields */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
        {proposal.fields.map((field) => (
          <div key={field.key}>
            <label className="field-label" style={{ fontSize: 12, marginBottom: 4 }}>
              {field.label}
            </label>
            {isPending ? (
              field.type === 'select' && field.options ? (
                <select
                  className="select"
                  value={values[field.key]}
                  onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  style={{ padding: '7px 10px', fontSize: 13.5 }}
                >
                  {field.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              ) : (
                <input
                  className="input"
                  value={values[field.key]}
                  onChange={(e) => setValues((prev) => ({ ...prev, [field.key]: e.target.value }))}
                  style={{ padding: '7px 10px', fontSize: 13.5 }}
                />
              )
            ) : (
              <div
                style={{
                  fontSize: 13,
                  color: 'var(--text-strong)',
                  padding: '6px 10px',
                  borderRadius: 9,
                  background: isApproved ? 'var(--bg-surface)' : 'var(--bg-subtle)',
                }}
              >
                {values[field.key]}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Pending Action Bar with Approver & SLA */}
      {isPending && (
        <div
          style={{
            paddingTop: 12,
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', display: 'flex', flexDirection: 'column', gap: 1 }}>
            {proposal.approverName && (
              <span>
                Người xử lý: <strong style={{ color: 'var(--text-secondary)' }}>{proposal.approverName}</strong>
              </span>
            )}
            <span>{proposal.slaLabel || `Chỉ gửi sang ${proposal.server} khi bạn xác nhận`}</span>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={onCancel}>
              Huỷ bỏ
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => onApprove(values)}
            >
              <Send size={13} /> Xác nhận gửi
            </button>
          </div>
        </div>
      )}

      {/* Approved Receipt State with Source App Link & Quick Undo (Withdraw) */}
      {isApproved && (
        <div
          style={{
            paddingTop: 10,
            borderTop: '1px solid var(--success-border)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 8,
          }}
        >
          <div style={{ fontSize: 12.5, color: 'var(--success-fg)', display: 'flex', alignItems: 'center', gap: 6 }}>
            <Clock size={13} />
            <span className="tabular" style={{ fontWeight: 600 }}>
              Đã gửi lúc {proposal.executedAt} · Mã {proposal.receiptId}
            </span>
          </div>

          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            {onWithdraw && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ height: 28, fontSize: 12 }}
                onClick={onWithdraw}
              >
                <RotateCcw size={12} /> Thu hồi nhanh
              </button>
            )}
            {proposal.sourceRoute && (
              <button
                type="button"
                className="btn btn-primary btn-sm"
                style={{ height: 28, fontSize: 12 }}
                onClick={() => {
                  onNavigateClose?.();
                  navigate(proposal.sourceRoute!);
                }}
              >
                {proposal.sourceRouteLabel || `Mở ${proposal.server}`} <ArrowRight size={12} />
              </button>
            )}
          </div>
        </div>
      )}

      {isWithdrawn && (
        <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span>
            Đã thu hồi đơn <strong>{proposal.receiptId}</strong> trên {proposal.server}.
          </span>
        </div>
      )}

      {isCancelled && (
        <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)' }}>
          Đã huỷ bản nháp — chưa có thay đổi nào được gửi sang {proposal.server}.
        </div>
      )}
    </div>
  );
};
