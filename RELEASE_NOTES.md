# Release Notes — My iKame v2.5

**Phiên bản:** `v2.5` (`2.5.0`)  
**Ngày phát hành:** 04/12/2026  
**Nhánh phát hành:** `master`  
**Nhánh lưu trữ bản trước:** [`backup/master-pre-support-hub`](https://github.com/dungnvikame/my-ikame-v2/tree/backup/master-pre-support-hub)

---

## Tóm tắt bản phát hành

Bản **My iKame v2.5** tập trung làm gọn trải nghiệm điều hướng cốt lõi theo phong cách **Google Quiet Hub**, bổ sung cơ chế chuyển đổi lộ trình **4 Phase phát hành** phục vụ trình bày & kiểm thử, đồng thời tái cấu trúc toàn bộ khu vực **Hỗ trợ & Cẩm nang** thành trải nghiệm **2 tầng thân thiện cho người mới** (Trang tổng quan dễ hiểu + Bài hướng dẫn chuyên sâu theo từng chủ đề).

---

## 1. Tái cấu trúc Hỗ trợ & Cẩm nang (2 tầng, dễ hiểu cho người mới)

### Trang điều phối chính & Bảo toàn Tổng quan My iKame
- **`/support` (Hỗ trợ & Cẩm nang):** Trang hub điều phối trung tâm bằng các thẻ nội dung gọn gàng, đưa người dùng tới đúng mảng hướng dẫn và công cụ tương ứng theo từng Phase.
- **`/support/overview` (Tổng quan My iKame):** Bảo toàn trọn vẹn trang tổng quan sản phẩm My iKame gốc (một ngày làm việc, hệ sinh thái ứng dụng, lăng kính vai trò và FAQ).

### Thiết kế lại 4 trang chuyên sâu theo cấu trúc Hub → Bài chi tiết (`/support/:topic/:sectionId`)
Thay vì một landing page dài nhiều khối nội dung gây ngợp, mỗi trang chính giờ gồm: **giải thích trực diện cách iKame đang vận hành** + **Bức tranh tổng thể 4 bước** + **các thẻ bài viết con chia theo câu hỏi thực tế**. Bấm vào từng thẻ chỉ mở duy nhất nội dung chuyên sâu đó kèm điều hướng *Bài trước / Bài tiếp theo*:

- **Mục tiêu (`/support/goals`) — 6 bài con / 2 nhóm:**
  - *Hiểu khái niệm & Cách đánh giá:* `OKR là gì? EKS là gì?`, `Chu kỳ mục tiêu & Đánh giá của công ty`, `Cách thức đánh giá Checkpoint & Góp ý 360°` (70% WHAT / 30% HOW, 5 bước, mẫu EARN).
  - *Thực hành hằng ngày & Công cụ iGoal:* `Cách thức báo cáo & Check-in định kỳ`, `Hướng dẫn sử dụng công cụ iGoal`, `Câu hỏi thường gặp & Đầu mối hỗ trợ`.
- **Tri thức (`/support/knowledge`) — 4–5 bài con / 2 nhóm:**
  - *Hiểu iWiki & Cách tìm tài liệu:* `iWiki là gì? Khi nào dùng iWiki vs Slack?`, `7 Thư mục công ty trên iWiki gồm những gì?`, `Hướng dẫn dùng iWiki AI` *(Phase 3+)*.
  - *Đóng góp tri thức & An toàn AI:* `Hướng dẫn viết & Đóng góp bài lên iWiki`, `Quy định An toàn Dữ liệu khi dùng AI`.
- **Học tập & Phát triển (`/support/learning`) — 5 bài con / 2 nhóm:**
  - *Lộ trình học tập & Chương trình nội bộ:* `Học tập tại iKame & Kế hoạch phát triển (IDP)`, `Chuỗi Learn & Share & Cộng đồng thực hành`, `Buddy, Mentor & Ngày hội Mentor’s Day`.
  - *Quyền lợi học phí & Chương trình Vinh danh:* `Chính sách tài trợ 30%–100% học phí khóa ngoài`, `Learning Pioneer 2026 là gì? Cách tích điểm`.
- **Chính sách & Phúc lợi (`/support/policies`) — 6 bài con / 2 nhóm:**
  - *Chế độ làm việc & Phúc lợi hằng ngày:* `Giờ làm việc, Chấm công & Cách tính phép năm`, `Hệ thống Phúc lợi & Bảo hiểm sức khỏe 2026`, `Cách tạo đơn trên iCheck & Đề xuất của tôi`.
  - *Văn phòng, Bảo mật IT & Thanh toán:* `Nội quy văn phòng Peak View & Đặt phòng họp`, `Bảo mật IT, FortiClient VPN & Yêu cầu thiết bị`, `Thanh toán iFinance & Danh bạ đầu mối hỗ trợ`.

---

## 2. Trang chủ (Quiet Hub) & Section Khám phá cho giai đoạn Public

- **Mở rộng khung nội dung Trang chủ** lên `1080px` cân đối, giữ trọng tâm vào 1 dải tín hiệu ưu tiên (`Bạn có N việc cần xử lý` đồng bộ 1:1 với `/my-tasks` và badge Sidebar) cùng 3 thẻ thông tin đọc lướt.
- **Thêm khu vực “Khám phá My iKame”** gồm 3 thẻ có minh họa trực quan (hỗ trợ thu gọn/mở rộng) giúp người dùng giai đoạn đầu public nhanh chóng nắm được các phân hệ và hướng dẫn cốt lõi.

---

## 3. Tối ưu Sidebar & Trải nghiệm Hành trình 60 ngày trên Topbar

- **Gọn mục Cá nhân trên Sidebar** xuống còn 4 mục cốt lõi: `Trang chủ`, `Việc cần xử lý`, `Đề xuất của tôi`, `Lịch`.
- **Gom 6 mục hỗ trợ vào nhóm thu gọn “Hỗ trợ & Cẩm nang”** trên Sidebar (`Tổng quan`, `Về iKame`, `Mục tiêu`, `Tri thức`, `Học tập & phát triển`, `Chính sách & phúc lợi`).
- **Đưa Hành trình 60 ngày lên Topbar** như một trải nghiệm hành trình riêng cho nhân sự trong giai đoạn thử việc (`ikamer_new`, Phase 2+), giúp Sidebar gọn hơn đồng thời tạo điểm nhấn xuyên suốt.

---

## 4. Bộ chuyển đổi 4 Phase phát hành (Release Switcher)

- Hỗ trợ xem trước và kiểm thử trực tiếp 4 giai đoạn ra mắt qua thanh chuyển đổi hoặc tham số URL `?phase=1..4` (và `?clean=1`):
  - **Phase 1 (12/2026):** Core Workplace Suite (Trang chủ, Việc cần xử lý, iCheck, iGoal, iCom Feed/Sự kiện, Lịch & Đặt phòng).
  - **Phase 2 (01/2027):** Tri thức iWiki & Hành trình Onboarding 60 ngày.
  - **Phase 3 (02/2027):** Trợ lý AI iKame, iWiki AI, Đề xuất đa hệ thống & Điều phối COM / CLB.
  - **Phase 4 (03–04/2027):** Manager Suite (Nhịp team & Hồ sơ 360°) & Open Platform (Custom Apps / App Kit).
- Phân quyền route chi tiết bao gồm cả các trang con `/support/knowledge/*`, `/support/learning/*` và `/support/knowledge/iwiki-ai`.

---

## Kiểm thử & Khả năng tương thích

- Đã xác minh biên dịch TypeScript (`tsc --noEmit`) và build production (`vite build`) thành công với **0 lỗi**.
- Hỗ trợ đầy đủ 3 giao diện **Light / Dark / Noel** trên desktop và màn hình nhỏ.
