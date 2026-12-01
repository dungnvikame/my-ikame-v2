import { CLUB_MEDIA, FEED_MEDIA } from './feedMedia';

export type ClubCategory = 'Thể thao' | 'Học thuật' | 'Kỹ năng' | 'Giải trí';

export interface ClubSession {
  id: string;
  title: string;
  dayTile: { month: string; day: string };
  timeLabel: string;
  location: string;
  hostName: string;
  goingCount: number;
  status: 'upcoming' | 'past';
  highlights?: string[];
}

export interface ClubPostComment {
  id: string;
  authorId: string;
  authorName: string;
  content: string;
  timeLabel: string;
}

export interface ClubPost {
  id: string;
  authorId: string;
  authorName: string;
  authorRole: string;
  timeLabel: string;
  title?: string;
  content: string;
  imageUrl?: string;
  imageCaption?: string;
  pinned?: boolean;
  likedBy: string[];
  comments: ClubPostComment[];
}

export interface ClubGalleryPhoto {
  id: string;
  url: string;
  caption: string;
  dateLabel: string;
}

export interface ClubMemberRole {
  personId: string;
  clubRole: string;
  joinedLabel: string;
}

export interface ClubItem {
  id: string;
  name: string;
  slogan: string;
  category: ClubCategory;
  desc: string;
  fullDesc: string;
  supportPolicy: string;
  coverImage: string;
  members: number;
  memberRoles: ClubMemberRole[];
  schedule: string;
  location: string;
  leadId?: string;
  leadName: string;
  slackChannel: string;
  sessions: ClubSession[];
  posts: ClubPost[];
  gallery: ClubGalleryPhoto[];
}

export const INITIAL_CLUBS: ClubItem[] = [
  {
    id: 'club-run',
    name: 'iRace – Chạy bộ & Sức khỏe',
    slogan: 'Mục tiêu 5 km/tuần — chạy bộ, đi bộ đều đặn cùng leaderboard và giải truyền cảm hứng.',
    category: 'Thể thao',
    desc: 'Cộng đồng chạy bộ/đi bộ & rèn luyện sức khỏe tại iKame với mục tiêu 5 km/tuần, leaderboard và giải truyền cảm hứng.',
    fullDesc:
      'iRace là cộng đồng chạy bộ/đi bộ và rèn luyện sức khỏe dành cho mọi iKamer. Thành viên duy trì mục tiêu tối thiểu 5 km/tuần, cùng nhau theo dõi bảng xếp hạng leaderboard và truyền cảm hứng sống khỏe mỗi ngày.',
    supportPolicy: 'Bảng xếp hạng leaderboard định kỳ & giải truyền cảm hứng cho các thành viên duy trì nhịp tập đều đặn.',
    coverImage: CLUB_MEDIA.runners,
    members: 15,
    memberRoles: [
      { personId: 'u-khoa', clubRole: 'Đầu mối cộng đồng', joinedLabel: 'Từ 2026' },
      { personId: 'u-an', clubRole: 'Thành viên tích cực', joinedLabel: 'Từ 2026' },
      { personId: 'u-huy', clubRole: 'Thành viên', joinedLabel: 'Tháng 10/2026' },
      { personId: 'u-mai', clubRole: 'Thành viên', joinedLabel: 'Từ 2026' },
      { personId: 'u-ngoc', clubRole: 'Media & Hình ảnh', joinedLabel: 'Từ 2026' },
      { personId: 'u-linh', clubRole: 'Thành viên', joinedLabel: 'Từ 2026' },
    ],
    schedule: 'Mục tiêu 5 km/tuần (linh hoạt)',
    location: 'Cộng đồng iRace · Toàn công ty',
    leadId: 'u-khoa',
    leadName: 'Dương Thu Phương',
    slackChannel: '#irace',
    sessions: [
      {
        id: 'ses-run-1',
        title: 'Long Run 5K / 10K · Chuẩn bị mùa giải Xuân 2027',
        dayTile: { month: 'TH11', day: '28' },
        timeLabel: 'Thứ 7 · 06:30 – 08:30',
        location: 'Vườn hoa Lạc Long Quân · Hồ Tây',
        hostName: 'Ngô Minh Khoa',
        goingCount: 28,
        status: 'upcoming',
        highlights: [
          'Khởi động kỹ khớp gối & cổ chân 10 phút cùng pacer',
          'Chia 3 nhóm pace (5km nhẹ nhàng · 8km vừa · 10km tempo)',
          'Cà phê sữa đá & ăn sáng giao lưu ven hồ lúc 08:00',
        ],
      },
      {
        id: 'ses-run-2',
        title: 'Easy Recovery Run & Hướng dẫn kỹ thuật tiếp đất cho Newbie',
        dayTile: { month: 'TH12', day: '05' },
        timeLabel: 'Thứ 7 · 06:30 – 08:15',
        location: 'Cổng Công viên Thống Nhất',
        hostName: 'Nguyễn Việt Dũng',
        goingCount: 19,
        status: 'upcoming',
        highlights: [
          'Dành riêng cho iKamer mới bắt đầu chạy 3km–5km',
          'Kiểm tra dáng chạy & cách hít thở đều nhịp 3-2',
        ],
      },
      {
        id: 'ses-run-past',
        title: 'iKame Autumn Run 2026 — Bước chạy gắn kết',
        dayTile: { month: 'TH11', day: '24' },
        timeLabel: 'Chủ nhật · 06:30 – 09:30',
        location: 'Hồ Tây · Hà Nội',
        hostName: 'COM × Runners Club',
        goingCount: 142,
        status: 'past',
      },
    ],
    posts: [
      {
        id: 'cp-run-1',
        authorId: 'u-khoa',
        authorName: 'Ngô Minh Khoa',
        authorRole: 'Chủ nhiệm CLB',
        timeLabel: 'Hôm nay · 08:30',
        pinned: true,
        title: 'Chốt cung đường 5K & 10K sáng Thứ 7 (28/11) + đăng ký áo CLB đợt mới',
        content:
          'Cuối tuần này thời tiết Hà Nội se lạnh 19°C siêu lý tưởng để chạy ven Hồ Tây! Mọi người bấm "Giữ chỗ buổi này" ở cột phải để mình chuẩn bị đủ nước điện giải và trái cây nhé.\n\nBạn nào đã tham gia từ 3 buổi nhớ điền size áo dry-fit mẫu 2027 trong bình luận bên dưới luôn nha!',
        imageUrl: FEED_MEDIA.album1,
        imageCaption: 'Cung đường bình minh Hồ Tây cực đẹp của anh chị em Runners tuần trước.',
        likedBy: ['u-an', 'u-huy', 'u-mai', 'u-linh'],
        comments: [
          {
            id: 'cpc-1',
            authorId: 'u-huy',
            authorName: 'Phạm Gia Huy',
            content: 'Em đăng ký nhóm Pace 7:00 với áo size M ạ! Lần đầu chạy cùng CLB mê luôn.',
            timeLabel: 'Hôm nay · 08:52',
          },
        ],
      },
      {
        id: 'cp-run-2',
        authorId: 'u-an',
        authorName: 'Nguyễn Việt Dũng',
        authorRole: 'Pace Leader 6:30',
        timeLabel: '2 ngày trước',
        title: 'Khoe nhẹ thành tích & ảnh về đích Autumn Run tuần qua',
        content:
          'Vui nhất là thấy rất nhiều bạn lần đầu tiên hoàn thành trọn vẹn 5km không dừng nghỉ. Hẹn cả nhà sáng thứ 7 tiếp tục giữ phong độ và nạp cà phê muối nhé!',
        imageUrl: FEED_MEDIA.album2,
        imageCaption: 'Khoảnh khắc nhận huy chương & cà phê sáng ven Hồ Tây.',
        likedBy: ['u-khoa', 'u-ngoc', 'u-mai'],
        comments: [],
      },
    ],
    gallery: [
      { id: 'g-r1', url: FEED_MEDIA.album1, caption: 'Đội hình xuất phát rực rỡ sáng sớm Hồ Tây', dateLabel: '24/11/2026' },
      { id: 'g-r2', url: FEED_MEDIA.album2, caption: 'Huy chương finisher & cà phê sáng sau vạch đích', dateLabel: '24/11/2026' },
      { id: 'g-r3', url: FEED_MEDIA.album4, caption: 'Buổi tổng kết và giao lưu thành viên mới tại Pantry', dateLabel: '18/11/2026' },
    ],
  },
  {
    id: 'club-ai',
    name: 'AI & Vibe Coding Guild',
    slogan: 'Biến ý tưởng thành công cụ chạy thật trong một buổi trưa cùng AI Agent.',
    category: 'Học thuật',
    desc: 'Cùng khám phá AI Agents, MCP workflow, Vibe Coding mini-app nội bộ và chia sẻ case study thực chiến.',
    fullDesc:
      'Không gian thực hành mở dành cho cả PM, Designer, Dev, QA lẫn Ops. Chúng mình không chỉ nói lý thuyết mà cùng nhau demo trực tiếp mini-app tự dựng, chia sẻ bộ prompt/agent đã tiết kiệm hàng giờ làm việc thực tế và cùng xây chuẩn AI-Native tại iKame.',
    supportPolicy: 'iKame cấp ngân sách tài khoản AI Pro & tài trợ cơm trưa cho các buổi Lunch & Demo.',
    coverImage: CLUB_MEDIA.aiGuild,
    members: 58,
    memberRoles: [
      { personId: 'u-an', clubRole: 'Chủ nhiệm CLB', joinedLabel: 'Từ 2025' },
      { personId: 'u-mai', clubRole: 'Core Mentor · Product AI', joinedLabel: 'Từ 2025' },
      { personId: 'u-huy', clubRole: 'MCP & Frontend Lead', joinedLabel: 'Tháng 10/2026' },
      { personId: 'u-khoa', clubRole: 'QA Agent Builder', joinedLabel: 'Từ 2025' },
      { personId: 'u-linh', clubRole: 'Data & Prompt Curator', joinedLabel: 'Từ 2025' },
    ],
    schedule: '12:15 Thứ 4 cách tuần',
    location: 'Pantry Lounge Tầng 4 & Google Meet',
    leadId: 'u-an',
    leadName: 'Nguyễn Việt Dũng',
    slackChannel: '#club-ai-native',
    sessions: [
      {
        id: 'ses-ai-1',
        title: 'Lunch & Demo: Tự động hoá review PRD & sinh QA Checklist bằng Agent',
        dayTile: { month: 'TH12', day: '02' },
        timeLabel: 'Thứ 4 · 12:15 – 13:15',
        location: 'Pantry Lounge Tầng 4 & Google Meet',
        hostName: 'Nguyễn Việt Dũng',
        goingCount: 34,
        status: 'upcoming',
        highlights: [
          'Live demo PM Agent đọc feedback khách hàng và tự đề xuất backlog',
          'Demo QA Agent sinh test-case edge case từ tài liệu PRD trên iWiki',
          'Mở 15 phút Vibe Coding Challenge — 10 phút dựng mini-tool trực tiếp',
        ],
      },
      {
        id: 'ses-ai-2',
        title: 'Workshop: Kết nối MCP Server cho iCheck, iGoal và Google Calendar',
        dayTile: { month: 'TH12', day: '16' },
        timeLabel: 'Thứ 4 · 12:15 – 13:15',
        location: 'Hội trường Sáng Tạo · Tầng 5',
        hostName: 'Phạm Gia Huy',
        goingCount: 22,
        status: 'upcoming',
        highlights: [
          'Thực hành gọi tool đọc/ghi chuẩn Human-in-the-loop',
          'Chia sẻ template MCP dùng chung của iKame',
        ],
      },
    ],
    posts: [
      {
        id: 'cp-ai-1',
        authorId: 'u-an',
        authorName: 'Nguyễn Việt Dũng',
        authorRole: 'Chủ nhiệm CLB',
        timeLabel: 'Hôm nay · 09:20',
        pinned: true,
        title: 'Mở đăng ký slot demo 5 phút cho buổi Lunch & Demo Thứ 4 (02/12)',
        content:
          'Buổi thứ 4 tuần tới chúng mình sẽ cùng mổ xẻ bộ đôi PM Agent + QA Agent đang chạy thực tế ở team BM. Ngoài phần demo chính, CLB dành sẵn 2 slot "Show & Tell 5 phút" cho bất kỳ ai muốn khoe một prompt, workflow hay mini-app vừa tự vibe-code gần đây.\n\nComment ngay bên dưới nếu bạn muốn lên sóng nhé — có sẵn cơm trưa và trà sữa từ ngân sách CLB!',
        imageUrl: FEED_MEDIA.album3,
        imageCaption: 'Phiên brainstorm luồng AI-Native & thử nghiệm Agent tuần trước tại tầng 5.',
        likedBy: ['u-mai', 'u-huy', 'u-khoa', 'u-linh'],
        comments: [
          {
            id: 'cpc-ai-1',
            authorId: 'u-khoa',
            authorName: 'Ngô Minh Khoa',
            content: 'Mình đăng ký 1 slot 5 phút khoe bộ QA Agent tự bắt lỗi phân quyền nhé!',
            timeLabel: 'Hôm nay · 09:40',
          },
        ],
      },
      {
        id: 'cp-ai-2',
        authorId: 'u-mai',
        authorName: 'Nguyễn Đức Long',
        authorRole: 'Core Mentor · Product AI',
        timeLabel: 'Hôm qua · 16:05',
        title: 'Tổng hợp 5 nguyên tắc viết System Prompt sắc gọn cho báo cáo Checkpoint',
        content:
          'Mình vừa đúc kết lại checklist ngắn trên iWiki để mọi người nhờ AI tổng hợp báo cáo tuần/Checkpoint trên iGoal mà không bị văn phong chung chung. Điểm quan trọng nhất: luôn cung cấp ngữ cảnh mục tiêu EKS + số liệu thật trước khi yêu cầu viết.',
        imageUrl: FEED_MEDIA.videoPoster,
        imageCaption: 'Góc trao đổi nhanh giữa team Product & Engineering sau buổi Coffee Talk.',
        likedBy: ['u-an', 'u-huy'],
        comments: [],
      },
    ],
    gallery: [
      { id: 'g-a1', url: FEED_MEDIA.album3, caption: 'Buổi Workshop Vibe Coding & AI Agent', dateLabel: '25/11/2026' },
      { id: 'g-a2', url: FEED_MEDIA.videoPoster, caption: 'Coffee Talk chia sẻ case study AI-Native', dateLabel: '22/11/2026' },
      { id: 'g-a3', url: FEED_MEDIA.workspacePhoto, caption: 'Không gian làm việc & thử nghiệm sản phẩm tầng 5', dateLabel: '18/11/2026' },
    ],
  },
  {
    id: 'club-badminton',
    name: 'CLB Cầu lông iKame',
    slogan: 'Vào sân là hết mình — giải toả căng thẳng mỗi tối Thứ Năm cùng những pha cầu đẹp mắt.',
    category: 'Thể thao',
    desc: 'CLB cầu lông chính thức của iKame sinh hoạt tối Thứ Năm hàng tuần tại 115 Quán Thánh, Ba Đình.',
    fullDesc:
      'Một trong hai CLB thể thao chính thức được giới thiệu trong sổ tay Sports & Clubs của iKame. Dù bạn mới tập cầm vợt hay đã đánh lâu năm, luôn có cặp đánh vừa sức và không khí cổ vũ sôi nổi mỗi tối Thứ Năm.',
    supportPolicy: 'Hoạt động CLB thể thao chính thức theo quy định Sports & Clubs của iKame.',
    coverImage: CLUB_MEDIA.badminton,
    members: 32,
    memberRoles: [
      { personId: 'u-mai', clubRole: 'Điều phối CLB', joinedLabel: 'Từ 2024' },
      { personId: 'u-khoa', clubRole: 'Thành viên', joinedLabel: 'Từ 2024' },
      { personId: 'u-huy', clubRole: 'Thành viên', joinedLabel: 'Tháng 11/2026' },
    ],
    schedule: '20:00 – 21:30 Thứ Năm',
    location: '115 Quán Thánh, Ba Đình',
    leadName: 'Giang (Đầu mối CLB)',
    slackChannel: '#club-badminton',
    sessions: [
      {
        id: 'ses-bad-1',
        title: 'Đánh đôi giao lưu & chọn cặp giải Quý 4 (iKame Smash Open)',
        dayTile: { month: 'TH12', day: '01' },
        timeLabel: 'Thứ 3 · 18:00 – 20:00',
        location: 'Nhà thi đấu Cầu Giấy (Sân 2, 3, 4)',
        hostName: 'Đặng Quốc Minh',
        goingCount: 18,
        status: 'upcoming',
        highlights: [
          'Sân 2 dành cho thành viên mới làm quen & khởi động nhẹ',
          'Sân 3 & 4 đánh đôi giao hữu tính điểm vui cho mùa giải Q4',
          'CLB có sẵn 4 vợt dự phòng cho bạn muốn ra sân đánh thử',
        ],
      },
      {
        id: 'ses-bad-2',
        title: 'Tập kỹ thuật đập cầu & phòng thủ đôi nam nữ',
        dayTile: { month: 'TH12', day: '03' },
        timeLabel: 'Thứ 5 · 18:00 – 20:00',
        location: 'Nhà thi đấu Cầu Giấy (Sân 2, 3, 4)',
        hostName: 'Nguyễn Đức Long',
        goingCount: 15,
        status: 'upcoming',
      },
    ],
    posts: [
      {
        id: 'cp-bad-1',
        authorId: 'u-mai',
        authorName: 'Nguyễn Đức Long',
        authorRole: 'Điều phối nữ',
        timeLabel: 'Hôm qua · 17:30',
        pinned: true,
        title: 'Mở đăng ký cặp đôi cho giải giao hữu iKame Smash Open Quý 4',
        content:
          'Giải đấu cuối năm sẽ có 2 nội dung: Đôi Nam và Đôi Nam-Nữ theo thể thức chia bảng đánh vòng tròn để ai cũng được đánh ít nhất 3 trận. Bấm giữ chỗ buổi Thứ 3 để ghép cặp và khởi động ngay nhé!',
        imageUrl: CLUB_MEDIA.badminton,
        imageCaption: 'Không khí sân cầu lông sôi nổi tối Thứ 5 tuần trước.',
        likedBy: ['u-khoa', 'u-huy', 'u-an'],
        comments: [],
      },
    ],
    gallery: [
      { id: 'g-b1', url: CLUB_MEDIA.badminton, caption: 'Trận đánh đôi căng thẳng tối thứ 5', dateLabel: '26/11/2026' },
      { id: 'g-b2', url: FEED_MEDIA.album2, caption: 'Nạp nước & cười thả ga sau giờ thi đấu', dateLabel: '20/11/2026' },
    ],
  },
  {
    id: 'club-boardgame',
    name: 'Boardgame & Friday Lounge',
    slogan: 'Thứ 6 không vội — ngồi lại bên bàn game, tiếng cười và những cú lật kèo khó đoán.',
    category: 'Giải trí',
    desc: 'Catan, Splendor, Ma Sói, Codenames và giao hữu thư giãn tối thứ 6 mỗi tuần tại văn phòng.',
    fullDesc:
      'Điểm hẹn nhẹ nhàng sau một tuần chạy nước rút. Tủ game tầng 5 của CLB hiện có hơn 25 tựa từ siêu dễ học trong 3 phút (Codenames, Dixit, Uno No Mercy) đến chiến thuật sâu (Catan, Azul, Splendor, Terraforming Mars).',
    supportPolicy: 'iKame tài trợ tủ boardgame cập nhật hàng quý + đồ ăn nhẹ & trà trái cây mỗi tối thứ 6.',
    coverImage: CLUB_MEDIA.boardgame,
    members: 39,
    memberRoles: [
      { personId: 'u-huy', clubRole: 'Chủ nhiệm · Game Master', joinedLabel: 'Tháng 10/2026' },
      { personId: 'u-ngoc', clubRole: 'Hậu cần & Đồ ăn nhẹ', joinedLabel: 'Từ 2024' },
      { personId: 'u-linh', clubRole: 'Chiến thần Ma Sói', joinedLabel: 'Từ 2025' },
    ],
    schedule: '17:45 Thứ 6 hàng tuần',
    location: 'Khu sinh hoạt chung · Tầng 5',
    leadId: 'u-huy',
    leadName: 'Phạm Gia Huy',
    slackChannel: '#club-boardgame',
    sessions: [
      {
        id: 'ses-bg-1',
        title: 'Friday Night: Đập hộp Azul & giải đấu nhỏ Codenames',
        dayTile: { month: 'TH11', day: '27' },
        timeLabel: 'Thứ 6 · 17:45 – 20:00',
        location: 'Khu sinh hoạt chung · Tầng 5',
        hostName: 'Phạm Gia Huy',
        goingCount: 14,
        status: 'upcoming',
        highlights: [
          'Bàn 1: Codenames đồng đội (6–10 người, dễ chơi cho newbie)',
          'Bàn 2: Catan & Azul chiến thuật (4 người)',
          'Pizza & trà đào cam sả sẵn sàng từ 18:00',
        ],
      },
    ],
    posts: [
      {
        id: 'cp-bg-1',
        authorId: 'u-huy',
        authorName: 'Phạm Gia Huy',
        authorRole: 'Chủ nhiệm · Game Master',
        timeLabel: 'Hôm nay · 11:00',
        pinned: true,
        title: 'Tủ game tầng 5 vừa về thêm Azul & Splendor Duel!',
        content:
          'Tối nay thứ 6 mọi người đừng về vội nhé, 17:45 tụ họp ở khu sinh hoạt chung tầng 5 để đập hộp 2 bộ game mới tinh. Ai chưa biết luật yên tâm mình hướng dẫn 3 phút là chơi mượt ngay!',
        imageUrl: CLUB_MEDIA.boardgame,
        imageCaption: 'Góc bàn game rộn ràng tiếng cười tối thứ 6 tuần trước.',
        likedBy: ['u-ngoc', 'u-linh', 'u-an'],
        comments: [],
      },
    ],
    gallery: [
      { id: 'g-bg1', url: CLUB_MEDIA.boardgame, caption: 'Kèo chiến thuật căng não nhưng cực vui tối Thứ 6', dateLabel: '20/11/2026' },
      { id: 'g-bg2', url: FEED_MEDIA.album4, caption: 'Nạp cà phê và bàn chiến thuật trước giờ chơi', dateLabel: '15/11/2026' },
    ],
  },
  {
    id: 'club-english',
    name: 'iKame English Toastmasters',
    slogan: 'Nói tiếng Anh tự nhiên, trình bày sản phẩm tự tin trong không gian không áp lực.',
    category: 'Kỹ năng',
    desc: 'Luyện giao tiếp tiếng Anh công sở, thuyết trình sản phẩm và phản biện tự tin không áp lực.',
    fullDesc:
      'Vì sản phẩm của iKame vươn ra toàn cầu, CLB tạo ra môi trường thực hành tiếng Anh thân thiện 100% không phán xét. Mỗi tuần có một chủ đề thực tế: product pitch 3 phút, thảo luận xu hướng công nghệ và Q&A cùng khách mời.',
    supportPolicy: 'iKame hỗ trợ tài liệu học tập & mời khách mời bản ngữ giao lưu mỗi tháng 1 buổi.',
    coverImage: CLUB_MEDIA.english,
    members: 31,
    memberRoles: [
      { personId: 'u-linh', clubRole: 'Chủ nhiệm · Host', joinedLabel: 'Từ 2024' },
      { personId: 'u-ngoc', clubRole: 'Topic Curator', joinedLabel: 'Từ 2025' },
      { personId: 'u-mai', clubRole: 'Feedback Mentor', joinedLabel: 'Từ 2024' },
    ],
    schedule: '17:30 Thứ 4 hàng tuần',
    location: 'Grow Everyday (20th) · Tầng 20',
    leadId: 'u-linh',
    leadName: 'Vũ Khánh Linh',
    slackChannel: '#club-english',
    sessions: [
      {
        id: 'ses-eng-1',
        title: 'Topic #19: Pitching a Product Idea in 3 Minutes',
        dayTile: { month: 'TH12', day: '02' },
        timeLabel: 'Thứ 4 · 17:30 – 18:45',
        location: 'Grow Everyday (20th) · Tầng 20',
        hostName: 'Vũ Khánh Linh',
        goingCount: 16,
        status: 'upcoming',
        highlights: [
          'Warm-up game 10 phút: Describe the App without its Name',
          '3-minute Product Pitch + góp ý thân thiện theo cấu trúc Glow & Grow',
        ],
      },
    ],
    posts: [
      {
        id: 'cp-eng-1',
        authorId: 'u-linh',
        authorName: 'Vũ Khánh Linh',
        authorRole: 'Chủ nhiệm · Host',
        timeLabel: '2 ngày trước',
        pinned: true,
        title: 'Bộ câu mở đầu tự nhiên khi trình bày Demo sản phẩm bằng tiếng Anh',
        content:
          'Mình gửi trước 6 mẫu câu chuyển ý gọn gàng cho chủ đề Pitching tuần này. Bạn nào lần đầu tham gia hoàn toàn có thể ngồi nghe và tham gia phần trò chơi warm-up trước nhé!',
        imageUrl: CLUB_MEDIA.english,
        imageCaption: 'Phiên chia sẻ đầy hào hứng tại phòng Grow Everyday (20th) tuần trước.',
        likedBy: ['u-ngoc', 'u-mai'],
        comments: [],
      },
    ],
    gallery: [
      { id: 'g-e1', url: CLUB_MEDIA.english, caption: 'Phiên thuyết trình & phản biện thân thiện tại Grow Everyday (20th)', dateLabel: '25/11/2026' },
      { id: 'g-e2', url: FEED_MEDIA.workspacePhoto, caption: 'Chuẩn bị slide & luyện tập nhóm nhỏ trước giờ G', dateLabel: '18/11/2026' },
    ],
  },
  {
    id: 'club-coffee',
    name: 'CLB Bóng đá iKame',
    slogan: 'Cháy hết mình trên sân cỏ mỗi chiều Thứ Ba cùng anh em các đơn vị tại iKame.',
    category: 'Thể thao',
    desc: 'CLB bóng đá chính thức sinh hoạt lúc 17:30 Thứ Ba hàng tuần tại khu vực Trường Chinh / Cầu Phương Liệt, Thanh Xuân.',
    fullDesc:
      'CLB thể thao truyền thống của đại gia đình iKame theo sổ tay Sports & Clubs — nơi các thành viên từ nhiều phòng ban cùng rèn luyện thể lực, giao hữu nội bộ và gắn kết sau giờ làm mỗi chiều Thứ Ba.',
    supportPolicy: 'CLB thể thao chính thức theo chương trình Sports & Clubs (cùng bóng bàn, bóng rổ, đá cầu).',
    coverImage: CLUB_MEDIA.runners,
    members: 28,
    memberRoles: [
      { personId: 'u-an', clubRole: 'Đầu mối & Đội trưởng', joinedLabel: 'Từ 2024' },
      { personId: 'u-mai', clubRole: 'Thành viên', joinedLabel: 'Từ 2024' },
      { personId: 'u-linh', clubRole: 'Thành viên', joinedLabel: 'Từ 2025' },
    ],
    schedule: '17:30 Thứ Ba hàng tuần',
    location: 'Khu Trường Chinh / Cầu Phương Liệt, Thanh Xuân',
    leadId: 'u-an',
    leadName: 'Linh (Đầu mối CLB)',
    slackChannel: '#club-football',
    sessions: [
      {
        id: 'ses-book-1',
        title: 'Giao hữu nội bộ chiều Thứ Ba · Khởi động mùa cuối năm',
        dayTile: { month: 'TH12', day: '01' },
        timeLabel: 'Thứ Ba · 17:30 – 19:00',
        location: 'Khu Trường Chinh / Cầu Phương Liệt, Thanh Xuân',
        hostName: 'Linh (Đầu mối CLB)',
        goingCount: 18,
        status: 'upcoming',
        highlights: [
          'Chia 2 đội giao hữu 7v7 sau giờ làm',
          'Chào đón mọi thành viên mới tham gia rèn luyện sức khỏe',
        ],
      },
    ],
    posts: [
      {
        id: 'cp-book-1',
        authorId: 'u-ngoc',
        authorName: 'Lê Bảo Ngọc',
        authorRole: 'Chủ nhiệm · Thủ thư',
        timeLabel: '3 ngày trước',
        pinned: true,
        title: 'Tủ sách tầng 4 vừa về thêm 12 đầu sách mới tháng 11!',
        content:
          'Trong đợt sách mới có "Inspired", "Continuous Discovery Habits", "Atomic Habits" bản mới và 4 cuốn tản văn cực chill. Mọi người ghé Pantry mượn miễn phí và hẹn sáng thứ 5 cùng nhâm nhi pour-over nhé!',
        imageUrl: CLUB_MEDIA.bookCoffee,
        imageCaption: 'Góc cà phê sáng thân quen mỗi sáng Thứ 5 tại Pantry tầng 4.',
        likedBy: ['u-an', 'u-linh'],
        comments: [],
      },
    ],
    gallery: [
      { id: 'g-c1', url: CLUB_MEDIA.bookCoffee, caption: 'Sáng thứ 5 ấm cúng bên tách cà phê và câu chuyện sách hay', dateLabel: '21/11/2026' },
      { id: 'g-c2', url: FEED_MEDIA.videoPoster, caption: 'Góc trò chuyện thân mật tại Pantry Lounge', dateLabel: '14/11/2026' },
    ],
  },
];
