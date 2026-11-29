import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowDown,
  ArrowUp,
  BellRing,
  Calendar,
  CalendarClock,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  DoorOpen,
  Home,
  MapPin,
  Monitor,
  Plane,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Ticket,
  TimerReset,
  Trash2,
  UserCheck,
  Users,
  Video,
  Wallet,
  X,
  type LucideIcon,
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Avatar, Modal } from '../components/UI';
import { WorkRequest } from '../types';

type HubScope = 'mine' | 'approvals' | 'watching';
type StatusFilter = 'all' | 'Chờ duyệt' | 'Đã duyệt' | 'Từ chối';
type SourceFilter = 'all' | 'iCheck' | 'ITPlatform' | 'iFinance' | 'Calendar';

interface RequestTemplateDef {
  type: WorkRequest['type'];
  shortLabel: string;
  system: 'iCheck' | 'ITPlatform' | 'iFinance' | 'Calendar';
  sourceTool: string;
  icon: LucideIcon;
  approver: string;
  sla: string;
}

const REQUEST_TEMPLATES: RequestTemplateDef[] = [
  {
    type: 'Nghỉ phép',
    shortLabel: 'Xin nghỉ phép',
    system: 'iCheck',
    sourceTool: 'iCheck',
    icon: Plane,
    approver: 'Nguyễn Đức Long · Quản lý trực tiếp',
    sla: 'Duyệt qua Slack < 2 giờ',
  },
  {
    type: 'WFH',
    shortLabel: 'Đăng ký WFH',
    system: 'iCheck',
    sourceTool: 'iCheck',
    icon: Home,
    approver: 'Nguyễn Đức Long · Quản lý trực tiếp',
    sla: 'Tối đa 2 ngày/tuần · Duyệt trước 08:30',
  },
  {
    type: 'Đi muộn / Về sớm',
    shortLabel: 'Đi muộn / Về sớm',
    system: 'iCheck',
    sourceTool: 'iCheck',
    icon: CalendarClock,
    approver: 'Nguyễn Đức Long · Quản lý trực tiếp',
    sla: 'Tối đa 2 tiếng · Duyệt 1 chạm Slack',
  },
  {
    type: 'Quên chấm công',
    shortLabel: 'Quên chấm công',
    system: 'iCheck',
    sourceTool: 'iCheck',
    icon: TimerReset,
    approver: 'Nguyễn Đức Long · Quản lý trực tiếp',
    sla: 'Bổ sung giờ vào/ra trong tháng',
  },
  {
    type: 'Thiết bị / IT',
    shortLabel: 'Thiết bị / IT',
    system: 'ITPlatform',
    sourceTool: 'ITPlatform',
    icon: Ticket,
    approver: 'Nguyễn Đức Long → IT Helpdesk',
    sla: '24 giờ IT xử lý (trừ T7, CN)',
  },
  {
    type: 'Thanh toán / Tạm ứng',
    shortLabel: 'Thanh toán / Tạm ứng',
    system: 'iFinance',
    sourceTool: 'iFinance',
    icon: Wallet,
    approver: 'Trưởng bộ phận → Nguyễn Thị Thơ (Kế toán)',
    sla: 'Trong 3 ngày làm việc sau khi duyệt',
  },
  {
    type: 'Đặt phòng họp',
    shortLabel: 'Đặt phòng họp',
    system: 'Calendar',
    sourceTool: 'Google Calendar',
    icon: DoorOpen,
    approver: 'Tự động xác nhận trên Google Calendar',
    sla: 'Đồng bộ ngay kèm link Google Meet',
  },
];

const QUICK_STORAGE_KEY = 'my-ikame-req-quick-v1';
const DEFAULT_QUICK_TYPES: WorkRequest['type'][] = [
  'Nghỉ phép',
  'WFH',
  'Đi muộn / Về sớm',
  'Thiết bị / IT',
  'Thanh toán / Tạm ứng',
  'Đặt phòng họp',
];

function loadQuickTypes(): WorkRequest['type'][] {
  try {
    const raw = localStorage.getItem(QUICK_STORAGE_KEY);
    if (!raw) return DEFAULT_QUICK_TYPES;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_QUICK_TYPES;
    const valid = parsed.filter((x): x is WorkRequest['type'] =>
      REQUEST_TEMPLATES.some((t) => t.type === x)
    );
    return valid.length > 0 ? valid : DEFAULT_QUICK_TYPES;
  } catch {
    return DEFAULT_QUICK_TYPES;
  }
}

// Authentic iKame Meeting Rooms Directory for Google Calendar Smart Finder
interface MeetingRoom {
  id: string;
  name: string;
  floor: 'Tầng 4' | 'Tầng 5' | 'Tầng 6';
  capacity: number;
  equipment: ('TV' | 'Bảng trắng' | 'Camera')[];
  busyRanges: [number, number][]; // 24h decimal hours, e.g. [10, 11.5] = 10:00-11:30
}

const IKAME_MEETING_ROOMS: MeetingRoom[] = [
  {
    id: 'room-booth-b2',
    name: 'Focus Booth B2',
    floor: 'Tầng 5',
    capacity: 2,
    equipment: ['Camera'],
    busyRanges: [[10.5, 11.5]],
  },
  {
    id: 'room-mercury',
    name: 'Phòng Sao Thuỷ',
    floor: 'Tầng 4',
    capacity: 6,
    equipment: ['TV', 'Bảng trắng'],
    busyRanges: [[9.5, 10.5], [16, 17]],
  },
  {
    id: 'room-mars',
    name: 'Phòng Sao Hoả',
    floor: 'Tầng 5',
    capacity: 8,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    busyRanges: [[9.5, 10.5], [14, 15]],
  },
  {
    id: 'room-seagull',
    name: 'Phòng Hải Âu',
    floor: 'Tầng 6',
    capacity: 12,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    busyRanges: [[11, 12], [15.5, 16.5]],
  },
  {
    id: 'room-sun',
    name: 'Phòng Mặt Trời',
    floor: 'Tầng 5',
    capacity: 16,
    equipment: ['TV', 'Bảng trắng', 'Camera'],
    busyRanges: [[14, 15.5]],
  },
  {
    id: 'room-hall',
    name: 'Hội trường Lớn',
    floor: 'Tầng 5',
    capacity: 40,
    equipment: ['TV', 'Camera'],
    busyRanges: [[9, 10.5]],
  },
];

const START_TIME_OPTIONS = [
  { label: '09:00', val: 9 },
  { label: '09:30', val: 9.5 },
  { label: '10:00', val: 10 },
  { label: '10:30', val: 10.5 },
  { label: '11:00', val: 11 },
  { label: '13:30', val: 13.5 },
  { label: '14:00', val: 14 },
  { label: '14:30', val: 14.5 },
  { label: '15:00', val: 15 },
  { label: '15:30', val: 15.5 },
  { label: '16:00', val: 16 },
  { label: '16:30', val: 16.5 },
  { label: '17:00', val: 17 },
];

const DATE_OPTIONS = [
  'Hôm nay · 27/11/2026',
  'Thứ 2 · 30/11/2026',
  'Thứ 3 · 01/12/2026',
  'Thứ 4 · 02/12/2026',
];

function formatHour(h: number): string {
  const hh = Math.floor(h);
  const mm = Math.round((h - hh) * 60);
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

function isRoomFree(room: MeetingRoom, start: number, end: number): boolean {
  return !room.busyRanges.some(([bStart, bEnd]) => start < bEnd && end > bStart);
}

function findNextFreeStart(room: MeetingRoom, preferredStart: number, durationHours: number): number | null {
  for (const opt of START_TIME_OPTIONS) {
    if (opt.val >= preferredStart && opt.val + durationHours <= 18) {
      if (isRoomFree(room, opt.val, opt.val + durationHours)) return opt.val;
    }
  }
  return null;
}

function getSystemBucket(sourceTool: string): 'iCheck' | 'ITPlatform' | 'iFinance' | 'Calendar' {
  const s = sourceTool.toLowerCase();
  if (s.includes('icheck')) return 'iCheck';
  if (s.includes('finance')) return 'iFinance';
  if (s.includes('calendar')) return 'Calendar';
  if (s.includes('it') || s.includes('irequest')) return 'ITPlatform';
  return 'iCheck';
}

function getTemplateForType(type: WorkRequest['type']): RequestTemplateDef {
  return REQUEST_TEMPLATES.find((t) => t.type === type) || REQUEST_TEMPLATES[0];
}

export const MyRequestsPage: React.FC = () => {
  const {
    currentPerson,
    people,
    requests,
    createRequest,
    cancelRequest,
    resolveRequest,
    pushToast,
  } = useApp();

  // Customizable Quick Actions Strip state
  const [quickTypes, setQuickTypes] = useState<WorkRequest['type'][]>(() => loadQuickTypes());
  const [customizingQuick, setCustomizingQuick] = useState(false);
  const quickPopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      localStorage.setItem(QUICK_STORAGE_KEY, JSON.stringify(quickTypes));
    } catch {
      // ignore storage quota errors
    }
  }, [quickTypes]);

  useEffect(() => {
    if (!customizingQuick) return;
    const onOutside = (e: MouseEvent) => {
      if (quickPopRef.current && !quickPopRef.current.contains(e.target as Node)) {
        setCustomizingQuick(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, [customizingQuick]);

  const toggleQuickType = (type: WorkRequest['type']) => {
    setQuickTypes((prev) => {
      if (prev.includes(type)) {
        if (prev.length <= 1) {
          pushToast({ title: 'Cần giữ ít nhất 1 thao tác nhanh', tone: 'warning' });
          return prev;
        }
        return prev.filter((x) => x !== type);
      }
      return [...prev, type];
    });
  };

  const moveQuickType = (type: WorkRequest['type'], dir: -1 | 1) => {
    setQuickTypes((prev) => {
      const idx = prev.indexOf(type);
      if (idx < 0) return prev;
      const target = idx + dir;
      if (target < 0 || target >= prev.length) return prev;
      const copy = [...prev];
      [copy[idx], copy[target]] = [copy[target], copy[idx]];
      return copy;
    });
  };

  // Hub filters & Master-Detail selection
  const [scope, setScope] = useState<HubScope>('mine');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [sourceFilter, setSourceFilter] = useState<SourceFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Smart 2-Column Request Composer state (for iCheck / ITPlatform / iFinance)
  const [composerOpen, setComposerOpen] = useState(false);
  const [aiQuickInput, setAiQuickInput] = useState('');
  const [formType, setFormType] = useState<WorkRequest['type']>('Nghỉ phép');

  // Dedicated Clean Google Calendar Room Booking Modal
  const [roomModalOpen, setRoomModalOpen] = useState(false);

  // Shared & type-specific fields
  const [leaveSubtype, setLeaveSubtype] = useState('Nghỉ dùng phép');
  const [leaveDuration, setLeaveDuration] = useState<'Cả ngày' | 'Buổi sáng' | 'Buổi chiều' | 'Custom'>('Cả ngày');
  const [lateDirection, setLateDirection] = useState<'Xin đi muộn' | 'Xin về sớm'>('Xin đi muộn');
  const [itCategory, setItCategory] = useState<'Thiết bị - License' | 'Phần mềm - Dịch vụ' | 'Nhân sự'>('Thiết bị - License');
  const [itPriority, setItPriority] = useState<'Cao' | 'Trung bình' | 'Thấp'>('Trung bình');
  const [finCategory, setFinCategory] = useState('Chi phí sự kiện / Teambuilding');
  const [finAmount, setFinAmount] = useState('');
  const [finPayMode, setFinPayMode] = useState<'Chi 1 lần' | 'Chi nhiều lần'>('Chi 1 lần');
  const [formDateRange, setFormDateRange] = useState('Thứ 2, 30/11/2026');
  const [formSummary, setFormSummary] = useState('');
  const [formReason, setFormReason] = useState('');

  // Google Calendar-Grade Smart Meeting Room Booking state
  const [meetTitle, setMeetTitle] = useState('');
  const [meetDate, setMeetDate] = useState(DATE_OPTIONS[0]);
  const [meetStart, setMeetStart] = useState<number>(15); // 15:00
  const [meetDuration, setMeetDuration] = useState<number>(1); // hours
  const [meetAddGoogleMeet, setMeetAddGoogleMeet] = useState(true);
  const [meetAttendeeIds, setMeetAttendeeIds] = useState<string[]>(['u-mai', 'u-huy']);
  const [roomMinCap, setRoomMinCap] = useState<number>(0);
  const [roomFloorFilter, setRoomFloorFilter] = useState<'Tất cả' | 'Tầng 4' | 'Tầng 5' | 'Tầng 6'>('Tất cả');
  const [roomEqFilter, setRoomEqFilter] = useState<('TV' | 'Bảng trắng' | 'Camera')[]>([]);
  const [selectedRoomId, setSelectedRoomId] = useState<string>('room-mars');

  const meetEnd = Math.min(18, meetStart + meetDuration);
  const meetTimeLabel = `${formatHour(meetStart)} – ${formatHour(meetEnd)}`;
  const totalParticipants = meetAttendeeIds.length + 1;
  const effectiveMinCap = Math.max(roomMinCap, totalParticipants);

  const filteredRooms = useMemo(() => {
    return IKAME_MEETING_ROOMS.map((room) => {
      const free = isRoomFree(room, meetStart, meetEnd);
      const nextFree = free ? null : findNextFreeStart(room, meetStart, meetDuration);
      return { room, free, nextFree };
    })
      .filter(({ room }) => {
        if (room.capacity < effectiveMinCap) return false;
        if (roomFloorFilter !== 'Tất cả' && room.floor !== roomFloorFilter) return false;
        if (roomEqFilter.length > 0 && !roomEqFilter.every((eq) => room.equipment.includes(eq))) {
          return false;
        }
        return true;
      })
      .sort((a, b) => Number(b.free) - Number(a.free) || a.room.capacity - b.room.capacity);
  }, [meetStart, meetEnd, meetDuration, effectiveMinCap, roomFloorFilter, roomEqFilter]);

  const selectedRoomObj =
    IKAME_MEETING_ROOMS.find((r) => r.id === selectedRoomId) || filteredRooms[0]?.room || IKAME_MEETING_ROOMS[2];
  const isSelectedRoomFree = isRoomFree(selectedRoomObj, meetStart, meetEnd);

  const toggleMeetAttendee = (id: string) => {
    setMeetAttendeeIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleRoomEq = (eq: 'TV' | 'Bảng trắng' | 'Camera') => {
    setRoomEqFilter((prev) => (prev.includes(eq) ? prev.filter((x) => x !== eq) : [...prev, eq]));
  };

  // Scoped datasets
  const myRequests = useMemo(
    () => requests.filter((r) => r.personId === currentPerson.id),
    [requests, currentPerson.id]
  );

  const approvalsQueue = useMemo(
    () => requests.filter((r) => r.personId !== currentPerson.id && r.status === 'Chờ duyệt'),
    [requests, currentPerson.id]
  );

  const watchingList = useMemo(
    () => requests.filter((r) => r.personId !== currentPerson.id && r.status !== 'Chờ duyệt'),
    [requests, currentPerson.id]
  );

  const baseList = scope === 'mine' ? myRequests : scope === 'approvals' ? approvalsQueue : watchingList;

  const filteredList = useMemo(() => {
    return baseList.filter((r) => {
      if (statusFilter !== 'all' && r.status !== statusFilter) return false;
      if (sourceFilter !== 'all' && getSystemBucket(r.sourceTool) !== sourceFilter) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        return (
          r.type.toLowerCase().includes(q) ||
          r.summary.toLowerCase().includes(q) ||
          r.personName.toLowerCase().includes(q) ||
          r.reason.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [baseList, statusFilter, sourceFilter, query]);

  const activeRequest =
    filteredList.find((r) => r.id === selectedId) || filteredList[0] || null;

  const openComposerWith = (type: WorkRequest['type'], prefill?: { summary?: string; dateRange?: string; reason?: string }) => {
    if (type === 'Đặt phòng họp') {
      setMeetTitle(prefill?.summary || '');
      setMeetDate(DATE_OPTIONS[0]);
      setMeetStart(15);
      setMeetDuration(1);
      setRoomFloorFilter('Tất cả');
      setRoomEqFilter([]);
      setRoomMinCap(0);
      setComposerOpen(false);
      setRoomModalOpen(true);
      return;
    }

    setFormType(type);
    setAiQuickInput('');
    setFormSummary(prefill?.summary ?? '');
    setFormReason(prefill?.reason ?? '');
    setFinAmount('');
    if (prefill?.dateRange) {
      setFormDateRange(prefill.dateRange);
    } else if (type === 'Đi muộn / Về sớm') {
      setFormDateRange('30/11/2026 · 09:30');
    } else if (type === 'Thanh toán / Tạm ứng') {
      setFormDateRange('Hạn 03/12/2026');
    } else {
      setFormDateRange('Thứ 2, 30/11/2026');
    }
    setRoomModalOpen(false);
    setComposerOpen(true);
  };

  const handleSaveRoomBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!meetTitle.trim() || !isSelectedRoomFree) return;
    const created = createRequest({
      type: 'Đặt phòng họp',
      summary: `${meetTitle.trim()} · ${selectedRoomObj.name} (${selectedRoomObj.floor})`,
      dateRange: `${meetDate.split(' · ')[1] || meetDate} · ${meetTimeLabel}`,
      reason: `${selectedRoomObj.name} (${selectedRoomObj.capacity} chỗ) · ${totalParticipants} người tham dự${meetAddGoogleMeet ? ' · Kèm Google Meet' : ''}`,
      sourceTool: 'Google Calendar',
      approverName: 'Tự động xác nhận trên Google Calendar',
      slaLabel: meetAddGoogleMeet ? 'Đã đồng bộ Calendar + Google Meet' : 'Đã đồng bộ Google Calendar',
    });
    setScope('mine');
    setStatusFilter('all');
    setSourceFilter('all');
    setSelectedId(created.id);
    setRoomModalOpen(false);
  };

  // Smart Inline AI Auto-Fill parser
  const handleAiAutoFill = (rawText?: string) => {
    const text = (rawText ?? aiQuickInput).trim();
    if (!text) return;
    const lower = text.toLowerCase();

    if (lower.includes('phòng họp') || lower.includes('đặt phòng') || lower.includes('họp')) {
      setComposerOpen(false);
      setMeetTitle(text);
      const numMatch = text.match(/(\d+)\s*(người|chỗ)/);
      if (numMatch) setRoomMinCap(Number(numMatch[1]));
      if (lower.includes('sáng')) setMeetStart(10);
      else if (lower.includes('14h') || lower.includes('2h')) setMeetStart(14);
      else setMeetStart(15);
      if (lower.includes('tv') || lower.includes('màn')) setRoomEqFilter(['TV']);
      else if (lower.includes('camera') || lower.includes('online')) setRoomEqFilter(['Camera']);
      setRoomModalOpen(true);
      pushToast({ title: 'Đã mở form Đặt phòng họp & điền sẵn nhu cầu', tone: 'info' });
      return;
    } else if (lower.includes('thanh toán') || lower.includes('tạm ứng') || lower.includes('hoá đơn') || lower.includes('chi')) {
      setFormType('Thanh toán / Tạm ứng');
      setFormSummary(text);
      setFinAmount('3.500.000');
      setFormDateRange('Hạn 03/12/2026');
      setFormReason('Thanh toán theo dự toán đã thống nhất của phòng ban, đính kèm hoá đơn VAT.');
    } else if (lower.includes('máy') || lower.includes('laptop') || lower.includes('màn hình') || lower.includes('it') || lower.includes('license')) {
      setFormType('Thiết bị / IT');
      setFormSummary(text);
      setItCategory('Thiết bị - License');
      setItPriority('Cao');
      setFormDateRange('Mong muốn: 01/12/2026');
      setFormReason(text);
    } else if (lower.includes('wfh') || lower.includes('tại nhà')) {
      setFormType('WFH');
      setFormSummary('Đăng ký làm việc tại nhà (Hybrid)');
      setFormDateRange('Thứ 2, 30/11/2026');
      setFormReason(text);
    } else if (lower.includes('muộn') || lower.includes('sớm')) {
      setFormType('Đi muộn / Về sớm');
      setLateDirection(lower.includes('sớm') ? 'Xin về sớm' : 'Xin đi muộn');
      setFormDateRange(lower.includes('sớm') ? '30/11/2026 · 16:00' : '30/11/2026 · 09:30');
      setFormReason(text);
    } else {
      setFormType('Nghỉ phép');
      setLeaveSubtype('Nghỉ dùng phép');
      setLeaveDuration(lower.includes('sáng') ? 'Buổi sáng' : lower.includes('chiều') ? 'Buổi chiều' : 'Cả ngày');
      setFormDateRange('Thứ 6, 04/12/2026');
      setFormReason(text);
    }

    pushToast({
      title: 'AI đã điền sẵn biểu mẫu đề xuất',
      description: 'Kiểm tra lại thông tin bên dưới rồi bấm Gửi.',
      tone: 'info',
    });
  };

  const activeTemplate = getTemplateForType(formType);
  const lb = currentPerson.leaveBalance;

  // Live "Kiểm tra trước khi gửi" Checklist
  const checklistItems = useMemo(() => {
    if (formType === 'Đặt phòng họp') {
      return [
        { label: 'Tiêu đề cuộc họp', ok: meetTitle.trim().length >= 2 },
        { label: 'Chọn phòng họp đang trống', ok: Boolean(selectedRoomObj) && isSelectedRoomFree },
        { label: `Sức chứa phù hợp (${totalParticipants} người)`, ok: selectedRoomObj.capacity >= totalParticipants },
        { label: 'Đồng bộ Google Calendar & khách mời', ok: true },
      ];
    }

    const hasMainDetail =
      formType === 'Thanh toán / Tạm ứng'
        ? Boolean(formSummary.trim() && finAmount.trim())
        : formType === 'Thiết bị / IT'
          ? Boolean(formSummary.trim())
          : true;

    return [
      { label: 'Loại đề xuất & hệ thống nguồn', ok: true },
      { label: formType === 'Thanh toán / Tạm ứng' ? 'Tên đề xuất & số tiền' : 'Nội dung & thời gian áp dụng', ok: hasMainDetail && Boolean(formDateRange.trim()) },
      { label: 'Lý do / mô tả chi tiết', ok: formReason.trim().length >= 4 },
      { label: 'Người duyệt & SLA tự động gán', ok: true },
    ];
  }, [
    formType,
    meetTitle,
    selectedRoomObj,
    isSelectedRoomFree,
    totalParticipants,
    formSummary,
    finAmount,
    formDateRange,
    formReason,
  ]);

  const checkedCount = checklistItems.filter((c) => c.ok).length;
  const canSubmit = checkedCount === checklistItems.length;

  const handleSubmitRequest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSubmit) return;

    if (formType === 'Đặt phòng họp') {
      const created = createRequest({
        type: 'Đặt phòng họp',
        summary: `${meetTitle.trim()} · ${selectedRoomObj.name} (${selectedRoomObj.floor})`,
        dateRange: `${meetDate.split(' · ')[1] || meetDate} · ${meetTimeLabel}`,
        reason:
          formReason.trim() ||
          `Đặt ${selectedRoomObj.name} (${selectedRoomObj.capacity} chỗ) cho ${totalParticipants} người${meetAddGoogleMeet ? ' · Kèm link Google Meet' : ''}.`,
        sourceTool: 'Google Calendar',
        approverName: 'Tự động xác nhận trên Google Calendar',
        slaLabel: meetAddGoogleMeet ? 'Đã tạo sự kiện + link Google Meet' : 'Đã đặt phòng trên Google Calendar',
      });
      setScope('mine');
      setStatusFilter('all');
      setSourceFilter('all');
      setSelectedId(created.id);
      setComposerOpen(false);
      return;
    }

    let computedSummary = formSummary.trim();
    if (!computedSummary) {
      if (formType === 'Nghỉ phép') computedSummary = `${leaveSubtype} · ${leaveDuration}`;
      else if (formType === 'Đi muộn / Về sớm') computedSummary = `${lateDirection} (${formDateRange})`;
      else if (formType === 'WFH') computedSummary = 'Làm việc tại nhà (Hybrid)';
      else if (formType === 'Quên chấm công') computedSummary = 'Bổ sung giờ chấm công vào/ra';
      else computedSummary = formType;
    }

    const created = createRequest({
      type: formType,
      summary: computedSummary,
      dateRange: formDateRange.trim(),
      reason: formReason.trim(),
      sourceTool: activeTemplate.sourceTool,
      approverName: activeTemplate.approver,
      slaLabel: activeTemplate.sla,
      amountLabel: formType === 'Thanh toán / Tạm ứng' && finAmount.trim() ? `${finAmount.trim()} đ · ${finPayMode}` : undefined,
      priority: formType === 'Thiết bị / IT' ? itPriority : undefined,
    });

    setScope('mine');
    setStatusFilter('all');
    setSourceFilter('all');
    setSelectedId(created.id);
    setComposerOpen(false);
  };

  const renderDetailTimeline = (req: WorkRequest) => {
    const tpl = getTemplateForType(req.type);
    const isApproved = req.status === 'Đã duyệt';
    const isRejected = req.status === 'Từ chối';
    const step2State = isApproved ? 'done' : isRejected ? 'error' : 'active';
    const step3State = isApproved ? 'done' : 'pending';

    return (
      <div className="req-timeline">
        <div className="req-tl-row done">
          <span className="req-tl-dot"><Check size={11} /></span>
          <div>
            <div className="req-tl-title">Đã khởi tạo &amp; gửi đề xuất</div>
            <div className="req-tl-meta">{req.personName} · {req.createdAt}</div>
          </div>
        </div>
        <div className={`req-tl-row ${step2State}`}>
          <span className="req-tl-dot">
            {isApproved ? <Check size={11} /> : isRejected ? <X size={11} /> : <Clock size={11} />}
          </span>
          <div>
            <div className="req-tl-title">
              {isApproved ? 'Quản lý đã phê duyệt' : isRejected ? 'Đề xuất bị từ chối' : 'Đang chờ phê duyệt'}
            </div>
            <div className="req-tl-meta">
              {req.reviewerNote || req.approverName || tpl.approver}
            </div>
          </div>
        </div>
        <div className={`req-tl-row ${step3State}`}>
          <span className="req-tl-dot">
            {isApproved ? <Check size={11} /> : <span style={{ width: 6, height: 6, borderRadius: 99, background: 'currentColor' }} />}
          </span>
          <div>
            <div className="req-tl-title">Đồng bộ hệ thống {getSystemBucket(req.sourceTool)}</div>
            <div className="req-tl-meta">
              {isApproved ? 'Đã cập nhật dữ liệu chính thức' : req.slaLabel || tpl.sla}
            </div>
          </div>
        </div>
      </div>
    );
  };

  const colleagues = people.filter((p) => p.id !== currentPerson.id);

  return (
    <div className="ux-page">
      {/* 1. Clean Unified Header */}
      <header className="ux-header">
        <div>
          <h1 className="ux-title">Đề xuất</h1>
          <p className="ux-sub">
            Tạo đơn chuẩn quy tắc iCheck · ITPlatform · iFinance · Google Calendar và theo dõi tiến độ tập trung
          </p>
        </div>

        <button
          type="button"
          className="m3-cta-primary"
          style={{ height: 40, padding: '0 18px', fontSize: 13.5 }}
          onClick={() => openComposerWith('Nghỉ phép')}
        >
          <Plus size={15} /> Tạo đề xuất mới
        </button>
      </header>

      {/* 2. Customizable 1-Row Quick Launch Strip */}
      <div className="req-quick-wrap" ref={quickPopRef}>
        <div className="req-quick-strip" role="group" aria-label="Tạo nhanh đề xuất">
          <span className="req-quick-label">Tạo nhanh:</span>
          {quickTypes.map((type) => {
            const tpl = getTemplateForType(type);
            const Icon = tpl.icon;
            return (
              <button
                key={tpl.type}
                type="button"
                className="req-quick-pill"
                onClick={() => openComposerWith(tpl.type)}
              >
                <Icon size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                <span>{tpl.shortLabel}</span>
              </button>
            );
          })}

          <button
            type="button"
            className={`req-quick-customize-btn ${customizingQuick ? 'active' : ''}`}
            onClick={() => setCustomizingQuick((v) => !v)}
            aria-expanded={customizingQuick}
            title="Tuỳ chỉnh thanh thao tác nhanh theo nhu cầu của bạn"
          >
            <SlidersHorizontal size={13} />
            <span>Tuỳ chỉnh</span>
          </button>
        </div>

        {customizingQuick && (
          <div className="req-customize-pop" role="dialog" aria-label="Tuỳ chỉnh thanh thao tác nhanh">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
              <div>
                <div style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)' }}>
                  Tuỳ chỉnh thanh Tạo nhanh
                </div>
                <div style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                  Chọn và sắp xếp thứ tự các loại đề xuất bạn hay dùng nhất
                </div>
              </div>
              <button
                type="button"
                className="btn btn-ghost btn-sm"
                onClick={() => {
                  setQuickTypes(DEFAULT_QUICK_TYPES);
                  pushToast({ title: 'Đã khôi phục thanh Tạo nhanh mặc định', tone: 'info' });
                }}
              >
                <RotateCcw size={12} /> Mặc định
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {REQUEST_TEMPLATES.map((tpl) => {
                const Icon = tpl.icon;
                const enabled = quickTypes.includes(tpl.type);
                const idx = quickTypes.indexOf(tpl.type);
                return (
                  <div key={tpl.type} className={`req-cust-row ${enabled ? 'enabled' : ''}`}>
                    <button
                      type="button"
                      className="req-cust-toggle"
                      onClick={() => toggleQuickType(tpl.type)}
                    >
                      <span className={`req-cust-check ${enabled ? 'checked' : ''}`}>
                        {enabled && <Check size={11} />}
                      </span>
                      <Icon size={14} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
                      <span style={{ fontWeight: 600, fontSize: 13, color: 'var(--text-strong)' }}>
                        {tpl.shortLabel}
                      </span>
                      <span style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>· {tpl.system}</span>
                    </button>

                    {enabled && (
                      <div style={{ display: 'inline-flex', gap: 2 }}>
                        <button
                          type="button"
                          className="btn-icon"
                          style={{ width: 24, height: 24 }}
                          disabled={idx === 0}
                          onClick={() => moveQuickType(tpl.type, -1)}
                          aria-label="Di chuyển lên"
                        >
                          <ArrowUp size={12} />
                        </button>
                        <button
                          type="button"
                          className="btn-icon"
                          style={{ width: 24, height: 24 }}
                          disabled={idx === quickTypes.length - 1}
                          onClick={() => moveQuickType(tpl.type, 1)}
                          aria-label="Di chuyển xuống"
                        >
                          <ArrowDown size={12} />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3. Scope Underline Tabs + Filters */}
      <div className="req-controls-wrap">
        <div className="ig-underline-tabs" role="tablist" aria-label="Phạm vi đề xuất">
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'mine'}
            className={`ig-underline-tab ${scope === 'mine' ? 'active' : ''}`}
            onClick={() => setScope('mine')}
          >
            Của tôi ({myRequests.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'approvals'}
            className={`ig-underline-tab ${scope === 'approvals' ? 'active' : ''}`}
            onClick={() => setScope('approvals')}
          >
            Cần tôi duyệt ({approvalsQueue.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={scope === 'watching'}
            className={`ig-underline-tab ${scope === 'watching' ? 'active' : ''}`}
            onClick={() => setScope('watching')}
          >
            Đang theo dõi ({watchingList.length})
          </button>
        </div>

        <div className="req-filter-bar">
          <div className="m3-chips">
            {(['all', 'Chờ duyệt', 'Đã duyệt', 'Từ chối'] as StatusFilter[]).map((st) => (
              <button
                key={st}
                type="button"
                className={`m3-chip ${statusFilter === st ? 'active' : ''}`}
                style={{ height: 30, fontSize: 12.5 }}
                onClick={() => setStatusFilter(st)}
              >
                {st === 'all' ? 'Tất cả trạng thái' : st}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <select
              className="select"
              style={{ height: 34, fontSize: 12.5, width: 168, borderRadius: 'var(--r-full)', paddingTop: 0, paddingBottom: 0 }}
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value as SourceFilter)}
              aria-label="Lọc theo hệ thống"
            >
              <option value="all">Tất cả hệ thống</option>
              <option value="iCheck">iCheck</option>
              <option value="ITPlatform">ITPlatform</option>
              <option value="iFinance">iFinance</option>
              <option value="Calendar">Calendar</option>
            </select>

            <div style={{ position: 'relative', width: 210 }}>
              <Search size={13.5} style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-tertiary)' }} />
              <input
                className="input"
                style={{ height: 34, paddingLeft: 32, fontSize: 12.5, borderRadius: 'var(--r-full)' }}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo loại, lý do..."
              />
            </div>
          </div>
        </div>
      </div>

      {/* 4. Master–Detail Request Workspace */}
      <div className="req-hub-grid">
        <section className="ux-card" style={{ padding: 10, gap: 4 }}>
          {filteredList.length === 0 ? (
            <div className="empty-state" style={{ padding: '42px 16px' }}>
              {scope === 'approvals'
                ? 'Không còn đơn nào đang chờ bạn phê duyệt.'
                : 'Chưa có đề xuất nào khớp với bộ lọc hiện tại.'}
            </div>
          ) : (
            filteredList.map((r) => {
              const tpl = getTemplateForType(r.type);
              const Icon = tpl.icon;
              const selected = activeRequest?.id === r.id;
              return (
                <button
                  key={r.id}
                  type="button"
                  className={`req-row-item ${selected ? 'selected' : ''}`}
                  onClick={() => setSelectedId(r.id)}
                >
                  <span className="req-row-icon">
                    <Icon size={16} />
                  </span>
                  <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                      <span style={{ fontWeight: 700, fontSize: 14, color: 'var(--text-strong)' }}>
                        {r.type}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--text-tertiary)' }}>
                        · {getSystemBucket(r.sourceTool)}
                        {scope !== 'mine' ? ` · ${r.personName}` : ''}
                      </span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      {r.summary} · {r.dateRange}
                    </div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', marginTop: 2 }}>
                      {r.createdAt}
                    </div>
                  </div>
                  <span
                    className={`badge ${
                      r.status === 'Đã duyệt'
                        ? 'badge-success'
                        : r.status === 'Từ chối'
                          ? 'badge-error'
                          : 'badge-warning'
                    }`}
                    style={{ flexShrink: 0 }}
                  >
                    {r.status === 'Đã duyệt' && <CheckCircle2 size={11.5} />}
                    {r.status}
                  </span>
                </button>
              );
            })
          )}
        </section>

        <aside className="ux-card req-inspector">
          {activeRequest ? (
            <>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 10 }}>
                <div>
                  <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-tertiary)' }}>
                    {getSystemBucket(activeRequest.sourceTool)} · Mã #{activeRequest.id.slice(-4).toUpperCase()}
                  </div>
                  <h2 style={{ margin: '3px 0 0', fontFamily: 'var(--font-display)', fontSize: 18, fontWeight: 700, color: 'var(--text-strong)' }}>
                    {activeRequest.type}
                  </h2>
                </div>
                <span
                  className={`badge ${
                    activeRequest.status === 'Đã duyệt'
                      ? 'badge-success'
                      : activeRequest.status === 'Từ chối'
                        ? 'badge-error'
                        : 'badge-warning'
                  }`}
                >
                  {activeRequest.status}
                </span>
              </div>

              <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
                <div className="req-meta-pair">
                  <span>Người gửi</span>
                  <strong>{activeRequest.personName}</strong>
                </div>
                <div className="req-meta-pair">
                  <span>Thời gian / Mốc</span>
                  <strong>{activeRequest.dateRange}</strong>
                </div>
                {activeRequest.amountLabel && (
                  <div className="req-meta-pair">
                    <span>Giá trị đề xuất</span>
                    <strong className="tabular">{activeRequest.amountLabel}</strong>
                  </div>
                )}
                {activeRequest.priority && (
                  <div className="req-meta-pair">
                    <span>Mức ưu tiên</span>
                    <strong>{activeRequest.priority}</strong>
                  </div>
                )}
                <div className="req-meta-pair">
                  <span>Nội dung</span>
                  <strong>{activeRequest.summary}</strong>
                </div>
                <div style={{ borderTop: '1px solid var(--border-subtle)', paddingTop: 8 }}>
                  <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)', marginBottom: 3 }}>Lý do / Ghi chú</div>
                  <div style={{ color: 'var(--text-primary)', lineHeight: 1.55 }}>{activeRequest.reason}</div>
                </div>
              </div>

              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--text-tertiary)', marginBottom: 10, textTransform: 'uppercase', letterSpacing: '0.03em' }}>
                  Tiến trình xử lý
                </div>
                {renderDetailTimeline(activeRequest)}
              </div>

              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', paddingTop: 12, borderTop: '1px solid var(--border-subtle)', marginTop: 'auto' }}>
                {scope === 'approvals' && activeRequest.status === 'Chờ duyệt' ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-primary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() => resolveRequest(activeRequest.id, 'Đã duyệt')}
                    >
                      <Check size={14} /> Duyệt ngay
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => resolveRequest(activeRequest.id, 'Từ chối')}
                    >
                      <X size={14} /> Từ chối
                    </button>
                  </>
                ) : scope === 'mine' && activeRequest.status === 'Chờ duyệt' ? (
                  <>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ flex: 1 }}
                      onClick={() =>
                        pushToast({
                          title: 'Đã gửi nhắc duyệt nhẹ qua Slack',
                          description: `Thông báo đã gửi tới ${activeRequest.approverName || 'Quản lý trực tiếp'}.`,
                          tone: 'info',
                        })
                      }
                    >
                      <BellRing size={13.5} /> Nhắc duyệt Slack
                    </button>
                    <button
                      type="button"
                      className="btn btn-ghost btn-sm"
                      style={{ color: 'var(--error-fg)' }}
                      onClick={() => cancelRequest(activeRequest.id)}
                    >
                      <Trash2 size={13.5} /> Rút lại đơn
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    style={{ width: '100%' }}
                    onClick={() =>
                      openComposerWith(activeRequest.type, {
                        summary: activeRequest.summary,
                        reason: activeRequest.reason,
                      })
                    }
                  >
                    <Copy size={13.5} /> Tạo đề xuất tương tự
                  </button>
                )}
              </div>
            </>
          ) : (
            <div className="empty-state" style={{ padding: '48px 16px' }}>
              Chọn một đề xuất bên trái để xem chi tiết tiến trình phê duyệt.
            </div>
          )}
        </aside>
      </div>

      {/* 5. Dedicated Clean Google Calendar Room Booking Modal */}
      <Modal
        open={roomModalOpen}
        onClose={() => setRoomModalOpen(false)}
        title="Đặt phòng họp"
        maxWidth={680}
        footer={
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', gap: 10 }}>
            <span style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
              {isSelectedRoomFree ? (
                <>
                  <strong style={{ color: 'var(--text-strong)' }}>{selectedRoomObj.name}</strong> · {meetTimeLabel}
                </>
              ) : (
                <span style={{ color: 'var(--error-fg)' }}>Vui lòng chọn phòng đang trống</span>
              )}
            </span>
            <div style={{ display: 'flex', gap: 8 }}>
              <button type="button" className="btn btn-secondary" onClick={() => setRoomModalOpen(false)}>
                Huỷ
              </button>
              <button
                type="submit"
                form="gcal-room-form"
                className="btn btn-primary"
                disabled={!meetTitle.trim() || !isSelectedRoomFree}
              >
                Lưu lịch
              </button>
            </div>
          </div>
        }
      >
        <form id="gcal-room-form" onSubmit={handleSaveRoomBooking} className="gcal-clean-form">
          {/* 1. Iconic Google Calendar Title */}
          <input
            className="gcal-title-input"
            value={meetTitle}
            onChange={(e) => setMeetTitle(e.target.value)}
            placeholder="Thêm tiêu đề cuộc họp"
            required
          />

          {/* 2. Clock Row: Date + Time + Duration */}
          <div className="gcal-row">
            <Clock size={17} className="gcal-row-icon" />
            <div className="gcal-row-content" style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <select
                className="gcal-inline-select"
                value={meetDate}
                onChange={(e) => setMeetDate(e.target.value)}
              >
                {DATE_OPTIONS.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
              <select
                className="gcal-inline-select tabular"
                value={meetStart}
                onChange={(e) => setMeetStart(Number(e.target.value))}
              >
                {START_TIME_OPTIONS.map((o) => (
                  <option key={o.val} value={o.val}>{o.label}</option>
                ))}
              </select>
              <span className="tabular" style={{ fontSize: 13, color: 'var(--text-tertiary)' }}>
                – {formatHour(meetEnd)}
              </span>

              <div className="gcal-dur-group">
                {[
                  { label: '30p', val: 0.5 },
                  { label: '1h', val: 1 },
                  { label: '1.5h', val: 1.5 },
                ].map((dur) => (
                  <button
                    key={dur.val}
                    type="button"
                    className={`gcal-dur-btn ${meetDuration === dur.val ? 'active' : ''}`}
                    onClick={() => setMeetDuration(dur.val)}
                  >
                    {dur.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Guests Row */}
          <div className="gcal-row">
            <Users size={17} className="gcal-row-icon" />
            <div className="gcal-row-content" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
              {colleagues.slice(0, 5).map((p) => {
                const picked = meetAttendeeIds.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => toggleMeetAttendee(p.id)}
                    className={`gcal-guest-chip ${picked ? 'picked' : ''}`}
                  >
                    <Avatar person={p} size={18} />
                    <span>{p.name.split(' ').slice(-2).join(' ')}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 4. Google Meet Row */}
          <div className="gcal-row">
            <Video size={17} className="gcal-row-icon" style={{ color: meetAddGoogleMeet ? '#1a73e8' : undefined }} />
            <div className="gcal-row-content" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13.5, color: 'var(--text-primary)', fontWeight: 500 }}>
                Google Meet
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={meetAddGoogleMeet}
                className={`switch ${meetAddGoogleMeet ? 'on' : ''}`}
                onClick={() => setMeetAddGoogleMeet((v) => !v)}
              />
            </div>
          </div>

          {/* 5. Smart Room Finder Row (Visual 2-Column Grid, Zero Clutter!) */}
          <div className="gcal-row" style={{ alignItems: 'flex-start' }}>
            <MapPin size={17} className="gcal-row-icon" style={{ marginTop: 6 }} />
            <div className="gcal-row-content" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {/* Ultra-compact 1-line filter bar */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                <select
                  className="gcal-filter-select"
                  value={roomFloorFilter}
                  onChange={(e) => setRoomFloorFilter(e.target.value as typeof roomFloorFilter)}
                  aria-label="Tầng"
                >
                  <option value="Tất cả">Mọi tầng</option>
                  <option value="Tầng 4">Tầng 4</option>
                  <option value="Tầng 5">Tầng 5</option>
                  <option value="Tầng 6">Tầng 6</option>
                </select>
                <select
                  className="gcal-filter-select"
                  value={roomMinCap}
                  onChange={(e) => setRoomMinCap(Number(e.target.value))}
                  aria-label="Sức chứa"
                >
                  <option value={0}>{totalParticipants}+ chỗ</option>
                  <option value={6}>6+ chỗ</option>
                  <option value={10}>10+ chỗ</option>
                  <option value={20}>20+ chỗ</option>
                </select>
                {(['TV', 'Bảng trắng', 'Camera'] as const).map((eq) => (
                  <button
                    key={eq}
                    type="button"
                    className={`gcal-eq-btn ${roomEqFilter.includes(eq) ? 'active' : ''}`}
                    onClick={() => toggleRoomEq(eq)}
                  >
                    {eq === 'Bảng trắng' ? 'Bảng' : eq}
                  </button>
                ))}
              </div>

              {/* Crisp 2-Column Room Grid */}
              {filteredRooms.length === 0 ? (
                <div style={{ fontSize: 13, color: 'var(--text-tertiary)', padding: '14px 0' }}>
                  Không có phòng khớp bộ lọc.
                </div>
              ) : (
                <div className="gcal-room-grid">
                  {filteredRooms.map(({ room, free, nextFree }) => {
                    const isPicked = selectedRoomObj.id === room.id && free;
                    const toPct = (h: number) => `${Math.max(0, Math.min(100, ((h - 9) / 9) * 100))}%`;
                    return (
                      <div
                        key={room.id}
                        className={`gcal-room-tile ${isPicked ? 'picked' : ''} ${!free ? 'busy' : ''}`}
                        onClick={() => {
                          if (free) setSelectedRoomId(room.id);
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 6 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7, minWidth: 0 }}>
                            <span className={`gcal-status-dot ${free ? 'free' : 'busy'}`} />
                            <span style={{ fontWeight: 700, fontSize: 13.5, color: 'var(--text-strong)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {room.name.replace('Phòng ', '')}
                            </span>
                          </div>
                          {isPicked ? (
                            <Check size={14} style={{ color: '#1a73e8', flexShrink: 0 }} />
                          ) : !free && nextFree !== null ? (
                            <button
                              type="button"
                              className="gcal-next-slot-btn"
                              onClick={(e) => {
                                e.stopPropagation();
                                setMeetStart(nextFree);
                                setSelectedRoomId(room.id);
                              }}
                            >
                              {formatHour(nextFree)}
                            </button>
                          ) : (
                            <span className="tabular" style={{ fontSize: 11.5, color: 'var(--text-tertiary)', flexShrink: 0 }}>
                              {room.capacity} chỗ
                            </span>
                          )}
                        </div>

                        <div style={{ fontSize: 11.5, color: 'var(--text-tertiary)' }}>
                          {room.floor} · {room.equipment.map((e) => (e === 'Bảng trắng' ? 'Bảng' : e)).join(' · ')}
                        </div>

                        {/* Minimal 4px 09h–18h Free/Busy Bar */}
                        <div className="gcal-timeline-track">
                          {room.busyRanges.map(([bs, be], idx) => (
                            <span
                              key={idx}
                              className="gcal-tl-busy"
                              style={{ left: toPct(bs), width: toPct(be - bs + 9) }}
                            />
                          ))}
                          <span
                            className="gcal-tl-selected"
                            style={{ left: toPct(meetStart), width: toPct(meetEnd - meetStart + 9) }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </form>
      </Modal>

      {/* 6. 2-Column Smart Request Composer Modal (iCheck / ITPlatform / iFinance) */}
      <Modal
        open={composerOpen}
        onClose={() => setComposerOpen(false)}
        title={`Tạo đề xuất · ${formType}`}
        subtitle={`Đồng bộ tự động tới ${activeTemplate.sourceTool} · Kiểm tra quy tắc trước khi gửi`}
        maxWidth={880}
        footer={
          <>
            <button type="button" className="btn btn-secondary" onClick={() => setComposerOpen(false)}>
              Huỷ
            </button>
            <button
              type="submit"
              form="unified-request-form"
              className="btn btn-primary"
              disabled={!canSubmit}
            >
              Gửi đề xuất
            </button>
          </>
        }
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* Compact Inline AI Smart-Fill Bar */}
          <div className="req-ai-fill-bar">
            <Sparkles size={15} style={{ color: 'var(--ikame-orange)', flexShrink: 0 }} />
            <input
              className="req-ai-fill-input"
              value={aiQuickInput}
              onChange={(e) => setAiQuickInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleAiAutoFill();
                }
              }}
              placeholder='Điền nhanh bằng AI: VD "Xin nghỉ phép sáng thứ 6 đi khám bệnh" hoặc "Thanh toán teambuilding"...'
            />
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              style={{ height: 30, flexShrink: 0 }}
              onClick={() => handleAiAutoFill()}
              disabled={!aiQuickInput.trim()}
            >
              Điền tự động
            </button>
          </div>

          {/* Request Type Switcher */}
          <div className="m3-chips">
            {REQUEST_TEMPLATES.map((tpl) => {
              const Icon = tpl.icon;
              return (
                <button
                  key={tpl.type}
                  type="button"
                  className={`m3-chip ${formType === tpl.type ? 'active' : ''}`}
                  style={{ height: 30, fontSize: 12.5 }}
                  onClick={() => {
                    if (tpl.type === 'Đặt phòng họp') openComposerWith('Đặt phòng họp');
                    else setFormType(tpl.type);
                  }}
                >
                  <Icon size={12.5} />
                  <span>{tpl.shortLabel}</span>
                </button>
              );
            })}
          </div>

          {/* 2-Column Body */}
          <div className="req-composer-grid">
            <form id="unified-request-form" onSubmit={handleSubmitRequest} style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              <>
                {/* Standard iCheck / ITPlatform / iFinance Rule-Aware Forms */}
                  {formType === 'Nghỉ phép' && (
                    <>
                      <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                        <div>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', marginBottom: 6 }}>Nghỉ có lương</div>
                          <div className="m3-chips">
                            {['Nghỉ dùng phép', 'Nghỉ hiếu', 'Nghỉ hỉ'].map((lt) => (
                              <button key={lt} type="button" className={`m3-chip ${leaveSubtype === lt ? 'active' : ''}`} style={{ height: 28, fontSize: 12 }} onClick={() => setLeaveSubtype(lt)}>
                                {lt}
                              </button>
                            ))}
                          </div>
                        </div>
                        <div>
                          <div style={{ fontSize: 11.5, fontWeight: 600, color: 'var(--text-tertiary)', marginBottom: 6 }}>Nghỉ không lương</div>
                          <div className="m3-chips">
                            {['Thai sản (BHXH)', 'Nằm viện (BHXH)', 'Nghỉ không lương khác'].map((lt) => (
                              <button key={lt} type="button" className={`m3-chip ${leaveSubtype === lt ? 'active' : ''}`} style={{ height: 28, fontSize: 12 }} onClick={() => setLeaveSubtype(lt)}>
                                {lt}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="field-label">Thời gian nghỉ</label>
                        <div className="m3-chips">
                          {(['Cả ngày', 'Buổi sáng', 'Buổi chiều', 'Custom'] as const).map((d) => (
                            <button key={d} type="button" className={`m3-chip ${leaveDuration === d ? 'active' : ''}`} style={{ height: 28, fontSize: 12 }} onClick={() => setLeaveDuration(d)}>
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  )}

                  {formType === 'Đi muộn / Về sớm' && (
                    <>
                      <div>
                        <label className="field-label">Loại đề xuất</label>
                        <div className="m3-chips">
                          {(['Xin đi muộn', 'Xin về sớm'] as const).map((d) => (
                            <button key={d} type="button" className={`m3-chip ${lateDirection === d ? 'active' : ''}`} style={{ height: 28, fontSize: 12 }} onClick={() => setLateDirection(d)}>
                              {d}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="req-policy-alert">
                        <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />
                        <div>
                          Thời gian đi muộn / về sớm tối đa <strong>2 tiếng</strong>. Nếu vượt quá 2 tiếng,{' '}
                          <button
                            type="button"
                            style={{ border: 'none', background: 'transparent', padding: 0, color: 'inherit', fontWeight: 700, textDecoration: 'underline', cursor: 'pointer' }}
                            onClick={() => {
                              setFormType('Nghỉ phép');
                              setLeaveDuration('Buổi sáng');
                            }}
                          >
                            chuyển sang đơn nghỉ nửa buổi
                          </button>
                          .
                        </div>
                      </div>
                    </>
                  )}

                  {formType === 'Thiết bị / IT' && (
                    <>
                      <div className="grid-2" style={{ gap: 10 }}>
                        <div>
                          <label className="field-label">Loại yêu cầu *</label>
                          <select className="select" value={itCategory} onChange={(e) => setItCategory(e.target.value as typeof itCategory)}>
                            <option value="Thiết bị - License">Thiết bị - License</option>
                            <option value="Phần mềm - Dịch vụ">Phần mềm - Dịch vụ</option>
                            <option value="Nhân sự">Nhân sự (Onboard/Offboard)</option>
                          </select>
                        </div>
                        <div>
                          <label className="field-label">Mức ưu tiên</label>
                          <div className="m3-chips">
                            {(['Cao', 'Trung bình', 'Thấp'] as const).map((p) => (
                              <button key={p} type="button" className={`m3-chip ${itPriority === p ? 'active' : ''}`} style={{ height: 34, fontSize: 12 }} onClick={() => setItPriority(p)}>
                                {p}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="field-label">Thiết bị / Yêu cầu cụ thể *</label>
                        <input
                          className="input"
                          value={formSummary}
                          onChange={(e) => setFormSummary(e.target.value)}
                          placeholder="VD: Nâng cấp RAM MacBook hoặc cấp tài khoản Figma Pro"
                        />
                      </div>
                    </>
                  )}

                  {formType === 'Thanh toán / Tạm ứng' && (
                    <>
                      <div>
                        <label className="field-label">Tên đề xuất thanh toán *</label>
                        <input
                          className="input"
                          value={formSummary}
                          onChange={(e) => setFormSummary(e.target.value)}
                          placeholder="VD: Chi phí tổ chức teambuilding BM - Q4/2026"
                        />
                      </div>
                      <div className="grid-2" style={{ gap: 10 }}>
                        <div>
                          <label className="field-label">Phân loại chi phí *</label>
                          <select className="select" value={finCategory} onChange={(e) => setFinCategory(e.target.value)}>
                            <option value="Chi phí sự kiện / Teambuilding">Sự kiện / Teambuilding</option>
                            <option value="Phần mềm & Công cụ AI">Phần mềm &amp; Công cụ AI</option>
                            <option value="Tiếp khách / Đối tác">Tiếp khách / Đối tác</option>
                            <option value="Công tác phí">Công tác phí</option>
                          </select>
                        </div>
                        <div>
                          <label className="field-label">Số tiền đề xuất (VNĐ) *</label>
                          <input
                            className="input tabular"
                            value={finAmount}
                            onChange={(e) => setFinAmount(e.target.value)}
                            placeholder="VD: 3.500.000"
                          />
                        </div>
                      </div>
                      <div className="m3-chips">
                        {(['Chi 1 lần', 'Chi nhiều lần'] as const).map((m) => (
                          <button key={m} type="button" className={`m3-chip ${finPayMode === m ? 'active' : ''}`} style={{ height: 28, fontSize: 12 }} onClick={() => setFinPayMode(m)}>
                            {m}
                          </button>
                        ))}
                      </div>
                    </>
                  )}

                  <div>
                    <label className="field-label">
                      {formType === 'Thanh toán / Tạm ứng' ? 'Thời hạn thanh toán *' : 'Ngày / khung giờ áp dụng *'}
                    </label>
                    <input
                      className="input"
                      value={formDateRange}
                      onChange={(e) => setFormDateRange(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label className="field-label">Lý do / Mô tả chi tiết *</label>
                    <textarea
                      className="textarea"
                      rows={3}
                      required
                      value={formReason}
                      onChange={(e) => setFormReason(e.target.value)}
                      placeholder="Nêu ngắn gọn ngữ cảnh để người duyệt nắm rõ và xử lý nhanh..."
                    />
                  </div>
              </>
            </form>

            {/* Right Live Context & Pre-Submit Checklist */}
            <aside className="req-composer-rail">
              <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, fontWeight: 700, color: 'var(--text-strong)' }}>
                  <UserCheck size={14} style={{ color: 'var(--brand-primary-fg)' }} /> Người xử lý &amp; SLA
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-primary)', lineHeight: 1.5 }}>
                  <strong>Người duyệt:</strong> {activeTemplate.approver}
                </div>
                <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  <strong>Cam kết SLA:</strong> {activeTemplate.sla}
                </div>
                {formType === 'Nghỉ phép' && (
                  <div style={{ fontSize: 12.5, color: 'var(--ikame-orange)', fontWeight: 600, paddingTop: 6, borderTop: '1px solid var(--border-subtle)' }}>
                    Quỹ phép hiện có: {String(lb.annualRemaining).replace('.', ',')} / {lb.annualTotal} ngày
                  </div>
                )}
              </div>

              <div className="ux-tonal-box" style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 12, fontWeight: 700, color: 'var(--text-strong)' }}>
                  <span>Kiểm tra trước khi gửi</span>
                  <span className="tabular" style={{ color: canSubmit ? 'var(--success-fg)' : 'var(--text-tertiary)' }}>
                    {checkedCount}/{checklistItems.length}
                  </span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {checklistItems.map((item) => (
                    <div key={item.label} style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: item.ok ? 'var(--text-strong)' : 'var(--text-tertiary)' }}>
                      <span
                        style={{
                          width: 17,
                          height: 17,
                          borderRadius: 99,
                          background: item.ok ? 'var(--success-bg)' : 'var(--bg-surface)',
                          border: item.ok ? '1px solid transparent' : '1px solid var(--border-primary)',
                          color: item.ok ? 'var(--success-fg)' : 'var(--text-tertiary)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                        }}
                      >
                        {item.ok && <Check size={10.5} />}
                      </span>
                      <span>{item.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </Modal>
    </div>
  );
};
