import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock,
  FileText,
  FolderKanban,
  MessageSquareText,
  Minus,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Send,
  SlidersHorizontal,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, Modal } from '../components/UI';
import { OfficialAppGlyph } from '../lib/workspaceApps';

type EksDirection = 'Công ty' | 'Team' | 'Bản thân';
type ReportCategory = 'Báo cáo tuần' | 'Báo cáo tức thời' | 'Báo cáo cuộc họp' | 'Báo cáo check-in';

interface KsItem {
  code: string;
  title: string;
  progress: number;
  weight: number;
  unit: 'Phần trăm' | 'Số lượng';
}

interface ExpectationItem {
  code: string;
  direction: EksDirection;
  title: string;
  desc: string;
  progress: number;
  kss: KsItem[];
}

interface ReportEntry {
  id: string;
  category: ReportCategory;
  title: string;
  date: string;
  isDraft?: boolean;
  manager: string;
  sections: { heading: string; bullets: string[] }[];
}

const WEIGHT_COLORS = ['#1A73E8', '#188038', '#F9AB00', '#9333EA', '#F76226'];

const INITIAL_EKS: ExpectationItem[] = [
  {
    code: 'E1',
    direction: 'Công ty',
    title: 'Xây dựng My iKame, iGoal và iWiki thành các sản phẩm nội bộ tạo giá trị lớn và có chất lượng cao',
    desc: 'Đồng bộ trải nghiệm nhân sự nội bộ trên một điểm vào thống nhất, tinh gọn theo chuẩn Google Material 3.',
    progress: 62,
    kss: [
      {
        code: 'KS1',
        title: 'Launch và vận hành My iKame toàn công ty; đạt WAU ≥80%, điểm hài lòng trung bình ≥4/5 và duy trì hết Q4',
        progress: 72,
        weight: 25,
        unit: 'Phần trăm',
      },
      {
        code: 'KS2',
        title: 'Hoàn thiện hành trình onboarding 60 ngày cho nhân sự mới 100% trên My iKame cùng kỳ EKS Onboarding riêng',
        progress: 80,
        weight: 25,
        unit: 'Phần trăm',
      },
      {
        code: 'KS3',
        title: 'Xây dựng iGoal theo 3 giai đoạn Thiết lập – Bám sát – Đánh giá, đạt MAU ≥70% và ≥80% mục tiêu cảnh báo kịp thời',
        progress: 65,
        weight: 25,
        unit: 'Phần trăm',
      },
      {
        code: 'KS4',
        title: 'Launch iWiki toàn công ty; đạt MAU >60%, AI Answer Accuracy >75% và giải quyết ít nhất 2 bài toán P&OD/COM',
        progress: 65,
        weight: 25,
        unit: 'Phần trăm',
      },
    ],
  },
  {
    code: 'E2',
    direction: 'Team',
    title: 'Đưa team BM đạt level AI-Native, vận hành & phát triển sản phẩm hiệu quả với AI Agent',
    desc: 'Chuẩn hoá quy trình làm sản phẩm ứng dụng AI Agent cho PM, Dev, Design, QA trong toàn bộ Business Management.',
    progress: 58,
    kss: [
      {
        code: 'KS1',
        title: 'Hoàn thiện và áp dụng thực tế AI-Native Product Operating System kèm bộ Agents Kit hỗ trợ PM, Dev, Design, QA',
        progress: 68,
        weight: 35,
        unit: 'Phần trăm',
      },
      {
        code: 'KS2',
        title: '100% dự án mới có tài liệu chuẩn hoá (problem context, owner, quality gate, decision log, release evidence)',
        progress: 52,
        weight: 35,
        unit: 'Phần trăm',
      },
      {
        code: 'KS3',
        title: 'Triển khai Product Health Dashboard theo dõi sức khoẻ sản phẩm, milestone và rủi ro theo thời gian thực',
        progress: 55,
        weight: 30,
        unit: 'Phần trăm',
      },
    ],
  },
];

const INITIAL_REPORTS: ReportEntry[] = [
  {
    id: 'rep-1',
    category: 'Báo cáo tuần',
    title: 'Báo cáo tuần, ngày 29/11',
    date: '29/11/2026',
    isDraft: true,
    manager: 'Nguyễn Đức Long',
    sections: [
      {
        heading: '1. Kết quả tuần',
        bullets: [
          'iGoal: Hoàn thiện nâng cấp UI/UX luồng Checkpoint 5 bước & chỉnh sửa trọng số EKS 100/100.',
          'iWiki: Nâng cấp trang đọc editorial, tìm kiếm AI Overview 2 cột và thư mục Space My iKame.',
          'My iKame: Đồng bộ 9 sản phẩm lõi, dải logo chạy ngang và tuỳ chỉnh thanh Topbar 1 chạm.',
        ],
      },
      {
        heading: '2. Khó khăn',
        bullets: [
          'Cần thêm ảnh màn hình production thực tế cho iFinance và iHiring để hoàn thiện trang giới thiệu.',
        ],
      },
      {
        heading: '3. Kế hoạch tuần tới',
        bullets: [
          'Chốt nghiệm thu bản prototype v2 cùng P&OD và COM.',
          'Khởi động nhóm Pilot 30 iKamers trong tuần đầu tháng 12.',
        ],
      },
    ],
  },
  {
    id: 'rep-2',
    category: 'Báo cáo check-in',
    title: 'Báo cáo check-in, ngày 26/11',
    date: '26/11/2026',
    isDraft: true,
    manager: 'Nguyễn Đức Long',
    sections: [
      {
        heading: 'E1 · Hệ sinh thái My iKame, iGoal & iWiki (48% → 62%)',
        bullets: [
          'KS1 (My iKame): Hoàn tất luồng chấm công 1 chạm, Quick Actions và App Hub cộng đồng.',
          'KS4 (iWiki): Tích hợp tìm kiếm AI trích nguồn đạt 94% độ liên quan trên tập câu hỏi P&OD.',
        ],
      },
      {
        heading: 'Bước tiếp theo',
        bullets: [
          'Thu thập phản hồi từ team BM và hoàn thiện checklist bàn giao QA.',
        ],
      },
    ],
  },
  {
    id: 'rep-3',
    category: 'Báo cáo tuần',
    title: 'Báo cáo tuần, ngày 23/11',
    date: '23/11/2026',
    manager: 'Nguyễn Đức Long',
    sections: [
      {
        heading: '1. Kết quả tuần',
        bullets: [
          'Tổ chức kick-off dự án My iKame v2, chốt bộ nhận diện logo cam iKame thống nhất.',
          'Hỗ trợ QA Agent đóng gói bộ checklist kiểm thử tự động cho 3 sản phẩm lõi.',
        ],
      },
      {
        heading: '2. Kế hoạch tuần tới',
        bullets: [
          'Triển khai nâng cấp trải nghiệm đồng bộ giữa iCheck, iGoal và iWiki.',
        ],
      },
    ],
  },
];

// Authentic 5-Step Checkpoint from iGoal production!
const CHECKPOINT_STEPS = [
  {
    step: 1,
    title: 'Cập nhật tiến độ EKS',
    status: 'done' as const,
    statusText: 'Hoàn thành',
    headline: 'Bước 1: Cập nhật tiến độ EKS',
    desc: 'Bạn đã rà soát toàn bộ tiến độ các Kỳ vọng (E1, E2) và trọng số các Kết quả then chốt (KS) cho kỳ H2/2026.',
    tips: ['Kiểm tra lại các báo cáo check-in và nhật ký đóng góp trong 6 tháng qua.', 'Đảm bảo tổng trọng số các KS trong mỗi E đạt đủ 100/100.'],
  },
  {
    step: 2,
    title: 'Viết tự đánh giá',
    status: 'done' as const,
    statusText: 'Hoàn thành',
    headline: 'Bước 2: Viết tự đánh giá',
    desc: 'Bản tự đánh giá của bạn đã được lưu hoàn chỉnh và gửi trước cho Quản lý trực tiếp để chuẩn bị trao đổi.',
    tips: ['Nêu rõ kết quả đo lường được kèm minh chứng cụ thể.', 'Chia sẻ thẳng thắn điểm làm tốt và kỹ năng muốn đầu tư thêm ở kỳ tới.'],
  },
  {
    step: 3,
    title: 'Họp 1-1 với quản lý',
    status: 'done' as const,
    statusText: 'Hoàn thành',
    headline: 'Bước 3: Họp 1-1 với quản lý',
    desc: 'Buổi họp 1-1 sắp diễn ra / đã hoàn tất — hãy chuẩn bị kỹ để có một cuộc trao đổi chân thành, cởi mở cùng manager, nhìn lại chặng đường đã qua và hướng tới những bước tiến mới.',
    tips: ['Xem lại bản tự đánh giá và tổng hợp các góc nhìn từ Feedback 360 ẩn danh.', 'Thống nhất 2–3 ưu tiên phát triển lớn nhất cho kỳ tiếp theo.'],
  },
  {
    step: 4,
    title: 'Gửi kết quả',
    status: 'active' as const,
    statusText: 'Đang thực hiện',
    headline: 'Bước 4: Quản lý hiệu chỉnh & Gửi kết quả',
    desc: 'Quản lý trực tiếp và P&OD đang hoàn tất hiệu chỉnh công bằng cấp phòng ban trước khi gửi kết quả chính thức tới bạn.',
    tips: ['Bạn sẽ nhận thông báo ngay trên My iKame khi biên bản kết quả sẵn sàng.'],
  },
  {
    step: 5,
    title: 'Xác nhận kết quả',
    status: 'pending' as const,
    statusText: 'Chờ mở',
    headline: 'Bước 5: Xác nhận kết quả',
    desc: 'Xem chi tiết nhận xét cuối kỳ, xác nhận hoàn tất Checkpoint H2/2026 và mở kỳ EKS mới.',
    tips: ['Có thể ghi chú thêm kỳ vọng nghề nghiệp để Quản lý đồng hành ngay từ đầu kỳ mới.'],
  },
];

// Authentic Feedback 360 Assigned Colleagues & Anonymous Animal Avatars!
const INITIAL_FB_SENT = [
  { id: 'f1', name: 'Nguyễn Đức Long', role: 'Business Management Platform & IT Manager', done: true },
  { id: 'f2', name: 'Lê Trung', role: 'UI/UX Designer · Business Management Platform', done: true },
  { id: 'f3', name: 'Trần Đức Phú', role: 'Full-Stack Developer · Business Management Platform', done: true },
  { id: 'f4', name: 'Vũ Minh Hiếu', role: 'AI Engineer · Technology', done: true },
  { id: 'f5', name: 'Nguyễn Vũ Trọng Tuấn', role: 'Automate Engineer · Business Solution Platform', done: false, onboarding: true },
  { id: 'f6', name: 'Ngô Thị Huyền', role: 'QA · Business Management Platform', done: false },
];

const RECEIVED_ANIMAL_FEEDBACKS = [
  {
    id: 'an-1',
    alias: 'Thỏ ẩn danh',
    emoji: '🐰',
    bg: '#E6F4EA',
    date: '25/11/2026',
    keepDoing: 'Tư duy tinh gọn trải nghiệm rất sắc sảo — cách hợp nhất My iKame, iCheck, iGoal và iWiki thành một điểm chạm giúp team giảm hẳn thao tác chuyển tab.',
    betterIf: 'Nên chia sẻ sớm hơn các bản mẫu giao diện trên iWiki để đội Dev & QA chủ động review trước Sprint.',
  },
  {
    id: 'an-2',
    alias: 'Cá mập ẩn danh',
    emoji: '🦈',
    bg: '#E8F0FE',
    date: '23/11/2026',
    keepDoing: 'Quyết đoán trong việc ưu tiên phạm vi MVP, luôn bảo vệ trải nghiệm người dùng cuối trước các yêu cầu rườm rà.',
    betterIf: 'Có thể tổ chức thêm buổi đồng bộ ngắn 15 phút giữa tuần với team P&OD để chốt nhanh các điểm chạm chính sách.',
  },
  {
    id: 'an-3',
    alias: 'Báo ẩn danh',
    emoji: '🐆',
    bg: '#FEF7E0',
    date: '21/11/2026',
    keepDoing: 'Tốc độ học và ứng dụng AI Agent / Vibe Coding cực nhanh, truyền cảm hứng rõ rệt cho cả team BM.',
    betterIf: 'Đóng gói thêm template prompt chuẩn để thành viên mới áp dụng được ngay.',
  },
  {
    id: 'an-4',
    alias: 'Gấu xám ẩn danh',
    emoji: '🐻',
    bg: '#FCE8E6',
    date: '19/11/2026',
    keepDoing: 'Lắng nghe góp ý cởi mở, xử lý feedback sau mỗi lần release rất nhanh và có trách nhiệm.',
    betterIf: 'Giữ nhịp báo cáo tuần đều đặn để các team liên quan dễ nắm tiến độ chung.',
  },
  {
    id: 'an-5',
    alias: 'Mèo ẩn danh',
    emoji: '🐱',
    bg: '#F3E8FD',
    date: '18/11/2026',
    keepDoing: 'Chú ý tới từng tiểu tiết UI/UX nhỏ nhất, từ micro-interaction đến màu thương hiệu cam iKame.',
    betterIf: 'Tiếp tục duy trì tiêu chuẩn thiết kế sạch thoáng như hiện tại cho cả phiên bản Mobile App.',
  },
];

const PROJECTS_LIST = [
  {
    id: 'my-ikame',
    name: 'My iKame',
    owner: 'Nguyễn Việt Dũng',
    dept: 'Technology',
    team: 'Business Management',
    tags: ['Công nghệ', 'Sản phẩm riêng'],
    goalTitle: 'Xây dựng điểm vào thống nhất cho toàn bộ iKamers đạt WAU ≥80% và hài lòng ≥4.2/5',
    progress: 72,
    krs: [
      { code: 'KR1', title: 'Launch My iKame toàn công ty với 4 luồng cốt lõi Home, App Hub, Trợ lý AI và Hồ sơ HRIS', pct: 80 },
      { code: 'KR2', title: 'Hoàn thiện Hành trình 60 ngày cho 100% New iKamer và đạt điểm hài lòng ≥4.3/5', pct: 74 },
      { code: 'KR3', title: 'Triển khai Pilot 4 tuần với 30 iKamers và xử lý dứt điểm toàn bộ phản hồi ưu tiên', pct: 62 },
    ],
  },
  {
    id: 'iwiki',
    name: 'iWiki',
    owner: 'Nguyễn Việt Dũng',
    dept: 'Technology',
    team: 'Business Management',
    tags: ['Công nghệ', 'Sản phẩm riêng'],
    goalTitle: 'Xây dựng iWiki trở thành nền tảng tri thức chính thống, được tin dùng và hỏi đáp AI chuẩn nguồn',
    progress: 68,
    krs: [
      { code: 'KR1', title: 'Launch iWiki tích hợp AI Overview trích nguồn chính xác ≥75%', pct: 75 },
      { code: 'KR2', title: 'Chuẩn hoá 6 thư mục Space cốt lõi cho P&OD, COM, Technology và Finance', pct: 60 },
    ],
  },
  {
    id: 'igoal',
    name: 'iGoal',
    owner: 'Nguyễn Việt Dũng',
    dept: 'Technology',
    team: 'Business Management',
    tags: ['Công nghệ', 'Sản phẩm riêng'],
    goalTitle: 'Nâng cấp iGoal trở thành nền tảng vận hành mục tiêu và hiệu suất được sử dụng thường xuyên tại iKame',
    progress: 64,
    krs: [
      { code: 'KR1', title: 'Hoàn thiện 100% tính năng P0/P1 giai đoạn Thiết lập mục tiêu (OKR / EKS & Trọng số)', pct: 80 },
      { code: 'KR2', title: 'Hoàn thiện giai đoạn Bám sát mục tiêu (Báo cáo tuần, Báo cáo check-in, Nhắc nhịp tự động)', pct: 65 },
      { code: 'KR3', title: 'Sẵn sàng production cho kỳ Checkpoint 5 bước & Feedback 360 ẩn danh H2/2026', pct: 55 },
    ],
  },
];

function barColor(pct: number): string {
  if (pct < 30) return '#EA4335';
  if (pct < 70) return '#F9AB00';
  return '#188038';
}

export const IGoalAppPage: React.FC = () => {
  const { section = 'my-eks' } = useParams();
  const navigate = useNavigate();
  const { currentPerson, lens, openAiWithPrompt, pushToast } = useApp();

  const [period, setPeriod] = useState(lens === 'ikamer_new' ? 'EKS Onboarding' : 'H2 2026');
  const [subTab, setSubTab] = useState<'eks_reports' | 'feedback' | 'history'>('eks_reports');
  const [eksList, setEksList] = useState<ExpectationItem[]>(INITIAL_EKS);
  const [reports, setReports] = useState<ReportEntry[]>(INITIAL_REPORTS);
  const [selectedReportId, setSelectedReportId] = useState<string>(INITIAL_REPORTS[0].id);
  const [reportFilter, setReportFilter] = useState<'Tất cả' | ReportCategory>('Tất cả');

  // Interactive Checkpoint 5-Step Selection
  const [activeCheckpointStep, setActiveCheckpointStep] = useState<number>(3);

  // Feedback 360 states
  const [fbTab, setFbTab] = useState<'sent' | 'received'>('sent');
  const [fbSentList, setFbSentList] = useState(INITIAL_FB_SENT);
  const [selectedAnimalId, setSelectedAnimalId] = useState<string | null>(RECEIVED_ANIMAL_FEEDBACKS[0].id);
  const [fbModalTarget, setFbModalTarget] = useState<string | null>(null);
  const [fbStrength, setFbStrength] = useState('');
  const [fbImprove, setFbImprove] = useState('');

  // Projects states
  const [projectQuery, setProjectQuery] = useState('');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Modals & Drawers (Authentic iGoal Flows!)
  const [updateModalOpen, setUpdateModalOpen] = useState(false);
  const [draftProgress, setDraftProgress] = useState<Record<string, number>>({});
  const [editingEksIdx, setEditingEksIdx] = useState<number | null>(null);
  const [drawerTab, setDrawerTab] = useState<'info' | 'weights'>('info');
  const [reportPickerOpen, setReportPickerOpen] = useState(false);
  const [reportComposerOpen, setReportComposerOpen] = useState(false);
  const [composerType, setComposerType] = useState<ReportCategory>('Báo cáo tuần');
  const [composerTitle, setComposerTitle] = useState('');
  const [composerDone, setComposerDone] = useState('');
  const [composerBlocker, setComposerBlocker] = useState('');
  const [composerNext, setComposerNext] = useState('');
  const [showPrevReportRef, setShowPrevReportRef] = useState(true);

  const visibleReports = useMemo(() => {
    if (reportFilter === 'Tất cả') return reports;
    return reports.filter((r) => r.category === reportFilter);
  }, [reports, reportFilter]);

  const activeReport =
    visibleReports.find((r) => r.id === selectedReportId) || visibleReports[0] || null;
  const previousReport = reports.find((r) => r.id !== activeReport?.id) || reports[0];

  const openUpdateProgress = () => {
    const map: Record<string, number> = {};
    eksList.forEach((e, ei) => {
      e.kss.forEach((ks, ki) => {
        map[`${ei}-${ki}`] = ks.progress;
      });
    });
    setDraftProgress(map);
    setUpdateModalOpen(true);
  };

  const handleSaveProgress = (e: React.FormEvent) => {
    e.preventDefault();
    setEksList((prev) =>
      prev.map((item, ei) => {
        const nextKss = item.kss.map((ks, ki) => ({
          ...ks,
          progress: draftProgress[`${ei}-${ki}`] ?? ks.progress,
        }));
        const totalW = nextKss.reduce((s, k) => s + k.weight, 0) || 100;
        const weighted = Math.round(nextKss.reduce((s, k) => s + (k.progress * k.weight) / totalW, 0));
        return { ...item, kss: nextKss, progress: weighted };
      })
    );
    setUpdateModalOpen(false);
    pushToast({ title: 'Đã cập nhật tiến độ My EKS', description: `Đồng bộ tự động vào kỳ ${period}.`, tone: 'success' });
  };

  const adjustKsWeight = (eIdx: number, ksIdx: number, delta: number) => {
    setEksList((prev) =>
      prev.map((item, ei) => {
        if (ei !== eIdx) return item;
        const nextKss = item.kss.map((ks, ki) =>
          ki === ksIdx ? { ...ks, weight: Math.max(0, Math.min(100, ks.weight + delta)) } : ks
        );
        return { ...item, kss: nextKss };
      })
    );
  };

  const distributeWeightsEvenly = (eIdx: number) => {
    setEksList((prev) =>
      prev.map((item, ei) => {
        if (ei !== eIdx) return item;
        const n = item.kss.length;
        const base = Math.floor(100 / n);
        const rem = 100 - base * n;
        const nextKss = item.kss.map((ks, ki) => ({
          ...ks,
          weight: base + (ki < rem ? 1 : 0),
        }));
        return { ...item, kss: nextKss };
      })
    );
    pushToast({ title: 'Đã chia đều trọng số (100/100)', tone: 'info' });
  };

  const openReportComposer = (type: ReportCategory) => {
    setReportPickerOpen(false);
    setComposerType(type);
    setComposerTitle(`${type}, ngày 29/11`);
    setComposerDone('');
    setComposerBlocker('');
    setComposerNext('');
    setReportComposerOpen(true);
  };

  // Auto-open manual weekly report / OKR progress modals when navigated from Home Quick Actions
  const [searchParams, setSearchParams] = useSearchParams();
  useEffect(() => {
    const action = searchParams.get('action');
    if (!action) return;
    if (action === 'weekly-report') {
      openReportComposer('Báo cáo tuần');
    } else if (action === 'update-progress') {
      openUpdateProgress();
    }
    setSearchParams({}, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handlePublishReport = (e: React.FormEvent, asDraft = false) => {
    e.preventDefault();
    const newRep: ReportEntry = {
      id: `rep-${Date.now()}`,
      category: composerType,
      title: composerTitle.trim() || `${composerType}, ngày 29/11`,
      date: '29/11/2026',
      isDraft: asDraft,
      manager: 'Nguyễn Đức Long',
      sections: [
        {
          heading: '1. Kết quả tuần',
          bullets: composerDone
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean),
        },
        ...(composerBlocker.trim()
          ? [{ heading: '2. Khó khăn', bullets: composerBlocker.split('\n').map((l) => l.trim()).filter(Boolean) }]
          : []),
        ...(composerNext.trim()
          ? [{ heading: '3. Kế hoạch tuần tới', bullets: composerNext.split('\n').map((l) => l.trim()).filter(Boolean) }]
          : []),
      ],
    };
    if (newRep.sections[0].bullets.length === 0) {
      newRep.sections[0].bullets = ['Cập nhật tiến độ My EKS và hoàn thiện hạng mục trọng tâm tuần này.'];
    }
    setReports((prev) => [newRep, ...prev]);
    setSelectedReportId(newRep.id);
    setReportComposerOpen(false);
    pushToast({
      title: asDraft ? 'Đã lưu bản nháp báo cáo' : `Đã gửi ${composerType} tới Nguyễn Đức Long`,
      tone: 'success',
    });
  };

  const handleSubmitFb360 = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fbModalTarget || !fbStrength.trim()) return;
    setFbSentList((prev) =>
      prev.map((item) => (item.name === fbModalTarget ? { ...item, done: true } : item))
    );
    pushToast({
      title: `Đã gửi Feedback 360 ẩn danh cho ${fbModalTarget}`,
      description: 'Danh tính của bạn được ẩn hoàn toàn với người nhận.',
      tone: 'success',
    });
    setFbModalTarget(null);
    setFbStrength('');
    setFbImprove('');
  };

  /* ========================================================================
     VIEW 1: CHECKPOINT 5 BƯỚC (Authentic iGoal Horizontal Stepper!)
     ======================================================================== */
  if (section === 'checkpoint') {
    const activeSt = CHECKPOINT_STEPS.find((s) => s.step === activeCheckpointStep) || CHECKPOINT_STEPS[2];
    return (
      <div className="ux-page">
        <header className="ux-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 13 }}>
              <OfficialAppGlyph brandId="igoal" size={30} />
            </span>
            <div>
              <h1 className="ux-title">Checkpoint · {period}</h1>
              <p className="ux-sub">Quy trình 5 bước minh bạch từ Tự đánh giá đến Họp 1-1 và Xác nhận kết quả</p>
            </div>
          </div>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => openAiWithPrompt('Gợi ý viết tự đánh giá Checkpoint H2/2026 dựa trên EKS của tôi')}
          >
            <Sparkles size={14} style={{ color: 'var(--ikame-orange)' }} /> AI gợi ý Tự đánh giá
          </button>
        </header>

        {/* Authentic 5-Step Horizontal Progress Rail */}
        <section className="ux-card" style={{ gap: 24, padding: '26px 28px' }}>
          <div className="ig-cp-rail">
            {CHECKPOINT_STEPS.map((st) => {
              const selected = st.step === activeCheckpointStep;
              return (
                <button
                  key={st.step}
                  type="button"
                  className={`ig-cp-step ${st.status} ${selected ? 'selected' : ''}`}
                  onClick={() => setActiveCheckpointStep(st.step)}
                >
                  <span className="ig-cp-circle">
                    {st.status === 'done' ? <Check size={14} /> : st.step}
                  </span>
                  <div style={{ textAlign: 'left', minWidth: 0 }}>
                    <div className="ig-cp-step-title">{st.title}</div>
                    <div className="ig-cp-step-status">{st.statusText}</div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="ig-cp-detail">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxWidth: 660 }}>
              <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 19, fontWeight: 700, color: 'var(--text-strong)' }}>
                {activeSt.headline}
              </h2>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--text-secondary)' }}>
                {activeSt.desc}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, marginTop: 4 }}>
                <button
                  type="button"
                  className="gprod-link-open"
                  style={{ border: 'none', background: 'transparent', padding: 0, fontSize: 13.5 }}
                  onClick={() => navigate('/iwiki/space/pod')}
                >
                  Tip để có buổi họp 1-1 hiệu quả <ArrowRight size={13.5} />
                </button>
                <button
                  type="button"
                  className="gprod-link-open"
                  style={{ border: 'none', background: 'transparent', padding: 0, fontSize: 13.5 }}
                  onClick={() => navigate('/igoal/my-eks')}
                >
                  Xem lại EKS &amp; bản tự đánh giá <ArrowRight size={13.5} />
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 10, paddingTop: 14, borderTop: '1px solid var(--border-subtle)' }}>
                {activeSt.tips.map((t) => (
                  <div key={t} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13, color: 'var(--text-secondary)' }}>
                    <CheckCircle2 size={14} style={{ color: 'var(--success-fg)', marginTop: 2, flexShrink: 0 }} />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  /* ========================================================================
     VIEW 2: FEEDBACK 360 (Gửi đi + Nhận được với Linh vật ẩn danh!)
     ======================================================================== */
  if (section === 'feedback-360') {
    const pendingCount = fbSentList.filter((f) => !f.done).length;
    const selectedAnimal = RECEIVED_ANIMAL_FEEDBACKS.find((a) => a.id === selectedAnimalId) || RECEIVED_ANIMAL_FEEDBACKS[0];

    return (
      <div className="ux-page">
        <header className="ux-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 13 }}>
              <OfficialAppGlyph brandId="igoal" size={30} />
            </span>
            <div>
              <h1 className="ux-title">Feedback 360</h1>
              <p className="ux-sub">Góp ý chân thành, ẩn danh hoàn toàn với người nhận trong kỳ {period}</p>
            </div>
          </div>

          <div className="m3-segmented">
            <button
              type="button"
              className={`m3-seg-btn ${fbTab === 'sent' ? 'active' : ''}`}
              onClick={() => setFbTab('sent')}
            >
              Gửi đi ({fbSentList.length})
            </button>
            <button
              type="button"
              className={`m3-seg-btn ${fbTab === 'received' ? 'active' : ''}`}
              onClick={() => setFbTab('received')}
            >
              Nhận được ({RECEIVED_ANIMAL_FEEDBACKS.length})
            </button>
          </div>
        </header>

        {fbTab === 'sent' ? (
          <section className="ux-card" style={{ gap: 14 }}>
            {pendingCount > 0 && (
              <div
                style={{
                  padding: '11px 16px',
                  borderRadius: 12,
                  background: 'rgba(249, 171, 0, 0.12)',
                  border: '1px solid rgba(249, 171, 0, 0.35)',
                  fontSize: 13,
                  fontWeight: 600,
                  color: 'var(--warning-fg)',
                }}
              >
                Bạn còn {pendingCount} đồng nghiệp cần hoàn thành Feedback 360 trong kỳ này.
              </div>
            )}

            <div className="clean-list">
              {fbSentList.map((col) => (
                <div key={col.id} className="clean-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 'var(--r-full)',
                        background: 'var(--bg-subtle)',
                        border: '1px solid var(--border-primary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 700,
                        fontSize: 13,
                        color: 'var(--text-strong)',
                        flexShrink: 0,
                      }}
                    >
                      {col.name.split(' ').slice(-1)[0][0]}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>
                        {col.name}
                        {col.onboarding && (
                          <span style={{ marginLeft: 8, fontSize: 11.5, fontWeight: 600, color: 'var(--brand-primary-fg)' }}>
                            · Onboarding
                          </span>
                        )}
                      </div>
                      <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)' }}>{col.role}</div>
                    </div>
                  </div>

                  {col.done ? (
                    <span className="badge badge-success">Đã góp ý</span>
                  ) : (
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      onClick={() => setFbModalTarget(col.name)}
                    >
                      <Send size={12.5} /> Góp ý ngay
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>
        ) : (
          <div className="ig-master-detail">
            <section className="ux-card" style={{ gap: 6, padding: 12 }}>
              {RECEIVED_ANIMAL_FEEDBACKS.map((fb) => {
                const active = fb.id === selectedAnimal.id;
                return (
                  <button
                    key={fb.id}
                    type="button"
                    className={`ig-list-item ${active ? 'active' : ''}`}
                    onClick={() => setSelectedAnimalId(fb.id)}
                  >
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 'var(--r-full)',
                        background: fb.bg,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: 17,
                        flexShrink: 0,
                      }}
                    >
                      {fb.emoji}
                    </span>
                    <div style={{ textAlign: 'left', minWidth: 0 }}>
                      <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>{fb.alias}</div>
                      <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>{fb.date}</div>
                    </div>
                  </button>
                );
              })}
            </section>

            <section className="ux-card" style={{ gap: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 'var(--r-full)',
                    background: selectedAnimal.bg,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 22,
                  }}
                >
                  {selectedAnimal.emoji}
                </span>
                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
                    {selectedAnimal.alias}
                  </div>
                  <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                    Gửi ngày {selectedAnimal.date} · Danh tính được bảo mật bởi iGoal
                  </div>
                </div>
              </div>

              <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--success-fg)' }}>Điểm mạnh nổi bật (Keep doing)</div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--text-strong)' }}>
                  {selectedAnimal.keepDoing}
                </p>
              </div>

              <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--brand-primary-fg)' }}>Gợi ý để tốt hơn nữa (Even better if)</div>
                <p style={{ margin: 0, fontSize: 14, lineHeight: 1.65, color: 'var(--text-strong)' }}>
                  {selectedAnimal.betterIf}
                </p>
              </div>
            </section>
          </div>
        )}

        <Modal
          open={Boolean(fbModalTarget)}
          onClose={() => setFbModalTarget(null)}
          title={`Gửi Feedback 360 cho ${fbModalTarget || ''}`}
          subtitle="Người nhận chỉ thấy bí danh linh vật ẩn danh, không thấy tên bạn"
          footer={
            <>
              <button type="button" className="btn btn-secondary" onClick={() => setFbModalTarget(null)}>Huỷ</button>
              <button type="submit" form="fb360-form" className="btn btn-primary">Gửi ẩn danh</button>
            </>
          }
        >
          <form id="fb360-form" onSubmit={handleSubmitFb360} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div>
              <label className="field-label">Điều bạn đánh giá cao (Keep doing) *</label>
              <textarea
                className="textarea"
                rows={3}
                required
                value={fbStrength}
                onChange={(e) => setFbStrength(e.target.value)}
                placeholder="Chia sẻ cụ thể một tình huống bạn thấy đồng đội làm rất tốt..."
              />
            </div>
            <div>
              <label className="field-label">Gợi ý để tốt hơn nữa (Even better if)</label>
              <textarea
                className="textarea"
                rows={3}
                value={fbImprove}
                onChange={(e) => setFbImprove(e.target.value)}
                placeholder="Gợi ý mang tính xây dựng..."
              />
            </div>
          </form>
        </Modal>
      </div>
    );
  }

  /* ========================================================================
     VIEW 3: DỰ ÁN (/igoal/projects — Card Grid + Drilldown Project OKR!)
     ======================================================================== */
  if (section === 'projects') {
    const filteredProjects = PROJECTS_LIST.filter((p) =>
      !projectQuery.trim() ||
      p.name.toLowerCase().includes(projectQuery.toLowerCase()) ||
      p.goalTitle.toLowerCase().includes(projectQuery.toLowerCase())
    );
    const activeProject = PROJECTS_LIST.find((p) => p.id === selectedProjectId);

    if (activeProject) {
      return (
        <div className="ux-page">
          <header className="ux-header">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setSelectedProjectId(null)}>
                ← Danh sách dự án
              </button>
              <div>
                <h1 className="ux-title">Dự án / {activeProject.name}</h1>
                <p className="ux-sub">{activeProject.owner} · {activeProject.dept} · {activeProject.team}</p>
              </div>
            </div>
          </header>

          <section className="ux-card" style={{ gap: 14 }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
              <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--text-strong)' }}>{activeProject.name} OKR</div>
              <span className="tabular" style={{ fontWeight: 700, fontSize: 14, color: 'var(--ikame-orange)' }}>
                {activeProject.progress}%
              </span>
            </div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <span className="ig-code-badge blue">O1</span>
              <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-strong)', lineHeight: 1.45 }}>
                {activeProject.goalTitle}
              </div>
            </div>
            <div className="clean-list" style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 4 }}>
              {activeProject.krs.map((kr) => (
                <div key={kr.code} className="clean-row" style={{ gap: 16 }}>
                  <div style={{ display: 'flex', gap: 10, flex: 1 }}>
                    <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', minWidth: 34 }}>{kr.code}</span>
                    <span style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{kr.title}</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: 140, flexShrink: 0 }}>
                    <div className="progress-track" style={{ height: 7 }}>
                      <div className="progress-fill" style={{ width: `${kr.pct}%`, background: barColor(kr.pct) }} />
                    </div>
                    <span className="tabular" style={{ fontSize: 12.5, fontWeight: 600, width: 34, textAlign: 'right' }}>{kr.pct}%</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      );
    }

    return (
      <div className="ux-page">
        <header className="ux-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span className="m3-logo-tile" style={{ width: 42, height: 42, borderRadius: 13 }}>
              <OfficialAppGlyph brandId="igoal" size={30} />
            </span>
            <div>
              <h1 className="ux-title">Dự án · {period}</h1>
              <p className="ux-sub">Theo dõi OKR và báo cáo cuộc họp theo từng dự án sản phẩm</p>
            </div>
          </div>

          <div style={{ position: 'relative', width: 240 }}>
            <Search size={14} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
            <input
              className="input"
              style={{ paddingLeft: 34, height: 36, borderRadius: 'var(--r-full)' }}
              value={projectQuery}
              onChange={(e) => setProjectQuery(e.target.value)}
              placeholder="Tìm kiếm dự án..."
            />
          </div>
        </header>

        <div className="ux-grid-2">
          {filteredProjects.map((p) => (
            <article
              key={p.id}
              className="ux-card ux-card-hover"
              style={{ cursor: 'pointer', gap: 12 }}
              onClick={() => setSelectedProjectId(p.id)}
            >
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <FolderKanban size={18} style={{ color: 'var(--ikame-orange)' }} />
                  <h2 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
                    {p.name}
                  </h2>
                </div>
                <span className="tabular" style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)' }}>
                  {p.progress}%
                </span>
              </div>
              <div style={{ fontSize: 12.5, color: 'var(--text-tertiary)' }}>
                {p.owner} · {p.dept} · {p.tags.join(' · ')}
              </div>
              <p style={{ margin: 0, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                {p.goalTitle}
              </p>
              <div className="progress-track" style={{ height: 6 }}>
                <div className="progress-fill" style={{ width: `${p.progress}%`, background: barColor(p.progress) }} />
              </div>
            </article>
          ))}
        </div>
      </div>
    );
  }

  /* ========================================================================
     VIEW 4: SECONDARY OKR VIEWS (company, technology, team)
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
          { code: 'BM2', name: 'Triển khai iGoal và iWiki vận hành mượt toàn công ty', owner: 'Nguyễn Đức Long', pct: 72 },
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
                  <span className="ig-code-badge blue">{it.code}</span>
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
     MAIN SCREEN: MY EKS (Authentic Unified EKS + Master-Detail Reports!)
     ======================================================================== */
  const editingEks = editingEksIdx !== null ? eksList[editingEksIdx] : null;
  const editingTotalWeight = editingEks ? editingEks.kss.reduce((s, k) => s + k.weight, 0) : 100;

  return (
    <div className="ux-page">
      {/* 1. Familiar Header + Period Selector + Sub-tabs */}
      <header className="ux-header" style={{ paddingBottom: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 13 }}>
          <span className="m3-logo-tile" style={{ width: 44, height: 44, borderRadius: 14 }}>
            <OfficialAppGlyph brandId="igoal" size={32} />
          </span>
          <div>
            <h1 className="ux-title">My EKS</h1>
            <p className="ux-sub">Kỳ {period} · Kỳ vọng &amp; Tổng hợp báo cáo đồng bộ trên một màn hình</p>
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
          <button type="button" className="btn btn-secondary btn-sm" onClick={openUpdateProgress}>
            <RefreshCw size={14} /> Cập nhật tiến độ
          </button>
          <button
            type="button"
            className="m3-cta-primary"
            style={{ height: 38, padding: '0 16px', fontSize: 13 }}
            onClick={() => setReportPickerOpen(true)}
          >
            <Plus size={14} /> Tạo báo cáo mới
          </button>
        </div>
      </header>

      {/* Authentic 3 Underline Tabs: Kỳ vọng & báo cáo | Góp ý | Lịch sử thay đổi */}
      <div className="ig-underline-tabs" role="tablist">
        {(
          [
            { id: 'eks_reports', label: 'Kỳ vọng & báo cáo' },
            { id: 'feedback', label: 'Góp ý' },
            { id: 'history', label: 'Lịch sử thay đổi' },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={subTab === t.id}
            className={`ig-underline-tab ${subTab === t.id ? 'active' : ''}`}
            onClick={() => setSubTab(t.id)}
          >
            {t.label}
          </button>
        ))}
      </div>

      {subTab === 'eks_reports' && (
        <div className="layout-with-rail" style={{ gridTemplateColumns: 'minmax(0, 1fr) 260px', alignItems: 'start' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            {/* BLOCK A: Kỳ vọng (EKS) — Click any E to edit Info & Weights (100/100)! */}
            <section className="ux-card" style={{ gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <h2 className="ux-card-title">Kỳ vọng (EKS)</h2>
                <div style={{ display: 'flex', gap: 8 }}>
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => { setEditingEksIdx(0); setDrawerTab('weights'); }}>
                    <SlidersHorizontal size={13} /> Chỉnh trọng số
                  </button>
                  <button type="button" className="btn btn-secondary btn-sm" onClick={openUpdateProgress}>
                    Cập nhật tiến độ
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                {eksList.map((e, eIdx) => (
                  <div key={e.code} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div
                      className="ig-eks-head-row"
                      onClick={() => {
                        setEditingEksIdx(eIdx);
                        setDrawerTab('info');
                      }}
                      title="Bấm để chỉnh sửa thông tin & trọng số EKS"
                    >
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flex: 1, minWidth: 0 }}>
                        <span className="ig-code-badge blue">{e.code}</span>
                        <div style={{ minWidth: 0 }}>
                          <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)', lineHeight: 1.4 }}>
                            {e.title}
                          </div>
                          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', marginTop: 2 }}>
                            Hướng {e.direction} · Bấm để chỉnh sửa hoặc điều chỉnh trọng số
                          </div>
                        </div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: 150, flexShrink: 0 }}>
                        <div className="progress-track" style={{ height: 8 }}>
                          <div className="progress-fill" style={{ width: `${e.progress}%`, background: barColor(e.progress) }} />
                        </div>
                        <span className="tabular" style={{ fontSize: 13.5, fontWeight: 700, width: 36, textAlign: 'right', color: 'var(--text-strong)' }}>
                          {e.progress}%
                        </span>
                      </div>
                    </div>

                    <div className="clean-list" style={{ paddingLeft: 10 }}>
                      {e.kss.map((ks) => (
                        <div key={ks.code} className="clean-row" style={{ gap: 14, padding: '10px 6px' }}>
                          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, flex: 1, minWidth: 0 }}>
                            <span style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', minWidth: 32, marginTop: 1 }}>
                              {ks.code}
                            </span>
                            <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                              {ks.title}
                              <span className="tabular" style={{ marginLeft: 8, fontSize: 11.5, color: 'var(--text-tertiary)' }}>
                                ({ks.weight}%)
                              </span>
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
                  </div>
                ))}
              </div>
            </section>

            {/* BLOCK B: Tổng hợp báo cáo — Authentic 2-Column Master–Detail Right Below EKS! */}
            <section className="ux-card" style={{ gap: 14 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                <h2 className="ux-card-title">Tổng hợp báo cáo</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                  <select
                    className="select"
                    style={{ height: 34, fontSize: 12.5, width: 162, borderRadius: 'var(--r-full)' }}
                    value={reportFilter}
                    onChange={(e) => setReportFilter(e.target.value as 'Tất cả' | ReportCategory)}
                  >
                    <option value="Tất cả">Tất cả loại báo cáo</option>
                    <option value="Báo cáo tuần">Báo cáo tuần</option>
                    <option value="Báo cáo check-in">Báo cáo check-in</option>
                    <option value="Báo cáo tức thời">Báo cáo tức thời</option>
                    <option value="Báo cáo cuộc họp">Báo cáo cuộc họp</option>
                  </select>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => setReportPickerOpen(true)}
                  >
                    <Plus size={13.5} /> Tạo báo cáo mới
                  </button>
                </div>
              </div>

              <div className="ig-master-detail">
                {/* Left Report List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: 6, borderRight: '1px solid var(--border-subtle)', paddingRight: 12 }}>
                  {visibleReports.map((rep) => {
                    const active = rep.id === activeReport?.id;
                    return (
                      <button
                        key={rep.id}
                        type="button"
                        className={`ig-list-item ${active ? 'active' : ''}`}
                        onClick={() => setSelectedReportId(rep.id)}
                      >
                        <FileText size={15} style={{ color: active ? 'var(--ikame-orange)' : 'var(--text-tertiary)', flexShrink: 0 }} />
                        <div style={{ textAlign: 'left', minWidth: 0, flex: 1 }}>
                          <div style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                            {rep.title}
                          </div>
                          <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', marginTop: 1 }}>
                            {rep.category}{rep.isDraft ? ' · Nháp' : ''}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Right Report Content Reader */}
                {activeReport ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 14, paddingLeft: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <Avatar person={currentPerson} size={26} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-strong)' }}>{currentPerson.name}</span>
                        <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>· {activeReport.date}</span>
                      </div>
                      <button
                        type="button"
                        className="btn btn-ghost btn-sm"
                        onClick={() => openReportComposer(activeReport.category)}
                      >
                        <Pencil size={13} /> Viết tiếp
                      </button>
                    </div>

                    <h3 style={{ margin: 0, fontFamily: 'var(--font-display)', fontSize: 17, fontWeight: 700, color: 'var(--text-strong)' }}>
                      {activeReport.title}
                      {activeReport.isDraft && (
                        <span style={{ marginLeft: 8, fontSize: 12, fontWeight: 500, color: 'var(--text-tertiary)' }}>
                          (Nháp)
                        </span>
                      )}
                    </h3>

                    {activeReport.sections.map((sec) => (
                      <div key={sec.heading} style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{sec.heading}</div>
                        <ul style={{ margin: 0, paddingLeft: 18, display: 'flex', flexDirection: 'column', gap: 5, fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                          {sec.bullets.map((b, i) => (
                            <li key={i}>{b}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="empty-state">Chưa có báo cáo nào thuộc loại này.</div>
                )}
              </div>
            </section>
          </div>

          {/* Right Profile Card (Familiar Compact iGoal Sidebar Card) */}
          <aside style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div className="ux-card" style={{ gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <Avatar person={currentPerson} size={44} />
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 700, fontSize: 14.5, color: 'var(--text-strong)' }}>{currentPerson.name}</div>
                  <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>{currentPerson.title}</div>
                  <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>Business Management Platform</div>
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, paddingTop: 10, borderTop: '1px solid var(--border-subtle)' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'space-between' }}
                  onClick={() => navigate('/igoal/checkpoint')}
                >
                  <span>Checkpoint 5 bước</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'space-between' }}
                  onClick={() => navigate('/igoal/feedback-360')}
                >
                  <span>Feedback 360 ẩn danh</span>
                  <ArrowRight size={13} />
                </button>
                <button
                  type="button"
                  className="btn btn-ghost btn-sm"
                  style={{ justifyContent: 'space-between', color: 'var(--brand-primary-fg)' }}
                  onClick={() => openAiWithPrompt('Tóm tắt tiến độ My EKS và gợi ý báo cáo tuần này')}
                >
                  <span>AI soạn báo cáo tuần</span>
                  <Sparkles size={13} />
                </button>
              </div>
            </div>
          </aside>
        </div>
      )}

      {subTab === 'feedback' && (
        <section className="ux-card" style={{ gap: 12 }}>
          <h2 className="ux-card-title">Góp ý từ Quản lý &amp; Đồng đội</h2>
          <div className="clean-list">
            <div className="clean-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <div style={{ fontWeight: 700, color: 'var(--text-strong)' }}>Nguyễn Đức Long · BM Platform Manager</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                "Giữ vững cấu trúc EKS + Báo cáo 2 cột thân thuộc và nâng độ mượt giao diện theo chuẩn Material 3 — tiến độ kỳ H2 đang rất tốt!"
              </div>
            </div>
            <div className="clean-row" style={{ flexDirection: 'column', alignItems: 'flex-start', gap: 4 }}>
              <div style={{ fontWeight: 700, color: 'var(--text-strong)' }}>Nguyễn Thị Nguyệt · P&amp;OD</div>
              <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.55 }}>
                "Luồng Checkpoint 5 bước và Feedback 360 linh vật ẩn danh đã đồng bộ rất rõ ràng, sẵn sàng cho đợt đánh giá cuối năm."
              </div>
            </div>
          </div>
        </section>
      )}

      {subTab === 'history' && (
        <section className="ux-card" style={{ gap: 10 }}>
          <h2 className="ux-card-title">Lịch sử thay đổi My EKS</h2>
          <div className="clean-list">
            {[
              { time: '29/11/2026 · 14:15', text: 'Lưu nháp Báo cáo tuần, ngày 29/11' },
              { time: '26/11/2026 · 17:30', text: 'Cập nhật tiến độ E1 từ 48% lên 62% qua Báo cáo check-in' },
              { time: '18/11/2026 · 10:05', text: 'Điều chỉnh trọng số KS1–KS4 cân bằng 100/100' },
            ].map((h) => (
              <div key={h.time} className="clean-row">
                <span style={{ fontSize: 13.5, color: 'var(--text-strong)' }}>{h.text}</span>
                <span className="tabular" style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>{h.time}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* MODAL 1: Chọn loại báo cáo (4 Authentic Types from Production!) */}
      <Modal
        open={reportPickerOpen}
        onClose={() => setReportPickerOpen(false)}
        title="Tạo báo cáo mới"
        maxWidth={500}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {(
            [
              {
                type: 'Báo cáo tuần' as const,
                desc: 'Báo cáo tiến độ và kết quả thực hiện công việc theo tuần',
                icon: CalendarDays,
                color: '#1A73E8',
                bg: '#E8F0FE',
              },
              {
                type: 'Báo cáo tức thời' as const,
                desc: 'Báo cáo nhanh về tình hình công việc và tiến độ hiện tại',
                icon: Clock,
                color: '#B45309',
                bg: '#FEF3C7',
              },
              {
                type: 'Báo cáo cuộc họp' as const,
                desc: 'Báo cáo tóm tắt nội dung, quyết định và hành động từ các cuộc họp',
                icon: MessageSquareText,
                color: '#7C3AED',
                bg: '#F3E8FD',
              },
            ]
          ).map((opt) => {
            const Icon = opt.icon;
            return (
              <button
                key={opt.type}
                type="button"
                className="ig-report-type-btn"
                onClick={() => openReportComposer(opt.type)}
              >
                <span style={{ width: 38, height: 38, borderRadius: 10, background: opt.bg, color: opt.color, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={18} />
                </span>
                <div style={{ flex: 1, textAlign: 'left' }}>
                  <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{opt.type}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>{opt.desc}</div>
                </div>
                <ArrowRight size={15} style={{ color: 'var(--text-tertiary)' }} />
              </button>
            );
          })}

          <div style={{ fontSize: 12, color: 'var(--text-tertiary)', paddingTop: 6 }}>
            Báo cáo check-in dùng để cập nhật tiến độ của KR/KS.
          </div>

          <button
            type="button"
            className="ig-report-type-btn"
            onClick={() => openReportComposer('Báo cáo check-in')}
          >
            <span style={{ width: 38, height: 38, borderRadius: 10, background: '#E6F4EA', color: '#188038', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Users size={18} />
            </span>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>Báo cáo check-in</div>
              <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', marginTop: 2 }}>
                Báo cáo check-in định kỳ về trạng thái công việc &amp; tiến độ KS
              </div>
            </div>
            <ArrowRight size={15} style={{ color: 'var(--text-tertiary)' }} />
          </button>
        </div>
      </Modal>

      {/* MODAL 2: Notion-Style Report Composer + Side-by-Side "Báo cáo cũ" Reference! */}
      <Modal
        open={reportComposerOpen}
        onClose={() => setReportComposerOpen(false)}
        title={composerTitle || composerType}
        subtitle="Quản lý trực tiếp: Nguyễn Đức Long · Tự động lưu bản nháp"
        maxWidth={920}
        footer={
          <>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              style={{ marginRight: 'auto' }}
              onClick={() => setShowPrevReportRef((v) => !v)}
            >
              <ClipboardList size={14} /> {showPrevReportRef ? 'Ẩn Báo cáo cũ' : 'Hiện Báo cáo cũ'}
            </button>
            <button type="button" className="btn btn-secondary" onClick={(e) => handlePublishReport(e, true)}>
              Lưu nháp
            </button>
            <button type="submit" form="ig-report-composer" className="btn btn-primary">
              Gửi báo cáo
            </button>
          </>
        }
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: showPrevReportRef ? 'minmax(0, 1.35fr) minmax(0, 0.85fr)' : '1fr',
            gap: 20,
          }}
        >
          <form id="ig-report-composer" onSubmit={(e) => handlePublishReport(e, false)} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <div>
              <label className="field-label">Tiêu đề báo cáo</label>
              <input className="input" value={composerTitle} onChange={(e) => setComposerTitle(e.target.value)} />
            </div>
            <div>
              <label className="field-label">1. Kết quả tuần *</label>
              <textarea
                className="textarea"
                rows={4}
                value={composerDone}
                onChange={(e) => setComposerDone(e.target.value)}
                placeholder="Mỗi gạch đầu dòng 1 dòng: VD: Hoàn thiện UI/UX Checkpoint 5 bước trên iGoal..."
              />
            </div>
            <div>
              <label className="field-label">2. Khó khăn / Vướng mắc</label>
              <textarea
                className="textarea"
                rows={2}
                value={composerBlocker}
                onChange={(e) => setComposerBlocker(e.target.value)}
                placeholder="Các điểm cần Quản lý hỗ trợ tháo gỡ..."
              />
            </div>
            <div>
              <label className="field-label">3. Kế hoạch tuần tới</label>
              <textarea
                className="textarea"
                rows={3}
                value={composerNext}
                onChange={(e) => setComposerNext(e.target.value)}
                placeholder="Mục tiêu chính & mục tiêu phụ tuần tới..."
              />
            </div>
          </form>

          {showPrevReportRef && previousReport && (
            <aside
              style={{
                padding: 16,
                borderRadius: 16,
                background: 'var(--bg-subtle)',
                border: '1px solid var(--border-primary)',
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                maxHeight: 420,
                overflowY: 'auto',
              }}
            >
              <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                Báo cáo cũ · {previousReport.date}
              </div>
              <div style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>{previousReport.title}</div>
              {previousReport.sections.map((sec) => (
                <div key={sec.heading}>
                  <div style={{ fontWeight: 600, fontSize: 12.5, color: 'var(--text-strong)', marginBottom: 4 }}>{sec.heading}</div>
                  <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {sec.bullets.map((b, i) => (
                      <li key={i}>{b}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </aside>
          )}
        </div>
      </Modal>

      {/* DRAWER / MODAL 3: Chỉnh sửa EKS + Chỉnh sửa trọng số 100/100 (Authentic 2-Tab Right Drawer!) */}
      <Modal
        open={editingEks !== null}
        onClose={() => setEditingEksIdx(null)}
        title={editingEks ? `${editingEks.code} · Chỉnh sửa Kỳ vọng` : 'Chỉnh sửa Kỳ vọng'}
        maxWidth={600}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setEditingEksIdx(null)}>Đóng</button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={drawerTab === 'weights' && editingTotalWeight !== 100}
              onClick={() => {
                setEditingEksIdx(null);
                pushToast({ title: 'Đã lưu thay đổi Kỳ vọng & Trọng số', tone: 'success' });
              }}
            >
              Lưu thay đổi
            </button>
          </>
        }
      >
        {editingEks && editingEksIdx !== null && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="m3-segmented" style={{ alignSelf: 'flex-start' }}>
              <button
                type="button"
                className={`m3-seg-btn ${drawerTab === 'info' ? 'active' : ''}`}
                onClick={() => setDrawerTab('info')}
              >
                Chỉnh sửa thông tin
              </button>
              <button
                type="button"
                className={`m3-seg-btn ${drawerTab === 'weights' ? 'active' : ''}`}
                onClick={() => setDrawerTab('weights')}
              >
                Chỉnh sửa trọng số
              </button>
            </div>

            {drawerTab === 'info' ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div>
                  <label className="field-label">Loại phát triển</label>
                  <div className="m3-chips">
                    {(['Team', 'Công ty', 'Bản thân'] as EksDirection[]).map((dir) => (
                      <button
                        key={dir}
                        type="button"
                        className={`m3-chip ${editingEks.direction === dir ? 'active' : ''}`}
                        onClick={() =>
                          setEksList((prev) =>
                            prev.map((item, i) => (i === editingEksIdx ? { ...item, direction: dir } : item))
                          )
                        }
                      >
                        {dir}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="field-label">Tiêu đề kỳ vọng</label>
                  <textarea
                    className="textarea"
                    rows={2}
                    value={editingEks.title}
                    onChange={(e) =>
                      setEksList((prev) =>
                        prev.map((item, i) => (i === editingEksIdx ? { ...item, title: e.target.value } : item))
                      )
                    }
                  />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <label className="field-label">Danh sách Key Steps ({editingEks.kss.length})</label>
                  {editingEks.kss.map((ks, ki) => (
                    <div key={ks.code} className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)' }}>
                        <span>{ks.code}</span>
                        <span>Hiện tại: {ks.progress}%</span>
                      </div>
                      <div style={{ fontSize: 13, color: 'var(--text-strong)', lineHeight: 1.45 }}>{ks.title}</div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>Trọng số của KS trong kỳ vọng</div>
                    <div style={{ fontSize: 12, color: editingTotalWeight === 100 ? 'var(--success-fg)' : 'var(--error-fg)' }}>
                      Tổng trọng số: <strong>{editingTotalWeight} / 100</strong>{' '}
                      {editingTotalWeight === 100 ? '(Đã đủ 100)' : '(Cần điều chỉnh đúng 100)'}
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => distributeWeightsEvenly(editingEksIdx)}
                  >
                    <Zap size={12.5} /> Chia đều
                  </button>
                </div>

                {/* Authentic Multi-Color Weight Bar */}
                <div style={{ display: 'flex', height: 10, borderRadius: 99, overflow: 'hidden', background: 'var(--bg-subtle)', gap: 2 }}>
                  {editingEks.kss.map((ks, ki) => (
                    <div
                      key={ks.code}
                      style={{
                        width: `${Math.max(0, ks.weight)}%`,
                        background: WEIGHT_COLORS[ki % WEIGHT_COLORS.length],
                        transition: 'width 180ms ease',
                      }}
                    />
                  ))}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {editingEks.kss.map((ks, ki) => (
                    <div key={ks.code} className="ux-tonal-box" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
                      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, flex: 1, minWidth: 0 }}>
                        <span
                          style={{
                            width: 10,
                            height: 10,
                            borderRadius: 3,
                            background: WEIGHT_COLORS[ki % WEIGHT_COLORS.length],
                            marginTop: 5,
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ fontSize: 13, color: 'var(--text-strong)', lineHeight: 1.45 }}>
                          <strong>{ks.code}</strong> · {ks.title}
                        </div>
                      </div>

                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, flexShrink: 0 }}>
                        <button
                          type="button"
                          className="btn-icon"
                          style={{ width: 28, height: 28 }}
                          onClick={() => adjustKsWeight(editingEksIdx, ki, -5)}
                        >
                          <Minus size={13} />
                        </button>
                        <span className="tabular" style={{ width: 32, textAlign: 'center', fontWeight: 700, fontSize: 13.5 }}>
                          {ks.weight}
                        </span>
                        <button
                          type="button"
                          className="btn-icon"
                          style={{ width: 28, height: 28 }}
                          onClick={() => adjustKsWeight(editingEksIdx, ki, 5)}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Modal>

      {/* MODAL 4: Cập nhật tiến độ nhanh */}
      <Modal
        open={updateModalOpen}
        onClose={() => setUpdateModalOpen(false)}
        title="Cập nhật tiến độ My EKS"
        subtitle={`Kỳ ${period} · Kéo thanh trượt để cập nhật tiến độ từng KS`}
        maxWidth={560}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setUpdateModalOpen(false)}>Huỷ</button>
            <button type="submit" form="ig-update-progress" className="btn btn-primary">Lưu tiến độ</button>
          </>
        }
      >
        <form id="ig-update-progress" onSubmit={handleSaveProgress} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {eksList.map((e, ei) => (
            <div key={e.code} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>{e.code} · {e.title}</div>
              {e.kss.map((ks, ki) => {
                const key = `${ei}-${ki}`;
                const val = draftProgress[key] ?? ks.progress;
                return (
                  <div key={ks.code} className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
                      <span style={{ color: 'var(--text-secondary)' }}><strong>{ks.code}</strong> · {ks.title}</span>
                      <strong className="tabular" style={{ color: 'var(--text-strong)', marginLeft: 8 }}>{val}%</strong>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={5}
                      value={val}
                      onChange={(ev) => setDraftProgress((p) => ({ ...p, [key]: Number(ev.target.value) }))}
                      style={{ width: '100%', accentColor: '#F76226' }}
                    />
                  </div>
                );
              })}
            </div>
          ))}
        </form>
      </Modal>
    </div>
  );
};
