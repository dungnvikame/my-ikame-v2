import React, { useState } from 'react';
import {
  CheckCircle2,
  Send,
  ShieldCheck,
  XCircle,
} from 'lucide-react';
import { AiActionProposal } from '../types';

export const ActionProposalCard: React.FC<{
  proposal: AiActionProposal;
  onApprove: (fields: Record<string, string>) => void;
  onCancel: () => void;
}> = ({ proposal, onApprove, onCancel }) => {
  const [values, setValues] = useState<Record<string, string>>(() => {
    const map: Record<string, string> = {};
    for (const f of proposal.fields) map[f.key] = f.value;
    return map;
  });

  const isPending = proposal.status === 'pending';
  const isApproved = proposal.status === 'approved';

  return (
    <div
      style={{
        marginTop: 14,
        borderRadius: 16,
        border: `1px solid ${
          isApproved
            ? 'var(--success-border)'
            : proposal.status === 'cancelled'
              ? 'var(--border-primary)'
              : 'var(--border-strong)'
        }`,
        background: isApproved ? 'var(--success-bg)' : 'var(--bg-surface)',
        padding: '16px 18px',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, marginBottom: 6 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)' }}>
          {isApproved ? (
            <CheckCircle2 size={17} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
          ) : proposal.status === 'cancelled' ? (
            <XCircle size={17} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
          ) : (
            <ShieldCheck size={17} style={{ color: 'var(--primary)', flexShrink: 0 }} />
          )}
          <span>{proposal.title}</span>
        </div>
        <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)' }}>
          {proposal.server}
        </span>
      </div>

      <p style={{ margin: '0 0 12px', fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
        {proposal.description}
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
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
                  fontSize: 13.5,
                  color: 'var(--text-strong)',
                  padding: '6px 10px',
                  borderRadius: 10,
                  background: 'var(--bg-subtle)',
                }}
              >
                {values[field.key]}
              </div>
            )}
          </div>
        ))}
      </div>

      {isPending && (
        <div
          style={{
            marginTop: 14,
            paddingTop: 12,
            borderTop: '1px solid var(--border-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 10,
            flexWrap: 'wrap',
          }}
        >
          <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
            Chỉ gửi sang {proposal.server} khi bạn xác nhận
          </span>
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

      {isApproved && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 10,
            borderTop: '1px solid var(--success-border)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 6,
            fontSize: 12.5,
            color: 'var(--success-fg)',
          }}
        >
          <span className="tabular" style={{ fontWeight: 600 }}>
            Đã gửi thành công sang {proposal.server} lúc {proposal.executedAt} · Mã {proposal.receiptId}
          </span>
        </div>
      )}

      {proposal.status === 'cancelled' && (
        <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--text-tertiary)' }}>
          Đã huỷ bản nháp — chưa có thay đổi nào được gửi sang {proposal.server}.
        </div>
      )}
    </div>
  );
};
