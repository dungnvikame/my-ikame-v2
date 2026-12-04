import {
  AiActionProposal,
  AiMessage,
  AiMultiStepItem,
  AiThinkingStep,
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
import { IKAME_MEETING_ROOMS, formatRoomOption } from './meetingRooms';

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

/**
 * Generates human-readable live progress steps shown while the assistant is querying internal systems.
 */
export function buildThinkingPreview(prompt: string): { label: string; source: string }[] {
  const q = prompt.normalize('NFC').toLowerCase().trim();
  if (
    q.includes('ikamehow') ||
    q.includes('giá trị cốt lõi') ||
    q.includes('ngọn lửa chung') ||
    q.includes('nghĩ lớn') ||
    q.includes('sáng tạo – cải tiến') ||
    q.includes('trao quyền – tự chủ') ||
    q.includes('tôn trọng') ||
    q.includes('khát khao nâng tầm')
  ) {
    return [
      { label: 'Tra cứu Bộ 6 Giá trị cốt lõi & khung đánh giá iKameHOW trên iWiki…', source: 'iWiki · P&OD' },
      { label: 'Đối chiếu tiêu chí Checkpoint & Feedback 360 trên iGoal…', source: 'iGoal' },
    ];
  }
  if (
    q.includes('60 ngày') ||
    q.includes('thành viên mới') ||
    q.includes('nhân sự mới') ||
    q.includes('newbie') ||
    q.includes('onboarding') ||
    q.includes('hội nhập')
  ) {
    return [
      { label: 'Đọc Cẩm nang Newbie & Lộ trình hội nhập 60 ngày trên iWiki…', source: 'iWiki · My iKame' },
      { label: 'Kiểm tra khoá Orientation 4 phần & lịch iKame Unlocked…', source: 'P&OD · iNews' },
    ];
  }
  if (q.includes('learning pioneer') || q.includes('học phí') || q.includes('learn & share') || q.includes('đào tạo')) {
    return [
      { label: 'Tra cứu Chính sách Đào tạo & Learning Pioneer 2026 trên iWiki…', source: 'iWiki · L&D' },
      { label: 'Kiểm tra lịch chuỗi Learn & Share trên iNews…', source: 'iNews' },
    ];
  }
  if (q.includes('peak view') || q.includes('peakview') || q.includes('4 tầng')) {
    return [
      { label: 'Đọc Sổ tay văn phòng Peak View (Tầng 9, 10, 19, 20) trên iWiki…', source: 'iWiki · My iKame' },
    ];
  }
  if (q.includes('nghỉ phép') || q.includes('xin nghỉ')) {
    return [
      { label: 'Kiểm tra quỹ phép năm trên iCheck…', source: 'iCheck' },
      { label: 'Đối chiếu lịch họp trùng trên Google Calendar…', source: 'Google Calendar' },
    ];
  }
  if (q.includes('phòng họp') || q.includes('đặt phòng')) {
    return [
      { label: 'Quét lịch trống 8 phòng họp Peak View (Tầng 9, 10, 19, 20)…', source: 'Google Calendar' },
      { label: 'Khớp khung giờ trống theo lịch cá nhân…', source: 'Google Calendar' },
    ];
  }
  if (q.includes('báo cáo tuần') || q.includes('check-in') || q.includes('eks') || q.includes('okr')) {
    return [
      { label: 'Đọc tiến độ My EKS kỳ H2/2026 trên iGoal…', source: 'iGoal' },
      { label: 'Tổng hợp đầu việc hoàn thành trong tuần…', source: 'Asana' },
    ];
  }
  if (q.includes('hôm nay') || q.includes('cần làm gì') || q.includes('ưu tiên')) {
    return [
      { label: 'Rà soát thông báo bắt buộc & chấm công iCheck…', source: 'iNews · iCheck' },
      { label: 'Tổng hợp mục tiêu iGoal & lịch họp hôm nay…', source: 'iGoal · Calendar' },
    ];
  }
  if (q.includes('đi muộn') || q.includes('về sớm') || q.includes('wfh') || q.includes('quên chấm công') || q.includes('thiếu công')) {
    return [
      { label: 'Kiểm tra bảng công & hạn mức trên iCheck…', source: 'iCheck' },
      { label: 'Đối chiếu quy định chấm công iKame…', source: 'iWiki' },
    ];
  }
  if (q.includes('ticket') || q.includes('thiết bị') || q.includes('màn hình')) {
    return [
      { label: 'Kiểm tra danh mục hỗ trợ & SLA trên ITPlatform…', source: 'ITPlatform' },
    ];
  }
  return [
    { label: 'Tra cứu tài liệu nội bộ theo quyền đọc trên iWiki…', source: 'iWiki' },
  ];
}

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

  // 0. Absence / Meeting Notice Draft (triggered from Leave conflict alert or compound prompt)
  if (q.includes('tin xin vắng') || q.includes('báo vắng') || q.includes('nhắn nhóm họp')) {
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: '0,9 giây',
      steps: [
        { id: 'st-cal', label: 'Đọc chi tiết cuộc họp Review My iKame v2 (14:00–15:00)', source: 'Google Calendar', status: 'done' },
        { id: 'st-draft', label: 'Soạn tin xin vắng gọn gàng theo văn phong iKame', source: 'Trợ lý AI', status: 'done' },
      ],
      text: `Mình đã soạn sẵn tin nhắn báo vắng gửi nhóm họp **Review My iKame v2 (14:00–15:00)** — bạn có thể sao chép gửi ngay qua Slack:\n\n*"Chào cả nhà, chiều nay mình có việc gia đình đột xuất nên đã gửi đơn xin nghỉ nửa ngày chiều. Phần cập nhật giao diện Trang chủ & bộ lọc mình đã đẩy sẵn trên link demo, nhờ anh Long và Khánh Linh review giúp; nếu có góp ý gì mọi người note lại để sáng mai mình xử lý liền nhé. Cảm ơn team!"*`,
      sources: ['Google Calendar · Review My iKame v2'],
    };
  }

  // 1. Distinguish Policy / Knowledge Question vs Action Request
  const isCoreValueOrHowQuestion =
    q.includes('ikamehow') ||
    q.includes('giá trị cốt lõi') ||
    q.includes('ngọn lửa chung') ||
    q.includes('on fire together') ||
    q.includes('nghĩ lớn') ||
    q.includes('think big') ||
    q.includes('sáng tạo – cải tiến') ||
    q.includes('sáng tạo - cải tiến') ||
    q.includes('trao quyền – tự chủ') ||
    q.includes('trao quyền - tự chủ') ||
    q.includes('autonomy') ||
    (q.includes('tôn trọng') && q.includes('giá trị')) ||
    q.includes('khát khao nâng tầm') ||
    q.includes('level-up');

  const isOnboardingQuestion =
    q.includes('60 ngày') ||
    q.includes('thành viên mới') ||
    q.includes('nhân sự mới') ||
    q.includes('newbie') ||
    q.includes('onboarding') ||
    q.includes('hội nhập') ||
    q.includes('tuần đầu');

  const isPeakViewGuideQuestion =
    (q.includes('peak view') || q.includes('peakview') || q.includes('tiện ích văn phòng') || q.includes('4 tầng')) &&
    !q.includes('đặt phòng');

  const isPolicyQuestion =
    (isCoreValueOrHowQuestion ||
      isOnboardingQuestion ||
      isPeakViewGuideQuestion ||
      q.includes('chính sách') ||
      q.includes('quy định') ||
      q.includes('bảo hiểm') ||
      q.includes('phúc lợi') ||
      q.includes('checkpoint') ||
      q.includes('feedback 360') ||
      q.includes('tự đánh giá') ||
      q.includes('tailscale') ||
      q.includes('anydesk') ||
      q.includes('vpn') ||
      q.includes('đào tạo') ||
      q.includes('learn & share') ||
      q.includes('learning pioneer') ||
      q.includes('học phí') ||
      q.includes('thanh toán') ||
      q.includes('ifinance') ||
      q.includes('bao nhiêu ngày') ||
      q.includes('thế nào') ||
      q.includes('như thế nào') ||
      q.includes('ra sao') ||
      q.includes('cách tính') ||
      q.includes('hướng dẫn') ||
      q.includes('được nghỉ')) &&
    !q.includes('tạo đơn') &&
    !q.includes('gửi đơn') &&
    !q.includes('đăng ký') &&
    !q.includes('xin nghỉ');

  // 2. "Hôm nay tôi cần làm gì?" (avoid hijacking Newbie / Onboarding questions!)
  if (
    !isOnboardingQuestion &&
    (q.includes('hôm nay') ||
      q.includes('cần làm gì') ||
      q.includes('ưu tiên') ||
      q.includes('việc hôm nay') ||
      q.includes('bản tin sáng'))
  ) {
    const degraded = servers.filter((s) => s.status !== 'connected');
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: '1,2 giây',
      steps: [
        { id: 'st-com', label: 'Kiểm tra thông báo bắt buộc & tin mới từ iNews', source: 'iNews', status: 'done' },
        { id: 'st-ic', label: 'Đọc trạng thái chấm công & mục tiêu iGoal tuần 48', source: 'iCheck · iGoal', status: 'done' },
        { id: 'st-rank', label: `Xếp hạng ${todayItems.length} việc ưu tiên nhất trong ngày`, source: 'My iKame', status: 'done' },
      ],
      text: `Chào ${firstName}, mình đã rà soát nhanh toàn bộ hệ sinh thái iKame và gom lại **${todayItems.length} việc cần ưu tiên hôm nay** cho bạn:`,
      sources: ['iNews', 'iCheck', 'iGoal', 'Google Calendar'],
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
        durationLabel: '0,6 giây',
        steps: [{ id: 'st-err', label: 'Không thể kết nối iWiki lúc này', source: 'iWiki', status: 'warning' }],
        text: 'Hệ thống **iWiki** đang tạm gián đoạn kết nối nên mình chưa thể trích dẫn chính xác quy định lúc này. Bạn vui lòng thử lại sau ít phút hoặc liên hệ trực tiếp đội ngũ P&OD.',
        sources: ['iWiki · Đang bảo trì'],
        warningNote: 'Kết nối iWiki tạm thời gián đoạn.',
      };
    }

    if (isCoreValueOrHowQuestion) {
      // Specific per-Core-Value detailed breakdown for all 6 values
      const valueGuides: {
        match: boolean;
        vi: string;
        en: string;
        room: string;
        essence: string;
        behaviors: string[];
        tip: string;
      }[] = [
        {
          match: q.includes('ngọn lửa chung') || q.includes('on fire together'),
          vi: 'Ngọn lửa chung',
          en: 'On Fire Together',
          room: 'Phòng họp Passion · Tầng 10',
          essence:
            'Tinh thần đặt mục tiêu chung của team & công ty lên trên cái tôi cá nhân, chủ động tiếp sức cho đồng đội và hành động quyết liệt tới cùng.',
          behaviors: [
            '**Đồng lòng khi có việc khó:** Chủ động hỗ trợ chéo giữa các nhóm (Product, Tech, Art, UA, P&OD) khi sản phẩm gặp mốc gấp thay vì tách biệt phần việc.',
            '**Truyền năng lượng tích cực:** Ghi nhận đóng góp của đồng đội (qua Kudos trên iNews, Feedback 360), giữ tinh thần xây dựng ngay cả khi đối mặt áp lực.',
            '**Cam kết tới kết quả cuối:** Không chỉ dừng ở "xong phần mình", mà theo sát để mục tiêu chung của team thực sự về đích.',
          ],
          tip: 'Trong kỳ Checkpoint trên iGoal, bạn hãy trích dẫn 1–2 tình huống cụ thể bạn đã phối hợp liên phòng ban hoặc hỗ trợ đồng đội tháo gỡ nút thắt chung.',
        },
        {
          match: q.includes('nghĩ lớn') || q.includes('think big'),
          vi: 'Nghĩ lớn',
          en: 'Think Big',
          room: 'Phòng họp Think Big · Tầng 10',
          essence:
            'Lấy cảm hứng từ những mục tiêu lớn đầy thách thức (BHAGs), chủ động đặt tiêu chuẩn cao hơn vùng an toàn và dám thử sai có học hỏi.',
          behaviors: [
            '**Đặt mục tiêu vượt ngưỡng an toàn:** Khi thiết lập My EKS kỳ 6 tháng, dám nhận bài toán có tác động lớn tới người dùng toàn cầu thay vì chỉ chọn mục tiêu dễ đạt.',
            '**Dám đề xuất giải pháp mới:** Nhìn bài toán ở quy mô hệ thống và dài hạn, sẵn sàng thử nghiệm nhanh, đo lường bằng dữ liệu và rút kinh nghiệm thẳng thắn.',
            '**Không chấp nhận mức "vừa đủ":** Liên tục nâng chuẩn chất lượng sản phẩm để đạt tiêu chuẩn cạnh tranh quốc tế.',
          ],
          tip: 'Khi tự đánh giá iKameHOW, hãy nêu rõ một mục tiêu đầy thách thức bạn đã dám nhận, cách bạn đo lường rủi ro và bài học rút ra dù thành công hay chưa trọn vẹn.',
        },
        {
          match: q.includes('sáng tạo') || q.includes('cải tiến') || q.includes('innovation'),
          vi: 'Sáng tạo – Cải tiến',
          en: 'Innovation',
          room: 'Phòng họp Innovation · Tầng 19',
          essence:
            'Đổi mới liên tục từ những cải tiến nhỏ mỗi ngày đến các ý tưởng đột phá, ứng dụng công nghệ và AI để tạo lợi thế cạnh tranh bền vững.',
          behaviors: [
            '**Tối ưu cách làm hiện tại:** Chủ động phát hiện điểm nghẽn lặp đi lặp lại trong quy trình và đề xuất giải pháp rút ngắn thời gian / nâng chất lượng.',
            '**Ứng dụng AI thực chiến:** Tận dụng công cụ AI, tự động hoá hoặc chia sẻ sáng kiến mới trong chuỗi Learn & Share và AI & Vibe Coding Guild.',
            '**Tạo trải nghiệm khác biệt:** Luôn đặt câu hỏi *"Có cách nào làm tốt hơn và thú vị hơn cho người dùng không?"* trước khi chốt phương án.',
          ],
          tip: 'Ghi lại số liệu trước – sau khi cải tiến (ví dụ: giảm thời gian xử lý, tăng hiệu suất hoặc chất lượng trải nghiệm) để minh chứng thuyết phục trong iKameHOW.',
        },
        {
          match: q.includes('trao quyền') || q.includes('tự chủ') || q.includes('autonomy'),
          vi: 'Trao quyền – Tự chủ',
          en: 'Autonomy',
          room: 'Autonomy Space · Tầng 9',
          essence:
            'Chủ động làm chủ công việc từ đầu đến cuối (ownership), tự tìm kiếm nguồn lực giải quyết vấn đề và minh bạch tiến độ mà không cần nhắc nhở.',
          behaviors: [
            '**Làm chủ mục tiêu cá nhân:** Tự theo dõi My EKS, chủ động cập nhật Báo cáo Check-in đúng hạn trên iGoal và báo sớm rủi ro kèm phương án đề xuất.',
            '**Chủ động tìm lời giải:** Trước khi đẩy vấn đề lên quản lý, đã tự tra cứu iWiki, trao đổi các bên liên quan và chuẩn bị sẵn 2–3 lựa chọn.',
            '**Trao quyền đi kèm trách nhiệm:** Nếu ở vai trò lead/quản lý, biết giao quyền rõ ràng, tin tưởng đồng đội và chỉ can thiệp gỡ vướng đúng lúc.',
          ],
          tip: 'Minh chứng mạnh nhất cho Tự chủ là chuỗi Check-in đều đặn trên iGoal và các đầu việc bạn tự dẫn dắt trọn vẹn từ phát hiện vấn đề đến bàn giao.',
        },
        {
          match: q.includes('tôn trọng') || q.includes('respect'),
          vi: 'Tôn trọng',
          en: 'Respect',
          room: 'Recognition Booth · Tầng 9',
          essence:
            'Xem con người là tài sản quý giá nhất — lắng nghe đa chiều, phản hồi thẳng thắn trên tinh thần xây dựng và tôn trọng thời gian, cam kết của đồng đội.',
          behaviors: [
            '**Phản hồi văn minh theo mẫu EARN:** Góp ý thẳng vào hành động và tác động thực tế trong Feedback 360 & 1:1, tuyệt đối không công kích cá nhân.',
            '**Tôn trọng cam kết & thời gian chung:** Đúng giờ họp, chuẩn bị kỹ agenda, phản hồi rõ ràng và giữ đúng deadline đã hẹn với đồng đội.',
            '**Lắng nghe & ghi nhận công bằng:** Trân trọng ý tưởng khác biệt từ cả thành viên mới lẫn senior, kịp thời cảm ơn những đóng góp thầm lặng.',
          ],
          tip: 'Chất lượng những góp ý bạn viết cho đồng đội trong kỳ Feedback 360 ẩn danh (theo cấu trúc EARN) cũng là biểu hiện rất rõ của giá trị Tôn trọng.',
        },
        {
          match: q.includes('nâng tầm') || q.includes('level-up') || q.includes('grow everyday'),
          vi: 'Khát khao Nâng tầm',
          en: 'Level-up · Grow Everyday',
          room: 'Level Up & Grow Everyday · Tầng 20',
          essence:
            'Không dừng lại ở vùng an toàn hiện tại — mỗi ngày học thêm một kỹ năng mới, nâng chuẩn năng lực bản thân và chia sẻ để cả đội ngũ cùng lớn lên.',
          behaviors: [
            '**Chủ động học hỏi theo IDP:** Xây dựng kế hoạch phát triển cá nhân, tận dụng chính sách tài trợ 30%–100% học phí hoặc tham gia Learn & Share Làm chủ AI.',
            '**Biến phản hồi thành bước tiến:** Tiếp thu góp ý sau mỗi kỳ Checkpoint / 1:1 và chứng minh sự tiến bộ rõ rệt ở chu kỳ tiếp theo.',
            '**Lan toả tri thức (Grow Your Team):** Đóng góp bài viết chuẩn lên iWiki, làm Buddy/Mentor hoặc tích điểm chương trình Learning Pioneer 2026.',
          ],
          tip: 'Đừng quên gắn các chứng chỉ, bài chia sẻ nội bộ hoặc tiến độ nhóm mục tiêu **Grow Yourself** trên iGoal làm minh chứng cho giá trị này.',
        },
      ];

      const specificValue = valueGuides.find((v) => v.match);
      if (specificValue) {
        return {
          id,
          role: 'assistant',
          timestamp: nowStr,
          durationLabel: '0,9 giây',
          steps: [
            { id: 'st-cv1', label: `Tra cứu tiêu chí "${specificValue.vi}" trong khung iKameHOW trên iWiki`, source: 'iWiki · P&OD', detail: 'Khớp 98%', status: 'done' },
            { id: 'st-cv2', label: 'Đối chiếu cách chấm 30% iKameHOW trong Performance Checkpoint', source: 'iGoal · Checkpoint', status: 'done' },
          ],
          text: `Giá trị **${specificValue.vi} (${specificValue.en})** trong khung đánh giá **iKameHOW (chiếm 30% Rating Checkpoint)**:\n\n**Tinh thần cốt lõi:** ${specificValue.essence}\n\n**Biểu hiện cụ thể được ghi nhận (mức 3–5 sao):**\n• ${specificValue.behaviors[0]}\n• ${specificValue.behaviors[1]}\n• ${specificValue.behaviors[2]}\n\n**Gợi ý chuẩn bị minh chứng:** ${specificValue.tip}\n\n*Góc văn hoá Peak View: Giá trị này cũng là tên gọi của **${specificValue.room}**.*`,
          sources: ['iWiki · 6 Giá trị cốt lõi & iKameHOW', 'iGoal · Cẩm nang Performance Checkpoint'],
          clarification: {
            question: 'Bạn muốn xem tiếp nội dung nào liên quan đến iKameHOW?',
            options: [
              { label: 'Tổng quan cả 6 Giá trị trong iKameHOW', sub: 'Công thức 70% WHAT / 30% HOW', prompt: '6 Giá trị cốt lõi của iKame được áp dụng trong đánh giá iKameHOW thế nào?' },
              { label: 'Quy trình Checkpoint 5 bước & EARN', sub: 'Cách viết tự đánh giá & Feedback 360', prompt: 'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360' },
              { label: `Đặt phòng họp Peak View`, sub: specificValue.room, prompt: 'Đặt phòng họp chiều nay lúc 15:00' },
            ],
          },
        };
      }

      // Overview of ALL 6 Core Values in iKameHOW
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '1,0 giây',
        steps: [
          { id: 'st-how1', label: 'Tra cứu tài liệu "6 Giá trị cốt lõi & Khung đánh giá iKameHOW" trên iWiki', source: 'iWiki · P&OD', detail: 'Khớp 99%', status: 'done' },
          { id: 'st-how2', label: 'Đối chiếu quy định Rating 70/30 của Performance Checkpoint trên iGoal', source: 'iGoal', status: 'done' },
        ],
        text: `Trong hệ thống đánh giá **Performance Checkpoint** (2 kỳ/năm vào **tháng 6 & tháng 12** trên iGoal), **6 Giá trị cốt lõi** được đánh giá trực tiếp qua trụ cột **iKameHOW**:\n\n• **Tỷ trọng minh bạch:** Rating tổng (1–5 sao) = **70% iKameWHAT** *(kết quả & tác động thực tế từ My EKS)* + **30% iKameHOW** *(cách làm việc theo 6 Giá trị cốt lõi)*.\n• **Ngưỡng bắt buộc cho mức xuất sắc:** Để đạt mức **4–5 sao**, iKamer bắt buộc đạt \`iKameHOW ≥ 3\` — khẳng định văn hoá *"làm đúng cách quan trọng không kém kết quả"*.\n• **6 Giá trị được soi chiếu qua hành vi thực tế:**\n  1. **Ngọn lửa chung** *(On Fire Together)* — Đồng lòng vì mục tiêu chung, chủ động tiếp sức đồng đội.\n  2. **Nghĩ lớn** *(Think Big)* — Dám đặt mục tiêu thách thức (BHAGs), bước ra khỏi vùng an toàn.\n  3. **Sáng tạo – Cải tiến** *(Innovation)* — Đổi mới mỗi ngày, ứng dụng AI & tối ưu trải nghiệm.\n  4. **Trao quyền – Tự chủ** *(Autonomy)* — Làm chủ công việc trọn vẹn, chủ động tìm lời giải.\n  5. **Tôn trọng** *(Respect)* — Lắng nghe đa chiều, góp ý văn minh theo mẫu EARN.\n  6. **Khát khao Nâng tầm** *(Level-up)* — Học hỏi không ngừng theo tinh thần *Grow Yourself – Grow Your Team – Grow iKame*.\n\n• **Cách đánh giá khách quan:** Kết hợp giữa **Tự đánh giá** (có AI Nhận xét), **Feedback 360 ẩn danh (mẫu EARN)** từ đồng đội và **Đối thoại 1:1 với Quản lý**.\n• **Đầu mối P&OD:** Đỗ Ngọc Anh (\`anhdn@ikameglobal.com\`).`,
        sources: ['iWiki · 6 Giá trị cốt lõi & iKameHOW', 'iWiki · Cẩm nang Performance Checkpoint'],
        clarification: {
          question: 'Bạn muốn đi sâu vào giá trị nào hoặc xem quy trình Checkpoint?',
          options: [
            { label: 'Ngọn lửa chung (On Fire Together)', sub: 'Biểu hiện & cách ghi minh chứng', prompt: 'Giá trị "Ngọn lửa chung" (On Fire Together) thể hiện thế nào trong đánh giá iKameHOW?' },
            { label: 'Trao quyền – Tự chủ (Autonomy)', sub: 'Biểu hiện & cách ghi minh chứng', prompt: 'Giá trị "Trao quyền – Tự chủ" (Autonomy) thể hiện thế nào trong đánh giá iKameHOW?' },
            { label: 'Quy trình Checkpoint 5 bước & EARN', sub: 'Chuẩn bị tự đánh giá cuối kỳ', prompt: 'Hướng dẫn tôi thực hiện Tự đánh giá và Feedback 360' },
          ],
        },
      };
    }

    if (isOnboardingQuestion) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '1,0 giây',
        steps: [
          { id: 'st-onb1', label: 'Đọc "Checklist Newbie 4 bước & Lộ trình 60 ngày" trên iWiki', source: 'iWiki · My iKame', detail: 'Khớp 99%', status: 'done' },
          { id: 'st-onb2', label: 'Kiểm tra khoá Orientation 4 phần & lịch kết nối iKame Unlocked', source: 'P&OD · iNews', status: 'done' },
        ],
        text: `Thành viên mới gia nhập iKame sẽ đi qua **Lộ trình Hội nhập 60 ngày gồm 4 cột mốc rõ ràng** (luôn có **Buddy** & Quản lý trực tiếp đồng hành):\n\n• **Mốc 1 · Tuần 1 (Kết nối team & công ty):** Kích hoạt tài khoản **Platform SSO**, làm quen đồng đội & Buddy, cài đặt công cụ chuẩn (iCheck, Slack, FortiClient VPN) và hoàn thành **khoá Orientation 4 phần + Quiz** *(Công ty · Đãi ngộ · Quy trình/Chính sách · Văn hoá)*.\n• **Mốc 2 · Ngày 15 – 30 (Kết nối công việc & công cụ):** Thiết lập mục tiêu **My EKS Onboarding** trên iGoal, tra cứu kho tài liệu **iWiki** của phòng ban và tham gia buổi giao lưu **iKame Unlocked** cùng đại gia đình iKame tại sân khấu tầng 9 Peak View.\n• **Mốc 3 · Ngày 31 – 45 (Thể hiện năng lực qua kết quả cụ thể):** Chủ động triển khai đầu việc thực tế, thực hiện Check-in tiến độ với Quản lý và nhận phản hồi sớm để điều chỉnh kịp thời.\n• **Mốc 4 · Ngày 46 – 60 (Hoà nhập & Review thử việc):** Tổng kết kết quả 60 ngày theo khung **iKameWHAT & iKameHOW**, đối thoại 1:1 cùng Quản lý và chính thức bước vào hành trình phát triển tự chủ.\n\n*Lưu ý nhỏ: Trong thời gian thử việc, bạn vẫn được hưởng trợ cấp ăn trưa **1.000.000đ/tháng**, tối đa **2 ngày phép** và **50%** chi phí Company Trip.*`,
        sources: ['iWiki · Checklist Newbie 4 bước & Orientation', 'My iKame · Hành trình 60 ngày'],
        clarification: {
          question: 'Bạn muốn xem thêm hướng dẫn nào cho thành viên mới?',
          options: [
            { label: 'Không gian 4 tầng & 8 phòng họp Peak View', sub: 'Tầng 9, 10, 19, 20 · 36 Hoàng Cầu', prompt: 'Hướng dẫn không gian văn phòng Peak View 4 tầng và 8 phòng họp' },
            { label: '6 Giá trị cốt lõi trong iKameHOW', sub: 'Nền tảng văn hoá người iKame', prompt: '6 Giá trị cốt lõi của iKame được áp dụng trong đánh giá iKameHOW thế nào?' },
            { label: 'Chính sách bảo mật IT & VPN', sub: 'FortiClient VPN, 2FA & an toàn AI', prompt: 'Công ty có cho phép sử dụng Tailscale hoặc AnyDesk không?' },
          ],
        },
      };
    }

    if (isPeakViewGuideQuestion) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,8 giây',
        steps: [
          { id: 'st-pv', label: 'Tra cứu "Sổ tay văn phòng Peak View (Tầng 9, 10, 19, 20)" trên iWiki', source: 'iWiki · My iKame', status: 'done' },
        ],
        text: `Hướng dẫn nhanh ngôi nhà chung **Peak View (36 Hoàng Cầu, Đống Đa, Hà Nội)** gồm **4 tầng & 8 phòng họp** mang tên các giá trị văn hoá iKame:\n\n• **Tầng 9 (Nhịp đập cộng đồng):** Sân khấu iKame (tổ chức Mentor’s Day, iKame Connect, iKame Unlocked), Pantry & 3 phòng: **Creative Space (15 chỗ)**, **Autonomy Space (40 chỗ)**, **Recognition Booth - Yellow (4 chỗ)**.\n• **Tầng 10 (Thư viện & Giải trí):** Thư viện iKame, khu iKame Games & 2 phòng: **Passion (10 chỗ)**, **Think Big (30 chỗ)**.\n• **Tầng 19 (Không gian sáng tạo):** Khu làm việc mở & phòng **Innovation (12 chỗ)**.\n• **Tầng 20 (Không gian mở rộng):** 2 phòng họp lớn **Grow Everyday (24 chỗ)** và **Level Up (28 chỗ)**.\n\n• **Quy định nhanh:** Dùng dép công ty trong văn phòng, giữ gọn phòng họp sau khi dùng; nếu thất lạc đồ, gửi báo qua **form Lost & Found trên Asana** (Admin & Cleaning phản hồi trong 1–2 ngày).`,
        sources: ['iWiki · Hướng dẫn không gian Peak View', 'Google Calendar · 8 phòng họp Peak View'],
        clarification: {
          question: 'Bạn có muốn đặt nhanh một phòng họp tại Peak View không?',
          options: [
            { label: 'Đặt phòng họp chiều nay (15:00)', sub: 'Lọc phòng trống 4 tầng Peak View', prompt: 'Đặt phòng họp chiều nay lúc 15:00' },
            { label: 'Đặt phòng 1:1 sáng mai', sub: 'Recognition Booth - Yellow (4 chỗ)', prompt: 'Đặt phòng họp sáng mai 1:1' },
          ],
        },
      };
    }

    if (q.includes('iwiki ai') || q.includes('3 chế độ') || (q.includes('đóng góp bài viết') && q.includes('iwiki'))) {
      if (q.includes('đóng góp bài viết') || q.includes('viết bài')) {
        return {
          id,
          role: 'assistant',
          timestamp: nowStr,
          durationLabel: '0,9 giây',
          steps: [{ id: 'st-wkc', label: 'Tra cứu hướng dẫn đóng góp bài viết chuẩn trên iWiki', source: 'iWiki · My iKame', status: 'done' }],
          text: `Quy trình **4 bước đóng góp bài viết chuẩn lên iWiki** để lan toả tri thức & tích điểm **Learning Pioneer 2026**:\n\n• **Bước 1 — Chọn bài học có giá trị lặp lại:** Post-mortem dự án, playbook sản phẩm, hướng dẫn công cụ, mẹo AI hoặc quy trình mới.\n• **Bước 2 — Soạn nháp nhanh cùng iWiki AI Pro:** Mở mục **Bài viết của tôi** trên iWiki, tải ghi chú thô để iWiki AI Pro gợi ý dàn ý mạch lạc trong 1 phút.\n• **Bước 3 — Gắn đúng 1 trong 7 Thư mục công ty:** My iKame · P&OD · Technology · iKame Apps · iKame Games · Finance & Accounting · Legal & Compliance.\n• **Bước 4 — Xuất bản & Ghi nhận:** Khi xuất bản, bài viết lập tức trở thành nguồn trích dẫn chuẩn cho iWiki AI và được ghi nhận điểm vào **Learning Board (Learning Pioneer 2026)**.`,
          sources: ['iWiki · Hướng dẫn đóng góp tri thức', 'iWiki · Learning Pioneer 2026'],
        };
      }
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,9 giây',
        steps: [{ id: 'st-wkai', label: 'Đọc Sổ tay dùng iWiki AI đa chế độ (Nhanh · Tư duy · Pro)', source: 'iWiki · Technology', status: 'done' }],
        text: `**iWiki AI** tích hợp 3 chế độ chuyên biệt (mọi câu trả lời đều kèm link về bài viết gốc đã xuất bản):\n\n• **Chế độ Nhanh (<3 giây):** Tra cứu chính sách, ngày phép, biểu mẫu hay quy định cụ thể.\n• **Chế độ Tư duy:** Tổng hợp & đối chiếu chéo nhiều bài viết từ các Thư mục khác nhau (ví dụ P&OD + Finance + Legal).\n• **Chế độ Pro:** Đọc sâu tài liệu dài bạn tải lên, tóm tắt điểm cốt lõi và gợi ý dàn ý để viết bài chia sẻ mới trên iWiki.\n\n*Lưu ý bảo mật (06/11/2026): Không dán API key, secret token, file \`.env\` hay PII vào công cụ AI.*`,
        sources: ['iWiki · Hướng dẫn dùng iWiki AI đa chế độ', 'iWiki · Chính sách Bảo mật IT'],
      };
    }

    if (q.includes('tailscale') || q.includes('anydesk') || q.includes('vpn') || q.includes('bảo mật')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,9 giây',
        steps: [
          { id: 'st-w', label: 'Tìm tài liệu "Chính sách Bảo mật IT (06/11/2026)" trên iWiki', source: 'iWiki', detail: 'Khớp 97%', status: 'done' },
        ],
        text: `Theo thông báo **Chính sách Bảo mật IT (06/11/2026)** trên #ikame-global:\n\n• **Truy cập từ xa:** Chỉ được sử dụng **FortiClient VPN** do IT Team cấp — không tự cài Tailscale, AnyDesk hay công cụ remote desktop cá nhân.\n• **Xin ngoại lệ:** Nếu công việc bắt buộc cần ngoại lệ, hãy tạo ticket trên **IT Platform** (it.ikameglobal.com) ghi rõ **lý do và thời hạn sử dụng** (đầu mối: Sang Trần · Thanh Chung).\n• **An toàn dữ liệu AI:** Tuyệt đối không dán API key, secret token, private key, mật khẩu, file \`.env\` hay PII vào công cụ AI — hãy xóa/mock trước khi gửi.`,
        sources: ['iWiki · Chính sách Bảo mật IT (06/11/2026)', 'IT Platform · it.ikameglobal.com'],
      };
    }

    if (q.includes('đào tạo') || q.includes('learn & share') || q.includes('learning pioneer') || q.includes('học phí')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '1,0 giây',
        steps: [
          { id: 'st-ld', label: 'Tra cứu chương trình đào tạo L&D 2026 trên iWiki & iNews', source: 'iWiki · iNews', status: 'done' },
        ],
        text: `Các chương trình học tập thực tế đang triển khai tại iKame (đầu mối L&D: **Trang Đinh — trangdth@ikameglobal.com**):\n\n• **Learn & Share 2026 – Làm chủ AI: Từ tư duy đến thực chiến:** Dự kiến **09 & 11/12/2026 (09:30–12:00, offline)** cùng chuyên gia AI team Tech — nội dung AI Mindset, Claude Project, Skill, Connector (30% thực hành).\n• **Learning Pioneer 2026:** Tích điểm qua training, sharing, mentoring & lan tỏa tri thức (**120 điểm = quà 500.000đ · 200 điểm = quà 5.000.000đ**).\n• **Chính sách tài trợ khóa học ngoài:** Tài trợ **30%–100% học phí** cho CBNV đã qua thử việc khi phù hợp IDP/năng lực (duyệt qua QL trực tiếp → GĐ Khối/Đơn vị → CHRO).`,
        sources: ['iNews · Learn & Share 2026', 'iWiki · Chính sách Đào tạo & Learning Pioneer'],
      };
    }

    if (q.includes('thanh toán') || q.includes('ifinance') || q.includes('chi phí')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,8 giây',
        steps: [{ id: 'st-fin', label: 'Tra cứu hướng dẫn thanh toán iFinance trên iWiki', source: 'iWiki · iFinance', status: 'done' }],
        text: `Để thanh toán chi phí công việc tại iKame, bạn thực hiện trên **iFinance** (phiên bản nâng cấp ra mắt **13/11/2026**):\n\n• **Truy cập:** \`https://ifinance.ikameglobal.com/expense-requests\`\n• **Quy trình:** Khởi tạo đề nghị thanh toán chi phí kèm đầy đủ chứng từ theo quy định của **Finance & Accounting**.\n• **Đầu mối hỗ trợ:** Thảo Nguyễn (\`thaontp@ikameglobal.com\`).`,
        sources: ['iFinance · ifinance.ikameglobal.com', 'iWiki · Quy định Finance & Accounting'],
      };
    }

    if (q.includes('bảo hiểm') || q.includes('phúc lợi')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '1,0 giây',
        steps: [
          { id: 'st-bh', label: 'Đọc sổ tay Phúc lợi P&OD & thông báo Bảo hiểm 2026', source: 'iWiki · P&OD', detail: 'Khớp 96%', status: 'done' },
        ],
        text: `Tổng hợp **Hệ thống Phúc lợi & Bảo hiểm sức khoẻ iKame** (từ tài liệu P&OD trên iWiki & thông báo 2026):\n\n• **Bảo hiểm sức khoẻ 2026:** Đã gia hạn và **tăng mức chi trả ngoại trú** (thông tin chương trình & đăng ký người thân gửi qua email).\n• **Trợ cấp ăn trưa:** **1.000.000đ/tháng** (áp dụng nhân viên chính thức & thử việc).\n• **Chăm sóc & gắn kết:** Khám sức khỏe định kỳ, quà Tết/Sinh nhật/Trung thu, ăn chiều kết hợp iKame Connect, và du lịch công ty (**100%** chính thức · **50%** thử việc/Working Intern/Trainee/Fresher).`,
        sources: ['iWiki · Hệ thống Phúc lợi', 'iNews · Thông báo Bảo hiểm 2026'],
      };
    }

    if (q.includes('checkpoint') || q.includes('feedback 360') || q.includes('tự đánh giá') || q.includes('earn')) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '1,1 giây',
        steps: [
          { id: 'st-cp', label: 'Trích xuất Cẩm nang Performance Checkpoint & EARN 360', source: 'iWiki · iGoal', status: 'done' },
        ],
        text: `Cẩm nang **Performance Checkpoint & Feedback 360** trên iGoal (2 kỳ thường vào **tháng 6 & tháng 12**):\n\n• **5 bước chuẩn:** (1) P&OD kích hoạt → (2) Tự đánh giá (có **AI Nhận xét** phát hiện thông tin thiếu) → (3) Viết **Feedback 360 ẩn danh** → (4) Gặp **1:1 Manager** → (5) Hội đồng Review Rating & chốt.\n• **Công thức Rating (1–5 sao):** **70% iKameWHAT** (kết quả & tác động) + **30% iKameHOW** (cách làm việc & 6 giá trị cốt lõi); mức 4–5 sao yêu cầu \`iKameHOW ≥ 3\`.\n• **Mẫu Feedback 360 EARN:** Ghi rõ *Bối cảnh · Hành động quan sát được · Tác động · Hướng thay đổi/phát huy*.\n• **Đầu mối:** Đỗ Ngọc Anh (\`anhdn@ikameglobal.com\`) · Hỗ trợ công cụ: Lê Đăng Hoàng Đạt.`,
        sources: ['iWiki · Cẩm nang Performance Checkpoint', 'iGoal · igoal.ikameglobal.com'],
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
      durationLabel: '0,9 giây',
      steps: [{ id: 'st-doc', label: `Tra cứu "${matchedDoc.title}" trên iWiki`, source: 'iWiki', status: 'done' }],
      text: `Theo tài liệu **${matchedDoc.title}** trên iWiki (cập nhật ${matchedDoc.updatedAt}):\n\n${matchedDoc.summary}\n\n• ${matchedDoc.content[0]}\n• ${matchedDoc.content[1]}\n\nNếu bạn cần tạo đơn áp dụng ngay, chỉ cần nhắn *"Xin nghỉ phép..."* hoặc *"Đăng ký WFH..."*, mình sẽ kiểm tra quỹ phép, lịch họp rồi điền sẵn bản nháp cho bạn.`,
      sources: [`iWiki · ${matchedDoc.title}`],
    };
  }

  // 4. Missing Check-in / Attendance Check (iCheck)
  if ((q.includes('thiếu công') || q.includes('chốt công')) && !q.includes('bổ sung') && !q.includes('tạo đơn')) {
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: '1,0 giây',
      steps: [
        { id: 'st-ic', label: 'Kiểm tra bảng công tháng 11/2026 trên iCheck', source: 'iCheck', detail: 'Phát hiện 1 ngày thiếu', status: 'warning' },
      ],
      text: `Mình đã kiểm tra bảng công tháng 11/2026 của **${person.name}** trên **iCheck** (\`icheck.ikameglobal.com\`):\n\n• **Trạng thái hiện tại:** Ghi nhận **01 ngày thiếu công checkout** (24/11/2026 · Nguyên nhân: Quên chấm công chiều).\n• **Cách xử lý nhanh:** Tạo đề xuất **Quên chấm công** (quản lý phê duyệt trực tiếp qua Slack).\n• **Lưu ý:** Luôn hoàn tất chốt công trước deadline từng kỳ.`,
      sources: ['iCheck · icheck.ikameglobal.com', 'iWiki · Hướng dẫn xử lý thiếu công'],
      clarification: {
        question: 'Bạn muốn mình tạo luôn đơn bổ sung công cho ngày 24/11 không?',
        options: [
          { label: 'Tạo đơn bổ sung công 24/11', sub: 'Điền sẵn ngày 24/11 · Chờ bạn xác nhận', prompt: 'Bổ sung quên chấm công ngày 24/11' },
          { label: 'Xem số dư phép năm', sub: 'Kiểm tra phép còn lại trên iCheck', prompt: 'Số dư phép năm của tôi' },
        ],
      },
    };
  }

  // 4b. Leave Balance Inquiry (only when NOT also asking to create leave!)
  if (
    (q.includes('số dư phép') || q.includes('còn bao nhiêu phép') || q.includes('quỹ phép') || (q.includes('phép năm') && !q.includes('xin nghỉ') && !q.includes('tạo đơn')))
  ) {
    const icheck = serverStatus('icheck');
    if (icheck?.status === 'offline') {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,6 giây',
        steps: [{ id: 'st-off', label: 'Không thể kết nối iCheck', source: 'iCheck', status: 'warning' }],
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
      durationLabel: '0,8 giây',
      steps: [{ id: 'st-lb', label: `Đọc quỹ phép cá nhân (${lb.annualRemaining}/${lb.annualTotal} ngày)`, source: 'iCheck', status: 'done' }],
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
        durationLabel: '0,5 giây',
        steps: [{ id: 'st-acl', label: 'Kiểm tra phân quyền HRIS · Chỉ áp dụng Quản lý', source: 'HRIS', status: 'warning' }],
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
        durationLabel: '0,9 giây',
        steps: [{ id: 'st-ap', label: `Đọc hàng đợi phê duyệt (${pending.length} đơn đang chờ)`, source: 'iCheck · ITPlatform', status: 'done' }],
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
        durationLabel: '1,0 giây',
        steps: [{ id: 'st-mg', label: 'Kiểm tra tiến độ báo cáo tuần 48 trên iGoal', source: 'iGoal', status: 'done' }],
        text: 'Mình đã soạn sẵn lời nhắn nhẹ nhàng gửi tới **Đặng Quốc Minh** (đang chưa kịp cập nhật tiến độ tuần 48 trên iGoal):\n\n*"Chào Minh ơi, chiều nay team mình chốt tiến độ tuần 48 trên iGoal. Minh tranh thủ cập nhật sớm giúp mình trước 16h nhé, nếu có vướng mắc gì cứ nhắn mình gỡ cùng liền nha!"*\n\nBạn có thể sao chép gửi qua Slack hoặc đặt nhanh một buổi trao đổi 15 phút trên Lịch.',
        sources: ['iGoal · Tiến độ team'],
      };
    }
    const activeCount = teamMembers.filter((m) => m.pulse?.activeThisWeek).length;
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: '1,2 giây',
      steps: [
        { id: 'st-t1', label: `Đọc danh sách ${teamMembers.length} thành viên trực thuộc`, source: 'HRIS', status: 'done' },
        { id: 'st-t2', label: 'Tổng hợp nhịp tương tác & check-in iGoal tuần 48', source: 'iGoal · iNews', status: 'done' },
      ],
      text: `**Tóm tắt nhanh nhịp làm việc đội ngũ tuần 48:**\n\n• **Mức độ gắn kết tuần này:** ${activeCount}/${teamMembers.length} thành viên hoạt động tích cực (${Math.round((activeCount / teamMembers.length) * 100)}%)\n• **Cần hỏi thăm sớm:** **Đặng Quốc Minh** chưa cập nhật báo cáo tuần trên iGoal.\n• **Nhân sự mới:** **Phạm Gia Huy** đang ở Ngày 32/60, tiến độ hội nhập tốt và sắp đến lịch review mốc 30 ngày.\n\n*Các tín hiệu này giúp quản lý đồng hành và hỗ trợ kịp thời, không dùng để chấm điểm đánh giá.*`,
      sources: ['HRIS · Đội ngũ', 'iGoal · Báo cáo tuần'],
    };
  }

  // 6. Helper to construct Proposals with Pre-flight Checks, Live Steps & Optional Multi-Step Plan
  const makeProposal = (
    proposal: Omit<AiActionProposal, 'id' | 'status'>,
    opts?: {
      steps?: AiThinkingStep[];
      durationLabel?: string;
      multiStepPlan?: AiMultiStepItem[];
      customText?: string;
    }
  ): AiMessage => {
    const matchSrv = servers.find((s) => s.name.toLowerCase() === proposal.server.toLowerCase());
    if (matchSrv?.status === 'offline') {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,6 giây',
        steps: [{ id: 'st-down', label: `${proposal.server} đang tạm bảo trì`, source: proposal.server, status: 'warning' }],
        text: `Hệ thống **${proposal.server}** đang tạm bảo trì nên chưa thể gửi đơn lúc này. Mình đã giữ lại thông tin nháp để bạn gửi lại sau ít phút.`,
        sources: [`${proposal.server} · Đang bảo trì`],
        warningNote: `Kết nối ${proposal.server} đang tạm gián đoạn.`,
      };
    }
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: opts?.durationLabel || '1,1 giây',
      steps: opts?.steps,
      multiStepPlan: opts?.multiStepPlan,
      text:
        opts?.customText ||
        `Mình đã kiểm tra dữ liệu và điền sẵn **${proposal.title}** gửi sang **${proposal.server}**. Bạn xem nhanh các kiểm tra bên dưới rồi bấm **Xác nhận gửi** nhé:`,
      sources: [proposal.server],
      actionProposal: {
        ...proposal,
        id: `prop-${Date.now()}`,
        status: 'pending',
      },
    };
  };

  // 7. LEAVE REQUEST — Smart Slot-Filling + Pre-flight Calendar Conflict + Compound Multi-Step!
  if (q.includes('nghỉ phép') || q.includes('xin nghỉ')) {
    const hasTimeSlot =
      /hôm nay|ngày mai|thứ\s*[2-7]|tuần\s*(sau|tới)|sáng|chiều|nửa ngày|\d{1,2}\/\d{1,2}/.test(q);
    const lb = person.leaveBalance.annualRemaining;

    // Missing core time slot -> Ask cleanly with 1-tap chips instead of guessing blindly!
    if (!hasTimeSlot) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,8 giây',
        steps: [
          { id: 'st-lb', label: `Kiểm tra quỹ phép iCheck: còn ${lb} ngày phép năm`, source: 'iCheck', status: 'done' },
        ],
        text: `Bạn đang còn **${lb} ngày phép năm**. Chọn nhanh khung thời gian bên dưới để mình đối chiếu lịch họp và điền sẵn đơn ngay nhé:`,
        sources: ['iCheck · Quỹ phép năm'],
        clarification: {
          question: 'Bạn muốn xin nghỉ phép vào lúc nào?',
          hint: 'Bấm 1 lựa chọn — không cần gõ lại',
          options: [
            { label: 'Chiều Thứ 6 (28/11)', sub: 'Trừ 0,5 ngày phép', prompt: 'Xin nghỉ phép nửa ngày chiều thứ 6 (28/11)' },
            { label: 'Cả ngày Thứ 6 (28/11)', sub: 'Trừ 1 ngày phép', prompt: 'Xin nghỉ phép cả ngày thứ 6 (28/11)' },
            { label: 'Thứ 2 tuần sau (30/11)', sub: 'Trừ 1 ngày phép', prompt: 'Xin nghỉ phép thứ 2 tuần sau (30/11)' },
            { label: 'Sáng ngày mai', sub: 'Trừ 0,5 ngày phép', prompt: 'Xin nghỉ phép nửa ngày sáng ngày mai' },
          ],
        },
      };
    }

    const isHalf = q.includes('nửa ngày') || q.includes('buổi sáng') || q.includes('buổi chiều') || q.includes('sáng') || q.includes('chiều');
    const isAfternoon = q.includes('chiều');
    const isMorning = q.includes('sáng');
    const isMonday = q.includes('thứ 2') || q.includes('tuần sau') || q.includes('tuần tới');
    const isTomorrow = q.includes('ngày mai');

    const dateLabel = isMonday
      ? `Thứ 2, 30/11/2026 (${isAfternoon ? 'Nửa ngày chiều' : isMorning ? 'Nửa ngày sáng' : 'Cả ngày'})`
      : isTomorrow
        ? `Thứ 7 / Ngày mai (${isAfternoon ? 'Nửa ngày chiều' : isMorning ? 'Nửa ngày sáng' : 'Cả ngày'})`
        : `Thứ 6, 28/11/2026 (${isAfternoon ? 'Nửa ngày chiều' : isMorning ? 'Nửa ngày sáng' : 'Cả ngày'})`;

    const deduct = isHalf ? 0.5 : 1;
    const afterBalance = Math.max(0, Number((lb - deduct).toFixed(1)));
    const hasConflict = !isMonday && (!isMorning || !isHalf); // Afternoon or full day Friday overlaps 14:00 meeting
    const isCompound = q.includes('họp') || q.includes('nhóm') || q.includes('báo team') || q.includes('kiểm tra phép');

    const steps: AiThinkingStep[] = [
      { id: 'st-1', label: `Kiểm tra quỹ phép năm trên iCheck`, source: 'iCheck', detail: `${lb} → còn ${afterBalance} ngày`, status: 'done' },
      {
        id: 'st-2',
        label: 'Đối chiếu lịch họp trên Google Calendar',
        source: 'Google Calendar',
        detail: hasConflict ? 'Trùng 1 cuộc họp (14:00)' : 'Không trùng lịch họp',
        status: hasConflict ? 'warning' : 'done',
      },
    ];

    const multiStepPlan: AiMultiStepItem[] | undefined = isCompound
      ? [
          { step: 1, title: 'Kiểm tra quỹ phép & lịch họp trùng', status: 'done', detail: `Còn ${lb} ngày · ${hasConflict ? 'Có 1 cuộc họp 14:00' : 'Lịch trống'}` },
          { step: 2, title: 'Gửi đơn xin nghỉ phép sang iCheck', status: 'waiting', detail: 'Đang chờ bạn xác nhận bên dưới' },
          { step: 3, title: 'Soạn tin xin vắng gửi nhóm họp', status: 'ready', detail: 'Sẵn sàng 1 chạm ngay trên cảnh báo' },
        ]
      : undefined;

    return makeProposal(
      {
        server: 'iCheck',
        tool: 'Đơn nghỉ phép',
        title: 'Đơn xin nghỉ phép',
        description: `Đồng bộ trực tiếp lên iCheck và gửi duyệt 1 chạm qua Slack tới ${person.managerName}.`,
        approverName: person.managerName,
        slaLabel: 'Phản hồi dự kiến trong 4 giờ qua Slack',
        sourceRoute: '/icheck',
        sourceRouteLabel: 'Xem trên iCheck',
        preflightChecks: [
          {
            tone: 'success',
            title: `Quỹ phép hợp lệ: ${lb} → còn ${afterBalance} ngày`,
            detail: `Đơn trừ ${deduct} ngày phép năm (không ảnh hưởng phép chế độ).`,
          },
          ...(hasConflict
            ? [
                {
                  tone: 'warning' as const,
                  title: 'Phát hiện trùng lịch họp: Review My iKame v2 (14:00 – 15:00)',
                  detail: 'Bạn đang là người tham gia chính cuộc họp chiều nay. Bạn có muốn AI soạn sẵn tin xin vắng gửi nhóm họp?',
                  actionLabel: 'Soạn tin xin vắng họp',
                  actionPrompt: 'Soạn tin xin vắng cuộc họp Review My iKame v2',
                },
              ]
            : [
                {
                  tone: 'info' as const,
                  title: 'Không phát hiện xung đột lịch họp',
                  detail: 'Lịch Google Calendar của bạn trống trong khung thời gian đăng ký nghỉ.',
                },
              ]),
        ],
        fields: [
          { key: 'leaveType', label: 'Loại phép', value: 'Nghỉ phép năm (có lương)', type: 'select', options: ['Nghỉ phép năm (có lương)', 'Nghỉ ốm hưởng BHXH', 'Nghỉ không lương'] },
          { key: 'dateRange', label: 'Thời gian nghỉ', value: dateLabel, type: 'text' },
          { key: 'reason', label: 'Lý do', value: 'Giải quyết việc cá nhân gia đình', type: 'text' },
        ],
      },
      { steps, durationLabel: '1,3 giây', multiStepPlan }
    );
  }

  // 8. WFH REQUEST — Hybrid Quota Check
  if (q.includes('wfh') || q.includes('làm việc từ xa') || q.includes('tại nhà')) {
    const hasDay = /hôm nay|ngày mai|thứ\s*[2-7]|tuần\s*(sau|tới)|\d{1,2}\/\d{1,2}/.test(q);
    if (!hasDay) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,7 giây',
        steps: [{ id: 'st-wfh', label: 'Kiểm tra hạn mức Hybrid tuần này (0/2 ngày WFH)', source: 'iCheck', status: 'done' }],
        text: 'Tuần này bạn chưa dùng ngày WFH nào (**0/2 ngày** theo chính sách Hybrid). Bạn muốn đăng ký WFH ngày nào?',
        sources: ['iCheck · Chính sách Hybrid'],
        clarification: {
          question: 'Chọn ngày đăng ký làm việc từ xa (WFH)',
          options: [
            { label: 'Thứ 2 tuần tới (30/11)', sub: 'Cả ngày · Trong hạn mức', prompt: 'Đăng ký WFH thứ 2 tuần tới' },
            { label: 'Thứ 4 tuần tới (02/12)', sub: 'Cả ngày · Trong hạn mức', prompt: 'Đăng ký WFH thứ 4 tuần tới' },
            { label: 'Chiều hôm nay', sub: 'Nửa ngày chiều', prompt: 'Đăng ký WFH chiều hôm nay' },
          ],
        },
      };
    }

    return makeProposal(
      {
        server: 'iCheck',
        tool: 'Đăng ký WFH',
        title: 'Đăng ký làm việc từ xa (WFH)',
        description: `Đơn WFH sẽ đồng bộ về iCheck và gửi thông báo duyệt tới ${person.managerName}.`,
        approverName: person.managerName,
        slaLabel: 'Phản hồi dự kiến trong 2 giờ qua Slack',
        sourceRoute: '/icheck',
        sourceRouteLabel: 'Xem trên iCheck',
        preflightChecks: [
          {
            tone: 'success',
            title: 'Trong hạn mức Hybrid (0/2 ngày WFH tuần này)',
            detail: 'Sau khi được duyệt, trạng thái "WFH · Online Slack" sẽ tự hiển thị với đồng đội trên iCheck.',
          },
        ],
        fields: [
          { key: 'dateRange', label: 'Ngày làm việc từ xa', value: q.includes('hôm nay') ? 'Hôm nay, 27/11/2026 (Chiều)' : q.includes('thứ 4') ? 'Thứ 4, 02/12/2026 (Cả ngày)' : 'Thứ 2, 30/11/2026 (Cả ngày)', type: 'text' },
          { key: 'reason', label: 'Kế hoạch công việc', value: 'Tập trung hoàn thiện tài liệu sản phẩm & họp trực tuyến cùng team', type: 'text' },
        ],
      },
      {
        steps: [
          { id: 'st-h1', label: 'Kiểm tra hạn mức Hybrid (0/2 ngày WFH tuần này)', source: 'iCheck', status: 'done' },
          { id: 'st-h2', label: 'Xác nhận người duyệt: ' + person.managerName, source: 'HRIS', status: 'done' },
        ],
        durationLabel: '0,9 giây',
      }
    );
  }

  // 9. FORGOT CHECK-IN
  if (q.includes('quên chấm công') || q.includes('bổ sung chấm công') || q.includes('bổ sung công')) {
    const is24 = q.includes('24/11');
    return makeProposal(
      {
        server: 'iCheck',
        tool: 'Giải trình chấm công',
        title: 'Đơn bổ sung chấm công',
        description: 'Gửi xác nhận giờ vào/ra thực tế để đồng bộ vào bảng công tháng trên iCheck.',
        approverName: person.managerName,
        slaLabel: 'Phản hồi dự kiến trong 4 giờ qua Slack',
        sourceRoute: '/icheck',
        sourceRouteLabel: 'Xem trên iCheck',
        preflightChecks: [
          {
            tone: 'info',
            title: is24 ? 'Khớp ngày thiếu công 24/11 trên bảng công iCheck' : 'Kiểm tra kỳ chốt công tháng 11/2026',
            detail: 'Nên gửi trước hạn chốt công cuối tháng để đảm bảo đủ công tính lương.',
          },
        ],
        fields: [
          { key: 'dateRange', label: 'Ngày & giờ thực tế', value: is24 ? '24/11/2026 · Ra lúc 18:05' : '27/11/2026 · Vào lúc 08:25', type: 'text' },
          { key: 'reason', label: 'Lý do', value: is24 ? 'Quên chấm công chiều do họp kéo dài tại tầng 9' : 'Quên chấm công khi vào văn phòng buổi sáng', type: 'text' },
        ],
      },
      {
        steps: [{ id: 'st-f1', label: 'Đối chiếu log chấm công tháng 11 trên iCheck', source: 'iCheck', status: 'done' }],
        durationLabel: '0,9 giây',
      }
    );
  }

  // 10. LATE / EARLY — Policy Rule Guard (> 2 hours warning with 1-tap switch!)
  if (q.includes('đi muộn') || q.includes('về sớm')) {
    const overTwoHours = /3\s*(tiếng|giờ|h)|4\s*(tiếng|giờ|h)|150\s*phút|180\s*phút|quá 2/.test(q);
    return makeProposal(
      {
        server: 'iCheck',
        tool: 'Đi muộn / Về sớm',
        title: 'Đơn xin đi muộn / về sớm',
        description: 'Theo quy định iKame: mỗi đơn đi muộn / về sớm tối đa 2 giờ và cần gửi trước giờ làm.',
        approverName: person.managerName,
        slaLabel: 'Phản hồi dự kiến trong 2 giờ qua Slack',
        sourceRoute: '/icheck',
        sourceRouteLabel: 'Xem trên iCheck',
        preflightChecks: overTwoHours
          ? [
              {
                tone: 'warning',
                title: 'Cảnh báo quy định: Thời gian vượt quá 2 giờ',
                detail: 'Đi muộn hoặc về sớm trên 2 giờ cần chuyển sang đơn Nghỉ phép nửa ngày theo quy định P&OD.',
                actionLabel: 'Đổi sang Nghỉ phép nửa ngày',
                actionPrompt: 'Xin nghỉ phép nửa ngày sáng ngày mai',
              },
            ]
          : [
              {
                tone: 'success',
                title: 'Hợp lệ (≤ 2 giờ) · Không trừ ngày phép năm',
                detail: 'Đơn sẽ gửi duyệt nhanh tới Quản lý qua Slack.',
              },
            ],
        fields: [
          {
            key: 'dateRange',
            label: 'Khung giờ đăng ký',
            value: overTwoHours ? '28/11/2026 · Vào lúc 11:30 (muộn 3 giờ)' : '28/11/2026 · Vào lúc 09:30 (muộn 60 phút)',
            type: 'text',
          },
          { key: 'reason', label: 'Lý do', value: 'Khám sức khoẻ định kỳ buổi sáng', type: 'text' },
        ],
      },
      {
        steps: [
          {
            id: 'st-l1',
            label: overTwoHours ? 'Phát hiện vượt ngưỡng 2 giờ theo quy định iCheck' : 'Kiểm tra quy định đi muộn/về sớm (≤ 2 giờ)',
            source: 'iCheck · P&OD',
            status: overTwoHours ? 'warning' : 'done',
          },
        ],
        durationLabel: '0,8 giây',
      }
    );
  }

  // 11. MEETING ROOM BOOKING — Slot-Filling if completely vague, else Tier 3 Right Pane
  if (q.includes('phòng họp') || q.includes('đặt phòng') || q.includes('tìm khung giờ') || q.includes('giờ trống')) {
    const hasSlot = /hôm nay|ngày mai|sáng|chiều|tối|\d{1,2}[:h]|thứ\s*[2-7]|1:1|phỏng vấn/.test(q);
    if (!hasSlot) {
      return {
        id,
        role: 'assistant',
        timestamp: nowStr,
        durationLabel: '0,9 giây',
        steps: [{ id: 'st-r', label: 'Quét trạng thái 8 phòng họp Peak View (Tầng 9, 10, 19, 20)', source: 'Google Calendar', status: 'done' }],
        text: 'Mình đã kiểm tra lịch 8 phòng họp tại tòa nhà Peak View. Bạn chọn nhanh khung giờ mong muốn để mình lọc sẵn phòng trống tốt nhất nhé:',
        sources: ['Google Calendar · Peak View'],
        clarification: {
          question: 'Bạn cần đặt phòng họp cho khung giờ nào?',
          hint: 'AI sẽ tự lọc phòng trống đủ chỗ (Tầng 9, 10, 19, 20) + gắn sẵn Google Meet',
          options: [
            { label: 'Chiều nay · 15:00 – 16:00', sub: 'Creative Space (9th) · 15 chỗ đang trống', prompt: 'Đặt phòng họp chiều nay lúc 15:00' },
            { label: 'Chiều nay · 16:00 – 17:00', sub: 'Innovation (19th) · 12 chỗ đang trống', prompt: 'Đặt phòng họp chiều nay lúc 16:00' },
            { label: 'Sáng mai · 09:30 – 10:30', sub: 'Recognition booth - Yellow (4 chỗ · 1:1)', prompt: 'Đặt phòng họp sáng mai 1:1' },
          ],
        },
      };
    }

    const allRoomOptions = IKAME_MEETING_ROOMS.map(formatRoomOption);
    const defaultRoom = q.includes('1:1')
      ? IKAME_MEETING_ROOMS.find((r) => r.id === 'rm-yellow-booth-9') || IKAME_MEETING_ROOMS[0]
      : q.includes('16:00')
        ? IKAME_MEETING_ROOMS.find((r) => r.id === 'rm-innovation-19') || IKAME_MEETING_ROOMS[0]
        : IKAME_MEETING_ROOMS[0];
    const defaultRoomLabel = formatRoomOption(defaultRoom);

    return makeProposal(
      {
        server: 'Google Calendar',
        tool: 'Đặt phòng họp',
        title: 'Đặt phòng họp & Lịch Google Calendar',
        description: 'Mình đã lọc sẵn 8 phòng họp tại Peak View (Tầng 9, 10, 19, 20) đang trống khung giờ phù hợp với lịch của bạn.',
        approverName: 'Tự động xác nhận trên Google Calendar',
        slaLabel: 'Đồng bộ tức thì + tự gắn link Google Meet',
        sourceRoute: '/calendar',
        sourceRouteLabel: 'Mở Lịch làm việc',
        preflightChecks: [
          {
            tone: 'success',
            title: `Đề xuất tốt nhất: ${defaultRoomLabel}`,
            detail: `${defaultRoom.gear} · Không trùng lịch của bạn trên Google Calendar.`,
          },
        ],
        fields: [
          { key: 'room', label: 'Phòng họp Peak View', value: defaultRoomLabel, type: 'select', options: allRoomOptions },
          { key: 'dateRange', label: 'Khung giờ', value: q.includes('16:00') ? 'Hôm nay 16:00 – 17:00' : q.includes('sáng mai') ? 'Ngày mai 09:30 – 10:30' : 'Hôm nay 15:00 – 16:00', type: 'text' },
          { key: 'reason', label: 'Tiêu đề cuộc họp', value: 'Trao đổi tiến độ sản phẩm My iKame', type: 'text' },
        ],
      },
      {
        steps: [
          { id: 'st-g1', label: 'Quét lịch trống 8 phòng họp Peak View (09:00–17:00)', source: 'Google Calendar', status: 'done' },
          { id: 'st-g2', label: 'Ưu tiên phòng dùng thường xuyên (Tầng 9) & sức chứa phù hợp', source: 'Google Calendar', status: 'done' },
        ],
        durationLabel: '1,1 giây',
        customText: 'Mình đã lọc xong các phòng họp Peak View đang trống và mở bảng chọn phòng trực quan ở bên phải (hoặc bạn có thể xác nhận nhanh ngay tại đây):',
      }
    );
  }

  // 12. WEEKLY REPORT DRAFT (Tier 3 Document Editor)
  if (q.includes('báo cáo tuần') || q.includes('weekly report')) {
    const myOkr = objectives.find((o) => o.ownerId === person.id) || objectives[0];
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: '1,4 giây',
      steps: [
        { id: 'st-ig', label: `Đọc tiến độ My EKS (${myOkr.progress}%) từ iGoal`, source: 'iGoal', status: 'done' },
        { id: 'st-as', label: 'Gom đầu việc đã hoàn thành tuần 48 trên Asana', source: 'Asana', status: 'done' },
        { id: 'st-wr', label: 'Biên tập bản nháp theo chuẩn 4 hạng mục iGoal', source: 'Trợ lý AI', status: 'done' },
      ],
      text: `**Bản nháp Báo cáo Tuần 48 cho ${person.name} (sẵn sàng chỉnh sửa & lưu sang iGoal):**\n\n**1. Kết quả nổi bật tuần này**\n• **My iKame:** Hoàn thiện trải nghiệm Trang chủ, luồng Đề xuất hợp nhất, iKame Feed đa định dạng, Sự kiện & Không gian CLB.\n• **Mục tiêu EKS:** *"${myOkr.title}"* hiện đạt **${myOkr.progress}%**.\n\n**2. Kế hoạch tuần tới**\n• Rà soát kịch bản vận hành thực tế cùng team P&OD, COM và ITPlatform trước giai đoạn mở rộng.\n\n**3. Khó khăn / Cần hỗ trợ**\n• Không có vướng mắc lớn.`,
      sources: ['iGoal · My EKS', 'Asana · Công việc tuần 48'],
    };
  }

  // 13. OKR CHECK-IN
  if (q.includes('check-in') || q.includes('okr') || q.includes('eks') || q.includes('mục tiêu')) {
    const myOkr = objectives.find((o) => o.ownerId === person.id) || objectives[0];
    const nextPct = Math.min(100, myOkr.progress + 8);
    return makeProposal(
      {
        server: 'iGoal',
        tool: 'Báo cáo Check-in',
        title: 'Cập nhật Check-in EKS tuần 48',
        description: `Cập nhật tiến độ trực tiếp cho mục tiêu "${myOkr.title}" trên iGoal.`,
        approverName: 'Đồng bộ trực tiếp vào My EKS',
        slaLabel: 'Cập nhật ngay trên iGoal · H2/2026',
        sourceRoute: '/igoal/my-eks',
        sourceRouteLabel: 'Xem trên iGoal',
        preflightChecks: [
          {
            tone: 'success',
            title: `Tiến độ dự kiến tăng: ${myOkr.progress}% → ${nextPct}% (+${nextPct - myOkr.progress}%)`,
            detail: 'Tự động tính lại tiến độ tổng theo trọng số 100/100 của mục tiêu E1.',
          },
        ],
        fields: [
          { key: 'objective', label: 'Mục tiêu EKS', value: myOkr.title, type: 'text' },
          { key: 'progress', label: 'Tiến độ cập nhật (%)', value: `${nextPct}%`, type: 'text' },
          { key: 'reason', label: 'Tóm tắt kết quả đã làm', value: 'Hoàn thiện các luồng trải nghiệm cốt lõi và lấy góp ý từ đội ngũ nội bộ', type: 'text' },
        ],
      },
      {
        steps: [{ id: 'st-ok1', label: `Đọc mục tiêu EKS hiện tại (${myOkr.progress}%) trên iGoal`, source: 'iGoal', status: 'done' }],
        durationLabel: '1,0 giây',
      }
    );
  }

  // 14. IT TICKET (use word boundary for "it" so unrelated words never trigger IT ticket)
  if (q.includes('ticket') || q.includes('itplatform') || q.includes('it platform') || /\bit\b/.test(q) || q.includes('thiết bị') || q.includes('màn hình') || q.includes('laptop')) {
    return makeProposal(
      {
        server: 'ITPlatform',
        tool: 'Ticket hỗ trợ IT',
        title: 'Tạo ticket hỗ trợ trên ITPlatform',
        description: 'Yêu cầu sẽ chuyển thẳng tới đội ngũ IT Platform (it.ikameglobal.com).',
        approverName: 'IT Helpdesk · Sang Trần / Thanh Chung',
        slaLabel: 'Cam kết xử lý SLA trong 24 giờ làm việc',
        sourceRoute: '/my-requests',
        sourceRouteLabel: 'Theo dõi tại Đề xuất',
        preflightChecks: [
          {
            tone: 'info',
            title: 'Đúng kênh quy định từ 15/09/2026 (ITPlatform)',
            detail: 'Tự động gắn thông tin thiết bị & tầng làm việc của bạn từ HRIS.',
          },
        ],
        fields: [
          { key: 'category', label: 'Loại yêu cầu', value: 'Thiết bị – License', type: 'select', options: ['Thiết bị – License', 'Phần mềm – Dịch vụ', 'Nhân sự & Tài khoản'] },
          { key: 'dateRange', label: 'Mức độ ưu tiên', value: 'Trung bình (SLA 24h)', type: 'text' },
          { key: 'reason', label: 'Mô tả yêu cầu', value: 'Đề xuất hỗ trợ cấp màn hình phụ 27 inch cho vị trí làm việc tầng 5', type: 'text' },
        ],
      },
      {
        steps: [{ id: 'st-it', label: 'Kiểm tra danh mục hỗ trợ & SLA trên ITPlatform', source: 'ITPlatform', status: 'done' }],
        durationLabel: '0,9 giây',
      }
    );
  }

  // 15. IWIKI DRAFT
  if (q.includes('soạn nháp') || q.includes('iwiki') || q.includes('tài liệu')) {
    return makeProposal(
      {
        server: 'iWiki',
        tool: 'Tạo nháp bài viết',
        title: 'Lưu bản nháp tài liệu trên iWiki',
        description: 'Bản nháp sẽ nằm trong mục "Bài viết của tôi" trên iWiki để bạn hoàn thiện trước khi gửi duyệt.',
        approverName: 'Lưu vào Bản nháp cá nhân (chưa công khai)',
        slaLabel: 'Sẵn sàng chỉnh tiếp trên iWiki',
        sourceRoute: '/iwiki/my-docs',
        sourceRouteLabel: 'Mở Bài viết của tôi',
        fields: [
          { key: 'title', label: 'Tiêu đề bài viết', value: 'Hướng dẫn sử dụng nhanh My iKame cho thành viên mới', type: 'text' },
          { key: 'dateRange', label: 'Space lưu trữ', value: `iWiki / ${person.team}`, type: 'text' },
          { key: 'reason', label: 'Tóm tắt nội dung', value: 'Tổng hợp các thao tác hằng ngày: chấm công iCheck, cập nhật iGoal và tra cứu iWiki.', type: 'text' },
        ],
      },
      {
        steps: [{ id: 'st-wd', label: `Chuẩn bị cấu trúc bài viết cho Space ${person.team}`, source: 'iWiki', status: 'done' }],
        durationLabel: '1,1 giây',
      }
    );
  }

  // 16. MANDATORY ANNOUNCEMENTS
  if (q.includes('thông báo') || q.includes('xác nhận')) {
    const pendingPosts = posts.filter((p) => p.mandatoryAck && !p.ackedBy[person.id]);
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: '0,8 giây',
      steps: [{ id: 'st-ack', label: `Kiểm tra thông báo bắt buộc (${pendingPosts.length} chưa xác nhận)`, source: 'iNews', status: 'done' }],
      text:
        pendingPosts.length === 0
          ? 'Tuyệt vời! Bạn đã xác nhận đầy đủ tất cả thông báo bắt buộc từ COM.'
          : `Bạn đang có **${pendingPosts.length} thông báo bắt buộc** cần xác nhận:\n\n${pendingPosts
              .map((p) => `• **${p.title}** (${p.ackOverdue ? 'Đã quá hạn' : `Hạn ${p.ackDeadline}`})`)
              .join('\n')}\n\nBạn có thể mở **iKame Feed** hoặc bấm trực tiếp từ Trang chủ để đọc toàn văn và xác nhận.`,
      sources: ['iNews · Thông báo chính thức'],
    };
  }

  // 17. EVENTS / CLUBS
  if (q.includes('sự kiện') || q.includes('clb') || q.includes('câu lạc bộ')) {
    const upcoming = events.filter((e) => e.status === 'upcoming' || e.status === 'ongoing');
    return {
      id,
      role: 'assistant',
      timestamp: nowStr,
      durationLabel: '0,8 giây',
      steps: [{ id: 'st-ev', label: `Đọc danh sách ${upcoming.length} sự kiện sắp diễn ra`, source: 'iNews · Calendar', status: 'done' }],
      text: `Các sự kiện nổi bật sắp diễn ra tại iKame:\n\n${upcoming
        .slice(0, 3)
        .map((e) => `• **${e.title}** — ${e.dateLabel} (${e.format} · ${e.location})`)
        .join('\n')}\n\nBạn có thể đăng ký 1 chạm và thêm vào Google Calendar ngay tại mục **iNews → Sự kiện**.`,
      sources: ['iNews · Sự kiện', 'Google Calendar'],
    };
  }

  // Helpful natural fallback with 1-tap starter chips
  return {
    id,
    role: 'assistant',
    timestamp: nowStr,
    durationLabel: '0,5 giây',
    text: `Mình đã nhận câu hỏi *"${prompt}"*. Bạn có thể chọn nhanh một yêu cầu phổ biến bên dưới hoặc mô tả cụ thể hơn nhé:`,
    sources: ['Trợ lý AI My iKame'],
    clarification: {
      question: 'Mình có thể hỗ trợ bạn việc nào lúc này?',
      options: [
        { label: 'Xin nghỉ phép', sub: 'Kiểm tra phép & lịch họp trùng', prompt: 'Xin nghỉ phép' },
        { label: 'Đặt phòng họp', sub: 'Lọc phòng trống PeakView', prompt: 'Đặt phòng họp' },
        { label: 'Viết báo cáo tuần 48', sub: 'Tự gom tiến độ từ iGoal', prompt: 'Viết nháp báo cáo tuần 48' },
        { label: 'Hôm nay cần làm gì?', sub: 'Xếp hạng việc ưu tiên', prompt: 'Hôm nay tôi cần làm gì?' },
      ],
    },
  };
}
