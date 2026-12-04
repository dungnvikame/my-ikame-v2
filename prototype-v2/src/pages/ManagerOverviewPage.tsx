import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Cake,
  CalendarClock,
  Check,
  Compass,
  HeartHandshake,
  Info,
  Sparkles,
  TrendingUp,
  Users,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { evaluateEarlySignal } from '../lib/signals';
import { Avatar } from '../components/UI';

export const ManagerOverviewPage: React.FC = () => {
  const { currentPerson, teamMembers, requests, quests, schedule1on1, openAiWithPrompt, phaseFlags } = useApp();

  const pendingApprovals = requests.filter((r) => r.status === 'Chờ duyệt');
  const activeCount = teamMembers.filter((m) => m.pulse?.activeThisWeek).length;
  const teamWaer = Math.round((activeCount / Math.max(1, teamMembers.length)) * 100);
  const totalKudosWeek = teamMembers.reduce((sum, m) => sum + (m.pulse?.kudosGivenWeek || 0), 0);
  const okrOnTime = teamMembers.filter((m) => m.pulse?.okrCheckinStatus === 'on_time').length;

  const signals = teamMembers
    .map((m) => ({ member: m, signal: evaluateEarlySignal(m) }))
    .filter((x) => x.signal.level !== 'healthy');
  const hasRisk = signals.some((s) => s.signal.level === 'risk');

  const newJoiner = teamMembers.find((m) => m.onboardingDay && m.onboardingDay <= 60);
  const doneQuests = quests.filter((q) => q.completed).length;

  const topApproval = pendingApprovals[0] || null;
  const topSignal = signals[0] || null;

  return (
    <div className="ghub-page">
      {/* LAYER 1: Quiet Manager Header */}
      <header className="ghub-hero">
        <div style={{ minWidth: 0 }}>
          <h1 className="page-title" style={{ fontSize: 25, lineHeight: 1.2 }}>
            Trang chủ quản lý
          </h1>
          <p className="page-desc" style={{ marginTop: 4, fontSize: 13.5 }}>
            {currentPerson.name} · {teamMembers.length} thành viên trực tiếp · Tổng hợp nhịp đội ngũ hôm nay
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <Link to="/manager/team" className="btn btn-secondary btn-sm">
            <Users size={14} /> Team của tôi ({teamMembers.length})
          </Link>
          {phaseFlags.hasAiAssistant && (
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => openAiWithPrompt('Tình hình team tuần này')}
            >
              <Sparkles size={14} /> Hỏi AI về đội ngũ
            </button>
          )}
        </div>
      </header>

      {/* LAYER 2: Single Quiet Metric Ribbon (3 inline metrics, zero bulky progress cards) */}
      <section className="ghub-metric-ribbon" aria-label="Chỉ số nhịp đội ngũ">
        <div className="ghub-metric-cell">
          <div className="ghub-metric-label">Nhịp team (WAER tuần 48)</div>
          <div className="ghub-metric-val tabular">
            {teamWaer}%
            <span className="ghub-metric-delta pos">
              <TrendingUp size={11} /> +6%
            </span>
          </div>
          <div className="ghub-metric-sub">{activeCount}/{teamMembers.length} thành viên hoạt động có nghĩa</div>
        </div>

        <div className="ghub-metric-cell">
          <div className="ghub-metric-label">Check-in OKR đúng hạn</div>
          <div className="ghub-metric-val tabular">
            {okrOnTime}/{teamMembers.length}
          </div>
          <div className="ghub-metric-sub">Đồng bộ iGoal · Hạn Thứ 6 17:00</div>
        </div>

        <div className="ghub-metric-cell">
          <div className="ghub-metric-label">Ghi nhận Kudos tuần này</div>
          <div className="ghub-metric-val tabular">
            {totalKudosWeek} <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-tertiary)' }}>lượt</span>
          </div>
          <div className="ghub-metric-sub">2 thành viên chưa nhận Kudos 2 tuần qua</div>
        </div>
      </section>

      {/* LAYER 3: 2 Google Signal Strips -> Dedicated Spoke Pages (/manager/tasks & /manager/team) */}
      <section className="ghub-signals-stack" aria-label="Điểm chạm cần quản lý xử lý">
        {/* Signal 1: Pending Approvals -> /manager/tasks */}
        <Link
          to="/manager/tasks"
          className={`ghub-signal-strip ${
            pendingApprovals.length === 0 ? 'is-clear' : 'has-urgent'
          }`}
        >
          <div className="ghub-signal-main">
            <span
              className={`ghub-signal-dot ${pendingApprovals.length === 0 ? 'clear' : 'urgent'}`}
              aria-hidden="true"
            >
              {pendingApprovals.length === 0 ? <Check size={12} /> : null}
            </span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="ghub-signal-title">
                  {pendingApprovals.length > 0 ? (
                    <>
                      Bạn có <strong className="tabular">{pendingApprovals.length} đơn chờ duyệt</strong>
                    </>
                  ) : (
                    'Bạn đã duyệt hết toàn bộ đề xuất của đội ngũ'
                  )}
                </span>
                {pendingApprovals.length > 0 && (
                  <span className="badge badge-neutral" style={{ height: 20, fontSize: 11 }}>
                    iCheck · ITPlatform
                  </span>
                )}
              </div>
              <div className="ghub-signal-sub">
                {topApproval
                  ? `Gần nhất: ${topApproval.personName} · ${topApproval.type} (${topApproval.dateRange})`
                  : 'Mọi yêu cầu nghỉ phép, WFH và thiết bị đều đã có phản hồi.'}
              </div>
            </div>
          </div>
          <span className="ghub-signal-cta">
            <span>{pendingApprovals.length > 0 ? 'Duyệt ngay' : 'Xem lịch sử'}</span>
            <ArrowRight size={14} />
          </span>
        </Link>

        {/* Signal 2: Early Care Signals -> /manager/team */}
        <Link
          to={hasRisk ? '/manager/team?filter=risk' : '/manager/team'}
          className={`ghub-signal-strip ${signals.length === 0 ? 'is-clear' : ''}`}
        >
          <div className="ghub-signal-main">
            <span
              className={`ghub-signal-dot ${signals.length === 0 ? 'clear' : 'normal'}`}
              aria-hidden="true"
            >
              {signals.length === 0 ? <Check size={12} /> : null}
            </span>
            <div style={{ minWidth: 0, flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                <span className="ghub-signal-title">
                  {signals.length > 0 ? (
                    <>
                      <strong className="tabular">{signals.length} thành viên</strong> có tín hiệu cần quan tâm sớm
                    </>
                  ) : (
                    'Tất cả thành viên trong team đang giữ nhịp ổn định'
                  )}
                </span>
                <span className="badge badge-info" style={{ height: 20, fontSize: 11, gap: 4 }}>
                  <HeartHandshake size={11} /> Hỗ trợ 1:1
                </span>
              </div>
              <div className="ghub-signal-sub">
                {topSignal
                  ? `${topSignal.member.name}: ${topSignal.signal.reasons[0]} · Gợi ý quan tâm kịp thời, không đánh giá hiệu suất`
                  : 'Không có tín hiệu cần gỡ vướng tuần này.'}
              </div>
            </div>
          </div>
          <span className="ghub-signal-cta">
            <span>Xem đội ngũ</span>
            <ArrowRight size={14} />
          </span>
        </Link>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '2px 6px',
            fontSize: 11.5,
            color: 'var(--text-tertiary)',
          }}
        >
          <Info size={12.5} style={{ flexShrink: 0 }} />
          <span>
            Nguyên tắc P&amp;OD: Tín hiệu sớm chỉ giúp quản lý chủ động đồng hành và gỡ vướng, không phải điểm giám sát nhân sự.
          </span>
        </div>
      </section>

      {/* LAYER 4: 2 Glanceable Hub Cards (New Joiner Companion + Team Moments) */}
      <section className="ghub-cards-grid ghub-cards-2" aria-label="Đồng hành và gắn kết đội ngũ">
        {/* Card 1: New Joiner 60d Companion */}
        {newJoiner && (
          <article className="ghub-card">
            <div className="ghub-card-head">
              <span className="ghub-card-eyebrow">
                <Compass size={13.5} style={{ color: 'var(--brand-primary-fg)' }} />
                <span>Người mới đồng hành</span>
              </span>
              <span className="badge badge-info tabular" style={{ height: 20, fontSize: 10.5 }}>
                Ngày {newJoiner.onboardingDay}/60
              </span>
            </div>

            <div className="ghub-card-body">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <Avatar person={newJoiner} size={34} />
                <div style={{ minWidth: 0 }}>
                  <Link to={`/manager/team/${newJoiner.id}`} className="ghub-card-title ghub-card-title-link">
                    {newJoiner.name}
                  </Link>
                  <div className="ghub-card-meta tabular">
                    Hoàn thành {doneQuests}/{quests.length} bước · Đến mốc review 30 ngày
                  </div>
                </div>
              </div>
            </div>

            <div className="ghub-card-foot">
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                style={{ height: 28, padding: '0 11px', fontSize: 12 }}
                onClick={() => schedule1on1(`${newJoiner.name} (mốc 30 ngày)`)}
              >
                <CalendarClock size={12.5} /> Đặt 1:1 mốc 30 ngày
              </button>
              <Link to={`/manager/team/${newJoiner.id}`} className="ghub-card-link primary">
                Hồ sơ 360° <ArrowRight size={13} />
              </Link>
            </div>
          </article>
        )}

        {/* Card 2: Team Moments */}
        <article className="ghub-card">
          <div className="ghub-card-head">
            <span className="ghub-card-eyebrow">
              <Cake size={13.5} style={{ color: 'var(--ikame-orange)' }} />
              <span>Khoảnh khắc đội ngũ</span>
            </span>
            <span className="ghome-cel-date">Tuần này</span>
          </div>

          <div className="ghub-card-body">
            <div className="ghub-card-title">Ngô Minh Khoa tròn 2 năm · Sinh nhật Vũ Khánh Linh (29/11)</div>
            <div className="ghub-card-meta">Gửi một lời ghi nhận ngắn giúp tăng gắn kết đội ngũ</div>
          </div>

          <div className="ghub-card-foot">
            <Link
              to="/icom/feed?compose=kudos"
              className="btn btn-secondary btn-sm"
              style={{ height: 28, padding: '0 11px', fontSize: 12 }}
            >
              <Award size={12.5} style={{ color: 'var(--ikame-orange)' }} /> Gửi Kudos
            </Link>
            <Link to="/icom/feed" className="ghub-card-link">
              Mở iNews <ArrowRight size={13} />
            </Link>
          </div>
        </article>
      </section>
    </div>
  );
};
