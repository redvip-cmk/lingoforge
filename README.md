# LingoForge · English · 中文 · 日本語

Ba trang học từ vựng tĩnh (HTML thuần, không cần server, không thư viện ngoài):

| Thư mục | Trang | Nội dung |
|---|---|---|
| `en/` | **VocabForge** | English CEFR A1–C2 · 4.397 từ | 
| `zh/` | **HanziForge** | HSK 3.0 cấp 1–6 · 5.400 từ · khớp lộ trình 720 ngày (Excel COOKIE_CAO V4) |
| `ja/` | **JapanForge** | `kana.html` かな 220 chữ (hiragana + katakana) · `kanji.html` 漢字 2.211 kanji N5–N1 · `index.html` 語彙 8.334 từ JLPT N5–N1 |

## Chuẩn chung
- 10 từ / ngày, đánh số "Ngày n" liên tục qua các cấp, có ngày ôn giữa các cấp.
- Flashcard gõ lại (EN: chữ · ZH: chữ Hán hoặc pinyin không dấu · JA: từ, hiragana/katakana hoặc romaji; kana chấp nhận cả Hepburn và Kunrei: shi/si, tsu/tu…).
- Tiếng Nhật học theo thứ tự かな → 漢字 → 語彙; mỗi phần có lộ trình, ôn tập, phòng thi và tiến độ riêng (`jkn_` / `jkj_` / `jf_`).
- Ôn tập ngắt quãng 1 → 3 → 7 → 16 → 35 ngày.
- Phòng thi 50 câu / 5 phần, Hardcore 35 giây/câu, Combo, chữa bài.
- Tiến độ lưu `localStorage`, tách ngăn `vf_` / `hf_` / `jkn_` / `jkj_` / `jf_`.
- Giọng đọc dùng Web Speech của trình duyệt (`en-US`, `zh-CN`, `ja-JP`). Windows: Settings › Time & language › Speech › thêm giọng nếu thiếu.

## Deploy lên GitHub Pages
1. Tạo repo **public** (ví dụ `lingoforge`), đẩy toàn bộ thư mục này lên nhánh `main`:
   ```bash
   git init && git add . && git commit -m "LingoForge v1"
   git branch -M main
   git remote add origin https://github.com/<user>/lingoforge.git
   git push -u origin main
   ```
2. Repo › **Settings › Pages** › Source: *Deploy from a branch* › Branch `main` / folder `/ (root)` › Save.
3. Sau 1–2 phút: `https://<user>.github.io/lingoforge/` (trang chọn ngôn ngữ), `…/en/`, `…/zh/`, `…/ja/`.

File `.nojekyll` đã có sẵn để GitHub phục vụ nguyên trạng.

## Chạy trên máy
Mở thẳng `index.html` hoặc từng `*/index.html` bằng Chrome/Edge.

## Giấy phép
Xem [NOTICE.md](NOTICE.md). ⚠️ Kiểm tra nguồn dữ liệu `en/` trước khi để repo public.
