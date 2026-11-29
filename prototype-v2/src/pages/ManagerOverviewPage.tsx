import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowRight,
  Award,
  Cake,
  CalendarClock,
  Check,
  CheckCircle2,
  Compass,
  HeartHandshake,
  Info,
  PartyPopper,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateEarlySignal } from '../lib/signals';
import { Avatar } from '../components/UI';
import { ICheckWidget } from '../components/ICheckWidget';
import { QuickActionsBar } from '../components/QuickActionsBar';

export const ManagerOverviewPage: React.FC = () => {
  const { currentPerson, teamMembers, requests, quests, resolveRequest, schedule1on1, openAiWithPrompt } = useApp();
  const [dismissedAttention, setDismissedAttention] = useState<string[]>([]);

  const pendingApprovals = requests.filter((r) => r.status === 'Chờ duyệt');
  const activeCount = teamMembers.filter((m) => m.pulse?.activeThisWeek).length;
  const teamWaer = Math.round((activeCount / Math.max(1, teamMembers.length)) * 100);
  const totalKudosWeek = teamMembers.reduce((sum, m) => sum + (m.pulse?.kudosGivenWeek || 0), 0);
  const okrOnTime = teamMembers.filter((m) => m.pulse?.okrCheckinStatus === 'on_time').length;

  const signals = teamMembers
    .map((m) => ({ member: m, signal: evaluateEarlySignal(m) }))
    .filter((x) => x.signal.level !== 'healthy');

  const newJoiner = teamMembers.find((m) => m.onboardingDay && m.onboardingDay <= 60);
  const doneQuests = quests.filter((q) => q.completed).length;

  const attentionQueue = [
    {
      id: 'att-1',
      title: 'Đặng Quốc Minh trễ check-in OKR tuần 48 (hơn 10 ngày chưa tương tác)',
      source: 'iGoal V2 + Engagement',
      actionLabel: 'Mở 360°',
      route: '/manager/team/u-minh',
    },
    {
      id: 'att-2',
      title: 'Review mốc 30 ngày cho New iKamer Phạm Gia Huy (Ngày 32/60)',
      source: 'Hành trình 60 ngày',
      actionLabel: 'Xem tiến độ',
      route: '/manager/team/u-huy',
    },
  ].filter((item) => !dismissedAttention.includes(item.id));

  const totalWaiting = pendingApprovals.length + attentionQueue.length;

  return (
    <div className="ux-page">
      {/* 1. Executive Manager Header */}
      <header className="ux-header">
        <div>
          <h1 className="ux-title">
            Đội ngũ có{' '}
            <span style={{ color: totalWaiting > 0 ? 'var(--ikame-orange)' : 'var(--success-fg)' }}>
              {totalWaiting} điểm chạm
            </span>{' '}
            cần bạn
          </h1>
          <p className="ux-sub">
            {currentPerson.name} · {teamMembers.length} thành viên trực tiếp · Chỉ số đội ngũ theo thời gian thực
          </p>
        </div>
        <button
          type="button"
          className="m3-cta-primary"
          style={{ height: 38, padding: '0 16px', fontSize: 13 }}
          onClick={() => openAiWithPrompt('Tình hình team tuần này')}
        >
          <Sparkles size={14} /> Hỏi AI về đội ngũ
        </button>
      </header>

      <QuickActionsBar />

      {/* 2. M3 Executive KPI Strip */}
      <section className="ux-grid-3">
        <div className="ux-card" style={{ gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>Team WAER tuần 48</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 3, fontSize: 12, fontWeight: 700, color: 'var(--success-fg)' }}>
              <TrendingUp size={12} /> +6%
            </span>
          </div>
          <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.1 }}>
            {teamWaer}%{' '}
            <span style={{ fontSize: 14, fontWeight: 500, color: 'var(--text-tertiary)' }}>
              ({activeCount}/{teamMembers.length})
            </span>
          </div>
          <div className="progress-track" style={{ height: 6 }}>
            <div className="progress-fill" style={{ width: `${teamWaer}%`, background: '#34A853' }} />
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Hoạt động có nghĩa (không tính chấm công)</div>
        </div>

        <div className="ux-card" style={{ gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>Kudos cho / nhận tuần này</span>
            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--ikame-orange)' }}>+2 lượt</span>
          </div>
          <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.1 }}>
            {totalKudosWeek} / 7
          </div>
          <div className="progress-track" style={{ height: 6 }}>
            <div className="progress-fill" style={{ width: '72%', background: '#F76226' }} />
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>2 thành viên chưa nhận Kudos trong 2 tuần</div>
        </div>

        <div className="ux-card" style={{ gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-secondary)' }}>Check-in OKR đúng hạn</span>
            <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)' }}>iGoal V2</span>
          </div>
          <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 30, fontWeight: 700, color: 'var(--text-strong)', lineHeight: 1.1 }}>
            {okrOnTime}/{teamMembers.length}
          </div>
          <div className="progress-track" style={{ height: 6 }}>
            <div className="progress-fill" style={{ width: `${Math.round((okrOnTime / Math.max(1, teamMembers.length)) * 100)}%`, background: '#1A73E8' }} />
          </div>
          <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Minh & Linh cần nhắc nhẹ trước 17:00</div>
        </div>
      </section>

      {/* 3. Weekly AI Brief Banner */}
      <section className="iw-ai-answer-card">
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 14 }}>
          <div style={{ flex: 1, minWidth: 260 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 700, color: 'var(--brand-primary-fg)', marginBottom: 6 }}>
              <Sparkles size={12} /> Bản tin AI đầu tuần cho Quản lý
            </div>
            <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-strong)', lineHeight: 1.6 }}>
              Nhịp đội ngũ ổn định (<strong>{teamWaer}% WAER</strong>). <strong>Đặng Quốc Minh</strong> có 3 tín hiệu cần quan tâm sớm (chưa tương tác tuần này, trễ check-in OKR). <strong>Phạm Gia Huy</strong> vừa qua Ngày 30 — nên đặt 1:1 ngắn 20 phút tuần này.
            </p>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openAiWithPrompt('Soạn tin nhắc check-in cho Minh')}
          >
            Nhờ AI soạn tin hỏi thăm
          </button>
        </div>
      </section>

      {/* 4. Main Content + Right Rail */}
      <div className="layout-with-rail">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {/* Early Signals */}
          <section className="ux-card" style={{ gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
              <div>
                <h2 className="ux-card-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <HeartHandshake size={16} style={{ color: 'var(--ikame-orange)' }} /> Tín hiệu sớm cần quan tâm ({signals.length})
                </h2>
                <p className="ux-sub" style={{ fontSize: 12.5 }}>Hành động 2 phút: Gửi ghi nhận hoặc Đặt lịch 1:1 hỗ trợ</p>
              </div>
              <Link to="/manager/team" className="btn btn-ghost btn-sm" style={{ color: 'var(--brand-primary-fg)' }}>
                Xem cả {teamMembers.length} thành viên <ArrowRight size={13} />
              </Link>
            </div>

            <div className="ux-tonal-box" style={{ padding: '10px 14px', display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 12, color: 'var(--text-secondary)' }}>
              <Info size={14} style={{ flexShrink: 0, marginTop: 1, color: 'var(--info-fg)' }} />
              <span>
                <strong>Đạo đức dữ liệu (P&OD):</strong> Tín hiệu sớm chỉ gợi ý để quản lý <em>quan tâm và gỡ vướng kịp thời</em>, không phải điểm đánh giá hiệu suất.
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {signals.map(({ member, signal }) => (
                <div
                  key={member.id}
                  className="ux-tonal-box"
                  style={{
                    borderColor: signal.level === 'risk' ? 'var(--error-border)' : 'var(--warning-border)',
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 11, flex: 1, minWidth: 220 }}>
                    <Avatar person={member} size={38} />
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7, flexWrap: 'wrap' }}>
                        <Link to={`/manager/team/${member.id}`} style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>
                          {member.name}
                        </Link>
                        <span className={`badge ${signal.level === 'risk' ? 'badge-error' : 'badge-warning'}`}>
                          {signal.label}
                        </span>
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginBottom: 5 }}>
                        {member.title} · 1:1 gần nhất {member.pulse?.last1on1}
                      </div>
                      <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {signal.reasons.join(' · ')}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <Link to={`/feed?compose=kudos&to=${member.id}`} className="btn btn-secondary btn-sm">
                      <Award size={13} /> Gửi Kudos
                    </Link>
                    <button
                      type="button"
                      className={`btn btn-sm ${signal.level === 'risk' ? 'btn-primary' : 'btn-secondary'}`}
                      onClick={() => schedule1on1(member.name)}
                    >
                      <CalendarClock size={13} /> Đặt 1:1
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Pending Approvals */}
          <section className="ux-card" style={{ gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <h2 className="ux-card-title">
                Đơn chờ bạn duyệt <span className="tab-count">{pendingApprovals.length}</span>
              </h2>
              <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>iCheck · ITPlatform</span>
            </div>

            {pendingApprovals.length === 0 ? (
              <div className="empty-state" style={{ padding: '20px 10px' }}>
                <CheckCircle2 size={22} style={{ color: 'var(--success-fg)', marginBottom: 6 }} />
                <div style={{ fontWeight: 600, color: 'var(--text-strong)' }}>Đã duyệt hết đơn chờ!</div>
              </div>
            ) : (
              <div className="clean-list">
                {pendingApprovals.map((req) => (
                  <div key={req.id} className="clean-row">
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{req.personName}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>· {req.type}</span>
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                        {req.dateRange} · {req.summary}
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                      <button type="button" className="btn btn-ghost btn-sm" onClick={() => resolveRequest(req.id, 'Từ chối')}>
                        <X size={14} />
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ color: 'var(--success-fg)', borderColor: 'var(--success-border)' }}
                        onClick={() => resolveRequest(req.id, 'Đã duyệt')}
                      >
                        <Check size={14} /> Duyệt
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          {/* Attention Queue */}
          <section className="ux-card" style={{ gap: 10 }}>
            <h2 className="ux-card-title" style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <AlertCircle size={15} /> Cần bạn chú ý <span className="tab-count">{attentionQueue.length}</span>
            </h2>
            {attentionQueue.length === 0 ? (
              <div style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>Không còn mục tồn đọng.</div>
            ) : (
              <div className="clean-list">
                {attentionQueue.map((item) => (
                  <div key={item.id} className="clean-row">
                    <div style={{ minWidth: 0, flex: 1 }}>
                      <div style={{ fontWeight: 600, fontSize: 13.5, color: 'var(--text-strong)' }}>{item.title}</div>
                      <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 1 }}>{item.source}</div>
                    </div>
                    <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => setDismissedAttention((prev) => [...prev, item.id])}
                      >
                        Bỏ qua
                      </button>
                      <Link to={item.route} className="m3-open-pill">
                        {item.actionLabel}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Rail */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <ICheckWidget compact />

          {newJoiner && (
            <section className="ux-card" style={{ gap: 10, padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700, fontSize: 13.5, color: 'var(--brand-primary-fg)' }}>
                <Compass size={15} /> Người mới trong team
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar person={newJoiner} size={36} />
                <div>
                  <Link to={`/manager/team/${newJoiner.id}`} style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>
                    {newJoiner.name}
                  </Link>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                    Ngày {newJoiner.onboardingDay}/60 · {doneQuests}/{quests.length} quest
                  </div>
                </div>
              </div>
              <div className="progress-track" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: `${Math.round((doneQuests / Math.max(1, quests.length)) * 100)}%`, background: '#F76226' }} />
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ flex: 1 }}
                  onClick={() => schedule1on1(`${newJoiner.name} (mốc 30 ngày)`)}
                >
                  Đặt 1:1 mốc 30 ngày
                </button>
                <Link to={`/manager/team/${newJoiner.id}`} className="btn btn-dim btn-sm">
                  360°
                </Link>
              </div>
            </section>
          )}

          <section className="ux-card" style={{ gap: 10, padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 7, fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>
              <Cake size={15} style={{ color: 'var(--ikame-orange)' }} /> Khoảnh khắc của team
            </div>
            <div className="ux-tonal-box" style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 9 }}>
              <PartyPopper size={16} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-strong)' }}>Ngô Minh Khoa · Tròn 2 năm</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>Hôm nay 27/11 · Đã đăng bài trên Feed</div>
              </div>
            </div>
            <div className="ux-tonal-box" style={{ padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 9 }}>
              <Cake size={16} style={{ color: '#7C3AED', flexShrink: 0 }} />
              <div>
                <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-strong)' }}>Vũ Khánh Linh · Sinh nhật</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-secondary)' }}>Còn 2 ngày nữa (29/11)</div>
              </div>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
