import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Flame,
  Plus,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

interface PersonalTodo {
  id: string;
  title: string;
  source: 'Cá nhân' | 'Asana' | 'iWiki';
  due: string;
  done: boolean;
}

type TaskFilter = 'all' | 'system' | 'personal' | 'done';

export const MyTasksPage: React.FC = () => {
  const { todayItems, performCheckIn, openAiWithPrompt, pushToast } = useApp();
  const navigate = useNavigate();

  const [filter, setFilter] = useState<TaskFilter>('all');
  const [customTodos, setCustomTodos] = useState<PersonalTodo[]>([
    { id: 'pt-1', title: 'Chốt nghiệm thu giao diện Material 3 cho My iKame & iWiki', source: 'Cá nhân', due: 'Hôm nay 17:00', done: false },
    { id: 'pt-2', title: 'Đồng bộ phạm vi Pilot 4 tuần với team COM & Engineering', source: 'Asana', due: 'Thứ 2, 30/11', done: false },
    { id: 'pt-3', title: 'Rà soát danh sách ứng dụng Public trên App Hub', source: 'iWiki', due: 'Đã xong', done: true },
  ]);
  const [draft, setDraft] = useState('');

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setCustomTodos((prev) => [
      { id: `pt-${Date.now()}`, title: draft.trim(), source: 'Cá nhân', due: 'Hôm nay', done: false },
      ...prev,
    ]);
    setDraft('');
    pushToast({ title: 'Đã thêm vào danh sách việc cần làm', tone: 'success' });
  };

  const toggleTodo = (id: string) => {
    setCustomTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTodo = (id: string) => {
    setCustomTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const totalCount = todayItems.length + customTodos.length;
  const doneCount = customTodos.filter((t) => t.done).length;
  const pctDone = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 100;

  const visiblePersonal = useMemo(() => {
    if (filter === 'done') return customTodos.filter((t) => t.done);
    return customTodos;
  }, [customTodos, filter]);

  return (
    <div className="ux-page">
      {/* Header + Focus Progress */}
      <header className="ux-header">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <h1 className="ux-title">Việc cần làm</h1>
            <span className="m3-mini-pill spark">
              <Flame size={11} /> {doneCount}/{totalCount} hoàn thành
            </span>
          </div>
          <p className="ux-sub">Gộp gọn việc ưu tiên từ hệ sinh thái iKame và danh sách tập trung cá nhân</p>
        </div>

        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => openAiWithPrompt('Hôm nay tôi cần ưu tiên làm gì trước?')}
        >
          <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> AI sắp xếp ưu tiên
        </button>
      </header>

      {/* Compact Daily Focus Bar + Quick Add Pill */}
      <section className="ux-card" style={{ gap: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flex: 1, minWidth: 200 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>Tiến độ hôm nay</span>
            <div className="progress-track" style={{ height: 7, maxWidth: 220 }}>
              <div className="progress-fill" style={{ width: `${pctDone}%`, background: 'linear-gradient(90deg, #F76226 0%, #34A853 100%)' }} />
            </div>
            <span className="tabular" style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)' }}>{pctDone}%</span>
          </div>

          <div className="m3-chips">
            {(
              [
                { id: 'all', label: 'Tất cả' },
                { id: 'system', label: `Hệ thống (${todayItems.length})` },
                { id: 'personal', label: `Cá nhân (${customTodos.filter((t) => !t.done).length})` },
                { id: 'done', label: `Đã xong (${doneCount})` },
              ] as { id: TaskFilter; label: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                className={`m3-chip ${filter === f.id ? 'active' : ''}`}
                style={{ height: 28, fontSize: 12 }}
                onClick={() => setFilter(f.id)}
              >
                {filter === f.id && <Check size={12} />}
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <form onSubmit={addTodo} className="iw-search-shell" style={{ height: 44 }}>
          <Plus size={16} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
          <input
            className="iw-search-input"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Thêm nhanh việc cần làm cá nhân (Enter để lưu)..."
          />
          <button
            type="submit"
            className="iw-ai-submit"
            style={{ height: 32, padding: '0 14px' }}
            disabled={!draft.trim()}
          >
            Thêm việc
          </button>
        </form>
      </section>

      {/* Priority System Items */}
      {(filter === 'all' || filter === 'system') && (
        <section className="ux-card" style={{ gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <h2 className="ux-card-title">
              Ưu tiên từ hệ sinh thái iKame <span className="tab-count">{todayItems.length}</span>
            </h2>
            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>iCheck · iGoal · iCom · ITPlatform</span>
          </div>

          {todayItems.length === 0 ? (
            <div className="empty-state" style={{ padding: '20px 10px' }}>
              Bạn đã hoàn tất toàn bộ việc hệ thống hôm nay!
            </div>
          ) : (
            <div className="clean-list">
              {todayItems.map((item) => (
                <div key={item.id} className="clean-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 11, minWidth: 0, flex: 1 }}>
                    <span
                      className={
                        item.urgencyTone === 'error'
                          ? 'dot-urgent'
                          : item.urgencyTone === 'warning'
                            ? 'dot-warning'
                            : item.urgencyTone === 'info'
                              ? 'dot-info'
                              : 'dot-neutral'
                      }
                    />
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-strong)' }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                        {item.source} · {item.urgencyLabel}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="m3-open-pill"
                    onClick={() => {
                      if (item.actionKind === 'checkin') performCheckIn();
                      else if (item.actionKind === 'open_ai' && item.aiPrompt) openAiWithPrompt(item.aiPrompt);
                      else if (item.actionRoute) navigate(item.actionRoute);
                    }}
                  >
                    {item.actionLabel} <ArrowRight size={12} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* Personal Checklist */}
      {filter !== 'system' && (
        <section className="ux-card" style={{ gap: 10 }}>
          <h2 className="ux-card-title">
            Ghi chú cá nhân <span className="tab-count">{visiblePersonal.length}</span>
          </h2>
          {visiblePersonal.length === 0 ? (
            <div className="empty-state" style={{ padding: '18px 10px' }}>Chưa có đầu việc nào trong mục này.</div>
          ) : (
            <div className="clean-list">
              {visiblePersonal.map((t) => (
                <div key={t.id} className="clean-row" style={{ opacity: t.done ? 0.58 : 1 }}>
                  <button
                    type="button"
                    onClick={() => toggleTodo(t.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 11,
                      border: 'none',
                      background: 'transparent',
                      textAlign: 'left',
                      padding: 0,
                      flex: 1,
                    }}
                  >
                    {t.done ? (
                      <CheckCircle2 size={20} style={{ color: 'var(--success-fg)', flexShrink: 0 }} />
                    ) : (
                      <Circle size={20} style={{ color: 'var(--text-tertiary)', flexShrink: 0 }} />
                    )}
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-strong)', textDecoration: t.done ? 'line-through' : 'none' }}>
                        {t.title}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 1 }}>
                        {t.source} · {t.due}
                      </div>
                    </div>
                  </button>
                  <button
                    type="button"
                    className="btn-icon"
                    style={{ width: 28, height: 28, color: 'var(--text-tertiary)' }}
                    aria-label="Xoá việc"
                    onClick={() => removeTodo(t.id)}
                  >
                    <Trash2 size={13.5} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}
    </div>
  );
};
