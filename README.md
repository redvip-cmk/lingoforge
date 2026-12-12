# LingoForge · English · 中文 · 日本語 — Hành trình xuyên thiên hà 🚀

Web học từ vựng tĩnh (HTML/CSS/JS thuần, không server, không thư viện ngoài), chạy trên **GitHub Pages**, Live Server hoặc mở thẳng file.

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang chọn ngôn ngữ |
| `en/index.html` | **VocabForge** – English CEFR A1–C2 · đặt câu chuẩn IELTS |
| `zh/index.html` | **HanziForge** – HSK 3.0 cấp 1–6 · đặt câu chuẩn HSK |
| `ja/kana.html` · `ja/kanji.html` · `ja/index.html` | **JapanForge** – かな → 漢字 → 語彙 JLPT N5–N1 |
| `assets/cosmos.css` | Giao diện vũ trụ + HUD máy móc (khung góc ngắm, lưới toạ độ, quét tia) |
| `assets/cosmos.js` | Nền sao, hệ Mặt Trời, hành tinh dựng bằng code, tương tác chuột |
| `assets/deepspace.js` | Hố đen, pulsar, khổng lồ đỏ, sao lùn, sao chổi (đuôi bụi + đuôi ion) |
| `assets/phenomena.js` | 🔭 Đài quan sát: 14 hiện tượng thiên văn, tâm ngắm, dải đo đạc, cảnh báo sự kiện |
| `assets/practice.js` | Hành trình theo hành tinh, lộ trình theo Bài, ✍️ Trạm đặt câu |
| `assets/account.js` | Tài khoản, đồng bộ, xếp hạng, tab Ngữ pháp (Supabase) |
| `tools/lf_upgrade.py` | Nâng cấp các trang HTML lên v6 · `--bump x.y.z` để đổi phiên bản asset |

## v6 · Observatory
- **Chỉ hiện tượng thiên văn thật**, đã bỏ toàn bộ nhân vật anime, đĩa bay, đại chiến, robot–kaiju.
- 🔭 **Đài quan sát** (góc trái dưới): ☄️ mưa sao băng · 🌠 sao chổi · 🌌 cực quang · 💥 siêu tân tinh · ✳️ chòm sao · 🌑 nhật thực toàn phần (vầng nhật hoa, nhẫn kim cương) · ☀️ bão Mặt Trời/CME (kéo theo cực quang) · 🌀 thiên hà xoắn ốc · 🔭 chuẩn tinh · 🫧 tinh vân hành tinh · 〰️ sóng hấp dẫn → kilonova (bẻ cong ánh sao thật) · 💍 vành Einstein · ⚪ nova sao đôi · 🛰️ vệ tinh lóe sáng.
- **HUD**: tâm ngắm theo chuột, dải đo đạc (UTC · RA/DEC · FPS · sự kiện), cảnh báo "PHÁT HIỆN" khi có sự kiện. Tuỳ chọn lưu ở `localStorage['lf_ui_obs']` (không đồng bộ lên cloud).
- **Tải trang**: asset dùng `?v=<phiên bản>` nên được cache; ảnh hành tinh cache trong phiên; hành tinh nền dựng luân phiên.
- **Tiến độ**: ID từ ổn định `cấp|từ` (thêm/xoá/sắp xếp từ không còn làm lệch tiến độ), tự chuyển dữ liệu ID số cũ.
- **Đồng bộ**: kéo cloud về xong thì nạp lại tiến độ đang mở (không bị ghi đè), đẩy khi đóng tab; XP tính theo tiền tố rõ ràng.

## Cài đặt / nâng cấp
1. Chép các file mới đè vào repo, xoá `assets/heroes.js`, `assets/anime.js`, `assets/director.js`, `tools/apply_cosmos.py`, `tools/apply_account.py`.
2. `python tools/lf_upgrade.py` → phải thấy `[OK]` hoặc `[đã mới]` cho đủ 7 trang.
3. Supabase → SQL Editor → chạy lại toàn bộ `supabase/schema.sql` (idempotent).
4. Mỗi lần deploy sửa asset: `python tools/lf_upgrade.py --bump 6.0.1`.

## Deploy GitHub Pages
```bash
git add . && git commit -m "LingoForge v6 · Observatory" && git push
```
Settings › Pages › *Deploy from a branch* › `main` / `/ (root)`. Có `.nojekyll`; `.gitignore` nên có dòng `*.bak`.

## Giấy phép
Xem [NOTICE.md](NOTICE.md).

