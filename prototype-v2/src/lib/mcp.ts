import {
  AiActionProposal,
  AiMessage,
  EventItem,
  FeedPost,
  KnowledgeDoc,
  LensKey,
  McpServerStatus,
  ObjectiveItem,
  PersonProfile,
  TodayActionItem,
  WorkRequest,
} from '../types';

export const INITIAL_MCP_SERVERS: McpServerStatus[] = [
  {
    id: 'hris',
    name: 'HRIS',
    owner: 'P&OD',
    status: 'connected',
    readTools: ['Hồ sơ nhân sự', 'Thông báo cần xác nhận', 'Giấy tờ hồ sơ'],
    writeTools: ['Xác nhận chính sách'],
    latencyMs: 112,
  },
  {
    id: 'icheck',
    name: 'iCheck',
    owner: 'BM',
    status: 'connected',
    readTools: ['Trạng thái chấm công', 'Quỹ phép năm'],
    writeTools: ['Xin nghỉ phép', 'Đăng ký WFH', 'Bổ sung chấm công', 'Đi muộn / Về sớm'],
    latencyMs: 94,
  },
  {
    id: 'igoal',
    name: 'iGoal',
    owner: 'BM',
    status: 'connected',
    readTools: ['Mục tiêu EKS cá nhân'],
    writeTools: ['Check-in tiến độ'],
    latencyMs: 128,
  },
  {
    id: 'iwiki',
    name: 'iWiki',
    owner: 'BM',
    status: 'connected',
    readTools: ['Tra cứu tài liệu'],
    writeTools: ['Lưu nháp bài viết'],
    latencyMs: 85,
  },
  {
    id: 'itplatform',
    name: 'ITPlatform',
    owner: 'IT & Vận hành',
    status: 'connected',
    readTools: ['Danh mục hỗ trợ IT'],
    writeTools: ['Tạo ticket hỗ trợ'],
    latencyMs: 141,
  },
  {
    id: 'asana',
    name: 'Asana',
    owner: 'Vận hành dự án',
    status: 'connected',
    readTools: ['Đầu việc cá nhân'],
    writeTools: [],
    latencyMs: 196,
  },
  {
    id: 'gcal',
    name: 'Google Calendar',
    owner: 'IT & Vận hành',
    status: 'connected',
    readTools: ['Lịch họp', 'Tìm phòng trống'],
    writeTools: ['Đặt phòng họp'],
    latencyMs: 164,
  },
];

export function routeAiPrompt(params: {
  prompt: string;
  lens: LensKey;
  person: PersonProfile;
  todayItems: TodayActionItem[];
  servers: McpServerStatus[];
  posts: FeedPost[];
  events: EventItem[];
  objectives: ObjectiveItem[];
  requests: WorkRequest[];
  teamMembers: PersonProfile[];
  knowledgeDocs: KnowledgeDoc[];
}): AiMessage {
  const {
    prompt,
    lens,
    person,
    todayItems,
    servers,
    posts,
    events,
    objectives,
    requests,
    teamMembers,
    knowledgeDocs,
  } = params;
  const q = prompt.normalize('NFC').toLowerCase().trim();
  const id = `ai-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
  const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
  const firstName = person.name.split(' ').slice(-1)[0];

  const serverStatus = (serverId: string) => servers.find((s) => s.id === serverId);

  // 1. Distinguish Policy / Knowledge Question vs Action Request
  const isPolicyQuestion =
    (q.includes('chính sách') ||
      q.includes('quy định') ||
      q.includes('bảo hiểm') ||
      q.includes('phúc lợi') ||
      q.includes('checkpoint') ||
      q.includes('bao nhiêu ngày') ||
      q.includes('thế nào') ||
      q.includes('như thế nào') ||
      q.includes('cách tính') ||
      q.includes('hướng dẫn') ||
      q.includes('được nghỉ')) &&
    !q.includes('tạo đơn') &&
    !q.includes('gửi đơn') &&
    !q.includes('đăng ký') &&
    !q.includes('xin nghỉ');

  // 2. "Hôm nay tôi cần làm gì?"
  if (
    q.includes('hôm nay') ||
    q.includes('cần làm gì') ||
    q.includes('ưu tiên') ||
    q.includes('việc hôm nay') ||
    q.includes('bản tin sáng')
  ) {
    const degraded = servers.filter((s) => s.status !== 'connected');
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text: `Chào ${firstName}, mình đã rà soát nhanh toàn bộ hệ sinh thái iKame và gom lại **${todayItems.length} việc cần ưu tiên hôm nay** cho bạn:`,
      sources: ['iCom', 'iCheck', 'iGoal', 'Google Calendar'],
      todayItems,
      warningNote:
        degraded.length > 0
          ? `Lưu ý: ${degraded.map((d) => d.name).join(', ')} đang phản hồi chậm — dữ liệu từ nguồn này sẽ tự đồng bộ lại ngay khi ổn định.`
          : undefined,
    };
  }

  // 3. Policy & Knowledge Questions -> Search iWiki
  if (isPolicyQuestion) {
    const iwiki = serverStatus('iwiki');
    if (iwiki?.status === 'offline') {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text: 'Hệ thống **iWiki** đang tạm gián đoạn kết nối nên mình chưa thể trích dẫn chính xác quy định lúc này. Bạn vui lòng thử lại sau ít phút hoặc liên hệ trực tiếp đội ngũ P&OD.',
        sources: ['iWiki · Đang bảo trì'],
        warningNote: 'Kết nối iWiki tạm thời gián đoạn.',
      };
    }

    if (q.includes('bảo hiểm') || q.includes('phúc lợi')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text: `Theo thông báo **Chính sách Phúc lợi & Bảo hiểm sức khoẻ iKame 2027** (P&OD × COM):\n\n• **Hạn mức ngoại trú:** Tăng từ 12 triệu lên **18 triệu đồng/năm**, áp dụng từ 01/01/2027.\n• **Sức khoẻ tinh thần (EAP):** Bổ sung **6 phiên tư vấn miễn phí & bảo mật** mỗi năm.\n• **Người thân trực hệ:** Công ty hỗ trợ **50% phí** khi đăng ký mua thêm cho 01 người thân (đăng ký trước 17:00 ngày 04/12/2026).`,
        sources: ['iCom · Chính sách iKame Care 2027', 'iWiki · Phúc lợi P&OD'],
      };
    }

    if (q.includes('checkpoint')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text: `Quy trình **Performance Checkpoint trên iGoal** diễn ra định kỳ vào **Tháng 6 và Tháng 12** với 5 bước rõ ràng:\n\n• **Bước 1 – 2:** Hoàn tất cập nhật tiến độ My EKS & gửi báo cáo tự đánh giá kèm dẫn chứng từ báo cáo tuần.\n• **Bước 3:** Quản lý trực tiếp đánh giá và trao đổi **1:1 trực tiếp** để thống nhất kết quả.\n• **Bước 4 – 5:** Hội đồng hiệu chỉnh công bằng toàn khối và gửi xác nhận kết quả chính thức.\n\n*Mẹo nhỏ:* Bạn có thể nhờ mình tổng hợp nháp báo cáo tuần hoặc tự đánh giá ngay từ dữ liệu EKS trên iGoal.`,
        sources: ['iWiki · Sổ tay Performance Checkpoint', 'iGoal · Hướng dẫn iKamer'],
      };
    }

    const matchedDoc =
      knowledgeDocs.find((d) =>
        q.includes('phép') || q.includes('nghỉ')
          ? d.id === 'doc-leave'
          : q.includes('wfh') || q.includes('từ xa')
            ? d.id === 'doc-wfh'
            : d.id === 'doc-onboarding'
      ) || knowledgeDocs[0];
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text: `Theo tài liệu **${matchedDoc.title}** trên iWiki (cập nhật ${matchedDoc.updatedAt}):\n\n${matchedDoc.summary}\n\n• ${matchedDoc.content[0]}\n• ${matchedDoc.content[1]}\n\nNếu bạn cần tạo đơn áp dụng ngay, chỉ cần nhắn *"Xin nghỉ phép..."* hoặc *"Đăng ký WFH..."*, mình sẽ điền sẵn bản nháp để bạn kiểm tra trước khi gửi.`,
      sources: [`iWiki · ${matchedDoc.title}`],
    };
  }

  // 4. Leave Balance Inquiry
  if (q.includes('số dư phép') || q.includes('còn bao nhiêu phép') || q.includes('phép năm') || q.includes('quỹ phép')) {
    const icheck = serverStatus('icheck');
    if (icheck?.status === 'offline') {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text: 'Hệ thống **iCheck** đang tạm bảo trì nên chưa lấy được quỹ phép mới nhất. Bạn vui lòng thử lại sau ít phút nhé.',
        sources: ['iCheck · Đang bảo trì'],
        warningNote: 'Kết nối iCheck tạm gián đoạn.',
      };
    }
    const lb = person.leaveBalance;
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text: `Quỹ phép hiện tại của **${person.name}** (cập nhật từ iCheck lúc ${lb.syncedAt}):\n\n• **Phép năm còn lại:** **${lb.annualRemaining} / ${lb.annualTotal} ngày**\n• **Phép năm cũ chuyển sang:** ${lb.carriedOver} ngày\n• **Phép ốm có hưởng lương:** ${lb.sickRemaining} ngày\n• **Phép chế độ / hiếu hỉ:** ${lb.weddingLeave} ngày`,
      sources: ['iCheck · Quỹ phép cá nhân'],
    };
  }

  // 5. Manager-Only Intents
  if (
    q.includes('tình hình team') ||
    q.includes('ai cần chú ý') ||
    q.includes('đơn chờ duyệt') ||
    q.includes('nhắc check-in') ||
    q.includes('okr team')
  ) {
    if (lens !== 'manager' && !person.roleKeys.includes('manager')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text: 'Thông tin tổng hợp đội ngũ và hàng đợi phê duyệt chỉ hiển thị với tài khoản có vai trò **Quản lý trực tiếp** theo phân quyền HRIS.',
        sources: ['HRIS · Phân quyền vai trò'],
      };
    }
    if (q.includes('đơn chờ duyệt')) {
      const pending = requests.filter((r) => r.status === 'Chờ duyệt');
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text:
          pending.length === 0
            ? 'Tuyệt vời! Hiện tại team của bạn **không còn đơn nào chờ duyệt**.'
            : `Team bạn đang có **${pending.length} đề xuất chờ duyệt**:\n\n${pending
                .map((r) => `• **${r.personName}** — ${r.type}: ${r.summary} (${r.dateRange})`)
                .join('\n')}\n\nBạn có thể duyệt nhanh ngay trong mục **Đề xuất của tôi → Cần tôi duyệt** hoặc trên **Trang chủ quản lý**.`,
        sources: ['iCheck · Hàng đợi duyệt', 'ITPlatform'],
      };
    }
    if (q.includes('nhắc check-in')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text: 'Mình đã soạn sẵn lời nhắn nhẹ nhàng gửi tới **Đặng Quốc Minh** (đang chưa kịp cập nhật tiến độ tuần 48 trên iGoal):\n\n*"Chào Minh ơi, chiều nay team mình chốt tiến độ tuần 48 trên iGoal. Minh tranh thủ cập nhật sớm giúp mình trước 16h nhé, nếu có vướng mắc gì cứ nhắn mình gỡ cùng liền nha!"*\n\nBạn có thể sao chép gửi qua Slack hoặc đặt nhanh một buổi trao đổi 15 phút trên Lịch.',
        sources: ['iGoal · Tiến độ team'],
      };
    }
    const activeCount = teamMembers.filter((m) => m.pulse?.activeThisWeek).length;
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text: `**Tóm tắt nhanh nhịp làm việc đội ngũ tuần 48:**\n\n• **Mức độ gắn kết tuần này:** ${activeCount}/${teamMembers.length} thành viên hoạt động tích cực (${Math.round((activeCount / teamMembers.length) * 100)}%)\n• **Cần hỏi thăm sớm:** **Đặng Quốc Minh** chưa cập nhật báo cáo tuần trên iGoal.\n• **Nhân sự mới:** **Phạm Gia Huy** đang ở Ngày 32/60, tiến độ hội nhập tốt và sắp đến lịch review mốc 30 ngày.\n\n*Các tín hiệu này giúp quản lý đồng hành và hỗ trợ kịp thời, không dùng để chấm điểm đánh giá.*`,
      sources: ['HRIS · Đội ngũ', 'iGoal · Báo cáo tuần'],
    };
  }

  // 6. Action Intents -> Interactive Confirmation Card
  const makeProposal = (proposal: Omit<AiActionProposal, 'id' | 'status'>): AiMessage => {
    const matchSrv = servers.find((s) => s.name.toLowerCase() === proposal.server.toLowerCase());
    if (matchSrv?.status === 'offline') {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        text: `Hệ thống **${proposal.server}** đang tạm bảo trì nên chưa thể gửi đơn lúc này. Mình đã giữ lại thông tin nháp để bạn gửi lại sau ít phút.`,
        sources: [`${proposal.server} · Đang bảo trì`],
        warningNote: `Kết nối ${proposal.server} đang tạm gián đoạn.`,
      };
    }
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text: `Mình đã điền sẵn thông tin **${proposal.title}** gửi sang **${proposal.server}**. Bạn kiểm tra hoặc chỉnh nhanh bên dưới rồi bấm **Xác nhận gửi** nhé:`,
      sources: [proposal.server],
      actionProposal: {
        ...proposal,
        id: `prop-${Date.now()}`,
        status: 'pending',
      },
    };
  };

  if (q.includes('nghỉ phép') || q.includes('xin nghỉ')) {
    return makeProposal({
      server: 'iCheck',
      tool: 'Đơn nghỉ phép',
      title: 'Đơn xin nghỉ phép',
      description: `Quỹ phép năm còn lại: ${person.leaveBalance.annualRemaining} ngày. Đơn sẽ gửi trực tiếp tới ${person.managerName} duyệt trên iCheck & Slack.`,
      fields: [
        { key: 'leaveType', label: 'Loại phép', value: 'Nghỉ phép năm (có lương)', type: 'select', options: ['Nghỉ phép năm (có lương)', 'Nghỉ ốm hưởng BHXH', 'Nghỉ không lương'] },
        { key: 'dateRange', label: 'Thời gian nghỉ', value: 'Thứ 6, 28/11/2026 (Cả ngày)', type: 'text' },
        { key: 'reason', label: 'Lý do', value: 'Giải quyết việc cá nhân gia đình', type: 'text' },
      ],
    });
  }

  if (q.includes('wfh') || q.includes('làm việc từ xa') || q.includes('tại nhà')) {
    return makeProposal({
      server: 'iCheck',
      tool: 'Đăng ký WFH',
      title: 'Đăng ký làm việc từ xa (WFH)',
      description: `Đơn WFH sẽ đồng bộ về iCheck và gửi thông báo duyệt tới ${person.managerName}.`,
      fields: [
        { key: 'dateRange', label: 'Ngày làm việc từ xa', value: 'Thứ 2, 30/11/2026', type: 'text' },
        { key: 'reason', label: 'Kế hoạch công việc', value: 'Tập trung hoàn thiện tài liệu sản phẩm & họp trực tuyến cùng team', type: 'text' },
      ],
    });
  }

  if (q.includes('quên chấm công') || q.includes('bổ sung chấm công')) {
    return makeProposal({
      server: 'iCheck',
      tool: 'Giải trình chấm công',
      title: 'Đơn bổ sung chấm công',
      description: 'Gửi xác nhận giờ vào/ra thực tế để đồng bộ vào bảng công tháng trên iCheck.',
      fields: [
        { key: 'dateRange', label: 'Ngày & giờ thực tế', value: '27/11/2026 · Vào lúc 08:25', type: 'text' },
        { key: 'reason', label: 'Lý do', value: 'Quên chấm công khi vào văn phòng buổi sáng', type: 'text' },
      ],
    });
  }

  if (q.includes('đi muộn') || q.includes('về sớm')) {
    return makeProposal({
      server: 'iCheck',
      tool: 'Đi muộn / Về sớm',
      title: 'Đơn xin đi muộn / về sớm',
      description: 'Lưu ý quy định iKame: mỗi đơn đi muộn / về sớm tối đa 2 giờ và cần gửi trước giờ làm.',
      fields: [
        { key: 'dateRange', label: 'Khung giờ đăng ký', value: '28/11/2026 · Vào lúc 09:30 (muộn 60 phút)', type: 'text' },
        { key: 'reason', label: 'Lý do', value: 'Khám sức khoẻ định kỳ buổi sáng', type: 'text' },
      ],
    });
  }

  if (q.includes('phòng họp') || q.includes('đặt phòng') || q.includes('tìm khung giờ') || q.includes('giờ trống')) {
    return makeProposal({
      server: 'Google Calendar',
      tool: 'Đặt phòng họp',
      title: 'Đặt phòng họp & Lịch Google Calendar',
      description: 'Mình đã lọc sẵn các phòng họp đang trống khung giờ gần nhất phù hợp với lịch của bạn.',
      fields: [
        { key: 'room', label: 'Phòng họp trống', value: 'Phòng Sao Hoả — Tầng 5 (8 chỗ)', type: 'select', options: ['Phòng Sao Hoả — Tầng 5 (8 chỗ)', 'Phòng Hải Âu — Tầng 6 (12 chỗ)', 'Focus Booth B2 — Tầng 5 (2 chỗ)', 'Phòng Mặt Trăng — Tầng 4 (6 chỗ)'] },
        { key: 'dateRange', label: 'Khung giờ', value: 'Hôm nay 15:00 – 16:00', type: 'text' },
        { key: 'reason', label: 'Tiêu đề cuộc họp', value: 'Trao đổi tiến độ sản phẩm My iKame', type: 'text' },
      ],
    });
  }

  if (q.includes('báo cáo tuần') || q.includes('weekly report')) {
    const myOkr = objectives.find((o) => o.ownerId === person.id) || objectives[0];
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text: `**Bản nháp Báo cáo Tuần 48 cho ${person.name} (sẵn sàng dán vào iGoal):**\n\n**1. Kết quả nổi bật tuần này**\n• **My iKame:** Hoàn thiện trải nghiệm Trang chủ, luồng Đề xuất hợp nhất, iKame Feed đa định dạng, Sự kiện & Không gian CLB.\n• **Mục tiêu EKS:** *"${myOkr.title}"* hiện đạt **${myOkr.progress}%**.\n\n**2. Kế hoạch tuần tới**\n• Rà soát kịch bản vận hành thực tế cùng team P&OD, COM và ITPlatform trước giai đoạn mở rộng.\n\n**3. Khó khăn / Cần hỗ trợ**\n• Không có vướng mắc lớn.`,
      sources: ['iGoal · My EKS', 'Asana · Công việc tuần 48'],
    };
  }

  if (q.includes('check-in') || q.includes('okr') || q.includes('eks') || q.includes('mục tiêu')) {
    const myOkr = objectives.find((o) => o.ownerId === person.id) || objectives[0];
    return makeProposal({
      server: 'iGoal',
      tool: 'Báo cáo Check-in',
      title: 'Cập nhật Check-in EKS tuần 48',
      description: `Cập nhật tiến độ trực tiếp cho mục tiêu "${myOkr.title}" trên iGoal.`,
      fields: [
        { key: 'objective', label: 'Mục tiêu EKS', value: myOkr.title, type: 'text' },
        { key: 'progress', label: 'Tiến độ cập nhật (%)', value: `${Math.min(100, myOkr.progress + 8)}%`, type: 'text' },
        { key: 'reason', label: 'Tóm tắt kết quả đã làm', value: 'Hoàn thiện các luồng trải nghiệm cốt lõi và lấy góp ý từ đội ngũ nội bộ', type: 'text' },
      ],
    });
  }

  if (q.includes('ticket') || q.includes('request') || q.includes('it') || q.includes('thiết bị') || q.includes('màn hình')) {
    return makeProposal({
      server: 'ITPlatform',
      tool: 'Ticket hỗ trợ IT',
      title: 'Tạo ticket hỗ trợ trên ITPlatform',
      description: 'Yêu cầu sẽ chuyển thẳng tới đội ngũ IT Platform với cam kết xử lý SLA 24 giờ làm việc.',
      fields: [
        { key: 'category', label: 'Loại yêu cầu', value: 'Thiết bị – License', type: 'select', options: ['Thiết bị – License', 'Phần mềm – Dịch vụ', 'Nhân sự & Tài khoản'] },
        { key: 'dateRange', label: 'Mức độ ưu tiên', value: 'Trung bình (SLA 24h)', type: 'text' },
        { key: 'reason', label: 'Mô tả yêu cầu', value: 'Đề xuất hỗ trợ cấp màn hình phụ 27 inch cho vị trí làm việc tầng 5', type: 'text' },
      ],
    });
  }

  if (q.includes('soạn nháp') || q.includes('iwiki') || q.includes('tài liệu')) {
    return makeProposal({
      server: 'iWiki',
      tool: 'Tạo nháp bài viết',
      title: 'Lưu bản nháp tài liệu trên iWiki',
      description: 'Bản nháp sẽ nằm trong mục "Bài viết của tôi" trên iWiki để bạn hoàn thiện trước khi gửi duyệt.',
      fields: [
        { key: 'title', label: 'Tiêu đề bài viết', value: 'Hướng dẫn sử dụng nhanh My iKame cho thành viên mới', type: 'text' },
        { key: 'dateRange', label: 'Space lưu trữ', value: `iWiki / ${person.team}`, type: 'text' },
        { key: 'reason', label: 'Tóm tắt nội dung', value: 'Tổng hợp các thao tác hằng ngày: chấm công iCheck, cập nhật iGoal và tra cứu iWiki.', type: 'text' },
      ],
    });
  }

  if (q.includes('thông báo') || q.includes('xác nhận')) {
    const pendingPosts = posts.filter((p) => p.mandatoryAck && !p.ackedBy[person.id]);
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text:
        pendingPosts.length === 0
          ? 'Tuyệt vời! Bạn đã xác nhận đầy đủ tất cả thông báo bắt buộc từ COM.'
          : `Bạn đang có **${pendingPosts.length} thông báo bắt buộc** cần xác nhận:\n\n${pendingPosts
              .map((p) => `• **${p.title}** (${p.ackOverdue ? 'Đã quá hạn' : `Hạn ${p.ackDeadline}`})`)
              .join('\n')}\n\nBạn có thể mở **iKame Feed** hoặc bấm trực tiếp từ Trang chủ để đọc toàn văn và xác nhận.`,
      sources: ['iCom · Thông báo chính thức'],
    };
  }

  if (q.includes('sự kiện') || q.includes('clb') || q.includes('câu lạc bộ')) {
    const upcoming = events.filter((e) => e.status === 'upcoming' || e.status === 'ongoing');
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      text: `Các sự kiện nổi bật sắp diễn ra tại iKame:\n\n${upcoming
        .slice(0, 3)
        .map((e) => `• **${e.title}** — ${e.dateLabel} (${e.format} · ${e.location})`)
        .join('\n')}\n\nBạn có thể đăng ký 1 chạm và thêm vào Google Calendar ngay tại mục **iCom → Sự kiện**.`,
      sources: ['iCom · Sự kiện', 'Google Calendar'],
    };
  }

  // Helpful natural fallback
  return {
    id,
    role: 'assistant',
    timestamp: nowStr,
    text: `Mình đã nhận câu hỏi *"${prompt}"*. Bạn có thể trò chuyện tự nhiên với mình về những việc sau tại iKame:\n\n• **Tóm tắt ngày làm việc:** Tổng hợp việc cần làm, lịch họp và thông báo cần xác nhận\n• **Tạo đơn & thao tác nhanh:** Xin nghỉ phép, đăng ký WFH, đi muộn/về sớm (iCheck), đặt phòng họp (Google Calendar), tạo ticket IT (ITPlatform)\n• **Mục tiêu & Báo cáo:** Viết nháp báo cáo tuần, check-in tiến độ EKS (iGoal)\n• **Tra cứu nội bộ:** Hỏi quy định phép năm, bảo hiểm iKame Care, quy trình Checkpoint từ iWiki`,
    sources: ['Trợ lý AI My iKame'],
  };
}
