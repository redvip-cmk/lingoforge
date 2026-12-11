# LingoForge · Tài khoản, đồng bộ, xếp hạng, ngữ pháp

## Cài đặt (khoảng 5 phút)
1. Chép các file này vào repo `lingoforge`, giữ nguyên cấu trúc thư mục:
   `assets/account.js`, `assets/lf-config.js`, `grammar/index.html`, `grammar/data.js`, `tools/apply_account.py`, `supabase/schema.sql`
2. **Supabase → SQL Editor**: dán `supabase/schema.sql` → Run.
3. **Project Settings → API**: copy *Project URL* + *anon/publishable key* → dán vào `assets/lf-config.js`.
4. **Authentication → URL Configuration**:
   - Site URL: `https://<user>.github.io/lingoforge/`
   - Redirect URLs: thêm `https://<user>.github.io/lingoforge/**` (và `http://localhost:*/**` nếu test ở máy)
5. Chạy `python tools/apply_account.py` để gắn nút 👤 + 📘 vào 6 trang.
6. Commit + push (không commit `*.bak`).

## Chống DDoS / spam — nên bật thêm trong Dashboard
| Ở đâu | Bật gì |
|---|---|
| Authentication → Attack Protection | **CAPTCHA (Cloudflare Turnstile)** → dán secret key; site key dán vào `TURNSTILE_SITEKEY` |
| Authentication → Rate Limits | Sign-up/sign-in ≈ 30 / 5 phút / IP; email ≈ 2–4 / giờ |
| Authentication → Providers → Email | Bật *Confirm email*, mật khẩu tối thiểu 8 ký tự |
| Authentication → Attack Protection | Bật *Leaked password protection* (nếu gói hỗ trợ) |

Đã có sẵn trong code:
- **Client:** honeypot chặn bot, chặn submit < 1.5s, khoá đăng nhập tăng dần (15s → 15 phút) sau 3 lần sai, cooldown tạo tk 60s / gửi mail 90s, debounce đồng bộ ≥ 11s.
- **Server (Postgres):** RLS (mỗi người chỉ đọc/sửa của mình), throttle ghi tiến độ 10s/lần, hồ sơ 3s/lần, giới hạn dữ liệu 3 MB, ràng buộc độ dài mọi trường, XP **tính phía server** (không gửi XP từ client), bảng xếp hạng qua hàm chỉ trả trường công khai (không lộ email, bio, năm sinh).

## Cách đồng bộ hoạt động
- Đồng bộ **toàn bộ localStorage** của app (vf_, jf_, jkn_, …) nên không cần sửa code cũ.
- Đăng nhập lần đầu: dữ liệu đang có trên máy được **gộp** lên tài khoản (thẻ SRS lấy bản tiến xa hơn, lịch sử gộp không trùng).
- Máy dùng chung: khi đăng xuất có hỏi xoá tiến độ khỏi máy.
- XP = từ "Đã nhớ" ×10 + ⭐ đặt câu ×5 + điểm ngữ pháp ×3 (giống công thức trong practice.js).
