import React, { useRef, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Building2,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronsUpDown,
  Compass,
  Flame,
  GraduationCap,
  HeartHandshake,
  LayoutDashboard,
  MessageSquare,
  Sparkles,
  Target,
  Ticket,
  Users,
  type LucideIcon,
} from 'lucide-react';
import ikameMascot from '../assets/ikame-mascot.png';
import { useApp } from '../context/AppContext';
import { LensKey } from '../types';
import { OfficialAppGlyph, OfficialWorkspaceApp, toLaunchableInternalApp } from '../lib/workspaceApps';
import { CoreAppsDock } from '../components/CoreAppsDock';

interface SupportTopic {
  slug: string;
  title: string;
  tagline: string;
  icon: LucideIcon;
  toneBg: string;
  toneFg: string;
  highlights: { title: string; desc: string }[];
  actions: { label: string; to?: string; aiPrompt?: string; primary?: boolean }[];
}

const SUPPORT_TOPICS: SupportTopic[] = [
  {
    slug: 'about',
    title: 'Về iKame',
    tagline: 'Định vị My iKame, hệ sinh thái sản phẩm nội bộ và hành trình dành cho New iKamer.',
    icon: Building2,
    toneBg: 'var(--info-bg)',
    toneFg: 'var(--info-fg)',
    highlights: [
      { title: 'My iKame — Điểm bắt đầu ngày làm việc', desc: 'Kết nối Web & Mobile App để iKamer nắm thông tin liên quan, xử lý các việc thường xuyên và đi đúng tới hệ thống chuyên sâu.' },
      { title: 'Hệ sinh thái công cụ nội bộ', desc: 'Gồm iCheck, iGoal V2, iWiki, Bản tin COM, IT Platform, HRIS, iHiring, iRefer cùng các nền tảng chuyên môn (BI Platform, MGIS, NMS, iSupport, iQA).' },
      { title: 'Hành trình hội nhập cho New iKamer', desc: 'Tài liệu hướng dẫn trên iWiki, kỳ EKS Onboarding riêng trên iGoal và lộ trình hội nhập đồng hành cùng Buddy & P&OD.' },
    ],
    actions: [
      { label: 'Xem tài liệu trên iWiki', to: '/iwiki/space/my-ikame', primary: true },
      { label: 'Khám phá Bản tin nội bộ', to: '/icom/feed' },
      { label: 'Tìm danh bạ đồng nghiệp', to: '/search?tab=people' },
    ],
  },
  {
    slug: 'goals',
    title: 'Mục tiêu (iGoal V2)',
    tagline: 'Thiết lập OKR/EKS theo 3 hướng, Báo cáo 4 hạng mục, Checkpoint 6 bước và Feedback 360.',
    icon: Target,
    toneBg: 'var(--ikame-orange-subtle)',
    toneFg: 'var(--ikame-orange)',
    highlights: [
      { title: 'Thiết lập OKR & EKS theo kỳ (H1, H2, Onboarding)', desc: 'Mỗi iKamer đặt EKS theo 3 hướng (Bản thân, Team, Công ty); nhân sự thử việc có kỳ EKS Onboarding riêng.' },
      { title: 'Báo cáo & Check-in có căn cứ', desc: 'Hỗ trợ 4 hạng mục báo cáo (Tuần, Tức thời, Cuộc họp, Check-in), lưu nháp riêng, gửi nhiều nơi và chia sẻ ngoài phạm vi.' },
      { title: 'Checkpoint 6 bước & Feedback 360 ẩn danh', desc: 'Quy trình minh bạch từ tự đánh giá → quản lý chấm 8 tiêu chí & xếp loại → nhân viên xác nhận; Feedback 360 ẩn danh với người nhận.' },
    ],
    actions: [
      { label: 'Mở iGoal · My EKS', to: '/igoal/my-eks', primary: true },
      { label: 'Check-in OKR nhanh với AI', aiPrompt: 'Check-in OKR tuần này' },
      { label: 'Xem tài liệu Checkpoint trên iWiki', to: '/iwiki' },
    ],
  },
  {
    slug: 'knowledge',
    title: 'Tri thức (iWiki)',
    tagline: 'Bộ não tri thức chung của iKame — tìm kiếm toàn văn, iWiki AI và quy trình duyệt bài.',
    icon: BookOpen,
    toneBg: 'var(--warning-bg)',
    toneFg: 'var(--warning-fg)',
    highlights: [
      { title: 'Tìm kiếm thông minh & Tóm tắt AI', desc: 'Tìm toàn văn theo Space đơn vị, tác giả, thời gian; iWiki tự tóm tắt nội dung kèm danh sách nguồn tham khảo và tỷ lệ liên quan.' },
      { title: 'iWiki AI đa chế độ', desc: 'Hỏi đáp tri thức nội bộ, tải tài liệu cho AI đọc và chọn chế độ Nhanh, Tư duy hoặc Pro.' },
      { title: 'Đọc, soạn & duyệt bài chuẩn hoá', desc: 'Hỗ trợ giao diện đọc Sáng/Tối/Sepia/Paper/Dawn, lưu nháp tự động và quy trình gửi phê duyệt chặt chẽ theo quyền.' },
    ],
    actions: [
      { label: 'Mở iWiki Home', to: '/iwiki', primary: true },
      { label: 'Hỏi iWiki AI', to: '/iwiki/ai' },
      { label: 'Soạn nháp bài viết mới', aiPrompt: 'Soạn nháp tài liệu iWiki mới' },
    ],
  },
  {
    slug: 'learning',
    title: 'Học tập & phát triển',
    tagline: 'Phát triển năng lực, chuỗi Workshop nội bộ và tích luỹ tri thức trên iWiki.',
    icon: GraduationCap,
    toneBg: 'var(--violet-bg)',
    toneFg: 'var(--violet-fg)',
    highlights: [
      { title: 'Phát triển theo 3 hướng EKS', desc: 'Gắn mục tiêu phát triển bản thân song song mục tiêu Team và Công ty ngay trong kỳ EKS trên iGoal V2.' },
      { title: 'Nhật ký đóng góp & Phản hồi 360', desc: 'Ghi nhận đóng góp xuyên suốt kỳ và lắng nghe góc nhìn đa chiều qua Feedback 360 để nâng cấp năng lực.' },
      { title: 'Workshop & Chia sẻ chuyên môn', desc: 'Các buổi chia sẻ Product, Engineering, AI & Data được truyền thông tập trung tại mục Sự kiện của iCom.' },
    ],
    actions: [
      { label: 'Xem sự kiện & Workshop', to: '/icom/events', primary: true },
      { label: 'Mở kho tri thức iWiki', to: '/iwiki' },
      { label: 'Xem Hồ sơ cá nhân', to: '/profile' },
    ],
  },
  {
    slug: 'policies',
    title: 'Chấm công, IT & Quy trình',
    tagline: 'Chấm công & đề xuất qua iCheck, yêu cầu thiết bị qua IT Platform và quản lý hồ sơ HRIS.',
    icon: HeartHandshake,
    toneBg: 'var(--success-bg)',
    toneFg: 'var(--success-fg)',
    highlights: [
      { title: 'Chấm công & Đề xuất (iCheck)', desc: 'Chấm công theo thời gian thực ngay từ My iKame; tạo và theo dõi đề xuất nghỉ phép, WFH, đi muộn/về sớm; quản lý duyệt nhanh qua Slack.' },
      { title: 'Yêu cầu hỗ trợ IT (IT Platform)', desc: 'Cổng tập trung thay thế Form Asana cũ để gửi yêu cầu thiết bị, tài khoản và phối hợp minh bạch cùng IT, Accounting, TA.' },
      { title: 'Hồ sơ cá nhân & Quyền dữ liệu (HRIS)', desc: 'Xem thông tin nhân sự đồng bộ từ HRIS, chỉ chỉnh sửa các trường trong allowlist P&OD duyệt và kiểm soát chặt quyền truy cập.' },
    ],
    actions: [
      { label: 'Mở iCheck chấm công & phép', to: '/icheck', primary: true },
      { label: 'Theo dõi Đề xuất của tôi', to: '/my-requests' },
      { label: 'Hỏi AI về quy trình nội bộ', aiPrompt: 'Quy trình chấm công và tạo đề xuất trên iCheck như thế nào?' },
    ],
  },
];

/* Unified Google Workspace-Style Brand Logos shared with Apps Hub & Launcher */
const OFFICIAL_BRAND_IDS: Set<string> = new Set([
  'icheck',
  'igoal',
  'iwiki',
  'icom',
  'itplatform',
  'irefer',
  'ifinance',
  'ihiring',
  'hris',
]);

const WorkspaceBrandGlyph: React.FC<{ id: string; size?: number }> = ({ id, size = 40 }) => {
  if (id === 'home') {
    return (
      <img
        src={ikameMascot}
        alt="My iKame"
        style={{ width: size, height: size, objectFit: 'contain', filter: 'drop-shadow(0 3px 6px rgba(247, 98, 38, 0.25))' }}
      />
    );
  }
  if (OFFICIAL_BRAND_IDS.has(id)) {
    return <OfficialAppGlyph brandId={id as OfficialWorkspaceApp['brandId']} size={size} />;
  }
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true">
      <defs>
        <linearGradient id="gw-ai" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="48%" stopColor="#A855F7" />
          <stop offset="100%" stopColor="#F76226" />
        </linearGradient>
      </defs>
      <path
        d="M22 4 C23.5 14.2 29.8 20.5 40 22 C29.8 23.5 23.5 29.8 22 40 C20.5 29.8 14.2 23.5 4 22 C14.2 20.5 20.5 14.2 22 4 Z"
        fill="url(#gw-ai)"
      />
    </svg>
  );
};

type FeatureId = 'icheck' | 'igoal' | 'iwiki' | 'icom' | 'itplatform' | 'irefer' | 'ifinance' | 'ihiring';

/* Exact 8 Core Apps in My iKame Workspace — Grounded in Official iKame Drive PRDs */
const WORKSPACE_APPS: {
  id: FeatureId;
  label: string;
  desc: string;
  to: string;
}[] = [
  {
    id: 'icheck',
    label: 'iCheck',
    desc: 'Chấm công thời gian thực, phép năm & đề xuất',
    to: '/icheck',
  },
  {
    id: 'igoal',
    label: 'iGoal',
    desc: 'Quản trị OKR, EKS, Báo cáo & Checkpoint 6 bước',
    to: '/igoal/my-eks',
  },
  {
    id: 'iwiki',
    label: 'iWiki',
    desc: 'Bộ não tri thức chung & iWiki AI trích nguồn',
    to: '/iwiki',
  },
  {
    id: 'icom',
    label: 'iCom',
    desc: 'Bản tin chính thống COM, Kudos & Hub Sự kiện',
    to: '/icom/feed',
  },
  {
    id: 'itplatform',
    label: 'ITPlatform',
    desc: 'Tiếp nhận & xử lý tập trung mọi yêu cầu IT',
    to: '/my-requests',
  },
  {
    id: 'irefer',
    label: 'iRefer',
    desc: 'Đại sứ góp lửa — giới thiệu ứng viên & tích điểm',
    to: '/apps',
  },
  {
    id: 'ifinance',
    label: 'iFinance',
    desc: 'Dự toán, yêu cầu chi, phê duyệt & thanh toán',
    to: '/apps',
  },
  {
    id: 'ihiring',
    label: 'iHiring',
    desc: 'Số hoá quy trình tuyển dụng cùng đội ngũ TA',
    to: '/apps',
  },
];

const SHOWCASE_CARDS: {
  id: FeatureId;
  appId: FeatureId;
  appName: string;
  title: string;
  desc: string;
  to: string;
}[] = [
  {
    id: 'icheck',
    appId: 'icheck',
    appName: 'iCheck',
    title: 'Chấm công thời gian thực & gửi đề xuất ngay từ Home',
    desc: 'Chấm công không cần chuyển app, theo dõi ngày phép, trạng thái đề xuất và người quan tâm. Quản lý xử lý phê duyệt nhanh ngay cả trên Slack.',
    to: '/icheck',
  },
  {
    id: 'igoal',
    appId: 'igoal',
    appName: 'iGoal',
    title: 'Quản trị OKR, EKS, Báo cáo & Checkpoint xuyên suốt kỳ',
    desc: 'Đặt EKS theo 3 hướng (Bản thân · Team · Công ty), báo cáo 4 hạng mục, Feedback 360 ẩn danh và quy trình Checkpoint 6 bước minh bạch.',
    to: '/igoal/my-eks',
  },
  {
    id: 'iwiki',
    appId: 'iwiki',
    appName: 'iWiki',
    title: 'Bộ não tri thức chung tích hợp iWiki AI đa chế độ',
    desc: 'Tìm kiếm toàn văn theo Space đơn vị, tóm tắt AI kèm nguồn & tỷ lệ liên quan, hỏi đáp chế độ Nhanh / Tư duy / Pro và duyệt bài chuẩn hoá.',
    to: '/iwiki',
  },
  {
    id: 'icom',
    appId: 'icom',
    appName: 'iCom',
    title: 'Kênh truyền thông chính thống & Hub Sự kiện nội bộ',
    desc: 'Giải quyết tình trạng trôi tin trên Slack hay xao nhãng trên Facebook iKame Inc — đọc bản tin theo đúng đối tượng và theo dõi sự kiện tập trung.',
    to: '/icom/feed',
  },
  {
    id: 'itplatform',
    appId: 'itplatform',
    appName: 'ITPlatform',
    title: 'Cổng xử lý tập trung mọi yêu cầu IT minh bạch',
    desc: 'Thay thế Form Asana rời rạc cho từng iKamer, Team và Công ty con — theo dõi tiến độ ticket rõ ràng, phối hợp liền mạch với Accounting & TA.',
    to: '/my-requests',
  },
  {
    id: 'irefer',
    appId: 'irefer',
    appName: 'iRefer',
    title: 'Đại sứ góp lửa — Giới thiệu nhân tài & nhận thưởng',
    desc: 'Biến mỗi iKamer thành đại sứ thương hiệu tuyển dụng: giới thiệu ứng viên dễ dàng, theo dõi tiến trình CV minh bạch, tích điểm và lên Leaderboard.',
    to: '/apps',
  },
  {
    id: 'ifinance',
    appId: 'ifinance',
    appName: 'iFinance',
    title: 'Quản lý dự toán, yêu cầu chi & phê duyệt thanh toán',
    desc: 'Vận hành trọn luồng Dự toán sự kiện → Yêu cầu chi → Kiểm tra hạn mức & phê duyệt linh hoạt → Thanh toán, gắn chứng từ và Dashboard thực chi.',
    to: '/apps',
  },
  {
    id: 'ihiring',
    appId: 'ihiring',
    appName: 'iHiring',
    title: 'Số hoá toàn bộ quy trình tuyển dụng cùng đội ngũ TA',
    desc: 'Quản lý tập trung phễu ứng viên, lịch phỏng vấn và đánh giá giữa TA với Hiring Manager — tăng tốc tìm kiếm nhân tài cho các mục tiêu lớn.',
    to: '/apps',
  },
];

/** Bespoke Crisp Mini-UI Illustrations Reflecting Real iKame Features */
const StoryCardArt: React.FC<{ id: FeatureId }> = ({ id }) => {
  if (id === 'icheck') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
        <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: 11.5, color: '#111827' }}>iCheck · Chấm công & Đề xuất</span>
            <span style={{ background: '#E6F4EA', color: '#137333', fontWeight: 700, fontSize: 9.5, padding: '2px 7px', borderRadius: 999 }}>
              Realtime
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 5 }}>
            {[
              { d: 'T2', t: '08:19' },
              { d: 'T3', t: '08:24' },
              { d: 'T4', t: '08:21' },
              { d: 'T5', t: '08:25' },
              { d: 'T6', t: '08:22' },
            ].map((x) => (
              <div key={x.d} style={{ textAlign: 'center', padding: '6px 3px', borderRadius: 8, background: '#F8FAFC', border: '1px solid #E2E8F0' }}>
                <div style={{ fontSize: 9.5, color: '#64748B', fontWeight: 600 }}>{x.d}</div>
                <div style={{ fontSize: 11, fontWeight: 800, color: '#16A34A', lineHeight: 1.2 }}>✓</div>
                <div style={{ fontSize: 9, color: '#475569' }}>{x.t}</div>
              </div>
            ))}
          </div>
        </div>
        <div className="gw-art-float" style={{ bottom: 4, right: 2, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, borderRadius: 999, background: '#16A34A' }} />
          <span style={{ fontWeight: 700, color: '#111827' }}>Duyệt nhanh qua Slack ✓</span>
        </div>
      </div>
    );
  }

  if (id === 'igoal') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
        <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: 11.5, color: '#111827' }}>iGoal V2 · My EKS (H2/2026)</span>
            <span style={{ background: '#E8F0FE', color: '#1A73E8', fontWeight: 700, fontSize: 9.5, padding: '2px 7px', borderRadius: 999 }}>
              Checkpoint 6 bước
            </span>
          </div>
          {[
            { name: 'Hướng Công ty · OKR H2', pct: 84, col: '#1A73E8' },
            { name: 'Hướng Team · Sản phẩm', pct: 90, col: '#188038' },
            { name: 'Hướng Bản thân · Năng lực', pct: 76, col: '#F76226' },
          ].map((k) => (
            <div key={k.name} style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10 }}>
                <span style={{ color: '#334155', fontWeight: 600 }}>{k.name}</span>
                <span style={{ fontWeight: 700, color: k.col }}>{k.pct}%</span>
              </div>
              <div style={{ height: 5, borderRadius: 999, background: '#E2E8F0', overflow: 'hidden' }}>
                <div style={{ width: `${k.pct}%`, height: '100%', borderRadius: 999, background: k.col }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (id === 'iwiki') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 9 }}>
        <div className="gw-art-sheet" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 11px', borderRadius: 999 }}>
          <span style={{ color: '#334155', fontWeight: 600, fontSize: 10.5 }}>✦ Hướng dẫn Checkpoint H2...</span>
          <span style={{ background: '#FEF3C7', color: '#B45309', fontSize: 9, fontWeight: 700, padding: '2px 6px', borderRadius: 999 }}>
            Nhanh · Tư duy · Pro
          </span>
        </div>
        <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontWeight: 700, fontSize: 10.5, color: '#111827' }}>Tóm tắt AI · iWiki</span>
            <span style={{ fontSize: 9.5, color: '#EA580C', fontWeight: 700 }}>96% liên quan</span>
          </div>
          <div style={{ fontSize: 10, color: '#475569' }}>• Nguồn: Space P&OD · Quy trình H2/2026</div>
          <div style={{ fontSize: 10, color: '#475569' }}>• Đã duyệt · Xem nhanh không rời trang</div>
        </div>
      </div>
    );
  }

  if (id === 'icom') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
        <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: 11, color: '#111827' }}>Bản tin chính thống · COM</span>
            <span style={{ background: '#F3E8FF', color: '#7C3AED', fontWeight: 700, fontSize: 9.5, padding: '2px 7px', borderRadius: 999 }}>
              Đúng đối tượng
            </span>
          </div>
          <div style={{ padding: '7px 9px', borderRadius: 8, background: '#FAF5FF', color: '#4C1D95', fontSize: 10, lineHeight: 1.4 }}>
            Tin xuyên suốt — không trôi như Slack, không xao nhãng như Facebook Group.
          </div>
        </div>
        <div className="gw-art-float" style={{ bottom: 6, right: 2, display: 'flex', alignItems: 'center', gap: 7 }}>
          <span style={{ background: '#FEF3C7', color: '#B45309', fontWeight: 800, fontSize: 9.5, padding: '2px 6px', borderRadius: 6 }}>Sự kiện</span>
          <span style={{ fontWeight: 700, color: '#111827' }}>Đã · Đang · Sắp diễn ra</span>
        </div>
      </div>
    );
  }

  if (id === 'itplatform') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
        <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, color: '#111827', fontSize: 11 }}>IT Platform · Ticket #IT-063</span>
            <span style={{ background: '#E6F4EA', color: '#137333', fontWeight: 700, fontSize: 9.5, padding: '2px 6px', borderRadius: 999 }}>★ 5/5 hài lòng</span>
          </div>
          <div style={{ fontSize: 10, color: '#475569' }}>Cấp thiết bị & tài khoản · Phối hợp IT × Accounting × TA</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <span style={{ background: '#4F46E5', color: '#FFFFFF', fontWeight: 700, fontSize: 9.5, padding: '4px 9px', borderRadius: 999 }}>
              Tạo yêu cầu IT
            </span>
            <span style={{ background: '#F1F5F9', color: '#475569', fontWeight: 600, fontSize: 9.5, padding: '4px 8px', borderRadius: 999 }}>
              Theo dõi SLA
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'irefer') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
        <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: 11, color: '#111827' }}>🔥 iRefer · Đại sứ góp lửa</span>
            <span style={{ background: '#FCE7F3', color: '#BE185D', fontWeight: 700, fontSize: 9.5, padding: '2px 7px', borderRadius: 999 }}>
              Top 3 · 420đ
            </span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '5px 8px', borderRadius: 7, background: '#FFF7ED', color: '#9A3412' }}>
              <span style={{ fontWeight: 600 }}>CV · Senior Unity Dev</span>
              <span style={{ fontWeight: 700 }}>Vòng PV 2 ✓</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 10, padding: '5px 8px', borderRadius: 7, background: '#F8FAFC', color: '#475569' }}>
              <span>CV · Product Designer</span>
              <span style={{ color: '#0F9D58', fontWeight: 700 }}>Đã onboard 🎉</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (id === 'ifinance') {
    return (
      <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
        <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontWeight: 700, fontSize: 11, color: '#111827' }}>iFinance · Dự toán & Chi phí</span>
            <span style={{ background: '#ECFDF5', color: '#047857', fontWeight: 700, fontSize: 9.5, padding: '2px 7px', borderRadius: 999 }}>
              Trong hạn mức
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 4, textAlign: 'center', fontSize: 9.5 }}>
            <div style={{ padding: '6px 3px', borderRadius: 7, background: '#ECFDF5', color: '#047857', fontWeight: 700 }}>✓ Dự toán</div>
            <div style={{ padding: '6px 3px', borderRadius: 7, background: '#E8F0FE', color: '#1A73E8', fontWeight: 700 }}>● Duyệt chi</div>
            <div style={{ padding: '6px 3px', borderRadius: 7, background: '#F8FAFC', color: '#64748B', fontWeight: 600 }}>Chứng từ</div>
          </div>
          <div style={{ fontSize: 9.5, color: '#475569' }}>
            Dashboard dự toán – thực chi & đối soát theo kỳ
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center' }}>
      <div className="gw-art-sheet" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontWeight: 700, fontSize: 11, color: '#111827' }}>iHiring · Phễu tuyển dụng TA</span>
          <span style={{ background: '#E0F2FE', color: '#0369A1', fontWeight: 700, fontSize: 9.5, padding: '2px 7px', borderRadius: 999 }}>
            12 vị trí mở
          </span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 4, textAlign: 'center' }}>
          {[
            { l: 'CV mới', n: '38', bg: '#F8FAFC', fg: '#334155' },
            { l: 'Sàng lọc', n: '14', bg: '#E0F2FE', fg: '#0369A1' },
            { l: 'Phỏng vấn', n: '6', bg: '#E8F0FE', fg: '#1A73E8' },
            { l: 'Offer', n: '2', bg: '#E6F4EA', fg: '#137333' },
          ].map((st) => (
            <div key={st.l} style={{ padding: '5px 2px', borderRadius: 7, background: st.bg, color: st.fg }}>
              <div style={{ fontSize: 12, fontWeight: 800 }}>{st.n}</div>
              <div style={{ fontSize: 8.5, fontWeight: 600 }}>{st.l}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 4 Real User Roles from My iKame PRD 2.0 §3 */
const ROLE_CARDS: {
  id: string;
  role: string;
  tag: string;
  featured?: boolean;
  lensTarget?: LensKey;
  to: string;
  ctaLabel: string;
  icon: LucideIcon;
  perks: string[];
}[] = [
  {
    id: 'role-ikamer',
    role: 'iKamer',
    tag: 'Dùng hằng ngày',
    featured: true,
    lensTarget: 'ikamer',
    to: '/home',
    ctaLabel: 'Mở Trang chủ',
    icon: Flame,
    perks: [
      'Chấm công & gửi đề xuất iCheck ngay tại Home',
      'Xem hồ sơ HRIS & EKS cá nhân từ iGoal',
      'Đọc bản tin chính thống đúng đối tượng',
      'Mở đúng ứng dụng chuyên sâu không cần nhớ link',
    ],
  },
  {
    id: 'role-new',
    role: 'New iKamer',
    tag: 'Hội nhập 60 ngày',
    lensTarget: 'ikamer_new',
    to: '/onboarding',
    ctaLabel: 'Xem Hành trình',
    icon: Compass,
    perks: [
      'Mở đúng bài hướng dẫn hội nhập từ iWiki',
      'Lộ trình rõ từng bước, hạn và đầu mối hỗ trợ',
      'Kỳ EKS Onboarding riêng trên iGoal V2',
      'Đồng hành cùng Buddy & Quản lý trực tiếp',
    ],
  },
  {
    id: 'role-manager',
    role: 'Manager',
    tag: 'Pilot · Q2–Q3/2027',
    lensTarget: 'manager',
    to: '/manager/overview',
    ctaLabel: 'Góc nhìn Quản lý',
    icon: LayoutDashboard,
    perks: [
      'Nhận diện ngoại lệ đội ngũ không cần ghép số',
      'Theo dõi đề xuất chờ duyệt & kỷ luật báo cáo',
      'Tổng hợp EKS, Checkpoint & Feedback 360',
      'Chuyển đúng ngữ cảnh tới nhân sự trong quyền',
    ],
  },
  {
    id: 'role-com',
    role: 'COM & P&OD',
    tag: 'Vận hành & nội dung',
    lensTarget: 'com_admin',
    to: '/icom/admin',
    ctaLabel: 'Tổng quan COM',
    icon: Users,
    perks: [
      'Xuất bản & thu hồi tin chính thức theo audience',
      'Quản trị Hub Sự kiện & khảo sát sau sự kiện',
      'Chuẩn hoá bài hội nhập & tài liệu Checkpoint',
      'Đo lường WMAU ngoài chấm công & độ gắn kết',
    ],
  },
];

/* Official 5-Phase Roadmap from My iKame PRD 2.0 §2 */
const ROADMAP_PHASES = [
  { time: 'Q4/2026', name: 'Useful', desc: 'MVP Web & App: iCheck, Hồ sơ & EKS, Bản tin, iWiki', current: true },
  { time: 'Q1/2027', name: 'Habitual', desc: 'Home cá nhân hoá, My Actions & hành trình hội nhập' },
  { time: 'Q2–Q3/2027', name: 'Connected', desc: 'Manager Workspace, tổng quan team & Checkpoint' },
  { time: 'Q4/2027', name: 'Intelligent', desc: 'Ưu tiên thông tin & gợi ý bước tiếp theo theo ngữ cảnh' },
  { time: '2028+', name: 'Employee OS', desc: 'Mọi hệ thống nội bộ kết nối tác vụ thống nhất lên Home' },
];

const WORKSPACE_FAQS = [
  {
    q: 'My iKame có thay thế hoàn toàn iCheck, iGoal hay iWiki không?',
    a: 'Không. My iKame là trang bắt đầu ngày làm việc (Web & Mobile App) giúp xử lý nhanh các tác vụ thường xuyên và dẫn đúng ngữ cảnh sang hệ thống nguồn. Từng hệ thống như iCheck, iGoal, iWiki, HRIS vẫn là nơi quyết định dữ liệu gốc và nghiệp vụ chuyên sâu.',
  },
  {
    q: 'Mối quan hệ giữa dữ liệu trên My iKame và các hệ thống nguồn như thế nào?',
    a: 'Mọi trạng thái chấm công, đề xuất, hồ sơ và EKS đều đối chiếu trực tiếp với hệ thống nguồn (iCheck, HRIS, iGoal). Khi một nguồn tạm gián đoạn, chỉ thẻ liên quan bị ảnh hưởng, các phần khác của Home vẫn hoạt động bình thường.',
  },
  {
    q: 'Quyền truy cập và bảo vệ dữ liệu nhân sự được kiểm soát ra sao?',
    a: 'Tài khoản doanh nghiệp ánh xạ đúng định danh nhân sự HRIS và kiểm tra quyền ở server trên từng yêu cầu — không hiển thị dữ liệu chéo, bài nháp/thu hồi hay tiêu đề tài liệu iWiki ngoài phạm vi được phép.',
  },
  {
    q: 'Các tính năng AI trong hệ sinh thái iKame hoạt động theo nguyên tắc nào?',
    a: 'AI trong iWiki AI, iCheck và cổng AI của iGoal chỉ đọc dữ liệu đúng theo quyền của chính bạn trên web, luôn trích dẫn nguồn rõ ràng và không tự ý thay đổi xếp loại hay gửi thao tác ghi khi chưa có xác nhận.',
  },
];

export const SupportCenterPage: React.FC = () => {
  const { topic } = useParams();
  const { openAiWithPrompt, switchLens, noelMode, launchApp } = useApp();
  const navigate = useNavigate();

  const [activeCardId, setActiveCardId] = useState<FeatureId>('icheck');
  const [expandedFaqs, setExpandedFaqs] = useState<number[]>([0]);
  const carouselRef = useRef<HTMLDivElement>(null);

  const allFaqsExpanded = expandedFaqs.length === WORKSPACE_FAQS.length;
  const toggleFaq = (idx: number) => {
    setExpandedFaqs((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };
  const toggleAllFaqs = () => {
    setExpandedFaqs(allFaqsExpanded ? [] : WORKSPACE_FAQS.map((_, i) => i));
  };

  const scrollCarousel = (dir: -1 | 1) => {
    carouselRef.current?.scrollBy({ left: dir * 326, behavior: 'smooth' });
  };

  const currentTopic = topic ? SUPPORT_TOPICS.find((t) => t.slug === topic) : null;

  // Topic Detail Page (/support/:topic)
  if (currentTopic) {
    const Icon = currentTopic.icon;
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: 'var(--text-tertiary)' }}>
          <Link to="/support" style={{ color: 'var(--brand-primary-fg)', fontWeight: 500 }}>
            Tổng quan My iKame
          </Link>
          <span>/</span>
          <span>{currentTopic.title}</span>
        </div>

        <section className="card-tonal" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 18, padding: '24px 26px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, maxWidth: 640 }}>
            <span
              style={{
                width: 48,
                height: 48,
                borderRadius: 'var(--r-12)',
                background: currentTopic.toneBg,
                color: currentTopic.toneFg,
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <Icon size={24} />
            </span>
            <div>
              <h1 className="page-title">{currentTopic.title}</h1>
              <p className="page-desc" style={{ marginTop: 4 }}>{currentTopic.tagline}</p>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {currentTopic.actions.map((act) => (
              <button
                key={act.label}
                type="button"
                className={`btn ${act.primary ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                onClick={() => {
                  if (act.to) navigate(act.to);
                  else if (act.aiPrompt) openAiWithPrompt(act.aiPrompt);
                }}
              >
                {act.label} <ArrowRight size={13} />
              </button>
            ))}
          </div>
        </section>

        <section className="card">
          <h2 className="card-title" style={{ marginBottom: 10 }}>Thông tin cốt lõi & hướng dẫn</h2>
          <div className="clean-list">
            {currentTopic.highlights.map((h) => (
              <div key={h.title} className="clean-row" style={{ alignItems: 'flex-start', flexDirection: 'column', gap: 4 }}>
                <div style={{ fontWeight: 600, fontSize: 14.5, color: 'var(--text-strong)' }}>{h.title}</div>
                <div style={{ fontSize: 13.5, color: 'var(--text-secondary)', lineHeight: 1.6 }}>{h.desc}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    );
  }

  // Overview Page (/support) — Google Workspace Editorial Showcase grounded 100% in Official iKame Docs
  return (
    <div className="gw-page">
      {/* 1. Editorial Hero + Live Workspace Visual */}
      <section className="gw-hero">
        <div>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <img src={ikameMascot} alt="" style={{ width: 26, height: 26, objectFit: 'contain' }} />
            <span style={{ fontSize: 13.5, fontWeight: 700, color: 'var(--text-strong)', letterSpacing: '-0.01em' }}>
              My iKame Workspace
            </span>
          </div>

          <h1 className="gw-hero-title">Trang bắt đầu ngày làm việc của iKamer</h1>
          <p className="gw-hero-sub">
            Kết nối iCheck, iGoal, iWiki, iCom, ITPlatform, iRefer, iFinance và iHiring trên một điểm vào duy nhất — nắm ngay việc liên quan đến bạn, xử lý nhanh các tác vụ thường ngày và đi đúng tới công cụ chuyên sâu.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
            <Link to="/home" className="btn btn-primary btn-lg">
              Vào Trang chủ <ArrowRight size={16} />
            </Link>
            <button
              type="button"
              className="btn btn-secondary btn-lg"
              onClick={() => openAiWithPrompt('Giới thiệu nhanh hệ sinh thái My iKame Workspace')}
            >
              <Sparkles size={16} /> Hỏi Trợ lý AI
            </button>
          </div>
        </div>

        {/* Crisp Interactive Workspace Visual Preview */}
        <div className="gw-hero-visual" aria-hidden="true">
          <div className="gw-visual-topbar">
            <div className="gw-visual-dots">
              <span />
              <span />
              <span />
            </div>
            <span style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)' }}>
              My iKame · Đồng bộ Web & Mobile App
            </span>
            <span style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-tertiary)' }}>
              HRIS · SSO
            </span>
          </div>

          <div className="gw-mini-card" style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, minWidth: 0 }}>
              <img src={ikameMascot} alt="" style={{ width: 32, height: 32, objectFit: 'contain', flexShrink: 0 }} />
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-strong)' }}>Chào buổi sáng, iKamer</div>
                <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>iCheck đã ghi nhận · 2 đề xuất & tin chính thức</div>
              </div>
            </div>
            <span className="badge badge-success" style={{ height: 24, fontSize: 11, flexShrink: 0 }}>
              <CheckCircle2 size={12} /> 08:22
            </span>
          </div>

          <div className="gw-mini-grid">
            <div className="gw-mini-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 700, color: 'var(--brand-primary-fg)' }}>
                <Target size={13} /> iGoal V2 · H2 2026
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                EKS cá nhân · 3 hướng
              </div>
              <div className="onb-progress-track" style={{ marginTop: 2 }}>
                <div className="onb-progress-fill" style={{ width: '78%' }} />
              </div>
            </div>

            <div className="gw-mini-card">
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11.5, fontWeight: 700, color: 'var(--ikame-orange)' }}>
                <BookOpen size={13} /> iWiki AI
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--text-strong)' }}>
                Hướng dẫn Hội nhập & Checkpoint
              </div>
              <div style={{ fontSize: 11, color: 'var(--text-tertiary)' }}>Tóm tắt AI kèm trích nguồn</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Signature Google Workspace Pure-GPU App Dock ("My iKame Workspace gồm có:") */}
      <section className="gw-dock-wrap" aria-label="Các ứng dụng trong My iKame Workspace">
        <div className="gw-dock-heading">My iKame Workspace gồm có:</div>
        <CoreAppsDock />
      </section>

      {/* 3. Signature Google Workspace Horizontal App Card Carousel */}
      <section>
        <div className="gw-section-head">
          <h2 className="gw-section-title">
            Mọi công cụ bạn cần cho một ngày làm việc tại iKame.
          </h2>
          <p className="gw-section-sub">
            My iKame giữ hành trình xuyên suốt — từng hệ thống nguồn tiếp tục đảm bảo dữ liệu gốc, phân quyền và nghiệp vụ chuyên sâu.
          </p>
        </div>

        <div className="gw-carousel-wrap">
          <button
            type="button"
            className="gw-carousel-nav prev"
            onClick={() => scrollCarousel(-1)}
            aria-label="Xem ứng dụng trước"
          >
            <ArrowLeft size={17} />
          </button>

          <div ref={carouselRef} className="gw-carousel-track">
            {SHOWCASE_CARDS.map((card) => {
              const isActive = activeCardId === card.id;
              return (
                <article
                  key={card.id}
                  className={`gw-story-card ${isActive ? 'active' : ''}`}
                  onMouseEnter={() => setActiveCardId(card.id)}
                  onClick={() => setActiveCardId(card.id)}
                >
                  <div className="gw-story-art">
                    <StoryCardArt id={card.id} />
                  </div>

                  <div className="gw-story-body">
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7, fontSize: 12.5, fontWeight: 700, color: 'var(--text-secondary)' }}>
                      <WorkspaceBrandGlyph id={card.appId} size={16} />
                      <span>{card.appName}</span>
                    </span>
                    <h3 className="gw-story-title">{card.title}</h3>
                    <p className="gw-story-desc">{card.desc}</p>
                    <button
                      type="button"
                      className="gw-story-link"
                      style={{ border: 'none', background: 'transparent', padding: 0 }}
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/product/${card.appId}`);
                      }}
                    >
                      Tìm hiểu thêm <ArrowRight size={13} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>

          <button
            type="button"
            className="gw-carousel-nav next"
            onClick={() => scrollCarousel(1)}
            aria-label="Xem ứng dụng tiếp theo"
          >
            <ArrowRight size={17} />
          </button>
        </div>
      </section>

      {/* 4. 4-Column Role Comparison Grid (Official PRD 2.0 §3 Personas) */}
      <section>
        <div className="gw-section-head">
          <h2 className="gw-section-title">Một nền tảng. Phù hợp mọi vai trò tại iKame.</h2>
          <p className="gw-section-sub">
            Hiển thị đúng việc, đúng tài liệu và đúng thao tác theo quyền của từng nhóm người dùng.
          </p>
        </div>

        <div className="gw-role-grid">
          {ROLE_CARDS.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.id} className={`gw-role-card ${card.featured ? 'featured' : ''}`}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                  <span
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 'var(--r-10)',
                      background: card.featured ? 'var(--brand-primary-subtle)' : 'var(--bg-subtle)',
                      color: card.featured ? 'var(--brand-primary-fg)' : 'var(--text-strong)',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Icon size={18} />
                  </span>
                  <span style={{ fontSize: 11.5, fontWeight: 600, color: card.featured ? 'var(--brand-primary-fg)' : 'var(--text-tertiary)' }}>
                    {card.tag}
                  </span>
                </div>

                <div>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-strong)' }}>
                    {card.role}
                  </div>
                </div>

                <ul className="gw-role-perks">
                  {card.perks.map((perk) => (
                    <li key={perk}>
                      <Check size={14} style={{ color: 'var(--success-fg)', flexShrink: 0, marginTop: 2 }} />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={`btn ${card.featured ? 'btn-primary' : 'btn-secondary'} btn-sm`}
                  style={{ width: '100%' }}
                  onClick={() => {
                    if (card.lensTarget) switchLens(card.lensTarget);
                    navigate(card.to);
                  }}
                >
                  {card.ctaLabel} <ArrowRight size={13} />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Official 5-Phase Roadmap Strip ("Hướng tới Employee OS") */}
      <section>
        <div className="gw-section-head">
          <h2 className="gw-section-title">Lộ trình phát triển My iKame Workspace</h2>
          <p className="gw-section-sub">
            Từ MVP 4 nhóm tác vụ thiết yếu đến hệ điều hành nhân sự hợp nhất (Employee OS).
          </p>
        </div>

        <div className="gw-roadmap-grid">
          {ROADMAP_PHASES.map((ph) => (
            <div key={ph.time} className={`gw-roadmap-step ${ph.current ? 'current' : ''}`}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                <span className="tabular" style={{ fontSize: 11.5, fontWeight: 700, color: ph.current ? 'var(--brand-primary-fg)' : 'var(--text-tertiary)' }}>
                  {ph.time}{ph.current ? ' · Hiện tại' : ''}
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontWeight: 700, color: 'var(--text-strong)' }}>
                {ph.name}
              </div>
              <div style={{ fontSize: 12, color: 'var(--text-secondary)', lineHeight: 1.45 }}>
                {ph.desc}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. Support Center Topics ("Tìm câu trả lời bạn cần") */}
      <section>
        <div className="gw-section-head">
          <h2 className="gw-section-title">Tìm câu trả lời bạn cần</h2>
          <p className="gw-section-sub">
            Hướng dẫn nhanh theo từng chủ đề trong Trung tâm hỗ trợ My iKame.
          </p>
        </div>

        <div className="grid-3">
          {SUPPORT_TOPICS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.slug}
                to={`/support/${item.slug}`}
                className="card"
                style={{ display: 'flex', flexDirection: 'column', gap: 10, transition: 'border-color 150ms, transform 150ms' }}
              >
                <span
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: 'var(--r-10)',
                    background: item.toneBg,
                    color: item.toneFg,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Icon size={18} />
                </span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, fontSize: 15, color: 'var(--text-strong)', marginBottom: 4 }}>
                    {item.title}
                  </div>
                  <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {item.tagline}
                  </p>
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--brand-primary-fg)', display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  Xem hướng dẫn <ArrowRight size={13} />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 7. Google Workspace 2-Column FAQ + Support Rail */}
      <section>
        <div className="gw-section-head" style={{ marginBottom: 28 }}>
          <h2 className="gw-section-title">Bạn muốn tìm hiểu về My iKame?</h2>
          <p className="gw-section-sub">Hãy xem phần Câu hỏi thường gặp để tìm hiểu thêm.</p>
        </div>

        <div className="gp-faq-layout">
          <div className="gp-faq-col">
            <div className="gp-faq-toolbar">
              <button
                type="button"
                className="gp-faq-expand-all"
                onClick={toggleAllFaqs}
              >
                <span>{allFaqsExpanded ? 'Thu gọn tất cả' : 'Mở rộng tất cả'}</span>
                <ChevronsUpDown size={14} />
              </button>
            </div>

            <div className="gp-faq-clean">
              {WORKSPACE_FAQS.map((faq, idx) => {
                const open = expandedFaqs.includes(idx);
                return (
                  <div key={faq.q} className="gp-faq-item">
                    <button
                      type="button"
                      className="gp-faq-trigger"
                      onClick={() => toggleFaq(idx)}
                      aria-expanded={open}
                    >
                      <span>{faq.q}</span>
                      <ChevronDown size={18} className={`gp-faq-chevron ${open ? 'open' : ''}`} />
                    </button>
                    {open && <div className="gp-faq-answer">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="gp-help-rail" aria-label="Hỗ trợ My iKame">
            <div className="gp-help-card">
              <h3 className="gp-help-title">Bạn cần được trợ giúp thêm?</h3>
              <p className="gp-help-desc">
                Duyệt xem hướng dẫn sử dụng chi tiết, mẹo làm việc nhanh và sổ tay hệ sinh thái My iKame.
              </p>
              <Link to="/iwiki/space/my-ikame" className="gp-help-btn">
                Guideline My iKame
              </Link>
            </div>

            <div className="gp-help-card">
              <h3 className="gp-help-title">Gửi yêu cầu hỗ trợ</h3>
              <p className="gp-help-desc">
                Trao đổi trực tiếp với đội ngũ vận hành My iKame trên Slack hoặc mở ticket hỗ trợ kỹ thuật.
              </p>
              <div className="gp-help-actions">
                <button
                  type="button"
                  className="gp-help-btn"
                  onClick={() =>
                    launchApp(
                      toLaunchableInternalApp({
                        id: 'slack-support-my-ikame',
                        name: 'Slack #support-my-ikame',
                        shortDesc: 'Kênh hỗ trợ trực tiếp cho hệ sinh thái My iKame',
                        url: 'https://ikame.slack.com/archives/support-my-ikame',
                        category: 'Vận hành',
                      })
                    )
                  }
                >
                  <MessageSquare size={13.5} />
                  <span>Slack #support-my-ikame</span>
                </button>
                <button
                  type="button"
                  className="gp-help-btn"
                  onClick={() =>
                    launchApp(
                      toLaunchableInternalApp({
                        id: 'ticket-my-ikame',
                        name: 'Tạo ticket hỗ trợ My iKame',
                        shortDesc: 'Gửi yêu cầu xử lý kỹ thuật / phân quyền trên ITPlatform',
                        url: 'https://it.ikame.vn/tickets/new?product=my-ikame',
                        category: 'Vận hành',
                      })
                    )
                  }
                >
                  <Ticket size={13.5} />
                  <span>Tạo ticket hỗ trợ</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* 8. Google-Style Closing CTA Banner */}
      <section className="gw-closing-cta">
        <div className="mascot-bob" style={{ width: 52, height: 52 }}>
          <img src={ikameMascot} alt="" className="mascot-img" style={{ width: 52, height: 52 }} />
          {noelMode && (
            <svg className="mascot-santa-hat" viewBox="0 0 42 28" aria-hidden="true">
              <path d="M7 21 C10 7, 23 1, 35 11 C31 12, 29 16, 31 20 Z" fill="#C41E3A" />
              <path d="M4 21 Q18 16 33 21 Q34 25 31 26 Q18 22 6 26 Q3 25 4 21 Z" fill="#FFFFFF" />
              <circle cx="36.5" cy="12.5" r="3.8" fill="#FFFFFF" />
            </svg>
          )}
        </div>
        <h2 className="gw-section-title" style={{ maxWidth: 480 }}>
          Sẵn sàng bắt đầu ngày làm việc gọn gàng hơn?
        </h2>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', justifyContent: 'center', marginTop: 4 }}>
          <Link to="/home" className="btn btn-primary btn-lg">
            Mở Trang chủ <ArrowRight size={15} />
          </Link>
          <button
            type="button"
            className="btn btn-secondary btn-lg"
            onClick={() => openAiWithPrompt('Hôm nay tôi cần làm gì?')}
          >
            <Sparkles size={15} /> Hỏi Trợ lý AI
          </button>
        </div>
      </section>
    </div>
  );
};
