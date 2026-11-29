import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  FolderKanban,
  Plus,
  Sparkles,
  Star,
  Trash2,
} from 'lucide-react';
import { useApp } from '../context/AppContext';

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

type TaskTab = 'today' | 'upcoming' | 'starred' | 'done';
type SourceFilter = 'all' | 'system' | 'Asana' | 'Cá nhân' | 'iWiki';

const INITIAL_TODOS: PersonalTodo[] = [
  {
    id: 'pt-1',
    title: 'Chốt nghiệm thu giao diện Material 3 cho My iKame & iWiki',
    note: 'Kiểm tra khoảng thở trang Feed, Sự kiện, CLB và thống nhất bộ token Dark/Noel.',
    source: 'Cá nhân',
    due: 'Hôm nay · 17:00',
    dueBucket: 'today',
    urgent: true,
    starred: true,
    done: false,
    subtasks: [
      { id: 'st-1', label: 'Rà soát bố cục iKame Feed, Sự kiện & CLB', done: true },
      { id: 'st-2', label: 'Kiểm tra độ tương phản trên Dark & Noel mode', done: true },
      { id: 'st-3', label: 'Gửi bản demo tương tác cho team COM & BM', done: false },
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
  {
    id: 'pt-5',
    title: 'Chuẩn bị slide demo PM Agent cho buổi AI Guild thứ 4',
    source: 'Asana',
    due: 'Thứ 4, 02/12',
    dueBucket: 'upcoming',
    done: false,
  },
  {
    id: 'pt-3',
    title: 'Rà soát danh sách ứng dụng Public trên App Hub',
    source: 'iWiki',
    due: 'Đã xong hôm qua',
    dueBucket: 'today',
    done: true,
  },
];

const FOCUS_BLOCKS = [
  { id: 'fb-1', range: '11:00 – 12:00', label: 'Trống họp buổi sáng · 60 phút' },
  { id: 'fb-2', range: '15:00 – 16:30', label: 'Khung tập trung chiều · 90 phút' },
];

export const MyTasksPage: React.FC = () => {
  const { todayItems, performCheckIn, acknowledgePost, openAiWithPrompt, pushToast } = useApp();
  const navigate = useNavigate();

  const [tab, setTab] = useState<TaskTab>('today');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [todos, setTodos] = useState<PersonalTodo[]>(INITIAL_TODOS);
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({ 'pt-1': true });
  const [showCompleted, setShowCompleted] = useState(false);
  const [bookedFocusIds, setBookedFocusIds] = useState<string[]>(['fb-2']);

  // Quick Add Inline State
  const [draft, setDraft] = useState('');
  const [draftDue, setDraftDue] = useState<'today' | 'upcoming'>('today');
  const [draftSource, setDraftSource] = useState<PersonalTodo['source']>('Cá nhân');
  const [draftStarred, setDraftStarred] = useState(false);

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    const item: PersonalTodo = {
      id: `pt-${Date.now()}`,
      title: draft.trim(),
      source: draftSource,
      due: draftDue === 'today' ? 'Hôm nay · 17:30' : 'Thứ 2, 30/11',
      dueBucket: draftDue,
      starred: draftStarred,
      done: false,
    };
    setTodos((prev) => [item, ...prev]);
    setDraft('');
    setDraftStarred(false);
    pushToast({ title: 'Đã thêm vào danh sách việc cần làm', tone: 'success' });
  };

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const toggleStar = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, starred: !t.starred } : t))
    );
  };

  const toggleSubtask = (todoId: string, subId: string) => {
    setTodos((prev) =>
      prev.map((t) => {
        if (t.id !== todoId || !t.subtasks) return t;
        const nextSubs = t.subtasks.map((s) => (s.id === subId ? { ...s, done: !s.done } : s));
        const allDone = nextSubs.every((s) => s.done);
        return { ...t, subtasks: nextSubs, done: allDone ? true : t.done };
      })
    );
  };

  const removeTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
    pushToast({ title: 'Đã xoá đầu việc', tone: 'info' });
  };

  const toggleFocusBlock = (id: string, range: string) => {
    const booked = bookedFocusIds.includes(id);
    setBookedFocusIds((prev) => (booked ? prev.filter((x) => x !== id) : [...prev, id]));
    pushToast({
      title: booked ? `Đã bỏ giữ khung Focus ${range}` : `Đã chặn giờ tập trung ${range} trên Lịch`,
      tone: booked ? 'info' : 'success',
    });
  };

  // Counts
  const activeTodos = todos.filter((t) => !t.done);
  const doneTodos = todos.filter((t) => t.done);
  const todayTodoCount = activeTodos.filter((t) => t.dueBucket === 'today').length + todayItems.length;
  const upcomingTodoCount = activeTodos.filter((t) => t.dueBucket === 'upcoming').length;
  const starredCount = activeTodos.filter((t) => t.starred).length;

  const totalItemsAll = todayItems.length + todos.length;
  const completedAll = doneTodos.length;
  const pctDone = totalItemsAll > 0 ? Math.round((completedAll / totalItemsAll) * 100) : 100;

  const showSystemSection =
    (tab === 'today' || tab === 'starred') &&
    (sourceFilter === 'all' || sourceFilter === 'system') &&
    todayItems.length > 0;

  const filteredTodos = useMemo(() => {
    let list = todos;
    if (tab === 'today') {
      list = list.filter((t) => !t.done && t.dueBucket === 'today');
    } else if (tab === 'upcoming') {
      list = list.filter((t) => !t.done && t.dueBucket === 'upcoming');
    } else if (tab === 'starred') {
      list = list.filter((t) => !t.done && t.starred);
    } else {
      list = list.filter((t) => t.done);
    }

    if (sourceFilter !== 'all') {
      if (sourceFilter === 'system') return [];
      list = list.filter((t) => t.source === sourceFilter);
    }
    return list;
  }, [todos, tab, sourceFilter]);

  // SVG Ring math
  const radius = 28;
  const circumference = 2 * Math.PI * radius;
  const strokeOffset = circumference * (1 - pctDone / 100);

  return (
    <div className="gtask-page">
      {/* Clean Google Editorial Header */}
      <header className="gfeed-header">
        <div>
          <h1 className="gfeed-title">Việc cần làm</h1>
          <p className="gfeed-subtitle">
            Thứ 6, 27/11/2026 · Mọi đầu việc hệ thống iKame và danh sách tập trung cá nhân tại một nơi.
          </p>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => openAiWithPrompt('Hôm nay tôi cần ưu tiên làm gì trước?')}
          >
            <Sparkles size={15} style={{ color: 'var(--brand-primary-fg)' }} /> AI sắp xếp ưu tiên
          </button>
          <Link to="/calendar" className="btn btn-ghost" style={{ border: '1px solid var(--border-primary)' }}>
            <Calendar size={15} /> Xem Lịch hôm nay
          </Link>
        </div>
      </header>

      {/* Main 2-Column Google Tasks Workspace */}
      <div className="gfeed-grid">
        <div className="gfeed-main">
          {/* Google Tasks Inline Quick-Add Composer */}
          <form className="gtask-quick-add" onSubmit={handleAddTodo}>
            <div className="gtask-quick-row">
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 999,
                  background: 'var(--brand-primary-subtle)',
                  color: 'var(--brand-primary-fg)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                <Plus size={15} />
              </span>
              <input
                className="gtask-quick-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Thêm việc cần làm mới (nhấn Enter để lưu)..."
              />
              <button
                type="submit"
                className="btn btn-primary btn-sm"
                disabled={!draft.trim()}
              >
                Thêm việc
              </button>
            </div>

            <div className="gtask-quick-meta">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`gfeed-format-chip ${draftDue === 'today' ? 'active' : ''}`}
                  style={{ height: 28, fontSize: 12 }}
                  onClick={() => setDraftDue('today')}
                >
                  Hôm nay
                </button>
                <button
                  type="button"
                  className={`gfeed-format-chip ${draftDue === 'upcoming' ? 'active' : ''}`}
                  style={{ height: 28, fontSize: 12 }}
                  onClick={() => setDraftDue('upcoming')}
                >
                  Tuần tới
                </button>
                <select
                  className="select"
                  style={{ width: 'auto', height: 28, padding: '0 10px', fontSize: 12, borderRadius: 'var(--r-full)' }}
                  value={draftSource}
                  onChange={(e) => setDraftSource(e.target.value as PersonalTodo['source'])}
                  aria-label="Nguồn việc"
                >
                  <option value="Cá nhân">Nguồn: Cá nhân</option>
                  <option value="Asana">Nguồn: Asana</option>
                  <option value="iWiki">Nguồn: iWiki</option>
                </select>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                style={{ height: 28, fontSize: 12, color: draftStarred ? '#f9ab00' : 'var(--text-tertiary)' }}
                onClick={() => setDraftStarred((s) => !s)}
              >
                <Star size={14} fill={draftStarred ? '#f9ab00' : 'none'} />
                {draftStarred ? 'Đã gắn sao' : 'Gắn sao ưu tiên'}
              </button>
            </div>
          </form>

          {/* Clean Material 3 Tabs + Source Chips */}
          <div className="gfeed-nav-wrap">
            <div className="tabs-bar" role="tablist">
              {(
                [
                  { id: 'today', label: 'Hôm nay', count: todayTodoCount },
                  { id: 'upcoming', label: 'Sắp tới', count: upcomingTodoCount },
                  { id: 'starred', label: 'Gắn sao', count: starredCount },
                  { id: 'done', label: 'Đã xong', count: doneTodos.length },
                ] as { id: TaskTab; label: string; count: number }[]
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  role="tab"
                  aria-selected={tab === t.id}
                  className={`tab-btn ${tab === t.id ? 'active' : ''}`}
                  onClick={() => setTab(t.id)}
                >
                  {t.label} <span className="tab-count">{t.count}</span>
                </button>
              ))}
            </div>

            <div className="gfeed-format-bar" role="group" aria-label="Lọc theo nguồn">
              {(
                [
                  { id: 'all', label: 'Tất cả nguồn' },
                  { id: 'system', label: 'Hệ thống iKame' },
                  { id: 'Asana', label: 'Asana' },
                  { id: 'Cá nhân', label: 'Cá nhân' },
                  { id: 'iWiki', label: 'iWiki' },
                ] as { id: SourceFilter; label: string }[]
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`gfeed-format-chip ${sourceFilter === f.id ? 'active' : ''}`}
                  onClick={() => setSourceFilter(f.id)}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Section 1: Actionable System Priorities */}
          {showSystemSection && tab === 'today' && (
            <section className="gtask-card">
              <div className="gtask-card-head">
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <h2 className="gfeed-rail-title">Ưu tiên từ hệ sinh thái iKame</h2>
                  <span className="tab-count">{todayItems.length}</span>
                </div>
                <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                  Tự động đồng bộ từ iCheck · COM · iGoal · HRIS
                </span>
              </div>

              <div>
                {todayItems.map((item) => (
                  <div key={item.id} className="gtask-row">
                    <div className="gtask-row-main" style={{ alignItems: 'center' }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, minWidth: 0, flex: 1 }}>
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
                          style={{ marginTop: 6 }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)', lineHeight: 1.4 }}>
                            {item.title}
                          </div>
                          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 3, display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <span>{item.source}</span>
                            <span>·</span>
                            <span style={{ color: item.urgencyTone === 'error' ? 'var(--error-fg)' : 'var(--text-tertiary)', fontWeight: item.urgencyTone === 'error' ? 600 : 400 }}>
                              {item.urgencyLabel}
                            </span>
                          </div>
                        </div>
                      </div>

                      <button
                        type="button"
                        className={`btn btn-sm ${item.urgencyTone === 'error' ? 'btn-primary' : 'btn-secondary'}`}
                        style={{ flexShrink: 0 }}
                        onClick={() => {
                          if (item.actionKind === 'checkin') performCheckIn();
                          else if (item.actionKind === 'ack_post' && item.targetId) acknowledgePost(item.targetId);
                          else if (item.actionKind === 'open_ai' && item.aiPrompt) openAiWithPrompt(item.aiPrompt);
                          else if (item.actionRoute) navigate(item.actionRoute);
                        }}
                      >
                        {item.actionLabel} <ArrowRight size={13} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Section 2: Google Tasks Interactive Checklist */}
          <section className="gtask-card">
            <div className="gtask-card-head">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h2 className="gfeed-rail-title">
                  {tab === 'done'
                    ? 'Việc đã hoàn thành'
                    : tab === 'upcoming'
                      ? 'Kế hoạch sắp tới'
                      : tab === 'starred'
                        ? 'Đầu việc gắn sao ưu tiên'
                        : 'Danh sách tập trung cá nhân'}
                </h2>
                <span className="tab-count">{filteredTodos.length}</span>
              </div>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                Bấm vào tiêu đề để xem ghi chú & việc con
              </span>
            </div>

            {filteredTodos.length === 0 ? (
              <div style={{ padding: '36px 16px', textAlign: 'center', color: 'var(--text-secondary)', fontSize: 13.5 }}>
                Không còn đầu việc nào trong mục này — tinh thần thật gọn nhẹ!
              </div>
            ) : (
              <div>
                {filteredTodos.map((t) => {
                  const isExpanded = Boolean(expandedIds[t.id]);
                  const hasDetails = Boolean(t.note || (t.subtasks && t.subtasks.length > 0));
                  const subDone = t.subtasks?.filter((s) => s.done).length || 0;
                  const subTotal = t.subtasks?.length || 0;

                  return (
                    <div key={t.id} className="gtask-row" style={{ opacity: t.done ? 0.65 : 1 }}>
                      <div className="gtask-row-main">
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flex: 1, minWidth: 0 }}>
                          <button
                            type="button"
                            className={`gtask-check-btn ${t.done ? 'done' : ''}`}
                            onClick={() => toggleTodo(t.id)}
                            aria-label={t.done ? 'Đánh dấu chưa xong' : 'Đánh dấu hoàn thành'}
                          >
                            <Check size={13} strokeWidth={3} />
                          </button>

                          <div style={{ flex: 1, minWidth: 0 }}>
                            <button
                              type="button"
                              onClick={() =>
                                hasDetails &&
                                setExpandedIds((prev) => ({ ...prev, [t.id]: !isExpanded }))
                              }
                              style={{
                                border: 'none',
                                background: 'transparent',
                                padding: 0,
                                textAlign: 'left',
                                fontWeight: 600,
                                fontSize: 14.5,
                                color: 'var(--text-strong)',
                                lineHeight: 1.4,
                                textDecoration: t.done ? 'line-through' : 'none',
                                cursor: hasDetails ? 'pointer' : 'default',
                              }}
                            >
                              {t.title}
                            </button>

                            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 5, flexWrap: 'wrap' }}>
                              <span className={`gtask-due-chip ${t.urgent && !t.done ? 'urgent' : ''}`}>
                                <Clock size={11.5} /> {t.due}
                              </span>
                              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                                {t.source}
                              </span>
                              {subTotal > 0 && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setExpandedIds((prev) => ({ ...prev, [t.id]: !isExpanded }))
                                  }
                                  style={{
                                    border: 'none',
                                    background: 'transparent',
                                    padding: 0,
                                    fontSize: 12,
                                    color: '#1a73e8',
                                    fontWeight: 500,
                                    display: 'inline-flex',
                                    alignItems: 'center',
                                    gap: 3,
                                  }}
                                >
                                  {isExpanded ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                                  <span className="tabular">{subDone}/{subTotal} việc con</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="gtask-row-actions">
                          <button
                            type="button"
                            className="btn-icon"
                            onClick={() => toggleStar(t.id)}
                            title={t.starred ? 'Bỏ gắn sao' : 'Gắn sao ưu tiên'}
                            aria-label="Gắn sao"
                          >
                            <Star
                              size={15}
                              fill={t.starred ? '#f9ab00' : 'none'}
                              style={{ color: t.starred ? '#f9ab00' : 'var(--text-tertiary)' }}
                            />
                          </button>
                          <button
                            type="button"
                            className="btn-icon"
                            onClick={() => removeTodo(t.id)}
                            title="Xoá việc"
                            aria-label="Xoá việc"
                          >
                            <Trash2 size={14.5} style={{ color: 'var(--text-tertiary)' }} />
                          </button>
                        </div>
                      </div>

                      {/* Expandable Notes & Subtasks */}
                      {isExpanded && hasDetails && (
                        <div className="gtask-subtasks">
                          {t.note && (
                            <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                              {t.note}
                            </div>
                          )}
                          {t.subtasks && t.subtasks.length > 0 && (
                            <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingTop: t.note ? 4 : 0 }}>
                              {t.subtasks.map((s) => (
                                <button
                                  key={s.id}
                                  type="button"
                                  className="gtask-sub-row"
                                  onClick={() => toggleSubtask(t.id, s.id)}
                                >
                                  <span
                                    style={{
                                      width: 17,
                                      height: 17,
                                      borderRadius: 999,
                                      border: s.done ? '1.5px solid #188038' : '1.5px solid var(--border-strong)',
                                      background: s.done ? '#188038' : 'transparent',
                                      color: '#ffffff',
                                      display: 'inline-flex',
                                      alignItems: 'center',
                                      justifyContent: 'center',
                                      flexShrink: 0,
                                    }}
                                  >
                                    {s.done && <Check size={10} strokeWidth={3} />}
                                  </span>
                                  <span
                                    style={{
                                      textDecoration: s.done ? 'line-through' : 'none',
                                      color: s.done ? 'var(--text-tertiary)' : 'var(--text-primary)',
                                    }}
                                  >
                                    {s.label}
                                  </span>
                                </button>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}

            {/* Google Tasks-style Collapsible Completed Tray */}
            {tab !== 'done' && doneTodos.length > 0 && (
              <div style={{ marginTop: 10, paddingTop: 12, borderTop: '1px solid var(--border-subtle)' }}>
                <button
                  type="button"
                  onClick={() => setShowCompleted((s) => !s)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    padding: '4px 0',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 13,
                    fontWeight: 600,
                    color: 'var(--text-secondary)',
                  }}
                >
                  {showCompleted ? <ChevronDown size={15} /> : <ChevronRight size={15} />}
                  Đã hoàn thành ({doneTodos.length})
                </button>
                {showCompleted && (
                  <div style={{ marginTop: 6 }}>
                    {doneTodos.map((t) => (
                      <div key={t.id} className="gtask-row" style={{ opacity: 0.65 }}>
                        <div className="gtask-row-main" style={{ alignItems: 'center' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <button
                              type="button"
                              className="gtask-check-btn done"
                              onClick={() => toggleTodo(t.id)}
                            >
                              <Check size={13} strokeWidth={3} />
                            </button>
                            <span style={{ fontSize: 14, textDecoration: 'line-through', color: 'var(--text-secondary)' }}>
                              {t.title}
                            </span>
                          </div>
                          <button type="button" className="btn-icon" onClick={() => removeTodo(t.id)}>
                            <Trash2 size={14} style={{ color: 'var(--text-tertiary)' }} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </section>
        </div>

        {/* Right Sticky Focus Rail */}
        <aside className="gfeed-rail">
          {/* 1. Daily Progress Ring */}
          <div className="gfeed-rail-card">
            <h2 className="gfeed-rail-title">Tiến độ hôm nay</h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div style={{ position: 'relative', width: 68, height: 68, flexShrink: 0 }}>
                <svg width="68" height="68" viewBox="0 0 68 68">
                  <circle
                    cx="34"
                    cy="34"
                    r={radius}
                    fill="none"
                    stroke="var(--border-primary)"
                    strokeWidth="5.5"
                  />
                  <circle
                    cx="34"
                    cy="34"
                    r={radius}
                    fill="none"
                    stroke="#1a73e8"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeOffset}
                    transform="rotate(-90 34 34)"
                    style={{ transition: 'stroke-dashoffset 320ms ease' }}
                  />
                </svg>
                <span
                  className="tabular"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 15,
                    fontWeight: 700,
                    color: 'var(--text-strong)',
                  }}
                >
                  {pctDone}%
                </span>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-strong)' }}>
                  Còn {todayTodoCount} việc hôm nay
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {starredCount} việc gắn sao · {doneTodos.length} việc đã xong
                </div>
              </div>
            </div>
          </div>

          {/* 2. Suggested Focus Blocks */}
          <div className="gfeed-rail-card">
            <div className="gfeed-rail-head">
              <h2 className="gfeed-rail-title">
                <Clock size={16} style={{ color: '#188038' }} />
                Khung tập trung sâu
              </h2>
              <Link to="/calendar" style={{ fontSize: 12, fontWeight: 600, color: '#1a73e8' }}>
                Mở Lịch
              </Link>
            </div>
            <div className="gfeed-rail-list">
              {FOCUS_BLOCKS.map((fb) => {
                const booked = bookedFocusIds.includes(fb.id);
                return (
                  <div key={fb.id} className="gfeed-rail-row">
                    <div>
                      <div className="tabular" style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                        {fb.range}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                        {fb.label}
                      </div>
                    </div>
                    <button
                      type="button"
                      className={`btn btn-sm ${booked ? 'btn-secondary' : 'btn-ghost'}`}
                      style={{ height: 28, fontSize: 12, border: booked ? undefined : '1px solid var(--border-primary)' }}
                      onClick={() => toggleFocusBlock(fb.id, fb.range)}
                    >
                      {booked ? '✓ Đã chặn' : 'Chặn giờ'}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 3. Sources Summary */}
          <div className="gfeed-rail-card">
            <h2 className="gfeed-rail-title">
              <FolderKanban size={16} style={{ color: 'var(--brand-primary-fg)' }} />
              Phân bổ theo nguồn
            </h2>
            <div className="gfeed-rail-list">
              {(
                [
                  { id: 'system', label: 'Hệ thống iKame', count: todayItems.length },
                  { id: 'Asana', label: 'Asana · Dự án', count: activeTodos.filter((t) => t.source === 'Asana').length },
                  { id: 'Cá nhân', label: 'Ghi chú cá nhân', count: activeTodos.filter((t) => t.source === 'Cá nhân').length },
                  { id: 'iWiki', label: 'Tài liệu iWiki', count: activeTodos.filter((t) => t.source === 'iWiki').length },
                ] as { id: SourceFilter; label: string; count: number }[]
              ).map((src) => (
                <button
                  key={src.id}
                  type="button"
                  className="gfeed-rail-row"
                  onClick={() => setSourceFilter(sourceFilter === src.id ? 'all' : src.id)}
                  style={{
                    border: 'none',
                    background: 'transparent',
                    width: '100%',
                    textAlign: 'left',
                    cursor: 'pointer',
                  }}
                >
                  <span style={{ fontSize: 13.5, fontWeight: sourceFilter === src.id ? 700 : 500, color: sourceFilter === src.id ? 'var(--brand-primary-fg)' : 'var(--text-primary)' }}>
                    {src.label}
                  </span>
                  <span className="tab-count">{src.count}</span>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
