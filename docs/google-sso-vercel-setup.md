# Hướng dẫn Google SSO (`@ikameglobal.com`) trên Vercel (Không cần Env Vars & Không cần Client Secret)

Bản prototype My iKame xác thực bằng **Google Identity Services (Sign In With Google)** kết hợp **xác minh Google ID Token trực tiếp phía máy chủ Vercel**:
- **Không cần Client Secret**, **không cần cấu hình Environment Variables trên Vercel** (chạy ngay trên gói Vercel Hobby miễn phí!).
- Khi người dùng đăng nhập Google, trình duyệt gửi **Google ID Token (JWT có chữ ký RSA của Google)** lên `POST /api/auth/google-token`.
- Máy chủ Vercel xác minh token với Google (`https://oauth2.googleapis.com/tokeninfo`), khóa cứng:
  - `aud === GOOGLE_CLIENT_ID`
  - `email_verified === true`
  - `email` kết thúc bằng `@ikameglobal.com` và Google Workspace domain `hd === 'ikameglobal.com'`
- Lưu chính Google ID Token hợp lệ trong cookie **`HttpOnly; Secure; SameSite=Lax`** và kiểm tra lại ở `GET /api/auth/me`.
- Toàn bộ ứng dụng prototype được tách sang lazy chunk (`AuthenticatedApp`) — trình duyệt chưa tải nội dung nội bộ trước khi xác thực thành công.

## Kiểm tra nhanh trên Google Cloud Console
Đảm bảo trong OAuth Client ID (`1069523596917-5jmuscrnitkplmelubcpumqi1qr0dcc3.apps.googleusercontent.com`):
1. Mục **Audience** đã bấm **Publish app** (External).
2. Mục **Authorized JavaScript origins** đã thêm chính xác domain Vercel của bạn (ví dụ `https://my-ikame-v2.vercel.app`, không có dấu `/` ở cuối).
