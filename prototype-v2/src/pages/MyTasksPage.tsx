import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Clock,
  Plus,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';

type ActionBucketFilter = 'all' | 'urgent' | 'work' | 'goals' | 'admin';
type MainMode = 'queue' | 'personal';

interface SubTaskItem {
  id: string;
  label: string;
  done: boolean;
}

interface PersonalTodo {
  id: string;
  title: string;
  note?: string;
  source: 'Cá nhân' | 'Asana' | 'iWiki';
  due: string;
  dueBucket: 'today' | 'upcoming';
  urgent?: boolean;
  starred?: boolean;
  done: boolean;
  subtasks?: SubTaskItem[];
}

const INITIAL_TODOS: PersonalTodo[] = [
  {
    id: 'pt-1',
    title: 'Chốt nghiệm thu giao diện Material 3 cho My iKame & iWiki',
    note: 'Kiểm tra khoảng thở trang Chủ tinh gọn, Việc cần xử lý và bộ token Sáng/Tối.',
    source: 'Cá nhân',
    due: 'Hôm nay · 17:00',
    dueBucket: 'today',
    urgent: true,
    starred: true,
    done: false,
    subtasks: [
      { id: 'st-1', label: 'Rà soát bố cục Trang chủ 1 cột Quiet Hub', done: true },
      { id: 'st-2', label: 'Kiểm tra đồng bộ số lượng với thanh Việc cần xử lý', done: true },
      { id: 'st-3', label: 'Gửi bản demo theo 4 Phase cho team Engineering', done: false },
    ],
  },
  {
    id: 'pt-2',
    title: 'Đồng bộ phạm vi Pilot 4 tuần với team COM & Engineering',
    note: 'Chốt KPI adoption (WAU ≥ 80%) và danh sách nhóm thử nghiệm đợt 1.',
    source: 'Asana',
    due: 'Thứ 2, 30/11',
    dueBucket: 'upcoming',
    starred: true,
    done: false,
    subtasks: [
      { id: 'st-4', label: 'Xác nhận danh sách 45 iKamer pilot đợt 1', done: true },
      { id: 'st-5', label: 'Chốt kịch bản khảo sát mức độ hài lòng tuần 2', done: false },
    ],
  },
  {
    id: 'pt-4',
    title: 'Hoàn thiện tài liệu hướng dẫn MCP Gateway trên iWiki',
    note: 'Bổ sung ví dụ JSON schema cho 4 tool của iCheck và luồng xác nhận người dùng.',
    source: 'iWiki',
    due: 'Hôm nay · 16:00',
    dueBucket: 'today',
    done: false,
  },
];

const FOCUS_BLOCKS = [
  { id: 'fb-1', range: '11:00 – 12:00', label: 'Trống họp buổi sáng · 60 phút' },
  { id: 'fb-2', range: '15:00 – 16:30', label: 'Khung tập trung chiều · 90 phút' },
];

function getTaskBucket(source: string): Exclude<ActionBucketFilter, 'all' | 'urgent'> {
  if (source === 'iGoal') return 'goals';
  if (source === 'Asana' || source === 'iWiki' || source === 'Cá nhân') return 'work';
  return 'admin'; // COM, iCheck, HRIS, Hành trình
}

export const MyTasksPage: React.FC = () => {
  const {
    actionQueue,
    completedActionIds,
    completeActionItem,
    restoreCompletedActions,
    performCheckIn,
    acknowledgePost,
    openAiWithPrompt,
    phaseFlags,
    pushToast,
  } = useApp();
  const navigate = useNavigate();

  const [mode, setMode] = useState<MainMode>('queue');
  const [filter, setFilter] = useState<ActionBucketFilter>('all');

  // Personal Tasks & Focus state (Phase 3+ multi-system)
  const [todos, setTodos] = useState<PersonalTodo[]>(INITIAL_TODOS);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({ 'pt-1': true });
  const [bookedFocusIds, setBookedFocusIds] = useState<string[]>(['fb-2']);
  const [draft, setDraft] = useState('');
  const [draftDue, setDraftDue] = useState<'today' | 'upcoming'>('today');

  const urgentItems = useMemo(
    () => actionQueue.filter((i) => i.priorityGroup <= 1),
    [actionQueue]
  );

  const filterOptions = useMemo(() => {
    const workCount = actionQueue.filter((i) => getTaskBucket(i.source) === 'work').length;
    const goalsCount = actionQueue.filter((i) => getTaskBucket(i.source) === 'goals').length;
    const adminCount = actionQueue.filter((i) => getTaskBucket(i.source) === 'admin').length;

    const opts: { id: ActionBucketFilter; label: string; count: number }[] = [
      { id: 'all', label: 'Tất cả', count: actionQueue.length },
      { id: 'urgent', label: 'Khẩn', count: urgentItems.length },
      ...(phaseFlags.hasIWiki || workCount > 0
        ? [{ id: 'work' as const, label: 'Công việc', count: workCount }]
        : []),
      { id: 'goals', label: 'Mục tiêu', count: goalsCount },
      { id: 'admin', label: 'Hồ sơ & Tin', count: adminCount },
    ];
    return opts;
  }, [actionQueue, urgentItems.length, phaseFlags.hasIWiki]);

  const filteredActions = useMemo(() => {
    if (filter === 'all') return actionQueue;
    if (filter === 'urgent') return urgentItems;
    return actionQueue.filter((i) => getTaskBucket(i.source) === filter);
  }, [actionQueue, urgentItems, filter]);

  const activeTodos = todos.filter((t) => !t.done);
  const doneTodos = todos.filter((t) => t.done);

  const handleRunAction = (item: (typeof actionQueue)[number]) => {
    if (item.actionKind === 'checkin') {
      performCheckIn();
      return;
    }
    if (item.actionKind === 'ack_post' && item.targetId) {
      acknowledgePost(item.targetId);
      return;
    }
    if (item.actionKind === 'open_ai' && item.aiPrompt && phaseFlags.hasAiAssistant) {
      openAiWithPrompt(item.aiPrompt);
      return;
    }
    if (item.actionKind === 'complete_quest' && !item.actionRoute) {
      completeActionItem(item.id, item.title);
      return;
    }
    if (item.actionRoute) {
      navigate(item.actionRoute);
    }
  };

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const item: PersonalTodo = {
      id: `pt-${Date.now()}`,
      title: draft.trim(),
      source: 'Cá nhân',
      due: draftDue === 'today' ? 'Hôm nay · 17:30' : 'Thứ 2, 30/11',
      dueBucket: draftDue,
      done: false,
    };
    setTodos((prev) => [item, ...prev]);
    setDraft('');
    pushToast({ title: 'Đã thêm vào danh sách việc cá nhân', tone: 'success' });
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const toggleStar = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t)));
  };

  const toggleSubtask = (todoId: string, subId: string) => {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id !== todoId || !t.subtasks) return t;
        const nextSubs = t.subtasks.map((s) => (s.id === subId ? { ...s, done: !s.done } : s));
        return { ...t, subtasks: nextSubs, done: nextSubs.every((s) => s.done) ? true : t.done };
      })
    );
  };

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    pushToast({ title: 'Đã xoá đầu việc cá nhân', tone: 'info' });
  };

  const toggleFocusBlock = (id: string, range: string) => {
    const booked = bookedFocusIds.includes(id);
    setBookedFocusIds((prev) => (booked ? prev.filter((x) => x !== id) : [...prev, id]));
    pushToast({
      title: booked ? `Đã bỏ giữ khung Focus ${range}` : `Đã chặn giờ tập trung ${range} trên Lịch`,
      tone: booked ? 'info' : 'success',
    });
  };

  const activeMode: MainMode = phaseFlags.hasMultiSystemRequests ? mode : 'queue';

  return (
    <div style={{ width: '100%', maxWidth: 1080, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 20 }}>
      {/* Clean Google-style Spoke Header */}
      <header style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: 12 }}>
        <div>
          <Link
            to="/home"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 5,
              fontSize: 12.5,
              fontWeight: 600,
              color: 'var(--text-tertiary)',
              marginBottom: 8,
            }}
          >
            <ArrowLeft size={13.5} /> Quay lại Trang chủ
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <h1 className="page-title" style={{ margin: 0, fontSize: 24 }}>
              Việc cần xử lý
            </h1>
            <span className={`badge tabular ${urgentItems.length > 0 ? 'badge-error' : 'badge-neutral'}`}>
              {actionQueue.length} đầu việc{urgentItems.length > 0 ? ` · ${urgentItems.length} khẩn` : ''}
            </span>
          </div>
          <p className="page-desc" style={{ marginTop: 4 }}>
            {phaseFlags.hasMultiSystemRequests
              ? 'Gom tập trung các việc cần ưu tiên từ COM, iCheck, iGoal, HRIS, Asana & iWiki'
              : 'Gom tập trung các việc cần bạn xử lý từ COM, iCheck, iGoal và Hồ sơ HRIS'}
          </p>
        </div>

        {completedActionIds.length > 0 && (
          <button type="button" className="btn btn-secondary btn-sm" onClick={restoreCompletedActions}>
            <RotateCcw size={13.5} /> Khôi phục ({completedActionIds.length} đã xong)
          </button>
        )}
      </header>

      {/* Clean Mode Tabs ONLY in Phase 3+ (Phase 1-2 stays 1 single focused module) */}
      {phaseFlags.hasMultiSystemRequests && (
        <div className="tabs-bar" role="tablist" aria-label="Chế độ danh sách việc">
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'queue'}
            className={`tab-btn ${activeMode === 'queue' ? 'active' : ''}`}
            onClick={() => setMode('queue')}
          >
            Cần bạn xử lý <span className="tab-count tabular">{actionQueue.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'personal'}
            className={`tab-btn ${activeMode === 'personal' ? 'active' : ''}`}
            onClick={() => setMode('personal')}
          >
            Danh sách cá nhân &amp; Focus <span className="tab-count tabular">{activeTodos.length}</span>
          </button>
        </div>
      )}

      {/* MODULE 1: Priority Action Queue (1:1 synced with Home Signal Strip) */}
      {activeMode === 'queue' && (
        <section className="card" style={{ padding: '18px 20px' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 12,
              marginBottom: 14,
              paddingBottom: 12,
              borderBottom: '1px solid var(--border-subtle)',
            }}
          >
            <div className="feed-filter-row" role="tablist" aria-label="Lọc theo nhóm việc" style={{ marginBottom: 0 }}>
              {filterOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === opt.id}
                  className={`feed-filter-pill ${filter === opt.id ? 'active' : ''}`}
                  onClick={() => setFilter(opt.id)}
                >
                  {opt.label}
                  {opt.count > 0 && (
                    <span className="tabular" style={{ marginLeft: 4, opacity: 0.72 }}>
                      {opt.count}
                    </span>
                  )}
                </button>
              ))}
            </div>

            <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
              Xếp hạng tự động theo mức độ khẩn &amp; hạn xử lý
            </span>
          </div>

          {filteredActions.length === 0 ? (
            <div className="empty-state" style={{ padding: '42px 16px' }}>
              <img src={ikameMascot} alt="" style={{ width: 48, height: 48, marginBottom: 10 }} />
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>
                {filter === 'all' ? 'Bạn đã hoàn tất toàn bộ việc cần xử lý!' : 'Không có đầu việc nào trong mục này'}
              </div>
              <div style={{ fontSize: 13, color: 'var(--text-tertiary)', marginTop: 4 }}>
                Trang chủ sẽ tự động cập nhật trạng thái xanh yên tâm cho bạn.
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 14 }}>
                {filter !== 'all' && (
                  <button type="button" className="btn btn-secondary btn-sm" onClick={() => setFilter('all')}>
                    Xem tất cả
                  </button>
                )}
                <Link to="/home" className="btn btn-primary btn-sm">
                  Về Trang chủ
                </Link>
              </div>
            </div>
          ) : (
            <div className="clean-list">
              {filteredActions.map((item, idx) => (
                <div key={item.id} className="clean-row" style={{ padding: '12px 4px', alignItems: 'center', gap: 14 }}>
                  <button
                    type="button"
                    className="btn-icon"
                    style={{
                      width: 26,
                      height: 26,
                      borderRadius: 'var(--r-full)',
                      border: '1.5px solid var(--border-primary)',
                      flexShrink: 0,
                      color: 'var(--text-tertiary)',
                    }}
                    title="Đánh dấu đã hoàn thành"
                    aria-label={`Đánh dấu hoàn thành: ${item.title}`}
                    onClick={() => completeActionItem(item.id, item.title)}
                  >
                    <Check size={13} />
                  </button>

                  <div style={{ minWidth: 0, flex: 1 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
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
                      <span style={{ fontWeight: 600, fontSize: 14, color: 'var(--text-strong)' }}>
                        {item.title}
                      </span>
                    </div>
                    {item.subtitle && (
                      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3, paddingLeft: 16 }}>
                        {item.subtitle}
                      </div>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5, paddingLeft: 16 }}>
                      <span className="source-chip">{item.source}</span>
                      <span
                        style={{
                          fontSize: 12,
                          fontWeight: item.urgencyTone === 'error' ? 600 : 500,
                          color: item.urgencyTone === 'error' ? 'var(--error-fg)' : 'var(--text-tertiary)',
                        }}
                      >
                        {item.urgencyLabel}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className={`btn btn-sm ${idx === 0 && item.priorityGroup <= 1 ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ flexShrink: 0 }}
                    onClick={() => handleRunAction(item)}
                  >
                    {item.actionLabel}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* MODULE 2: Personal Checklist & Focus Blocks (Phase 3+ Multi-system) */}
      {activeMode === 'personal' && phaseFlags.hasMultiSystemRequests && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Quick Inline Add */}
          <section className="card" style={{ padding: '14px 16px' }}>
            <form onSubmit={handleAddTodo} style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <input
                className="input"
                style={{ flex: 1, minWidth: 220, height: 38 }}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Thêm nhanh việc cá nhân cần làm..."
              />
              <select
                className="select"
                style={{ width: 130, height: 38 }}
                value={draftDue}
                onChange={(e) => setDraftDue(e.target.value as 'today' | 'upcoming')}
              >
                <option value="today">Hôm nay</option>
                <option value="upcoming">Sắp tới</option>
              </select>
              <button type="submit" className="btn btn-primary" style={{ height: 38 }} disabled={!draft.trim()}>
                <Plus size={15} /> Thêm việc
              </button>
            </form>
          </section>

          {/* Active Personal Todos */}
          <section className="card" style={{ padding: '16px 18px' }}>
            <div className="card-header" style={{ marginBottom: 10 }}>
              <h2 className="card-title" style={{ fontSize: 15 }}>
                Danh sách việc cá nhân &amp; đồng bộ ({activeTodos.length})
              </h2>
            </div>

            {activeTodos.length === 0 ? (
              <div className="empty-state" style={{ padding: '24px 12px' }}>
                <CheckCircle2 size={24} style={{ color: 'var(--success-fg)', marginBottom: 6 }} />
                <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>Đã hoàn thành toàn bộ danh sách cá nhân</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {activeTodos.map((t) => {
                  const hasSubs = Boolean(t.subtasks && t.subtasks.length > 0);
                  const isOpen = Boolean(expandedIds[t.id]);
                  return (
                    <div
                      key={t.id}
                      style={{
                        border: '1px solid var(--border-primary)',
                        borderRadius: 'var(--r-12)',
                        padding: '12px 14px',
                        background: 'var(--bg-surface)',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                        <button
                          type="button"
                          className="btn-icon"
                          style={{
                            width: 24,
                            height: 24,
                            borderRadius: 'var(--r-full)',
                            border: '1.5px solid var(--border-primary)',
                            marginTop: 1,
                          }}
                          onClick={() => toggleTodo(t.id)}
                          aria-label={`Hoàn thành ${t.title}`}
                        >
                          <Check size={12} />
                        </button>

                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-strong)' }}>{t.title}</div>
                          {t.note && (
                            <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>{t.note}</div>
                          )}
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6 }}>
                            <span className="source-chip">{t.source}</span>
                            <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{t.due}</span>
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                          {hasSubs && (
                            <button
                              type="button"
                              className="btn-icon"
                              style={{ width: 28, height: 28 }}
                              onClick={() => setExpandedIds((p) => ({ ...p, [t.id]: !p[t.id] }))}
                              aria-label="Mở việc con"
                            >
                              {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                            </button>
                          )}
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ width: 28, height: 28, color: t.starred ? '#EA8600' : 'var(--text-tertiary)' }}
                            onClick={() => toggleStar(t.id)}
                            aria-label="Gắn sao"
                          >
                            <Star size={14} fill={t.starred ? 'currentColor' : 'none'} />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            style={{ width: 28, height: 28, color: 'var(--text-tertiary)' }}
                            onClick={() => removeTodo(t.id)}
                            aria-label="Xoá"
                          >
                            <Trash2 size={13.5} />
                          </button>
                        </div>
                      </div>

                      {hasSubs && isOpen && (
                        <div style={{ marginTop: 10, paddingTop: 8, paddingLeft: 34, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                          {t.subtasks!.map((sub) => (
                            <label
                              key={sub.id}
                              style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 8,
                                fontSize: 12.5,
                                color: sub.done ? 'var(--text-tertiary)' : 'var(--text-secondary)',
                                textDecoration: sub.done ? 'line-through' : 'none',
                                cursor: 'pointer',
                              }}
                            >
                              <input
                                type="checkbox"
                                checked={sub.done}
                                onChange={() => toggleSubtask(t.id, sub.id)}
                              />
                              <span>{sub.label}</span>
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {doneTodos.length > 0 && (
              <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid var(--border-subtle)', display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)' }}>
                  Đã hoàn thành ({doneTodos.length})
                </div>
                {doneTodos.map((t) => (
                  <div
                    key={t.id}
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8, fontSize: 13, color: 'var(--text-tertiary)' }}
                  >
                    <button
                      type="button"
                      onClick={() => toggleTodo(t.id)}
                      style={{ border: 'none', background: 'transparent', color: 'inherit', textDecoration: 'line-through', textAlign: 'left', padding: 0, cursor: 'pointer' }}
                    >
                      ✓ {t.title}
                    </button>
                    <span style={{ fontSize: 11.5 }}>{t.source}</span>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Compact Focus Blocks */}
          <section className="card" style={{ padding: '16px 18px' }}>
            <div className="card-header" style={{ marginBottom: 10 }}>
              <h2 className="card-title" style={{ fontSize: 14.5 }}>
                <Clock size={15} style={{ color: 'var(--brand-primary-fg)' }} /> Giờ tập trung (Focus Block)
              </h2>
              <Link to="/calendar" className="btn btn-ghost btn-sm">
                <Calendar size={13} /> Mở Lịch
              </Link>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
              {FOCUS_BLOCKS.map((fb) => {
                const active = bookedFocusIds.includes(fb.id);
                return (
                  <div
                    key={fb.id}
                    className="card-sunk"
                    style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}
                  >
                    <div>
                      <div className="tabular" style={{ fontWeight: 700, fontSize: 13, color: 'var(--text-strong)' }}>
                        {fb.range}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{fb.label}</div>
                    </div>
                    <button
                      type="button"
                      className={`btn btn-sm ${active ? 'btn-secondary' : 'btn-dim'}`}
                      onClick={() => toggleFocusBlock(fb.id, fb.range)}
                    >
                      {active ? 'Đã chặn ✓' : 'Chặn lịch'}
                    </button>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}
    </div>
  );
};
