import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Check,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileText,
  Lock,
  MessageSquareText,
  Plus,
  RefreshCw,
  Send,
  Sparkles,
  Target,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, Modal } from '../components/UI';
import { OfficialAppGlyph } from '../lib/workspaceApps';

type EksDirection = 'Công ty' | 'Team' | 'Bản thân';
type ReportCategory = 'Tuần' | 'Tức thời' | 'Cuộc họp' | 'Check-in';

interface KsItem {
  code: string;
  title: string;
  progress: number;
}

interface ExpectationItem {
  code: string;
  direction: EksDirection;
  title: string;
  progress: number;
  kss: KsItem[];
}

interface ReportEntry {
  id: string;
  category: ReportCategory;
  title: string;
  summary: string;
  date: string;
  sharedTo: string;
}

const INITIAL_EKS: ExpectationItem[] = [
  {
    code: 'E1',
    direction: 'Công ty',
    title: 'Xây dựng My iKame, iGoal V2 và iWiki thành hệ sinh thái sản phẩm nội bộ tạo giá trị thực và trải nghiệm xuất sắc',
    progress: 62,
    kss: [
      {
        code: 'KS1',
        title: 'Launch và vận hành My iKame toàn công ty; đạt WAU ≥80%, điểm hài lòng ≥4.2/5 và duy trì ổn định hết Q4',
        progress: 72,
      },
      {
        code: 'KS2',
        title: 'Hoàn thiện Hành trình 60 ngày hội nhập cho New iKamer 100% trên My iKame cùng kỳ EKS Onboarding riêng',
        progress: 80,
      },
      {
        code: 'KS3',
        title: 'Xây dựng iGoal V2 theo 3 giai đoạn Thiết lập – Bám sát – Đánh giá, đạt MAU ≥70% và cảnh báo mục tiêu kịp thời',
        progress: 65,
      },
      {
        code: 'KS4',
        title: 'Vận hành iWiki 4.0 tích hợp iWiki AI đạt độ chính xác trích nguồn ≥75% và giải quyết 2 bài toán tri thức P&OD/COM',
        progress: 70,
      },
    ],
  },
  {
    code: 'E2',
    direction: 'Team',
    title: 'Đưa team Business Management đạt level AI-Native, vận hành & phát triển sản phẩm tốc độ cao cùng AI Agent',
    progress: 58,
    kss: [
      {
        code: 'KS1',
        title: 'Áp dụng AI-Native Product Operating System kèm bộ Agents Kit hỗ trợ PM, Dev, Design, QA trong toàn team BM',
        progress: 68,
      },
      {
        code: 'KS2',
        title: '100% dự án mới có tài liệu chuẩn hoá (problem context, owner, quality gate, decision log, release evidence)',
        progress: 52,
      },
      {
        code: 'KS3',
        title: 'Triển khai Product Health Dashboard theo dõi chỉ số sức khoẻ sản phẩm, milestone và rủi ro theo thời gian thực',
        progress: 55,
      },
    ],
  },
  {
    code: 'E3',
    direction: 'Bản thân',
    title: 'Nâng cấp chuẩn mực Design Craft (Material Design 3) và năng lực cố vấn sản phẩm cho đội ngũ PM/Design',
    progress: 78,
    kss: [
      {
        code: 'KS1',
        title: 'Xây dựng bộ tiêu chuẩn UX & chuyển động thuần GPU 60/120fps áp dụng thống nhất trên toàn hệ sinh thái My iKame',
        progress: 85,
      },
      {
        code: 'KS2',
        title: 'Tổ chức 2 buổi chia sẻ Vibe Coding & AI-Native UX giúp iKamers tự tạo ít nhất 5 mini-app Public lên App Hub',
        progress: 70,
      },
    ],
  },
];

const INITIAL_REPORTS: ReportEntry[] = [
  {
    id: 'rep-1',
    category: 'Tuần',
    title: 'Báo cáo tuần 48 · Hoàn thiện Material Design 3 cho Home, Apps Hub & iWiki',
    summary: 'Đã thống nhất 9 logo cam iKame, đồng bộ Quick Actions đánh sao ★ và nâng cấp giao diện iWiki chuẩn editorial.',
    date: '28/11/2026',
    sharedTo: 'Team BM · #my-ikame-updates',
  },
  {
    id: 'rep-2',
    category: 'Check-in',
    title: 'Check-in OKR Tuần 47 · Khởi động Pilot 4 tuần My iKame',
    summary: 'Nhóm Pilot 30 iKamers phản hồi 4.6/5 về tốc độ truy cập 1 chạm và Trợ lý AI tạo đơn iCheck.',
    date: '21/11/2026',
    sharedTo: 'Nguyễn Thành Long · P&OD',
  },
];

// Official iGoal V2 6-Step Checkpoint Workflow (from iGoal v2 PRD 2.0)
const CHECKPOINT_STEPS = [
  { step: 1, title: 'Tự đánh giá', desc: 'iKamer tổng hợp kết quả EKS & Nhật ký đóng góp', status: 'done' as const },
  { step: 2, title: 'Thu thập Feedback 360', desc: 'Tổng hợp góc nhìn ẩn danh từ đồng đội & đối tác', status: 'done' as const },
  { step: 3, title: 'Quản lý chấm 8 tiêu chí', desc: 'Đánh giá năng lực, kết quả & giá trị cốt lõi', status: 'active' as const },
  { step: 4, title: 'Hiệu chỉnh & Xếp loại', desc: 'Calibration công bằng cấp phòng ban & P&OD', status: 'pending' as const },
  { step: 5, title: 'Đối thoại 1:1', desc: 'Trao đổi thẳng thắn về kết quả & lộ trình kỳ tới', status: 'pending' as const },
  { step: 6, title: 'Nhân viên xác nhận', desc: 'Chốt biên bản Checkpoint & mở kỳ EKS mới', status: 'pending' as const },
];

function barColor(pct: number): string {
  if (pct < 30) return 'var(--error-solid)';
  if (pct < 68) return '#F76226';
  return 'var(--success-solid)';
}

const DIRECTION_STYLE: Record<EksDirection, { bg: string; fg: string }> = {
  'Công ty': { bg: 'rgba(247, 98, 38, 0.13)', fg: '#C2410C' },
  Team: { bg: 'rgba(26, 115, 232, 0.12)', fg: '#1967D2' },
  'Bản thân': { bg: 'rgba(124, 58, 237, 0.12)', fg: '#6D28D9' },
};

export const IGoalAppPage: React.FC = () => {
  const { section = 'my-eks' } = useParams();
  const navigate = useNavigate();
  const { currentPerson, lens, openAiWithPrompt, pushToast } = useApp();

  const [period, setPeriod] = useState(lens === 'ikamer_new' ? 'EKS Onboarding' : 'H2 2026');
  const [tab, setTab] = useState<'eks' | 'reports' | 'feedback'>('eks');
  const [directionFilter, setDirectionFilter] = useState<'Tất cả' | EksDirection>('Tất cả');
  const [eksList, setEksList] = useState<ExpectationItem[]>(INITIAL_EKS);
  const [reports, setReports] = useState<ReportEntry[]>(INITIAL_REPORTS);

  // Modals
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [fb360ModalOpen, setFb360ModalOpen] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [selectedEIdx, setSelectedEIdx] = useState(0);
  const [draftProgress, setDraftProgress] = useState<Record<string, number>>({});
  const [reportCat, setReportCat] = useState<ReportCategory>('Tuần');
  const [reportTitle, setReportTitle] = useState('');
  const [reportBody, setReportBody] = useState('');
  const [fbRecipient, setFbRecipient] = useState('Phạm Gia Huy');
  const [fbStrength, setFbStrength] = useState('');
  const [fbImprove, setFbImprove] = useState('');

  const visibleEks = useMemo(() => {
    if (directionFilter === 'Tất cả') return eksList;
    return eksList.filter((e) => e.direction === directionFilter);
  }, [eksList, directionFilter]);

  const avgProgress = Math.round(eksList.reduce((s, x) => s + x.progress, 0) / Math.max(1, eksList.length));

  const openUpdate = () => {
    const map: Record<string, number> = {};
    eksList.forEach((e, ei) => {
      e.kss.forEach((ks, ki) => {
        map[`${ei}-${ki}`] = ks.progress;
      });
    });
    setDraftProgress(map);
    setUpdateModalOpen(true);
  };

  const saveProgress = () => {
    setEksList((prev) =>
      prev.map((e, ei) => {
        const nextKss = e.kss.map((ks, ki) => ({
          ...ks,
          progress: draftProgress[`${ei}-${ki}`] ?? ks.progress,
        }));
        const avg = Math.round(nextKss.reduce((s, k) => s + k.progress, 0) / nextKss.length);
        return { ...e, progress: avg, kss: nextKss };
      })
    );
    setUpdateModalOpen(false);
    pushToast({ title: `Đã cập nhật tiến độ My EKS (${period})`, tone: 'success' });
  };

  const handleCreateKs = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setEksList((prev) =>
      prev.map((ex, idx) =>
        idx !== selectedEIdx
          ? ex
          : {
              ...ex,
              kss: [...ex.kss, { code: `KS${ex.kss.length + 1}`, title: newTitle.trim(), progress: 0 }],
            }
      )
    );
    setNewTitle('');
    setCreateModalOpen(false);
    pushToast({ title: 'Đã thêm Kết quả then chốt (KS) mới vào My EKS', tone: 'success' });
  };

  const handleCreateReport = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reportTitle.trim()) return;
    setReports((prev) => [
      {
        id: `rep-${Date.now()}`,
        category: reportCat,
        title: reportTitle.trim(),
        summary: reportBody.trim() || 'Đã ghi nhận báo cáo tiến độ trên iGoal V2.',
        date: 'Vừa xong',
        sharedTo: 'Quản lý trực tiếp · Team BM',
      },
      ...prev,
    ]);
    setReportTitle('');
    setReportBody('');
    setReportModalOpen(false);
    setTab('reports');
    pushToast({ title: `Đã gửi Báo cáo ${reportCat} lên iGoal V2`, tone: 'success' });
  };

  const handleSendFb360 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbStrength.trim()) return;
    setFb360ModalOpen(false);
    setFbStrength('');
    setFbImprove('');
    pushToast({
      title: `Đã gửi Feedback 360 ẩn danh tới ${fbRecipient}`,
      description: 'Danh tính người gửi được bảo mật hoàn toàn với người nhận.',
      tone: 'success',
    });
  };

  /* ========================================================================
     DEDICATED VIEW: Checkpoint 6 bước (/igoal/checkpoint)
     ======================================================================== */
  if (section === 'checkpoint') {
    return (
      <div className="ux-page">
        <header className="ux-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 13 }}>
              <OfficialAppGlyph brandId="igoal" size={30} />
            </span>
            <div>
              <h1 className="ux-title">Checkpoint 6 bước · {period}</h1>
              <p className="ux-sub">Quy trình đánh giá minh bạch trên iGoal V2: Tự đánh giá → 8 tiêu chí → 1:1 → Xác nhận</p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openAiWithPrompt('Gợi ý viết tự đánh giá Checkpoint H2/2026 dựa trên EKS của tôi')}
          >
            <Sparkles size={14} /> AI gợi ý Tự đánh giá
          </button>
        </header>

        {/* 6-Step Visual Stepper */}
        <section className="ux-card" style={{ gap: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 8 }}>
            <h2 className="ux-card-title">Tiến trình kỳ đánh giá cuối kỳ H2/2026</h2>
            <span className="m3-mini-pill spark">Đang ở Bước 3 / 6</span>
          </div>

          <div className="ux-stepper-6">
            {CHECKPOINT_STEPS.map((st) => (
              <div key={st.step} className={`ux-step-card ${st.status}`}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span className="ux-step-num">
                    {st.status === 'done' ? <Check size={13} /> : st.step}
                  </span>
                  <span style={{ fontSize: 11, fontWeight: 700, color: st.status === 'done' ? 'var(--success-fg)' : st.status === 'active' ? 'var(--ikame-orange)' : 'var(--text-tertiary)' }}>
                    {st.status === 'done' ? 'Hoàn tất' : st.status === 'active' ? 'Đang xử lý' : 'Sắp tới'}
                  </span>
                </div>
                <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>
                  {st.title}
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                  {st.desc}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="ux-card" style={{ gap: 12 }}>
          <h2 className="ux-card-title">Căn cứ đánh giá đã tự động tổng hợp</h2>
          <div className="ux-grid-3">
            <div className="ux-tonal-box">
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Tiến độ My EKS ({period})</div>
              <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--text-strong)', marginTop: 4 }}>
                {avgProgress}%
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>3 hướng · {eksList.reduce((s, e) => s + e.kss.length, 0)} Kết quả then chốt</div>
            </div>
            <div className="ux-tonal-box">
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Báo cáo & Check-in đúng hạn</div>
              <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--success-fg)', marginTop: 4 }}>
                100%
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>{reports.length} báo cáo lưu dấu rõ ràng</div>
            </div>
            <div className="ux-tonal-box">
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>Feedback 360 đã nhận</div>
              <div className="tabular" style={{ fontFamily: 'var(--font-display)', fontSize: 28, fontWeight: 700, color: 'var(--brand-primary-fg)', marginTop: 4 }}>
                4 lượt
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2 }}>Ẩn danh · Đa chiều từ đồng đội</div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ========================================================================
     DEDICATED VIEW: Feedback 360 ẩn danh (/igoal/feedback-360)
     ======================================================================== */
  if (section === 'feedback-360') {
    return (
      <div className="ux-page">
        <header className="ux-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 13 }}>
              <OfficialAppGlyph brandId="igoal" size={30} />
            </span>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <h1 className="ux-title">Feedback 360</h1>
                <span className="m3-mini-pill info">
                  <Lock size={10} /> Ẩn danh với người nhận
                </span>
              </div>
              <p className="ux-sub">Góp ý chân thành, xây dựng và đa chiều để cùng nhau tốt lên sau mỗi chu kỳ</p>
            </div>
          </div>
          <button type="button" className="m3-cta-primary" style={{ height: 38, padding: '0 16px', fontSize: 13 }} onClick={() => setFb360ModalOpen(true)}>
            <Send size={14} /> Gửi Feedback 360
          </button>
        </header>

        <section className="ux-grid-2">
          {[
            {
              tag: 'Điểm mạnh nổi bật',
              from: 'Đồng đội ẩn danh · Product & P&OD',
              date: '24/11/2026',
              quote: 'Tư duy tinh gọn trải nghiệm rất sắc sảo, đặc biệt cách hợp nhất iCheck · iGoal · iWiki · iCom thành một điểm chạm thống nhất giúp nhân sự mới đỡ ngợp hẳn.',
            },
            {
              tag: 'Gợi ý phát triển',
              from: 'Đối tác ẩn danh · Engineering',
              date: '19/11/2026',
              quote: 'Nên chia sẻ sớm hơn nữa các nguyên mẫu thiết kế Material 3 để đội Dev chủ động chuẩn hoá component dùng chung trên cả Web & Mobile App.',
            },
          ].map((fb, i) => (
            <article key={i} className="ux-card" style={{ gap: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                <span className="m3-mini-pill spark">{fb.tag}</span>
                <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{fb.date}</span>
              </div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.62, color: 'var(--text-strong)' }}>"{fb.quote}"</p>
              <div style={{ fontSize: 12, color: 'var(--text-tertiary)', paddingTop: 8, borderTop: '1px solid var(--border-subtle)' }}>
                {fb.from}
              </div>
            </article>
          ))}
        </section>

        <Modal
          open={fb360ModalOpen}
          onClose={() => setFb360ModalOpen(false)}
          title="Gửi Feedback 360 ẩn danh"
          subtitle="Người nhận chỉ thấy nội dung góp ý, không thấy danh tính người gửi"
          footer={
            <>
              <button type="button" className="btn btn-secondary" onClick={() => setFb360ModalOpen(false)}>Huỷ</button>
              <button type="submit" form="fb360-form" className="btn btn-primary">Gửi ẩn danh</button>
            </>
          }
        >
          <form id="fb360-form" onSubmit={handleSendFb360} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label className="field-label">Đồng nghiệp nhận góp ý</label>
              <select className="select" value={fbRecipient} onChange={(e) => setFbRecipient(e.target.value)}>
                <option value="Phạm Gia Huy">Phạm Gia Huy · Frontend Engineer</option>
                <option value="Trần Thanh Mai">Trần Thanh Mai · Product Manager</option>
                <option value="Lê Bảo Ngọc">Lê Bảo Ngọc · Communication Lead</option>
              </select>
            </div>
            <div>
              <label className="field-label">Điều bạn đánh giá cao (Keep doing) *</label>
              <textarea className="textarea" required value={fbStrength} onChange={(e) => setFbStrength(e.target.value)} placeholder="Chia sẻ cụ thể một tình huống bạn thấy đồng đội làm rất tốt..." />
            </div>
            <div>
              <label className="field-label">Gợi ý để tốt hơn nữa (Even better if)</label>
              <textarea className="textarea" value={fbImprove} onChange={(e) => setFbImprove(e.target.value)} placeholder="Gợi ý mang tính xây dựng..." />
            </div>
          </form>
        </Modal>
      </div>
    );
  }

  /* ========================================================================
     SECONDARY OKR VIEWS (company, technology, team, projects)
     ======================================================================== */
  if (section !== 'my-eks') {
    const metaMap: Record<string, { title: string; subtitle: string; items: { code: string; name: string; owner: string; pct: number }[] }> = {
      company: {
        title: 'OKR Công ty · iKame',
        subtitle: `Định hướng chiến lược cấp công ty kỳ ${period}`,
        items: [
          { code: 'O1', name: 'Xây dựng hệ sinh thái sản phẩm nội bộ AI-Native nâng hiệu suất toàn công ty', owner: 'Ban Điều hành', pct: 72 },
          { code: 'O2', name: 'Tăng trưởng doanh thu mảng iKame Apps & Games vượt mốc 140% kế hoạch', owner: 'Product & Growth', pct: 76 },
          { code: 'O3', name: 'Đạt chỉ số gắn kết nhân sự (eNPS) ≥70 và 100% onboarding chuẩn hoá', owner: 'P&OD × COM', pct: 68 },
        ],
      },
      technology: {
        title: 'OKR Khối · Technology',
        subtitle: `Hạ tầng, MCP Framework & Nền tảng dữ liệu ${period}`,
        items: [
          { code: 'T1', name: 'Chuẩn hoá MCP Framework dùng chung kết nối 7 hệ thống cốt lõi', owner: 'AI Platform (Tâm Trần)', pct: 78 },
          { code: 'T2', name: 'Nâng cấp SSO Passkey đạt 99.95% uptime toàn bộ công cụ nội bộ', owner: 'ITPlatform', pct: 86 },
        ],
      },
      team: {
        title: 'Team OKR · Business Management',
        subtitle: `Mục tiêu chung của đội ngũ BM ${period}`,
        items: [
          { code: 'BM1', name: 'Đưa My iKame đạt WAU ≥80% và mức hài lòng ≥4.2/5 trong H2/2026', owner: 'Nguyễn Việt Dũng', pct: 68 },
          { code: 'BM2', name: 'Triển khai iGoal V2 và iWiki 4.0 vận hành mượt toàn công ty', owner: 'Trần Thanh Mai', pct: 72 },
        ],
      },
      projects: {
        title: 'Dự án trọng điểm',
        subtitle: `Theo dõi tiến độ các sáng kiến liên phòng ban ${period}`,
        items: [
          { code: 'PRJ-01', name: 'My iKame Employee Suite (Material Design 3 Expressive)', owner: 'Team BM', pct: 84 },
          { code: 'PRJ-02', name: 'iWiki 4.0 Editorial & AI Knowledge Synthesis', owner: 'BM × AI Platform', pct: 76 },
          { code: 'PRJ-03', name: 'iCheck Real-time Sync & Team Presence', owner: 'BM × P&OD', pct: 88 },
        ],
      },
    };

    const view = metaMap[section] || metaMap.company;
    return (
      <div className="ux-page">
        <header className="ux-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 13 }}>
              <OfficialAppGlyph brandId="igoal" size={30} />
            </span>
            <div>
              <h1 className="ux-title">{view.title}</h1>
              <p className="ux-sub">{view.subtitle}</p>
            </div>
          </div>
          <select className="select" style={{ width: 148, borderRadius: 'var(--r-full)', fontWeight: 600 }} value={period} onChange={(e) => setPeriod(e.target.value)}>
            <option value="H2 2026">H2 2026</option>
            <option value="H1 2026">H1 2026</option>
            <option value="EKS Onboarding">EKS Onboarding</option>
          </select>
        </header>

        <section className="ux-card">
          <div className="clean-list">
            {view.items.map((it) => (
              <div key={it.code} className="clean-row" style={{ gap: 18 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, flex: 1, minWidth: 0 }}>
                  <span className="m3-mini-pill spark" style={{ height: 24, padding: '0 10px', fontWeight: 700 }}>{it.code}</span>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)' }}>{it.name}</div>
                    <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>{it.owner}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: 165, flexShrink: 0 }}>
                  <div className="progress-track" style={{ height: 8 }}>
                    <div className="progress-fill" style={{ width: `${it.pct}%`, background: barColor(it.pct) }} />
                  </div>
                  <span className="tabular" style={{ fontSize: 13.5, fontWeight: 700, width: 36, textAlign: 'right', color: 'var(--text-strong)' }}>
                    {it.pct}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  /* ========================================================================
     MAIN SCREEN: My EKS (3 Directions + 4-Category Reports + Quick Checkpoint)
     ======================================================================== */
  return (
    <div className="ux-page">
      {/* 1. Luminous M3 iGoal Masthead */}
      <header className="ux-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <span className="m3-logo-tile" style={{ width: 44, height: 44, borderRadius: 14 }}>
            <OfficialAppGlyph brandId="igoal" size={32} />
          </span>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h1 className="ux-title">iGoal V2 · My EKS</h1>
              <span className="m3-mini-pill spark">3 hướng EKS · {period}</span>
            </div>
            <p className="ux-sub">
              Thiết lập kỳ vọng Bản thân · Team · Công ty, báo cáo 4 hạng mục và sẵn sàng cho Checkpoint 6 bước
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <select
            className="select"
            style={{ width: 152, borderRadius: 'var(--r-full)', fontWeight: 600, height: 38 }}
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            aria-label="Chọn kỳ OKR"
          >
            <option value="H2 2026">H2 2026</option>
            <option value="H1 2026">H1 2026</option>
            <option value="EKS Onboarding">EKS Onboarding</option>
          </select>
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => setReportModalOpen(true)}>
            <ClipboardList size={14} /> Viết báo cáo
          </button>
          <button type="button" className="m3-cta-primary" style={{ height: 38, padding: '0 16px', fontSize: 13 }} onClick={openUpdate}>
            <RefreshCw size={14} /> Check-in tiến độ
          </button>
        </div>
      </header>

      {/* 2. M3 Segmented Sub-tabs + 3-Direction Filter */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12, flexWrap: 'wrap' }}>
        <div className="m3-segmented">
          <button type="button" className={`m3-seg-btn ${tab === 'eks' ? 'active' : ''}`} onClick={() => setTab('eks')}>
            <Target size={14} /> Kỳ vọng (EKS)
          </button>
          <button type="button" className={`m3-seg-btn ${tab === 'reports' ? 'active' : ''}`} onClick={() => setTab('reports')}>
            <FileText size={14} /> Báo cáo ({reports.length})
          </button>
          <button type="button" className={`m3-seg-btn ${tab === 'feedback' ? 'active' : ''}`} onClick={() => setTab('feedback')}>
            <MessageSquareText size={14} /> Góp ý
          </button>
        </div>

        {tab === 'eks' && (
          <div className="m3-chips">
            {(['Tất cả', 'Công ty', 'Team', 'Bản thân'] as ('Tất cả' | EksDirection)[]).map((dir) => (
              <button
                key={dir}
                type="button"
                className={`m3-chip ${directionFilter === dir ? 'active' : ''}`}
                onClick={() => setDirectionFilter(dir)}
              >
                {directionFilter === dir && <Check size={12} />}
                {dir}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* 3. Main Content + Right Profile & Quick Jump Rail */}
      <div className="layout-with-rail" style={{ gridTemplateColumns: 'minmax(0, 1fr) 280px' }}>
        {tab === 'eks' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            {visibleEks.map((e) => {
              const dirTone = DIRECTION_STYLE[e.direction];
              return (
                <section key={e.code} className="ux-card" style={{ gap: 14 }}>
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12, flex: 1, minWidth: 0 }}>
                      <span
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: 10,
                          background: 'linear-gradient(135deg, #FF8F4C 0%, #F76226 100%)',
                          color: '#ffffff',
                          fontSize: 12,
                          fontWeight: 700,
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          marginTop: 1,
                        }}
                      >
                        {e.code}
                      </span>
                      <div style={{ minWidth: 0 }}>
                        <span className="m3-mini-pill" style={{ background: dirTone.bg, color: dirTone.fg, marginBottom: 6 }}>
                          Hướng {e.direction}
                        </span>
                        <div style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: 15.5, color: 'var(--text-strong)', lineHeight: 1.4 }}>
                          {e.title}
                        </div>
                      </div>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: 150, flexShrink: 0, marginTop: 4 }}>
                      <div className="progress-track" style={{ height: 9 }}>
                        <div className="progress-fill" style={{ width: `${e.progress}%`, background: barColor(e.progress) }} />
                      </div>
                      <span className="tabular" style={{ fontSize: 14, fontWeight: 700, width: 36, textAlign: 'right', color: 'var(--text-strong)' }}>
                        {e.progress}%
                      </span>
                    </div>
                  </div>

                  {/* Child KS Rows */}
                  <div className="clean-list" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 4 }}>
                    {e.kss.map((ks) => (
                      <div key={ks.code} className="clean-row" style={{ gap: 16 }}>
                        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flex: 1, minWidth: 0 }}>
                          <span style={{ fontSize: 11.5, fontWeight: 700, color: 'var(--ikame-orange)', minWidth: 30, marginTop: 2 }}>
                            {ks.code}
                          </span>
                          <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.52 }}>
                            {ks.title}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: 150, flexShrink: 0 }}>
                          <div className="progress-track" style={{ height: 7 }}>
                            <div className="progress-fill" style={{ width: `${ks.progress}%`, background: barColor(ks.progress) }} />
                          </div>
                          <span className="tabular" style={{ fontSize: 12.5, fontWeight: 600, width: 36, textAlign: 'right', color: 'var(--text-secondary)' }}>
                            {ks.progress}%
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}

            <button type="button" className="btn btn-secondary" style={{ alignSelf: 'flex-start' }} onClick={() => setCreateModalOpen(true)}>
              <Plus size={15} /> Thêm Kết quả then chốt (KS)
            </button>
          </div>
        )}

        {tab === 'reports' && (
          <section className="ux-card" style={{ gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
              <div>
                <h2 className="ux-card-title">Báo cáo 4 hạng mục (Tuần · Tức thời · Cuộc họp · Check-in)</h2>
                <p className="ux-sub" style={{ marginTop: 2 }}>Lưu căn cứ xuyên suốt kỳ để tự động tổng hợp vào Checkpoint 6 bước</p>
              </div>
              <button type="button" className="btn btn-primary btn-sm" onClick={() => setReportModalOpen(true)}>
                <Plus size={14} /> Tạo báo cáo
              </button>
            </div>
            <div className="clean-list">
              {reports.map((rep) => (
                <div key={rep.id} className="clean-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 6 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', justifyContent: 'space-between' }}>
                    <span className="m3-mini-pill info">{rep.category}</span>
                    <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{rep.date} · {rep.sharedTo}</span>
                  </div>
                  <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)' }}>{rep.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{rep.summary}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {tab === 'feedback' && (
          <section className="ux-card" style={{ gap: 12 }}>
            <h2 className="ux-card-title">Góp ý từ Quản lý & Đồng đội</h2>
            <div className="clean-list">
              <div className="clean-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                <div style={{ fontWeight: 700, color: 'var(--text-strong)' }}>Nguyễn Thành Long · BM Lead</div>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  "Hướng thiết kế My iKame dạng App Tổng đồng bộ phong cách Google Material 3 & màu cam iKame rất thuyết phục. Giữ nhịp độ này cho Pilot nhé!"
                </div>
              </div>
              <div className="clean-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
                <div style={{ fontWeight: 700, color: 'var(--text-strong)' }}>Nguyễn Thị Nguyệt · P&OD</div>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                  "Hành trình 60 ngày và luồng EKS Onboarding đã rất rõ ràng, tinh gọn cho New iKamer."
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Right Profile & Quick Jump Rail */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div className="ux-card" style={{ gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Avatar person={currentPerson} size={46} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{currentPerson.name}</div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>{currentPerson.title}</div>
              </div>
            </div>

            <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                <span style={{ color: 'var(--text-tertiary)' }}>Tiến độ {period}</span>
                <strong className="tabular" style={{ color: 'var(--ikame-orange)' }}>{avgProgress}%</strong>
              </div>
              <div className="progress-track" style={{ height: 7 }}>
                <div className="progress-fill" style={{ width: `${avgProgress}%`, background: 'linear-gradient(90deg, #F76226 0%, #FFB347 100%)' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginTop: 2 }}>
                <span style={{ color: 'var(--text-tertiary)' }}>Nhịp Check-in</span>
                <span style={{ color: 'var(--success-fg)', display: 'inline-flex', alignItems: 'center', gap: 4, fontWeight: 600 }}>
                  <CheckCircle2 size={12.5} /> Đúng hạn
                </span>
              </div>
            </div>

            <button
              type="button"
              className="ux-action-tile"
              style={{ justifyContent: 'space-between' }}
              onClick={() => navigate('/igoal/checkpoint')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Compass size={14} style={{ color: 'var(--ikame-orange)' }} /> Checkpoint 6 bước
              </span>
              <ArrowRight size={13} />
            </button>

            <button
              type="button"
              className="ux-action-tile"
              style={{ justifyContent: 'space-between' }}
              onClick={() => navigate('/igoal/feedback-360')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
                <Award size={14} style={{ color: 'var(--brand-primary-fg)' }} /> Feedback 360 ẩn danh
              </span>
              <ArrowRight size={13} />
            </button>
          </div>
        </aside>
      </div>

      {/* Update Progress Modal */}
      <Modal
        open={updateModalOpen}
        onClose={() => setUpdateModalOpen(false)}
        title={`Check-in tiến độ My EKS (${period})`}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setUpdateModalOpen(false)}>Huỷ</button>
            <button type="button" className="btn btn-primary" onClick={saveProgress}>Lưu tiến độ</button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {eksList.map((e, ei) => (
            <div key={e.code}>
              <div style={{ fontWeight: 700, fontSize: 13.5, marginBottom: 8 }}>{e.code} ({e.direction}): {e.title}</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                {e.kss.map((ks, ki) => {
                  const key = `${ei}-${ki}`;
                  const val = draftProgress[key] ?? ks.progress;
                  return (
                    <div key={ks.code} className="card-sunk" style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                      <div style={{ flex: 1, fontSize: 12.5 }}>
                        <strong>{ks.code}:</strong> {ks.title.slice(0, 78)}...
                      </div>
                      <input
                        type="range"
                        min={0}
                        max={100}
                        value={val}
                        onChange={(ev) => setDraftProgress((prev) => ({ ...prev, [key]: Number(ev.target.value) }))}
                        style={{ width: 92 }}
                      />
                      <span className="tabular" style={{ width: 34, fontWeight: 700, fontSize: 12.5, textAlign: 'right' }}>
                        {val}%
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </Modal>

      {/* Create New KS Modal */}
      <Modal
        open={createModalOpen}
        onClose={() => setCreateModalOpen(false)}
        title="Thêm Kết quả then chốt (KS)"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setCreateModalOpen(false)}>Huỷ</button>
            <button type="submit" form="create-ks-form" className="btn btn-primary">Thêm KS</button>
          </>
        }
      >
        <form id="create-ks-form" onSubmit={handleCreateKs} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div>
            <label className="field-label">Thuộc Kỳ vọng (E)</label>
            <select className="select" value={selectedEIdx} onChange={(e) => setSelectedEIdx(Number(e.target.value))}>
              {eksList.map((ex, i) => (
                <option key={ex.code} value={i}>{ex.code} ({ex.direction}) — {ex.title.slice(0, 56)}...</option>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label">Mô tả Kết quả then chốt (KS)</label>
            <textarea className="textarea" required value={newTitle} onChange={(e) => setNewTitle(e.target.value)} placeholder="VD: Đạt ≥85% hài lòng cho giao diện mới trên toàn công ty..." />
          </div>
        </form>
      </Modal>

      {/* Create 4-Category Report Modal (Tuần / Tức thời / Cuộc họp / Check-in) */}
      <Modal
        open={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        title="Tạo báo cáo mới trên iGoal V2"
        subtitle="Chọn đúng 1 trong 4 hạng mục chuẩn iGoal V2 để lưu làm căn cứ Checkpoint"
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setReportModalOpen(false)}>Huỷ</button>
            <button type="submit" form="create-report-form" className="btn btn-primary">Gửi báo cáo</button>
          </>
        }
      >
        <form id="create-report-form" onSubmit={handleCreateReport} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
          <div>
            <label className="field-label">Hạng mục báo cáo</label>
            <div className="m3-chips">
              {(['Tuần', 'Tức thời', 'Cuộc họp', 'Check-in'] as ReportCategory[]).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`m3-chip ${reportCat === cat ? 'active' : ''}`}
                  onClick={() => setReportCat(cat)}
                >
                  {reportCat === cat && <Check size={12} />}
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="field-label">Tiêu đề báo cáo *</label>
            <input className="input" required value={reportTitle} onChange={(e) => setReportTitle(e.target.value)} placeholder={`Báo cáo ${reportCat} · Cập nhật tiến độ...`} />
          </div>
          <div>
            <label className="field-label">Nội dung & kết quả nổi bật</label>
            <textarea className="textarea" rows={3} value={reportBody} onChange={(e) => setReportBody(e.target.value)} placeholder="Tóm tắt kết quả đã đạt được, vướng mắc cần hỗ trợ và kế hoạch tiếp theo..." />
          </div>
        </form>
      </Modal>
    </div>
  );
};
