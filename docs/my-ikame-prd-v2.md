# My iKame — Tài liệu Yêu cầu Sản phẩm Gốc (Master PRD v2.0)

| Thông tin tài liệu | Chi tiết |
|---|---|
| **Tên sản phẩm** | **My iKame** — Nền tảng Trải nghiệm Nhân viên & Hệ sinh thái Ứng dụng Nội bộ hợp nhất |
| **Phiên bản tài liệu** | **v2.0 (Master PRD — Tài liệu gốc chính thức)** |
| **Ngày cập nhật** | 01/12/2026 |
| **Chủ sở hữu (Owner)** | Nguyễn Việt Dũng (PM, Team Business Management Platform) |
| **Cơ sở đặc tả** | Sản phẩm hiện hành `prototype-v2/` (nhánh `master`, commit `6530a23`) · Design System `ikame-internal-ui-design` · Kế thừa bối cảnh từ PRD v1.0 (`docs/my-ikame-prd.md`) |
| **Người duyệt (Sign-off)** | Nguyễn Đức Long (BM Lead) · Nghĩa (CTO / AI Platform) · Nguyễn Thị Nguyệt (P&OD) · Vân, Thanh Hường (COM) · Sang Trần (IT Platform) |
| **Trạng thái** | Sẵn sàng duyệt liên phòng ban (Product → Design → Architecture → Engineering) |

> **Quy ước trạng thái trong tài liệu:**
> - **Mức ưu tiên:** **P0** (Bắt buộc cho giai đoạn đó) · **P1** (Quan trọng, nên có) · **P2** (Mở rộng sau)
> - **Trạng thái Prototype (`prototype-v2`):** ✅ Đã có tương tác đầy đủ (dữ liệu mô phỏng phía client) · 🟡 Đã có một phần / mô phỏng quy trình · ⬜ Chưa có (cần triển khai ở Backend/Production)
> - Mọi chỉ số hiển thị trong prototype (WAER 71%, WAU 78%, số sao ứng dụng…) là **dữ liệu mẫu phục vụ kiểm chứng UX**, không phải số đo vận hành thật.

---

## 1. Tóm tắt điều hành (Executive Summary)

**My iKame** là **nền tảng trải nghiệm nhân viên hợp nhất (Unified Employee Experience Suite)** của iKame — điểm khởi đầu duy nhất cho mọi ngày làm việc của iKamer trên cả Web và Mobile Web.

So với định hướng ban đầu ở v1.0 (chỉ dừng ở cổng truyền thông và deep-link rời rạc), phiên bản **My iKame v2.0** nâng cấp thành mô hình **Multi-App Workspace theo phong cách Google Workspace kết hợp bản sắc Cam iKame**:

1. **Một Shell hợp nhất — 5 Trải nghiệm liền mạch trên thanh Topbar:** `My iKame` (App tổng điều phối công việc hằng ngày) cùng 4 ứng dụng lõi tích hợp trực tiếp (`iCheck`, `iGoal`, `iCom`, `iWiki`), tự động đổi thanh điều hướng bên trái (Dynamic Sidebar) theo đúng ứng dụng đang mở.
2. **Một tài khoản SSO — Mở rộng sang toàn hệ sinh thái & Nền tảng Mở:** Kết nối một lần đăng nhập tới 5 hệ thống vệ tinh (`ITPlatform`, `iRefer`, `iFinance`, `iHiring`, `HRIS`) và cho phép các đội ngũ nội bộ tự đăng ký công cụ riêng (Quick Link → Native qua **iKame App Kit**).
3. **4 Lăng kính theo vai trò (Role-Adaptive Lenses):** Tự động điều chỉnh giao diện, quyền xem, danh sách việc cần làm và gợi ý hỗ trợ theo vai trò thực tế từ HRIS/SSO: **iKamer**, **iKamer · Người mới (<60 ngày)**, **Manager**, và **COM Admin**.
4. **Trợ lý AI hành động có kiểm soát (Human-in-the-Loop via MCP):** Không tự xây LLM/intelligence cục bộ; đóng vai trò client chuẩn kết nối **MCP Framework dùng chung toàn iKame** — luôn trích dẫn nguồn theo quyền đọc và bắt buộc người dùng xem lại/xác nhận trước khi ghi dữ liệu.

---

## 2. Bối cảnh & Bài toán cần giải quyết

### 2.1 Bối cảnh chiến lược
- **Gắn trực tiếp OKR Team BM H2/2026:** Đưa My iKame, iGoal và iWiki thành bộ sản phẩm nội bộ tạo giá trị thực chất (Mục tiêu My iKame: WAU ≥ 80%, điểm hài lòng trung bình ≥ 4/5, 100% nhân sự mới đi qua hành trình Onboarding 60 ngày).
- **Bài học từ Pilot H1/2026:** Bản v3 trước đây có tín hiệu tương tác thực (WAU > 60%, DAU > 43% trên nhóm 30 người) nhưng vướng 2 điểm nghẽn lớn: (1) cơ chế gamification EXP/coin gây khó hiểu và thiếu gắn kết với công việc thật; (2) thiếu hạ tầng thông báo có quy tắc khiến nội dung bị trôi.
- **Hạ tầng nền đã sẵn sàng tại iKame:** Platform SSO toàn công ty (ra mắt 18/11/2026 cho iGoal, iWiki, iCheck), HRIS (nguồn sự thật nhân sự), ITPlatform (thay thế Asana cho ticket IT từ 15/09/2026), iGoal V2 (05/11/2026), iFinance mới (13/11/2026), và MCP Framework chuẩn hoá dùng chung (AI Platform).

### 2.2 Các vấn đề trọng tâm cần giải quyết

| Mã | Vấn đề hiện tại | Đối tượng chịu ảnh hưởng | Giải pháp của My iKame v2.0 |
|---|---|---|---|
| **P1** | Thông tin chính thống rải rác trên Facebook Group, Slack, Drive; COM không đo được ai đã đọc và xác nhận chính sách bắt buộc. | Toàn bộ iKamer, COM | **iCom (iKame Feed)** hợp nhất tin chính thống + xác nhận đọc bắt buộc (có audit trail & nhắc tự động tối đa 3 lần) + **Tổng quan COM**. |
| **P2** | Chuyển qua lại 5–7 tab rời rạc mỗi sáng (iCheck, iGoal, iWiki, ITPlatform, Calendar, Asana) mới biết hôm nay cần làm gì. | Toàn bộ iKamer | **Trang chủ `/home`** gom 1 chạm: Chấm công, Việc cần xử lý (deterministic), Lịch họp, Tin nổi bật + **Topbar chuyển app tức thì (`Alt+1..5`)**. |
| **P3** | Tạo đơn từ (phép, WFH, IT, thanh toán, đặt phòng họp) nằm rải ở nhiều hệ thống với quy trình rời rạc. | Toàn bộ iKamer, Manager | **Đề xuất hợp nhất (`/my-requests`)** + **Tìm phòng họp thông minh** + **Trợ lý AI soạn đơn có xác nhận** (qua MCP). |
| **P4** | Sự kiện đăng ký qua Google Form, ảnh lưu rời ở nhiều link Drive, không có khảo sát phản hồi; sinh hoạt CLB thiếu nơi tập trung. | iKamer, COM | **iCom Events** (RSVP 1 chạm, waitlist tự động, xuất `.ics`, album + khảo sát) & **Không gian CLB riêng (`/icom/clubs`)**. |
| **P5** | Nhân sự mới thiếu lộ trình hội nhập 60 ngày rõ ràng (80% quyết định gắn bó diễn ra trong 90 ngày đầu). | Người mới, Manager, P&OD | **Hành trình 60 ngày (`/onboarding`)** tự kích hoạt theo `joinedAt`, 4 cột mốc, 12 quest, Buddy, khảo sát mốc 30/60 ngày. |
| **P6** | Quản lý thiếu tín hiệu sớm về mức độ gắn kết và nhịp công việc của đội ngũ, thường chỉ phát hiện khi đã phát sinh vấn đề. | Manager, P&OD | **Không gian Quản lý (`/manager/*`)**: Nhịp team (WAER), Tín hiệu sớm (không chấm điểm giám sát), Hồ sơ 360°, duyệt đơn tập trung. |
| **P7** | Các đội ngũ tự xây nhiều công cụ nhỏ & mini-app AI (iMarket, iKamera, iQA…) nhưng phân mảnh, thiếu kênh phân phối và chuẩn UI/SSO. | Các team Product/Tech/Ops | **App Hub & Nền tảng Mở (`/apps`)** với lộ trình 2 mức (Quick Link → Native via **iKame App Kit**). |

---

## 3. Mục tiêu, Phi mục tiêu & Đo lường Thành công

### 3.1 Mục tiêu & Chỉ số (KPIs / North Star)

| Mục tiêu | Chỉ số đo lường | Ngưỡng mục tiêu | Nguồn dữ liệu |
|---|---|---|---|
| **North Star** | **WAER** (Weekly Active Engagement Rate) | **≥ 65%** sau 8 tuần từ soft launch | Event log My iKame |
| **G1. Truyền thông chính thống** | Tỷ lệ xác nhận thông báo bắt buộc đúng hạn | **≥ 95%** | Event log `news_ack` |
| | Tỷ lệ đọc thông báo chính thức | **≥ 70%** | Event log `news_read` |
| **G2. Hội nhập nhân sự mới** | % nhân sự mới hoàn thành Hành trình 60 ngày | **100%** | HRIS `joinedAt` + `quest_complete` |
| | Điểm hài lòng Onboarding (khảo sát 30/60 ngày) | **≥ 80%** đánh giá ≥ 4/5 | Khảo sát mốc 30/60 |
| **G3. Trung tâm công việc hằng ngày** | % iKamer truy cập công cụ nội bộ qua My iKame | **≥ 80%** | SSO handoff & navigation log |
| | % iKamer xử lý ≥ 1 mục "Cần bạn xử lý" mỗi tuần | **≥ 60%** | Event log `digest_item_resolve` |
| **G4. Thói quen & Hài lòng** | **WAU** (Weekly Active Users) | **≥ 80%** sau 4 tuần từ launch | GA4 + SSO log |
| | Điểm hài lòng sản phẩm (CSAT) | **≥ 4.0 / 5.0** | Product Feedback & khảo sát định kỳ |
| **G5. Hiệu quả Trợ lý AI (khi mở MCP)** | Tỷ lệ hoàn tất tác vụ có duyệt (Ask → Receipt) | **≥ 75%** · Trung bình **≤ 30 giây** | MCP Audit Log |

> **Định nghĩa chuẩn của WAER:** Tỷ lệ iKamer thực hiện **≥ 1 hành động có nghĩa** trong tuần, gồm: xác nhận thông báo bắt buộc · đăng bài/gửi Kudos · cập nhật/check-in mục tiêu iGoal đúng hạn · gửi hoặc duyệt đề xuất · đăng ký sự kiện/CLB. **Chấm công hằng ngày KHÔNG tính vào WAER** (chỉ theo dõi tham chiếu) để tránh số liệu tăng trưởng ảo.

### 3.2 Phi mục tiêu (Non-Goals)
1. **Không thay thế công cụ chat realtime:** Slack tiếp tục đảm nhiệm trao đổi nhanh hằng ngày; My iKame chỉ kết nối gửi thông báo/nhắc việc qua Slack.
2. **Không nhân bản hoặc cho phép sửa dữ liệu HRIS gốc:** HRIS là nguồn sự thật duy nhất (Single Source of Truth); My iKame chỉ đọc, hiển thị nguồn/thời điểm đồng bộ và cung cấp nút *Báo sai dữ liệu → P&OD* hoặc mở iHRM.
3. **Không dùng Gamification EXP / Coin / Đổi thưởng:** Chỉ sử dụng **Huy hiệu cột mốc vòng đời** (30 ngày, 60 ngày, thâm niên 1/2/3 năm) và **Chuỗi chấm công đúng giờ** mang tính khích lệ nhẹ nhàng.
4. **Không duyệt trước (pre-moderation) bài viết người dùng:** Áp dụng cơ chế **lọc tự động tức thì + hậu kiểm**, bảo đảm tính cởi mở của văn hoá nội bộ.
5. **Không xây mô hình AI riêng ngoài MCP Framework:** Mọi khả năng đọc/ghi qua AI đều đi qua hạ tầng MCP chuẩn hoá và tôn trọng phân quyền server-side.
6. **Không biến Tín hiệu sớm thành công cụ chấm điểm hay giám sát nhân viên:** Không hiển thị cảnh báo đỏ hay điểm `%` cạnh tên nhân sự; mọi tín hiệu chỉ nhằm hỗ trợ quản lý quan tâm và gỡ vướng kịp thời.

---

## 4. Người dùng, Lăng kính & Quy tắc Ngữ cảnh

### 4.1 4 Lăng kính sử dụng

| Lăng kính (`LensKey`) | Vai trò HRIS (`RoleKey`) | Persona mẫu trong hệ thống | Câu hỏi trọng tâm | Điểm vào & Đặc quyền |
|---|---|---|---|---|
| **iKamer** (`ikamer`) | `member` | Nguyễn Việt Dũng (PM · Product Design) | *"Hôm nay tôi cần làm gì, có tin gì quan trọng?"* | `/home` · Đầy đủ luồng cá nhân, 4 sub-app, Đề xuất, Lịch, Hồ sơ, Hỗ trợ. |
| **iKamer · Người mới** (`ikamer_new`, overlay) | `member` + `joinedAt ≤ 60d` | Phạm Gia Huy (Frontend · Ngày 32/60) | *"Tôi đang ở cột mốc nào trong 60 ngày đầu?"* | Tự bật dải **Hành trình 60 ngày** trên `/home`, mục `/onboarding` ở sidebar và nhóm thông báo `onboarding`. |
| **Manager** (`manager`) | `member`, `manager` (+ `finance`) | Nguyễn Đức Long (Manager · M2) | *"Đội ngũ đang cần tôi gỡ vướng hay duyệt gì?"* | Mở thêm nhóm sidebar **Quản lý** (`/manager/overview`, `/manager/team`, `/manager/tasks`), Hồ sơ 360° trực thuộc, duyệt đơn, truy cập `iHiring`/`iFinance`/`BM Ops`. |
| **COM Admin** (`com_admin`) | `member`, `com_admin` | Lê Bảo Ngọc (Comms Lead) | *"Tin chính thống đã tới bao nhiêu người, ai chưa xác nhận?"* | Mở **Tổng quan COM** (`/icom/admin`), CMS đăng/ghim/push/nhắc tin chính thức, tạo sự kiện; không tự xác nhận hộ tin bắt buộc. |

### 4.2 Quy tắc lăng kính & phạm vi hiển thị
- **R-L1 (Xác định từ HRIS/SSO):** Quyền và lăng kính do SSO/HRIS cấp tự động; người có nhiều vai (ví dụ vừa là `member` vừa là `manager`) dùng chung một shell và thấy thêm section **Quản lý** ngay trên sidebar.
- **R-L2 (Bảo vệ biên quyền):** Truy cập route vượt quyền (ví dụ xem Hồ sơ 360° nhân sự không trực thuộc hoặc bài viết thuộc `audience` team khác) phải trả về màn hình **403 (`StatusPage`)** kèm nút quay về trang chủ đúng vai trò.
- **R-L3 (Overlay người mới tự động):** Không phải vai trò tách biệt; tự kích hoạt khi `ngày hiện tại − joinedAt ≤ 60 ngày` và tự ẩn khi hoàn tất kỳ hội nhập.
- **R-L4 (Lọc theo Audience ở mọi lối vào):** Nội dung giới hạn `audience` theo đơn vị/team phải được lọc đồng nhất ở server trên Feed, Carousel ghim, Home, Sự kiện, Tìm kiếm (`⌘K` & `/search`) và Trợ lý AI.
- **R-L5 (Mặc định ẩn):** Khi không có quyền truy cập ứng dụng hoặc dữ liệu, hệ thống ẩn hoàn toàn (không hiển thị tên hay trạng thái bị khoá).

---

## 5. Kiến trúc Trải nghiệm & Hệ thống Thiết kế (UX & Design System)

My iKame tuân thủ chuẩn thiết kế nội bộ **`ikame-internal-ui-design`** (**Cam iKame × Google Workspace Quiet Neutrals**), kết hợp vỏ giao diện bo tròn mềm mại (**Soft Rounded Floating Workspace Shell**).

### 5.1 Nguyên tắc thiết kế cốt lõi
1. **Quiet Chrome, Loud Content:** Không gian làm việc màu trắng (`#FFFFFF`) nổi mềm (`border-radius: 24px`, `max-width: 1120px`) trên nền canvas dịu (`#F8F9FA`) với viền hairline `1px` (`#E8EAED`).
2. **Màu sắc mang ngữ nghĩa, không trang trí thừa:** Danh mục trung tính dùng `--surface-2` (`#F1F3F4`); **Cam iKame** chỉ dành cho hành động chính, mục điều hướng đang chọn và liên kết quan trọng. Mọi trạng thái màu đều đi kèm nhãn chữ rõ ràng.
3. **Ngôn ngữ tự nhiên, gần gũi với người dùng cuối:** Không sử dụng thuật ngữ kỹ thuật trong giao diện (ví dụ: không viết "Canvas", "MCP", "PRD", "Mock" trên màn hình người dùng cuối — chỉ gọi tự nhiên là "Trợ lý AI", "Đề xuất nhanh", "bảng bên phải").
4. **Hỗ trợ, không giám sát:** Tránh các badge đỏ hay biểu đồ xếp hạng `%` gắn cạnh tên cá nhân; dùng ngôn ngữ hỗ trợ đồng hành.

### 5.2 Hệ thống Token chuẩn hoá (`tokens.css` & `ikame-ds-overrides.css`)

| Nhóm Token | Light Mode (Mặc định) | Dark Mode (`data-theme="dark"`) | Noel Mode (`data-theme="noel"`) | Mục đích sử dụng |
|---|---|---|---|---|
| **Brand Primary** (`--primary`) | `#F26522` | `#FF8A4C` | `#E03553` | Icon điểm nhấn, đường viền active, switch |
| **Primary CTA** (`--primary-cta` / hover) | `#C2410C` / `#9A3412` | `#FF8A4C` / `#FFA06B` | `#E03553` | Nút hành động chính (đạt chuẩn tương phản **WCAG AA ≥ 4.5:1**, Light = 5.18:1) |
| **Primary Text / Link** (`--primary-text`) | `#C2410C` | `#FF985E` | `#9CE6BE` | Chữ liên kết, mục sidebar active |
| **Primary Soft Fill** (`--primary-light`) | `#FFF3EC` (viền `#FDBA74`) | `rgba(242,101,34,.16)` | `#163D2C` | Nền pill đang chọn, callout ấm |
| **Canvas / Surface / Subtle** | `#F8F9FA` / `#FFFFFF` / `#F1F3F4` | `#111214` / `#181A1E` / `#22252B` | `#0D1613` / `#14201C` / `#1B2B25` | Nền vỏ shell · Thẻ nội dung · Ô nhập/chip |
| **Ink (`--text` / `--text-2` / `--muted`)** | `#202124` / `#3C4043` / `#5F6368` | `#E8EAED` / `#BDC1C6` / `#9AA0A6` | `#EDF5F1` / `#C4D9CF` / `#8CA89B` | Chữ chính · Nội dung · Metadata/caption |
| **Semantic (Info / Ok / Warn / Danger)** | `#E8F0FE/#1967D2` · `#E6F4EA/#137333` · `#FEF7E0/#9A5200` · `#FCE8E6/#C5221F` | Tối ưu tương phản Dark | Tối ưu tương phản Noel | Thông báo hệ thống, duyệt, cảnh báo, quá hạn |

- **Typography (Vietnamese-first):** `"Google Sans", "Plus Jakarta Sans", -apple-system, sans-serif` (chỉ dùng 3 độ dày `400 / 500 / 600`; tối thiểu `12px`); số liệu/ngày giờ bắt buộc dùng `tabular-nums`; mã kỹ thuật dùng `"Fira Code"`; chiều rộng đọc văn bản dài `72ch–78ch`.
- **Cấu trúc Shell & Responsive:**
  - Topbar cố định `64px` · Sidebar `248px` (thu gọn `68px`, tự thu gọn khi mở `/assistant`).
  - `≤ 1100px`: bố cục 2 cột (Home/Submit) chuyển sang 1 cột.
  - `≤ 960px`: Sidebar chuyển thành off-canvas drawer + hiện **Mobile Bottom Navigation** cố định `64px`.
  - `≤ 640px`: Toàn bộ vùng chạm tối thiểu `44px`, ô nhập liệu `font-size: 16px` (chống zoom tự động trên iOS Safari), modal/drawer mở rộng toàn màn hình.
  - Khởi tạo theme chống nhấp nháy (anti-FOUC inline script trong `index.html`) và tôn trọng `prefers-reduced-motion`.

---

## 6. Phạm vi & Lộ trình Phân kỳ Phát hành (Release Phasing)

Tài liệu gốc này đặc tả **toàn bộ sản phẩm đích (Full Suite v2.0)**, đồng thời chia rõ 4 giai đoạn triển khai để đội ngũ Engineering có thể phát hành nhanh theo giá trị gia tăng:

| Giai đoạn | Tên giai đoạn | Phạm vi cốt lõi | Điều kiện tiên quyết | Mục tiêu đo |
|---|---|---|---|---|
| **Phase 1 (Lite MVP)** | **Core Workplace Suite** | Shell hợp nhất + SSO · Topbar 4 app (`My iKame`, `iCheck`, `iGoal`, `iCom`) · Trang chủ `/home` (Chấm công, Việc hôm nay, Lịch, Tin nổi bật) · Đề xuất cơ bản (`/my-requests`) · Lịch (`/calendar`) · iCheck · iGoal · iCom (Feed, Xác nhận bắt buộc, Kudos, Sự kiện) · Thông báo cơ bản · Hồ sơ HRIS đọc · Tìm kiếm `⌘K` · Trung tâm hỗ trợ | Platform SSO · Adapter đọc/ghi cơ bản tới HRIS, iCheck, iGoal · Cam kết chuyển tin chính thống của COM | WAU ≥ 60% tuần đầu · Xác nhận bắt buộc ≥ 95% |
| **Phase 2** | **Knowledge, Clubs & COM Operations** | Tích hợp **iWiki** (Spaces, tìm kiếm toàn văn, Đã lưu, Đóng góp) · **Câu lạc bộ (`/icom/clubs`)** · **Tổng quan COM (`/icom/admin`)** kèm WAER & nhắc tự động 3 lần · Đề xuất đa hệ thống (thêm ITPlatform, iFinance, Tìm phòng họp) · Việc cần làm (`/my-tasks`) | iWiki 4.0 API · CMS COM + phân quyền Admin/Editor/Moderator | WAU ≥ 80% · WAER ≥ 65% |
| **Phase 3** | **AI Assistant (MCP) & Onboarding 60d** | **Trợ lý AI (`/assistant` + Spotlight `⌘J`)** kết nối 7 MCP Server (Human-in-the-loop) · **iWiki AI (3 chế độ)** · **Hành trình 60 ngày (`/onboarding`)** kèm tự động hoá mốc 30/60 ngày · Cổng dữ liệu nhạy cảm 5 phút (`Profile`) | MCP Framework chung (AI Platform) + Permission-aware Retrieval · Bộ quest chuẩn từ P&OD | 100% New iKamer đi Hành trình 60d · Tác vụ AI thành công ≥ 75% |
| **Phase 4** | **Manager Intelligence & Open Platform** | **Không gian Quản lý (`/manager/*`)**: Nhịp team, Tín hiệu sớm, Hồ sơ 360° · **App Hub & Nền tảng Mở (`/apps`)**: Custom Apps, Bảng xếp hạng, Topbar Quick Link pinning, **iKame App Kit** | Dữ liệu WAER thực ≥ 4 tuần · P&OD duyệt nguyên tắc Tín hiệu sớm · Chuẩn SDK/App Kit | CSAT ≥ 4.0/5 · Hệ sinh thái ứng dụng nội bộ mở rộng tự chủ |

> **Lưu ý quản trị phạm vi:** Trong giai đoạn Phase 1 (Lite MVP), các tính năng thuộc Phase 2–4 (`iWiki`, `Trợ lý AI`, `Custom Apps`, `Câu lạc bộ`, `Dashboard COM`) có thể gom gọn vào **1 mục duy nhất "Tính năng sắp ra mắt"** để giữ giao diện sạch mà vẫn truyền thông rõ lộ trình.

---

## 7. Đặc tả Yêu cầu Chức năng Chi tiết

### 7.1 Shell hợp nhất, Topbar thích ứng & Global Overlays
**Files tham chiếu:** `AppShell.tsx`, `Overlays.tsx`, `CommandSearchModal.tsx`, `StatusPage.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **SH-1** | **Topbar 3 vùng thích ứng:** Vùng A cố định 5 trải nghiệm lõi (`My iKame`, `iCheck`, `iGoal`, `iCom`, `iWiki` — hỗ trợ phím tắt `Alt+1..5` và chế độ *Thu gọn thông minh* / *Hiện đủ tên*); Vùng B cho phép ghim tối đa **4 Quick Link** cá nhân hoá; Vùng C nút `+` quản lý ghim/sắp xếp lên-xuống. | P0 (Vùng A) / P1 (Vùng B–C) | ✅ |
| **SH-2** | **Dynamic Context Sidebar:** Tự động đổi cây menu bên trái tương ứng ứng dụng đang chọn (`My iKame`, `iCheck`, `iGoal`, `iCom`, `iWiki`); thu gọn được (`248px ↔ 68px`); tự thu gọn khi vào không gian Trợ lý AI toàn màn hình và khôi phục khi rời đi. | P0 | ✅ |
| **SH-3** | **Tiện ích góc phải Topbar:** Nút tìm kiếm (`⌘K`/`Ctrl+K`), Chuông thông báo kèm badge số chưa đọc, Menu Trợ giúp (*Có gì mới*, *Góp ý sản phẩm*, *Trung tâm hỗ trợ*), Bộ chuyển giao diện (*Sáng / Tối / Noel* + tuỳ chọn hiệu ứng mùa), 9-dot App Launcher (lọc theo quyền, ưu tiên app yêu thích), Avatar dẫn về Hồ sơ. | P0 | ✅ |
| **SH-4** | **Nút nổi Trợ lý AI & Phím tắt `Ctrl/Cmd+J`:** Mở khung hỏi nhanh Spotlight giữa màn hình, nhận diện ngữ cảnh trang hiện tại, cho phép chuyển liền mạch sang `/assistant` toàn màn hình mà giữ nguyên lịch sử hội thoại. | P0 (P3) | ✅ |
| **SH-5** | **Modal Có gì mới (`WhatsNewModal`) & Góp ý sản phẩm (`ProductFeedbackModal`):** Lưu nhật ký phiên bản; form góp ý tự gắn ngữ cảnh màn hình đang mở, 4 phân loại (Ý tưởng / Trải nghiệm / Lỗi / Khen ngợi), đánh giá 1–5, tuỳ chọn nhận phản hồi qua Slack và sinh mã biên nhận `FB-XXXX`. | P1 | ✅ |
| **SH-6** | **Modal Chuyển tiếp SSO (`SsoHandoffModal`):** Hiển thị ảnh xem trước ứng dụng vệ tinh, mô tả năng lực, nút ghim/yêu thích, liên kết trang giới thiệu sản phẩm và mở đích qua phiên SSO hiện hành. | P0 | 🟡 (mô phỏng) |
| **SH-7** | **Đăng nhập SSO & Khoá phiên:** Bắt buộc xác thực Google / iKame SSO; hỗ trợ khoá phiên / đăng xuất an toàn. | P0 | 🟡 (màn khoá mô phỏng) |
| **SH-8** | **Mobile Responsive & Bottom Nav:** Hoạt động đầy đủ từ `375px`, thanh điều hướng đáy 5 tab (`My iKame`, `iCheck`, `iGoal`, `iCom`, `iWiki`) hoặc 4 tab ở bản Lite MVP. | P0 | ✅ |
| **SH-9** | **Trang trạng thái 403 / 404 & Redirect tương thích:** Các đường dẫn cũ (`/news`, `/community`, `/requests`, `/people`, `/goals`, `/knowledge`) tự động chuyển hướng đúng đích mới. | P1 | ✅ |
| **SH-10** | **Cài đặt cá nhân hoá bền vững:** Lưu theme, trạng thái thu gọn sidebar, Topbar pins, Quick Actions theo `personId` (trên production đồng bộ qua user profile API). | P1 | 🟡 (localStorage) |

---

### 7.2 Trang chủ iKamer — `/home`
**Files tham chiếu:** `HomePage.tsx`, `QuickActionsBar.tsx`, `lib/ranking.ts`, `lib/quickActions.ts`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **HM-1** | **Hero chào hỏi giàu cảm xúc:** Mascot Ngọn lửa iKame tương tác, lời chào theo khung giờ (Sáng/Chiều/Tối), dòng trạng thái ngữ cảnh (số việc khẩn, nhắc chấm công hoặc tiến độ ngày hội nhập). | P0 | ✅ |
| **HM-2** | **Chấm công 1 chạm & Chuỗi đúng giờ:** Nút **Chấm công ngay** nổi bật (không hiển thị nút chấm công ra); khi hoàn tất phát hiệu ứng chúc mừng nhẹ và đổi sang `Đã chấm công - HH:mm`. Badge `🔥 N ngày đúng giờ` (tính trước `08:30`) kèm tooltip lịch sử T2–T6. | P0 | ✅ |
| **HM-3** | **Thanh tìm kiếm & Hỏi nhanh Hero (phím tắt `/`):** Gõ `/` từ bất kỳ đâu trên Trang chủ để focus; dropdown gợi ý tức thì gồm *Gần đây* (có nút Xoá), *Lệnh nhanh*, *Đồng nghiệp*, *Tri thức*, *Tin tức* và *Hỏi Trợ lý AI*. | P0 | ✅ |
| **HM-4** | **Dải Hành trình 60 ngày thích ứng:** Chỉ hiển thị 1 dòng gọn cho `ikamer_new` (`Ngày x/60`, số nhiệm vụ hoàn thành, bước kế tiếp và nút *Tiếp tục*). | P0 (P3) | ✅ |
| **HM-5** | **Thanh Thao tác nhanh cá nhân hoá (`QuickActionsBar`):** 1 hàng lối tắt (mặc định 6 thao tác phổ biến nhất, loại trừ nút Chấm công vốn đã ở Hero). Modal tuỳ chỉnh cho chọn 2–8 mục từ 4 nhóm danh mục, kéo thả hoặc dùng mũi tên sắp xếp thứ tự, có nút *Mặc định*. | P1 | ✅ |
| **HM-6** | **Khối "Cần bạn xử lý" (Unified Action Queue):** Gom tối đa 5 đầu việc ưu tiên theo **thuật toán xếp hạng Deterministic** từ COM, iCheck, HRIS, iGoal, Sự kiện, Asana/iWiki; 5 bộ lọc (*Tất cả / Khẩn / Công việc / Mục tiêu / Hồ sơ & Tin*); mặc định hiện 4 dòng đầu + nút mở rộng + đánh dấu xong/hoàn tác. | P0 | ✅ |
| **HM-7** | **Khối "Tin mới nổi bật":** Tự động khử trùng lặp với các bài đã xuất hiện trong "Cần bạn xử lý"; 4 tab lọc (*Tất cả / Thông báo / Kudos / Cộng đồng*); ở chế độ *Tất cả* cân bằng đa dạng loại tin. | P0 | ✅ |
| **HM-8** | **Rail phải — Lịch hôm nay:** Danh sách cuộc họp trong ngày với đếm ngược thời gian thực, chấm xanh nhấp nháy khi sắp diễn ra (`≤ 15 phút`), nút **Meet** 1 chạm, bấm từng dòng để mở nhanh nội dung họp (agenda) và danh sách người tham gia. *(Giữ gọn, không nhồi footer thống kê thừa.)* | P0 | ✅ |
| **HM-9** | **Rail phải — Sự kiện sắp tới & Sinh nhật · Kỷ niệm:** Hiện tối đa 2 sự kiện gần nhất (ô lịch ngày/tháng + badge `Đã ĐK`); thẻ Sinh nhật & Kỷ niệm thâm niên trong ngày kèm nút **Chúc** mở modal soạn lời chúc (có sẵn 3 câu gợi ý) gửi tới đồng nghiệp. | P1 | ✅ |

**Thuật toán xếp hạng Deterministic (`lib/ranking.ts` — dùng chung 1:1 giữa Home, Trợ lý AI và Bản tin sáng 08:00):**
- Thứ tự sắp xếp tuyệt đối ổn định: `priorityGroup` tăng dần (`0 → 5`) → `severity` giảm dần → `deadlineSort` tăng dần → `official` (`true` trước) → `recency` giảm dần → `id` (A–Z).
- Bản đồ nhóm ưu tiên:
  - **P0 (`sev 100`):** Thông báo bắt buộc quá hạn chưa xác nhận *(bỏ qua với `com_admin`)*.
  - **P1:** Thông báo bắt buộc còn hạn (`sev 85`) · Nhiệm vụ Onboarding quá hạn (`sev 82`) · Giấy tờ HRIS hết hạn (`sev 80`) · Chưa chấm công sáng nay (`sev 78`).
  - **P2:** Nhiệm vụ Onboarding đến hạn (`sev 68`) · Sự kiện đã đăng ký (`sev 65`) · Giấy tờ HRIS thiếu/sắp hết hạn (`sev 60`) · Sự kiện nổi bật sắp tới (`sev 55`).
  - **P3 (`sev 58`):** Mục tiêu iGoal cần check-in tuần.
  - **P4 (`sev 42`):** Công việc đồng bộ từ Asana.

**Tiêu chí nghiệm thu chính:**
- Xác nhận đọc 1 thông báo bắt buộc → mục đó biến mất đồng thời khỏi Home, Bản tin sáng và tăng số đã xác nhận tại Tổng quan COM.
- Cùng một user tại cùng thời điểm nhận đúng 1 danh sách đầu việc giống nhau trên Home, Trợ lý AI và Bản tin sáng.

---

### 7.3 Đề xuất hợp nhất & Đặt phòng họp — `/my-requests`
**Files tham chiếu:** `MyRequestsPage.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **RQ-1** | **Trung tâm Đề xuất đa hệ thống:** Hợp nhất 7 loại đề xuất thuộc 4 hệ thống (`iCheck`: Nghỉ phép, WFH, Đi muộn/Về sớm, Quên chấm công · `ITPlatform`: Hỗ trợ thiết bị/tài khoản · `iFinance`: Thanh toán/Tạm ứng · `Calendar`: Đặt phòng họp). | P0 | ✅ |
| **RQ-2** | **Thanh tạo nhanh cá nhân hoá:** 1 hàng nút tạo nhanh loại đơn hay dùng, có thể tuỳ chỉnh ghim theo từng người. | P1 | ✅ |
| **RQ-3** | **3 Phạm vi & Master–Detail:** Tab *Của tôi* · *Cần tôi duyệt* · *Đang theo dõi*; lọc theo trạng thái, hệ thống và từ khoá; khung chi tiết hiện timeline 3 bước duyệt, cho phép Manager **Duyệt / Từ chối**, người gửi **Nhắc duyệt qua Slack / Thu hồi / Nhân bản**. | P0 | ✅ |
| **RQ-4** | **Trình soạn đơn thông minh 2 cột:** Cột trái nhập liệu + thanh điền nhanh bằng câu tự nhiên; cột phải hiển thị trực tiếp Người duyệt dự kiến, SLA xử lý và Checklist 4 tiêu chí hợp lệ trước khi gửi. | P0 | ✅ |
| **RQ-5** | **Kiểm tra quy tắc nghiệp vụ tự động:** Nếu chọn *Đi muộn / Về sớm* **> 2 giờ**, hiển thị cảnh báo đúng quy định công ty kèm nút 1 chạm chuyển sang đơn **Nghỉ phép nửa ngày**. Phân tách phép có lương (phép năm/hỉ/ốm) và nghỉ không lương; hiển thị hạn mức/phương thức chi với iFinance. | P0 | ✅ |
| **RQ-6** | **Modal Đặt phòng họp thông minh:** Danh sách 6 phòng họp tại PeakView (2–40 chỗ, lọc theo tầng, sức chứa, thiết bị), thanh trực quan khung giờ trống/bận `09:00–18:00`, nút chọn khung trống gần nhất, bật/tắt Google Meet, và chọn người tham gia tự động nâng ngưỡng sức chứa tối thiểu. | P1 | ✅ |
| **RQ-7** | **Đồng bộ 2 chiều với hệ thống gốc:** Đơn tạo từ My iKame ghi thẳng vào iCheck/ITPlatform/iFinance/Calendar qua API/MCP và trả về mã đơn gốc; trạng thái duyệt cập nhật theo thời gian thực. | P0 | ⬜ |
| **RQ-8** | **Thông báo trạng thái đơn:** Tự động gửi thông báo tới người duyệt khi tạo đơn và tới người gửi khi có kết quả Duyệt/Từ chối. | P0 | ✅ |

---

### 7.4 Việc cần làm & Lịch làm việc — `/my-tasks`, `/calendar`, `/work`
**Files tham chiếu:** `MyTasksPage.tsx`, `CalendarPage.tsx`, `WorkPage.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **TK-1** | **Việc cần làm (`/my-tasks`):** Kết hợp *Việc ưu tiên từ hệ thống* (`todayItems`) và *Danh sách cá nhân* (phong cách Google Tasks): thêm nhanh inline, gắn sao, lọc 4 tab (*Hôm nay / Sắp tới / Gắn sao / Đã xong*) và lọc theo nguồn (*Cá nhân / Asana / iWiki*). | P1 | ✅ |
| **TK-2** | **Subtask & Khối tập trung:** Hỗ trợ ghi chú, danh sách việc con (tự hoàn thành việc cha khi xong hết việc con), vòng tiến độ hoàn thành trong ngày và bật/tắt 2 khung **Giờ tập trung (Focus Block)**. | P2 | ✅ |
| **TK-3** | **Lịch làm việc (`/calendar`):** 3 chế độ xem (*Tuần 5 ngày/7 ngày*, *Ngày*, *Lịch trình*), lịch tháng nhỏ điều hướng, 5 bộ lọc màu (*Cuộc họp & Team*, *Sự kiện iKame*, *Mục tiêu & OKR*, *1:1 & Mentoring*, *Giờ tập trung*) và vạch đỏ chỉ giờ hiện tại. | P1 | ✅ |
| **TK-4** | **Tạo lịch & Phòng trống trên Lịch:** Bấm trực tiếp vào ô giờ trống để tạo cuộc họp + gắn phòng họp PeakView; cột bên phải hiển thị nhanh phòng đang trống và mở modal chi tiết/xoá sự kiện cá nhân. | P1 | ✅ |
| **TK-5** | **Đồng bộ Google Calendar 2 chiều:** Đọc/ghi lịch họp và trạng thái bận/trống của phòng họp theo tài khoản Google Workspace `@ikameglobal.com`. | P0 (P2) | ⬜ |
| **TK-6** | **Màn hình Công việc tóm tắt (`/work`):** Gồm Widget iCheck, bảng quỹ phép, dải chấm công 7 ngày trong tuần, mục tiêu iGoal và 4 đề xuất gần nhất (dành cho người muốn xem tổng quan ngắn gọn). | P2 | ✅ |

---

### 7.5 Trợ lý AI iKame & Hợp đồng MCP — `/assistant` + Spotlight (`Ctrl/Cmd+J`)
**Files tham chiếu:** `AssistantPage.tsx`, `AiCanvasPane.tsx`, `ActionProposalCard.tsx`, `lib/mcp.ts`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **AI-1** | **Không gian làm việc AI 3 vùng:** Cột trái (Lịch sử hội thoại + danh sách hệ thống đã kết nối, thu gọn được) · Cột giữa (Khung hội thoại kèm gợi ý theo vai trò, nút sao chép, gợi ý hỏi tiếp) · Cột phải (**Bảng thao tác trực tiếp** mở cạnh khung chat). | P0 (P3) | ✅ |
| **AI-2** | **5 chế độ Bảng thao tác trực tiếp bên phải:** (1) *Đơn đề xuất* (chỉnh sửa trực tiếp + xem trước quỹ phép + nút Gửi/Huỷ), (2) *Đặt phòng họp* (lịch trống `09:00–17:00` + lọc sức chứa), (3) *Soạn thảo tài liệu/báo cáo* (biên tập trực tiếp + 3 nút tinh chỉnh nhanh *Rút gọn / Bổ sung số liệu EKS / Văn phong quản lý* + lưu về iGoal/iWiki), (4) *Tổng hợp việc hôm nay*, (5) *Đọc chính sách trích nguồn*. | P0 (P3) | ✅ |
| **AI-3** | **Tương tác 2 chiều Hội thoại ↔ Bảng bên phải:** Người dùng có thể nhắn tiếp trong chat (ví dụ *"đổi sang nửa ngày sáng"*, *"chuyển sang thứ 2"*, *"đổi lý do thành việc gia đình"*) để AI cập nhật trực tiếp biểu mẫu đang mở trước khi bấm xác nhận. | P1 (P3) | ✅ |
| **AI-4** | **Nguyên tắc Đề xuất → Duyệt → Thực thi → Biên nhận:** Mọi thao tác **ghi** dữ liệu đều yêu cầu người dùng bấm xác nhận tường minh; sau khi thực thi trả về mã biên nhận (`IKM-XXXX`), lưu audit log và tạo thông báo tương ứng. | P0 (P3) | ✅ |
| **AI-5** | **Phân biệt Ý định Hỏi chính sách vs Tạo hành động:** Câu hỏi về quy định (*"Chính sách nghỉ phép thế nào?"*) chỉ trả lời + trích nguồn iWiki, tuyệt đối không tự mở biểu mẫu tạo đơn nhầm. | P0 (P3) | ✅ |
| **AI-6** | **Trích nguồn minh bạch & Bảo vệ quyền dữ liệu:** Mọi câu trả lời chính sách đều đính chip nguồn bấm được; từ chối lịch sự (*"Không đủ dữ liệu / không thuộc phạm vi quyền"*) khi người dùng hỏi thông tin ngoài quyền truy cập — không bịa số liệu. | P0 (P3) | ✅ |
| **AI-7** | **Nhóm Intent theo vai trò:** iKamer (việc hôm nay, chấm công/phép/WFH/đi muộn, phòng họp, ticket IT, báo cáo tuần, check-in OKR, tra cứu chính sách, sự kiện, danh bạ); Manager (chỉ bật ở vai Manager: tình hình team, soạn tin nhắc check-in, đơn chờ duyệt, tiến độ OKR team). | P0 (P3) | ✅ |
| **AI-8** | **Quản trị trạng thái kết nối hệ thống (`connected / degraded / offline`):** Khi một hệ thống nguồn gặp sự cố hoặc ngoại tuyến, thông báo rõ ràng, giữ nguyên bản nháp người dùng đang soạn để gửi lại sau — không báo thành công giả. | P0 (P3) | ✅ |
| **AI-9** | **LLM & Permission-Aware Retrieval thật phía Server:** Tích hợp MCP Framework chung của AI Platform, kiểm tra ACL theo `personId` và ghi nhận toàn bộ Audit Log phía server. | P0 (P3) | ⬜ |

**Hợp đồng kết nối MCP (7 Server — 20 Tools chuẩn hoá):**

| MCP Server | Đơn vị sở hữu | Tool Đọc (Tự động theo quyền) | Tool Ghi (Bắt buộc `approval = human`) |
|---|---|---|---|
| **HRIS** | P&OD | `get_profile`, `get_pending_acks`, `list_documents` | `acknowledge_policy` |
| **iCheck** | BM | `get_today_status`, `get_leave_balance` | `create_leave_request`, `create_wfh_request`, `report_missing_checkin`, `create_late_early_request` |
| **iGoal** | BM | `get_my_objectives` | `submit_checkin` |
| **iWiki** | BM | `search` | `create_draft` |
| **ITPlatform** | IT Platform | `get_categories` | `create_ticket` |
| **Asana** | IT Platform | `list_my_tasks` | *(Chỉ đọc)* |
| **Google Calendar** | IT Platform | `list_events`, `find_free_room` | `book_room` |

---

### 7.6 Sub-App: iCheck — `/icheck`, `/icheck/watchers`
**Files tham chiếu:** `ICheckAppPage.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **IC-1** | **Hero chấm công & Thanh tiến độ ca làm việc:** Hiển thị giờ chấm công vào trong ngày, trạng thái đúng giờ/muộn, thanh tiến độ ca (`08:30–17:30`) và chuỗi ngày đúng giờ. | P0 | ✅ |
| **IC-2** | **4 Nút đề xuất nhanh ngay trên trang chính:** *Xin đi muộn/về sớm* (kèm cảnh báo quy định `> 2 giờ` phải chuyển sang nghỉ phép nửa ngày), *Xin nghỉ phép* (hỗ trợ phép năm/phép hỉ/không lương, Cả ngày / Buổi sáng / Buổi chiều / Tuỳ chọn giờ), *Quên chấm công*, *Work from home*. | P0 | ✅ |
| **IC-3** | **Thẻ Quỹ ngày phép & Lịch sử trừ phép:** Hiển thị chi tiết phép năm hiện có, năm cũ chuyển sang (hiệu lực hết Q1 năm sau), phép hỉ (4 ngày kết hôn), phép hàng năm (12 ngày + thâm niên) + modal xem lịch sử cộng/trừ từng kỳ. | P0 | ✅ |
| **IC-4** | **Lịch công tháng tương tác:** Lịch tháng hiển thị mã màu & chú thích đầy đủ trạng thái từng ngày (đúng giờ, muộn, WFH, phép cả/nửa ngày, quên chấm công, nghỉ lễ, vắng), kèm nút *Kiểm tra ngày công* và *Chốt công*. | P0 | ✅ |
| **IC-5** | **Danh sách đề xuất theo tháng:** Lọc theo tháng, hiện loại đề xuất, ngày/giờ và trạng thái duyệt đồng bộ với `/my-requests`. | P0 | ✅ |
| **IC-6** | **Người quan tâm (`/icheck/watchers`):** Xem trạng thái làm việc thời gian thực của đồng đội cùng team/những người quan tâm (lọc: *Tất cả / Văn phòng / WFH / Vắng & Muộn*). | P1 | ✅ |

---

### 7.7 Sub-App: iGoal — `/igoal/:section`
**Files tham chiếu:** `IGoalAppPage.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **IG-1** | **Cây điều hướng 2 tầng rõ ràng:** Nhóm *OKR chung* (`iKame`, `Technology`, `Team OKR`, `Dự án`) và nhóm *Cá nhân* (`My EKS`, `Checkpoint`, `Feedback 360`), kèm bộ chọn chu kỳ (`H2 2026`, `H1 2026`, `EKS Onboarding`). | P0 | ✅ |
| **IG-2** | **My EKS (`/igoal/my-eks`) — 3 Tab:** *Kỳ vọng & báo cáo*, *Góp ý*, *Lịch sử thay đổi*. Hiển thị cấu trúc 3 hướng kỳ vọng (`Grow iKame` / `Grow Your Team` / `Grow Yourself`) gồm Mục tiêu (`E1`, `E2`…) và các Kết quả then chốt (`KS1..KS4`) kèm tiến độ `%`. | P0 | ✅ |
| **IG-3** | **Quy tắc Trọng số 100/100 & Cập nhật tiến độ:** Modal thiết lập/chỉnh sửa EKS **bắt buộc tổng trọng số bằng đúng `100/100`** (hỗ trợ nút *Chia đều* nhanh); khi cập nhật tiến độ từng KS, hệ thống tự động tính lại `%` có trọng số cho mục tiêu cha. | P0 | ✅ |
| **IG-4** | **Tổng hợp Báo cáo 4 hạng mục:** Master–Detail chia 4 loại (*Báo cáo tuần*, *Báo cáo check-in*, *Báo cáo tức thời*, *Báo cáo cuộc họp*), kèm trình soạn thảo gọn gàng có chế độ mở song song **Báo cáo cũ** để đối chiếu nhanh. | P0 | ✅ |
| **IG-5** | **Quy trình Checkpoint 5 bước (`/igoal/checkpoint`):** Thanh tiến trình 5 bước (*1. Cập nhật EKS → 2. Viết tự đánh giá → 3. Họp 1-1 → 4. Gửi kết quả → 5. Xác nhận kết quả*). Áp dụng công thức chuẩn của iKame (2 kỳ/năm Tháng 6 & Tháng 12): **Điểm tổng = 70% iKameWHAT + 30% iKameHOW** (đạt 4–5★ yêu cầu `iKameHOW ≥ 3`). | P0 | ✅ |
| **IG-6** | **Feedback 360 ẩn danh (`/igoal/feedback-360`):** 2 tab *Gửi đi* (danh sách đồng nghiệp được gán kèm khung góp ý chuẩn EARN / *Keep doing — Even better if*) và *Nhận được* (hiển thị dưới **bí danh động vật ẩn danh**: Thỏ, Cá mập, Báo, Gấu xám, Mèo). | P1 | ✅ |
| **IG-7** | **OKR Dự án & Đơn vị (`/igoal/projects`, `company`, `technology`, `team`):** Tìm kiếm danh sách dự án (`My iKame`, `iWiki`, `iGoal`…), xem chi tiết Objective + Key Results và liên kết ngược tới My EKS cá nhân. | P1 | ✅ |

---

### 7.8 Sub-App: iCom (Feed, Sự kiện, Câu lạc bộ & Tổng quan COM) — `/icom/*`
**Files tham chiếu:** `FeedPage.tsx`, `ArticleDetailPage.tsx`, `EventsPage.tsx`, `EventDetailPage.tsx`, `IComClubsPage.tsx`, `ClubDetailPage.tsx`, `AdminPage.tsx`, `lib/moderation.ts`

#### A. iKame Feed & Bài viết (`/icom/feed`, `/feed/article/:id`)
| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **FD-1** | **Feed hợp nhất & Bộ lọc 2 lớp:** 4 tab phạm vi (*Toàn công ty / Team / Thông báo / Đã lưu*) + bộ lọc định dạng (*Ảnh & Album / Video / Bình chọn / Sự kiện / Kudos*) + dải bài ghim COM ở đầu trang. | P0 | ✅ |
| **FD-2** | **Thông báo bắt buộc xác nhận:** Hiển thị rõ lý do, hạn xác nhận, trạng thái quá hạn; nút **Xác nhận đã đọc** lưu vết thời điểm và người xác nhận; bài chưa xác nhận đẩy lên đầu Feed & Home. COM Admin không thể xác nhận hộ. | P0 | ✅ |
| **FD-3** | **Trang chi tiết bài viết (`/feed/article/:id`):** Chặn 403 nếu ngoài `audience`; có hộp *Điều bạn cần biết*, *Vì sao bạn thấy bài này*, thanh xác nhận bắt buộc, lưu bài và bình luận. | P0 | ✅ |
| **FD-4** | **Trình soạn bài đa định dạng (4 chế độ):** *Chia sẻ* · *Ảnh / Album* (tối đa 6 ảnh, lightbox xem ảnh điều hướng bàn phím) · *Bình chọn Poll* (2–4 lựa chọn, chọn trực tiếp trên feed) · *Gửi Kudos* (chọn đồng nghiệp, không tự gửi mình, gắn thẻ 6 Giá trị cốt lõi; hỗ trợ deep-link `?compose=kudos&to=`). Hỗ trợ phát Video recap theo chương và thẻ nhúng RSVP Sự kiện. | P0 | ✅ |
| **FD-5** | **Kiểm duyệt tự động Unicode tiếng Việt (`lib/moderation.ts`):** Kiểm tra tức thì khi đăng (không duyệt trước) trên chuẩn Unicode NFC có biên từ tiếng Việt cho 3 nhóm: (1) Bảo mật tài khoản (mật khẩu, OTP, API key, token), (2) C&B & PII (lương, CCCD, STK — **có ngoại lệ whitelist** cho *"khen thưởng"*, *"phúc lợi chung"*, *"chính sách thưởng"*), (3) Ngôn từ không phù hợp. Trả lại bài kèm lý do cụ thể & gợi ý sửa. | P0 | ✅ |
| **FD-6** | **Tương tác & Bài tự động vòng đời:** Thả cảm xúc (`❤️` / `👏`), bình luận, lưu bài, sao chép liên kết; bài tự động chúc mừng mốc 30/60 ngày, sinh nhật, thâm niên gắn nhãn nguồn; banner thông báo khi bài nhắc tên bạn có bình luận mới. | P1 | ✅ |
| **FD-7** | **CMS COM & Hậu kiểm:** COM Admin soạn/lên lịch/sửa/gỡ thông báo chính thức, chọn `audience`, bật bắt buộc + hạn; Moderator xử lý hàng đợi bài bị báo cáo. | P0 | 🟡 (soạn & ghim đã có; hàng đợi báo cáo/lên lịch ở backend) |

#### B. Sự kiện (`/icom/events`, `/icom/events/:id`)
| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **EV-1** | **Hub Sự kiện:** Spotlight sự kiện nổi bật kèm đếm ngược; 4 tab (*Sắp diễn ra / Đang diễn ra / Đã diễn ra / Của tôi*); lọc theo hình thức (*Trực tiếp / Online / Hybrid*) và nhóm theo tháng. | P0 | ✅ |
| **EV-2** | **Đăng ký 1 chạm & Danh sách chờ tự động:** Hiển thị số chỗ còn lại; khi đủ sức chứa tự động đưa vào **Waitlist**; khi người đã đăng ký huỷ chỗ, hệ thống **tự động đôn người đầu Waitlist lên chính thức** và gửi thông báo. | P0 | ✅ |
| **EV-3** | **Xuất lịch `.ics` & Nhắc trước giờ:** Tải trực tiếp tệp chuẩn `.ics` (`downloadEventIcs`) để thêm vào Google Calendar; tự động gửi nhắc trước sự kiện 24 giờ. | P0 | ✅ (`.ics` thật; timer nhắc backend) |
| **EV-4** | **Hậu sự kiện — Album & Khảo sát 1 phút:** Gắn album ảnh (lightbox + link Google Drive gốc) và form khảo sát nhanh 1–5★ + góp ý trong vòng 3 ngày sau sự kiện. | P0 | ✅ |
| **EV-5** | **COM Tạo sự kiện & Điểm danh QR:** Form tạo sự kiện mới cho COM; (P2) điểm danh check-in tại sự kiện bằng QR/iCheck. | P0 / P2 | 🟡 (tạo sự kiện ✅; QR ⬜) |

#### C. Câu lạc bộ (`/icom/clubs`, `/icom/clubs/:clubId`) *(Phase 2)*
| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **CL-1** | **Danh bạ CLB & Lịch sinh hoạt của tôi:** Hero ảnh mosaic, dải *Lịch sinh hoạt tuần này* của các CLB đã tham gia (giữ chỗ 1 chạm), bộ lọc danh mục (*Thể thao / Học thuật & AI / Giải trí*) và tìm kiếm. | P1 (P2) | ✅ |
| **CL-2** | **Không gian CLB riêng (`/icom/clubs/:clubId`):** 4 tab (*Bảng tin CLB* kèm khung đăng bài & rail buổi tập kế tiếp/quyền lợi tài trợ · *Lịch sinh hoạt* · *Thư viện ảnh* · *Thành viên* kèm gửi Kudos). | P1 (P2) | ✅ |
| **CL-3** | **Khởi xướng CLB mới:** Form đề xuất mở CLB (tên, nhóm, lịch, địa điểm, mô tả) tự tạo Không gian CLB và điều hướng ngay vào bên trong. | P2 | ✅ |

#### D. Tổng quan COM (`/icom/admin`) *(Phase 2)*
| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **CM-1** | **4 Chỉ số sức khoẻ kênh:** **WAER tuần (North Star)**, **WAU** (tham chiếu), **% Đọc tin chính thức**, **% Xác nhận bắt buộc** (cập nhật tức thì khi có xác nhận mới). | P0 (P2) | ✅ |
| **CM-2** | **Phân rã WAER:** Biểu đồ tách bạch 4 nhóm hành động có nghĩa so với nhóm Chấm công (tham chiếu). | P1 (P2) | ✅ |
| **CM-3** | **Quản trị phân phối & Trần nhắc 3 lần (NT-6):** Bảng theo dõi Reach / Đã đọc / Đã xác nhận của từng tin chính thức; gửi Push; **Nhắc N người chưa xác nhận (khoá cứng tối đa 3 lần nhắc/bài)**; modal xem danh sách cụ thể những người chưa xác nhận. | P0 (P2) | ✅ |
| **CM-4** | **Quản lý Ghim & Phân quyền CMS:** Bật/tắt ghim bài trực tiếp; phân quyền chi tiết 4 cấp (`Admin / Editor / Moderator / Analyst`) phía server. | P0 (P2) | 🟡 (ghim ✅; 4 cấp CMS ⬜) |

---

### 7.9 Sub-App: iWiki & iWiki AI — `/iwiki/*` *(Phase 2–3)*
**Files tham chiếu:** `IWikiAppPage.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **IW-1** | **Trang Khám phá phong cách Editorial (`/iwiki`):** Bố cục báo chí sạch sẽ (bài tiêu điểm + lưới 3 cột + danh sách mới nhất), gợi ý cá nhân hoá theo vai trò, 7 thẻ chủ đề, tìm kiếm tức thì có **Khung AI Overview 2 cột** kèm `%` khớp và trích nguồn. | P0 (P2) | ✅ |
| **IW-2** | **5 Không gian tri thức theo đơn vị (`/iwiki/space/:space`):** `My iKame`, `P&OD · Chính sách`, `Technology & AI`, `Apps & Games`, `Finance & Legal` — mỗi Space chia thư mục con 3×2 và lọc quyền đọc chặt chẽ. | P0 (P2) | ✅ |
| **IW-3** | **iWiki AI Studio (`/iwiki/ai`) — 3 Chế độ:** Cho phép chuyển đổi giữa **Nhanh** (trả lời ngắn tức thì), **Tư duy** (phân tích nhiều bước/so sánh quy định) và **Pro** (tổng hợp sâu nhiều tài liệu), luôn đính kèm thẻ nguồn và độ khớp `%`. | P0 (P3) | ✅ |
| **IW-4** | **Trình đọc tập trung 5 giao diện:** Modal/trang đọc bài có **5 theme đọc** (*Sáng / Paper / Sepia / Dawn / Tối*), hộp tóm tắt ý chính, lưu bài, sao chép link và nút *Hỏi iWiki AI về bài này*. | P1 (P2) | ✅ |
| **IW-5** | **Đã lưu & Đọc tiếp (`/iwiki/saved`):** Lưu danh sách tài liệu đánh dấu và lịch sử vừa đọc theo từng người. | P1 (P2) | ✅ |
| **IW-6** | **Đóng góp & Duyệt bài (`/iwiki/my-docs`, `/iwiki/review`):** Thống kê đóng góp cá nhân, form chia sẻ bài mới, lọc theo trạng thái (*Đã đăng / Chờ duyệt / Chờ xoá / Nháp / Đã lưu*) và thao tác duyệt nhanh cho reviewer. | P1 (P2) | ✅ |
| **IW-7** | **Deep-link bài viết (`?article=...`):** Hỗ trợ các trang Trung tâm Hỗ trợ và Trợ lý AI mở thẳng bài hướng dẫn gốc. | P0 (P2) | ✅ |

---

### 7.10 Hệ sinh thái Ứng dụng, App Hub & Nền tảng Mở — `/apps`, `/product/:brandId`
**Files tham chiếu:** `AppsPage.tsx`, `ProductDetailPage.tsx`, `lib/workspaceApps.tsx`, `lib/productCatalog.ts`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **AP-1** | **Danh bạ 9 Sản phẩm lõi iKame:** 4 ứng dụng Native (`iCheck`, `iGoal`, `iWiki`, `iCom`) và 5 hệ thống vệ tinh kết nối SSO (`ITPlatform`, `iRefer`, `iFinance`, `iHiring`, `Hồ sơ HRIS`) + ứng dụng quản trị theo vai (`BM Ops`), đồng bộ bộ biểu tượng chuẩn iKame. | P0 | ✅ |
| **AP-2** | **Hiển thị theo quyền HRIS/SSO & Ghi nhận lượt mở:** Ẩn hoàn toàn app ngoài quyền; ghi log `app_launch` để đo KR3. | P0 | 🟡 (lọc quyền ✅; log backend ⬜) |
| **AP-3** | **Khám phá Trực quan (`/apps`):** Dải logo chạy ngang (có nút Tạm dừng/Chạy), Carousel 4 sản phẩm Native với ảnh thật, lưới Bento bất đối xứng cho 5 hệ thống vệ tinh, tìm kiếm và lọc 5 danh mục (*Công việc / Nhân sự / Tri thức / Vận hành / Tiện ích*). | P1 | ✅ |
| **AP-4** | **Cộng đồng Maker & Bảng xếp hạng (`Xếp hạng`):** Bục vinh danh Top 3 (Olympic Podium kèm biến động tuần), danh sách `#4+` kèm thanh điểm sao trực tiếp, công tắc lọc *Chỉ ứng dụng AI*, và cột *Top Builders* (bấm tên tác giả để lọc công cụ họ tạo). | P2 (P4) | ✅ |
| **AP-5** | **Nền tảng Mở 2 Mức & Studio Xuất bản ứng dụng:** Cho phép iKamer đăng ký công cụ mới theo 2 mức: **Mức 1 (Quick Link)** gắn URL + icon tự chọn (6 màu × 12 icon hoặc tải ảnh ≤ 1.5MB) + phạm vi (*Riêng tư / Chia sẻ đồng nghiệp / Public*); **Mức 2 (Tích hợp Native)** theo tài liệu **iKame App Kit** (Design System, chuẩn UI/UX, AI Coding Rules, SSO & Phân quyền HRIS). | P2 (P4) | ✅ |
| **AP-6** | **Yêu thích (★) & Ghim Topbar:** Đánh sao lưu vào tab *Của tôi → Yêu thích* (đồng thời cộng điểm xếp hạng); ghim nhanh ứng dụng ngoài nhóm cố định lên thanh Topbar (tối đa 4). | P1 (P4) | ✅ |
| **AP-7** | **Trang giới thiệu chi tiết Sản phẩm (`/product/:brandId`):** Cho cả 9 sản phẩm lõi — gồm thanh chuyển sản phẩm, ảnh giao diện lớn, 3 trụ cột giá trị, FAQ 2 cột, kênh hỗ trợ Slack/ITPlatform và nút mở thẳng sản phẩm. | P1 | ✅ |
| **AP-8** | **Quản trị danh mục ứng dụng trung tâm:** Admin cập nhật metadata, URL SSO và ma trận `allowedRoles` từ cấu hình trung tâm không cần sửa code. | P1 | ⬜ |

---

### 7.11 Hành trình 60 ngày (Onboarding) — `/onboarding` *(Phase 3)*
**Files tham chiếu:** `OnboardingPage.tsx`, `AppContext.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **OB-1** | **Tự kích hoạt theo `joinedAt` từ HRIS:** Hoạt động trong 60 ngày đầu; hiển thị đếm ngày (`Ngày x/60`) và thanh tiến độ tổng. | P0 (P3) | ✅ |
| **OB-2** | **4 Cột mốc & 12 Nhiệm vụ chuẩn:** *Mốc 1: Welcome Pack (Ngày 1)* · *Mốc 2: Hoà nhập (Tuần 1)* · *Mốc 3: Vững vàng (30 ngày)* · *Mốc 4: Tốt nghiệp (60 ngày)*. Mỗi nhiệm vụ ghi rõ hạn ngày, nguồn (My iKame, iWiki, iGoal, HRIS, Buddy, Manager) và đánh dấu trễ khi quá hạn. | P0 (P3) | ✅ |
| **OB-3** | **Thẻ Đồng hành & Cẩm nang người mới 2×2:** Hiển thị Buddy và Manager trực tiếp (nút gửi Kudos / đặt lịch 1:1); 4 thẻ cẩm nang mở modal nhanh (*Giờ làm & Phép*, *Wifi & Thiết bị*, *Lương & Phúc lợi*, *Hỏi nhanh*). | P0 (P3) | ✅ |
| **OB-4** | **Khảo sát ẩn danh mốc 30 & 60 ngày:** Đánh giá 1 chạm (4 mức); nếu chọn mức ≤ 2 tự mở ô góp ý tuỳ chọn để P&OD hỗ trợ kịp thời. | P0 (P3) | ✅ |
| **OB-5** | **Tự động hoá cột mốc (OB-7):** Hoàn thành toàn bộ quest Mốc 3 tự động trao huy hiệu **Vững vàng 30 ngày**, đăng bài chúc mừng lên iKame Feed, gửi thông báo và bật hiệu ứng chúc mừng; hoàn thành đủ 12/12 quest trao huy hiệu **Chính thức 60 ngày** và đăng bài tốt nghiệp. | P1 (P3) | ✅ |
| **OB-6** | **Cấu hình lộ trình theo phòng ban/vị trí:** P&OD tuỳ biến bộ nhiệm vụ theo từng BU/vai trò và gán Buddy. | P1 (P3) | ⬜ |

---

### 7.12 Không gian Quản lý (Manager Workspace) — `/manager/*` *(Phase 4)*
**Files tham chiếu:** `ManagerOverviewPage.tsx`, `ManagerTeamPage.tsx`, `Member360Page.tsx`, `ManagerTasksPage.tsx`, `lib/signals.ts`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **MG-1** | **Tổng quan Quản lý (`/manager/overview`):** Tiêu đề động số điểm chạm đang chờ, Thanh Thao tác nhanh, 3 chỉ số KPI tuần (**Team WAER**, **Kudos cho/nhận**, **Tỷ lệ check-in OKR đúng hạn** kèm xu hướng), Tóm tắt đầu tuần, Widget iCheck gọn của chính Manager và Khoảnh khắc của team. | P0 (P4) | ✅ |
| **MG-2** | **Động cơ Tín hiệu sớm (`lib/signals.ts`):** Đánh giá từ 3 cờ hành vi (`!activeThisWeek`, `kudosReceived2Weeks === 0`, `okrCheckinStatus !== 'on_time'`): **`risk` (Cần quan tâm sớm)** khi đồng thời cả 3 cờ đều bật; **`watch` (Cần theo dõi)** khi thiếu Kudos 2 tuần + trễ check-in OKR; còn lại **`healthy` (Ổn định)**. Đi kèm **Hành động 2 phút** (*Gửi Kudos* / *Đặt lịch 1:1*). | P0 (P4) | ✅ |
| **MG-3** | **Hàng đợi Duyệt & Chú ý (`/manager/tasks` + Overview):** Duyệt/Từ chối trực tiếp đơn nghỉ phép, WFH, thiết bị của thành viên (gửi thông báo tức thì tới người gửi); danh sách gợi ý 1:1 cho thành viên có tín hiệu cần quan tâm và người mới. | P0 (P4) | ✅ |
| **MG-4** | **Đội ngũ của tôi (`/manager/team`):** Lọc strictly theo nhân sự trực thuộc (`managerId`), 5 bộ lọc (*Tất cả / Cần quan tâm sớm / Cần theo dõi / Ổn định / Người mới <60 ngày*), tìm kiếm và chuyển chế độ Thẻ / Bảng. | P0 (P4) | ✅ |
| **MG-5** | **Hồ sơ 360° Thành viên (`/manager/team/:id`):** 5 tab (*Tổng quan · Mục tiêu & EKS · Check-in & 1:1 · Ghi nhận & phát triển · Hồ sơ nhân sự*) + tab thứ 6 *Hành trình 60 ngày* cho nhân sự mới; mọi chỉ số gắn nhãn nguồn dữ liệu. | P1 (P4) | ✅ |
| **MG-6** | **Rào chắn bảo mật nghiêm ngặt (MG-11):** Manager **chỉ** xem được nhân sự trực thuộc (ngoài phạm vi trả về 403) và **tuyệt đối không được thấy dữ liệu nhạy cảm** (lương, dải lương, CCCD, sổ BHXH, tài khoản ngân hàng) của thành viên. | P0 (P4) | 🟡 (lọc client; cần enforce server) |

---

### 7.13 Trung tâm Hỗ trợ — `/support`, `/support/:topic`
**Files tham chiếu:** `SupportCenterPage.tsx`, `data/supportTopicsData.ts`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **SP-1** | **Trang Tổng quan giới thiệu My iKame (`/support`):** Thanh neo cuộn dính (Scroll-Spy Anchor Bar), khối *Một ngày cùng My iKame* (4 khung giờ tương tác kèm ảnh phóng to), Hành trình 5 chặng vòng đời iKamer (cho phép chuyển nhanh sang trải nghiệm từng lăng kính), Dock Hệ sinh thái tương tác và bộ **FAQ vận hành thực tế tại iKame**. | P0 | ✅ |
| **SP-2** | **5 Trang chủ đề nghiệp vụ (`/support/:topic`):** `about` (Về iKame) · `goals` (Mục tiêu) · `knowledge` (Tri thức) · `learning` (Học tập & phát triển) · `policies` (Chính sách & phúc lợi). Mỗi trang có thanh chuyển 5 chủ đề, 3 trụ cột cốt lõi, bảng tra cứu nhanh có đường dẫn hành động và liên kết bài hướng dẫn chi tiết. | P0 | ✅ |
| **SP-3** | **Khối giới thiệu kịch bản Trợ lý AI (Phase 3):** Lưới kịch bản ứng dụng AI theo tình huống có modal xem trước và mở thẳng sang `/assistant?prompt=...`. | P1 (P3) | ✅ |

---

### 7.14 Thông báo hợp nhất & Bản tin sáng — `/notifications` + Drawer
**Files tham chiếu:** `NotificationsPage.tsx`, `Overlays.tsx`, `AppContext.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **NT-1** | **Động cơ `notify(event)` tập trung:** Một cửa phát thông báo duy nhất quyết định nhóm, độ ưu tiên, kênh phát và lịch nhắc dựa trên **cài đặt của người nhận** (không phải người gửi). | P0 | ✅ |
| **NT-2** | **Hộp thông báo (Drawer + Trang đầy đủ):** Đánh dấu đọc từng tin, đọc tất cả, lọc chưa đọc và bấm mở đúng đích xử lý. | P0 | ✅ |
| **NT-3** | **7 Nhóm cài đặt thông báo:** (1) *Thông báo bắt buộc* 🔒 (**khoá cứng, không thể tắt**), (2) *Tin COM*, (3) *iKame Feed*, (4) *Sự kiện*, (5) *Công việc & iCheck*, (6) *Hành trình 60 ngày* (chỉ hiện với người mới), (7) *Quản lý team* (chỉ hiện với Manager). | P0 | ✅ |
| **NT-4** | **Bản tin sáng (08:00):** Đồng bộ 1:1 với danh sách *Cần bạn xử lý* trên Trang chủ, gom thông tin đầu ngày không gây nhiễu. | P1 | 🟡 (UI đồng bộ; scheduler backend ⬜) |
| **NT-5** | **Giờ yên lặng & Nhắc lại tự động:** Mặc định giờ yên lặng `21:00–07:00` (trừ nhóm bắt buộc khẩn); thông báo bắt buộc tự nhắc sau 24 giờ, **tối đa 3 lần**. | P0 | 🟡 (hiển thị & trần 3 lần ✅; cron/push ⬜) |
| **NT-6** | **Kênh phát đa nền tảng:** In-app · Web Push · Slack DM/Bot · Email digest. | P0 (Web Push/Slack) | ⬜ |

---

### 7.15 Hồ sơ cá nhân & Cổng dữ liệu nhạy cảm — `/profile`
**Files tham chiếu:** `ProfilePage.tsx`, `AppContext.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **PF-1** | **6 Tab Hồ sơ toàn diện:** *Hồ sơ HRIS* · *Nhạy cảm 🔒* · *Giấy tờ* · *Phúc lợi* · *Thiết bị & Mốc* · *Giao diện*. | P0 | ✅ |
| **PF-2** | **Hồ sơ HRIS chỉ đọc (14 trường chuẩn):** Mã NV, ngày sinh, giới tính, email, Slack, điện thoại, chức danh, cấp bậc, đơn vị, quản lý trực tiếp, ngày gia nhập, loại nhân sự, hình thức làm việc, địa điểm — kèm nhãn nguồn `HRIS · cập nhật dd/mm`, nút *Mở iHRM* và modal **Báo sai dữ liệu → P&OD**. | P0 | ✅ |
| **PF-3** | **Cổng dữ liệu nhạy cảm (Step-Up Auth 5 phút):** 6 trường (CCCD, ngày cấp, số BHXH, tài khoản ngân hàng, dải lương, phiếu lương gần nhất) mặc định che mờ; yêu cầu xác thực lại (Passkey / OTP); mở khoá tối đa **5 phút** (đếm ngược `MM:SS`), có nút *Khoá ngay* và **tự động khoá lập tức khi đổi lăng kính**. | P0 (P3) | 🟡 (UI & timer ✅; Passkey/OTP thật ⬜) |
| **PF-4** | **Quản lý Giấy tờ & Hợp đồng:** Trạng thái (*Đầy đủ / Sắp hết hạn / Đã hết hạn / Còn thiếu*); giấy tờ cần bổ sung tự đẩy lên *Cần bạn xử lý* ở Home; hỗ trợ nộp bổ sung trực tuyến. | P1 | ✅ |
| **PF-5** | **Huy hiệu mốc vòng đời & Thiết bị:** Hiển thị thiết bị IT đã cấp và huy hiệu mốc (30 ngày, 60 ngày, thâm niên — chỉ hiện mốc cao nhất, không dùng điểm EXP/coin). | P1 | ✅ |

---

### 7.16 Tìm kiếm toàn cục — `⌘K` + `/search`
**Files tham chiếu:** `CommandSearchModal.tsx`, `SearchPage.tsx`

| ID | Yêu cầu | Ưu tiên | Prototype |
|---|---|---|---|
| **SR-1** | **Omni-Command Palette (`⌘K` / `Ctrl+K`):** Mở từ mọi màn hình, điều hướng bàn phím `↑↓ / Enter / ESC`, gồm **10 lệnh thực thi tức thì** (chấm công, tạo đơn, đổi theme, mở App Hub…) và tìm kiếm trực tiếp xuyên 6 thực thể (Ứng dụng chính thức & Custom, Tin tức, Sự kiện, Tri thức iWiki, Mục tiêu iGoal, Đồng nghiệp). | P0 | ✅ |
| **SR-2** | **Trang kết quả tìm kiếm (`/search`):** 6 tab lọc (*Tất cả / Tin tức / Sự kiện / Tri thức / Mục tiêu / Con người*), lưu lịch sử tìm gần đây, xử lý trạng thái rỗng thân thiện. | P0 | ✅ |
| **SR-3** | **Tìm kiếm theo quyền (Permission-Aware):** Mọi kết quả lọc chặt theo quyền `roleKey`, `audience`, phạm vi quản lý và quyền Space iWiki; điều hướng người thông minh (trực thuộc → `/manager/team/:id`, bản thân → `/profile`, khác → danh bạ). | P0 | 🟡 (lọc client; cần enforce server) |
| **SR-4** | **Hộp Tóm tắt AI có trích nguồn:** Hiển thị hộp trả lời ngắn kèm chip nguồn cho các câu hỏi chính sách phổ biến ngay trên đầu trang `/search`. | P2 (P3) | ✅ (seed) |

---

## 8. Ma trận Phân quyền & Ranh giới Dữ liệu (RBAC)

| Năng lực / Tài nguyên | iKamer (`member`) | Người mới (`≤60d`) | Manager (`manager`) | COM Admin (`com_admin`) |
|---|---|---|---|---|
| Đọc Feed, Sự kiện, CLB theo `audience`; đăng bài, Kudos, Poll, bình luận | ✔ | ✔ | ✔ | ✔ |
| Xác nhận thông báo bắt buộc (cho chính mình) | ✔ | ✔ | ✔ | ✖ *(xem số liệu phân phối)* |
| Đăng/sửa/ghim tin COM, gửi Push, nhắc người chưa xác nhận (≤ 3 lần), tạo Sự kiện | ✖ | ✖ | ✖ | ✔ |
| Xem Tổng quan COM (`/icom/admin`) & WAER toàn công ty | ✖ | ✖ | ✖ | ✔ |
| Chấm công, gửi đơn đề xuất, quản lý My EKS/Checkpoint/Feedback 360 của bản thân | ✔ | ✔ | ✔ | ✔ |
| Duyệt/từ chối đơn của thành viên trực thuộc | ✖ | ✖ | ✔ | ✖ |
| Xem Nhịp team, Tín hiệu sớm & Hồ sơ 360° **chỉ trong phạm vi trực thuộc** | ✖ | ✖ | ✔ | ✖ |
| Xem dữ liệu nhạy cảm (lương, CCCD, BHXH) của **chính mình** (sau Step-up 5p) | ✔ | ✔ | ✔ | ✔ |
| Xem dữ liệu nhạy cảm của **người khác** | ✖ | ✖ | ✖ | ✖ |
| Hành trình 60 ngày của bản thân | ✖ | ✔ | *(xem tiến độ của người mới trực thuộc)* | ✖ |
| Truy cập ứng dụng vệ tinh (`iHiring`, `iFinance`, `BM Ops`) | Theo `roleKey` | Theo `roleKey` | + `iHiring`, `BM Ops`, `iFinance` | + `iHiring` |

> **Yêu cầu bắt buộc trước Pilot:** Toàn bộ ma trận quyền trên **phải được cưỡng chế tại API Gateway / BFF (Server-Side Enforcement)**; UI chỉ đóng vai trò phản ánh quyền.

---

## 9. Kiến trúc Hệ thống, Dữ liệu & Tích hợp

### 9.1 Sơ đồ kiến trúc tổng thể

```mermaid
flowchart LR
    UI["My iKame Web & Mobile Web (React + Design System Cam iKame)"] --> BFF["My iKame BFF & Auth Guard (OIDC/SSO + Server RBAC)"]
    BFF --> CORE["My iKame Core DB (Feed, Events, Clubs, Notifications, Onboarding, App Hub, Audit & WAER Log)"]
    BFF --> ADAPTERS["Integration Adapters (Read-Through & Write-Through)"]
    BFF --> MCP["iKame Shared MCP Framework (AI Platform — Permission-Aware + Human Approval)"]

    ADAPTERS --> HRIS["HRIS (Nguồn sự thật nhân sự)"]
    ADAPTERS --> ICHECK["iCheck (Chấm công & Phép)"]
    ADAPTERS --> IGOAL["iGoal V2 (OKR / EKS / Checkpoint)"]
    ADAPTERS --> IWIKI["iWiki 4.0 (Tri thức & Spaces)"]
    ADAPTERS --> SATELLITE["ITPlatform · iFinance · iRefer · iHiring · Google Calendar · Asana · Slack"]
    MCP --> HRIS
    MCP --> ICHECK
    MCP --> IGOAL
    MCP --> IWIKI
    MCP --> SATELLITE
```

### 9.2 Phân định quyền sở hữu dữ liệu (Data Ownership)
- **Dữ liệu My iKame sở hữu (System of Record):** Bài viết Feed, bình luận, reaction, lưu, ghim, Kudos, Poll; thông báo chính thống + biên nhận xác nhận đọc; sự kiện, đăng ký/waitlist, album, khảo sát; không gian CLB & bài viết CLB; hộp thông báo & cài đặt 7 nhóm; tiến độ quest Onboarding, huy hiệu vòng đời, khảo sát 30/60 ngày; danh mục Custom Apps & lượt yêu thích/ghim Topbar; góp ý sản phẩm; Event Log hành vi (WAER) và Audit Log hành động AI.
- **Dữ liệu chỉ đọc / uỷ thác ghi sang hệ thống nguồn (System of Reference):** Hồ sơ 14 trường, cơ cấu tổ chức, hợp đồng, giấy tờ, dữ liệu nhạy cảm (**HRIS**) · Chấm công, quỹ phép, đơn công (**iCheck**) · OKR, My EKS, Báo cáo 4 loại, Checkpoint, Feedback 360 (**iGoal**) · Không gian tri thức & bài viết (**iWiki**) · Ticket IT (**ITPlatform**) · Dự toán & đề nghị chi (**iFinance**) · Lịch & phòng họp (**Google Calendar**) · Task dự án (**Asana**).

### 9.3 Hệ thống sự kiện Analytics (Event Taxonomy — đo WAER & KR)
Mọi sự kiện chuẩn hoá đều gắn `person_id`, `timestamp`, `lens`, `app_context`, `device_type` (**tuyệt đối không ghi PII/dữ liệu nhạy cảm vào analytics**):
- **Core & Retention:** `app_open`, `subapp_switch`, `app_launch`, `search_execute`, `quick_action_run`.
- **WAER Meaningful Actions:** `news_ack`, `post_create`, `kudos_give`, `poll_vote`, `event_rsvp`, `club_session_rsvp`, `request_submit`, `request_approve`, `okr_checkin`, `quest_complete`, `ai_action_approve`.
- **Engagement & Feedback:** `news_read`, `reaction_add`, `comment_add`, `event_survey_submit`, `onboarding_survey_submit`, `notification_open`, `product_feedback_submit`.

---

## 10. Yêu cầu Phi chức năng (Non-Functional Requirements)

| Hạng mục | Tiêu chuẩn bắt buộc |
|---|---|
| **Hiệu năng** | LCP Trang chủ ≤ `2.5s` trên mạng 4G; code-splitting theo từng Sub-App/Route; các widget nguồn ngoài tải độc lập (lỗi 1 nguồn không làm treo toàn trang). |
| **Độ khả dụng & Khả năng chịu lỗi** | Khi 1 hệ thống tích hợp lỗi/timeout, hiển thị trạng thái *"Tạm thời không đồng bộ được từ [Hệ thống]"* kèm mốc thời gian đồng bộ gần nhất; tuyệt đối không hiển thị số liệu giả hoặc số `0` gây hiểu lầm. |
| **Bảo mật & Tuân thủ IT iKame** | Bắt buộc Google/iKame SSO + 2FA; phân quyền server-side; dữ liệu nhạy cảm chỉ trả về qua Step-up Auth (TTL 5 phút, tự huỷ khi đổi lăng kính); truy cập nội bộ từ xa tuân thủ **FortiClient VPN** (quy định 06/11/2026); không gửi API key, mật khẩu, private key, `.env` hay PII sang công cụ AI bên ngoài. |
| **Audit Trail** | Lưu vết bất biến: xác nhận thông báo bắt buộc, lệnh Push/Nhắc của COM, duyệt/từ chối đơn, báo sai dữ liệu HRIS, và mọi lệnh ghi qua MCP (`actor`, `timestamp`, `tool`, `payload_hash`, `result`). |
| **Khả năng tiếp cận (A11y)** | Đạt chuẩn **WCAG 2.1 AA** ở cả Light & Dark Mode; điều hướng đầy đủ bằng bàn phím, có `skip-link`, `:focus-visible`, focus-trap trên mọi Modal/Drawer, đúng vai trò ARIA (`aria-current`, `aria-selected`, `aria-pressed`), tôn trọng `prefers-reduced-motion`. |
| **Tương thích nền tảng** | Web Responsive từ `375px` đến `1920px+`; hỗ trợ 2 phiên bản gần nhất của Chrome, Edge, Safari (Desktop & Mobile); ngôn ngữ mặc định tiếng Việt chuẩn Unicode NFC. |
| **Kiểm duyệt cấu hình động** | Bộ lọc từ khoá nhạy cảm hỗ trợ biên từ tiếng Việt có dấu và danh sách ngoại lệ (whitelist) cấu hình được từ admin backend, không hard-code. |

---

## 11. Kế hoạch Triển khai & Kiểm soát Chất lượng (Rollout Plan)

| Giai đoạn triển khai | Quy mô | Điều kiện vào (Entry Gate) | Tiêu chí đạt (Exit Criteria) |
|---|---|---|---|
| **Gate 0 — Chốt thiết kế & Kiến trúc** | Team BM + COM + P&OD + IT + AI | Master PRD v2.0 + Design System + Architecture Spec | Ký duyệt đủ 3 gate; chốt ma trận phân quyền COM & HRIS. |
| **Gate 1 — Pilot Nội bộ (Phase 1)** | ~30–50 người (BM + COM + Tech) | SSO thật + Server RBAC + Adapter HRIS/iCheck/iGoal + Feed/Events | 0 lỗi chặn (P0/P1); ≥ 85% xác nhận tin bắt buộc thử nghiệm; LCP ≤ 2.5s. |
| **Gate 2 — Soft Launch Toàn công ty** | 100% iKamers | COM cam kết chuyển **toàn bộ thông báo chính thống** lên iCom Feed; gắn 1 sự kiện lớn công ty | WAU tuần đầu ≥ 60%; tỷ lệ xác nhận tin chính thức ≥ 90%. |
| **Gate 3 — Mở rộng Phase 2 → 4** | 100% iKamers | Ổn định 4 tuần sau Soft Launch; MCP Framework sẵn sàng iCheck/HRIS/iWiki | WAU ≥ 80%; WAER ≥ 65%; CSAT ≥ 4.0/5.0. |

---

## 12. Rủi ro, Phụ thuộc & Biện pháp Giảm thiểu

| # | Rủi ro / Phụ thuộc | Mức độ | Biện pháp giảm thiểu |
|---|---|---|---|
| **R1** | **Phình phạm vi (Scope Creep)** khiến chậm ngày launch | Cao | Áp dụng lộ trình 4 Phase (§6); khoá chặt Phase 1 (Lite MVP) chỉ tập trung 3 công cụ cốt lõi; mọi hạng mục bổ sung phải chứng minh tác động lên WAER. |
| **R2** | **COM tiếp tục đăng song song kênh cũ** làm phân tán người dùng | Cao | Xem cam kết chuyển kênh chính thống của COM là **điều kiện bắt buộc** trước Soft Launch. |
| **R3** | **Tiến độ MCP Framework dùng chung chậm** | Trung bình | Tách hoàn toàn Phase 1–2 không phụ thuộc MCP; thiết kế sẵn hợp đồng 7 server / 20 tool (§7.5) để cắm vào ngay khi AI Platform sẵn sàng. |
| **R4** | **Lệch dữ liệu HRIS / Nghỉ phép** gây mất niềm tin | Cao | Tuyệt đối không nhân bản dữ liệu gốc; mọi khối hiển thị nguồn + thời điểm đồng bộ + nút *Báo sai dữ liệu → P&OD*. |
| **R5** | **Tín hiệu sớm Manager bị hiểu là giám sát nhân sự** | Trung bình | P&OD rà soát ngôn từ; công bố minh bạch nguyên tắc sử dụng; cấm gắn điểm hay cờ đỏ đánh giá cá nhân. |
| **R6** | **Rò rỉ quyền truy cập** khi chỉ ẩn ở giao diện | Cao | Bắt buộc kiểm thử bảo mật Server-Side RBAC & Audience Filter trước Pilot. |

---

## 13. Khoảng cách Prototype → Sản phẩm Production (Gap Analysis)

Bản `prototype-v2` hiện đã hoàn chỉnh đặc tả UX/UI và luồng tương tác cho cả 4 giai đoạn, tuy nhiên cần hoàn thiện 7 hạng mục kỹ thuật sau để đưa lên Production:

1. **Backend & Persistent Storage:** Thay toàn bộ trạng thái mock/localStorage bằng database thật và tận dụng hạ tầng `myikame-dev` (đã có đồng bộ HRIS).
2. **SSO & Server-Side RBAC:** Tích hợp Google/iKame OIDC SSO, cưỡng chế toàn bộ phân quyền `RoleKey`, `audience`, phạm vi Manager và Space iWiki ở backend.
3. **Adapter đọc/ghi thật:** Kết nối API thật với HRIS, iCheck, iGoal V2, iWiki 4.0, ITPlatform, iFinance, Google Calendar, Asana và Slack.
4. **LLM & MCP Runtime thật:** Thay bộ định tuyến từ khoá (`lib/mcp.ts`) bằng MCP Client thật có Permission-Aware Retrieval và Audit Log.
5. **Notification Scheduler & Push:** Triển khai hàng đợi gửi Web Push / Slack DM, cron Bản tin sáng `08:00`, giờ yên lặng `21:00–07:00` và tự động nhắc tin bắt buộc mỗi 24h (tối đa 3 lần).
6. **CMS Quản trị cho COM & P&OD:** Phân quyền 4 cấp CMS (Admin/Editor/Moderator/Analyst), lên lịch đăng bài, quản lý hàng đợi báo cáo, tải album thực và cấu hình động bộ quest Onboarding / danh mục ứng dụng.
7. **Analytics & Step-Up Auth thật:** Tích hợp event pipeline tính WAER/WAU thực và xác thực lại Passkey/OTP cho cổng dữ liệu nhạy cảm 5 phút.

---

## 14. Danh sách Quyết định Cần Chốt (Open Decisions)

| # | Câu hỏi cần chốt | Chủ trì quyết định | Tác động |
|---|---|---|---|
| **OD-1** | Chốt phạm vi Launch đầu tiên: triển khai **Phase 1 (Lite MVP: iCheck + iGoal + iCom Feed/Events)** trước hay bao gồm luôn iWiki & CLB? | Long (BM) · BLĐ | Chốt timeline & nguồn lực kỹ thuật |
| **OD-2** | Chốt ngày Soft Launch và sự kiện lớn của công ty sẽ gắn làm đòn bẩy ra mắt? | COM · Long (BM) | Kế hoạch truyền thông & chuyển đổi kênh |
| **OD-3** | Chốt **WAER ≥ 65%** là chỉ số North Star song song với WAU ≥ 80% trong bộ OKR vận hành? | Long (BM) · P&OD | Cấu trúc Event Log & Dashboard COM |
| **OD-4** | Chốt ma trận phân quyền CMS 4 cấp cho COM (`Admin / Editor / Moderator / Analyst`) và danh mục tin được phép Push toàn công ty? | Vân, Thanh Hường (COM) | Thiết kế phân quyền Backend |
| **OD-5** | P&OD xác nhận danh sách trường HRIS hiển thị công khai, trường bắt buộc Step-up Auth 5 phút, và phê duyệt ngôn từ **Tín hiệu sớm** cho Manager? | Chị Nguyệt (P&OD) | Hồ sơ cá nhân & Không gian Quản lý |
| **OD-6** | Lộ trình sẵn sàng từng MCP Server (ưu tiên `iCheck` và `HRIS` trước) từ team AI Platform? | Nghĩa · Tâm Trần (AI) | Mốc kích hoạt Phase 3 |
| **OD-7** | Quy trình phê duyệt ứng dụng từ mức Quick Link lên Native (**iKame App Kit**) do team nào giữ vai trò review kỹ thuật/bảo mật? | Long (BM) · Sang Trần (IT) | Vận hành Nền tảng Mở (Phase 4) |

---

## Phụ lục A — Bản đồ toàn bộ Route Sản phẩm (`prototype-v2`)

| Phân hệ | Route | Màn hình | Giai đoạn |
|---|---|---|---|
| **My iKame · Cá nhân** | `/home` (và `/`) | Trang chủ iKamer (Chấm công, Omni-bar, Quick Actions, Cần bạn xử lý, Tin nổi bật, Lịch, Sự kiện, Sinh nhật) | Phase 1 |
| | `/my-requests` | Đề xuất hợp nhất đa hệ thống & Đặt phòng họp | Phase 1–2 |
| | `/my-tasks` | Việc cần làm (hệ thống + cá nhân + Focus Block) | Phase 2 |
| | `/calendar` | Lịch làm việc đồng bộ Google Calendar & Phòng trống | Phase 1–2 |
| | `/work` | Tóm tắt công việc & iCheck tuần | Phase 1 |
| | `/assistant` | Trợ lý AI iKame toàn màn hình + Bảng thao tác trực tiếp | Phase 3 |
| | `/onboarding` | Hành trình 60 ngày cho nhân sự mới | Phase 3 |
| **My iKame · Quản lý** | `/manager/overview` | Tổng quan đội ngũ, Team WAER & Tín hiệu sớm | Phase 4 |
| | `/manager/team` | Danh sách thành viên trực thuộc | Phase 4 |
| | `/manager/team/:id` | Hồ sơ 360° thành viên trực thuộc (chặn 403 ngoài phạm vi) | Phase 4 |
| | `/manager/tasks` | Duyệt đơn & Hàng đợi 1:1 | Phase 4 |
| **My iKame · Hỗ trợ** | `/support`, `/support/:topic` | Tổng quan sản phẩm & 5 trang hướng dẫn (`about`, `goals`, `knowledge`, `learning`, `policies`) | Phase 1 |
| **Sub-App · iCheck** | `/icheck`, `/icheck/watchers` | Chấm công, quỹ phép, lịch công tháng & Người quan tâm | Phase 1 |
| **Sub-App · iGoal** | `/igoal/:section` | `company`, `technology`, `team`, `projects`, `my-eks`, `checkpoint`, `feedback-360` | Phase 1 |
| **Sub-App · iCom** | `/icom/feed`, `/feed/article/:id` | iKame Feed đa định dạng & Chi tiết bài viết | Phase 1 |
| | `/icom/events`, `/icom/events/:id` | Hub Sự kiện, RSVP/Waitlist, `.ics`, Album & Khảo sát | Phase 1 |
| | `/icom/clubs`, `/icom/clubs/:clubId` | Danh bạ CLB & Không gian CLB riêng | Phase 2 |
| | `/icom/admin` | Tổng quan COM (WAER, xác nhận bắt buộc, Push/Nhắc) | Phase 2 |
| **Sub-App · iWiki** | `/iwiki`, `/iwiki/:section`, `/iwiki/space/:space` | Khám phá, iWiki AI (`ai`), `saved`, `my-docs`, `review` & 5 Spaces đơn vị | Phase 2–3 |
| **Hệ sinh thái & Chung** | `/apps`, `/product/:brandId` | App Hub, Nền tảng Mở, Bảng xếp hạng & Trang chi tiết 9 sản phẩm lõi | Phase 1 & 4 |
| | `/notifications`, `/profile`, `/search` | Trung tâm Thông báo, Hồ sơ HRIS + Nhạy cảm, Tìm kiếm toàn cục | Phase 1–3 |
| | `/403`, `/404` | Màn hình báo lỗi quyền & đường dẫn | Phase 1 |

---

## Phụ lục B — Quy chuẩn vận hành iKame đã tích hợp vào sản phẩm
Các quy định và thông tin vận hành thực tế đã được chuẩn hoá xuyên suốt dữ liệu hướng dẫn, biểu mẫu và FAQ của My iKame:
- **Văn phòng PeakView:** Tầng 9 (2 phòng họp gồm Creative Space + sân khấu), Tầng 10 (thư viện + iKame Games), Tầng 19 (mở 04/2026); quy trình Thất lạc đồ (Lost & Found qua form Asana, phản hồi 1–2 ngày làm việc).
- **Giờ làm việc, Phép & Phúc lợi:** `08:30–12:00` & `13:30–18:00` (T2–T6); đi muộn/về sớm `> 2 giờ` quy đổi nghỉ phép nửa ngày; 12 ngày phép năm (`+1 ngày / 2 năm` thâm niên, thử việc tối đa 2 ngày, phép tồn dùng đến hết Q1 năm sau, nghỉ `≥ 5 ngày` báo trước 2 tuần); phép hỉ kết hôn 4 ngày; phụ cấp ăn trưa 1.000.000đ/tháng; bảo hiểm sức khoẻ iKame Care; Company Trip (100% chính thức / 50% thử việc & Intern).
- **Quản trị mục tiêu & Đánh giá (iGoal V2):** 3 nhóm EKS (`Grow iKame` / `Grow Your Team` / `Grow Yourself`), tổng trọng số `100/100`; 4 loại báo cáo; Checkpoint 2 kỳ/năm (Tháng 6 & Tháng 12) gồm 5 bước, công thức **70% iKameWHAT + 30% iKameHOW** (đạt 4–5★ yêu cầu `iKameHOW ≥ 3`); Feedback 360 ẩn danh (EARN).
- **Hạ tầng IT & An toàn thông tin:** Platform SSO (18/11/2026); ITPlatform thay Asana cho toàn bộ ticket IT (15/09/2026); iFinance phiên bản mới (13/11/2026); quy định truy cập từ xa chỉ dùng **FortiClient VPN** (06/11/2026), bắt buộc 2FA, nghiêm cấm đưa API key/secret token/private key/mật khẩu/`.env`/PII vào công cụ AI.
- **Văn hoá & Học tập:** 6 Giá trị cốt lõi (*Ngọn lửa chung · Tôn trọng · Nghĩ lớn · Trao quyền - Tự chủ · Sáng tạo - Cải tiến - Đổi mới · Khát khao Nâng tầm*); chuỗi *Learn & Share*, chương trình *Learning Pioneer* (120 điểm / 200 điểm), chính sách tài trợ khoá học ngoài 30%–100%.
