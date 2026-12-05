# LingoForge · English · 中文 · 日本語 — Hành trình xuyên thiên hà 🚀

Web học từ vựng tĩnh (HTML/CSS/JS thuần, không server, không thư viện ngoài), chạy trên **GitHub Pages**, Live Server hoặc mở thẳng file.

| Đường dẫn | Nội dung |
|---|---|
| `index.html` | Trang chọn ngôn ngữ |
| `en/index.html` | **VocabForge** – English CEFR A1–C2 · đặt câu chuẩn IELTS |
| `zh/index.html` | **HanziForge** – HSK 3.0 cấp 1–6 · đặt câu chuẩn HSK |
| `ja/kana.html` · `ja/kanji.html` · `ja/index.html` | **JapanForge** – かな → 漢字 → 語彙 JLPT N5–N1 |
| `assets/cosmos.css` | Giao diện vũ trụ |
| `assets/cosmos.js` | Nền sao, hệ mặt trời, hành tinh dựng bằng code, tương tác chuột |
| `assets/deepspace.js` | Hố đen, pulsar, khổng lồ đỏ, sao chổi, mưa sao băng, đĩa bay, đại chiến không gian, robot vs kaiju |
| `assets/heroes.js` | 👊 Anh hùng một đấm · 🌀 Pháp sư bịt mắt (Xanh + Đỏ = Tím) · ⚡ Chiến binh tóc vàng xả chưởng · 🚂 Chuyến tàu Ngân Hà (lớp phủ nổi trên nội dung) |
| `assets/anime.js` | 🍥 Ninja · Loa Toàn Hoàn · 🦾 Quái vật số 8 · 🌊 Thủy Hô Hấp · 👒 Tay cao su (cel-shading viền mực) |
| `assets/director.js` | 🎬 Bảng điều khiển: công tắc Ngẫu nhiên, tần suất, 17 hiệu ứng, Dừng tất cả · 🌌 cực quang · 💥 siêu tân tinh · ✳️ chòm sao · 🌸 hoa anh đào |
| `assets/practice.js` | Hành trình theo hành tinh, lộ trình theo Bài, ✍️ Trạm đặt câu |
| `tools/apply_cosmos.py` | Gắn 3 file JS + CSS vào các trang dữ liệu lớn, sửa link |

## v3 · Deep Space
- **Thiên thể**: hố đen có đĩa bồi tụ + vòng photon + bẻ cong ánh sao (lại gần thì đĩa quay nhanh), sao neutron/pulsar có 2 chùm tia quay (lại gần thì quay nhanh), sao khổng lồ đỏ cuồn cuộn, sao lùn đỏ, sao lùn nâu, sao chổi.
- **Sự kiện** (tự xuất hiện mỗi 30–55 giây, hoặc bấm ở bảng góc trái dưới):
  ☄️ mưa sao băng · 🛸 đĩa bay có người ngoài hành tinh, bay tới chiếu tia hút con trỏ (click vào để đuổi đi) · ⚔️ phi đội tiêm kích cánh X đấu cánh lục giác, chiến hạm hình nêm, laser đỏ/xanh, nổ · 🦖 robot khổng lồ đấu kaiju trên chân trời Mặt Trăng (đấm, nắm đấm tên lửa, tia gầm, khiên năng lượng, pháo plasma) · 🌠 sao chổi.
- **✨/🌙**: tắt sự kiện tự động khi cần tập trung học (thiên thể nền vẫn giữ), lưu lại cho lần sau.
- Đặt câu đạt ⭐⭐⭐ → mưa sao băng; hoàn thành lượt đặt câu ≥ 80% → đĩa bay ghé thăm.
- Mọi hình vẽ bằng code, phong cách tự thiết kế – không dùng ảnh, logo hay nhân vật có bản quyền.

## v4.1 · Heroes
Bấm 👊 🌀 ⚡ 🚂 ở bảng góc trái dưới, hoặc để chế độ ✨ tự gọi (mỗi 40–80 giây, chỉ 1 sự kiện anh hùng một lúc). Đi qua đầu tàu bằng chuột sẽ toé sao. Chế độ 🌙 tắt hết sự kiện tự động.

## v4.2 · Director
Nút 🎬 góc trái dưới (chấm xanh = Ngẫu nhiên đang bật). Ngẫu nhiên: Ít 45–75s · Vừa 18–32s · Nhiều 7–13s, chỉ 1 cảnh lớn một lúc. Trạng thái lưu ở `localStorage['lingoforge_director']`.

## Cài đặt (1 lần)
1. Giải nén vào thư mục repo (giữ nguyên `en/`, `zh/`, `ja/index.html`, `ja/kanji.html` gốc).
2. `python tools/apply_cosmos.py` → phải thấy `[OK]` hoặc `[đã có]` cho đủ 5 trang. Dòng `[THIẾU]` = file gốc chưa nằm đúng chỗ.
3. Mở `index.html` bằng Live Server (VS Code phải **Open Folder** đúng thư mục `lingoforge`).

## Deploy GitHub Pages
```bash
git add . && git commit -m "LingoForge v3 · Deep Space" && git push
```
Settings › Pages › *Deploy from a branch* › `main` / `/ (root)`. Đường dẫn đều tương đối, tên file viết thường; có `.nojekyll`, `.gitignore` loại `*.bak`.

## Giấy phép
Xem [NOTICE.md](NOTICE.md).
