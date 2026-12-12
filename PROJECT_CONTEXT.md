# PROJECT CONTEXT
- Path: D:\Something\Web\lingoforge
- Time: 2026-12-12 08:06
- Total files: 31

## 1. FILE LIST
```
.gitignore  (0 KB)
.nojekyll  (0 KB)
index.html  (6.6 KB)
index.html.bak  (5.9 KB)
NOTICE.md  (3 KB)
README.md  (4.1 KB)
SETUP_ACCOUNT.md  (2.4 KB)
assets\account.js  (38.3 KB)
assets\anime.js  (24 KB)
assets\cosmos.css  (12.9 KB)
assets\cosmos.js  (23 KB)
assets\deepspace.js  (25 KB)
assets\director.js  (10.8 KB)
assets\heroes.js  (24.6 KB)
assets\lf-config.js  (0.7 KB)
assets\practice.js  (29.4 KB)
en\index.html  (1166.6 KB)
en\index.html.bak  (1165.7 KB)
grammar\data.js  (24.7 KB)
grammar\index.html  (7.2 KB)
ja\index.html  (1023 KB)
ja\index.html.bak  (1022.1 KB)
ja\kana.html  (84.2 KB)
ja\kana.html.bak  (83.3 KB)
ja\kanji.html  (685.9 KB)
ja\kanji.html.bak  (685 KB)
supabase\schema.sql  (8.3 KB)
tools\apply_account.py  (1.3 KB)
tools\apply_cosmos.py  (2 KB)
zh\index.html  (1104.6 KB)
zh\index.html.bak  (1103.6 KB)
```

## 2. SOURCE + CONFIG

### index.html
````html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LingoForge · Hành trình ngôn ngữ xuyên thiên hà</title>
<meta name="description" content="Học từ vựng English · 中文 · 日本語 như một cuộc phiêu lưu vũ trụ: flashcard, ôn tập ngắt quãng, phòng thi, đặt câu theo chuẩn IELTS · HSK · JLPT.">
<script>document.write('<link rel="stylesheet" href="assets/cosmos.css?t='+Date.now()+'">')</script>
<style>
*{box-sizing:border-box;margin:0}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--txt);min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:64px 18px 70px}
.eyebrow{font-size:12px;letter-spacing:5px;color:var(--acc);font-weight:800;text-transform:uppercase;text-shadow:0 0 14px #6ee7ff88}
h1{font-size:clamp(40px,7vw,72px);font-weight:900;letter-spacing:-2px;margin-top:8px;text-align:center}
h1 i{font-style:normal;background:linear-gradient(90deg,#6ee7ff,#b39dff,#ffd166);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:var(--mut);margin:14px 0 46px;text-align:center;max-width:680px;line-height:1.7}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:22px;width:min(1040px,100%)}
a.world{position:relative;display:block;padding:26px 26px 24px;border-radius:24px;color:inherit;text-decoration:none;overflow:hidden;
  background:var(--card);border:1px solid #2f3b80aa;backdrop-filter:blur(8px);transition:transform .25s,box-shadow .25s,border-color .25s}
a.world:hover,a.world:focus-visible{transform:translateY(-8px);border-color:var(--acc);box-shadow:0 30px 70px -30px #6ee7ffaa;outline:none}
.orbit{position:relative;width:130px;height:130px;margin-bottom:14px;display:grid;place-items:center}
.orbit img{width:104px;height:104px;transition:transform .8s cubic-bezier(.2,.8,.2,1);filter:drop-shadow(0 0 24px #6ee7ff33)}
a.world:hover .orbit img{transform:scale(1.1) rotate(-10deg)}
.orbit b{position:absolute;right:-4px;bottom:6px;font-size:28px;font-weight:900;color:#fff;text-shadow:0 2px 12px #000,0 0 20px #6ee7ff}
.orbit .ringx{position:absolute;inset:0;border-radius:50%;border:1px dashed #9fb0ff44;animation:rot 14s linear infinite}
.orbit .ringx:after{content:"";position:absolute;top:-4px;left:50%;width:8px;height:8px;border-radius:50%;background:#d8d6d0;box-shadow:0 0 10px #fff8}
@keyframes rot{to{transform:rotate(360deg)}}
.name{font-size:24px;font-weight:900}.name i{font-style:normal;color:var(--yel)}
.meta{color:var(--mut);font-size:14px;line-height:1.7;margin-top:6px}
.tag{display:inline-block;margin-top:16px;font-size:12px;font-weight:800;letter-spacing:1px;color:var(--acc);border:1px solid #6ee7ff55;border-radius:999px;padding:5px 12px}
.std{width:min(1040px,100%);margin-top:44px;padding:22px 26px;border-radius:18px;background:var(--card);border:1px solid #2f3b80aa;color:var(--mut);font-size:14px;line-height:1.9;backdrop-filter:blur(8px)}
.std b{color:var(--txt)}
.hint{margin-top:18px;color:var(--mut);font-size:12px;opacity:.8;text-align:center;line-height:1.8}
footer{margin-top:28px;color:var(--mut);font-size:12px;text-align:center;line-height:1.8}footer a{color:var(--mut)}
@media(prefers-reduced-motion:reduce){.orbit .ringx{animation:none}}
</style>
</head>
<body>
<div class="eyebrow">✦ Language Space Program ✦</div>
<h1>Lingo<i>Forge</i>.</h1>
<p class="sub">Ba thiên hà từ vựng, một hành trình. Mỗi cấp độ là một hành tinh: học theo bài, flashcard gõ lại, ôn tập ngắt quãng, phòng thi 50 câu và <b>trạm đặt câu</b> chấm theo chuẩn IELTS · HSK · JLPT.</p>
<div class="grid">
 <a class="world" href="en/index.html"><div class="orbit"><div class="ringx"></div><img data-planet="Trái Đất" data-size="208" alt="Trái Đất"><b>Aa</b></div>
  <div class="name">Vocab<i>Forge</i></div><div class="meta">English · CEFR A1 → C2 · đặt câu chuẩn IELTS<br>4.397 từ · IPA · collocation · đồng/trái nghĩa</div><span class="tag">ENGLISH ↗</span></a>
 <a class="world" href="zh/index.html"><div class="orbit"><div class="ringx"></div><img data-planet="Hoả" data-size="208" alt="Sao Hoả"><b>汉</b></div>
  <div class="name">Hanzi<i>Forge</i></div><div class="meta">中文 · HSK 3.0 cấp 1 → 6 · đặt câu chuẩn HSK<br>5.400 từ · pinyin · bẫy thanh điệu</div><span class="tag">中文 ↗</span></a>
 <a class="world" href="ja/kana.html"><div class="orbit"><div class="ringx"></div><img data-planet="Thổ" data-size="208" alt="Sao Thổ"><b>語</b></div>
  <div class="name">Japan<i>Forge</i></div><div class="meta">日本語 · <b>かな</b> 220 chữ → <b>漢字</b> 2.211 → <b>語彙</b> 8.334 từ<br>JLPT N5 → N1 · đặt câu chuẩn JLPT</div><span class="tag">日本語 ↗</span></a>
</div>
<div class="std"><b>Luật bay chung:</b> lộ trình chia theo <b>bài</b> (mỗi bài ghi rõ số từ và số đã học) · thẻ "Đã nhớ / Cần ôn" giãn 1→3→7→16→35 ngày · phòng thi 50 câu, Hardcore và Combo · ✍️ Đặt câu: chọn ngẫu nhiên từ trong bài, chấm theo chuẩn cấp độ, nhận ⭐ · XP và cấp bậc phi hành · tiến độ lưu ngay trên trình duyệt, không gửi đi đâu.</div>
<p class="hint">🖱️ Rê chuột bẻ cong ánh sao · lại gần hố đen / pulsar / Mặt Trời để xem chúng phản ứng · click tạo sóng xung kích · bấm vào đĩa bay để đuổi nó đi<br>Bấm 🎬 ở góc trái dưới: bật/tắt <b>ngẫu nhiên</b>, chọn tần suất, hoặc tự gọi 17 hiệu ứng vũ trụ &amp; anime.</p>
<footer>Dự án học tập cá nhân, không liên kết với Oxford, IELTS, Hanban/CLEC hay Japan Foundation.<br>Nguồn dữ liệu và giấy phép: <a href="NOTICE.md">NOTICE.md</a></footer>
<script>document.write('<script src="assets/cosmos.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="assets/deepspace.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="assets/heroes.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="assets/anime.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="assets/director.js?t='+Date.now()+'"><\/script>')</script>
<!-- LF-ACCOUNT -->
<script>document.write('<script src="assets/lf-config.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="assets/account.js?t='+Date.now()+'"><\/script>')</script>
<!-- /LF-ACCOUNT -->
</body>
</html>

````

### NOTICE.md
````md
# NOTICE – Nguồn dữ liệu & giấy phép

Mã nguồn (HTML/CSS/JS) của LingoForge do chủ repo viết. Dữ liệu từ vựng đến từ các nguồn dưới đây và giữ nguyên giấy phép gốc.

| Trang | Dữ liệu | Nguồn | Giấy phép |
|---|---|---|---|
| `zh/` HanziForge | 5.400 từ HSK 3.0 cấp 1–6: hanzi, pinyin, từ loại, nghĩa Anh, câu ví dụ | [itsyujay/hsk3-vocabulary](https://github.com/itsyujay/hsk3-vocabulary) – theo Đề cương HSK 3.0 (CLEC, 11/2025) | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| `zh/` | Nghĩa tiếng Việt HSK1–3 (1.000 từ) | Biên soạn cho dự án | CC BY 4.0 |
| `ja/` JapanForge | 8.334 từ JLPT N5–N1: từ, cách đọc, nghĩa Anh, câu ví dụ | [OpenJLPT](https://github.com/evanclan/OpenJLPT) ← JMdict/EDICT (EDRDG), danh sách cấp độ của Jonathan Waller (tanos.co.uk), câu ví dụ Tatoeba | [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) – **phần dữ liệu tiếng Nhật phải giữ CC BY-SA 4.0** |
| `ja/kanji.html` | 2.211 kanji N5–N1: âm On/Kun, số nét, nghĩa Anh | [OpenJLPT](https://github.com/evanclan/OpenJLPT) ← KANJIDIC2 (EDRDG), cấp độ theo J. Waller, câu ví dụ Tatoeba | CC BY-SA 4.0 |
| `ja/kana.html` | Bảng hiragana/katakana, nhóm chữ, bẫy chữ giống, từ ví dụ + nghĩa Việt (bản 2) | Biên soạn cho dự án (dựa trên bản trước lấy từ OpenJLPT) | CC BY-SA 4.0 |
| `en/` VocabForge | 4.397 từ CEFR A1–C2: IPA, từ đồng/trái nghĩa, collocation, câu ví dụ | ⚠️ **Chủ repo cần ghi rõ nguồn** trước khi public | ⚠️ Chưa xác định |

| `assets/` | Giao diện COSMOS, thiên thể & tàu vũ trụ vẽ bằng code, trạm đặt câu | Code do chủ repo viết | Theo giấy phép mã nguồn của repo |

## Lưu ý
- JLPT **không công bố** danh sách từ chính thức từ năm 2010; cấp N5–N1 ở đây là ước lượng theo danh sách cộng đồng.
- Đề luyện tập trong app **không phải** đề thi HSK/JLPT/IELTS chính thức.
- EDRDG files (JMdict, KANJIDIC2) are the property of the Electronic Dictionary Research and Development Group and are used in conformance with the Group's [licence](https://www.edrdg.org/edrdg/licence.html).
- Chuẩn đặt câu (độ dài, cấu trúc thử thách) là tiêu chí luyện tập do dự án tự đặt, mô phỏng độ khó HSK / IELTS (qua CEFR) / JLPT – không phải thang chấm chính thức.
- Mọi hình ảnh (hành tinh, hố đen, đĩa bay, kaiju, robot, phi thuyền) đều vẽ bằng code theo phong cách tự thiết kế; không dùng ảnh, logo hay nhân vật có bản quyền.
- `assets/heroes.js`, `assets/anime.js`: hình vẽ chibi bằng code, tri ân phi thương mại các nhân vật anime/manga quen thuộc; không dùng ảnh gốc, logo hay tên thương mại. Bản quyền nhân vật gốc thuộc về tác giả và nhà phát hành tương ứng. Nếu cần gỡ, xoá file và dòng `<script src="../assets/heroes.js">`.

````

### README.md
````md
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

````

### SETUP_ACCOUNT.md
````md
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

````

### assets\account.js
````js
/* LingoForge · account.js v2 — Đăng nhập / tạo tài khoản / hồ sơ / đồng bộ / xếp hạng (Supabase)
   + tab "📘 Ngữ pháp" nằm ngay trong thanh menu của từng ngôn ngữ (en / zh / ja).
   Cần nạp trước: assets/lf-config.js. Không sửa logic cũ: chỉ đọc/ghi localStorage mà trang vốn dùng. */
(() => {
  if (window.__LF_ACCOUNT) return; window.__LF_ACCOUNT = 1;
  const CFG = window.LF_CONFIG || {};
  const ME = document.currentScript && document.currentScript.src;
  const BASE = ME ? ME.replace(/assets\/account\.js.*$/, '') : '../';
  const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
  const PATH = location.pathname;
  const LANG = /\/en\//.test(PATH) ? 'en' : /\/zh\//.test(PATH) ? 'zh' : /\/ja\//.test(PATH) ? 'ja' : '';
  const LS = window.localStorage;
  const RAW_SET = Storage.prototype.setItem, RAW_DEL = Storage.prototype.removeItem;
  const isSyncKey = k => k && !k.startsWith('sb-') && !k.startsWith('lf_acct_');
  const RANKS = [[0,'🧑‍🚀 Học viên mặt đất'],[200,'🚀 Phi hành gia tập sự'],[1000,'🛰️ Hoa tiêu quỹ đạo'],[3000,'🌙 Chỉ huy trạm Mặt Trăng'],[8000,'🪐 Thuyền trưởng liên hành tinh'],[20000,'🌌 Nhà du hành liên sao'],[50000,'✨ Huyền thoại thiên hà']];
  const rankOf = xp => RANKS.reduce((a, r) => xp >= r[0] ? r[1] : a, RANKS[0][1]);
  const AVATARS = ['🧑‍🚀','👩‍🚀','👨‍🚀','🚀','🛸','🪐','🌙','⭐','🌟','☄️','🐱','🐶','🦊','🐼','🐉','🤖','👾','🦄','🐧','🦉'];
  const HOBBY_PRESET = ['Đọc sách','Anime','Manga','Phim','Âm nhạc','Game','Du lịch','Lập trình','Thể thao','Nấu ăn','Vẽ','Nhiếp ảnh'];
  const GOAL_PRESET = ['IELTS 6.5+','TOEIC 800+','HSK 4','HSK 6','JLPT N3','JLPT N2','JLPT N1','Du học','Đi làm','Giao tiếp','Du lịch','20 từ/ngày','Đọc manga gốc'];
  const GENDER = {hidden:'Không tiết lộ', male:'Nam', female:'Nữ', other:'Khác'};
  const E = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ================= UI ================= */
  const css = `
  #lfA{--a:#6ee7ff;--b:#b39dff;--y:#ffd166;--bg:#0b1030f2;--ln:#2f3b80;--t:#e8ecff;--m:#9aa5d6;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  .lf-acc{display:inline-flex;align-items:center;gap:6px;padding:5px 12px;border-radius:20px;border:1px solid var(--line,#2f3b80);background:transparent;color:var(--txt,#e8ecff);font:700 12px system-ui,sans-serif;cursor:pointer;white-space:nowrap;max-width:220px}
  .lf-acc:hover{border-color:var(--acc,#6ee7ff)}
  .lf-acc .t{overflow:hidden;text-overflow:ellipsis}
  .lf-acc.float{position:fixed;top:14px;right:14px;z-index:9990;padding:8px 14px;font-size:13px;background:#0b1030cc;backdrop-filter:blur(8px)}
  .lf-dot{width:7px;height:7px;border-radius:50%;background:#7f8bb8;flex:none}.lf-dot.ok{background:#4ade80}.lf-dot.busy{background:#ffd166}.lf-dot.err{background:#f87171}
  @media(max-width:720px){.lf-acc .t{display:none}}
  #lfA .ov{position:fixed;inset:0;z-index:9995;background:#02041099;backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding:6vh 12px;overflow:auto}
  #lfA .ov.on{display:flex}
  #lfA .box{width:min(560px,100%);background:var(--bg);border:1px solid var(--ln);border-radius:20px;padding:20px 22px 22px;color:var(--t);box-shadow:0 30px 80px -20px #000}
  #lfA .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;padding:0;max-width:none}#lfA .hd b{font-size:18px}
  #lfA .x{background:none;border:0;color:var(--m);font-size:22px;cursor:pointer}
  #lfA .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
  #lfA .tabs button{flex:1;min-width:90px;padding:8px;border-radius:10px;border:1px solid var(--ln);background:transparent;color:var(--m);font-weight:700;cursor:pointer}
  #lfA .tabs button.on{color:#0b1030;background:linear-gradient(90deg,var(--a),var(--b));border-color:transparent}
  #lfA label{display:block;font-size:12px;color:var(--m);margin:10px 0 4px;font-weight:700}
  #lfA input,#lfA select,#lfA textarea{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid var(--ln);background:#060a22;color:var(--t);font:14px system-ui,sans-serif}
  #lfA input:focus,#lfA select:focus,#lfA textarea:focus{outline:2px solid #6ee7ff88;border-color:var(--a)}
  #lfA textarea{min-height:70px;resize:vertical}
  #lfA .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #lfA .btn{margin-top:14px;width:100%;padding:11px;border-radius:12px;border:0;font-weight:800;cursor:pointer;color:#0b1030;background:linear-gradient(90deg,var(--a),var(--b))}
  #lfA .btn.ghost{background:transparent;color:var(--t);border:1px solid var(--ln)}
  #lfA .btn:disabled{opacity:.5;cursor:wait}
  #lfA .msg{min-height:18px;margin-top:10px;font-size:13px}#lfA .msg.err{color:#fca5a5}#lfA .msg.ok{color:#86efac}
  #lfA .hp{position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;overflow:hidden;opacity:0}
  #lfA .chips{display:flex;flex-wrap:wrap;gap:6px;margin-top:6px}
  #lfA .chip{padding:4px 10px;border-radius:999px;border:1px solid var(--ln);font-size:12px;cursor:pointer;color:var(--m);background:transparent}
  #lfA .chip.on{color:#0b1030;background:var(--y);border-color:var(--y);font-weight:700}
  #lfA .av{display:flex;flex-wrap:wrap;gap:4px}#lfA .av button{font-size:20px;width:38px;height:38px;border-radius:10px;border:1px solid transparent;background:#060a22;cursor:pointer}
  #lfA .av button.on{border-color:var(--a);box-shadow:0 0 12px #6ee7ff66}
  #lfA .hint{font-size:12px;color:var(--m);margin-top:4px}
  #lfA .lb{list-style:none;padding:0;margin:6px 0 0;max-height:52vh;overflow:auto}
  #lfA .lb li{display:grid;grid-template-columns:44px 34px 1fr auto;align-items:center;gap:8px;padding:8px 6px;border-bottom:1px solid #2f3b8055}
  #lfA .lb li.me{background:#6ee7ff18;border-radius:10px}
  #lfA .lb .p{font-weight:900;text-align:center}#lfA .lb .n small{display:block;color:var(--m);font-size:11px}#lfA .lb .xp{font-weight:800;color:var(--y)}
  #lfA .card{border:1px solid var(--ln);border-radius:14px;padding:12px 14px;margin-top:8px;font-size:14px;line-height:1.7}
  #lfA .stat{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;text-align:center}#lfA .stat b{display:block;font-size:18px;color:var(--y)}
  @media(max-width:520px){#lfA .row{grid-template-columns:1fr}#lfA .stat{grid-template-columns:repeat(2,1fr)}}
  /* ---- Ngữ pháp trong trang ---- */
  .lfg{max-width:1000px;margin:0 auto;padding:28px 20px 60px}
  .lfg h1{font-size:clamp(26px,4vw,40px);font-weight:900;margin:0 0 4px}
  .lfg .sub{color:var(--mut,#9aa5d6);line-height:1.7;margin-bottom:14px}
  .lfg .bar{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  .lfg .bar button{padding:6px 13px;border-radius:999px;border:1px solid var(--line,#2f3b80);background:transparent;color:var(--mut,#9aa5d6);font-weight:800;font-size:13px;cursor:pointer}
  .lfg .bar button.on{color:#fff;background:var(--acc2,#5b5bd6);border-color:transparent}
  .lfg .bar small{opacity:.8;font-weight:600}
  .lfg .tl{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0 14px}
  .lfg .tl input{flex:1;min-width:200px;padding:9px 12px;border-radius:12px;border:1px solid var(--line,#2f3b80);background:var(--card2,#060a22);color:var(--txt,#e8ecff)}
  .lfg .pg{height:7px;border-radius:99px;background:var(--line,#1a2150);overflow:hidden;flex-basis:100%}
  .lfg .pg i{display:block;height:100%;background:linear-gradient(90deg,var(--acc,#6ee7ff),#ffd166);transition:width .4s}
  .lfg .lh{margin:18px 0 8px;font-size:14px;color:var(--mut,#9aa5d6)}.lfg .lh b{color:#ffd166;font-size:19px;margin-right:8px}
  .lfg .g{display:grid;grid-template-columns:auto 1fr;gap:12px;padding:14px 16px;margin-bottom:10px;border-radius:16px;background:var(--card,#0b1030cc);border:1px solid var(--line,#2f3b80);cursor:pointer}
  .lfg .g.done{border-color:#4ade8099}
  .lfg .g input{width:19px;height:19px;margin-top:2px;accent-color:#4ade80;cursor:pointer}
  .lfg .p{font-weight:800;font-size:16px}.lfg .v{color:var(--mut,#9aa5d6);font-size:14px;margin:4px 0 6px;line-height:1.6}
  .lfg .ex{font-size:15px;line-height:1.6}.lfg .ex span{display:block;color:var(--mut,#9aa5d6);font-size:13px}
  .lfg .ex button{margin-left:6px;border:0;background:none;cursor:pointer;font-size:15px}
  .lfg .note{margin-top:24px;color:var(--mut,#9aa5d6);font-size:12px;text-align:center}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const root = document.createElement('div'); root.id = 'lfA';
  root.innerHTML = `<div class="ov" id="lfOv" role="dialog" aria-modal="true"><div class="box">
     <div class="hd"><b id="lfTitle">Trạm phi hành</b><button type="button" class="x" id="lfX" aria-label="Đóng">×</button></div>
     <div class="tabs" id="lfTabs"></div><div id="lfBody"></div><div class="msg" id="lfMsg" aria-live="polite"></div>
   </div></div>`;
  const $ = (s, r = root) => r.querySelector(s);
  const accBtn = document.createElement('button');
  accBtn.type = 'button'; accBtn.className = 'lf-acc'; accBtn.title = 'Tài khoản';
  accBtn.innerHTML = '<span class="lf-dot" id="lfDot"></span><span id="lfBtnT">👤 <span class="t">Đăng nhập</span></span>';
  accBtn.addEventListener('click', () => open());

  function mount() {
    document.body.appendChild(root);
    const tools = document.querySelector('header .tools');
    if (tools) tools.appendChild(accBtn);                     // nằm trong thanh header, không đè menu
    else { accBtn.classList.add('float'); document.body.appendChild(accBtn); }
    if (LANG) mountGrammarTab();
  }
  document.body ? mount() : document.addEventListener('DOMContentLoaded', mount);

  const msg = (t, cls = '') => { const m = $('#lfMsg'); m.className = 'msg ' + cls; m.textContent = t || ''; };
  const dot = s => { const d = document.getElementById('lfDot'); if (d) d.className = 'lf-dot ' + (s || ''); };
  const open = tab => { $('#lfOv').classList.add('on'); render(tab); };
  const close = () => $('#lfOv').classList.remove('on');
  root.addEventListener('click', e => { if (e.target.closest('#lfX')) close(); });
  //document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  /* ================= NGỮ PHÁP (tab trong menu từng ngôn ngữ) ================= */
  const GKEY = 'lf_grammar', VOICE = {en: 'en-US', zh: 'zh-CN', ja: 'ja-JP'};
  let gData = null;
  const loadGrammar = () => gData ? Promise.resolve(gData) : new Promise((res, rej) => {
    if (window.LF_GRAMMAR) return res(gData = window.LF_GRAMMAR);
    const s = document.createElement('script'); s.src = BASE + 'grammar/data.js';
    s.onload = () => res(gData = window.LF_GRAMMAR); s.onerror = rej; document.head.appendChild(s);
  });
  function mountGrammarTab() {
    const nav = document.getElementById('nav');
    const b = document.createElement('button'); b.type = 'button'; b.dataset.v = 'grammar'; b.textContent = '📘 Ngữ pháp';
    if (nav) {
      nav.appendChild(b);
      const hasRouter = typeof window.go === 'function' && (() => { try { return typeof V === 'object'; } catch { return false; } })();
      if (hasRouter) { try { V.grammar = () => renderGrammar(); } catch {} b.addEventListener('click', () => window.go('grammar')); }
      else b.addEventListener('click', () => { nav.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); renderGrammar(); });
    } else {                                                   // trang không có menu: thêm cạnh nút tài khoản
      b.className = 'lf-acc'; b.addEventListener('click', renderGrammar);
      accBtn.parentNode.insertBefore(b, accBtn);
    }
    if (location.hash === '#grammar') setTimeout(() => b.click(), 300);
  }
  async function renderGrammar() {
    const app = document.getElementById('app') || document.querySelector('main') || document.body;
    window.scrollTo(0, 0);
    app.innerHTML = '<div class="lfg"><p class="sub">Đang tải ngữ pháp…</p></div>';
    try { await loadGrammar(); } catch { app.innerHTML = '<div class="lfg"><p class="sub">⚠️ Không tải được grammar/data.js</p></div>'; return; }
    const D = gData[LANG]; let lv = 'all';
    const done = () => { try { return JSON.parse(LS.getItem(GKEY)) || {}; } catch { return {}; } };
    const id = (l, i) => `${LANG}:${l}:${i}`;
    app.innerHTML = `<div class="lfg"><h1>📘 Ngữ pháp ${E(D.name)}</h1>
      <p class="sub">Trọng tâm theo khung <b>${E(D.fw)}</b> — tick ✅ điểm đã nắm để nhận <b>+3 XP</b>.</p>
      <div class="bar" id="lfgLv"></div>
      <div class="tl"><input id="lfgQ" placeholder="🔎 Tìm mẫu câu, giải thích, ví dụ…"><span id="lfgC"></span><div class="pg"><i id="lfgP"></i></div></div>
      <div id="lfgL" aria-live="polite"></div>
      <p class="note">Tổng hợp theo khung ${E(D.fw)} phổ biến, mang tính tham khảo.</p></div>`;
    const W = app.querySelector('.lfg');
    function bar() {
      const d = done();
      W.querySelector('#lfgLv').innerHTML = `<button type="button" data-lv="all" class="${lv === 'all' ? 'on' : ''}">Tất cả</button>` +
        D.levels.map(L => `<button type="button" data-lv="${E(L.lv)}" class="${lv === L.lv ? 'on' : ''}">${E(L.lv)} <small>${L.items.filter((_, i) => d[id(L.lv, i)]).length}/${L.items.length}</small></button>`).join('');
    }
    function list() {
      const q = W.querySelector('#lfgQ').value.trim().toLowerCase(), d = done(); let h = '', tot = 0, ok = 0;
      for (const L of D.levels) {
        if (lv !== 'all' && L.lv !== lv) continue;
        const rows = L.items.map((it, i) => ({it, k: id(L.lv, i)})).filter(({it}) => !q || it.join(' ').toLowerCase().includes(q));
        if (!rows.length) continue;
        h += `<div class="lh"><b>${E(L.lv)}</b>${E(L.t)}</div>`;
        for (const {it, k} of rows) {
          tot++; if (d[k]) ok++;
          h += `<label class="g ${d[k] ? 'done' : ''}"><input type="checkbox" data-k="${E(k)}" ${d[k] ? 'checked' : ''}>
            <div><div class="p">${E(it[0])}</div><div class="v">${E(it[1])}</div>
            <div class="ex">${E(it[2])}<button type="button" data-say="${E(it[2])}" aria-label="Nghe">🔊</button><span>${E(it[3])}</span></div></div></label>`;
        }
      }
      W.querySelector('#lfgL').innerHTML = h || '<p class="sub">Không tìm thấy mục nào.</p>';
      W.querySelector('#lfgC').textContent = `${ok}/${tot} đã nắm`;
      W.querySelector('#lfgP').style.width = tot ? (ok / tot * 100) + '%' : '0';
    }
    W.querySelector('#lfgLv').onclick = e => { const b = e.target.closest('[data-lv]'); if (b) { lv = b.dataset.lv; bar(); list(); } };
    W.querySelector('#lfgQ').oninput = list;
    W.querySelector('#lfgL').addEventListener('click', e => {
      const s = e.target.closest('[data-say]'); if (!s) return; e.preventDefault();
      if (!('speechSynthesis' in window)) return; speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(s.dataset.say); u.lang = VOICE[LANG]; u.rate = .9; speechSynthesis.speak(u);
    });
    W.querySelector('#lfgL').addEventListener('change', e => {
      const k = e.target.dataset.k; if (!k) return; const d = done();
      if (e.target.checked) d[k] = true; else delete d[k];
      LS.setItem(GKEY, JSON.stringify(d)); bar(); list();
    });
    bar(); list();
  }

  /* ================= Chống spam phía client ================= */
  const guard = {
    get s() { try { return JSON.parse(LS.getItem('lf_acct_guard')) || {}; } catch { return {}; } },
    save(o) { RAW_SET.call(LS, 'lf_acct_guard', JSON.stringify(o)); },
    wait(kind) { const s = this.s[kind]; return s && s.until > Date.now() ? Math.ceil((s.until - Date.now()) / 1000) : 0; },
    fail(kind) { const o = this.s; const s = o[kind] || {n: 0}; s.n++; if (s.n >= 3) s.until = Date.now() + Math.min(15000 * 2 ** (s.n - 3), 15 * 60000); o[kind] = s; this.save(o); },
    lock(kind, ms) { const o = this.s; o[kind] = {n: 0, until: Date.now() + ms}; this.save(o); },
    ok(kind) { const o = this.s; delete o[kind]; this.save(o); }
  };
  let formOpenedAt = 0, captchaToken = null, captchaId = null;
  function botCheck(form) {
    const hp = form.querySelector('.hp input');
    if (hp && hp.value) { hp.value = ''; return 'Lỗi xác thực, bấm lại lần nữa.'; }   // honeypot
    if (Date.now() - formOpenedAt < 1500) return 'Bạn thao tác hơi nhanh, thử lại nhé.';
    if (CFG.TURNSTILE_SITEKEY && !captchaToken) return 'Hãy hoàn tất ô xác minh "Tôi không phải robot".';
    return '';
  }
  function mountCaptcha(el) {
    captchaToken = null; if (!CFG.TURNSTILE_SITEKEY || !el) return;
    const go = () => { try { captchaId = window.turnstile.render(el, {sitekey: CFG.TURNSTILE_SITEKEY, theme: 'dark', callback: t => captchaToken = t, 'expired-callback': () => captchaToken = null}); } catch {} };
    if (window.turnstile) return go();
    const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.onload = go; document.head.appendChild(s);
  }
  const resetCaptcha = () => { captchaToken = null; try { window.turnstile && window.turnstile.reset(captchaId); } catch {} };

  /* ================= Supabase ================= */
  let sb = null, user = null, profile = null, myStat = null;
  const ready = new Promise(res => {
    if (!CFG.SUPABASE_URL || /YOUR-/.test(CFG.SUPABASE_URL + CFG.SUPABASE_ANON)) { console.warn('[LingoForge] Chưa cấu hình assets/lf-config.js'); return res(false); }
    const url = String(CFG.SUPABASE_URL).trim().replace(/\/(rest|auth)\/v1.*$/, '').replace(/\/+$/, '');   // tự bỏ /rest/v1/ nếu lỡ dán
    const go = () => { sb = window.supabase.createClient(url, CFG.SUPABASE_ANON, {auth: {persistSession: true, autoRefreshToken: true, detectSessionInUrl: true}}); res(true); };
    if (window.supabase && window.supabase.createClient) return go();
    const s = document.createElement('script'); s.src = CDN; s.onload = go; s.onerror = () => res(false); document.head.appendChild(s);
  });
  const errVi = e => {
    const t = (e && (e.message || e.error_description)) || String(e);
    if (/Invalid login/i.test(t)) return 'Sai email hoặc mật khẩu.';
    if (/Email not confirmed/i.test(t)) return 'Email chưa được xác nhận — mở hộp thư để bấm link xác nhận.';
    if (/already registered|already been registered/i.test(t)) return 'Email này đã có tài khoản.';
    if (/rate limit|too many|429/i.test(t)) return 'Quá nhiều yêu cầu, thử lại sau ít phút.';
    if (/RATE_LIMIT/.test(t)) return 'Thao tác quá nhanh, thử lại sau vài giây.';
    if (/captcha/i.test(t)) return 'Xác minh CAPTCHA thất bại, thử lại.';
    if (/Password should be/i.test(t)) return 'Mật khẩu quá yếu (tối thiểu 8 ký tự).';
    if (/username_fmt/.test(t)) return 'Username chỉ gồm a-z, 0-9, _ (3–20 ký tự).';
    if (/duplicate key.*username/.test(t)) return 'Username đã có người dùng.';
    if (/invalid.*email|Unable to validate email/i.test(t)) return 'Email không hợp lệ.';
    return t;
  };

  /* ================= Đồng bộ tiến độ ================= */
  const snapshot = () => { const o = {}; for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (isSyncKey(k)) o[k] = LS.getItem(k); } return o; };
  const pj = s => { try { return JSON.parse(s); } catch { return undefined; } };
  function merge(local, cloud) {
    const out = {...cloud};
    for (const [k, lv] of Object.entries(local)) {
      const cv = cloud[k];
      if (cv == null) { out[k] = lv; continue; }
      const L = pj(lv), C = pj(cv);
      if (/srs$/.test(k) && L && C && typeof L === 'object' && typeof C === 'object') {
        const m = {...C}; for (const [id, s] of Object.entries(L)) { const c = m[id]; if (!c || (s.b || 0) > (c.b || 0) || ((s.b || 0) === (c.b || 0) && (s.d || 0) > (c.d || 0))) m[id] = s; }
        out[k] = JSON.stringify(m);
      } else if (Array.isArray(L) && Array.isArray(C)) {
        const seen = new Set(), m = []; for (const x of [...C, ...L]) { const j = JSON.stringify(x); if (!seen.has(j)) { seen.add(j); m.push(x); } }
        out[k] = JSON.stringify(m);
      } else if (k === GKEY && L && C) { out[k] = JSON.stringify({...C, ...L}); }
      else out[k] = lv;
    }
    return out;
  }
  let dirty = false, pushTimer = null, lastPush = 0, pushing = false, suppress = false;
  Storage.prototype.setItem = function (k, v) { RAW_SET.call(this, k, v); if (this === LS && !suppress && isSyncKey(k)) markDirty(); };
  Storage.prototype.removeItem = function (k) { RAW_DEL.call(this, k); if (this === LS && !suppress && isSyncKey(k)) markDirty(); };
  function markDirty() { dirty = true; if (!user) return; dot('busy'); clearTimeout(pushTimer); pushTimer = setTimeout(push, Math.max(4000, 15000 - (Date.now() - lastPush))); }
  async function push(force) {
    if (!user || pushing || (!dirty && !force)) return;
    if (Date.now() - lastPush < 11000) { clearTimeout(pushTimer); pushTimer = setTimeout(push, 11500 - (Date.now() - lastPush)); return; }
    pushing = true; dirty = false; lastPush = Date.now();
    const {data, error} = await sb.from('progress').upsert({user_id: user.id, data: snapshot()}).select('xp_en,xp_zh,xp_ja,xp_grammar,xp_total,updated_at').single();
    pushing = false;
    if (error) { dirty = true; dot('err'); if (/RATE_LIMIT/.test(error.message)) pushTimer = setTimeout(push, 12000); else console.warn('[LingoForge sync]', error); return; }
    myStat = data; dot('ok'); paintBtn();
  }
    async function pull() {
    const P = s => { try { return JSON.parse(s); } catch { return undefined; } };
    const C = v => { const o = P(v); return o === undefined ? v : JSON.stringify(o, (k, x) => x && typeof x === 'object' && !Array.isArray(x) ? Object.keys(x).sort().reduce((r, kk) => (r[kk] = x[kk], r), {}) : x); };
    const SAME = (a, b) => { const ka = Object.keys(a); return ka.length === Object.keys(b).length && ka.every(k => k in b && (a[k] === b[k] || C(a[k]) === C(b[k]))); };
    dot('busy');
    const {data, error} = await sb.from('progress').select('*').eq('user_id', user.id).maybeSingle();
    if (error) { dot('err'); console.warn('[LingoForge pull]', error); return; }
    myStat = data;
    const cloud = (data && data.data) || {}, local = snapshot(), owner = LS.getItem('lf_acct_uid');
    let next;
    if (owner && owner !== user.id) next = cloud;
    else if (!Object.keys(cloud).length) next = local;
    else next = merge(local, cloud);
    RAW_SET.call(LS, 'lf_acct_uid', user.id);
    const changed = !SAME(next, local);
    if (changed) {
      suppress = true;
      for (const k of Object.keys(local)) if (!(k in next)) RAW_DEL.call(LS, k);
      for (const [k, v] of Object.entries(next)) RAW_SET.call(LS, k, v);
      suppress = false;
    }
    if (!SAME(next, cloud)) { dirty = true; await push(true); } else dot('ok');
    const FLAG = 'lf_acct_loaded_' + user.id;            // lưu vĩnh viễn trên máy, không đồng bộ
    const first = !LS.getItem(FLAG);
    RAW_SET.call(LS, FLAG, '1');
    if (changed && first) location.reload();             // chỉ 1 lần duy nhất / máy / tài khoản
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty) push(); });

  /* ================= Phiên ================= */
  async function loadProfile() { const {data} = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle(); profile = data; }
  function paintBtn() {
    const t = document.getElementById('lfBtnT'); if (!t) return;
    if (!user) { t.innerHTML = '👤 <span class="t">Đăng nhập</span>'; dot(''); return; }
    const xp = (myStat && myStat.xp_total) || 0;
    t.innerHTML = `${E(profile?.avatar || '🧑‍🚀')} <span class="t">${E(profile?.display_name || profile?.username || 'Phi hành gia')} · ${xp} XP</span>`;
  }
  ready.then(ok => {
    if (!ok) { dot('err'); return; }
    sb.auth.onAuthStateChange((ev, session) => {
      setTimeout(async () => {                                  // tránh deadlock của supabase-js khi await trong callback
        const was = user && user.id; user = session ? session.user : null;
        if (user && was !== user.id) { await loadProfile(); paintBtn(); await pull(); paintBtn(); }
        if (!user) { profile = null; myStat = null; paintBtn(); }
        if (ev === 'PASSWORD_RECOVERY') open('pass');
      }, 0);
    });
  });

  /* ================= Màn hình ================= */
  function tabs(list, cur) {
    $('#lfTabs').innerHTML = list.map(([k, t]) => `<button type="button" data-tab="${k}" class="${k === cur ? 'on' : ''}">${t}</button>`).join('');
    $('#lfTabs').onclick = e => { const b = e.target.closest('[data-tab]'); if (b) render(b.dataset.tab); };
  }
  async function render(tab) {
    msg(''); const ok = await ready;
    if (!ok) { tabs([], ''); $('#lfBody').innerHTML = `<div class="card">⚠️ Chưa cấu hình Supabase. Mở <b>assets/lf-config.js</b> và điền Project URL + anon key.</div>`; return; }
    if (!user) { tab = ['login', 'signup', 'forgot'].includes(tab) ? tab : 'login'; tabs([['login', 'Đăng nhập'], ['signup', 'Tạo tài khoản'], ['forgot', 'Quên mật khẩu']], tab); }
    else { tab = ['me', 'profile', 'rank', 'pass'].includes(tab) ? tab : 'me'; tabs([['me', 'Tổng quan'], ['profile', 'Hồ sơ'], ['rank', '🏆 Xếp hạng'], ['pass', 'Mật khẩu']], tab); }
    $('#lfTitle').textContent = user ? 'Trạm phi hành của bạn' : 'Gia nhập phi đội';
    ({login, signup, forgot, me, profile: prof, rank, pass})[tab]();
    formOpenedAt = Date.now();
  }
  const HP = '<div class="hp" aria-hidden="true"><input type="text" tabindex="-1" autocomplete="new-password" data-lpignore="true" data-1p-ignore data-form-type="other" name="lf_trap_x9"></div>';
  const CAP = () => CFG.TURNSTILE_SITEKEY ? '<div id="lfCap" style="margin-top:12px"></div>' : '';

  function login() {
    $('#lfBody').innerHTML = `<form id="f" novalidate>${HP}<label>Email</label><input type="email" name="email" required autocomplete="email">
      <label>Mật khẩu</label><input type="password" name="pw" required autocomplete="current-password">${CAP()}
      <button class="btn">🚀 Đăng nhập</button></form>`;
    mountCaptcha($('#lfCap'));
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = e.target, w = guard.wait('login');
      if (w) return msg(`Sai quá nhiều lần. Đợi ${w}s rồi thử lại.`, 'err');
      const bad = botCheck(f); if (bad) return msg(bad, 'err');
      f.querySelector('.btn').disabled = true; msg('Đang kết nối…');
      const {error} = await sb.auth.signInWithPassword({email: f.email.value.trim(), password: f.pw.value, options: {captchaToken: captchaToken || undefined}});
      f.querySelector('.btn').disabled = false; resetCaptcha();
      if (error) { guard.fail('login'); await sleep(600); return msg(errVi(error), 'err'); }
      guard.ok('login'); msg('Đăng nhập thành công! Đang đồng bộ tiến độ…', 'ok'); setTimeout(() => render('me'), 1200);
    };
  }
  function signup() {
    $('#lfBody').innerHTML = `<form id="f" novalidate>${HP}<div class="row"><div><label>Username</label><input name="u" required maxlength="20" placeholder="cookie_cao" autocomplete="username"><div class="hint" id="uh">a-z, 0-9, _ · 3–20 ký tự</div></div>
      <div><label>Tên hiển thị</label><input name="dn" maxlength="40" placeholder="Hào"></div></div>
      <label>Email</label><input type="email" name="email" required autocomplete="email">
      <div class="row"><div><label>Mật khẩu</label><input type="password" name="pw" required autocomplete="new-password"></div>
      <div><label>Nhập lại</label><input type="password" name="pw2" required autocomplete="new-password"></div></div>
      <div class="hint">Tối thiểu 8 ký tự, có cả chữ và số.</div>${CAP()}
      <button class="btn">✨ Tạo tài khoản</button></form>`;
    mountCaptcha($('#lfCap'));
    let t; $('#f').u.oninput = e => { const v = e.target.value = e.target.value.toLowerCase(); clearTimeout(t);
      t = setTimeout(async () => { if (!/^[a-z0-9_]{3,20}$/.test(v)) return $('#uh').textContent = 'a-z, 0-9, _ · 3–20 ký tự';
        const {data, error} = await sb.rpc('username_available', {u: v});
        $('#uh').textContent = error ? '⚠️ Không kiểm tra được (xem Console)' : data ? '✅ Dùng được' : '❌ Đã có người dùng';
        if (error) console.warn('[LingoForge username_available]', error); }, 600); };
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = e.target, w = guard.wait('signup');
      if (w) return msg(`Vừa tạo tài khoản, đợi ${w}s nữa.`, 'err');
      const bad = botCheck(f); if (bad) return msg(bad, 'err');
      if (!/^[a-z0-9_]{3,20}$/.test(f.u.value)) return msg('Username chỉ gồm a-z, 0-9, _ (3–20 ký tự).', 'err');
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim())) return msg('Email không hợp lệ.', 'err');
      if (f.pw.value.length < 8 || !/(?=.*[A-Za-z])(?=.*\d)/.test(f.pw.value)) return msg('Mật khẩu ≥ 8 ký tự, có cả chữ và số.', 'err');
      if (f.pw.value !== f.pw2.value) return msg('Mật khẩu nhập lại không khớp.', 'err');
      f.querySelector('.btn').disabled = true; msg('Đang tạo…');
      const {data: free, error: e1} = await sb.rpc('username_available', {u: f.u.value});
      if (e1 || !free) { f.querySelector('.btn').disabled = false; return msg(e1 ? errVi(e1) : 'Username đã có người dùng.', 'err'); }
      const {data, error} = await sb.auth.signUp({email: f.email.value.trim(), password: f.pw.value,
        options: {data: {username: f.u.value, display_name: f.dn.value.trim() || f.u.value}, captchaToken: captchaToken || undefined, emailRedirectTo: location.href.split('#')[0]}});
      f.querySelector('.btn').disabled = false; resetCaptcha();
      if (error) { guard.fail('signup'); return msg(errVi(error), 'err'); }
      guard.lock('signup', 60000);
      msg(data.session ? 'Tạo tài khoản thành công!' : '📩 Đã gửi email xác nhận — bấm link trong email rồi quay lại đăng nhập.', 'ok');
    };
  }
  function forgot() {
    $('#lfBody').innerHTML = `<form id="f" novalidate>${HP}<label>Email đã đăng ký</label><input type="email" name="email" required>${CAP()}<button class="btn">📩 Gửi link đặt lại</button></form>`;
    mountCaptcha($('#lfCap'));
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = e.target, w = guard.wait('reset');
      if (w) return msg(`Đợi ${w}s trước khi gửi lại.`, 'err');
      const bad = botCheck(f); if (bad) return msg(bad, 'err');
      const {error} = await sb.auth.resetPasswordForEmail(f.email.value.trim(), {redirectTo: location.href.split('#')[0], captchaToken: captchaToken || undefined});
      resetCaptcha(); guard.lock('reset', 90000);
      msg(error ? errVi(error) : 'Nếu email tồn tại, link đặt lại đã được gửi.', error ? 'err' : 'ok');
    };
  }
  function me() {
    const s = myStat || {}, xp = s.xp_total || 0, next = RANKS.find(r => r[0] > xp);
    $('#lfBody').innerHTML = `<div class="card" style="display:flex;gap:12px;align-items:center"><div style="font-size:42px">${E(profile?.avatar || '🧑‍🚀')}</div>
      <div><b style="font-size:17px">${E(profile?.display_name || '')}</b> <span class="hint">@${E(profile?.username || '')}</span><br>${E(rankOf(xp))}
      <div class="hint">${next ? `Còn ${next[0] - xp} XP để lên ${E(next[1])}` : 'Cấp bậc tối đa!'}</div></div></div>
      <div class="card stat"><div><b>${s.xp_en || 0}</b>English</div><div><b>${s.xp_zh || 0}</b>中文</div><div><b>${s.xp_ja || 0}</b>日本語</div><div><b>${s.xp_grammar || 0}</b>Ngữ pháp</div></div>
      ${profile?.goals?.length ? `<div class="card">🎯 ${profile.goals.map(E).join(' · ')}</div>` : ''}
      <div class="card hint">XP = từ "Đã nhớ" ×10 + ⭐ đặt câu ×5 + điểm ngữ pháp ×3. Đồng bộ lần cuối: ${s.updated_at ? new Date(s.updated_at).toLocaleString('vi-VN') : '—'}</div>
      <button class="btn" id="sync">🔄 Đồng bộ ngay</button><button class="btn ghost" id="out">Đăng xuất</button>`;
    $('#sync').onclick = async () => { dirty = true; msg('Đang đồng bộ…'); await push(true); msg(dirty ? 'Chưa đồng bộ được (giới hạn 10s/lần), thử lại sau.' : 'Đã đồng bộ ✓', dirty ? 'err' : 'ok'); if (!dirty) me(); };
    $('#out').onclick = async () => {
      if (dirty) await push(true);
      const wipe = confirm('Xoá tiến độ khỏi máy này sau khi đăng xuất? (Dữ liệu vẫn an toàn trên cloud)\nOK = xoá (máy dùng chung) · Cancel = giữ lại');
      await sb.auth.signOut();
      if (wipe) { suppress = true; Object.keys(snapshot()).forEach(k => RAW_DEL.call(LS, k)); RAW_DEL.call(LS, 'lf_acct_uid'); suppress = false; location.reload(); }
      close();
    };
  }
  function chipBox(name, preset, cur) {
    const all = [...new Set([...preset, ...cur])];
    return `<div class="chips" data-chips="${name}">${all.map(v => `<button type="button" class="chip ${cur.includes(v) ? 'on' : ''}">${E(v)}</button>`).join('')}</div>
      <input placeholder="+ Thêm (Enter)" data-add="${name}" maxlength="24" style="margin-top:6px">`;
  }
  function prof() {
    const p = profile || {};
    $('#lfBody').innerHTML = `<form id="f" novalidate>${HP}<label>Avatar</label><div class="av">${AVATARS.map(a => `<button type="button" class="${a === p.avatar ? 'on' : ''}">${a}</button>`).join('')}</div>
      <div class="row"><div><label>Tên hiển thị</label><input name="dn" maxlength="40" value="${E(p.display_name)}"></div>
      <div><label>Username</label><input name="u" maxlength="20" value="${E(p.username)}"></div></div>
      <div class="row"><div><label>Giới tính</label><select name="g">${Object.entries(GENDER).map(([k, v]) => `<option value="${k}" ${p.gender === k ? 'selected' : ''}>${v}</option>`).join('')}</select></div>
      <div><label>Năm sinh</label><input name="by" type="number" min="1920" max="2025" value="${E(p.birth_year || '')}"></div></div>
      <label>Sở thích</label>${chipBox('hobbies', HOBBY_PRESET, p.hobbies || [])}
      <label>🎯 Tag mục tiêu</label>${chipBox('goals', GOAL_PRESET, p.goals || [])}
      <label>Bio <span id="bc"></span></label><textarea name="bio" maxlength="300">${E(p.bio)}</textarea>
      <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" name="sr" style="width:auto" ${p.show_rank !== false ? 'checked' : ''}> Hiện tên tôi trên bảng xếp hạng</label>
      <button class="btn">💾 Lưu hồ sơ</button></form>`;
    const f = $('#f'), bc = () => $('#bc').textContent = `(${f.bio.value.length}/300)`; bc(); f.bio.oninput = bc;
    f.querySelector('.av').onclick = e => { const b = e.target.closest('button'); if (!b) return; f.querySelectorAll('.av button').forEach(x => x.classList.toggle('on', x === b)); };
    f.addEventListener('click', e => { const c = e.target.closest('.chip'); if (c) { const box = c.parentNode; if (!c.classList.contains('on') && box.querySelectorAll('.chip.on').length >= 12) return msg('Tối đa 12 tag.', 'err'); c.classList.toggle('on'); } });
    f.querySelectorAll('[data-add]').forEach(inp => inp.addEventListener('keydown', e => {
      if (e.key !== 'Enter') return; e.preventDefault(); const v = inp.value.trim().slice(0, 24); if (!v) return;
      const box = f.querySelector(`[data-chips="${inp.dataset.add}"]`); const b = document.createElement('button');
      b.type = 'button'; b.className = 'chip on'; b.textContent = v; box.appendChild(b); inp.value = '';
    }));
    f.onsubmit = async e => {
      e.preventDefault(); const bad = botCheck(f); if (bad) return msg(bad, 'err');
      const u = f.u.value.toLowerCase().trim(); if (!/^[a-z0-9_]{3,20}$/.test(u)) return msg('Username chỉ gồm a-z, 0-9, _ (3–20 ký tự).', 'err');
      const tags = n => [...f.querySelectorAll(`[data-chips="${n}"] .chip.on`)].map(x => x.textContent).slice(0, 12);
      const row = {display_name: f.dn.value.trim().slice(0, 40), username: u, gender: f.g.value,
        birth_year: f.by.value ? +f.by.value : null, hobbies: tags('hobbies'), goals: tags('goals'), bio: f.bio.value.slice(0, 300),
        show_rank: f.sr.checked, avatar: (f.querySelector('.av .on') || {}).textContent || p.avatar};
      f.querySelector('.btn').disabled = true;
      const {data, error} = await sb.from('profiles').update(row).eq('id', user.id).select().single();
      f.querySelector('.btn').disabled = false;
      if (error) return msg(errVi(error), 'err');
      profile = data; paintBtn(); msg('Đã lưu ✓', 'ok');
    };
  }
  async function rank(lang) {
    lang = lang || LANG || 'total';
    const L = [['total', 'Tổng'], ['en', 'English'], ['zh', '中文'], ['ja', '日本語'], ['grammar', 'Ngữ pháp']];
    $('#lfBody').innerHTML = `<div class="chips" id="lt">${L.map(([k, t]) => `<button type="button" class="chip ${k === lang ? 'on' : ''}" data-l="${k}">${t}</button>`).join('')}</div><ul class="lb" id="lb"><li>Đang tải…</li></ul>`;
    $('#lt').onclick = e => { const b = e.target.closest('[data-l]'); if (b) rank(b.dataset.l); };
    const {data, error} = await sb.rpc('get_leaderboard', {lang, lim: 50});
    if (error) return msg(errVi(error), 'err');
    const medal = p => p == 1 ? '🥇' : p == 2 ? '🥈' : p == 3 ? '🥉' : '#' + p;
    $('#lb').innerHTML = (data || []).map(r => `<li class="${r.is_me ? 'me' : ''}"><span class="p">${medal(r.pos)}</span><span style="font-size:22px">${E(r.avatar)}</span>
      <span class="n">${E(r.display_name || r.username)}${r.is_me ? ' (bạn)' : ''}<small>@${E(r.username)} · ${E(rankOf(r.xp))}${r.goals?.length ? ' · 🎯 ' + r.goals.slice(0, 3).map(E).join(', ') : ''}</small></span>
      <span class="xp">${r.xp}</span></li>`).join('') || '<li>Chưa có ai trên bảng — hãy là người đầu tiên!</li>';
  }
  function pass() {
    $('#lfBody').innerHTML = `<form id="f" novalidate><label>Mật khẩu mới</label><input type="password" name="pw" required autocomplete="new-password">
      <label>Nhập lại</label><input type="password" name="pw2" required autocomplete="new-password"><button class="btn">🔐 Đổi mật khẩu</button></form>`;
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = e.target;
      if (f.pw.value.length < 8) return msg('Tối thiểu 8 ký tự.', 'err');
      if (f.pw.value !== f.pw2.value) return msg('Không khớp.', 'err');
      const {error} = await sb.auth.updateUser({password: f.pw.value});
      msg(error ? errVi(error) : 'Đã đổi mật khẩu ✓', error ? 'err' : 'ok');
    };
  }
})();

````

### assets\anime.js
````js
/* =====================================================================
   LingoForge · ANIME PACK  (nạp SAU heroes.js)
   Phong cách chibi cel-shading: viền mực mảnh, đổ bóng 2 tông, bảng màu dịu.
   🍥 Ninja tóc vàng      – phi tiêu, phân thân, Loa Toàn Hoàn (cầu xoáy)
   🦾 Quái vật số 8        – người lính hoá quái, một đấm hạ kaiju khổng lồ
   🌊 Kiếm sĩ Thủy Hô Hấp  – rồng nước uốn lượn theo nhát kiếm
   👒 Cao bồi mũ rơm      – tay cao su vươn dài, súng máy cao su
   Vẽ bằng code, fan-art tri ân phi thương mại; không dùng ảnh/logo/tên gốc.
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||!C.stage||C.anime)return;C.anime=true;
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const label=C.label,glow=C.glow;
  let W=innerWidth,H=innerHeight;C.on('resize',(w,h)=>{W=w;H=h});
  const INK='#1d1733',SKIN='#ffe0c4',SKIN2='#f2b994';
  const shake=(ms=500)=>{document.body.classList.add('lf-shake');setTimeout(()=>document.body.classList.remove('lf-shake'),ms)};
  const Sz=()=>Math.min(H*.27,W*.2);

  /* ---------- bút vẽ cel-shading ---------- */
  function shape(c,path,fill,shade,lw){c.beginPath();path(c);c.fillStyle=fill;c.fill();
    if(shade){const k=Math.max(2,lw*2.6);c.save();c.beginPath();path(c);c.clip();c.fillStyle=shade;c.fillRect(-1e4,-1e4,2e4,2e4);
      c.translate(-k,-k);c.beginPath();path(c);c.fillStyle=fill;c.fill();c.restore()}
    c.lineWidth=lw;c.strokeStyle=INK;c.lineJoin='round';c.beginPath();path(c);c.stroke()}
  const circ=(x,y,r)=>c=>c.arc(x,y,r,0,TAU);
  const rrect=(x,y,w,h,r)=>c=>c.roundRect(x,y,w,h,r);
  const ell=(x,y,rx,ry,a=0)=>c=>c.ellipse(x,y,rx,ry,a,0,TAU);
  const poly=pts=>c=>{c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)c.lineTo(pts[i][0],pts[i][1]);c.closePath()};
  function limb(c,x1,y1,x2,y2,w,col,lw){c.lineCap='round';c.strokeStyle=INK;c.lineWidth=w+lw*2;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();
    c.strokeStyle=col;c.lineWidth=w;c.stroke()}
  function eye(c,x,y,r,iris){c.fillStyle='#fff';c.beginPath();c.ellipse(x,y,r*.75,r,0,0,TAU);c.fill();
    c.fillStyle=iris;c.beginPath();c.ellipse(x,y+r*.1,r*.5,r*.72,0,0,TAU);c.fill();c.fillStyle=INK;c.beginPath();c.arc(x,y+r*.15,r*.25,0,TAU);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(x-r*.2,y-r*.25,r*.18,0,TAU);c.fill();c.strokeStyle=INK;c.lineWidth=r*.28;c.beginPath();c.ellipse(x,y,r*.75,r,0,Math.PI*1.08,Math.PI*1.92);c.stroke()}
  function head(c,x,y,r,lw){shape(c,circ(x,y,r),SKIN,SKIN2,lw)}
  function smoke(c,x,y,r,a){c.globalAlpha*=a;for(let i=0;i<7;i++){const an=i/7*TAU,d=r*.55;c.fillStyle=i%2?'#e9ecf7':'#cfd5ea';c.beginPath();c.arc(x+Math.cos(an)*d,y+Math.sin(an)*d*.7,r*.55,0,TAU);c.fill()}
    c.fillStyle='#f6f8ff';c.beginPath();c.arc(x,y,r*.6,0,TAU);c.fill();c.globalAlpha/=a}
  function burstLines(c,x,y,r0,r1,n,col,lw,rot=0){c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';for(let i=0;i<n;i++){const a=i/n*TAU+rot;c.beginPath();c.moveTo(x+Math.cos(a)*r0,y+Math.sin(a)*r0);c.lineTo(x+Math.cos(a)*r1,y+Math.sin(a)*r1);c.stroke()}}

  /* =============== 1. NINJA TÓC VÀNG =============== */
  function ninja(c,x,y,S,t,pose,alpha=1){const lw=Math.max(1.2,S*.012);c.save();c.globalAlpha*=alpha;
    const run=pose==='dash',arm=pose==='orb';
    // chân
    const k=run?Math.sin(t*.6)*S*.12:0;
    limb(c,x-S*.05,y+S*.12,x-S*.12-k,y+S*.36,S*.085,'#f28a2e',lw);limb(c,x+S*.05,y+S*.12,x+S*.12+k,y+S*.36,S*.085,'#f28a2e',lw);
    shape(c,ell(x-S*.13-k,y+S*.39,S*.06,S*.035),'#2b3a8c',null,lw);shape(c,ell(x+S*.13+k,y+S*.39,S*.06,S*.035),'#2b3a8c',null,lw);
    // thân áo cam vai đen
    shape(c,rrect(x-S*.15,y-S*.2,S*.3,S*.36,S*.08),'#f28a2e','#d8641c',lw);
    shape(c,poly([[x-S*.15,y-S*.12],[x-S*.15,y-S*.2],[x+S*.15,y-S*.2],[x+S*.15,y-S*.12],[x,y-S*.06]]),'#2b2d45',null,lw);
    c.strokeStyle=INK;c.lineWidth=lw;c.beginPath();c.moveTo(x,y-S*.06);c.lineTo(x,y+S*.15);c.stroke();
    // tay
    if(arm){limb(c,x+S*.12,y-S*.14,x+S*.3,y-S*.32,S*.075,'#f28a2e',lw);shape(c,circ(x+S*.32,y-S*.35,S*.05),SKIN,SKIN2,lw)}
    else if(run){limb(c,x+S*.12,y-S*.14,x+S*.36,y-S*.1,S*.075,'#f28a2e',lw);shape(c,circ(x+S*.39,y-S*.1,S*.05),SKIN,SKIN2,lw)}
    else{limb(c,x+S*.12,y-S*.14,x+S*.22,y+S*.02,S*.075,'#f28a2e',lw);shape(c,circ(x+S*.23,y+S*.05,S*.045),SKIN,SKIN2,lw)}
    limb(c,x-S*.12,y-S*.14,x-S*.24,y+S*.02,S*.075,'#f28a2e',lw);shape(c,circ(x-S*.25,y+S*.05,S*.045),SKIN,SKIN2,lw);
    // đầu
    const hx=x,hy=y-S*.36;
    const spikes=[];for(let i=0;i<=10;i++){const a=Math.PI*.95+i/10*Math.PI*1.1,r=S*(i%2?.16:.25);spikes.push([hx+Math.cos(a)*r,hy-S*.02+Math.sin(a)*r])}
    shape(c,poly([[hx-S*.15,hy+S*.02],...spikes,[hx+S*.15,hy+S*.02]]),'#ffd54a','#e9a823',lw);
    head(c,hx,hy+S*.02,S*.13,lw);
    // băng trán xanh + tấm kim loại có xoắn
    shape(c,rrect(hx-S*.14,hy-S*.08,S*.28,S*.05,S*.015),'#3256b8',null,lw);
    shape(c,rrect(hx-S*.06,hy-S*.085,S*.12,S*.06,S*.01),'#cfd6e6','#9aa4bb',lw);
    c.strokeStyle='#59627a';c.lineWidth=lw*.8;c.beginPath();for(let i=0;i<20;i++){const a=i*.45,r=S*.002*i;c.lineTo(hx+Math.cos(a)*r,hy-S*.055+Math.sin(a)*r)}c.stroke();
    // tóc mái
    shape(c,poly([[hx-S*.13,hy-S*.04],[hx-S*.09,hy+S*.02],[hx-S*.05,hy-S*.03],[hx,hy+S*.03],[hx+S*.05,hy-S*.03],[hx+S*.1,hy+S*.02],[hx+S*.13,hy-S*.04]]),'#ffd54a',null,lw*.8);
    eye(c,hx-S*.045,hy+S*.035,S*.025,'#3aa4e8');eye(c,hx+S*.045,hy+S*.035,S*.025,'#3aa4e8');
    // râu mèo
    c.strokeStyle='#8a5a3e';c.lineWidth=lw*.8;for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(hx+s*S*.07,hy+S*.07+i*S*.012);c.lineTo(hx+s*S*.11,hy+S*.065+i*S*.016);c.stroke()}
    c.strokeStyle=INK;c.lineWidth=lw;c.beginPath();c.arc(hx,hy+S*.085,S*.03,.15,Math.PI-.15);c.stroke();
    c.restore();return{hand:arm?[x+S*.32,y-S*.42]:[x+S*.42,y-S*.1]}}
  function shuriken(c,x,y,r,rot){c.save();c.translate(x,y);c.rotate(rot);c.beginPath();
    for(let i=0;i<8;i++){const a=i/8*TAU,rr=i%2?r*.3:r;c.lineTo(Math.cos(a)*rr,Math.sin(a)*rr)}c.closePath();
    const g=c.createLinearGradient(-r,-r,r,r);g.addColorStop(0,'#e7ecf5');g.addColorStop(1,'#6f7a92');c.fillStyle=g;c.fill();c.strokeStyle=INK;c.lineWidth=1.2;c.stroke();
    c.fillStyle='#1d1733';c.beginPath();c.arc(0,0,r*.14,0,TAU);c.fill();c.restore()}
  function rasengan(c,x,y,r,t){c.globalCompositeOperation='lighter';
    glow(c,x,y,r*2.6,[[0,'rgba(220,240,255,.9)'],[.3,'rgba(110,190,255,.45)'],[1,'rgba(60,120,255,0)']]);
    for(let i=0;i<9;i++){c.strokeStyle=`rgba(${190+i*6},${225+i*3},255,.75)`;c.lineWidth=r*.09;c.beginPath();
      const off=t*.35+i*.7;c.ellipse(x,y,r*(.45+i*.06),r*(.25+i*.06),off,off,off+2.2);c.stroke()}
    c.fillStyle='rgba(255,255,255,.95)';c.beginPath();c.arc(x,y,r*.35,0,TAU);c.fill();c.globalCompositeOperation='source-over'}
  function evNinja(){const e={k:'ninja',t:0,dur:640,puffs:[],sh:[0,1,2].map(i=>({y:rnd(.2,.7),d:i*16}))};
    const X0=()=>W*(W<760?.25:.2),Y0=()=>H*.62,CL=[[-.55,.05],[.55,.08],[-.3,-.18],[.32,-.2]];
    e.draw=c=>{const t=e.t,S=Sz(),a=1-sm(600,640,t);c.globalAlpha=a;
      for(const s of e.sh){const k=(t-s.d)/70;if(k>0&&k<1)shuriken(c,-40+(W+80)*k,H*s.y,S*.07,t*.5)}
      const x0=X0(),y0=Y0(),dash=sm(340,410,t),x=x0+(W*.72-x0)*dash,show=t>50;
      if(t===50||t===130)for(const[dx,dy]of(t===50?[[0,0]]:CL))e.puffs.push({x:x0+dx*S*1.3,y:y0+dy*S,l:40});
      if(t===340)for(const[dx,dy]of CL)e.puffs.push({x:x0+dx*S*1.3,y:y0+dy*S,l:40});
      if(t>=135&&t<340)for(const[dx,dy]of CL)ninja(c,x0+dx*S*1.3,y0+dy*S,S*.85,t,'idle',.92);
      if(show&&t<470){const pose=t>=340?'dash':t>=210?'orb':'idle';
        if(dash>0&&dash<1){c.strokeStyle='rgba(150,210,255,.35)';c.lineWidth=S*.05;for(let i=0;i<5;i++){c.beginPath();c.moveTo(x-S*(.4+i*.25),y0-S*.3+i*S*.12);c.lineTo(x-S*(1.3+i*.3),y0-S*.3+i*S*.12);c.stroke()}}
        const P=ninja(c,x,y0,S,t,pose);
        if(t>=210){const r=S*.14*sm(210,300,t)+S*.02;rasengan(c,P.hand[0]+(pose==='dash'?S*.12:0),P.hand[1],r,t)}}
      if(t>=410&&t<520){const k=(t-410)/110,cx=W*.72+S*.55,cy=y0-S*.1;c.globalCompositeOperation='lighter';
        for(let i=0;i<4;i++){c.strokeStyle=`rgba(160,215,255,${.7*(1-k)})`;c.lineWidth=S*.06*(1-k);c.beginPath();c.arc(cx,cy,S*(.3+k*2.4)*(1-i*.15),t*.2+i,t*.2+i+4.2);c.stroke()}
        glow(c,cx,cy,S*(.4+k*2),[[0,`rgba(255,255,255,${.9*(1-k)})`],[.4,`rgba(120,200,255,${.4*(1-k)})`],[1,'rgba(60,120,255,0)']]);c.globalCompositeOperation='source-over';
        if(t===412){shake(600);C.burst(cx,cy,'#9fd6ff',50)}}
      for(const p of e.puffs)smoke(c,p.x,p.y-S*.1,S*.28*(1.2-p.l/50),p.l/40);
      label(c,'Thuật phân thân!',X0(),Y0()-S*.85,S*.16,'#ffb25e',sm(135,150,t)*(1-sm(200,215,t)));
      label(c,'Loa Toàn Hoàn!',W*.6,Y0()-S*.95,S*.2,'#8fd0ff',sm(330,345,t)*(1-sm(470,500,t)));
      c.globalAlpha=1};
    e.step=()=>{for(const p of e.puffs)p.l--;e.puffs=e.puffs.filter(p=>p.l>0)};
    C.stage.add(e)}

  /* =============== 2. QUÁI VẬT SỐ 8 =============== */
  function soldier(c,x,y,S,lw){
    limb(c,x-S*.05,y+S*.12,x-S*.09,y+S*.37,S*.08,'#2f3d5c',lw);limb(c,x+S*.05,y+S*.12,x+S*.09,y+S*.37,S*.08,'#2f3d5c',lw);
    shape(c,rrect(x-S*.14,y-S*.2,S*.28,S*.36,S*.06),'#33456b','#22304d',lw);
    shape(c,rrect(x-S*.14,y-S*.02,S*.28,S*.04,S*.01),'#f08a3c',null,lw*.7);
    limb(c,x-S*.12,y-S*.13,x-S*.2,y+S*.06,S*.07,'#33456b',lw);limb(c,x+S*.12,y-S*.13,x+S*.2,y+S*.06,S*.07,'#33456b',lw);
    const hx=x,hy=y-S*.34;head(c,hx,hy,S*.13,lw);
    shape(c,poly([[hx-S*.14,hy],[hx-S*.12,hy-S*.12],[hx-S*.02,hy-S*.16],[hx+S*.1,hy-S*.13],[hx+S*.14,hy-S*.02],[hx+S*.06,hy-S*.07],[hx-S*.05,hy-S*.06]]),'#23202e',null,lw);
    c.fillStyle=INK;c.fillRect(hx-S*.06,hy+S*.01,S*.03,S*.012);c.fillRect(hx+S*.03,hy+S*.01,S*.03,S*.012);
    c.strokeStyle=INK;c.lineWidth=lw;c.beginPath();c.moveTo(hx-S*.03,hy+S*.07);c.lineTo(hx+S*.03,hy+S*.065);c.stroke()}
  function kaijuForm(c,x,y,S,lw,t,punch){
    const body='#2c2a36',plate='#cfc8bd',line='#5ff2c4';
    limb(c,x-S*.07,y+S*.1,x-S*.15,y+S*.38,S*.11,body,lw);limb(c,x+S*.07,y+S*.1,x+S*.15,y+S*.38,S*.11,body,lw);
    shape(c,poly([[x-S*.2,y-S*.22],[x+S*.2,y-S*.22],[x+S*.13,y+S*.14],[x-S*.13,y+S*.14]]),body,'#1b1a22',lw);
    shape(c,poly([[x-S*.13,y-S*.18],[x+S*.13,y-S*.18],[x+S*.07,y],[x-S*.07,y]]),plate,'#a59d91',lw);
    c.strokeStyle=line;c.lineWidth=lw*1.2;c.shadowColor=line;c.shadowBlur=10;
    c.beginPath();c.moveTo(x,y-S*.18);c.lineTo(x,y+S*.12);for(const s of[-1,1]){c.moveTo(x+s*S*.03,y+S*.03);c.lineTo(x+s*S*.12,y+S*.1)}c.stroke();c.shadowBlur=0;
    limb(c,x-S*.18,y-S*.17,x-S*.28,y+S*.05,S*.1,body,lw);shape(c,circ(x-S*.29,y+S*.08,S*.065),body,null,lw);
    const fx=x+S*.22+punch*S*.4,fy=y-S*.12-punch*S*.05;limb(c,x+S*.18,y-S*.17,fx,fy,S*.11,body,lw);shape(c,circ(fx+S*.03,fy,S*.085*(1+punch*.25)),body,'#1b1a22',lw);
    c.strokeStyle=line;c.lineWidth=lw;c.beginPath();c.arc(fx+S*.03,fy,S*.05,0,TAU);c.stroke();
    // đầu sọ, mắt ngọc
    const hx=x,hy=y-S*.36;shape(c,poly([[hx-S*.12,hy+S*.08],[hx-S*.14,hy-S*.06],[hx-S*.06,hy-S*.15],[hx+S*.06,hy-S*.15],[hx+S*.14,hy-S*.06],[hx+S*.12,hy+S*.08],[hx,hy+S*.13]]),plate,'#a59d91',lw);
    c.fillStyle=body;c.beginPath();c.moveTo(hx-S*.1,hy-S*.02);c.lineTo(hx-S*.02,hy+S*.03);c.lineTo(hx-S*.1,hy+S*.05);c.fill();c.beginPath();c.moveTo(hx+S*.1,hy-S*.02);c.lineTo(hx+S*.02,hy+S*.03);c.lineTo(hx+S*.1,hy+S*.05);c.fill();
    c.fillStyle=line;c.shadowColor=line;c.shadowBlur=14;c.beginPath();c.arc(hx-S*.06,hy+S*.02,S*.016,0,TAU);c.arc(hx+S*.06,hy+S*.02,S*.016,0,TAU);c.fill();c.shadowBlur=0;
    c.strokeStyle=INK;c.lineWidth=lw;for(let i=-2;i<=2;i++){c.beginPath();c.moveTo(hx+i*S*.02,hy+S*.08);c.lineTo(hx+i*S*.02,hy+S*.12);c.stroke()}
    return{fx:fx+S*.03,fy}}
  function bigKaiju(c,x,y,S,lw,t,hurt){const sk='#3a2f55',bl='#e98ad8';c.save();c.translate(hurt*S*.1,0);
    shape(c,c2=>{c2.moveTo(x-S*.9,y+S*.6);c2.quadraticCurveTo(x-S*1.05,y-S*.3,x-S*.55,y-S*.75);c2.quadraticCurveTo(x-S*.2,y-S*1.15,x+S*.3,y-S*.85);
      c2.quadraticCurveTo(x+S*.9,y-S*.5,x+S*.85,y+S*.6);c2.closePath()},sk,'#271f3d',lw*1.4);
    for(let i=0;i<6;i++){const a=i/5,px=x-S*.5+a*S*1.1,py=y-S*.85+Math.abs(a-.45)*S*.6;shape(c,poly([[px-S*.06,py+S*.05],[px,py-S*.18],[px+S*.06,py+S*.05]]),'#5c4a85',null,lw)}
    for(let i=0;i<5;i++){c.fillStyle=bl;c.shadowColor=bl;c.shadowBlur=14;c.beginPath();c.arc(x-S*.5+i*S*.12,y-S*.45+Math.sin(i)*S*.04,S*.025,0,TAU);c.fill()}c.shadowBlur=0;
    c.strokeStyle='#f6eefa';c.lineWidth=lw*1.2;for(let i=0;i<7;i++){c.beginPath();c.moveTo(x-S*.68+i*S*.07,y-S*.25);c.lineTo(x-S*.65+i*S*.07,y-S*.17);c.stroke()}
    c.restore()}
  function evKaiju8(){const e={k:'kaiju8',t:0,dur:660,bits:[]};
    e.draw=c=>{const t=e.t,S=Sz(),lw=Math.max(1.2,S*.012),a=sm(0,30,t)*(1-sm(620,660,t));c.globalAlpha=a;
      const gy=H*.64,kx=W*(W<760?.75:.8),rise=sm(0,120,t);
      if(t<400)bigKaiju(c,kx,gy+(1-rise)*S*1.6,S,lw,t,t>360?Math.sin(t)*.5:0);
      const leap=sm(250,340,t),sx0=W*(W<760?.2:.18),x=sx0+(kx-S*.8-sx0)*leap,y=gy-Math.sin(leap*Math.PI)*S*.9;
      const tf=sm(150,215,t);
      if(tf<1)soldier(c,sx0,gy,S,lw);
      if(t>140&&t<240){const k=(t-140)/100;c.globalCompositeOperation='lighter';
        for(let i=0;i<10;i++){const an=i/10*TAU+t*.12;c.strokeStyle=`rgba(95,242,196,${.6*Math.sin(k*Math.PI)})`;c.lineWidth=2;c.beginPath();c.ellipse(sx0,gy-S*.1,S*(.35-k*.15),S*.55,an,0,Math.PI);c.stroke()}
        glow(c,sx0,gy-S*.1,S*(.3+tf*.6),[[0,`rgba(220,255,240,${.8*Math.sin(k*Math.PI)})`],[1,'rgba(95,242,196,0)']]);c.globalCompositeOperation='source-over'}
      const punch=t>=330&&t<380?sm(330,345,t):0;
      if(tf>=1&&t<560){c.save();c.globalAlpha*=sm(200,220,t);const P=kaijuForm(c,x,y,S,lw,t,punch);c.restore();
        if(t===346){shake(800);for(let i=0;i<70;i++){const an=rnd(0,TAU),v=rnd(3,14);e.bits.push({x:kx,y:gy-S*.4,vx:Math.cos(an)*v,vy:Math.sin(an)*v-3,r:rnd(3,S*.08),l:rnd(60,110),c:i%3?'#3a2f55':'#e98ad8'})}C.burst(P.fx,P.fy,'#5ff2c4',60)}}
      if(t>=346&&t<440){const k=(t-346)/94;c.globalCompositeOperation='lighter';
        glow(c,kx-S*.3,gy-S*.4,S*(.5+k*3),[[0,`rgba(255,255,255,${1-k})`],[.3,`rgba(95,242,196,${.5*(1-k)})`],[1,'rgba(40,120,120,0)']]);
        burstLines(c,kx-S*.3,gy-S*.4,S*(.5+k*1.5),S*(1+k*2.6),20,`rgba(200,255,235,${.5*(1-k)})`,2,t*.01);c.globalCompositeOperation='source-over'}
      for(const b of e.bits){c.fillStyle=b.c;c.globalAlpha=a*Math.min(1,b.l/30);c.fillRect(b.x,b.y,b.r,b.r*.7)}c.globalAlpha=a;
      label(c,'Biến hình!',sx0,gy-S*.85,S*.17,'#7ff5d0',sm(150,165,t)*(1-sm(235,250,t)));
      label(c,'Quái vật số 8 · Một đấm!',W/2,gy-S*1.2,S*.2,'#7ff5d0',sm(340,355,t)*(1-sm(470,500,t)));
      c.globalAlpha=1};
    e.step=()=>{for(const b of e.bits){b.x+=b.vx;b.y+=b.vy;b.vy+=.15;b.l--}e.bits=e.bits.filter(b=>b.l>0)};
    C.stage.add(e)}

  /* =============== 3. KIẾM SĨ THỦY HÔ HẤP =============== */
  function swordsman(c,x,y,S,lw,t,slash){
    limb(c,x-S*.05,y+S*.12,x-S*.16,y+S*.37,S*.08,'#2a2a3a',lw);limb(c,x+S*.05,y+S*.12,x+S*.15,y+S*.37,S*.08,'#2a2a3a',lw);
    // áo haori kẻ ô xanh-đen
    const hp=c2=>{c2.moveTo(x-S*.2,y-S*.2);c2.lineTo(x+S*.2,y-S*.2);c2.lineTo(x+S*.24,y+S*.24);c2.lineTo(x-S*.24,y+S*.24);c2.closePath()};
    shape(c,hp,'#1f2a2a',null,lw);c.save();c.beginPath();hp(c);c.clip();const q=S*.06;
    for(let i=-6;i<6;i++)for(let j=-5;j<6;j++)if((i+j)%2===0){c.fillStyle='#2f9e7a';c.fillRect(x+i*q,y-S*.2+j*q,q,q)}c.restore();
    c.lineWidth=lw;c.strokeStyle=INK;c.beginPath();hp(c);c.stroke();
    shape(c,rrect(x-S*.08,y-S*.2,S*.16,S*.32,S*.03),'#25263a',null,lw);
    // kiếm
    const ang=slash?-.4+slash*2.4:-.9,hx=x+S*.18,hy=y-S*.08;
    c.save();c.translate(hx,hy);c.rotate(ang);
    c.fillStyle='#1d1733';c.fillRect(-S*.12,-S*.015,S*.12,S*.03);shape(c,ell(0,0,S*.02,S*.035),'#8a7a4a',null,lw*.7);
    const g=c.createLinearGradient(0,0,S*.75,0);g.addColorStop(0,'#bcd8ff');g.addColorStop(1,'#eaf4ff');c.fillStyle=g;c.beginPath();c.moveTo(0,-S*.014);c.lineTo(S*.72,-S*.006);c.lineTo(S*.76,S*.012);c.lineTo(0,S*.014);c.fill();
    c.strokeStyle='#2c5f9e';c.lineWidth=lw*.7;c.stroke();c.restore();
    limb(c,x+S*.14,y-S*.14,hx,hy,S*.07,'#1f2a2a',lw);limb(c,x-S*.14,y-S*.14,hx-S*.04,hy+S*.02,S*.07,'#1f2a2a',lw);
    // đầu
    const ex=x,ey=y-S*.34;head(c,ex,ey,S*.13,lw);
    shape(c,poly([[ex-S*.15,ey+S*.05],[ex-S*.16,ey-S*.06],[ex-S*.08,ey-S*.15],[ex+S*.08,ey-S*.15],[ex+S*.16,ey-S*.06],[ex+S*.15,ey+S*.05],[ex+S*.09,ey-S*.06],[ex,ey-S*.03],[ex-S*.09,ey-S*.06]]),'#3a1e22','#7a2e2e',lw);
    c.fillStyle='#b33a3a';c.globalAlpha*=.6;c.beginPath();c.ellipse(ex-S*.08,ey-S*.07,S*.03,S*.02,0,0,TAU);c.fill();c.globalAlpha/=.6;
    eye(c,ex-S*.045,ey+S*.03,S*.024,'#b34444');eye(c,ex+S*.045,ey+S*.03,S*.024,'#b34444');
    c.strokeStyle='#b0614a';c.lineWidth=lw*1.3;c.beginPath();c.moveTo(ex-S*.09,ey-S*.06);c.lineTo(ex-S*.06,ey-S*.02);c.stroke();
    // khuyên tai hanafuda
    shape(c,rrect(ex+S*.12,ey+S*.03,S*.025,S*.05,2),'#f4efe6',null,lw*.6);
    c.strokeStyle=INK;c.lineWidth=lw;c.beginPath();c.moveTo(ex-S*.025,ey+S*.08);c.lineTo(ex+S*.025,ey+S*.08);c.stroke();
    return{tip:[hx+Math.cos(ang)*S*.76,hy+Math.sin(ang)*S*.76]}}
  function evWater(){const e={k:'water',t:0,dur:640,trail:[],drops:[]};
    e.draw=c=>{const t=e.t,S=Sz(),lw=Math.max(1.2,S*.012),a=sm(0,30,t)*(1-sm(600,640,t));c.globalAlpha=a;
      const x=W*(W<760?.25:.16),y=H*.62,slash=t>=200&&t<420?sm(200,240,t):0;
      const P=swordsman(c,x,y,S,lw,t,slash);
      if(t>60&&t<200){c.strokeStyle='rgba(140,200,255,.55)';c.lineWidth=S*.02;for(let i=0;i<3;i++){c.beginPath();c.ellipse(x+S*.1,y-S*.1,S*(.35+i*.08),S*(.18+i*.04),-.3,t*.08+i,t*.08+i+3.5);c.stroke()}}
      // rồng nước bám theo đường cong
      if(t>=200){const k=sm(200,420,t),path=s=>{const u=s*k;return[x+S*.5+u*(W-x)*.95,y-S*.3-Math.sin(u*Math.PI*2.2)*H*.18-u*H*.12]};
        const N=60;c.lineCap='round';
        for(let i=N;i>=0;i--){const s=i/N;const[px,py]=path(s),r=S*(.05+.13*Math.sin(Math.PI*s))*(1-sm(440,560,t));
          if(r<=0)continue;const g=c.createRadialGradient(px-r*.3,py-r*.3,r*.1,px,py,r);g.addColorStop(0,'rgba(235,248,255,.95)');g.addColorStop(.5,'rgba(110,180,240,.85)');g.addColorStop(1,'rgba(40,90,180,.75)');
          c.fillStyle=g;c.beginPath();c.arc(px,py,r,0,TAU);c.fill();
          if(i%4===0){c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=r*.18;c.beginPath();c.arc(px,py-r*.2,r*.7,Math.PI*1.1,Math.PI*1.7);c.stroke()}}
        // đầu rồng
        const[hx,hy]=path(1);if(t<540){const r=S*.17;c.fillStyle='rgba(120,190,245,.95)';c.beginPath();c.ellipse(hx,hy,r*1.3,r*.8,-.3,0,TAU);c.fill();
          c.strokeStyle='#eaf6ff';c.lineWidth=2;c.beginPath();c.moveTo(hx+r*.2,hy-r*.6);c.quadraticCurveTo(hx+r*1.4,hy-r*1.4,hx+r*1.8,hy-r*.5);c.moveTo(hx,hy-r*.6);c.quadraticCurveTo(hx+r*.6,hy-r*1.6,hx+r*1.4,hy-r*1.2);c.stroke();
          c.fillStyle='#fff';c.beginPath();c.arc(hx+r*.5,hy-r*.15,r*.15,0,TAU);c.fill();c.fillStyle='#1b3a7a';c.beginPath();c.arc(hx+r*.52,hy-r*.13,r*.07,0,TAU);c.fill();
          if(t%2===0)for(let i=0;i<3;i++)e.drops.push({x:hx+rnd(-r,r),y:hy+rnd(-r,r),vx:rnd(-2,1),vy:rnd(-3,1),l:40})}}
      for(const d of e.drops){c.fillStyle=`rgba(200,235,255,${d.l/40})`;c.beginPath();c.arc(d.x,d.y,2.2,0,TAU);c.fill()}
      label(c,'Thủy Hô Hấp · Thức thứ Mười',W*.55,H*.86,S*.17,'#9fd2ff',sm(220,240,t)*(1-sm(500,540,t)));
      label(c,'Sinh Sinh Lưu Chuyển',W*.55,H*.86+S*.2,S*.13,'#cfe6ff',sm(250,270,t)*(1-sm(500,540,t)));
      c.globalAlpha=1};
    e.step=()=>{for(const d of e.drops){d.x+=d.vx;d.y+=d.vy;d.vy+=.15;d.l--}e.drops=e.drops.filter(d=>d.l>0)};
    C.stage.add(e)}

  /* =============== 4. CAO BỒI MŨ RƠM · TAY CAO SU =============== */
  function pirate(c,x,y,S,lw,t,reach,wind){
    limb(c,x-S*.05,y+S*.12,x-S*.13,y+S*.36,S*.08,SKIN,lw);limb(c,x+S*.05,y+S*.12,x+S*.13,y+S*.36,S*.08,SKIN,lw);
    shape(c,rrect(x-S*.15,y+S*.02,S*.3,S*.17,S*.04),'#3d6fd1','#2b55a8',lw);
    shape(c,rrect(x-S*.14,y-S*.2,S*.28,S*.24,S*.06),SKIN,SKIN2,lw);
    shape(c,poly([[x-S*.15,y-S*.2],[x-S*.05,y-S*.2],[x-S*.07,y+S*.04],[x-S*.15,y+S*.04]]),'#d8383a','#a92528',lw);
    shape(c,poly([[x+S*.15,y-S*.2],[x+S*.05,y-S*.2],[x+S*.07,y+S*.04],[x+S*.15,y+S*.04]]),'#d8383a','#a92528',lw);
    c.strokeStyle='#b0614a';c.lineWidth=lw;c.beginPath();c.moveTo(x-S*.05,y-S*.12);c.lineTo(x+S*.05,y-S*.02);c.moveTo(x+S*.05,y-S*.12);c.lineTo(x-S*.05,y-S*.02);c.stroke();
    shape(c,rrect(x-S*.15,y+S*.0,S*.3,S*.03,4),'#ffd25a',null,lw*.7);
    limb(c,x-S*.13,y-S*.15,x-S*.22,y+S*.02,S*.07,'#d8383a',lw);shape(c,circ(x-S*.23,y+S*.05,S*.05),SKIN,SKIN2,lw);
    // cánh tay phải: xoắn lò xo khi lấy đà, vươn dài khi đấm
    let fx=x+S*.24,fy=y-S*.12;
    if(wind>0){c.strokeStyle=SKIN2;c.lineWidth=S*.06;for(let i=0;i<4;i++){c.beginPath();c.ellipse(x-S*.05-i*S*.06,y-S*.14,S*.05,S*.08,0,0,TAU);c.stroke()}fx=x-S*.3;fy=y-S*.14}
    if(reach>0){fx=x+S*.24+reach;fy=y-S*.14;c.lineCap='round';c.strokeStyle=INK;c.lineWidth=S*.075;c.beginPath();c.moveTo(x+S*.12,y-S*.15);c.quadraticCurveTo((x+fx)/2,fy-S*.08,fx,fy);c.stroke();
      c.strokeStyle=SKIN;c.lineWidth=S*.055;c.stroke()}
    else if(!wind)limb(c,x+S*.13,y-S*.15,fx,fy,S*.07,'#d8383a',lw);
    shape(c,circ(fx,fy,S*.075*(reach>0?1.3:1)),SKIN,SKIN2,lw);
    // đầu + mũ rơm
    const hx=x,hy=y-S*.34;
    shape(c,circ(hx,hy,S*.14),'#22202c',null,lw);head(c,hx,hy+S*.02,S*.125,lw);
    shape(c,poly([[hx-S*.13,hy-S*.02],[hx-S*.1,hy+S*.04],[hx-S*.06,hy-S*.01],[hx-S*.02,hy+S*.04],[hx+S*.03,hy-S*.01],[hx+S*.08,hy+S*.04],[hx+S*.13,hy-S*.02],[hx+S*.1,hy-S*.08],[hx-S*.1,hy-S*.08]]),'#22202c',null,lw*.7);
    shape(c,ell(hx,hy-S*.07,S*.27,S*.06),'#f2cf6b','#d6a843',lw);shape(c,ell(hx,hy-S*.13,S*.14,S*.09),'#f2cf6b','#d6a843',lw);
    c.fillStyle='#d8383a';c.fillRect(hx-S*.14,hy-S*.1,S*.28,S*.03);
    c.fillStyle=INK;c.beginPath();c.arc(hx-S*.045,hy+S*.03,S*.017,0,TAU);c.arc(hx+S*.045,hy+S*.03,S*.017,0,TAU);c.fill();
    c.strokeStyle='#b0614a';c.lineWidth=lw;c.beginPath();c.moveTo(hx-S*.07,hy+S*.055);c.lineTo(hx-S*.03,hy+S*.06);c.stroke();
    shape(c,c2=>{c2.moveTo(hx-S*.06,hy+S*.07);c2.quadraticCurveTo(hx,hy+S*.14,hx+S*.06,hy+S*.07);c2.closePath()},'#fff',null,lw);
    return{fx,fy}}
  function evRubber(){const e={k:'rubber',t:0,dur:560,fists:[]};
    e.draw=c=>{const t=e.t,S=Sz(),lw=Math.max(1.2,S*.012),a=sm(0,30,t)*(1-sm(520,560,t));c.globalAlpha=a;
      const x=W*(W<760?.22:.15),y=H*.62,tx=W*(W<760?.85:.8),ty=y-S*.14;
      const wind=t>40&&t<120?1:0,reach=t>=120&&t<230?(tx-x-S*.3)*(t<160?sm(120,140,t):1-sm(190,230,t)):0;
      // mục tiêu: khối thiên thạch nhỏ
      if(t<180){c.save();c.translate(tx,ty);c.rotate(t*.02);shape(c,poly([[-S*.14,0],[-S*.08,-S*.12],[S*.06,-S*.13],[S*.15,-S*.02],[S*.1,S*.12],[-S*.06,S*.12]]),'#8b7a6e','#5c4e45',lw);c.restore()}
      const P=pirate(c,x,y,S,lw,t,reach,wind);
      if(t===140){shake(450);C.burst(tx,ty,'#ffd25a',50)}
      if(t>=140&&t<200){const k=(t-140)/60;c.globalCompositeOperation='lighter';glow(c,tx,ty,S*(.3+k*1.4),[[0,`rgba(255,250,220,${1-k})`],[.4,`rgba(255,200,90,${.5*(1-k)})`],[1,'rgba(255,120,40,0)']]);
        burstLines(c,tx,ty,S*(.3+k),S*(.7+k*1.4),14,`rgba(255,235,190,${.6*(1-k)})`,2);c.globalCompositeOperation='source-over'}
      // súng máy cao su
      if(t>=250&&t<420){if(t%3===0)e.fists.push({y:ty+rnd(-S*.35,S*.35),k:0,s:rnd(.8,1.15)});
        for(const f of e.fists){const fx=x+S*.3+(tx-x)*f.k,r=S*.07*f.s;c.globalAlpha=a*(1-f.k)*.9;
          c.strokeStyle='rgba(255,224,196,.5)';c.lineWidth=r*1.2;c.beginPath();c.moveTo(x+S*.15,y-S*.14);c.lineTo(fx,f.y);c.stroke();
          shape(c,circ(fx,f.y,r),SKIN,SKIN2,lw)}c.globalAlpha=a;
        c.strokeStyle='rgba(255,255,255,.35)';c.lineWidth=1.5;for(let i=0;i<10;i++){const yy=ty+rnd(-S*.45,S*.45);c.beginPath();c.moveTo(x+S*.5,yy);c.lineTo(tx,yy);c.stroke()}
        if(t%12===0)C.burst(tx-S*.1,ty+rnd(-S*.3,S*.3),'#ffd25a',8)}
      label(c,'Súng cao su!',W*.5,y-S*.75,S*.2,'#ffcf6a',sm(120,135,t)*(1-sm(210,235,t)));
      label(c,'Súng máy cao su!!',W*.5,y-S*.75,S*.2,'#ff9d6a',sm(250,265,t)*(1-sm(400,430,t)));
      c.globalAlpha=1};
    e.step=()=>{for(const f of e.fists)f.k+=.08;e.fists=e.fists.filter(f=>f.k<1)};
    C.stage.add(e)}

  const ANIME={ninja:evNinja,kaiju8:evKaiju8,water:evWater,rubber:evRubber};
  C.anime=k=>{if(matchMedia('(prefers-reduced-motion: reduce)').matches||C.stage.busy(k))return;ANIME[k]()};
  C.animeList=Object.keys(ANIME);
})();

````

### assets\cosmos.css
````css
/* =====================================================================
   LingoForge · COSMOS theme v3 – nền thiên văn + skin "phi thuyền"
   Chỉ ghi đè biến & màu của UI cũ – không đổi logic.
   ===================================================================== */
:root{
  --bg:#05061a;--bg2:#0a0f2c;--card:#0f1538c4;--card2:#151d4a;--line:#2a3576;
  --txt:#eef0ff;--mut:#a3abd8;--acc:#6ee7ff;--acc2:#4054e0;--red:#ff6b9a;--red2:#3a1233;--yel:#ffd166;
  --glow:0 0 0 1px #6ee7ff22,0 18px 60px -22px #6ee7ff66;
}
html{background:#05061a}
body{background:transparent!important;color:var(--txt)}
.bgfx{display:none!important}
#cosmos{position:fixed;inset:0;width:100vw;height:100vh;z-index:-2;pointer-events:none;display:block}
.cosmos-veil{position:fixed;inset:0;z-index:-1;pointer-events:none;background:radial-gradient(1200px 700px at 50% 120%,#05061a00,#05061a44 60%,#05061a88)}

header{background:linear-gradient(180deg,#070a24ee,#070a24bb)!important;border-bottom:1px solid #2a357699!important;box-shadow:0 10px 40px -20px #6ee7ff55}
.brand b i{color:var(--yel)!important;text-shadow:0 0 14px #ffd16699}
nav button.on{border-color:var(--acc)!important;text-shadow:0 0 12px #6ee7ff88}
.pill button.on,.jnav a.on{background:linear-gradient(135deg,var(--acc2),#7b5cff)!important;color:#fff!important}
.box,.card,.lesson{background:var(--card)!important;border:1px solid #2f3b80aa!important;backdrop-filter:blur(8px) saturate(130%);-webkit-backdrop-filter:blur(8px) saturate(130%)}
.card{box-shadow:0 30px 80px -40px #000,inset 0 1px 0 #ffffff10}
.box:hover,.lesson:hover{box-shadow:var(--glow)}
.hero{background:linear-gradient(90deg,#fff,#6ee7ff,#b39dff,#ffd166,#ff6b9a,#fff)!important;background-size:300%!important;-webkit-background-clip:text!important;background-clip:text!important;color:transparent!important}
.lvtag{background:linear-gradient(135deg,#4054e0,#7b5cff)!important;box-shadow:0 0 22px -6px #7b5cff}
.bar{background:#0a0f2c!important}
.bar i{background:linear-gradient(90deg,#6ee7ff,#b39dff,#ffd166)!important;box-shadow:0 0 12px #6ee7ff99}
.btn.pri{background:linear-gradient(135deg,#6ee7ff,#8fa2ff)!important;color:#06102a!important;border-color:transparent!important}
.btn.pri:hover{box-shadow:0 0 30px -4px #6ee7ff!important}
.btn.dan{background:#3a1233!important;color:#ff8fb3!important;border-color:#6a2453!important}
.g2{background:linear-gradient(135deg,#6ee7ff,#8fa2ff)!important;color:#06102a!important}
.g1{background:#3a1233!important;color:#ff8fb3!important}
.usage{background:#14205a!important}
.opt.sel,.opt.right,.tokens.ans .tok{background:#14205a!important}
.ex{background:#141c4c!important;color:var(--txt)!important;border:1px solid #2f3b80}
.ex small{color:var(--mut)!important}.ex .n{background:#4054e0!important}
.ex mark,.opt mark{background:#6ee7ff44!important}
.typer input{background:#080c26!important;border-color:#3b4aa8!important}
.play{background:radial-gradient(circle at 35% 30%,#fff,#6ee7ff 40%,#4054e0)!important;color:#06102a!important}
.toast{text-shadow:0 0 30px #6ee7ff,0 4px 30px #000!important}
.vign{box-shadow:inset 0 0 160px 40px #ff6b9a!important}
.cfg button.on{background:linear-gradient(135deg,#6ee7ff,#8fa2ff)!important;color:#06102a!important}

/* ---------- hành tinh (ảnh dựng bởi cosmos.js) ---------- */
.planet{width:60px;height:60px;flex:none;object-fit:contain;filter:drop-shadow(0 0 14px #6ee7ff33);animation:float 6s ease-in-out infinite;user-select:none;-webkit-user-drag:none}
.lvcard:hover .planet{animation:float 6s ease-in-out infinite,pspin 1.2s ease-out}
@keyframes float{50%{transform:translateY(-4px)}}
@keyframes pspin{from{transform:rotate(-14deg) scale(1.12)}to{transform:none}}
.lvcard{display:flex;flex-direction:column;gap:6px;position:relative;overflow:hidden;transition:transform .2s}
.lvcard .ph{display:flex;align-items:center;gap:14px}
.lvcard .pn{font-size:11px;letter-spacing:2px;color:var(--mut);font-weight:800;text-transform:uppercase}
.lvcard:before{content:"";position:absolute;inset:-40% -40% auto auto;width:160px;height:160px;border-radius:50%;background:radial-gradient(circle,#6ee7ff22,transparent 70%);pointer-events:none}
.journey{position:relative;height:84px;margin:18px 0 6px;border-radius:16px;background:#0a0f2ccc;border:1px solid #2f3b80aa;overflow:hidden}
.journey .track{position:absolute;left:40px;right:40px;top:44%;height:2px;background:repeating-linear-gradient(90deg,#6ee7ff66 0 8px,transparent 8px 16px)}
.journey .stop{position:absolute;top:44%;transform:translate(-50%,-50%);display:grid;place-items:center}
.journey .stop .planet{width:34px;height:34px;animation:none}
.journey .stop small{position:absolute;top:36px;font-size:10px;color:var(--mut);white-space:nowrap;font-weight:700}
.journey .ship{position:absolute;top:44%;transform:translate(-50%,-60%) rotate(45deg);font-size:26px;filter:drop-shadow(0 0 10px #ffd166);transition:left 1.6s cubic-bezier(.2,.8,.2,1)}
.rank{display:inline-flex;align-items:center;gap:8px;padding:6px 14px;border-radius:999px;border:1px solid #ffd16655;color:var(--yel);font-weight:800;font-size:13px;background:#ffd16612}
.lesson .wc{display:block;font-size:12px;color:var(--mut);margin-top:2px}
.lesson .wb{float:right;font-size:12px;padding:2px 8px;border-radius:999px;border:1px solid var(--line);color:var(--mut)}
.lesson .wb:hover{color:var(--acc);border-color:var(--acc)}
.std-box{display:flex;gap:16px;align-items:flex-start;flex-wrap:wrap}
.std-badge{font-weight:900;font-size:20px;padding:10px 16px;border-radius:14px;background:linear-gradient(135deg,#4054e0,#7b5cff);box-shadow:0 0 30px -8px #7b5cff;white-space:nowrap}
.wcard textarea{width:100%;min-height:96px;resize:vertical;background:#080c26;border:1px solid #3b4aa8;border-radius:14px;color:var(--txt);font:inherit;font-size:calc(18px*var(--fs,1));padding:14px;outline:none;line-height:1.6}
.wcard textarea:focus{box-shadow:0 0 0 4px #6ee7ff22;border-color:var(--acc)}
.checks{display:grid;gap:6px;margin-top:12px;font-size:14px}
.checks div{display:flex;gap:8px;align-items:flex-start}
.checks .ok{color:var(--acc)}.checks .no{color:var(--red)}.checks .bonus{color:var(--yel)}
.stars{font-size:26px;letter-spacing:4px;color:var(--yel);text-shadow:0 0 16px #ffd16699}
.stars .off{color:#ffffff22;text-shadow:none}
.wdots{display:flex;gap:6px;margin:6px 0 14px}
.wdots i{width:28px;height:6px;border-radius:4px;background:#ffffff1a}
.wdots i.on{background:var(--acc);box-shadow:0 0 10px var(--acc)}.wdots i.done{background:var(--yel)}
.logrow{border-top:1px solid #2f3b8066;padding:10px 0;font-size:14px}.logrow:first-child{border:0}
.warp-flash{position:fixed;inset:0;pointer-events:none;z-index:69;background:radial-gradient(circle at 50% 50%,#ffffffaa,#6ee7ff33 30%,transparent 70%);animation:wf .9s ease-out forwards}
@keyframes wf{from{opacity:1}to{opacity:0}}

/* ---------- bảng sự kiện vũ trụ ---------- */
.fxdock{position:fixed;left:14px;bottom:14px;z-index:60;display:flex;gap:4px;padding:5px;border-radius:999px;background:#0a0f2cb8;border:1px solid #2f3b80aa;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);opacity:.55;transition:opacity .25s}
.fxdock:hover,.fxdock:focus-within{opacity:1}
.fxdock button{all:unset;cursor:pointer;width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:17px;transition:transform .15s,background .15s}
.fxdock button:hover{background:#6ee7ff22;transform:translateY(-3px) scale(1.12)}
.fxdock button:focus-visible{outline:2px solid var(--acc)}
.fxdock .mode{border-left:1px solid #2f3b80;border-radius:0 50% 50% 0;margin-left:2px}

.lightmode{--bg:#e9ecff;--bg2:#ffffff;--card:#ffffffd9;--card2:#eef1ff;--line:#c9cff2;--txt:#141a3d;--mut:#55608f;--red2:#ffe3ee}
html:has(body.lightmode){background:#dfe4ff}
.lightmode #cosmos{opacity:.35}
.lightmode .usage,.lightmode .opt.sel,.lightmode .opt.right,.lightmode .tokens.ans .tok{background:#dfe6ff!important}
.lightmode .ex{background:#eef1ff!important}
.lightmode .typer input,.lightmode .wcard textarea{background:#fff!important;color:var(--txt)}
.lightmode header{background:#ffffffd9!important}
.lightmode .journey{background:#ffffffaa}
@media(max-width:720px){.journey .stop small{display:none}.planet{width:48px;height:48px}nav{overflow-x:auto;max-width:100%;scrollbar-width:none}nav::-webkit-scrollbar{display:none}.fxdock button{width:30px;height:30px;font-size:15px}}
@media(prefers-reduced-motion:reduce){.planet{animation:none!important}}
nav{gap:clamp(10px,1.6vw,24px)!important}#nav button{white-space:nowrap}
.brand small{white-space:nowrap}
/* rung màn hình khi va chạm mạnh (chỉ rung nền, không rung chữ) */
.lf-shake #cosmos{animation:lfshake .5s linear}
@keyframes lfshake{10%{transform:translate(-6px,3px)}30%{transform:translate(5px,-4px)}50%{transform:translate(-4px,2px)}70%{transform:translate(3px,-2px)}90%{transform:translate(-1px,1px)}}
@media(prefers-reduced-motion:reduce){.lf-shake #cosmos{animation:none}}
.fxdock{flex-wrap:wrap;max-width:calc(100vw - 28px)}
#heroes{position:fixed;inset:0;width:100vw;height:100vh;z-index:55;pointer-events:none}
.lf-shake #heroes{animation:lfshake .5s linear}

/* ---------- 🎬 bảng điều khiển hiệu ứng ---------- */
.lfdir{position:fixed;left:16px;bottom:16px;z-index:70;font-family:"Segoe UI",system-ui,sans-serif}
.lfdir-fab{all:unset;cursor:pointer;width:50px;height:50px;border-radius:50%;display:grid;place-items:center;font-size:22px;position:relative;
  background:radial-gradient(circle at 35% 30%,#2a3470,#121738);border:1px solid #3b4790;box-shadow:0 10px 30px -10px #000,0 0 0 4px #6ee7ff12;transition:transform .2s,box-shadow .2s}
.lfdir-fab:hover{transform:translateY(-2px) rotate(-6deg);box-shadow:0 12px 34px -10px #000,0 0 0 4px #6ee7ff30}
.lfdir-fab:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.lfdir-fab .dot{position:absolute;right:5px;top:5px;width:10px;height:10px;border-radius:50%;background:#5a6290;border:2px solid #121738}
.lfdir.auto .lfdir-fab .dot{background:#5ff2c4;box-shadow:0 0 10px #5ff2c4;animation:lfpulse 2s infinite}
@keyframes lfpulse{50%{box-shadow:0 0 2px #5ff2c4}}
.lfdir-panel{position:absolute;left:0;bottom:62px;width:min(340px,calc(100vw - 32px));max-height:min(80vh,640px);overflow:auto;padding:14px;border-radius:18px;
  background:linear-gradient(180deg,#141a40f2,#0c1030f5);border:1px solid #2f3b80;box-shadow:0 30px 80px -30px #000;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);
  opacity:0;transform:translateY(10px) scale(.97);transform-origin:bottom left;pointer-events:none;transition:.2s;scrollbar-width:thin}
.lfdir.open .lfdir-panel{opacity:1;transform:none;pointer-events:auto}
.lfdir-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.lfdir-head b{font-size:15px;letter-spacing:.3px;color:#eef0ff}
.lfsw{white-space:nowrap;display:inline-flex;align-items:center;gap:8px;cursor:pointer;font-size:13px;color:#cfd6ff}
.lfsw input{display:none}.lfsw em{font-style:normal;font-weight:700}
.lfsw span{width:40px;height:22px;border-radius:999px;background:#2a3263;position:relative;transition:.2s;border:1px solid #3b4790}
.lfsw span:after{content:"";position:absolute;left:2px;top:2px;width:16px;height:16px;border-radius:50%;background:#aab3e0;transition:.2s}
.lfsw input:checked+span{background:linear-gradient(135deg,#3fd3b0,#5aa8ff)}
.lfsw input:checked+span:after{left:20px;background:#fff}
.lfdir-freq{display:flex;align-items:center;gap:6px;margin-bottom:6px}
.lfdir-freq small{color:#97a0cf;margin-right:auto;font-size:12px}
.lfdir-freq button,.lfdir-foot button{all:unset;cursor:pointer;padding:5px 12px;border-radius:999px;font-size:12px;font-weight:700;color:#cfd6ff;border:1px solid #33407f;transition:.15s}
.lfdir-freq button.on{background:#5aa8ff22;border-color:#5aa8ff;color:#fff}
.lfdir-g{margin:12px 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#8d96c8;font-weight:800}
.lfdir-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}
.lfdir-grid button{all:unset;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;padding:9px 4px;border-radius:12px;background:#ffffff08;border:1px solid #ffffff10;transition:.15s;text-align:center}
.lfdir-grid button span{font-size:20px;line-height:1}
.lfdir-grid button small{font-size:10.5px;color:#b9c1ec;line-height:1.25}
.lfdir-grid button:hover{background:#6ee7ff14;border-color:#6ee7ff55;transform:translateY(-2px)}
.lfdir-grid button:focus-visible,.lfdir-foot button:focus-visible,.lfdir-freq button:focus-visible{outline:2px solid var(--acc)}
.lfdir-foot{display:flex;gap:8px;margin:10px 0 2px}
.lfdir-foot button{flex:1;text-align:center}
.lfdir-foot .stop:hover{border-color:#ff8fb3;color:#ffc2d6}
.lfdir-foot .rand:hover{border-color:#5ff2c4;color:#c8fff0}
.lightmode .lfdir-panel{background:#ffffffee;border-color:#c9cff2}
.lightmode .lfdir-head b,.lightmode .lfdir-grid button small,.lightmode .lfsw{color:#28305f}
.lightmode .lfdir-grid button{background:#eef1ff}
@media(max-width:720px){.lfdir{left:10px;bottom:10px}.lfdir-fab{width:44px;height:44px;font-size:19px}}
.lfsw span{flex:none;display:block}.lfsw em{display:inline}

````

### assets\cosmos.js
````js
/* =====================================================================
   LingoForge · COSMOS engine v3  (canvas 2D thuần, không thư viện ngoài)
   - Hành tinh dựng từng pixel trên khối cầu (texture thủ tục, tự quay,
     ngày/đêm, khí quyển, vành đai Sao Thổ, Mặt Trăng)
   - Chuột: thị sai nhiều lớp, thấu kính hấp dẫn, bụi sao, sóng xung kích,
     lóe ống kính, rê vào hành tinh hiện tên
   - Hook cho module khác (deepspace.js): COSMOS.on('back'|'front'|'step', fn),
     COSMOS.lens (danh sách thấu kính cố định, vd. hố đen)
   - Tự sửa link thư mục (../, ./, en/) thành …/index.html khi mở bằng file://
   ===================================================================== */
(function(){
  if(window.COSMOS)return;

  /* ---------- 0. Sửa đường dẫn khi chạy cục bộ (file://) ---------- */
  function fixLinks(root){
    if(location.protocol!=='file:')return;
    (root||document).querySelectorAll('a[href]').forEach(a=>{
      const h=a.getAttribute('href');
      if(!h||/^(#|[a-z]+:|\/\/)/i.test(h))return;
      const m=h.match(/^([^?#]*)([?#].*)?$/);const p=m[1],q=m[2]||'';
      if(p===''||p==='.'||p==='./')a.setAttribute('href','index.html'+q);
      else if(p.endsWith('/'))a.setAttribute('href',p+'index.html'+q);
    });
  }
  fixLinks();
  if(location.protocol==='file:')new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)fixLinks(n.parentNode||n)}))).observe(document.documentElement,{childList:true,subtree:true});

  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(x,a,b)=>x<a?a:x>b?b:x;
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};

  /* ---------- 1. Nhiễu 3D ---------- */
  const PERM=new Uint8Array(512);{const p=[...Array(256).keys()];let s=1337;for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)PERM[i]=p[i&255]}
  const h3=(x,y,z)=>PERM[(PERM[(PERM[x&255]+y)&255]+z)&255]/255;
  function noise(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),fx=x-X,fy=y-Y,fz=z-Z;
    const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),w=fz*fz*(3-2*fz);
    const a=mix(mix(h3(X,Y,Z),h3(X+1,Y,Z),u),mix(h3(X,Y+1,Z),h3(X+1,Y+1,Z),u),v);
    const b=mix(mix(h3(X,Y,Z+1),h3(X+1,Y,Z+1),u),mix(h3(X,Y+1,Z+1),h3(X+1,Y+1,Z+1),u),v);return mix(a,b,w)}
  function fbm(x,y,z,o=5){let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f,y*f,z*f);f*=2.03;a*=.5}return s/(1-Math.pow(.5,o))}

  /* ---------- 2. Texture hành tinh ---------- */
  const TW=384,TH=192;
  const lerpC=(c1,c2,t)=>[mix(c1[0],c2[0],t),mix(c1[1],c2[1],t),mix(c1[2],c2[2],t)];
  const SPEC={};
  const wrap=a=>((a+Math.PI*3)%(Math.PI*2))-Math.PI;
  const GEN={
    'Thuỷ':(x,y,z,lat)=>{const n=fbm(x*3,y*3,z*3),c=fbm(x*9+5,y*9,z*9,3);let g=.42+n*.35;
      g-=smooth(.62,.7,c)*.18;g+=smooth(.7,.74,c)*.12;return[g*255*1.02,g*240,g*222]},
    'Kim':(x,y,z,lat)=>{const w=fbm(x*2,y*6,z*2,4),n=fbm(x*3+w*2,y*9,z*3+w,5);return lerpC([214,170,96],[252,226,170],n).map(v=>v*(.92+.08*w))},
    'Trái Đất':(x,y,z,lat,i)=>{const h=fbm(x*1.9+3,y*1.9,z*1.9,6),cl=fbm(x*3.2+9,y*5,z*3.2,5);let c;
      const ice=smooth(1.17,1.27,Math.abs(lat)+(h-.5)*.35);
      if(h<.52){c=lerpC([6,28,82],[22,92,168],smooth(.3,.52,h));SPEC[i]=1}
      else{const e=smooth(.52,.72,h),dry=fbm(x*4,y*4,z*4,3);c=lerpC(lerpC([46,110,48],[150,128,72],dry),[120,100,80],e);SPEC[i]=0}
      c=lerpC(c,[240,246,255],ice);const cw=smooth(.55,.72,cl);if(cw>0)SPEC[i]=0;return lerpC(c,[250,252,255],cw*.92)},
    'Hoả':(x,y,z,lat)=>{const n=fbm(x*2.6,y*2.6,z*2.6,6),d=fbm(x*1.5+7,y*1.5,z*1.5,4);let c=lerpC([150,62,30],[222,128,76],n);
      c=lerpC(c,[92,44,30],smooth(.5,.68,d)*.7);return lerpC(c,[245,238,232],smooth(1.2,1.3,Math.abs(lat)+(n-.5)*.4))},
    'Mộc':(x,y,z,lat,_k,lon)=>{const w=fbm(x*2,y*3,z*2,5);const b=Math.sin(lat*22+(w-.5)*4.2)*.5+.5,b2=Math.sin(lat*47+w*3)*.5+.5;
      let c=lerpC([176,120,80],[238,222,196],b);c=lerpC(c,[205,160,118],b2*.35);
      const dx=wrap(lon-1.1),dy=(lat+.36)*2.4,e=dx*dx+dy*dy*4;return lerpC(c,[200,80,50],smooth(.1,.015,e))},
    'Thổ':(x,y,z,lat)=>{const w=fbm(x*2,y*3,z*2,4),b=Math.sin(lat*18+(w-.5)*2)*.5+.5;return lerpC([202,168,112],[246,226,180],b).map(v=>v*(.95+.05*w))},
    'Thiên Vương':(x,y,z,lat)=>{const b=Math.sin(lat*10+fbm(x*2,y*2,z*2,3))*.5+.5;return lerpC([150,216,226],[186,236,240],b*.6)},
    'Hải Vương':(x,y,z,lat,_k,lon)=>{const w=fbm(x*2,y*4,z*2,4),b=Math.sin(lat*14+w*3)*.5+.5;let c=lerpC([38,72,186],[78,124,230],b);
      const dx=wrap(lon+.6),dy=(lat+.3)*3,e=dx*dx+dy*dy*3;return lerpC(c,[18,30,96],smooth(.08,.01,e))},
    'Diêm Vương':(x,y,z,lat,_k,lon)=>{const n=fbm(x*3,y*3,z*3,5);let c=lerpC([120,96,80],[216,196,170],n);
      const dx=wrap(lon-.4),dy=lat+.05,e=dx*dx*.8+dy*dy*2.4;return lerpC(c,[250,240,226],smooth(.35,.12,e))},
    'Mặt Trăng':(x,y,z,lat)=>{const n=fbm(x*2.5,y*2.5,z*2.5),m=fbm(x*1.2+4,y*1.2,z*1.2,3);let g=.55+n*.3-smooth(.55,.65,m)*.2;return[g*230,g*228,g*224]},
    'Khổng Lồ Đỏ':(x,y,z,lat)=>{const n=fbm(x*2.2,y*2.2,z*2.2,5),c=fbm(x*6+3,y*6,z*6,3);const k=.55+n*.35+c*.15;return[255*Math.min(1,k*1.15),110*k,50*k*k]}
  };
  const TEX={},SPECMAP={},JOB={};
  function texOf(name,sync){if(TEX[name])return TEX[name];
    const J=JOB[name]||(JOB[name]={d:new Uint8ClampedArray(TW*TH*3),sp:new Uint8Array(TW*TH),j:0});const g=GEN[name];
    const end=sync?TH:Math.min(TH,J.j+12);
    for(;J.j<end;J.j++){const j=J.j,lat=(.5-(j+.5)/TH)*Math.PI,cl=Math.cos(lat),sl=Math.sin(lat);
      for(let i=0;i<TW;i++){const lon=(i/TW)*Math.PI*2,k=j*TW+i;SPEC[k]=0;
        const c=g(Math.cos(lon)*cl*1.6+4,Math.sin(lon)*cl*1.6+4,sl*1.6+4,lat,k,lon);
        J.d[k*3]=c[0];J.d[k*3+1]=c[1];J.d[k*3+2]=c[2];J.sp[k]=SPEC[k]?1:0}}
    if(J.j>=TH){SPECMAP[name]=J.sp;delete JOB[name];return TEX[name]=J.d}
    return null}

  /* ---------- 3. Dựng khối cầu ---------- */
  const ATM={'Trái Đất':[120,190,255,.9],'Kim':[255,226,170,.55],'Thiên Vương':[170,240,255,.6],'Hải Vương':[110,150,255,.65],'Hoả':[255,160,120,.3],'Mộc':[255,230,200,.3],'Thổ':[255,236,190,.3]};
  const GAS={'Mộc':1,'Thổ':1,'Thiên Vương':1,'Hải Vương':1,'Kim':1};
  const cache={};
  function sphereTable(r){if(cache[r])return cache[r];const D=r*2+2,a=[];
    for(let y=0;y<D;y++)for(let x=0;x<D;x++){const nx=(x+.5-r-1)/r,ny=(y+.5-r-1)/r,q=nx*nx+ny*ny;if(q>1)continue;
      const nz=Math.sqrt(1-q);a.push(y*D+x,nx,ny,nz,0,0,Math.min(1,(1-Math.sqrt(q))*r*1.2))}
    return cache[r]={D,a:new Float32Array(a)}}
  function renderSphere(cv,name,r,rot,L,tilt=0,emissive=false){
    const T=sphereTable(r),tx=texOf(name,true),sp=SPECMAP[name],D=T.D,A=T.a;
    if(cv.width!==D){cv.width=D;cv.height=D}
    const c=cv.getContext('2d'),img=c.createImageData(D,D),o=img.data;
    const ln=Math.hypot(L[0],L[1],L[2])||1,lx=L[0]/ln,ly=L[1]/ln,lz=L[2]/ln,gas=GAS[name],earth=name==='Trái Đất';
    const hx=lx,hy=ly,hz=lz+1,hl=Math.hypot(hx,hy,hz);const ct=Math.cos(tilt),st=Math.sin(tilt);
    for(let k=0;k<A.length;k+=7){const idx=A[k],nx=A[k+1],ny=A[k+2],nz=A[k+3];
      const rx=nx*ct+ny*st,ry=-nx*st+ny*ct;const lat=Math.asin(clamp(-ry,-1,1)),lon=Math.atan2(rx,nz)+rot;
      const u=((lon/(Math.PI*2))%1+1)%1,v=.5-lat/Math.PI;const ti=Math.min(TH-1,(v*TH)|0)*TW+((u*TW)|0);
      let R=tx[ti*3],G=tx[ti*3+1],B=tx[ti*3+2];
      if(emissive){const k2=.55+.45*Math.pow(nz,.6);R*=k2;G*=k2*k2;B*=k2*k2}
      else{
        const dif=nx*lx+ny*ly+nz*lz;const lit=smooth(-.08,.25,dif)*(.25+.75*Math.max(0,dif));
        const limb=gas?Math.pow(nz,.35):Math.pow(nz,.15);const k2=(.07+lit*1.05)*limb;
        R*=k2;G*=k2;B*=k2;
        if(earth){
          if(sp[ti]&&dif>0){const sh=Math.pow(Math.max(0,(nx*hx+ny*hy+nz*hz)/hl),40)*190;R+=sh;G+=sh;B+=sh*.95}
          if(dif<-.12&&!sp[ti]&&noise(u*260,v*130,1)>.78){const n=smooth(-.12,-.35,dif)*70;R+=n*1.2;G+=n*.85;B+=n*.4}}
        const at=ATM[name];if(at){const rim=Math.pow(1-nz,3)*at[3]*smooth(-.35,.3,dif);R=mix(R,at[0],rim);G=mix(G,at[1],rim);B=mix(B,at[2],rim)}}
      const p=idx*4;o[p]=R;o[p+1]=G;o[p+2]=B;o[p+3]=255*A[k+6]}
    c.putImageData(img,0,0);return cv}
  function drawRings(c,x,y,r,front,_L,alpha=1){
    const bands=[[1.24,1.52,.55],[1.52,1.95,.9],[1.95,2.02,.05],[2.02,2.3,.7],[2.34,2.42,.35]];
    c.save();c.translate(x,y);c.rotate(-.42);c.scale(1,.28);
    c.beginPath();if(front)c.rect(-r*3,0,r*6,r*3);else c.rect(-r*3,-r*3,r*6,r*3);c.clip();
    for(const[a,b,o]of bands){const g=c.createRadialGradient(0,0,a*r,0,0,b*r);
      g.addColorStop(0,`rgba(226,204,160,${o*.75*alpha})`);g.addColorStop(.5,`rgba(244,226,186,${o*alpha})`);g.addColorStop(1,`rgba(206,182,140,${o*.7*alpha})`);
      c.beginPath();c.arc(0,0,b*r,0,Math.PI*2);c.arc(0,0,a*r,0,Math.PI*2,true);c.fillStyle=g;c.fill()}
    c.restore()}
  function glowRim(c,x,y,r,name,L){const at=ATM[name];if(!at)return;const ln=Math.hypot(L[0],L[1])||1;
    const g=c.createRadialGradient(x+L[0]/ln*r*.25,y+L[1]/ln*r*.25,r*.9,x,y,r*1.5);
    g.addColorStop(0,`rgba(${at[0]},${at[1]},${at[2]},${.32*at[3]})`);g.addColorStop(1,`rgba(${at[0]},${at[1]},${at[2]},0)`);
    c.fillStyle=g;c.beginPath();c.arc(x,y,r*1.5,0,Math.PI*2);c.fill()}

  /* ---------- 4. Canvas nền ---------- */
  const cv=document.createElement('canvas');cv.id='cosmos';
  const veil=document.createElement('div');veil.className='cosmos-veil';
  document.body.prepend(veil);document.body.prepend(cv);
  const cx=cv.getContext('2d');
  let W=0,H=0,DPR=1,stars=[],neb=null,meteors=[],dust=[],waves=[],t=0,warp=0,raf=0,frame=0;
  let LOWQ=false,fts=[],lastT=0;
  let mx=0,my=0,tmx=0,tmy=0,px=-999,py=-999,spx=-999,spy=-999,pin=false,hover=-1,scrollV=0,lastScroll=0;
  const HOOK={back:[],front:[],step:[],resize:[]};
  const LENS=[]; // {x,y,R,k} – thấu kính cố định (hố đen…)
  const LAYERS=[{n:520,r:[.3,.9],p:.008,a:[.25,.7],lens:.25},{n:200,r:[.6,1.4],p:.022,a:[.4,.9],lens:.6},{n:60,r:[1.1,2.2],p:.05,a:[.6,1],lens:1}];
  const TINT=['#ffffff','#cfe8ff','#fff2d6','#d9d2ff','#ffd9e6'];
  const PL=[['Thuỷ',.16,4.2,.88,.2,0],['Kim',.23,6.5,2.25,-.08,0],['Trái Đất',.31,7.2,3.65,1,.41],['Hoả',.39,5.4,6.87,.95,.44],
    ['Mộc',.53,17,20,2.4,.05],['Thổ',.67,14,32,2.2,.47],['Thiên Vương',.8,9.5,48,1.4,1.2],['Hải Vương',.93,9.2,64,1.5,.5]];
  const OFF=PL.map(()=>document.createElement('canvas'));const ROT=PL.map(()=>Math.random()*6.28);const POS=[];

  function resize(){
    DPR=LOWQ?1:Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;
    cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);
    const k=Math.min(1.4,(W*H)/(1400*800))*(LOWQ?.55:1);
    stars=[];LAYERS.forEach((L,li)=>{for(let i=0;i<L.n*k;i++)stars.push({x:Math.random()*W,y:Math.random()*H,
      r:rnd(L.r[0],L.r[1]),a:rnd(L.a[0],L.a[1]),tw:rnd(.5,2.4),ph:Math.random()*6.28,li,c:TINT[(Math.random()*TINT.length)|0],ox:0,oy:0})});
    neb=document.createElement('canvas');neb.width=W+120;neb.height=H+120;const n=neb.getContext('2d');
    [[.15,.2,'#3b2a8a'],[.85,.15,'#0f4a7a'],[.7,.85,'#6a1f5c'],[.3,.75,'#123d6e'],[.5,.45,'#2a1a5e']].forEach(([x,y,c])=>{
      const R=Math.max(W,H)*rnd(.35,.55);const g=n.createRadialGradient(x*W+60,y*H+60,0,x*W+60,y*H+60,R);
      g.addColorStop(0,c+'66');g.addColorStop(.5,c+'22');g.addColorStop(1,c+'00');n.fillStyle=g;n.fillRect(0,0,W+120,H+120)});
    n.save();n.translate(W/2+60,H/2+60);n.rotate(-.42);
    for(let i=0;i<900;i++){const x=rnd(-W,W),y=(Math.random()+Math.random()+Math.random()-1.5)*H*.12;
      n.fillStyle=`rgba(255,255,255,${rnd(.03,.16)})`;n.fillRect(x,y,rnd(.4,1.2),rnd(.4,1.2))}
    const mg=n.createLinearGradient(0,-H*.2,0,H*.2);mg.addColorStop(0,'#ffffff00');mg.addColorStop(.5,'#b9c3ff14');mg.addColorStop(1,'#ffffff00');
    n.fillStyle=mg;n.fillRect(-W,-H*.2,W*2,H*.4);n.restore();
    HOOK.resize.forEach(f=>{try{f(W,H)}catch(e){console.warn(e)}});
    if(RM)draw();
  }
  const scaleP=()=>W<760?.75:Math.min(1.6,Math.max(1,W/1300));
  function sunPos(){const small=W<760;return{x:small?W*.5:W*.8,y:small?H*.9:H*.78,R:Math.min(W,H)*(small?.55:.44)}}

  function drawSystem(){
    const S=sunPos(),tilt=.3,cxs=S.x+mx*36,cys=S.y+my*22,sp=scaleP();
    cx.save();cx.lineWidth=1;
    PL.forEach((p,i)=>{cx.beginPath();cx.ellipse(cxs,cys,p[1]*S.R,p[1]*S.R*tilt,0,0,Math.PI*2);
      cx.strokeStyle=i===hover?'rgba(110,231,255,.55)':'rgba(150,170,255,.10)';cx.lineWidth=i===hover?1.4:1;cx.stroke()});
    cx.fillStyle='rgba(200,190,170,.35)';for(let i=0;i<160;i++){const a=i*2.39996+t*.00004,rr=(.45+((i*37)%17)/17*.05)*S.R;cx.fillRect(cxs+Math.cos(a)*rr,cys+Math.sin(a)*rr*tilt,1,1)}
    cx.restore();
    POS.length=0;const pending=PL.findIndex(p=>!TEX[p[0]]);
    PL.forEach((p,i)=>{const ang=t*.00028*(6/p[3])+i*1.7,ca=Math.cos(ang),sa=Math.sin(ang);
      POS.push({i,p,x:cxs+ca*p[1]*S.R,y:cys+sa*p[1]*S.R*tilt,z:sa,L:[-ca,-sa*tilt,-sa*Math.sqrt(1-tilt*tilt)]})});
    const draw1=o=>{const p=o.p,sc=(1+o.z*.16)*(o.i===hover?1.35:1),R=Math.max(2,Math.round(p[2]*sp));
      if(!TEX[p[0]]){if(o.i===pending)texOf(p[0]);cx.fillStyle='rgba(150,160,200,.5)';cx.beginPath();cx.arc(o.x,o.y,R*sc,0,Math.PI*2);cx.fill();o.r=R*sc;return}
      if(frame%2===0||!OFF[o.i].width)renderSphere(OFF[o.i],p[0],R,ROT[o.i],o.L,p[5]);
      const d=OFF[o.i].width*sc;
      if(p[0]==='Thổ')drawRings(cx,o.x,o.y,R*sc,false);
      cx.globalAlpha=clamp(.8+o.z*.2,0,1);cx.drawImage(OFF[o.i],o.x-d/2,o.y-d/2,d,d);cx.globalAlpha=1;
      glowRim(cx,o.x,o.y,R*sc,p[0],o.L);
      if(p[0]==='Thổ')drawRings(cx,o.x,o.y,R*sc,true);
      if(p[0]==='Trái Đất'){const ma=t*.0012,mr=R*sc*2.6;const mxp=o.x+Math.cos(ma)*mr,myp=o.y+Math.sin(ma)*mr*.35;
        cx.fillStyle=Math.sin(ma)>0?'#d8d6d0':'#8a8986';cx.beginPath();cx.arc(mxp,myp,Math.max(1.2,R*sc*.27),0,Math.PI*2);cx.fill()}
      o.r=R*sc;
      if(o.i===hover){cx.font='700 12px system-ui,Segoe UI,sans-serif';cx.fillStyle='rgba(238,240,255,.95)';cx.textAlign='center';
        cx.fillText(p[0],o.x,o.y-R*sc-12);cx.strokeStyle='rgba(110,231,255,.6)';cx.beginPath();cx.arc(o.x,o.y,R*sc+6,0,Math.PI*2);cx.stroke()}};
    POS.filter(o=>o.z<0).forEach(draw1);
    const sr=Math.min(W,H)*(W<760?.05:.04),pul=1+Math.sin(t*.002)*.03;
    const dm=Math.hypot(spx-cxs,spy-cys),near=pin?smooth(320,40,dm):0;
    const cor=cx.createRadialGradient(cxs,cys,sr*.8,cxs,cys,sr*(6+near*3)*pul);
    cor.addColorStop(0,'rgba(255,220,140,.6)');cor.addColorStop(.25,'rgba(255,160,60,.2)');cor.addColorStop(1,'rgba(255,110,40,0)');
    cx.fillStyle=cor;cx.beginPath();cx.arc(cxs,cys,sr*(6+near*3)*pul,0,Math.PI*2);cx.fill();
    cx.save();cx.translate(cxs,cys);cx.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2+t*.00012*(i%2?1:-1),l=sr*(2.2+Math.sin(t*.0013+i*2.1)*.6+near*1.4);
      const g=cx.createLinearGradient(0,0,Math.cos(a)*l,Math.sin(a)*l);g.addColorStop(0,'rgba(255,210,120,.22)');g.addColorStop(1,'rgba(255,170,80,0)');
      cx.strokeStyle=g;cx.lineWidth=sr*.18;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(a)*l,Math.sin(a)*l);cx.stroke()}
    cx.restore();
    const sg=cx.createRadialGradient(cxs,cys,0,cxs,cys,sr);sg.addColorStop(0,'#fffef2');sg.addColorStop(.55,'#ffe08a');sg.addColorStop(.88,'#ffae45');sg.addColorStop(1,'#ff7a2a');
    cx.fillStyle=sg;cx.beginPath();cx.arc(cxs,cys,sr,0,Math.PI*2);cx.fill();
    cx.save();cx.beginPath();cx.arc(cxs,cys,sr,0,Math.PI*2);cx.clip();cx.globalAlpha=.16;
    for(let i=0;i<40;i++){const a=i*2.4+t*.0003,rr=sr*Math.sqrt((i*.618)%1);cx.fillStyle=i%2?'#fff3c4':'#ff9a3c';cx.beginPath();cx.arc(cxs+Math.cos(a)*rr,cys+Math.sin(a)*rr,sr*.14,0,Math.PI*2);cx.fill()}
    cx.restore();
    POS.filter(o=>o.z>=0).forEach(draw1);
    if(pin&&!RM){const vx=spx-cxs,vy=spy-cys;cx.save();cx.globalCompositeOperation='lighter';
      [[.35,10,'rgba(110,231,255,.10)'],[.6,22,'rgba(179,157,255,.08)'],[.85,6,'rgba(255,209,102,.16)'],[1.15,34,'rgba(110,231,255,.05)']].forEach(([k,r,c])=>{
        cx.fillStyle=c;cx.beginPath();cx.arc(cxs+vx*k,cys+vy*k,r*(W<760?.6:1),0,Math.PI*2);cx.fill()});cx.restore()}
  }
  const ST=()=>({W,H,t,mx,my,px:spx,py:spy,pin,frame,RM,LOWQ,scroll:scrollY||0});
  function draw(){
    cx.clearRect(0,0,W,H);
    const bg=cx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#04051a');bg.addColorStop(1,'#080a26');cx.fillStyle=bg;cx.fillRect(0,0,W,H);
    const sy=(scrollY||0);
    cx.save();cx.translate(-60+mx*-44,-60+my*-30-sy*.03);cx.globalAlpha=.9;cx.drawImage(neb,0,0);cx.restore();
    if(pin){const g=cx.createRadialGradient(spx,spy,0,spx,spy,220);g.addColorStop(0,'rgba(120,140,255,.10)');g.addColorStop(1,'rgba(120,140,255,0)');cx.fillStyle=g;cx.fillRect(spx-220,spy-220,440,440)}
    const LR=170;
    for(const s of stars){const L=LAYERS[s.li];
      let x=(s.x-mx*W*L.p-(sy*L.p*1.4))%W,y=(s.y-my*H*L.p-sy*L.p*3-scrollV*L.p*2)%H;if(x<0)x+=W;if(y<0)y+=H;
      let tx=0,ty=0,boost=0;
      if(pin){const dx=x-spx,dy=y-spy,d=Math.hypot(dx,dy);if(d<LR&&d>.1){const f=(1-d/LR);const push=f*f*46*L.lens;tx=dx/d*push;ty=dy/d*push;boost=f*.7}}
      for(const Ln of LENS){const dx=x-Ln.x,dy=y-Ln.y,d=Math.hypot(dx,dy);if(d<Ln.R&&d>.1){const f=1-d/Ln.R;const push=f*f*Ln.k;tx+=dx/d*push;ty+=dy/d*push;boost+=f*.4}}
      for(const w of waves){const dx=x-w.x,dy=y-w.y,d=Math.hypot(dx,dy),e=Math.abs(d-w.r);if(e<60&&d>.1){const f=(1-e/60)*w.a*L.lens;tx+=dx/d*f*24;ty+=dy/d*f*24;boost+=f*.6}}
      s.ox+=(tx-s.ox)*.18;s.oy+=(ty-s.oy)*.18;x+=s.ox;y+=s.oy;
      const a=Math.min(1,s.a*(RM?1:(.65+.35*Math.sin(t*.001*s.tw+s.ph)))+boost);
      cx.globalAlpha=a;cx.fillStyle=s.c;
      if(warp>0){const dx=x-W/2,dy=y-H/2,len=warp*(.04+s.li*.05);cx.strokeStyle=s.c;cx.lineWidth=s.r;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+dx*len,y+dy*len);cx.stroke()}
      else{cx.beginPath();cx.arc(x,y,s.r*(1+boost*.6),0,Math.PI*2);cx.fill();
        if(s.li===2&&s.r>1.8){cx.globalAlpha=a*.35;cx.fillRect(x-s.r*3,y-.3,s.r*6,.6);cx.fillRect(x-.3,y-s.r*3,.6,s.r*6)}}}
    cx.globalAlpha=1;
    if(pin&&!RM){cx.strokeStyle='rgba(150,180,255,.07)';cx.lineWidth=10;cx.beginPath();cx.arc(spx,spy,34,0,Math.PI*2);cx.stroke()}
    const st=ST();
    HOOK.back.forEach(f=>{try{cx.save();f(cx,st);cx.restore()}catch(e){console.warn(e)}});
    drawSystem();
    HOOK.front.forEach(f=>{try{cx.save();f(cx,st);cx.restore()}catch(e){console.warn(e)}});
    for(const w of waves){cx.strokeStyle=`rgba(110,231,255,${w.a*.35})`;cx.lineWidth=2;cx.beginPath();cx.arc(w.x,w.y,w.r,0,Math.PI*2);cx.stroke()}
    cx.globalCompositeOperation='lighter';
    for(const d of dust){cx.globalAlpha=d.l/d.L;cx.fillStyle=d.c;cx.beginPath();cx.arc(d.x,d.y,d.s*(d.l/d.L),0,Math.PI*2);cx.fill()}
    cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
    for(const m of meteors){const tl=m.tail||14;
      const g=cx.createLinearGradient(m.x,m.y,m.x-m.vx*tl,m.y-m.vy*tl);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,m.c||'rgba(160,220,255,.6)');g.addColorStop(1,'rgba(110,231,255,0)');
      cx.strokeStyle=g;cx.lineWidth=m.w||1.6;cx.beginPath();cx.moveTo(m.x,m.y);cx.lineTo(m.x-m.vx*tl,m.y-m.vy*tl);cx.stroke();
      if(m.w>2){cx.fillStyle='#fff';cx.beginPath();cx.arc(m.x,m.y,m.w*.7,0,Math.PI*2);cx.fill()}}
  }
  function step(){t+=16;frame++;
    mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;spx+=(px-spx)*.25;spy+=(py-spy)*.25;
    const sc=scrollY||0;scrollV+=((sc-lastScroll)-scrollV)*.1;lastScroll=sc;
    PL.forEach((p,i)=>ROT[i]+=.004*p[4]*(i===hover?3:1));
    if(warp>0)warp=Math.max(0,warp-.9);
    for(const m of meteors){m.x+=m.vx;m.y+=m.vy;m.l--}meteors=meteors.filter(m=>m.l>0);
    for(const d of dust){d.x+=d.vx;d.y+=d.vy;d.vx*=.96;d.vy*=.96;d.l--}dust=dust.filter(d=>d.l>0);
    for(const w of waves){w.r+=7;w.a*=.965}waves=waves.filter(w=>w.a>.03);
    if(Math.random()<.005&&meteors.length<4)meteor1();
    const st=ST();HOOK.step.forEach(f=>{try{f(st)}catch(e){console.warn(e)}})}
  function loop(now){step();draw();
    if(!LOWQ&&lastT){fts.push(now-lastT);if(fts.length===120){const a=fts.slice(20).reduce((x,y)=>x+y,0)/100;if(a>28){LOWQ=true;resize()}}}lastT=now;
    raf=requestAnimationFrame(loop)}
  function meteor1(o){meteors.push(Object.assign({x:rnd(W*.1,W*.9),y:rnd(0,H*.4),vx:rnd(6,11)*(Math.random()<.5?-1:1),vy:rnd(2.5,5),l:rnd(40,70)},o||{}))}
  function shower(n=14){const dir=Math.random()<.5?-1:1,ox=dir>0?rnd(0,W*.4):rnd(W*.6,W);
    for(let i=0;i<n;i++)setTimeout(()=>meteor1({x:ox+rnd(-W*.2,W*.2),y:rnd(-20,H*.3),vx:dir*rnd(8,13),vy:rnd(4,6),l:rnd(50,90),w:Math.random()<.2?3:1.6,tail:Math.random()<.2?22:14,
      c:['rgba(160,220,255,.6)','rgba(180,255,200,.6)','rgba(255,200,160,.6)'][i%3]}),i*rnd(60,220))}

  /* ---------- 5. Tương tác chuột ---------- */
  let lx=0,ly=0;
  addEventListener('resize',resize);
  addEventListener('pointermove',e=>{tmx=e.clientX/W-.5;tmy=e.clientY/H-.5;px=e.clientX;py=e.clientY;
    if(!pin){spx=px;spy=py}pin=true;
    const v=Math.hypot(px-lx,py-ly);if(!RM&&v>2&&dust.length<160){const n=Math.min(4,v/8|0)+1;
      for(let i=0;i<n;i++)dust.push({x:px+rnd(-3,3),y:py+rnd(-3,3),vx:rnd(-.6,.6)-(px-lx)*.04,vy:rnd(-.6,.6)-(py-ly)*.04,s:rnd(.8,2.2),l:40,L:40,c:Math.random()<.5?'#6ee7ff':Math.random()<.5?'#ffffff':'#b39dff'})}
    lx=px;ly=py;
    let h=-1;for(const o of POS){if(o.r&&Math.hypot(px-o.x,py-o.y)<o.r+10)h=o.i}hover=h},{passive:true});
  document.addEventListener('pointerleave',()=>{pin=false;hover=-1});
  addEventListener('blur',()=>{pin=false});
  addEventListener('pointerdown',e=>{if(RM)return;waves.push({x:e.clientX,y:e.clientY,r:4,a:1});
    if(hover>=0)for(let i=0;i<24;i++){const a=i/24*Math.PI*2;dust.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*rnd(1,3),vy:Math.sin(a)*rnd(1,3),s:rnd(1,2.4),l:50,L:50,c:'#ffd166'})}},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;lastT=0}else if(!RM&&!raf)raf=requestAnimationFrame(loop)});

  /* ---------- 6. API ---------- */
  const IMG={};
  function sphere(name,size=64){
    if(!GEN[name])name='Mặt Trăng';const key=name+'|'+size;if(IMG[key])return IMG[key];
    const ringed=name==='Thổ',R=Math.round(size/(ringed?2.6:2.3)),pad=ringed?R*1.6:R*.6,c=document.createElement('canvas');
    c.width=c.height=Math.round(R*2+pad*2+4);const g=c.getContext('2d'),m=c.width/2;
    const off=renderSphere(document.createElement('canvas'),name,R,1.2,[-.55,-.45,.7],name==='Thổ'?.47:name==='Trái Đất'?.41:0);
    if(ringed)drawRings(g,m,m,R,false);
    g.drawImage(off,m-off.width/2,m-off.height/2);glowRim(g,m,m,R,name,[-.55,-.45]);
    if(ringed)drawRings(g,m,m,R,true);
    return IMG[key]=c.toDataURL('image/png')}
  window.COSMOS={
    warp(){if(RM)return;warp=60;const f=document.createElement('div');f.className='warp-flash';document.body.appendChild(f);setTimeout(()=>f.remove(),950)},
    meteor(n=3){for(let i=0;i<n;i++)meteor1()},
    shower,sphere,fixLinks,renderSphere,texOf,noise,fbm,
    burst(x,y,c='#ffd166',n=30){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=rnd(.5,4);dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:rnd(1,2.8),l:60,L:60,c})}},
    on(k,f){HOOK[k]&&HOOK[k].push(f)},
    lens:LENS,
    get state(){return ST()},
    planets:['Thuỷ','Kim','Trái Đất','Hoả','Mộc','Thổ','Thiên Vương','Hải Vương','Diêm Vương']
  };
  resize();
  if(!RM)raf=requestAnimationFrame(loop);else draw();
  document.querySelectorAll('img[data-planet]').forEach(im=>{im.src=sphere(im.dataset.planet,+im.dataset.size||96)});
})();

````

### assets\deepspace.js
````js
/* =====================================================================
   LingoForge · DEEP SPACE  (nạp SAU cosmos.js)
   Thiên thể cố định: hố đen (đĩa bồi tụ + thấu kính hấp dẫn), sao neutron/
   pulsar (chùm tia quay), sao khổng lồ đỏ, sao lùn nâu, sao chổi.
   Sự kiện: mưa sao băng · đĩa bay người ngoài hành tinh (chiếu tia hút) ·
   đại chiến phi đội không gian · robot khổng lồ đại chiến kaiju.
   Tất cả hình vẽ bằng code, phong cách tự thiết kế (không dùng tài sản có bản quyền).
   Bảng điều khiển góc trái dưới: bấm để gọi sự kiện, chế độ Đầy đủ / Yên tĩnh.
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||C.deep)return;C.deep=true;
  const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const KEY='lingoforge_fx';let MODE=localStorage.getItem(KEY)||'full';
  let W=innerWidth,H=innerHeight;
  const par=(x,y,d,s)=>[x-s.mx*W*d,y-s.my*H*d-s.scroll*d*.6];

  /* ===================== 1. HỐ ĐEN ===================== */
  const BH={parts:[],R:0,x:0,y:0,spin:1};
  const lensBH={x:0,y:0,R:0,k:0};C.lens.push(lensBH);
  function initBH(){BH.R=Math.max(14,Math.min(W,H)*.032);BH.parts=[];
    for(let i=0;i<(W<760?260:520);i++){const r=BH.R*rnd(1.6,4.6);BH.parts.push({a:Math.random()*TAU,r,v:.9/Math.sqrt(r/BH.R),s:rnd(.6,1.8),h:Math.random()})}}
  function drawBH(c,s){
    const[x,y]=par(W<760?W*.16:W*.11,W<760?H*.2:H*.3,.03,s);BH.x=x;BH.y=y;const R=BH.R;
    lensBH.x=x;lensBH.y=y;lensBH.R=R*6;lensBH.k=R*2.2;
    const near=s.pin?smooth(320,60,Math.hypot(s.px-x,s.py-y)):0;BH.spin=1+near*2.5;
    // quầng
    let g=c.createRadialGradient(x,y,R,x,y,R*7);g.addColorStop(0,'rgba(255,150,60,.16)');g.addColorStop(.4,'rgba(140,60,200,.07)');g.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,R*7,0,TAU);c.fill();
    const tilt=.26,rot=-.35;
    const drawDisk=(back)=>{c.save();c.translate(x,y);c.rotate(rot);c.globalCompositeOperation='lighter';
      for(const p of BH.parts){const sa=Math.sin(p.a);if(back?sa>0:sa<=0)continue;
        const px=Math.cos(p.a)*p.r,py=sa*p.r*tilt,dop=.55+.45*Math.cos(p.a+1.6), heat=1-(p.r/R-1.6)/3;
        const col=heat>.7?`rgba(255,240,220,${.55*dop})`:heat>.4?`rgba(255,180,90,${.5*dop})`:`rgba(255,110,60,${.38*dop})`;
        c.fillStyle=col;c.fillRect(px,py,p.s*(1+dop),p.s*.7)}
      // phần đĩa bị bẻ cong vòng qua phía trên (ảnh hấp dẫn)
      if(back){c.strokeStyle='rgba(255,190,110,.35)';c.lineWidth=R*.35;c.beginPath();c.ellipse(0,-R*.15,R*1.55,R*1.25,0,Math.PI*1.05,Math.PI*1.95);c.stroke()}
      c.restore()};
    drawDisk(true);
    // vòng photon + chân trời sự kiện
    c.strokeStyle='rgba(255,220,170,.75)';c.lineWidth=1.6;c.beginPath();c.arc(x,y,R*1.08,0,TAU);c.stroke();
    g=c.createRadialGradient(x,y,R*.6,x,y,R*1.05);g.addColorStop(0,'#000');g.addColorStop(1,'#000');c.fillStyle='#000';c.beginPath();c.arc(x,y,R,0,TAU);c.fill();
    drawDisk(false);
    if(near>.05){c.font='700 11px system-ui,Segoe UI,sans-serif';c.fillStyle=`rgba(255,210,160,${near})`;c.textAlign='center';c.fillText('Hố đen · chân trời sự kiện',x,y-R*3.4)}
  }
  function stepBH(){for(const p of BH.parts){p.a+=.012*p.v*BH.spin;if(Math.random()<.0008*BH.spin)p.r=Math.max(BH.R*1.5,p.r-BH.R*.4);if(p.r<BH.R*1.55)p.r=BH.R*rnd(3.5,4.6)}}

  /* ===================== 2. PULSAR ===================== */
  const PS={a:0,sp:1};
  function drawPulsar(c,s){
    const[x,y]=par(W*.47,H*.13,.02,s);const near=s.pin?smooth(260,40,Math.hypot(s.px-x,s.py-y)):0;PS.sp=1+near*5;
    const flash=Math.pow(Math.max(0,Math.cos(PS.a*2)),24);
    c.globalCompositeOperation='lighter';
    for(const k of[0,Math.PI]){const a=PS.a+k;c.save();c.translate(x,y);c.rotate(a);
      const L=Math.min(W,H)*(.22+near*.1);const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(170,210,255,.55)');g.addColorStop(1,'rgba(120,160,255,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(L,-L*.07);c.lineTo(L,L*.07);c.closePath();c.fill();c.restore()}
    let g=c.createRadialGradient(x,y,0,x,y,22+flash*30);g.addColorStop(0,`rgba(220,240,255,${.9})`);g.addColorStop(.2,`rgba(150,200,255,${.35+flash*.4})`);g.addColorStop(1,'rgba(120,160,255,0)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,22+flash*30,0,TAU);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,2.2,0,TAU);c.fill();
    c.globalCompositeOperation='source-over';
    if(near>.05){c.font='700 11px system-ui,Segoe UI,sans-serif';c.fillStyle=`rgba(190,220,255,${near})`;c.textAlign='center';c.fillText('Sao neutron (pulsar)',x,y-26)}
  }

  /* ===================== 3. KHỔNG LỒ ĐỎ + SAO LÙN NÂU ===================== */
  const RG={cv:document.createElement('canvas'),rot:0,ready:false,R:0};
  function drawRG(c,s){
    const R=Math.round(Math.min(W,H)*(W<760?.16:.13));if(R!==RG.R){RG.R=R;RG.ready=false}
    const[x,y]=par(W*.985,H*.04,.012,s);
    let g=c.createRadialGradient(x,y,R*.9,x,y,R*2.4);g.addColorStop(0,'rgba(255,90,40,.25)');g.addColorStop(.5,'rgba(180,40,30,.08)');g.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,R*2.4,0,TAU);c.fill();
    if(!RG.ready||s.frame%10===0){const rr=Math.min(R,s.LOWQ?60:90);C.renderSphere(RG.cv,'Khổng Lồ Đỏ',rr,RG.rot,[0,0,1],0,true);RG.ready=true}
    c.globalAlpha=.95;c.drawImage(RG.cv,x-R-1,y-R-1,R*2+2,R*2+2);c.globalAlpha=1;
    // sao lùn nâu (gần như tắt) + sao lùn đỏ
    const[bx,by]=par(W*.3,H*.09,.015,s);g=c.createRadialGradient(bx-2,by-2,0,bx,by,7);g.addColorStop(0,'#7a3a2a');g.addColorStop(1,'#1a0806');
    c.fillStyle=g;c.beginPath();c.arc(bx,by,6,0,TAU);c.fill();c.strokeStyle='rgba(160,60,40,.35)';c.lineWidth=1;c.stroke();
    const[dx,dy]=par(W*.62,H*.36,.018,s);g=c.createRadialGradient(dx,dy,0,dx,dy,14);g.addColorStop(0,'rgba(255,140,110,.95)');g.addColorStop(.25,'rgba(255,70,50,.5)');g.addColorStop(1,'rgba(255,40,30,0)');
    c.fillStyle=g;c.beginPath();c.arc(dx,dy,14,0,TAU);c.fill();
  }

  /* ===================== 4. SAO CHỔI ===================== */
  let comet=null;
  function spawnComet(){const L=Math.random()<.5;comet={x:L?-80:W+80,y:rnd(H*.05,H*.45),vx:(L?1:-1)*rnd(1.2,2),vy:rnd(.1,.5),t:0}}
  function drawComet(c){if(!comet)return;const{x,y,vx,vy}=comet;const n=Math.hypot(vx,vy),ux=-vx/n,uy=-vy/n;
    c.globalCompositeOperation='lighter';
    for(let i=0;i<3;i++){const L=[150,110,70][i],w=[10,6,3][i];const g=c.createLinearGradient(x,y,x+ux*L,y+uy*L);
      g.addColorStop(0,['rgba(150,220,255,.35)','rgba(200,240,255,.45)','rgba(255,255,255,.7)'][i]);g.addColorStop(1,'rgba(150,220,255,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(x-uy*w*.3,y+ux*w*.3);c.lineTo(x+ux*L-uy*w,y+uy*L+ux*w);c.lineTo(x+ux*L+uy*w,y+uy*L-ux*w);c.lineTo(x+uy*w*.3,y-ux*w*.3);c.fill()}
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,2.4,0,TAU);c.fill();c.globalCompositeOperation='source-over'}
  function stepComet(){if(!comet)return;comet.x+=comet.vx;comet.y+=comet.vy;if(comet.x<-200||comet.x>W+200)comet=null}

  /* ===================== 5. ĐĨA BAY ===================== */
  let ufo=null;
  function spawnUFO(){const L=Math.random()<.5;ufo={x:L?-60:W+60,y:rnd(H*.15,H*.4),vx:L?2.2:-2.2,t:0,beam:0,state:'fly',life:0,hue:0}}
  function drawUFO(c,s){if(!ufo)return;const u=ufo,x=u.x,y=u.y+Math.sin(u.t*.05)*6,sc=W<760?.75:1,tilt=clamp(u.vx*.06,-.25,.25);
    // tia hút
    if(u.beam>.02&&s.pin){const ty=Math.max(y+40,s.py),bw=(ty-y)*.35;const g=c.createLinearGradient(x,y,x,ty);
      g.addColorStop(0,`rgba(140,255,170,${.45*u.beam})`);g.addColorStop(1,`rgba(140,255,170,${.04*u.beam})`);
      c.fillStyle=g;c.beginPath();c.moveTo(x-14*sc,y+8);c.lineTo(x+14*sc,y+8);c.lineTo(s.px+bw,ty);c.lineTo(s.px-bw,ty);c.closePath();c.fill();
      c.strokeStyle=`rgba(180,255,200,${.25*u.beam})`;for(let i=0;i<4;i++){const k=((u.t*.03+i/4)%1);c.beginPath();c.ellipse(x+(s.px-x)*k,y+(ty-y)*k,14*sc+bw*k,4+bw*k*.2,0,0,TAU);c.stroke()}}
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(sc,sc);
    // vòm + người ngoài hành tinh
    let g=c.createRadialGradient(-4,-14,2,0,-8,18);g.addColorStop(0,'rgba(220,255,255,.9)');g.addColorStop(1,'rgba(110,200,255,.25)');
    c.fillStyle=g;c.beginPath();c.ellipse(0,-8,16,15,0,Math.PI,0);c.fill();
    c.fillStyle='#7dff8a';c.beginPath();c.ellipse(0,-12,6,7.5,0,0,TAU);c.fill();c.fillRect(-3,-6,6,6);
    c.fillStyle='#071';c.beginPath();c.ellipse(-2.6,-12.5,2.2,3.2,-.4,0,TAU);c.fill();c.beginPath();c.ellipse(2.6,-12.5,2.2,3.2,.4,0,TAU);c.fill();
    c.strokeStyle='#7dff8a';c.lineWidth=1;c.beginPath();c.moveTo(-3,-19);c.lineTo(-5,-24);c.moveTo(3,-19);c.lineTo(5,-24);c.stroke();
    c.fillStyle='#ff5';c.beginPath();c.arc(-5,-24,1.3,0,TAU);c.arc(5,-24,1.3,0,TAU);c.fill();
    // thân đĩa
    g=c.createLinearGradient(0,-8,0,10);g.addColorStop(0,'#e8eef8');g.addColorStop(.45,'#8d98ad');g.addColorStop(1,'#3a4256');
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,40,10,0,0,TAU);c.fill();
    c.fillStyle='#2a3042';c.beginPath();c.ellipse(0,5,22,5,0,0,TAU);c.fill();
    for(let i=0;i<8;i++){const a=i/8*TAU+u.t*.08,lx=Math.cos(a)*32,ly=Math.sin(a)*5+1;if(Math.sin(a)<-.2)continue;
      c.fillStyle=`hsl(${(u.hue+i*45)%360},100%,65%)`;c.shadowColor=c.fillStyle;c.shadowBlur=8;c.beginPath();c.arc(lx,ly,2,0,TAU);c.fill()}
    c.shadowBlur=0;c.restore()}
  function stepUFO(s){if(!ufo)return;const u=ufo;u.t++;u.hue+=3;u.life++;
    const near=s.pin&&Math.abs(s.px-u.x)<300&&s.py>u.y;
    if(u.state==='fly'){u.x+=u.vx;if(near&&u.life>60)u.state='hover';if(u.x<-120||u.x>W+120)ufo=null}
    else if(u.state==='hover'){u.x+=((s.px)-u.x)*.03;u.y+=((Math.max(H*.08,s.py-200))-u.y)*.02;u.beam=Math.min(1,u.beam+.03);
      if(u.life>60*9||!s.pin){u.state='leave';u.vx=(u.x<W/2?-1:1)*7}
      if(u.beam>.5&&Math.random()<.35)C.burst(s.px+rnd(-20,20),s.py+rnd(-5,5),'#9effb4',1)}
    else{u.beam=Math.max(0,u.beam-.05);u.x+=u.vx;u.y-=1.5;u.vx*=1.04;if(u.x<-200||u.x>W+200)ufo=null}}
  function hitUFO(x,y){if(ufo&&Math.hypot(x-ufo.x,y-ufo.y)<45){C.burst(ufo.x,ufo.y,'#7dff8a',40);ufo.state='leave';ufo.vx=(Math.random()<.5?-1:1)*9;return true}}

  /* ===================== 6. ĐẠI CHIẾN PHI ĐỘI ===================== */
  let war=null;
  function spawnWar(){const dir=Math.random()<.5?1:-1,sx=dir>0?-140:W+140,by=rnd(H*.18,H*.45);
    const ships=[];
    for(let i=0;i<3;i++)ships.push({side:'x',x:sx-dir*i*70,y:by+rnd(-60,60),ph:Math.random()*6,vx:dir*rnd(3.6,4.2),hp:2});
    for(let i=0;i<3;i++)ships.push({side:'t',x:sx-dir*(260+i*60),y:by+rnd(-70,70),ph:Math.random()*6,vx:dir*rnd(3.9,4.5),hp:1});
    war={dir,ships,shots:[],boom:[],t:0,cap:{x:dir>0?-W*.5:W*1.5,y:rnd(H*.08,H*.18),vx:dir*.9}}}
  function xWing(c,s){ // tiêm kích cánh chữ X (tự thiết kế)
    c.fillStyle='#d9dee8';c.fillRect(-s*1.1,-s*.12,s*2.2,s*.24);
    c.beginPath();c.moveTo(s*1.1,-s*.12);c.lineTo(s*1.6,0);c.lineTo(s*1.1,s*.12);c.fill();
    c.fillStyle='#c33';c.fillRect(-s*.2,-s*.12,s*.25,s*.24);
    c.fillStyle='#9aa3b5';[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(-s*.9,0);c.lineTo(-s*.2,0);c.lineTo(-s*.5,k*s*.95);c.lineTo(-s*1.05,k*s*.95);c.fill();
      c.fillStyle='#c33';c.fillRect(-s*.95,k*s*.95-(k>0?s*.1:0),s*.45,s*.1);c.fillStyle='#bfc6d4';c.fillRect(-s*.6,k*s*.95-s*.04,s*1.2,s*.08);c.fillStyle='#9aa3b5'});
    c.fillStyle='#4af';c.fillRect(-s*.15,-s*.08,s*.25,s*.16);
    c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,140,80,.9)';c.beginPath();c.arc(-s*1.15,0,s*.16,0,TAU);c.fill();c.globalCompositeOperation='source-over'}
  function tFighter(c,s){ // tiêm kích cánh lục giác (tự thiết kế)
    c.fillStyle='#596273';c.fillRect(-s*.75,-s*.06,s*1.5,s*.12);
    for(const k of[-1,1]){c.save();c.translate(k*s*.75,0);c.fillStyle='#2b313d';c.beginPath();
      for(let i=0;i<6;i++){const a=i/6*TAU+Math.PI/6;c.lineTo(Math.cos(a)*s*.22,Math.sin(a)*s*.95)}c.closePath();c.fill();
      c.strokeStyle='#7a8496';c.lineWidth=1;c.stroke();c.beginPath();c.moveTo(0,-s*.9);c.lineTo(0,s*.9);c.stroke();c.restore()}
    const g=c.createRadialGradient(-s*.1,-s*.1,1,0,0,s*.38);g.addColorStop(0,'#c3cad6');g.addColorStop(1,'#596273');
    c.fillStyle=g;c.beginPath();c.arc(0,0,s*.36,0,TAU);c.fill();
    c.fillStyle='#111a';c.beginPath();c.arc(0,0,s*.2,0,TAU);c.fill();c.strokeStyle='#8fa0b8';c.beginPath();c.moveTo(-s*.2,0);c.lineTo(s*.2,0);c.moveTo(0,-s*.2);c.lineTo(0,s*.2);c.stroke()}
  function capital(c,s){ // chiến hạm hình nêm
    c.fillStyle='#8a93a5';c.beginPath();c.moveTo(s*2,0);c.lineTo(-s*1.4,-s*.55);c.lineTo(-s*1.4,s*.35);c.closePath();c.fill();
    c.fillStyle='#6b7486';c.beginPath();c.moveTo(s*2,0);c.lineTo(-s*1.4,s*.35);c.lineTo(-s*1.4,s*.12);c.closePath();c.fill();
    c.fillStyle='#a2abbc';c.fillRect(-s*1.05,-s*.85,s*.5,s*.32);c.fillRect(-s*1.18,-s*.95,s*.76,s*.1);
    c.strokeStyle='#5d6576';c.lineWidth=1;for(let i=0;i<9;i++){c.beginPath();c.moveTo(s*(1.6-i*.33),-s*(.06+i*.055));c.lineTo(s*(1.6-i*.33),s*(.04+i*.035));c.stroke()}
    c.globalCompositeOperation='lighter';for(const yy of[-.3,0,.2]){c.fillStyle='rgba(120,170,255,.8)';c.beginPath();c.arc(-s*1.42,s*yy,s*.07,0,TAU);c.fill()}c.globalCompositeOperation='source-over'}
  function drawWar(c){if(!war)return;const sc=W<760?.6:1;
    const cp=war.cap;c.save();c.translate(cp.x,cp.y);if(war.dir<0)c.scale(-1,1);c.globalAlpha=.8;capital(c,60*sc);c.restore();
    for(const sh of war.shots){c.globalCompositeOperation='lighter';c.strokeStyle=sh.c;c.lineWidth=2.4;c.shadowColor=sh.c;c.shadowBlur=10;
      c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(sh.x-sh.vx*2.4,sh.y-sh.vy*2.4);c.stroke();c.shadowBlur=0;c.globalCompositeOperation='source-over'}
    for(const s of war.ships){if(s.hp<=0)continue;c.save();c.translate(s.x,s.y);if(war.dir<0)c.scale(-1,1);c.rotate(Math.cos(s.ph+war.t*.05)*.12);
      (s.side==='x'?xWing:tFighter)(c,18*sc);c.restore()}
    for(const b of war.boom){const k=b.t/40;c.globalCompositeOperation='lighter';const g=c.createRadialGradient(b.x,b.y,0,b.x,b.y,8+k*46);
      g.addColorStop(0,`rgba(255,255,220,${1-k})`);g.addColorStop(.3,`rgba(255,170,60,${.8*(1-k)})`);g.addColorStop(1,'rgba(255,60,20,0)');
      c.fillStyle=g;c.beginPath();c.arc(b.x,b.y,8+k*46,0,TAU);c.fill();c.strokeStyle=`rgba(255,220,160,${.6*(1-k)})`;c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,k*70,0,TAU);c.stroke();c.globalCompositeOperation='source-over'}}
  function stepWar(){if(!war)return;const w=war;w.t++;w.cap.x+=w.cap.vx;
    for(const s of w.ships){if(s.hp<=0)continue;s.x+=s.vx;s.y+=Math.sin(s.ph+w.t*.04)*1.6;
      if(Math.random()<.035){const tg=w.ships.filter(o=>o.side!==s.side&&o.hp>0);
        // tiêm kích X bắn ngược ra sau về phía kẻ đuổi, cánh lục giác bắn về phía trước
        const fwd=s.side==='t'?1:-1;if(s.side==='x'&&Math.random()<.6)continue;
        const tgt=tg.sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0];
        const vx=w.dir*fwd*14,vy=tgt?clamp((tgt.y-s.y)/Math.max(10,Math.abs(tgt.x-s.x))*14,-5,5):0;
        w.shots.push({x:s.x+w.dir*fwd*20,y:s.y,vx,vy,c:s.side==='x'?'#ff4a4a':'#4dff6a',from:s.side,l:60})}}
    for(const sh of w.shots){sh.x+=sh.vx;sh.y+=sh.vy;sh.l--;
      for(const s of w.ships){if(s.hp>0&&s.side!==sh.from&&Math.hypot(s.x-sh.x,s.y-sh.y)<16){sh.l=0;if(Math.random()<.45){s.hp--;if(s.hp<=0){w.boom.push({x:s.x,y:s.y,t:0});C.burst(s.x,s.y,'#ffb347',26)}}}}}
    w.shots=w.shots.filter(s=>s.l>0);for(const b of w.boom)b.t++;w.boom=w.boom.filter(b=>b.t<40);
    if(w.t>60*16)war=null}

  /* ===================== 7. ROBOT KHỔNG LỒ vs KAIJU ===================== */
  let kj=null;
  function spawnKaiju(){kj={t:0,dur:60*17,shake:0,fx:[],fists:[],cool:0,hit:0}}
  function seg(c,x1,y1,x2,y2,w){c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
  function drawMech(c,x,g,S,ph,punch,fire){ // robot chiến đấu (tự thiết kế)
    const sil='#0d1430',rim='#3b5aa8';c.lineCap='round';c.strokeStyle=sil;c.fillStyle=sil;
    const hip=g-S*.45,sh=g-S*.8,step=Math.sin(ph)*S*.05;
    // chân
    seg(c,x-S*.06,hip,x-S*.1+step,g-S*.22,S*.08);seg(c,x-S*.1+step,g-S*.22,x-S*.08+step,g,S*.075);
    seg(c,x+S*.06,hip,x+S*.1-step,g-S*.22,S*.08);seg(c,x+S*.1-step,g-S*.22,x+S*.12-step,g,S*.075);
    c.fillRect(x-S*.16+step,g-S*.03,S*.14,S*.03);c.fillRect(x+S*.04-step,g-S*.03,S*.14,S*.03);
    // thân
    c.beginPath();c.moveTo(x-S*.17,sh);c.lineTo(x+S*.17,sh);c.lineTo(x+S*.1,hip);c.lineTo(x-S*.1,hip);c.closePath();c.fill();
    c.fillRect(x-S*.24,sh-S*.04,S*.48,S*.08);
    // đầu + kính
    c.fillRect(x-S*.05,sh-S*.13,S*.1,S*.1);c.fillStyle='#ffd166';c.shadowColor='#ffd166';c.shadowBlur=12;c.fillRect(x-S*.04+S*.01,sh-S*.1,S*.08,S*.02);c.shadowBlur=0;
    // lò phản ứng ngực
    const pulse=.7+.3*Math.sin(ph*3)+fire;c.fillStyle=`rgba(110,210,255,${clamp(pulse,0,1)})`;c.shadowColor='#6ee7ff';c.shadowBlur=20+fire*30;
    c.beginPath();c.arc(x,sh+S*.09,S*.035*(1+fire*.6),0,TAU);c.fill();c.shadowBlur=0;
    // tay (tay phải đấm về phía kaiju)
    c.strokeStyle=sil;seg(c,x-S*.22,sh,x-S*.27,sh+S*.18,S*.07);seg(c,x-S*.27,sh+S*.18,x-S*.22,sh+S*.32,S*.075);
    const ex=x+S*.22+punch*S*.18,ey=sh+S*.1-punch*S*.04;seg(c,x+S*.22,sh,ex,ey,S*.07);
    const fx=ex+S*.08+punch*S*.22,fy=ey+S*.06-punch*S*.1;seg(c,ex,ey,fx,fy,S*.075);c.fillRect(fx-S*.04,fy-S*.04,S*.08,S*.08);
    // viền sáng
    c.strokeStyle=rim;c.lineWidth=1.2;c.globalAlpha=.6;c.beginPath();c.moveTo(x-S*.24,sh-S*.04);c.lineTo(x-S*.17,sh);c.lineTo(x-S*.1,hip);c.stroke();c.globalAlpha=1;
    return{fx,fy,cx:x,cy:sh+S*.09}}
  function drawKaijuBody(c,x,g,S,ph,hurt,roar){ // kaiju (tự thiết kế)
    const sil='#160d26',glow=`rgba(90,240,255,${.55+.45*Math.sin(ph*2)})`;c.fillStyle=sil;c.strokeStyle=sil;c.lineCap='round';
    const bob=Math.sin(ph)*S*.015,rx=hurt*S*.08;x+=rx;
    // đuôi
    c.lineWidth=S*.09;c.beginPath();c.moveTo(x+S*.15,g-S*.25);c.quadraticCurveTo(x+S*.45,g-S*.05,x+S*.62,g-S*.08+Math.sin(ph*1.5)*S*.04);c.stroke();
    c.lineWidth=S*.04;c.beginPath();c.moveTo(x+S*.55,g-S*.07);c.lineTo(x+S*.72,g-S*.1+Math.sin(ph*1.5)*S*.05);c.stroke();
    // chân
    c.lineWidth=S*.12;seg(c,x-S*.05,g-S*.25,x-S*.1,g-S*.02,S*.12);seg(c,x+S*.12,g-S*.25,x+S*.14,g-S*.02,S*.12);
    // thân
    c.beginPath();c.ellipse(x+S*.03,g-S*.42+bob,S*.2,S*.25,-.25,0,TAU);c.fill();
    // đầu + hàm
    const hx=x-S*.18,hy=g-S*.62+bob-roar*S*.03;c.beginPath();c.ellipse(hx,hy,S*.13,S*.08,-.3+roar*-.2,0,TAU);c.fill();
    c.beginPath();c.moveTo(hx-S*.02,hy+S*.02);c.lineTo(hx-S*.2,hy+S*.03+roar*S*.06);c.lineTo(hx-S*.02,hy+S*.07+roar*S*.05);c.fill();
    c.beginPath();c.moveTo(hx,hy-S*.03);c.lineTo(hx-S*.21,hy-S*.01);c.lineTo(hx,hy+S*.03);c.fill();
    // mắt
    c.fillStyle='#ff3b3b';c.shadowColor='#ff3b3b';c.shadowBlur=10;c.beginPath();c.arc(hx-S*.06,hy-S*.02,S*.012,0,TAU);c.fill();c.shadowBlur=0;
    // tay
    c.strokeStyle=sil;seg(c,x-S*.1,g-S*.5+bob,x-S*.26,g-S*.42,S*.06);seg(c,x-S*.26,g-S*.42,x-S*.3,g-S*.32,S*.05);
    // gai lưng phát sáng
    c.fillStyle=glow;c.shadowColor='#5af0ff';c.shadowBlur=14;
    for(let i=0;i<7;i++){const k=i/6,bx=x-S*.12+k*S*.4,by=g-S*.66+k*S*.32+bob;const h=S*(.09-k*.04);
      c.beginPath();c.moveTo(bx-S*.025,by);c.lineTo(bx+S*.01,by-h);c.lineTo(bx+S*.035,by+S*.01);c.fill()}
    c.shadowBlur=0;
    return{mx:hx-S*.2,my:hy+S*.03,x}}
  function drawKaiju(c,s){if(!kj)return;const T=kj.t/kj.dur,wide=W>=1100,S=wide?Math.min(H*.56,W*.2):Math.min(H*.36,W*.32),fade=smooth(0,.06,T)*(1-smooth(.92,1,T));
    const sh=kj.shake>0?rnd(-1,1)*kj.shake:0;c.globalAlpha=fade;c.translate(sh,sh*.5);
    // đường chân trời mặt trăng
    let gr=c.createLinearGradient(0,H-S*.25,0,H);gr.addColorStop(0,'rgba(40,50,110,0)');gr.addColorStop(1,'rgba(40,50,110,.35)');c.fillStyle=gr;c.fillRect(0,H-S*.25,W,S*.25);
    c.fillStyle='#0a0f24';c.beginPath();c.moveTo(0,H);c.lineTo(0,H-S*.04);c.quadraticCurveTo(W*.5,H-S*.12,W,H-S*.04);c.lineTo(W,H);c.fill();
    c.strokeStyle='rgba(120,160,255,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(0,H-S*.04);c.quadraticCurveTo(W*.5,H-S*.12,W,H-S*.04);c.stroke();
    const meet=smooth(.04,.2,T);let mx,kx;
    if(wide){mx=W*.02+meet*W*.06;kx=W*.98-meet*W*.06}   // màn rộng: đứng hai mép, đánh tầm xa
    else{const base=W*.5,gap=S*.5;mx=base-gap*1.6+meet*gap*.75;kx=base+gap*1.6-meet*gap*.75}
    const ph=kj.t*.08;
    const pc=T>.24&&T<.5?Math.max(0,Math.sin((T-.24)*60)):0;            // đấm / phóng nắm đấm tên lửa
    const roar=T>.5&&T<.66?smooth(.5,.54,T):0;                           // kaiju gầm + phun tia
    const fire=T>.68&&T<.8?smooth(.68,.72,T):0;                          // robot bắn plasma
    const hurt=(!wide&&pc>.85?1:0)+(T>.72&&T<.82?smooth(.72,.74,T)*2:0)+(kj.hit>0?1:0);
    const gy=H-S*.07;
    c.shadowColor='#3b5aa8';c.shadowBlur=18;
    const M=drawMech(c,mx,gy,S,ph*(meet<1?1:.3),wide?Math.min(pc,.5):pc,fire);
    c.shadowColor='#7b3bd8';
    const K=drawKaijuBody(c,kx,gy,S,ph,hurt*.6,roar);c.shadowBlur=0;
    c.globalCompositeOperation='lighter';
    // nắm đấm tên lửa (màn rộng)
    if(wide&&pc>.9&&!kj.cool){kj.fists.push({x:M.fx,y:M.fy,tx:K.x-S*.05,ty:gy-S*.45,k:0});kj.cool=40}
    for(const f of kj.fists){const x=f.x+(f.tx-f.x)*f.k,y=f.y+(f.ty-f.y)*f.k-Math.sin(f.k*Math.PI)*S*.15;
      c.fillStyle='#1a2448';c.fillRect(x-S*.035,y-S*.035,S*.07,S*.07);
      const g=c.createLinearGradient(x,y,x-(f.tx-f.x)*.08,y);g.addColorStop(0,'rgba(255,200,90,.95)');g.addColorStop(1,'rgba(255,90,30,0)');
      c.strokeStyle=g;c.lineWidth=S*.04;c.beginPath();c.moveTo(x-S*.035,y);c.lineTo(x-(f.tx-f.x)*.08,y);c.stroke();
      if(f.k>=1&&!f.done){f.done=1;kj.fx.push({x:f.tx,y:f.ty,t:0});kj.shake=8;kj.hit=12}}
    if(roar>0){const g=c.createLinearGradient(K.mx,K.my,M.cx,M.cy);g.addColorStop(0,'rgba(120,250,255,.95)');g.addColorStop(1,'rgba(60,160,255,.2)');
      c.strokeStyle=g;c.lineWidth=S*.05*roar*(1+.2*Math.sin(kj.t));c.shadowColor='#5af0ff';c.shadowBlur=30;c.beginPath();c.moveTo(K.mx,K.my);c.lineTo(M.cx+S*.18,M.cy-S*.05);c.stroke();c.shadowBlur=0;
      c.strokeStyle='rgba(150,230,255,.5)';c.lineWidth=2;c.beginPath();c.arc(M.cx+S*.12,M.cy-S*.05,S*.18,-1.2,1.2);c.stroke()} // khiên năng lượng
    if(fire>0){c.strokeStyle='rgba(255,220,120,.95)';c.lineWidth=S*.035*fire;c.shadowColor='#ffd166';c.shadowBlur=30;
      c.beginPath();c.moveTo(M.cx,M.cy);c.lineTo(K.x-S*.02,gy-S*.42);c.stroke();c.shadowBlur=0}
    if(!wide&&pc>.85&&kj.t%6===0){kj.fx.push({x:M.fx,y:M.fy,t:0});kj.shake=6}
    if(fire>.9&&kj.t%5===0){kj.fx.push({x:K.x-S*.02+rnd(-20,20),y:gy-S*.42+rnd(-20,20),t:0});kj.shake=10}
    for(const f of kj.fx){const k=f.t/30;const g=c.createRadialGradient(f.x,f.y,0,f.x,f.y,S*.12*(.3+k));g.addColorStop(0,`rgba(255,250,220,${1-k})`);g.addColorStop(.4,`rgba(255,160,60,${.7*(1-k)})`);g.addColorStop(1,'rgba(255,80,20,0)');
      c.fillStyle=g;c.beginPath();c.arc(f.x,f.y,S*.12*(.3+k),0,TAU);c.fill()}
    c.globalCompositeOperation='source-over';c.globalAlpha=1}
  function stepKaiju(){if(!kj)return;kj.t++;if(kj.cool>0)kj.cool--;if(kj.hit>0)kj.hit--;for(const f of kj.fists)f.k=Math.min(1,f.k+.022);kj.fists=kj.fists.filter(f=>!f.done||f.k<1&&0);kj.shake*=.85;for(const f of kj.fx)f.t++;kj.fx=kj.fx.filter(f=>f.t<30);if(kj.t>kj.dur)kj=null}

  /* ===================== 8. GẮN VÀO ENGINE ===================== */
  C.on('resize',(w,h)=>{W=w;H=h;initBH()});initBH();
  C.on('back',(c,s)=>{drawRG(c,s);drawPulsar(c,s);drawBH(c,s);drawComet(c)});
  C.on('front',(c,s)=>{drawWar(c);drawKaiju(c,s);drawUFO(c,s)});
  let next=60*8;
  C.on('step',s=>{PS.a+=.03*PS.sp;RG.rot+=.0015;stepBH();stepComet();stepUFO(s);stepWar();stepKaiju();
    if(s.RM||C.director||MODE!=='full')return;
    if(--next<=0){next=60*rnd(28,55);const r=Math.random();
      if(r<.3)spawnUFO();else if(r<.5)C.shower(16);else if(r<.65&&!war)spawnWar();else if(r<.75&&!kj)spawnKaiju();else spawnComet()}});
  addEventListener('pointerdown',e=>hitUFO(e.clientX,e.clientY),{passive:true});

  /* ===================== 9. BẢNG ĐIỀU KHIỂN ===================== */
  const dock=document.createElement('div');dock.className='fxdock';dock.setAttribute('role','toolbar');dock.setAttribute('aria-label','Sự kiện vũ trụ');
  const B=[['☄️','Mưa sao băng',()=>C.shower(18)],['🛸','Đĩa bay',()=>spawnUFO()],['⚔️','Đại chiến không gian',()=>{if(!war)spawnWar()}],
    ['🦖','Robot vs Kaiju',()=>{if(!kj)spawnKaiju()}],['🌠','Sao chổi',()=>spawnComet()]];
  dock.innerHTML=B.map((b,i)=>`<button data-i="${i}" title="${b[1]}">${b[0]}</button>`).join('')+`<button data-m title="Tự động sự kiện: bật/tắt" class="mode">${MODE==='full'?'✨':'🌙'}</button>`;
  dock.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-m')){MODE=MODE==='full'?'calm':'full';localStorage.setItem(KEY,MODE);b.textContent=MODE==='full'?'✨':'🌙';b.title=MODE==='full'?'Tự động sự kiện: BẬT':'Tự động sự kiện: TẮT (yên tĩnh để học)';return}
    B[+b.dataset.i][2]()});
  document.body.appendChild(dock);
  if(MODE==='full'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(()=>{if(!C.director)spawnUFO()},5000);
  Object.assign(C,{ufo:spawnUFO,war:()=>{if(!war)spawnWar()},kaiju:()=>{if(!kj)spawnKaiju()},comet:spawnComet,deepBusy:()=>!!(war||kj||ufo),deepStop(){ufo=null;war=null;kj=null;comet=null}});
})();

````

### assets\director.js
````js
/* =====================================================================
   LingoForge · DIRECTOR  (nạp CUỐI, sau cosmos/deepspace/heroes/anime)
   - Hiệu ứng không khí mới: 🌌 cực quang · 💥 siêu tân tinh · ✳️ chòm sao · 🌸 mưa hoa anh đào
   - Bảng điều khiển 🎬 thay cho dãy nút cũ:
       • Công tắc NGẪU NHIÊN bật/tắt (lưu lại cho lần sau)
       • Tần suất: Ít / Vừa / Nhiều
       • Bấm chạy từng hiệu ứng · ⏹ Dừng tất cả
   - Chỉ 1 cảnh lớn (anime / đại chiến / kaiju) chạy một lúc để không rối mắt
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||C.director)return;C.director=true;
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=innerWidth,H=innerHeight;C.on('resize',(w,h)=>{W=w;H=h});
  const AMB=[];const ambBusy=k=>AMB.some(a=>a.k===k);

  /* ---------- 🌌 Cực quang ---------- */
  function aurora(){AMB.push({k:'aurora',t:0,dur:60*22,draw(c){const t=this.t,a=sm(0,120,t)*(1-sm(this.dur-150,this.dur,t));
    c.globalCompositeOperation='lighter';
    const bands=[['rgba(90,240,190,','rgba(70,160,255,'],['rgba(150,120,255,','rgba(90,240,190,'],['rgba(70,200,255,','rgba(200,120,255,']];
    bands.forEach((b,i)=>{const y0=H*(.1+i*.07),amp=H*.05;
      for(let x=0;x<=W;x+=6){const y=y0+Math.sin(x*.004+t*.01+i)*amp+Math.sin(x*.011-t*.007)*amp*.4,h=H*(.16+.06*Math.sin(x*.006+t*.02+i));
        const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,b[0]+'0)');g.addColorStop(.3,b[0]+(.16*a)+')');g.addColorStop(1,b[1]+'0)');
        c.fillStyle=g;c.fillRect(x,y,6,h)}});
    c.globalCompositeOperation='source-over'}})}

  /* ---------- 💥 Siêu tân tinh ---------- */
  function supernova(){const x=rnd(W*.2,W*.8),y=rnd(H*.12,H*.45),hue=[190,280,20,330][(Math.random()*4)|0];
    const shards=[...Array(80)].map(()=>({a:rnd(0,TAU),v:rnd(.4,1),s:rnd(.6,1.8)}));
    AMB.push({k:'nova',t:0,dur:60*9,draw(c){const t=this.t,swell=sm(0,90,t),boom=sm(90,110,t),k=sm(100,this.dur,t),fade=1-sm(this.dur*.6,this.dur,t);
      c.globalCompositeOperation='lighter';
      if(t<110){const r=4+swell*10+Math.sin(t*.5)*swell*2;const g=c.createRadialGradient(x,y,0,x,y,r*4);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,`hsla(${hue},90%,70%,.5)`);g.addColorStop(1,`hsla(${hue},90%,60%,0)`);c.fillStyle=g;c.beginPath();c.arc(x,y,r*4,0,TAU);c.fill()}
      if(t>=95&&t<160){const f=1-sm(95,160,t);c.fillStyle=`rgba(255,255,255,${.25*f})`;c.fillRect(0,0,W,H)}
      if(boom>0){const R=k*Math.min(W,H)*.45;
        for(let i=0;i<3;i++){const rr=R*(1-i*.18);const g=c.createRadialGradient(x,y,rr*.7,x,y,rr);g.addColorStop(0,`hsla(${hue+i*40},80%,60%,0)`);g.addColorStop(.8,`hsla(${hue+i*40},85%,65%,${.22*fade})`);g.addColorStop(1,`hsla(${hue+i*40},85%,65%,0)`);
          c.fillStyle=g;c.beginPath();c.arc(x,y,rr,0,TAU);c.fill()}
        for(const s of shards){const d=R*s.v;c.fillStyle=`hsla(${hue+s.v*60},90%,80%,${.8*fade})`;c.beginPath();c.arc(x+Math.cos(s.a)*d,y+Math.sin(s.a)*d,s.s,0,TAU);c.fill()}
        const core=c.createRadialGradient(x,y,0,x,y,14);core.addColorStop(0,`rgba(220,240,255,${.9*fade})`);core.addColorStop(1,'rgba(150,200,255,0)');c.fillStyle=core;c.beginPath();c.arc(x,y,14,0,TAU);c.fill()}
      c.globalCompositeOperation='source-over'}})}

  /* ---------- ✳️ Chòm sao ---------- */
  const CONS=[['Bắc Đẩu',[[0,.2],[.18,.22],[.33,.3],[.47,.38],[.55,.6],[.8,.62],[.85,.38]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]],
    ['Lạp Hộ',[[.1,0],[.7,.05],[.3,.45],[.42,.48],[.54,.5],[.15,.95],[.8,.9],[.4,.15]],[[0,7],[7,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]]],
    ['Thiên Hậu',[[0,.3],[.25,.7],[.5,.35],[.75,.75],[1,.4]],[[0,1],[1,2],[2,3],[3,4]]],
    ['Thiên Nga',[[.5,0],[.5,.35],[.5,.75],[.5,1],[.05,.3],[.95,.45]],[[0,1],[1,2],[2,3],[4,1],[1,5]]]];
  function constellation(){const[n,pts,ln]=CONS[(Math.random()*CONS.length)|0],S=Math.min(W,H)*rnd(.22,.3),ox=rnd(W*.08,W*.92-S),oy=rnd(H*.08,H*.6-S*.6);
    AMB.push({k:'cons',t:0,dur:60*10,draw(c){const t=this.t,a=sm(0,60,t)*(1-sm(this.dur-90,this.dur,t));
      const P=pts.map(([x,y])=>[ox+x*S,oy+y*S*.7]);
      c.strokeStyle=`rgba(170,200,255,${.45*a})`;c.lineWidth=1.2;c.setLineDash([4,5]);
      ln.forEach(([i,j],k)=>{const p=sm(30+k*14,70+k*14,t);if(p<=0)return;c.beginPath();c.moveTo(P[i][0],P[i][1]);c.lineTo(P[i][0]+(P[j][0]-P[i][0])*p,P[i][1]+(P[j][1]-P[i][1])*p);c.stroke()});c.setLineDash([]);
      c.globalCompositeOperation='lighter';P.forEach(([x,y],i)=>{const r=2.2+Math.sin(t*.08+i)*.7;const g=c.createRadialGradient(x,y,0,x,y,r*5);g.addColorStop(0,`rgba(255,255,255,${a})`);g.addColorStop(.3,`rgba(180,210,255,${.5*a})`);g.addColorStop(1,'rgba(150,180,255,0)');c.fillStyle=g;c.beginPath();c.arc(x,y,r*5,0,TAU);c.fill()});
      c.globalCompositeOperation='source-over';
      c.font='600 12px "Segoe UI",system-ui,sans-serif';c.fillStyle=`rgba(200,215,255,${.85*a})`;c.textAlign='left';c.fillText('✦ Chòm '+n,ox,oy-10)}})}

  /* ---------- 🌸 Mưa hoa anh đào ---------- */
  function sakura(){const P=[...Array(W<760?40:80)].map(()=>({x:rnd(0,W),y:rnd(-H*.3,H),vx:rnd(.3,1.2),vy:rnd(.6,1.4),r:rnd(4,8),a:rnd(0,TAU),sp:rnd(-.05,.05),w:rnd(0,TAU)}));
    AMB.push({k:'sakura',t:0,dur:60*16,draw(c){const t=this.t,a=sm(0,60,t)*(1-sm(this.dur-120,this.dur,t));
      for(const p of P){p.x+=p.vx+Math.sin(t*.02+p.w)*.5;p.y+=p.vy;p.a+=p.sp;if(p.y>H+20){p.y=-20;p.x=rnd(0,W)}
        c.save();c.translate(p.x,p.y);c.rotate(p.a);c.scale(1,.6+.4*Math.sin(t*.05+p.w));c.globalAlpha=a*.9;
        const g=c.createLinearGradient(-p.r,0,p.r,0);g.addColorStop(0,'#ffd6e6');g.addColorStop(1,'#f59bbd');c.fillStyle=g;
        c.beginPath();c.moveTo(0,-p.r);c.quadraticCurveTo(p.r,-p.r*.3,0,p.r);c.quadraticCurveTo(-p.r,-p.r*.3,0,-p.r);c.fill();c.restore()}
      c.globalAlpha=1}})}

  C.on('front',(c)=>{for(const a of AMB){c.save();try{a.draw(c)}catch(e){console.warn(e)}c.restore()}});
  C.on('step',()=>{for(const a of AMB)a.t++;for(let i=AMB.length-1;i>=0;i--)if(AMB[i].t>AMB[i].dur)AMB.splice(i,1)});

  /* ---------- danh mục hiệu ứng ---------- */
  const once=(k,f)=>()=>{if(!ambBusy(k))f()};
  const FX=[
    {g:'Vũ trụ',ic:'☄️',n:'Mưa sao băng',big:0,run:()=>C.shower(18)},
    {g:'Vũ trụ',ic:'🌠',n:'Sao chổi',big:0,run:()=>C.comet()},
    {g:'Vũ trụ',ic:'🌌',n:'Cực quang',big:0,run:once('aurora',aurora)},
    {g:'Vũ trụ',ic:'💥',n:'Siêu tân tinh',big:0,run:once('nova',supernova)},
    {g:'Vũ trụ',ic:'✳️',n:'Chòm sao',big:0,run:once('cons',constellation)},
    {g:'Vũ trụ',ic:'🌸',n:'Hoa anh đào',big:0,run:once('sakura',sakura)},
    {g:'Vũ trụ',ic:'🛸',n:'Đĩa bay',big:1,run:()=>C.ufo()},
    {g:'Vũ trụ',ic:'⚔️',n:'Đại chiến không gian',big:1,run:()=>C.war()},
    {g:'Vũ trụ',ic:'🦖',n:'Robot vs Kaiju',big:1,run:()=>C.kaiju()},
    {g:'Anime',ic:'👊',n:'Anh hùng một đấm',big:1,run:()=>C.hero('bald')},
    {g:'Anime',ic:'🌀',n:'Pháp sư bịt mắt',big:1,run:()=>C.hero('gojo')},
    {g:'Anime',ic:'⚡',n:'Chiến binh xả chưởng',big:1,run:()=>C.hero('goku')},
    {g:'Anime',ic:'🚂',n:'Chuyến tàu Ngân Hà',big:1,run:()=>C.hero('train')},
    {g:'Anime',ic:'🍥',n:'Ninja · Loa Toàn Hoàn',big:1,run:()=>C.anime&&C.anime('ninja')},
    {g:'Anime',ic:'🦾',n:'Quái vật số 8',big:1,run:()=>C.anime&&C.anime('kaiju8')},
    {g:'Anime',ic:'🌊',n:'Thủy Hô Hấp',big:1,run:()=>C.anime&&C.anime('water')},
    {g:'Anime',ic:'👒',n:'Tay cao su',big:1,run:()=>C.anime&&C.anime('rubber')}];
  const bigBusy=()=>(C.stage&&C.stage.list.length>0)||(C.deepBusy&&C.deepBusy());
  function stopAll(){try{C.stage&&C.stage.clear()}catch(e){}try{C.deepStop&&C.deepStop()}catch(e){}AMB.length=0}

  /* ---------- trạng thái + lịch ngẫu nhiên ---------- */
  const KEY='lingoforge_director';
  const st=Object.assign({on:true,freq:'mid'},JSON.parse(localStorage.getItem(KEY)||'{}'));
  const save=()=>localStorage.setItem(KEY,JSON.stringify(st));
  const GAP={low:[45,75],mid:[18,32],high:[7,13]};
  let next=60*6,last=-1;
  C.on('step',s=>{if(s.RM||!st.on)return;if(--next>0)return;
    const g=GAP[st.freq]||GAP.mid;next=60*rnd(g[0],g[1]);
    const pool=FX.map((f,i)=>i).filter(i=>i!==last&&!(FX[i].big&&bigBusy()));if(!pool.length)return;
    last=pool[(Math.random()*pool.length)|0];FX[last].run()});

  /* ---------- bảng điều khiển ---------- */
  document.querySelectorAll('.fxdock').forEach(d=>d.remove());
  const el=document.createElement('div');el.className='lfdir';
  const groups=[...new Set(FX.map(f=>f.g))];
  el.innerHTML=`<button class="lfdir-fab" aria-expanded="false" title="Hiệu ứng vũ trụ"><span>🎬</span><i class="dot"></i></button>
   <div class="lfdir-panel" role="dialog" aria-label="Bảng hiệu ứng">
    <div class="lfdir-head"><b>Hiệu ứng</b>
     <label class="lfsw" title="Tự chạy hiệu ứng ngẫu nhiên"><input type="checkbox" ${st.on?'checked':''}><span></span><em>Ngẫu nhiên</em></label></div>
    <div class="lfdir-freq"><small>Tần suất</small>${[['low','Ít'],['mid','Vừa'],['high','Nhiều']].map(([k,n])=>`<button data-f="${k}" class="${st.freq===k?'on':''}">${n}</button>`).join('')}</div>
    <div class="lfdir-foot"><button class="stop">⏹ Dừng tất cả</button><button class="rand">🎲 Chạy thử 1 cái</button></div>
    ${groups.map(g=>`<div class="lfdir-g">${g}</div><div class="lfdir-grid">${FX.map((f,i)=>f.g===g?`<button data-i="${i}" title="${f.n}"><span>${f.ic}</span><small>${f.n}</small></button>`:'').join('')}</div>`).join('')}
   </div>`;
  document.body.appendChild(el);
  const fab=el.querySelector('.lfdir-fab'),sw=el.querySelector('.lfsw input');
  const sync=()=>{el.classList.toggle('auto',st.on);fab.title=st.on?'Hiệu ứng: NGẪU NHIÊN đang BẬT':'Hiệu ứng: ngẫu nhiên đang TẮT'};sync();
  fab.onclick=()=>{const o=el.classList.toggle('open');fab.setAttribute('aria-expanded',o)};
  sw.onchange=()=>{st.on=sw.checked;save();sync();if(st.on)next=60*2};
  el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{st.freq=b.dataset.f;save();el.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));next=Math.min(next,60*3)});
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const f=FX[+b.dataset.i];if(f.big&&bigBusy())stopAll();f.run()});
  el.querySelector('.stop').onclick=stopAll;
  el.querySelector('.rand').onclick=()=>{next=0};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')el.classList.remove('open')});
  document.addEventListener('pointerdown',e=>{if(!el.contains(e.target))el.classList.remove('open')});
  if(RM){st.on=false;sync()}
  Object.assign(C,{fxList:FX,fxStop:stopAll,fxAuto:v=>{st.on=!!v;sw.checked=st.on;save();sync()}});
})();

````

### assets\heroes.js
````js
/* =====================================================================
   LingoForge · HEROES  (nạp SAU cosmos.js + deepspace.js)
   4 sự kiện "fan-art" vẽ bằng code, phong cách chibi tự thiết kế:
   👊 Anh hùng đầu trọc  – bay tới, MỘT ĐẤM phá nát thiên thạch khổng lồ
   🌀 Pháp sư bịt mắt   – cầu Xanh (hút) + cầu Đỏ (đẩy) → hợp nhất thành cầu Tím xuyên màn hình
   ⚡ Chiến binh tóc vàng – gom chưởng xanh rồi xả luồng năng lượng khổng lồ
   🚂 Chuyến tàu Ngân Hà – mèo máy xanh và nhóm bạn đi tàu tốc hành dọc dải ngân hà
   Không dùng ảnh, logo hay tên thương mại; chỉ là hình vẽ tri ân phi thương mại.
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||C.heroes)return;C.heroes=true;
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=innerWidth,H=innerHeight;C.on('resize',(w,h)=>{W=w;H=h});
  const EV=[];                      // sự kiện đang chạy
  const busy=k=>EV.some(e=>e.k===k);
  function label(c,txt,x,y,size,col,a=1){if(a<=0.01)return;size=Math.min(size,34);c.save();c.globalAlpha=a;
    c.font=`italic 800 ${size}px "Segoe UI",system-ui,sans-serif`;c.textAlign='center';c.lineJoin='round';
    const w=c.measureText(txt).width;x=clamp(x,w/2+12,W-w/2-12);
    c.lineWidth=Math.max(3,size*.16);c.strokeStyle='rgba(12,10,32,.88)';c.strokeText(txt,x,y);
    const g=c.createLinearGradient(0,y-size,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(1,col);
    c.fillStyle=g;c.shadowColor=col;c.shadowBlur=8;c.fillText(txt,x,y);c.restore()}
  function glow(c,x,y,r,stops){const g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(([o,col])=>g.addColorStop(o,col));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  function face(c,x,y,r,skin='#ffd9b0'){const g=c.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);g.addColorStop(0,'#fff3e4');g.addColorStop(.5,skin);g.addColorStop(1,'#d9a57a');
    c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  function eyes(c,x,y,r,dx=0){c.fillStyle='#1b1b2a';c.beginPath();c.arc(x-r*.35+dx,y,r*.09,0,TAU);c.arc(x+r*.35+dx,y,r*.09,0,TAU);c.fill()}
  function limb(c,x1,y1,x2,y2,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
  function ball(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}

  /* =============== 1. ANH HÙNG ĐẦU TRỌC · MỘT ĐẤM =============== */
  function heroBald(c,x,y,S,t,punch){ // gốc toạ độ = giữa thân
    const wave=Math.sin(t*.25);
    // áo choàng trắng bay
    c.fillStyle='#f4f6ff';c.beginPath();c.moveTo(x-S*.14,y-S*.16);c.quadraticCurveTo(x-S*.55,y-S*.05+wave*S*.05,x-S*.62,y+S*.28+wave*S*.08);
    c.quadraticCurveTo(x-S*.3,y+S*.2,x-S*.08,y+S*.16);c.closePath();c.fill();
    c.strokeStyle='#c9d0ea';c.lineWidth=1.5;c.stroke();
    // chân + ủng đỏ
    limb(c,x-S*.06,y+S*.14,x-S*.16,y+S*.36,S*.09,'#ffd23f');limb(c,x+S*.06,y+S*.14,x+S*.02,y+S*.38,S*.09,'#ffd23f');
    ball(c,x-S*.17,y+S*.39,S*.06,'#e23b3b');ball(c,x+S*.02,y+S*.41,S*.06,'#e23b3b');
    // thân bộ đồ vàng + thắt lưng
    c.fillStyle='#ffd23f';c.beginPath();c.roundRect(x-S*.14,y-S*.18,S*.28,S*.34,S*.08);c.fill();
    c.fillStyle='#22222e';c.fillRect(x-S*.14,y+S*.06,S*.28,S*.04);ball(c,x,y+S*.08,S*.025,'#ffd23f');
    // tay trái
    limb(c,x-S*.13,y-S*.13,x-S*.22,y+S*.02,S*.08,'#ffd23f');ball(c,x-S*.23,y+S*.05,S*.055,'#e23b3b');
    // tay phải đấm
    const fx=x+S*.2+punch*S*.55,fy=y-S*.08-punch*S*.04;
    limb(c,x+S*.13,y-S*.13,fx-S*.04,fy,S*.08,'#ffd23f');ball(c,fx,fy,S*.07*(1+punch*.25),'#e23b3b');
    // đầu trọc bóng loáng
    const hx=x+S*.01,hy=y-S*.32;face(c,hx,hy,S*.15);
    c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(hx-S*.05,hy-S*.08,S*.04,S*.02,-.6,0,TAU);c.fill();
    // mặt "chán đời" kinh điển: mắt chấm + miệng gạch
    eyes(c,hx,hy-S*.01,S*.15);c.strokeStyle='#3a2a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(hx-S*.04,hy+S*.07);c.lineTo(hx+S*.04,hy+S*.07);c.stroke();
    return{fx,fy}}
  function rock(c,x,y,R,rot){c.save();c.translate(x,y);c.rotate(rot);
    const g=c.createRadialGradient(-R*.3,-R*.3,R*.1,0,0,R);g.addColorStop(0,'#9a8a7a');g.addColorStop(1,'#3a2f28');c.fillStyle=g;
    c.beginPath();for(let i=0;i<12;i++){const a=i/12*TAU,r=R*(.82+.18*Math.sin(i*2.7));c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();
    c.fillStyle='rgba(0,0,0,.25)';[[.3,.2,.18],[-.35,.1,.13],[.05,-.4,.1]].forEach(([a,b,r])=>{c.beginPath();c.arc(a*R,b*R,r*R,0,TAU);c.fill()});
    c.restore();
    // vệt lửa khi lao vào khí quyển
    c.globalCompositeOperation='lighter';glow(c,x+R*.9,y-R*.5,R*1.6,[[0,'rgba(255,170,80,.35)'],[1,'rgba(255,80,20,0)']]);c.globalCompositeOperation='source-over'}
  function evBald(){const e={k:'bald',t:0,dur:420,parts:[]};
    e.draw=(c)=>{const t=e.t,S=Math.min(H*.26,W*.2),hx=W*(W<760?.3:.32),hy=H*.58;
      const fly=sm(0,70,t),x=-S+(hx+S)*fly-sm(340,420,t)*0,y=hy+Math.sin(t*.06)*S*.04-sm(340,420,t)*H;
      // thiên thạch khổng lồ lao tới
      const R=S*.9,rk=sm(40,200,t),rx=W+R*2-(W+R*2-(hx+S*.95))*rk,ry=-R*2+(hy-S*.1+R*2)*rk;
      if(t<205)rock(c,rx,ry,R,t*.02);
      const punch=t>=185&&t<230?sm(185,200,t):t>=230?1-sm(230,270,t):0;
      if(fly>0)heroBald(c,x,y,S,t,punch);
      if(t===202){for(let i=0;i<90;i++){const a=rnd(-1.2,1.2)-.3,v=rnd(4,18);e.parts.push({x:hx+S*.9,y:hy-S*.1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rnd(3,S*.12),rot:rnd(0,6),l:rnd(60,120)})}
        C.burst(hx+S*.9,hy-S*.1,'#ffd166',60);document.body.classList.add('lf-shake');setTimeout(()=>document.body.classList.remove('lf-shake'),600)}
      if(t>=200&&t<290){const k=(t-200)/90;c.globalCompositeOperation='lighter';
        glow(c,hx+S*.9,hy-S*.1,S*(.6+k*4),[[0,`rgba(255,255,240,${.9*(1-k)})`],[.3,`rgba(255,210,120,${.5*(1-k)})`],[1,'rgba(255,150,60,0)']]);
        c.strokeStyle=`rgba(255,236,200,${.55*(1-k)})`;c.lineWidth=3*(1-k)+.6;c.beginPath();c.arc(hx+S*.9,hy-S*.1,k*Math.max(W,H)*.9,0,TAU);c.stroke();
        // vệt tốc độ
        for(let i=0;i<18;i++){const a=i/18*TAU+.2,r0=S*.5+k*S*3;c.beginPath();c.moveTo(hx+S*.9+Math.cos(a)*r0,hy-S*.1+Math.sin(a)*r0);c.lineTo(hx+S*.9+Math.cos(a)*(r0+S),hy-S*.1+Math.sin(a)*(r0+S));c.stroke()}
        c.globalCompositeOperation='source-over';label(c,'BỐP!',hx+S*1.3,hy-S*.9,Math.max(28,S*.38),'#ffd23f',1-sm(250,290,t))}
      for(const p of e.parts){c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle='#5a4a3e';c.fillRect(-p.r/2,-p.r/2,p.r,p.r*.7);c.restore()}
      if(t>300&&t<380)label(c,'…Ok.',x+S*.1,y-S*.6,Math.max(16,S*.16),'#ffffff',1-sm(360,380,t))};
    e.step=()=>{for(const p of e.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.rot+=.1;p.l--}e.parts=e.parts.filter(p=>p.l>0)};
    EV.push(e)}

  /* =============== 2. PHÁP SƯ BỊT MẮT · XANH + ĐỎ = TÍM =============== */
  function sorcerer(c,x,y,S,t){
    // thân áo đồng phục xanh đen cổ cao
    c.fillStyle='#1b2240';c.beginPath();c.moveTo(x-S*.16,y-S*.14);c.lineTo(x+S*.16,y-S*.14);c.lineTo(x+S*.2,y+S*.36);c.lineTo(x-S*.2,y+S*.36);c.closePath();c.fill();
    c.fillStyle='#252e55';c.beginPath();c.roundRect(x-S*.09,y-S*.2,S*.18,S*.1,S*.03);c.fill();
    c.strokeStyle='#3a4680';c.lineWidth=1.4;c.beginPath();c.moveTo(x,y-S*.12);c.lineTo(x,y+S*.34);c.stroke();
    // đầu
    const hx=x,hy=y-S*.32;face(c,hx,hy,S*.13,'#ffe3c8');
    // tóc trắng dựng đứng
    c.fillStyle='#f6f8ff';c.beginPath();
    for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI,r=S*(i%2?.17:.27);c.lineTo(hx+Math.cos(a)*r*1.05,hy-S*.04+Math.sin(a)*r)}c.closePath();c.fill();
    c.fillStyle='#e3e8ff';c.beginPath();c.moveTo(hx-S*.12,hy-S*.08);c.lineTo(hx-S*.05,hy+S*.0);c.lineTo(hx,hy-S*.09);c.lineTo(hx+S*.06,hy+S*.01);c.lineTo(hx+S*.12,hy-S*.08);c.fill();
    // băng bịt mắt đen
    c.fillStyle='#0b0b12';c.fillRect(hx-S*.14,hy-S*.03,S*.28,S*.06);
    c.strokeStyle='#3a3a4c';c.lineWidth=1;c.strokeRect(hx-S*.14,hy-S*.03,S*.28,S*.06);
    // nụ cười tự tin
    c.strokeStyle='#7a4a3a';c.lineWidth=1.6;c.beginPath();c.arc(hx+S*.01,hy+S*.06,S*.035,.2,Math.PI-.4);c.stroke();
    return{lx:x-S*.32,ly:y-S*.12,rx:x+S*.32,ry:y-S*.12,hx,hy}}
  function orb(c,x,y,r,core,edge,t){c.globalCompositeOperation='lighter';glow(c,x,y,r*2.4,[[0,core],[.35,edge],[1,'rgba(0,0,0,0)']]);
    c.strokeStyle=edge;c.lineWidth=1.5;for(let i=0;i<3;i++){c.beginPath();c.ellipse(x,y,r*(1.1+i*.25),r*(.5+i*.15),t*.05*(i%2?1:-1)+i,0,TAU);c.stroke()}
    ball(c,x,y,r*.55,'#fff');c.globalCompositeOperation='source-over'}
  function evGojo(){const e={k:'gojo',t:0,dur:600,parts:[],trail:[]};
    e.draw=(c)=>{const t=e.t,S=Math.min(H*.26,W*.2),x=W*(W<760?.72:.74),y=H*.5+Math.sin(t*.04)*6,a=sm(0,50,t)*(1-sm(560,600,t));
      c.globalAlpha=a;
      // vô hạn: rào chắn lục giác mờ
      c.strokeStyle='rgba(170,200,255,.18)';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();for(let k=0;k<=6;k++){const an=k/6*TAU+t*.004*(i+1),r=S*(.65+i*.12);c.lineTo(x+Math.cos(an)*r,y-S*.1+Math.sin(an)*r)}c.stroke()}
      const P=sorcerer(c,x,y,S,t);
      const blue=sm(60,120,t),red=sm(150,210,t),merge=sm(250,320,t),fire=t>330;
      const bx=P.lx+(x-S*.1-P.lx)*merge,by=P.ly+(y-S*.75-P.ly)*merge,rx=P.rx+(x-S*.1-P.rx)*merge,ry=P.ry+(y-S*.75-P.ry)*merge;
      if(!fire){
        if(blue>0){orb(c,bx,by,S*.12*blue,'rgba(200,230,255,.95)','rgba(60,130,255,.55)',t);
          if(t%2===0)e.parts.push({x:bx+rnd(-1,1)*S*1.2,y:by+rnd(-1,1)*S*1.2,tx:bx,ty:by,k:0,c:'#7fb2ff',in:1})}
        if(red>0){orb(c,rx,ry,S*.12*red,'rgba(255,220,210,.95)','rgba(255,60,60,.55)',t);
          if(t%2===0){const an=rnd(0,TAU);e.parts.push({x:rx,y:ry,tx:rx+Math.cos(an)*S*1.4,ty:ry+Math.sin(an)*S*1.4,k:0,c:'#ff7a7a',in:0})}}
        if(merge>.95){const m=sm(320,330,t);orb(c,x-S*.1,y-S*.75,S*(.18+m*.1),'rgba(250,220,255,.95)','rgba(170,60,255,.6)',t)}
        if(blue>0&&t<150)label(c,'Thuật thức · XANH',bx,by-S*.35,Math.max(13,S*.1),'#8fc0ff',blue);
        if(red>0&&t<240)label(c,'Đảo ngược · ĐỎ',rx,ry-S*.35,Math.max(13,S*.1),'#ff8a8a',red);
      }else{
        // cầu TÍM lao sang trái, xoá sạch mọi thứ trên đường đi
        const k=sm(330,470,t),px=x-S*.1-(x+S*2)*k,py=y-S*.75+(H*.15)*k,R=S*(.45+.2*Math.sin(t*.3));
        if(t<480)e.trail.push({x:px,y:py,r:R,l:60});
        c.globalCompositeOperation='lighter';
        for(const q of e.trail){const f=q.l/60;glow(c,q.x,q.y,q.r*1.6,[[0,`rgba(200,120,255,${.18*f})`],[1,'rgba(120,40,200,0)']])}
        if(t<480){glow(c,px,py,R*3,[[0,'rgba(255,240,255,1)'],[.25,'rgba(200,110,255,.85)'],[.6,'rgba(110,40,220,.35)'],[1,'rgba(60,0,140,0)']]);
          c.strokeStyle='rgba(255,200,255,.7)';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.arc(px,py,R*(1+i*.3),t*.1+i,t*.1+i+2);c.stroke()}}
        c.globalCompositeOperation='source-over';
        label(c,'Hư thức · TÍM',x,y-S*.95,Math.max(18,S*.17),'#d59bff',1-sm(440,500,t));
        if(t===335){document.body.classList.add('lf-shake');setTimeout(()=>document.body.classList.remove('lf-shake'),500)}
      }
      c.globalAlpha=1;
      for(const p of e.parts){const k=p.k,xx=p.x+(p.tx-p.x)*k,yy=p.y+(p.ty-p.y)*k;c.globalAlpha=p.in?k:1-k;ball(c,xx,yy,1.6,p.c)}c.globalAlpha=1};
    e.step=()=>{for(const p of e.parts)p.k+=.03;e.parts=e.parts.filter(p=>p.k<1);for(const q of e.trail)q.l--;e.trail=e.trail.filter(q=>q.l>0)};
    EV.push(e)}

  /* =============== 3. CHIẾN BINH TÓC VÀNG · XẢ CHƯỞNG =============== */
  function warrior(c,x,y,S,t,charge,shoot){
    // hào quang vàng bùng cháy
    c.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const a=-Math.PI/2+(i/13-.5)*2.6,h=S*(.5+.25*Math.sin(t*.4+i*1.7))*(1+charge*.4);
      c.fillStyle=`rgba(255,${200+i%3*15},80,.16)`;c.beginPath();c.moveTo(x+Math.cos(a-.18)*S*.25,y+Math.sin(a-.18)*S*.25);c.lineTo(x+Math.cos(a)*h,y-S*.1+Math.sin(a)*h);c.lineTo(x+Math.cos(a+.18)*S*.25,y+Math.sin(a+.18)*S*.25);c.fill()}
    glow(c,x,y-S*.1,S*.7,[[0,'rgba(255,230,120,.25)'],[1,'rgba(255,200,60,0)']]);c.globalCompositeOperation='source-over';
    // chân (thế tấn)
    limb(c,x-S*.06,y+S*.12,x-S*.22,y+S*.38,S*.1,'#ff8a1c');limb(c,x+S*.06,y+S*.12,x+S*.2,y+S*.38,S*.1,'#ff8a1c');
    ball(c,x-S*.24,y+S*.41,S*.06,'#2b4bd1');ball(c,x+S*.22,y+S*.41,S*.06,'#2b4bd1');
    // thân võ phục cam, áo trong xanh, đai xanh
    c.fillStyle='#ff8a1c';c.beginPath();c.roundRect(x-S*.16,y-S*.2,S*.32,S*.34,S*.07);c.fill();
    c.fillStyle='#2b4bd1';c.beginPath();c.moveTo(x-S*.07,y-S*.2);c.lineTo(x,y-S*.08);c.lineTo(x+S*.07,y-S*.2);c.fill();c.fillRect(x-S*.16,y+S*.05,S*.32,S*.05);
    // hai tay chụm lại bên hông (gom) → đẩy thẳng về trước (xả)
    const hx=shoot?x+S*.38:x-S*.2,hy=shoot?y-S*.08:y+S*.02;
    limb(c,x-S*.12,y-S*.15,hx,hy-S*.03,S*.08,'#ffd9b0');limb(c,x+S*.12,y-S*.15,hx,hy+S*.03,S*.08,'#ffd9b0');
    ball(c,hx,hy-S*.04,S*.05,'#2b4bd1');ball(c,hx,hy+S*.04,S*.05,'#2b4bd1');
    // đầu + tóc vàng dựng ngược
    const qx=x,qy=y-S*.34;
    c.fillStyle='#ffe14d';c.shadowColor='#ffd23f';c.shadowBlur=20;c.beginPath();
    const sp=[[-.2,.02],[-.32,-.12],[-.18,-.1],[-.24,-.3],[-.08,-.17],[-.04,-.38],[.06,-.18],[.18,-.33],[.14,-.12],[.3,-.16],[.2,.02]];
    c.moveTo(qx-S*.14,qy);sp.forEach(([a,b])=>c.lineTo(qx+a*S,qy+b*S));c.closePath();c.fill();c.shadowBlur=0;
    face(c,qx,qy,S*.13);
    c.fillStyle='#ffe14d';c.beginPath();c.moveTo(qx-S*.13,qy-S*.05);c.lineTo(qx-S*.05,qy-S*.14);c.lineTo(qx+S*.02,qy-S*.04);c.lineTo(qx+S*.08,qy-S*.14);c.lineTo(qx+S*.13,qy-S*.04);c.lineTo(qx+S*.1,qy-S*.13);c.lineTo(qx-S*.1,qy-S*.13);c.fill();
    // mắt xanh ngọc, nhíu mày
    c.fillStyle='#fff';c.fillRect(qx-S*.08,qy-S*.01,S*.05,S*.025);c.fillRect(qx+S*.03,qy-S*.01,S*.05,S*.025);
    c.fillStyle='#16b8c9';c.fillRect(qx-S*.06,qy-S*.008,S*.02,S*.02);c.fillRect(qx+S*.05,qy-S*.008,S*.02,S*.02);
    c.strokeStyle='#5a3a10';c.lineWidth=1.8;c.beginPath();c.moveTo(qx-S*.09,qy-S*.04);c.lineTo(qx-S*.03,qy-S*.02);c.moveTo(qx+S*.09,qy-S*.04);c.lineTo(qx+S*.03,qy-S*.02);c.stroke();
    c.beginPath();c.moveTo(qx-S*.03,qy+S*.07);c.lineTo(qx+S*.03,qy+S*.07);c.stroke();
    return{hx,hy}}
  function evGoku(){const e={k:'goku',t:0,dur:540,sparks:[]};
    const CALL=['Ka…','me…','ha…','me…'];
    e.draw=(c)=>{const t=e.t,S=Math.min(H*.26,W*.2),x=W*(W<760?.25:.16),y=H*.62,a=sm(0,40,t)*(1-sm(500,540,t));c.globalAlpha=a;
      const charge=sm(40,250,t),shoot=t>=260&&t<470;
      const P=warrior(c,x,y,S,t,charge,shoot);
      if(!shoot&&t<260&&charge>0){const r=S*(.04+.13*charge);c.globalCompositeOperation='lighter';
        glow(c,P.hx,P.hy,r*3,[[0,'rgba(255,255,255,1)'],[.3,'rgba(140,220,255,.85)'],[1,'rgba(40,120,255,0)']]);
        c.strokeStyle='rgba(200,240,255,.9)';c.lineWidth=1.4;for(let i=0;i<4;i++){c.beginPath();let px=P.hx,py=P.hy;c.moveTo(px,py);
          for(let k=0;k<4;k++){px+=rnd(-1,1)*r*1.6;py+=rnd(-1,1)*r*1.6;c.lineTo(px,py)}c.stroke()}
        c.globalCompositeOperation='source-over';
        const n=Math.min(3,Math.floor((t-40)/52));label(c,CALL.slice(0,n+1).join(''),x+S*.1,y-S*.85,Math.max(16,S*.15),'#9fe3ff')}
      if(shoot){const k=sm(260,290,t)*(1-sm(440,470,t)),bh=S*(.18+.04*Math.sin(t*.8))*k,x0=P.hx+S*.05,x1=W+40,yy=P.hy;
        c.globalCompositeOperation='lighter';
        const g=c.createLinearGradient(0,yy-bh*2,0,yy+bh*2);g.addColorStop(0,'rgba(40,120,255,0)');g.addColorStop(.3,'rgba(90,190,255,.55)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(.7,'rgba(90,190,255,.55)');g.addColorStop(1,'rgba(40,120,255,0)');
        c.fillStyle=g;c.beginPath();c.moveTo(x0,yy-bh*.6);for(let px=x0;px<=x1;px+=24)c.lineTo(px,yy-bh*(1.6+.25*Math.sin(px*.03+t*.6)));
        for(let px=x1;px>=x0;px-=24)c.lineTo(px,yy+bh*(1.6+.25*Math.sin(px*.03-t*.6)));c.closePath();c.fill();
        glow(c,x0,yy,bh*4,[[0,'rgba(255,255,255,1)'],[.4,'rgba(120,210,255,.6)'],[1,'rgba(40,120,255,0)']]);
        if(t%3===0)e.sparks.push({x:x0+rnd(0,W-x0),y:yy+rnd(-1,1)*bh*2,vx:rnd(4,10),vy:rnd(-2,2),l:30});
        c.globalCompositeOperation='source-over';
        label(c,'HAAA!',x+S*.6,y-S*.85,Math.max(26,S*.3),'#7fd8ff',1-sm(400,470,t));
        if(t===262){document.body.classList.add('lf-shake');setTimeout(()=>document.body.classList.remove('lf-shake'),900)}}
      c.globalCompositeOperation='lighter';for(const s of e.sparks){c.globalAlpha=a*s.l/30;ball(c,s.x,s.y,2,'#bff0ff')}c.globalCompositeOperation='source-over';c.globalAlpha=1};
    e.step=()=>{for(const s of e.sparks){s.x+=s.vx;s.y+=s.vy;s.l--}e.sparks=e.sparks.filter(s=>s.l>0)};
    EV.push(e)}

  /* =============== 4. CHUYẾN TÀU NGÂN HÀ =============== */
  function catBot(c,x,y,r,t){ // mèo máy xanh
    ball(c,x,y,r,'#1ea0e6');c.fillStyle='#fff';c.beginPath();c.ellipse(x,y+r*.15,r*.78,r*.72,0,0,TAU);c.fill();
    c.fillStyle='#fff';c.beginPath();c.ellipse(x-r*.2,y-r*.38,r*.2,r*.25,0,0,TAU);c.ellipse(x+r*.2,y-r*.38,r*.2,r*.25,0,0,TAU);c.fill();
    c.strokeStyle='#222';c.lineWidth=1;c.stroke();
    ball(c,x-r*.14,y-r*.33,r*.07,'#111');ball(c,x+r*.14,y-r*.33,r*.07,'#111');
    ball(c,x,y-r*.12,r*.12,'#e2232b');ball(c,x-r*.03,y-r*.15,r*.04,'#fff');
    c.strokeStyle='#222';c.lineWidth=1;c.beginPath();c.moveTo(x,y-r*.02);c.lineTo(x,y+r*.42);
    for(const s of[-1,1])for(const k of[-1,0,1]){c.moveTo(x+s*r*.22,y+r*.08+k*r*.12);c.lineTo(x+s*r*.7,y+r*.02+k*r*.2)}c.stroke();
    c.beginPath();c.arc(x,y+r*.1,r*.42,.25,Math.PI-.25);c.stroke();
    c.fillStyle='#e2232b';c.fillRect(x-r*.75,y+r*.82,r*1.5,r*.16);ball(c,x,y+r*1.02,r*.14,'#ffd23f')}
  function kid(c,x,y,r,type,t){
    const skin='#ffd9b0';
    if(type==='girl'){ball(c,x-r*1.05,y+r*.2,r*.38,'#3a2418');ball(c,x+r*1.05,y+r*.2,r*.38,'#3a2418')}
    face(c,x,y,r,skin);
    c.fillStyle=type==='girl'?'#3a2418':'#111';
    if(type==='spiky'){c.fillStyle='#3a2a1a';c.beginPath();c.moveTo(x-r,y-r*.1);c.lineTo(x-r*.6,y-r*1.3);c.lineTo(x-r*.2,y-r*.9);c.lineTo(x+r*.4,y-r*1.5);c.lineTo(x+r*.5,y-r*.9);c.lineTo(x+r*1.2,y-r*1.1);c.lineTo(x+r,y-r*.1);c.closePath();c.fill()}
    else{c.beginPath();c.arc(x,y-r*.1,r*1.02,Math.PI*1.05,Math.PI*1.95);c.fill();if(type==='big'){c.fillRect(x-r*.9,y-r*.75,r*1.8,r*.3)}}
    if(type==='glasses'){c.strokeStyle='#222';c.lineWidth=1.3;c.beginPath();c.arc(x-r*.36,y+r*.05,r*.26,0,TAU);c.moveTo(x+r*.62,y+r*.05);c.arc(x+r*.36,y+r*.05,r*.26,0,TAU);c.moveTo(x-r*.1,y+r*.05);c.lineTo(x+r*.1,y+r*.05);c.stroke()}
    eyes(c,x,y+r*.05,r);
    c.strokeStyle='#7a3a2a';c.lineWidth=1.3;c.beginPath();c.arc(x,y+r*.35,r*.22,.2,Math.PI-.2);c.stroke();
    if(type==='girl'){ball(c,x-r*.55,y+r*.32,r*.12,'rgba(255,120,150,.5)');ball(c,x+r*.55,y+r*.32,r*.12,'rgba(255,120,150,.5)')}}
  function evTrain(){const e={k:'train',t:0,dur:900,puffs:[]};
    const ang=-.42,PASS=[['cat'],['glasses','girl'],['big','spiky']],SHIRT={glasses:'#ffd23f',girl:'#ff7fb0',big:'#ff8a1c',spiky:'#36c06a'};
    const path=s=>{const cx=W/2,cy=H*.45,L=Math.hypot(W,H)*.75,d=(s-.5)*2*L;return{x:cx+Math.cos(ang)*d,y:cy+Math.sin(ang)*d+Math.sin(s*TAU*1.3)*H*.05}};
    e.draw=(c,st)=>{const t=e.t,S=Math.max(26,Math.min(H*.08,W*.06)),a=sm(0,40,t)*(1-sm(860,900,t));c.globalAlpha=a;
      // đường ray ánh sáng dọc ngân hà
      c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,214,120,.35)';c.lineWidth=2;c.setLineDash([2,10]);c.lineDashOffset=-t*2;
      c.beginPath();for(let s=0;s<=1;s+=.01){const p=path(s);s?c.lineTo(p.x,p.y+S*.6):c.moveTo(p.x,p.y+S*.6)}c.stroke();c.setLineDash([]);
      for(const p of e.puffs){c.globalAlpha=a*p.l/80;glow(c,p.x,p.y,p.r,[[0,'rgba(255,255,255,.6)'],[1,'rgba(180,200,255,0)']]);
        c.fillStyle='#fff6c2';c.font=`${p.r*.7}px system-ui`;c.textAlign='center';c.fillText('✦',p.x,p.y+p.r*.25)}
      c.globalAlpha=a;c.globalCompositeOperation='source-over';
      const head=-.05+sm(0,880,t)*1.25,gap=S*2.35/(Math.hypot(W,H)*1.5);
      const cars=[{loco:1},...PASS.map(p=>({p}))];
      cars.forEach((car,i)=>{const s=head-i*gap;if(s<-.05||s>1.05)return;const p=path(s),q=path(s+.002),rot=Math.atan2(q.y-p.y,q.x-p.x),bob=Math.sin(t*.3+i)*1.2;
        c.save();c.translate(p.x,p.y+bob);c.rotate(rot);
        if(car.loco){
          // đầu máy hơi nước đen viền vàng
          glow(c,S*1.6,0,S*2.2,[[0,'rgba(255,240,180,.35)'],[1,'rgba(255,220,120,0)']]);
          c.fillStyle='#14161f';c.beginPath();c.roundRect(-S*1.05,-S*.55,S*2.1,S*1,S*.15);c.fill();
          c.fillStyle='#1d2130';c.beginPath();c.roundRect(-S*.2,-S*.5,S*1.4,S*.75,S*.37);c.fill();
          c.strokeStyle='#d8a93a';c.lineWidth=2;[0.15,.55,.95].forEach(k=>{c.beginPath();c.moveTo(S*k,-S*.5);c.lineTo(S*k,S*.25);c.stroke()});
          c.fillStyle='#14161f';c.fillRect(S*.7,-S*.95,S*.24,S*.45);c.fillStyle='#d8a93a';c.fillRect(S*.66,-S*1,S*.32,S*.08);
          c.fillStyle='#c0262e';c.beginPath();c.moveTo(S*1.05,S*.1);c.lineTo(S*1.45,S*.45);c.lineTo(S*1.05,S*.45);c.fill();
          ball(c,S*1.2,-S*.15,S*.12,'#fff6c2');
          // buồng lái: mèo máy lái tàu
          c.fillStyle='#2a3050';c.fillRect(-S*1,-S*1.05,S*.8,S*.55);catBot(c,-S*.6,-S*.75,S*.26,t);
          c.fillStyle='#14161f';c.fillRect(-S*1.08,-S*1.12,S*.96,S*.1);
        }else{
          // toa khách xanh đậm viền vàng
          c.fillStyle='#16337a';c.beginPath();c.roundRect(-S*1.05,-S*.95,S*2.1,S*1.4,S*.14);c.fill();
          c.strokeStyle='#d8a93a';c.lineWidth=2;c.strokeRect(-S*1.05,-S*.2,S*2.1,0);c.beginPath();c.roundRect(-S*1.05,-S*.95,S*2.1,S*1.4,S*.14);c.stroke();
          car.p.forEach((who,k)=>{const wx=-S*.5+k*S;c.fillStyle='#0d1a3e';c.beginPath();c.roundRect(wx-S*.4,-S*.85,S*.8,S*.62,S*.1);c.fill();
            c.save();c.beginPath();c.roundRect(wx-S*.4,-S*.85,S*.8,S*.62,S*.1);c.clip();
            c.fillStyle=SHIRT[who];c.fillRect(wx-S*.3,-S*.38,S*.6,S*.2);kid(c,wx,-S*.52,S*.2,who,t);c.restore();
            // vẫy tay
            if(Math.sin(t*.15+k+i)>.3){c.save();c.translate(wx+S*.28,-S*.62);c.rotate(Math.sin(t*.4+k)*.5);ball(c,0,-S*.12,S*.06,'#ffd9b0');c.restore()}});
        }
        // bánh xe
        for(const wx of[-S*.65,S*.65]){ball(c,wx,S*.52,S*.17,'#0b0c12');c.strokeStyle='#d8a93a';c.lineWidth=1.4;c.beginPath();c.arc(wx,S*.52,S*.13,0,TAU);
          c.moveTo(wx,S*.52);c.lineTo(wx+Math.cos(t*.3)*S*.13,S*.52+Math.sin(t*.3)*S*.13);c.stroke()}
        c.restore();
        if(car.loco&&t%6===0){const ch=path(s);e.puffs.push({x:ch.x+Math.cos(rot)*S*.8-Math.sin(rot)*-S*1.05,y:ch.y+Math.sin(rot)*S*.8+Math.cos(rot)*-S*1.05,vx:rnd(-.6,.2),vy:rnd(-1,-.4),r:rnd(S*.25,S*.45),l:80})}
        if(car.loco&&st.pin&&Math.hypot(st.px-p.x,st.py-p.y)<S*2&&t%5===0)C.burst(p.x,p.y-S,'#fff6c2',6)});
      if(t>60&&t<220)label(c,'Chuyến tàu tốc hành Ngân Hà',W/2,H*.18,Math.max(16,Math.min(28,W*.022)),'#ffe9a8',sm(60,90,t)*(1-sm(190,220,t)));
      c.globalAlpha=1};
    e.step=()=>{for(const p of e.puffs){p.x+=p.vx;p.y+=p.vy;p.r*=1.01;p.l--}e.puffs=e.puffs.filter(p=>p.l>0)};
    EV.push(e)}

  /* =============== gắn vào engine =============== */
  const SPAWN={bald:evBald,gojo:evGojo,goku:evGoku,train:evTrain};
  const fire=k=>{if(RM||busy(k))return;SPAWN[k]()};
  // lớp phủ riêng NỔI TRÊN nội dung (không chặn chuột) để nhân vật không bị thẻ kính che mất
  const ov=document.createElement('canvas');ov.id='heroes';document.body.appendChild(ov);const oc=ov.getContext('2d');let dirty=false;
  function fit(){const d=Math.min(2,devicePixelRatio||1);ov.width=innerWidth*d;ov.height=innerHeight*d;oc.setTransform(d,0,0,d,0,0)}
  fit();addEventListener('resize',fit);
  function render(s){if(!EV.length&&!dirty)return;oc.clearRect(0,0,W,H);dirty=EV.length>0;
    for(const e of EV){oc.save();try{e.draw(oc,s)}catch(err){console.warn(err)}oc.restore()}}
  let next=60*20;
  C.on('step',s=>{for(const e of EV){e.t++;e.step&&e.step()}for(let i=EV.length-1;i>=0;i--)if(EV[i].t>EV[i].dur)EV.splice(i,1);
    render(s);
    if(s.RM||C.director||(localStorage.getItem('lingoforge_fx')||'full')!=='full')return;
    if(--next<=0){next=60*rnd(40,80);if(!EV.length){const ks=Object.keys(SPAWN);fire(ks[(Math.random()*ks.length)|0])}}});
  Object.assign(C,{hero:fire,_heroEV:EV,label,glow,stage:{add:e=>EV.push(e),busy,list:EV,clear:()=>{EV.length=0}}});
  // nút trên bảng sự kiện
  const addBtns=()=>{const d=document.querySelector('.fxdock');if(!d)return setTimeout(addBtns,200);
    const m=d.querySelector('.mode');
    [['👊','Anh hùng một đấm','bald'],['🌀','Pháp sư bịt mắt · Tím','gojo'],['⚡','Chiến binh tóc vàng xả chưởng','goku'],['🚂','Chuyến tàu Ngân Hà','train']].forEach(([ic,ti,k])=>{
      const b=document.createElement('button');b.textContent=ic;b.title=ti;b.onclick=e=>{e.stopPropagation();fire(k)};d.insertBefore(b,m)})};
  if(!document.querySelector('script[src*="director.js"]'))addBtns();
})();

````

### assets\lf-config.js
````js
/* LingoForge · cấu hình Supabase
   Lấy ở: Supabase Dashboard → Project Settings → API (hoặc Data API / API Keys)
   - SUPABASE_URL : Project URL, dạng https://xxxxxxxx.supabase.co
   - SUPABASE_ANON: anon / publishable key (KHÔNG dùng service_role!)
   Anon key được phép public — dữ liệu đã được bảo vệ bằng RLS trong schema.sql.
   - TURNSTILE_SITEKEY: (tuỳ chọn, khuyên dùng) site key Cloudflare Turnstile để chống bot.
     Để trống '' nếu chưa bật CAPTCHA trong Supabase → Authentication → Attack Protection. */
window.LF_CONFIG = {
  SUPABASE_URL: 'https://ijdiqobpkvrfhsdvtvjt.supabase.co',
  SUPABASE_ANON: 'sb_publishable_kVYJaBGCd7KknB_G5LhtAQ_ZebVA6Gw',
  TURNSTILE_SITEKEY: ''
};

````

### assets\practice.js
````js
/* =====================================================================
   LingoForge · ADVENTURE + ĐẶT CÂU
   Nạp SAU cosmos.js và SAU script chính của mỗi trang (en / zh / ja / kanji / kana).
   - Bỏ hiển thị "Ngày n": lộ trình chia theo BÀI, chỉ ghi số từ + số đã học
   - Trang chủ dạng hành trình liên hành tinh (mỗi cấp = 1 hành tinh)
   - Tab "✍️ Đặt câu": chọn ngẫu nhiên từ đơn trong từng bài, viết câu,
     chấm theo chuẩn HSK (中文) · IELTS/CEFR (English) · JLPT N (日本語)
   Dùng lại biến toàn cục của trang: WORDS, LEVELS, BY, V, go, app, ST, srs, FX, speak…
   ===================================================================== */
(function(){
'use strict';
const has=n=>{try{return typeof eval(n)!=='undefined'}catch(e){return false}};
if(!has('WORDS')||!has('V')||!has('LEVELS')||!has('BY'))return;

/* ---------- ngữ cảnh trang ---------- */
const P=decodeURIComponent(location.pathname).toLowerCase().replace(/\\/g,'/');
const LANG=/\/zh\//.test(P)?'zh':/\/en\//.test(P)?'en':/kana\.html$/.test(P)?'kana':/kanji\.html$/.test(P)?'kanji':/\/ja\//.test(P)?'ja':
  (has('speak')&&/zh-CN/.test(String(speak))?'zh':has('speak')&&/ja-JP/.test(String(speak))?'ja':'en');
const PER=has('LESSON')?LESSON:10;
const E=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MIX=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const S=(k,d)=>has('ST')?ST.get(k,d):d, SS=(k,v)=>{if(has('ST'))ST.set(k,v)};
const SRS=()=>has('srs')?srs:{};
const meanOf=w=>has('mean')?mean(w):(w.vi||w.en||'');
const readOf=w=>w.ipa||w.py||w.r0||'';
const subOf=w=>LANG==='kana'?(w.grp||''):meanOf(w);
const say=t=>{if(has('speak'))speak(t)};
const fx=(m,...a)=>{try{if(has('FX')&&FX[m])FX[m](...a)}catch(e){}};
const warp=()=>{try{window.COSMOS&&COSMOS.warp()}catch(e){}};
const learned=w=>{const s=SRS()[w.id];return !!(s&&s.b>=1)};
const remembered=w=>{const s=SRS()[w.id];return !!(s&&s.b>=2)};
const lessons=l=>{const ws=BY[l]||[],o=[];for(let i=0;i<ws.length;i+=PER)o.push({n:o.length+1,list:ws.slice(i,i+PER)});return o};
const fmt=n=>Number(n).toLocaleString('vi-VN');

/* ---------- hành tinh cho từng cấp ---------- */
const PLANETS=['Thuỷ','Kim','Trái Đất','Hoả','Mộc','Thổ','Thiên Vương','Hải Vương','Diêm Vương'];
const PNAME={'Thuỷ':'Sao Thuỷ','Kim':'Sao Kim','Trái Đất':'Trái Đất','Hoả':'Sao Hoả','Mộc':'Sao Mộc','Thổ':'Sao Thổ','Thiên Vương':'Sao Thiên Vương','Hải Vương':'Sao Hải Vương','Diêm Vương':'Diêm Vương'};
const planetOf=i=>PLANETS[Math.min(i,PLANETS.length-1)];
const orb=(i,size=60)=>{const n=planetOf(i);const src=window.COSMOS&&COSMOS.sphere?COSMOS.sphere(n,size*2):'';
  return`<img class="planet" alt="${E(PNAME[n])}" src="${src}" style="width:${size}px;height:${size}px">`};

/* ---------- chuẩn đặt câu theo cấp ---------- */
const num=lv=>{const m=String(lv).match(/(\d)/);return m?+m[1]:null};
function tierOf(lv){
  const i=Math.max(0,LEVELS.indexOf(lv)),n=LEVELS.length;
  if(LANG==='zh'){const k=num(lv);return k?Math.min(5,k-1):Math.round(i/(n-1||1)*5)}
  if(LANG==='en'){const m=String(lv).toUpperCase().match(/([ABC])\s*([12])/);if(m)return('ABC'.indexOf(m[1]))*2+(+m[2])-1;return Math.round(i/(n-1||1)*5)}
  if(LANG==='ja'||LANG==='kanji'){const k=num(lv);return k?Math.min(4,5-k):Math.round(i/(n-1||1)*4)}
  return i;
}
const STD={
 zh:[
  {badge:'HSK 1',min:5,unit:'chữ Hán',goal:'Câu đơn khẳng định / phủ định / nghi vấn.',ch:['不','没','吗','呢','很','的'],chTxt:'dùng 不 / 没 / 吗 / 呢 / 很'},
  {badge:'HSK 2',min:7,unit:'chữ Hán',goal:'Thêm thời gian, địa điểm, lý do.',ch:['因为','所以','过','在','要','可以','比'],chTxt:'dùng 因为…所以 / 过 / 比 / 可以'},
  {badge:'HSK 3',min:9,unit:'chữ Hán',goal:'Câu có bổ ngữ, câu chữ 把 / 被, so sánh.',ch:['把','被','越来越','一边','虽然','如果','除了','得'],chTxt:'dùng 把 / 被 / 虽然…但是 / 如果…就 / 越来越'},
  {badge:'HSK 4',min:12,unit:'chữ Hán',goal:'Câu phức 2 vế có liên từ.',ch:['不但','而且','即使','尽管','于是','否则','只要','无论'],chTxt:'dùng 不但…而且 / 即使…也 / 只要…就 / 无论'},
  {badge:'HSK 5',min:15,unit:'chữ Hán',goal:'Lập luận, nhượng bộ, mục đích.',ch:['不管','哪怕','何况','以免','与其','宁可','甚至','从而'],chTxt:'dùng 与其…不如 / 哪怕 / 以免 / 从而'},
  {badge:'HSK 6+',min:18,unit:'chữ Hán',goal:'Văn viết trang trọng, thành ngữ, cấu trúc cao cấp.',ch:['未必','何必','以至于','不得不','固然','恨不得','鉴于','不禁'],chTxt:'dùng 固然 / 鉴于 / 以至于 / 未必 / 不禁'}],
 en:[
  {badge:'A1 · IELTS ~3',min:5,unit:'từ',goal:'Simple present, câu ngắn rõ ý.',ch:['and','but','because'],chTxt:'nối ý bằng and / but / because'},
  {badge:'A2 · IELTS ~4',min:7,unit:'từ',goal:'Quá khứ / tương lai, chỉ thời gian.',ch:['when','so','then','yesterday','will','going to'],chTxt:'dùng when / so / will / going to'},
  {badge:'B1 · IELTS 4.5–5',min:10,unit:'từ',goal:'Câu phức với mệnh đề phụ.',ch:['although','if','who','which','that','while','unless'],chTxt:'dùng although / if / mệnh đề who-which-that'},
  {badge:'B2 · IELTS 5.5–6.5',min:13,unit:'từ',goal:'Lập luận, đối lập, bị động.',ch:['however','whereas','despite','in spite of','been','would have','not only'],chTxt:'dùng however / whereas / despite / bị động / would have'},
  {badge:'C1 · IELTS 7–8',min:16,unit:'từ',goal:'Văn học thuật, mệnh đề rút gọn, nhấn mạnh.',ch:['nevertheless','consequently','having ','it is ','what ','so that','provided that'],chTxt:'dùng nevertheless / consequently / Having + V3 / câu chẻ It is…that'},
  {badge:'C2 · IELTS 8.5–9',min:20,unit:'từ',goal:'Đảo ngữ, sắc thái tinh tế.',ch:['seldom','rarely','hardly','no sooner','not until','albeit','notwithstanding','were it not'],chTxt:'đảo ngữ Seldom/Rarely/No sooner…, albeit, notwithstanding'}],
 ja:[
  {badge:'JLPT N5',min:8,unit:'ký tự',goal:'です/ます, trợ từ は・が・を・に.',ch:['ます','です','ません','たい','てください'],chTxt:'dùng です / ます / たい / てください'},
  {badge:'JLPT N4',min:11,unit:'ký tự',goal:'Thể て, thể た, lý do – điều kiện.',ch:['ている','たことがある','ので','ながら','たら','と思','から'],chTxt:'dùng ている / たことがある / ので / たら / と思う'},
  {badge:'JLPT N3',min:15,unit:'ký tự',goal:'Ý định, suy đoán, truyền đạt.',ch:['ようにする','ことにする','ばかり','はずだ','そうだ','らしい','ように'],chTxt:'dùng ようにする / ことにする / はずだ / らしい'},
  {badge:'JLPT N2',min:19,unit:'ký tự',goal:'Văn viết, nhượng bộ, đối chiếu.',ch:['にもかかわらず','わけではない','ことから','に対して','をきっかけに','ものの','に違いない'],chTxt:'dùng にもかかわらず / わけではない / ものの / に違いない'},
  {badge:'JLPT N1',min:24,unit:'ký tự',goal:'Cấu trúc trang trọng, cao cấp.',ch:['ならでは','を余儀なく','といえども','をものともせず','んばかり','に至って','を禁じ得ない'],chTxt:'dùng ならでは / を余儀なくされる / といえども / んばかり'}],
 kana:[
  {badge:'かな · Hiragana',min:3,unit:'kana',goal:'Viết 1 từ hoặc cụm ngắn có chứa chữ đang học.',ch:['です','ます','の'],chTxt:'thêm です / ます thành câu'},
  {badge:'かな · Katakana',min:3,unit:'kana',goal:'Viết 1 từ ngoại lai (katakana) có chứa chữ đang học.',ch:['です','ー'],chTxt:'thêm です hoặc dùng trường âm ー'}]
};
STD.kanji=STD.ja;
const stdOf=lv=>{const L=STD[LANG]||STD.en;return L[Math.min(L.length-1,tierOf(lv))]};

/* ---------- chấm câu ---------- */
const IRR={};'be:am,is,are,was,were,been,being|have:has,had|do:does,did,done|go:goes,went,gone|get:got,gotten|make:made|take:took,taken|come:came|see:saw,seen|know:knew,known|give:gave,given|find:found|think:thought|tell:told|become:became|show:showed,shown|leave:left|feel:felt|bring:brought|begin:began,begun|keep:kept|hold:held|write:wrote,written|stand:stood|hear:heard|mean:meant|meet:met|run:ran|pay:paid|sit:sat|speak:spoke,spoken|lie:lay,lain,lying|lead:led|grow:grew,grown|lose:lost|fall:fell,fallen|send:sent|build:built|understand:understood|draw:drew,drawn|break:broke,broken|spend:spent|rise:rose,risen|drive:drove,driven|buy:bought|wear:wore,worn|choose:chose,chosen|seek:sought|throw:threw,thrown|catch:caught|deal:dealt|win:won|forget:forgot,forgotten|sell:sold|fight:fought|teach:taught|eat:ate,eaten|drink:drank,drunk|sing:sang,sung|swim:swam,swum|fly:flew,flown|sleep:slept|feed:fed|hide:hid,hidden|ride:rode,ridden|shake:shook,shaken|steal:stole,stolen|bite:bit,bitten|forgive:forgave,forgiven|freeze:froze,frozen|hang:hung|shoot:shot|shine:shone|sink:sank,sunk|bear:bore,borne|beat:beaten|bend:bent|bind:bound|bleed:bled|blow:blew,blown|dig:dug|flee:fled|forbid:forbade,forbidden|lend:lent|light:lit|ring:rang,rung|slide:slid|spin:spun|stick:stuck|sting:stung|strike:struck|swear:swore,sworn|sweep:swept|tear:tore,torn|wake:woke,woken|weep:wept|wind:wound|child:children|man:men|woman:women|person:people|foot:feet|tooth:teeth|mouse:mice|good:better,best|bad:worse,worst|far:further,farther,furthest'.split('|').forEach(x=>{const[a,b]=x.split(':');IRR[a]=(IRR[a]||[]).concat(b.split(','))});
const hira=s=>has('toHira')?toHira(s):String(s).replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
function variants(w){
  const base=String(w.w||'').split(/\s*[\/｜|;,，；]\s*/).map(x=>x.replace(/[（(][^）)]*[）)]/g,'').trim()).filter(Boolean);
  if(Array.isArray(w.reads))base.push(...w.reads);
  return [...new Set(base)];
}
const reEsc=y=>y.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function containsTarget(text,w){
  const t=text.trim();if(!t)return false;
  if(LANG==='en'){
    const low=' '+t.toLowerCase().replace(/[^a-z'\- ]/g,' ').replace(/\s+/g,' ')+' ';
    return variants(w).some(v=>{const toks=v.toLowerCase().replace(/^to\s+/,'').replace(/\(.*?\)/g,'').split(/\s+/).filter(Boolean);if(!toks.length)return false;
      const forms=x=>{const f=[...(IRR[x]||[]),x,x+'s',x+'es',x+'ed',x+'d',x+'ing',x+'er',x+'est',x+'ly'];
        if(/e$/.test(x))f.push(x.slice(0,-1)+'ing');if(/y$/.test(x))f.push(x.slice(0,-1)+'ies',x.slice(0,-1)+'ied',x.slice(0,-1)+'ier',x.slice(0,-1)+'ily');
        if(/[^aeiou][aeiou][bdgklmnprt]$/.test(x))f.push(x+x.slice(-1)+'ed',x+x.slice(-1)+'ing');return f};
      const last=toks.length-1;
      const re=new RegExp(' '+toks.map((x,i)=>'(?:'+(i===0||i===last?forms(x):[x]).map(reEsc).join('|')+')').join(' (?:\\w+ )?')+' ');
      return re.test(low)});
  }
  const T=hira(t.replace(/\s/g,''));
  return variants(w).some(v=>{v=v.replace(/[〜～~]/g,'');if(!v)return false;const Hh=hira(v);if(T.includes(Hh))return true;
    if(LANG==='ja'||LANG==='kanji'){const st=Hh.replace(/[ぁ-ゖ]{1,2}$/,'');if(st.length>=1&&st!==Hh&&(/[\u3400-\u9fff]/.test(st)||st.length>=2)&&T.includes(st))return true}
    return false});
}
function measure(text){
  if(LANG==='en')return text.trim().split(/\s+/).filter(x=>/[a-z0-9]/i.test(x)).length;
  if(LANG==='zh')return(text.match(/[\u3400-\u9fff]/g)||[]).length;
  return(text.match(/[\u3040-\u30ff\u3400-\u9fffー]/g)||[]).length;
}
function grade(text,w,lv){
  const st=stdOf(lv),t=text.trim(),R=[];
  const hit=containsTarget(t,w);R.push([hit,`Có dùng từ <b>${E(w.w)}</b>${LANG==='en'?' (chấp nhận chia thì/số nhiều)':LANG==='ja'||LANG==='kanji'?' (chấp nhận chia động từ / viết kana)':''}`]);
  const n=measure(t);R.push([n>=st.min,`Độ dài chuẩn ${st.badge}: ≥ ${st.min} ${st.unit} (bạn: ${n})`]);
  const endP=LANG==='en'?/[.!?]$/.test(t):LANG==='kana'?true:/[。！？!?]$/.test(t);
  if(LANG!=='kana')R.push([endP,`Kết thúc câu bằng dấu câu ${LANG==='en'?'( . ! ? )':'( 。！？ )'}`]);
  const low=LANG==='en'?' '+t.toLowerCase()+' ':t;
  const chHit=st.ch.filter(c=>LANG==='en'?low.includes(c.trim().length<4?' '+c.trim()+' ':c):t.includes(c));
  const copy=w.ex&&t.replace(/\s/g,'')===String(w.ex).replace(/\s/g,'');
  let stars=0;if(hit&&!copy){stars=1;if(n>=st.min&&endP)stars++;if(chHit.length&&n>=st.min)stars++}
  return{stars,R,ch:chHit,copy,n,st};
}

/* ---------- XP & cấp bậc ---------- */
const wlog=()=>S('wlog',[]);
function xp(){const k=WORDS.filter(remembered).length,st=wlog().reduce((a,b)=>a+(b.s||0),0);return{k,st,xp:k*10+st*5}}
const RANKS=[[0,'🧑‍🚀 Học viên mặt đất'],[200,'🚀 Phi hành gia tập sự'],[1000,'🛰️ Hoa tiêu quỹ đạo'],[3000,'🌙 Chỉ huy trạm Mặt Trăng'],[8000,'🪐 Thuyền trưởng liên hành tinh'],[20000,'🌌 Nhà du hành liên sao'],[50000,'✨ Huyền thoại thiên hà']];
const rankOf=x=>RANKS.filter(r=>x>=r[0]).pop()[1];

/* ---------- gỡ "Ngày n" còn sót ---------- */
function stripDays(root){
  const wk=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);const ns=[];while(wk.nextNode())ns.push(wk.currentNode);
  ns.forEach(n=>{if(!/Ngày\s*\d/.test(n.nodeValue))return;
    n.nodeValue=n.nodeValue.replace(/\s*·\s*Ngày\s*\d+/g,'').replace(/Ngày\s*\d+\s*·\s*/g,'').replace(/Ngày\s*\d+/g,'')});
}
if(has('app'))new MutationObserver(()=>stripDays(app)).observe(app,{childList:true,subtree:true});

/* ---------- chú thích nguồn từ trang chủ gốc ---------- */
let FOOT='';
try{V.home();const ps=[...app.querySelectorAll('p.mut')];const f=ps.find(p=>/font-size:\s*12px/.test(p.getAttribute('style')||''));if(f)FOOT=f.outerHTML}catch(e){}
const UNIT=LANG==='kana'?'chữ':LANG==='kanji'?'kanji':'từ';

function nextUp(){for(const l of LEVELS)for(const x of lessons(l))if(x.list.some(w=>!learned(w)))return{l,...x};return null}
function openLesson(l,x){go('study',{list:x.list,title:`${l} · Bài ${x.n}`})}

/* ---------- TRANG CHỦ = BẢN ĐỒ HÀNH TRÌNH ---------- */
V.home=()=>{
  const X=xp(),nx=nextUp(),dueN=has('due')?due().length:0;
  const lvStat=LEVELS.map(l=>{const ws=BY[l]||[];return{l,n:ws.length,k:ws.filter(remembered).length,s:ws.filter(learned).length}});
  const ci=nx?LEVELS.indexOf(nx.l):LEVELS.length-1,N=LEVELS.length;
  const shipPos=N>1?Math.min(1,(ci+(nx?lvStat[ci].s/(lvStat[ci].n||1):0))/(N-1)):1;
  app.innerHTML=`<h1 class="hero">${LANG==='kana'?'かな':LANG==='kanji'?'漢字':LANG==='zh'?'汉语':LANG==='ja'?'語彙':'English'} · Hành trình xuyên thiên hà</h1>
  <p class="mut"><b id="wc">0</b> ${UNIT} · ${N} hành tinh · mỗi bài ${PER} ${UNIT} · flashcard gõ lại · ôn tập ngắt quãng · phòng thi 50 câu · ✍️ đặt câu theo chuẩn ${LANG==='zh'?'HSK':LANG==='en'?'IELTS / CEFR':'JLPT'}.</p>
  <div class="row" style="margin:14px 0 4px"><span class="rank">${rankOf(X.xp)} · ${fmt(X.xp)} XP</span><span class="mut" style="font-size:13px">Đã nhớ <b style="color:var(--acc)">${fmt(X.k)}</b> ${UNIT} · ⭐ ${fmt(X.st)} sao đặt câu</span></div>
  <div class="journey"><div class="track"></div>${LEVELS.map((l,i)=>`<div class="stop" style="left:calc(40px + (100% - 80px) * ${N>1?i/(N-1):.5})">${orb(i,34)}<small>${E(l)}</small></div>`).join('')}
   <div class="ship" id="ship" style="left:40px">🚀</div></div>
  <div class="row" style="margin:16px 0 6px">
   ${nx?`<button class="btn pri" id="nxBtn">▶ Tiếp tục hành trình: ${E(nx.l)} · Bài ${nx.n}</button>`:'<span class="rank">🏁 Đã đi hết thiên hà!</span>'}
   <button class="btn" id="hRev">🔁 Ôn ${dueN} ${UNIT} đến hạn</button>
   <button class="btn" id="hWr">✍️ Đặt câu</button>
   <button class="btn dan" id="hTe">🔥 Phòng thi</button>
  </div>
  <h2>Chọn hành tinh (cấp độ)</h2>
  <div class="grid">${lvStat.map((s,i)=>`<div class="box lvcard" data-i="${i}">
    <div class="ph">${orb(i,60)}<div><div class="pn">${E(PNAME[planetOf(i)])}</div><span class="lvtag" style="margin:2px 0 0">${E(s.l)}</span></div></div>
    <div><b>${fmt(s.n)}</b> <span class="mut">${UNIT} · ${Math.ceil(s.n/PER)} bài</span></div>
    ${has('LVDESC')&&LVDESC[s.l]?`<div class="mut" style="font-size:13px">${E(LVDESC[s.l])}</div>`:''}
    <div class="bar"><i style="width:${s.n?s.s/s.n*100:0}%"></i></div><small class="mut">Đã học ${fmt(s.s)}/${fmt(s.n)} · đã nhớ ${fmt(s.k)}</small></div>`).join('')}</div>
  ${has('TYPES')?`<h2>Các dạng câu hỏi trong phòng thi</h2><div class="types">${TYPES.map((t,i)=>`<span style="animation-delay:${200+i*45}ms">${E(t)}</span>`).join('')}</div>`:''}
  ${FOOT}`;
  const $=id=>document.getElementById(id);
  if(nx)$('nxBtn').onclick=()=>openLesson(nx.l,nx);
  $('hRev').onclick=()=>go('review');$('hWr').onclick=()=>go('write');$('hTe').onclick=()=>go('test');
  app.querySelectorAll('.lvcard').forEach(c=>{c.onclick=()=>go('path',LEVELS[+c.dataset.i]);
    c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg) translateY(-4px)`};
    c.onmouseleave=()=>c.style.transform=''});
  if(has('countUp'))countUp($('wc'),WORDS.length,1200);else $('wc').textContent=fmt(WORDS.length);
  setTimeout(()=>{const sh=$('ship');if(sh)sh.style.left=`calc(40px + (100% - 80px) * ${shipPos})`},80);
};

/* ---------- LỘ TRÌNH THEO BÀI ---------- */
let curLv=S('lv',LEVELS[0]);if(!LEVELS.includes(curLv))curLv=LEVELS[0];
V.path=(l)=>{if(l&&LEVELS.includes(l))curLv=l;SS('lv',curLv);const ls=lessons(curLv),i0=LEVELS.indexOf(curLv),ws=BY[curLv]||[];
  app.innerHTML=`<div class="row" style="gap:16px">${orb(i0,72)}<div><div class="mut" style="font-size:11px;letter-spacing:2px;font-weight:800">${E(PNAME[planetOf(i0)].toUpperCase())}</div><h1 style="margin:0">${E(curLv)}</h1>
   <div class="mut">${fmt(ws.length)} ${UNIT} · ${ls.length} bài · đã học ${fmt(ws.filter(learned).length)} · đã nhớ ${fmt(ws.filter(remembered).length)}</div></div></div>
  <div class="row" style="margin:14px 0 18px">${LEVELS.map((x,i)=>`<button class="btn ${x===curLv?'pri':''}" data-lv="${i}">${E(x)}</button>`).join('')}</div>
  <div class="lessons">${ls.map((x,i)=>{const s=x.list.filter(learned).length,k=x.list.filter(remembered).length;
   return`<div class="lesson" data-i="${i}" role="button" tabindex="0"><span class="wb" data-w="${i}" title="Đặt câu với từ của bài này">✍️</span><b>Bài ${x.n}${k===x.list.length?' ✅':''}</b>
    <small style="font-size:15px" class="han">${E(x.list.slice(0,4).map(w=>w.w).join(' '))}${x.list.length>4?'…':''}</small>
    <span class="wc">${x.list.length} ${UNIT} · đã học ${s}/${x.list.length}</span><div class="bar"><i style="width:${s/x.list.length*100}%"></i></div></div>`}).join('')}</div>
  <p class="mut" style="margin-top:16px;font-size:13px">Mỗi bài ${PER} ${UNIT}, học theo tốc độ của bạn. "Đã nhớ" đẩy ${UNIT} lên hộp ôn xa hơn (1→3→7→16→35 ngày). Bấm ✍️ trên bài để luyện đặt câu.</p>`;
  app.querySelectorAll('[data-lv]').forEach(b=>b.onclick=()=>go('path',LEVELS[+b.dataset.lv]));
  app.querySelectorAll('.lesson').forEach(b=>{const open=e=>{if(e.target.closest('.wb'))return;openLesson(curLv,ls[+b.dataset.i])};b.onclick=open;b.onkeydown=e=>{if(e.key==='Enter')open(e)}});
  app.querySelectorAll('.wb').forEach(b=>b.onclick=e=>{e.stopPropagation();go('write',{lv:curLv,idx:+b.dataset.w})});
};

if(has('FX')&&FX.win){const w0=FX.win.bind(FX);FX.win=function(){w0();warp()}}

/* ---------- ✍️ ĐẶT CÂU ---------- */
let WKEY=null;
let wcfg=Object.assign({lv:LEVELS[0],idx:-1,n:5},S('wcfg',{}));
V.write=(arg)=>{
  if(arg&&arg.lv){wcfg.lv=arg.lv;wcfg.idx=arg.idx;SS('wcfg',wcfg);return runWrite()}
  if(!LEVELS.includes(wcfg.lv))wcfg.lv=LEVELS[0];
  const ls=lessons(wcfg.lv),st=stdOf(wcfg.lv),log=wlog();
  if(wcfg.idx>=ls.length)wcfg.idx=-1;
  app.innerHTML=`<h1>✍️ Trạm đặt câu</h1><p class="mut">Mỗi lượt chọn ngẫu nhiên các ${UNIT} đơn lẻ trong bài, bạn tự viết câu. Máy chấm theo chuẩn ${LANG==='zh'?'HSK':LANG==='en'?'IELTS / CEFR':'JLPT'} của cấp: có dùng đúng ${UNIT} · đủ độ dài · dấu câu · ⭐ thử thách ngữ pháp. Sau đó so với câu mẫu.</p>
  <div class="box" style="margin-top:16px"><b>Hành tinh (cấp)</b><div class="cfg" style="margin-top:10px">${LEVELS.map((l,i)=>`<button data-l="${i}" class="${l===wcfg.lv?'on':''}">${E(l)}</button>`).join('')}</div>
   <div class="std-box" style="margin-top:16px"><div class="std-badge">${E(st.badge)}</div><div style="line-height:1.7"><b>Chuẩn câu:</b> ${E(st.goal)}<br>
    <span class="mut">Tối thiểu ${st.min} ${st.unit} · ⭐ Thử thách: ${E(st.chTxt)}</span></div></div>
   <div class="row" style="margin-top:16px"><b>Bài</b>
    <select id="wsel" class="btn" style="min-width:180px"><option value="-1">🎲 Ngẫu nhiên cả hành tinh</option>${ls.map((x,i)=>`<option value="${i}" ${i===wcfg.idx?'selected':''}>Bài ${x.n} · ${x.list.length} ${UNIT}</option>`).join('')}</select>
    <b style="margin-left:8px">Số câu</b><div class="pill" id="wn">${[3,5,10].map(n=>`<button data-n="${n}" class="${wcfg.n===n?'on':''}">${n}</button>`).join('')}</div>
    <button class="btn pri" id="wgo" style="margin-left:auto">🚀 Phóng tàu</button></div></div>
  <h2>Nhật ký phi hành (${log.length})</h2><div class="box">${log.length?log.slice(0,40).map(x=>`<div class="logrow"><span class="stars">${'★'.repeat(x.s)}<span class="off">${'★'.repeat(3-x.s)}</span></span>
    <span class="tag">${E(x.lv)}</span><b class="han">${E(x.w)}</b> — <span class="han">${E(x.t)}</span> <span class="mut" style="font-size:12px">${new Date(x.d).toLocaleDateString('vi-VN')}</span></div>`).join(''):'<p class="mut">Chưa có câu nào. Phóng tàu thôi!</p>'}
   ${log.length?'<div class="row" style="margin-top:10px"><button class="btn dan" id="wclr">Xoá nhật ký</button></div>':''}</div>`;
  app.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{wcfg.lv=LEVELS[+b.dataset.l];wcfg.idx=-1;SS('wcfg',wcfg);V.write()});
  app.querySelectorAll('#wn button').forEach(b=>b.onclick=()=>{wcfg.n=+b.dataset.n;SS('wcfg',wcfg);V.write()});
  document.getElementById('wsel').onchange=e=>{wcfg.idx=+e.target.value;SS('wcfg',wcfg)};
  document.getElementById('wgo').onclick=()=>{warp();runWrite()};
  const c=document.getElementById('wclr');if(c)c.onclick=()=>{if(confirm('Xoá toàn bộ nhật ký đặt câu?')){SS('wlog',[]);V.write()}};
};
function runWrite(){
  const ls=lessons(wcfg.lv),lv=wcfg.lv,st=stdOf(lv);
  const src=wcfg.idx>=0&&ls[wcfg.idx]?ls[wcfg.idx].list:(BY[lv]||[]);
  const title=wcfg.idx>=0&&ls[wcfg.idx]?`${lv} · Bài ${ls[wcfg.idx].n}`:`${lv} · Ngẫu nhiên`;
  const items=MIX(src.filter(w=>w&&w.w)).slice(0,Math.min(wcfg.n,src.length)).map(w=>({w,res:null,text:''}));
  if(!items.length){go('write');return}
  let i=0;
  const $=id=>document.getElementById(id);
  function render(){
    if(i>=items.length)return done();
    const it=items[i],w=it.w,r=it.res;
    app.innerHTML=`<div class="topbar"><div class="row"><button class="chip" id="wq">✕ Về trạm</button><span class="crumb">✍️ ${E(title.toUpperCase())}</span></div><span class="std-badge" style="font-size:13px;padding:6px 12px">${E(st.badge)}</span></div>
    <div class="wdots">${items.map((x,j)=>`<i class="${j<i?'done':j===i?'on':''}"></i>`).join('')}</div>
    <div class="card wcard" id="wc">
     <div class="kicker">ĐẶT CÂU · ${i+1}/${items.length}</div>
     <div class="word han" style="margin-top:14px">${E(w.w)}</div>
     <div class="ipa">${E(readOf(w))}</div><div class="pos">${E(subOf(w))}${w.pos?` · ${E(w.pos)}`:''}</div>
     <p class="mut" style="margin:16px 0 8px;font-size:14px">Viết 1 câu ${LANG==='en'?'tiếng Anh':LANG==='zh'?'tiếng Trung':'tiếng Nhật'} có dùng <b style="color:var(--acc)">${E(w.w)}</b> · tối thiểu ${st.min} ${st.unit} · ⭐ ${E(st.chTxt)}</p>
     <textarea id="wt" class="han" spellcheck="false" placeholder="${LANG==='en'?'Write your sentence…':LANG==='zh'?'写一个句子…':'文を書いてください…'}" ${r?'disabled':''}>${E(it.text)}</textarea>
     <div id="wr">${r?resHTML(it):''}</div>
     <div class="row" style="justify-content:space-between;margin-top:16px">
      <div class="row"><button class="btn" id="wspk">🔊 Nghe ${UNIT}</button>${r?'<button class="btn" id="wme">🗣️ Đọc câu của tôi</button>':''}</div>
      ${r?`<div class="row"><button class="btn" id="wretry">↺ Viết lại</button><button class="btn pri" id="wnext">${i===items.length-1?'🏁 Hoàn thành':'Câu tiếp →'}</button></div>`
         :`<div class="row"><button class="btn" id="wskip">Bỏ qua</button><button class="btn pri" id="wchk">Chấm ↵</button></div>`}
     </div></div>
    <div class="keys"><span><kbd>Ctrl</kbd>+<kbd>Enter</kbd>Chấm / Câu tiếp</span><span><kbd>Ctrl</kbd>+<kbd>Space</kbd>Nghe</span></div>`;
    const ta=$('wt');if(!r)setTimeout(()=>ta.focus(),30);
    ta.oninput=()=>it.text=ta.value;
    $('wq').onclick=()=>go('write');
    $('wspk').onclick=()=>say(w.w);
    if($('wme'))$('wme').onclick=()=>say(it.text);
    if($('wchk'))$('wchk').onclick=check;
    if($('wskip'))$('wskip').onclick=()=>{i++;render()};
    if($('wretry'))$('wretry').onclick=()=>{it.res=null;render()};
    if($('wnext'))$('wnext').onclick=()=>{i++;render()};
  }
  function resHTML(it){const r=it.res,w=it.w;
    return`<div class="usage flipin" style="margin-top:14px;display:block">
      <div class="row" style="justify-content:space-between"><span class="stars">${'★'.repeat(r.stars)}<span class="off">${'★'.repeat(3-r.stars)}</span></span><b>${r.stars===3?'🌟 Hoàn hảo!':r.stars===2?'👍 Tốt, thêm thử thách để lấy ⭐ thứ 3':r.stars===1?'🙂 Đạt, hãy viết dài và đủ ý hơn':'🛰️ Chưa đạt – thử lại nhé'}</b></div>
      <div class="checks">${r.R.map(([ok,t])=>`<div class="${ok?'ok':'no'}">${ok?'✓':'✗'} <span>${t}</span></div>`).join('')}
       <div class="${r.ch.length?'bonus':'no'}">${r.ch.length?'⭐':'☆'} <span>Thử thách ngữ pháp: ${r.ch.length?'đã dùng <b>'+E(r.ch.join(', '))+'</b>':E(r.st.chTxt)}</span></div>
       ${r.copy?'<div class="no">⚠ Câu trùng câu mẫu – hãy tự viết câu của bạn.</div>':''}</div>
      ${w.ex?`<div style="margin-top:12px;font-size:14px;line-height:1.7"><span class="tag">CÂU MẪU</span><span class="han">${E(w.ex)}</span>${w.exe&&w.exe!==w.ex?`<br><span class="mut">${E(w.exe)}</span>`:''}</div>`:''}
      <div class="mut" style="font-size:12px;margin-top:8px">Máy chấm hình thức (từ, độ dài, cấu trúc) – ngữ pháp/ý nghĩa bạn tự đối chiếu câu mẫu hoặc nhờ giáo viên.</div></div>`}
  function check(){const it=items[i],ta=$('wt');it.text=ta.value;if(!it.text.trim()){fx('bad');fx('cls',ta,'shake');return}
    it.res=grade(it.text,it.w,lv);
    const log=wlog();log.unshift({w:it.w.w,t:it.text.trim().slice(0,200),s:it.res.stars,lv,d:Date.now()});SS('wlog',log.slice(0,300));
    render();const c=$('wc');
    if(it.res.stars>=2){fx('ok');fx('at',c,it.res.stars*20);fx('cls',c,'glow');if(it.res.stars===3)try{COSMOS.shower(10)}catch(e){}}else{fx('bad');fx('cls',c,'flash-red')}}
  function done(){const tot=items.reduce((a,x)=>a+(x.res?x.res.stars:0),0),max=items.length*3;
    fx('win');fx('rain',120);
    app.innerHTML=`<div class="box" style="text-align:center;padding:44px"><h1 class="hero">🏁 Hạ cánh: ${E(title)}</h1>
     <div class="stars" style="font-size:40px;margin:14px 0">${tot} / ${max} ★</div>
     <p class="mut">${tot>=max*.8?'Xuất sắc – sẵn sàng bay sang hành tinh kế tiếp!':tot>=max*.5?'Ổn rồi, luyện thêm cấu trúc thử thách nhé.':'Hãy ôn lại bài rồi quay lại trạm.'}</p>
     <div class="row" style="justify-content:center;margin-top:16px"><button class="btn pri" id="wag">🎲 Bộ từ mới</button><button class="btn" id="wbk">Về trạm</button><button class="btn" id="wpt">Lộ trình</button></div></div>
     <h2>Câu của bạn</h2><div class="box">${items.map(x=>`<div class="logrow"><span class="stars" style="font-size:18px">${'★'.repeat(x.res?x.res.stars:0)}<span class="off">${'★'.repeat(3-(x.res?x.res.stars:0))}</span></span> <b class="han">${E(x.w.w)}</b> — <span class="han">${E(x.text||'(bỏ qua)')}</span></div>`).join('')}</div>`;
    $('wag').onclick=()=>{warp();runWrite()};$('wbk').onclick=()=>go('write');$('wpt').onclick=()=>go('path',lv);
    try{if(tot>=max*.8&&COSMOS.ufo)COSMOS.ufo()}catch(e){}}
  const key=e=>{
    if(e.ctrlKey&&e.key==='Enter'){e.preventDefault();const b=$('wchk')||$('wnext');if(b)b.click()}
    else if(e.ctrlKey&&e.key===' '){e.preventDefault();if(items[i])say(items[i].w.w)}};
  if(WKEY)document.removeEventListener('keydown',WKEY);WKEY=key;
  document.addEventListener('keydown',key);
  if(has('cleanup'))try{cleanup=()=>{document.removeEventListener('keydown',key);if(WKEY===key)WKEY=null}}catch(e){}
  render();
}

/* ---------- tab điều hướng ---------- */
const nav=document.getElementById('nav');
if(nav&&!nav.querySelector('[data-v="write"]')){
  const b=document.createElement('button');b.dataset.v='write';b.textContent='✍️ Đặt câu';b.onclick=()=>go('write');
  const t=nav.querySelector('[data-v="test"]');nav.insertBefore(b,t||null);
}
document.querySelectorAll('.brand small').forEach(s=>{s.textContent=s.textContent.replace(/\s*·?\s*\d+\s*ngày/gi,'')});

window.LF_PRACTICE={grade,containsTarget,stdOf,LANG};
go('home');
})();

````

### grammar\data.js
````js
/* LingoForge · dữ liệu ngữ pháp trọng tâm — mỗi điểm: [mẫu, giải thích, ví dụ, dịch]
   Tổng hợp theo khung tham chiếu phổ biến (CEFR / HSK 3.0 / JLPT); không phải danh sách chính thức. */
window.LF_GRAMMAR = {
en: { name: 'English', fw: 'CEFR', levels: [
 { lv: 'A1', t: 'Sơ cấp – nền móng', items: [
  ['to be: am / is / are', 'Giới thiệu, mô tả trạng thái, nghề nghiệp, vị trí.', 'She is a nurse. We are at home.', 'Cô ấy là y tá. Chúng tôi ở nhà.'],
  ['Present Simple', 'Thói quen, sự thật. Ngôi 3 số ít thêm -s/-es; phủ định don\'t/doesn\'t.', 'He works in Hanoi. I don\'t drink coffee.', 'Anh ấy làm việc ở HN. Tôi không uống cà phê.'],
  ['Present Continuous', 'Việc đang diễn ra lúc nói: am/is/are + V-ing.', 'I\'m reading now.', 'Bây giờ tôi đang đọc.'],
  ['There is / There are', 'Có cái gì ở đâu.', 'There are two cats in the room.', 'Có hai con mèo trong phòng.'],
  ['can / can\'t', 'Khả năng, xin phép.', 'Can you swim? – Yes, I can.', 'Bạn biết bơi không? – Có.'],
  ['Danh từ số nhiều & a/an/the', 'a/an: lần đầu nhắc, không xác định; the: đã xác định.', 'I have a dog. The dog is black.', 'Tôi có một con chó. Con chó đó màu đen.'],
  ['Đại từ & tính từ sở hữu', 'I/me/my/mine, he/him/his…', 'This is my book. It\'s mine.', 'Đây là sách của tôi.'],
  ['Giới từ thời gian/nơi chốn', 'at 7 o\'clock, on Monday, in May · in/on/under/next to.', 'The keys are on the table.', 'Chìa khoá ở trên bàn.'],
  ['Câu hỏi Wh-', 'What/Where/When/Who/Why/How + trợ động từ + S + V?', 'Where do you live?', 'Bạn sống ở đâu?'],
  ['Past Simple (to be + có quy tắc)', 'was/were; V-ed cho quá khứ đã kết thúc.', 'I was tired. We watched a film.', 'Tôi đã mệt. Chúng tôi đã xem phim.'] ]},
 { lv: 'A2', t: 'Sơ cấp – giao tiếp hằng ngày', items: [
  ['Past Simple bất quy tắc', 'go→went, see→saw… Phủ định didn\'t + V.', 'She didn\'t come yesterday.', 'Hôm qua cô ấy không đến.'],
  ['Past Continuous', 'Đang làm gì tại một thời điểm quá khứ; hay đi với when/while.', 'I was cooking when he called.', 'Tôi đang nấu thì anh ấy gọi.'],
  ['Tương lai: will / be going to', 'will: quyết định tức thì, dự đoán; going to: dự định có sẵn.', 'I\'m going to visit Japan next year.', 'Năm sau tôi định đi Nhật.'],
  ['Present Perfect (cơ bản)', 'have/has + V3: trải nghiệm, kết quả tới hiện tại; ever/never/just/already/yet.', 'Have you ever been to Seoul?', 'Bạn đã từng đến Seoul chưa?'],
  ['So sánh hơn / nhất', '-er/-est, more/most; as … as.', 'This phone is cheaper than that one.', 'Điện thoại này rẻ hơn cái kia.'],
  ['Động từ khuyết thiếu', 'must / have to / should / might.', 'You should sleep earlier.', 'Bạn nên ngủ sớm hơn.'],
  ['Lượng từ', 'some/any, much/many, a lot of, a few/a little.', 'How much water do we have?', 'Mình còn bao nhiêu nước?'],
  ['Trạng từ tần suất', 'always/usually/often/sometimes/never – đứng trước V thường, sau to be.', 'I usually walk to work.', 'Tôi thường đi bộ đi làm.'],
  ['V-ing & to V', 'like/enjoy + V-ing; want/need/decide + to V.', 'I enjoy learning languages.', 'Tôi thích học ngoại ngữ.'],
  ['Câu điều kiện loại 1', 'If + hiện tại, will + V: có thể xảy ra.', 'If it rains, we\'ll stay home.', 'Nếu mưa, ta ở nhà.'] ]},
 { lv: 'B1', t: 'Trung cấp – tự lập', items: [
  ['Present Perfect Continuous', 'have been + V-ing: kéo dài đến nay, nhấn quá trình.', 'I\'ve been studying for 3 hours.', 'Tôi đã học suốt 3 tiếng.'],
  ['Past Perfect', 'had + V3: việc xảy ra trước một việc quá khứ khác.', 'The train had left when we arrived.', 'Tàu đã chạy khi chúng tôi đến.'],
  ['Câu điều kiện loại 2', 'If + quá khứ, would + V: giả định trái hiện tại.', 'If I had more time, I would travel.', 'Nếu có thêm thời gian tôi sẽ đi du lịch.'],
  ['Bị động (hiện tại/quá khứ)', 'be + V3; nhấn vào đối tượng chịu tác động.', 'The bridge was built in 1902.', 'Cây cầu được xây năm 1902.'],
  ['Mệnh đề quan hệ', 'who/which/that/where/whose.', 'The man who lives next door is a doctor.', 'Người sống cạnh nhà là bác sĩ.'],
  ['Câu tường thuật (cơ bản)', 'Lùi thì: said (that)…, told sb (that)…', 'She said she was busy.', 'Cô ấy nói cô ấy bận.'],
  ['used to', 'Thói quen trong quá khứ, nay không còn.', 'I used to play football.', 'Tôi từng hay chơi bóng.'],
  ['Modal suy đoán hiện tại', 'must / might / can\'t + V.', 'He must be tired.', 'Chắc anh ấy mệt rồi.'],
  ['Phrasal verbs thông dụng', 'look after, give up, find out, turn on…', 'I gave up smoking.', 'Tôi đã bỏ thuốc.'],
  ['Liên từ & từ nối', 'although, however, because of, so that, unless.', 'Although it was late, we kept working.', 'Dù muộn, chúng tôi vẫn làm.'] ]},
 { lv: 'B2', t: 'Trung cao cấp – thành thạo (≈ IELTS 5.5–6.5)', items: [
  ['Câu điều kiện loại 3 & hỗn hợp', 'If + had V3, would have V3; hỗn hợp quá khứ→hiện tại.', 'If I had studied, I would have passed.', 'Nếu đã học thì tôi đã đỗ.'],
  ['wish / if only', 'Ước trái hiện tại (quá khứ đơn), trái quá khứ (had V3).', 'I wish I had listened to you.', 'Ước gì tôi đã nghe bạn.'],
  ['Modal hoàn thành', 'should have / must have / might have / can\'t have + V3.', 'You should have told me.', 'Lẽ ra bạn nên nói tôi.'],
  ['Bị động nâng cao', 'have sth done; It is said that… / He is said to…', 'I had my car repaired.', 'Tôi mang xe đi sửa.'],
  ['Future Continuous / Perfect', 'will be V-ing; will have V3 (by + thời điểm).', 'By 2030 I will have graduated.', 'Đến 2030 tôi sẽ tốt nghiệp xong.'],
  ['Mệnh đề quan hệ không xác định & rút gọn', 'Dấu phẩy + which/who; rút gọn bằng V-ing/V3.', 'Students living nearby walk to school.', 'SV sống gần đi bộ đến trường.'],
  ['Tường thuật đầy đủ', 'Câu hỏi, mệnh lệnh; động từ: suggest, advise, deny, admit…', 'He denied taking the money.', 'Anh ta phủ nhận lấy tiền.'],
  ['Danh động từ & nguyên mẫu đổi nghĩa', 'stop/remember/try/regret + V-ing vs to V.', 'Remember to lock the door.', 'Nhớ khoá cửa.'],
  ['Từ nối học thuật', 'whereas, nevertheless, consequently, in spite of.', 'Prices rose; consequently, sales fell.', 'Giá tăng, do đó doanh số giảm.'],
  ['Cấu trúc nhấn mạnh (cleft)', 'It is/was … that …; What … is …', 'What I need is more practice.', 'Thứ tôi cần là luyện thêm.'] ]},
 { lv: 'C1', t: 'Cao cấp – hiệu quả (≈ IELTS 7–8)', items: [
  ['Đảo ngữ', 'Never/Rarely/Not only/No sooner/Hardly + trợ động từ + S.', 'Not only did he win, but he also broke the record.', 'Anh ấy không chỉ thắng mà còn phá kỷ lục.'],
  ['Điều kiện đảo ngữ', 'Should/Were/Had + S… thay cho If.', 'Had I known, I would have helped.', 'Nếu biết, tôi đã giúp.'],
  ['Giả định (subjunctive)', 'suggest/insist/it is essential that + S + V nguyên mẫu.', 'It is vital that he be informed.', 'Điều cốt yếu là anh ấy phải được báo.'],
  ['Danh từ hoá', 'Chuyển V/adj → N cho văn phong học thuật.', 'The reduction of emissions is urgent.', 'Việc giảm khí thải là cấp bách.'],
  ['Mệnh đề phân từ', 'Having + V3…, V3…, V-ing… thay mệnh đề trạng ngữ.', 'Having finished the report, she left.', 'Làm xong báo cáo, cô ấy ra về.'],
  ['Hedging (nói giảm, thận trọng)', 'tend to, appear to, it could be argued that, arguably.', 'This appears to be the main cause.', 'Đây có vẻ là nguyên nhân chính.'],
  ['Collocation & cụm cố định', 'pose a threat, draw a conclusion, bear in mind.', 'Bear in mind that time is limited.', 'Hãy nhớ thời gian có hạn.'],
  ['Mạo từ nâng cao', 'Danh từ trừu tượng, tổng quát vs cụ thể, zero article.', 'Education is a right.', 'Giáo dục là một quyền.'] ]},
 { lv: 'C2', t: 'Thành thạo – gần bản ngữ', items: [
  ['Đảo ngữ hiếm', 'So/Such…that, Only when/Little did…', 'Little did she know what awaited her.', 'Cô ấy chẳng hề biết điều gì đang chờ.'],
  ['Ellipsis & substitution', 'Lược bỏ, thay bằng so/do/one để tránh lặp.', 'I hoped she would come, and she did.', 'Tôi mong cô ấy đến, và cô ấy đã đến.'],
  ['Fronting & tách câu', 'Đưa thành phần lên đầu để nhấn mạnh/liên kết.', 'Strange as it may seem, it worked.', 'Kỳ lạ thay, nó hiệu quả.'],
  ['Thức giả định cổ & cố định', 'Be that as it may, Come what may, Suffice it to say.', 'Come what may, we\'ll finish.', 'Dù thế nào ta cũng sẽ làm xong.'],
  ['Sắc thái modal', 'needn\'t have vs didn\'t need to; would rather/sooner.', 'You needn\'t have bought it.', 'Lẽ ra bạn không cần mua.'],
  ['Thành ngữ & register', 'Chuyển đổi trang trọng ↔ thân mật đúng ngữ cảnh.', 'It\'s not my cup of tea.', 'Không phải gu của tôi.'] ]} ]},

zh: { name: '中文', fw: 'HSK', levels: [
 { lv: 'HSK 1', t: 'Nhập môn', items: [
  ['A 是 B', 'Câu phán đoán "là"; phủ định 不是.', '我是越南人。', 'Tôi là người Việt Nam.'],
  ['…吗？', 'Câu hỏi có/không, thêm 吗 cuối câu.', '你是老师吗？', 'Bạn là giáo viên à?'],
  ['不 / 没', '不: phủ định hiện tại/tương lai, ý muốn; 没: phủ định 有 và quá khứ.', '我不去。我没有钱。', 'Tôi không đi. Tôi không có tiền.'],
  ['的 sở hữu', 'Danh từ/đại từ + 的 + danh từ.', '这是我的书。', 'Đây là sách của tôi.'],
  ['Từ để hỏi', '什么、谁、哪儿、几、多少、怎么.', '你叫什么名字？', 'Bạn tên là gì?'],
  ['Số + lượng từ + danh từ', '个、本、口… Bắt buộc có lượng từ.', '三本书', 'ba quyển sách'],
  ['在 + nơi chốn', 'Ở đâu / làm gì ở đâu.', '我在家看书。', 'Tôi đọc sách ở nhà.'],
  ['很 + tính từ', 'Câu vị ngữ tính từ, thường cần 很.', '今天很冷。', 'Hôm nay lạnh.'],
  ['想 / 会 / 能', 'Muốn / biết (học được) / có thể.', '我会说汉语。', 'Tôi biết nói tiếng Trung.'],
  ['了 (đã xảy ra)', 'Hoàn thành hành động.', '我买了一个苹果。', 'Tôi đã mua một quả táo.'] ]},
 { lv: 'HSK 2', t: 'Sơ cấp', items: [
  ['正在…呢', 'Đang làm gì.', '他正在睡觉呢。', 'Anh ấy đang ngủ.'],
  ['过', 'Trải nghiệm đã từng.', '我去过北京。', 'Tôi từng đến Bắc Kinh.'],
  ['比 so sánh', 'A 比 B + adj (+ mức độ).', '他比我高一点儿。', 'Anh ấy cao hơn tôi một chút.'],
  ['要…了 / 快…了', 'Sắp xảy ra.', '快下雨了。', 'Sắp mưa rồi.'],
  ['Bổ ngữ trình độ 得', 'V + 得 + đánh giá.', '你说得很好。', 'Bạn nói rất tốt.'],
  ['因为…所以…', 'Vì… nên…', '因为下雨，所以我没去。', 'Vì mưa nên tôi không đi.'],
  ['虽然…但是…', 'Tuy… nhưng…', '虽然很累，但是很开心。', 'Tuy mệt nhưng vui.'],
  ['还是 / 或者', '还是: hỏi lựa chọn; 或者: liệt kê trong câu kể.', '你喝茶还是咖啡？', 'Bạn uống trà hay cà phê?'],
  ['就 / 才', '就: sớm, nhanh; 才: muộn, chậm hơn dự kiến.', '他八点就来了。', 'Mới 8 giờ anh ấy đã đến.'],
  ['Câu liên động', 'Chủ ngữ + V1 + V2 (mục đích).', '我去商店买东西。', 'Tôi đi cửa hàng mua đồ.'] ]},
 { lv: 'HSK 3', t: 'Trung sơ cấp', items: [
  ['把 câu', 'S + 把 + O + V + thành phần khác: xử lý đối tượng.', '我把作业做完了。', 'Tôi đã làm xong bài tập.'],
  ['被 bị động', 'O + 被 (+ người) + V + thành phần khác.', '我的手机被偷了。', 'Điện thoại tôi bị trộm.'],
  ['Bổ ngữ kết quả', 'V + 完/好/懂/到/见…', '我听懂了。', 'Tôi nghe hiểu rồi.'],
  ['Bổ ngữ xu hướng', 'V + 来/去, 上来/下去/出来…', '他走进来了。', 'Anh ấy đi vào rồi.'],
  ['Bổ ngữ khả năng', 'V + 得/不 + bổ ngữ.', '我看不懂。', 'Tôi đọc không hiểu.'],
  ['越来越 / 越…越…', 'Ngày càng / càng… càng…', '天气越来越热。', 'Trời ngày càng nóng.'],
  ['一边…一边…', 'Vừa… vừa…', '他一边吃饭一边看手机。', 'Anh ấy vừa ăn vừa xem điện thoại.'],
  ['除了…以外', 'Ngoài… ra (还: bao gồm; 都: loại trừ).', '除了他以外，大家都来了。', 'Trừ anh ấy, mọi người đều đến.'],
  ['如果…就…', 'Nếu… thì…', '如果有时间，我就去。', 'Nếu có thời gian tôi sẽ đi.'],
  ['是…的', 'Nhấn mạnh thời gian/nơi/cách thức của việc đã xảy ra.', '我是坐飞机来的。', 'Tôi đến bằng máy bay.'] ]},
 { lv: 'HSK 4', t: 'Trung cấp', items: [
  ['不但…而且…', 'Không những… mà còn…', '她不但聪明，而且很努力。', 'Cô ấy không chỉ thông minh mà còn chăm chỉ.'],
  ['即使…也…', 'Cho dù… cũng…', '即使下雨，我也去。', 'Dù mưa tôi vẫn đi.'],
  ['只要…就… / 只有…才…', 'Chỉ cần… là… / Chỉ có… mới…', '只有努力才能成功。', 'Chỉ có nỗ lực mới thành công.'],
  ['连…都/也…', 'Ngay cả… cũng…', '他连饭都没吃。', 'Anh ấy đến cơm cũng chưa ăn.'],
  ['既然…就…', 'Đã… thì…', '既然来了，就多玩几天。', 'Đã đến thì chơi thêm vài hôm.'],
  ['无论…都…', 'Bất kể… đều…', '无论多难，我都坚持。', 'Dù khó mấy tôi cũng kiên trì.'],
  ['Câu hỏi phản vấn', '难道…吗？/ 不是…吗？', '难道你不知道吗？', 'Lẽ nào bạn không biết?'],
  ['Bổ ngữ xu hướng nghĩa mở rộng', '起来 (bắt đầu/nhận xét), 下去 (tiếp tục), 出来 (nhận ra).', '看起来很好吃。', 'Trông có vẻ ngon.'],
  ['…的话', 'Nếu… (khẩu ngữ).', '你忙的话，我们改天吧。', 'Nếu bạn bận thì để hôm khác.'],
  ['再…也…', 'Dù… đến mấy cũng…', '再忙也要吃饭。', 'Bận mấy cũng phải ăn.'] ]},
 { lv: 'HSK 5', t: 'Trung cao cấp', items: [
  ['以…为…', 'Lấy… làm…', '以学生为中心。', 'Lấy học sinh làm trung tâm.'],
  ['与其…不如…', 'Thà… còn hơn…', '与其等，不如自己去。', 'Thay vì chờ, tự đi còn hơn.'],
  ['宁可…也不…', 'Thà… chứ không…', '我宁可走路，也不坐他的车。', 'Tôi thà đi bộ chứ không đi xe hắn.'],
  ['否则 / 要不然', 'Nếu không thì…', '快走，否则要迟到了。', 'Đi nhanh, không thì muộn.'],
  ['何况', 'Huống hồ…', '大人都搬不动，何况孩子。', 'Người lớn còn không khiêng nổi, huống chi trẻ con.'],
  ['不管…都 / 尽管…还是…', 'Bất kể / Mặc dù…', '尽管很累，他还是加班了。', 'Dù rất mệt anh ấy vẫn tăng ca.'],
  ['在…下 / 在…上', 'Dưới (sự…) / Về mặt…', '在老师的帮助下，我进步了。', 'Nhờ thầy giúp tôi đã tiến bộ.'],
  ['Bổ ngữ động lượng/thời lượng', 'V + 了 + 一次/三个小时…', '我学了三年汉语。', 'Tôi học tiếng Trung 3 năm.'],
  ['于是 / 从而', 'Thế là / Từ đó.', '他努力学习，从而通过了考试。', 'Cậu ấy chăm học, nhờ vậy đã đỗ.'],
  ['Thành ngữ 4 chữ (成语) cơ bản', '一举两得、半途而废、自言自语…', '这是一举两得的办法。', 'Đây là cách một công đôi việc.'] ]},
 { lv: 'HSK 6', t: 'Cao cấp', items: [
  ['之所以…是因为…', 'Sở dĩ… là vì…', '之所以成功，是因为坚持。', 'Sở dĩ thành công là vì kiên trì.'],
  ['固然…但…', 'Tuy hẳn là… nhưng…', '钱固然重要，但不是一切。', 'Tiền tất nhiên quan trọng nhưng không phải tất cả.'],
  ['不至于', 'Chưa đến mức…', '他不至于这么做吧。', 'Anh ấy chắc không đến mức làm vậy.'],
  ['与其说…不如说…', 'Nói là… chi bằng nói là…', '与其说是运气，不如说是实力。', 'Nói là may mắn, chẳng bằng nói là thực lực.'],
  ['以免 / 免得', 'Để tránh…', '早点出发，以免堵车。', 'Đi sớm để tránh kẹt xe.'],
  ['书面语: 之、其、乃、则', 'Hư từ văn viết trang trọng.', '其原因在于管理不善。', 'Nguyên nhân nằm ở quản lý kém.'],
  ['Cấu trúc 动不动就 / 一…就…', 'Hơi tí là… / Hễ… là…', '他动不动就生气。', 'Hơi tí là anh ta nổi giận.'],
  ['Thành ngữ & tục ngữ nâng cao', 'Dùng đúng sắc thái, văn cảnh trang trọng.', '这件事可谓一波三折。', 'Việc này có thể nói là lắm trắc trở.'] ]} ]},

ja: { name: '日本語', fw: 'JLPT', levels: [
 { lv: 'N5', t: 'Nhập môn', items: [
  ['AはBです', 'A là B; phủ định ではありません.', 'わたしはベトナム人です。', 'Tôi là người Việt Nam.'],
  ['Trợ từ を・に・で・へ・と', 'を: tân ngữ; に: thời điểm/đích; で: nơi hành động/phương tiện; へ: hướng; と: cùng.', 'バスで会社へ行きます。', 'Tôi đi đến công ty bằng xe buýt.'],
  ['〜ます / 〜ません / 〜ました', 'Thể lịch sự hiện tại, phủ định, quá khứ.', '昨日、映画を見ました。', 'Hôm qua tôi đã xem phim.'],
  ['Tính từ い / な', 'Chia phủ định, quá khứ: 高くない、静かじゃない.', 'この部屋は静かです。', 'Căn phòng này yên tĩnh.'],
  ['あります / います', 'Có (vật / người, động vật).', '机の上に猫がいます。', 'Trên bàn có con mèo.'],
  ['〜たい', 'Muốn làm gì.', '日本へ行きたいです。', 'Tôi muốn đi Nhật.'],
  ['Thể て + ください / います', 'Nhờ vả; đang làm.', 'ちょっと待ってください。', 'Vui lòng đợi một chút.'],
  ['〜てもいい / 〜てはいけない', 'Được phép / Không được.', 'ここで写真を撮ってもいいですか。', 'Chụp ảnh ở đây được không?'],
  ['〜ましょう / 〜ませんか', 'Rủ rê, đề nghị.', '一緒に昼ご飯を食べませんか。', 'Cùng ăn trưa nhé?'],
  ['〜から (lý do) / 〜が (nhưng)', 'Vì… / …nhưng…', '暑いですから、窓を開けます。', 'Vì nóng nên tôi mở cửa sổ.'] ]},
 { lv: 'N4', t: 'Sơ cấp', items: [
  ['Thể thông thường (普通形)', 'Dạng từ điển, ない, た, なかった.', '明日行かない？', 'Mai không đi à?'],
  ['Thể khả năng', '〜られる / 〜える: có thể.', '漢字が読めます。', 'Tôi đọc được kanji.'],
  ['Thể ý chí + と思う', '〜よう(と思う): định làm.', '来年、日本へ行こうと思います。', 'Năm sau tôi định đi Nhật.'],
  ['Điều kiện 〜たら / 〜ば / 〜と / 〜なら', 'Nếu… (sắc thái khác nhau).', '春になると、花が咲きます。', 'Cứ đến xuân là hoa nở.'],
  ['Bị động 〜られる', 'Bị/được ai làm gì.', '先生に褒められました。', 'Tôi được thầy khen.'],
  ['Sai khiến 〜させる', 'Bắt/cho phép ai làm.', '子どもに野菜を食べさせます。', 'Bắt con ăn rau.'],
  ['あげる / くれる / もらう', 'Cho – nhận (cả 〜てあげる…).', '友達が本を貸してくれました。', 'Bạn đã cho tôi mượn sách.'],
  ['〜そうです', 'Trông có vẻ (様態) / Nghe nói (伝聞).', 'このケーキはおいしそうです。', 'Bánh này trông ngon.'],
  ['〜ようにする / 〜ようになる', 'Cố gắng để… / Trở nên có thể…', '毎日運動するようにしています。', 'Tôi cố gắng tập thể dục mỗi ngày.'],
  ['〜てしまう / 〜ておく', 'Lỡ… xong mất / Làm sẵn.', '宿題を忘れてしまいました。', 'Tôi lỡ quên bài tập.'] ]},
 { lv: 'N3', t: 'Trung cấp', items: [
  ['〜ようだ / 〜らしい / 〜みたい', 'Có vẻ như (suy đoán dựa trên căn cứ).', '彼は忙しいらしい。', 'Nghe chừng anh ấy bận.'],
  ['〜ばかり', 'Chỉ toàn / Vừa mới (たばかり).', '日本に来たばかりです。', 'Tôi vừa mới đến Nhật.'],
  ['〜ところ', 'Sắp / đang / vừa (る・ている・た ところ).', '今出かけるところです。', 'Tôi đang chuẩn bị ra ngoài.'],
  ['〜わけ(だ/ではない/がない)', 'Thảo nào / Không hẳn / Không lý nào.', 'そんなわけがない。', 'Không đời nào có chuyện đó.'],
  ['〜ことにする / 〜ことになる', 'Tự quyết định / Được quyết định.', '転職することにしました。', 'Tôi đã quyết định chuyển việc.'],
  ['〜によって / 〜について / 〜に対して', 'Tuỳ theo, bởi / Về / Đối với.', '国によって習慣が違う。', 'Tuỳ nước mà phong tục khác nhau.'],
  ['〜ても / 〜のに', 'Cho dù… / Vậy mà…', '勉強したのに、合格できなかった。', 'Đã học vậy mà không đỗ.'],
  ['〜うちに', 'Trong khi còn… (tranh thủ).', '若いうちに旅行したい。', 'Muốn đi du lịch khi còn trẻ.'],
  ['〜させられる (sai khiến bị động)', 'Bị bắt phải làm.', '上司に残業させられた。', 'Bị sếp bắt tăng ca.'],
  ['Kính ngữ cơ bản', '尊敬語 (いらっしゃる…) / 謙譲語 (参る…).', '社長はもうお帰りになりました。', 'Giám đốc đã về rồi.'] ]},
 { lv: 'N2', t: 'Trung cao cấp', items: [
  ['〜わけにはいかない', 'Không thể (vì lý do đạo lý/xã hội).', '約束したから、行かないわけにはいかない。', 'Đã hứa nên không thể không đi.'],
  ['〜ざるを得ない', 'Đành phải, buộc phải.', '中止せざるを得ない。', 'Buộc phải huỷ.'],
  ['〜ものの', 'Tuy… nhưng.', '買ったものの、使っていない。', 'Mua rồi nhưng chưa dùng.'],
  ['〜にしては / 〜わりに', 'So với… thì (trái kỳ vọng).', '初めてにしては上手だ。', 'Lần đầu mà vậy là giỏi.'],
  ['〜からこそ', 'Chính vì…', '好きだからこそ、厳しくする。', 'Chính vì thương nên mới nghiêm.'],
  ['〜に違いない / 〜に決まっている', 'Chắc chắn là…', '彼が犯人に違いない。', 'Hắn chắc chắn là thủ phạm.'],
  ['〜次第', 'Ngay sau khi / Tuỳ vào.', '結果が分かり次第、連絡します。', 'Có kết quả tôi sẽ liên lạc ngay.'],
  ['〜ことから / 〜上で', 'Từ việc… / Sau khi, trên phương diện.', '契約の上で問題はない。', 'Về mặt hợp đồng không vấn đề gì.'],
  ['〜っぽい / 〜がち / 〜気味', 'Có vẻ, hay bị, hơi…', '最近、風邪気味です。', 'Dạo này tôi hơi cảm.'],
  ['〜をきっかけに / 〜を通じて', 'Nhân dịp… / Thông qua…', '留学をきっかけに料理を始めた。', 'Nhân dịp du học tôi bắt đầu nấu ăn.'] ]},
 { lv: 'N1', t: 'Cao cấp', items: [
  ['〜んばかりに', 'Như thể sắp…', '泣かんばかりの顔', 'Gương mặt như sắp khóc.'],
  ['〜をもって', 'Bằng / Kể từ (trang trọng).', '本日をもって退職いたします。', 'Tôi xin nghỉ việc kể từ hôm nay.'],
  ['〜ならでは', 'Chỉ có ở…', '京都ならではの景色', 'Cảnh sắc chỉ Kyoto mới có.'],
  ['〜ずにはおかない / 〜ずにはすまない', 'Nhất định sẽ… / Không thể không…', '謝らずにはすまない。', 'Không thể không xin lỗi.'],
  ['〜とあって / 〜とあれば', 'Vì là… / Nếu là… thì.', '子どものためとあれば、何でもする。', 'Vì con thì làm gì cũng được.'],
  ['〜いかんによらず', 'Bất kể…', '理由のいかんによらず、遅刻は認めない。', 'Bất kể lý do, không chấp nhận đi trễ.'],
  ['〜きらいがある', 'Có khuynh hướng (xấu).', '彼は物事を大げさに言うきらいがある。', 'Anh ta hay phóng đại.'],
  ['〜に足る / 〜に堪えない', 'Đáng để… / Không đáng (không chịu nổi).', '信頼に足る人物', 'Người đáng tin cậy.'] ]} ]}
};

````

### grammar\index.html
````html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LingoForge · Trạm ngữ pháp</title>
<script>document.write('<link rel="stylesheet" href="../assets/cosmos.css?t='+Date.now()+'">')</script>
<style>
*{box-sizing:border-box;margin:0}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:var(--txt,#e8ecff);min-height:100vh;padding:70px 16px 60px}
.wrap{width:min(980px,100%);margin:0 auto}
a.back{color:var(--mut,#9aa5d6);text-decoration:none;font-size:14px}
h1{font-size:clamp(30px,5vw,48px);font-weight:900;margin:8px 0 4px}
h1 i{font-style:normal;background:linear-gradient(90deg,#6ee7ff,#b39dff,#ffd166);-webkit-background-clip:text;background-clip:text;color:transparent}
.sub{color:var(--mut,#9aa5d6);line-height:1.7;margin-bottom:18px}
.bar{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}
.bar button{padding:8px 16px;border-radius:999px;border:1px solid #2f3b80;background:#0b1030cc;color:var(--mut,#9aa5d6);font-weight:800;cursor:pointer}
.bar button.on{color:#0b1030;background:linear-gradient(90deg,#6ee7ff,#b39dff);border-color:transparent}
.bar.lv button{font-size:13px;padding:6px 12px}
.bar.lv button small{opacity:.8;font-weight:600}
.tools{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:8px 0 14px}
.tools input{flex:1;min-width:200px;padding:9px 12px;border-radius:12px;border:1px solid #2f3b80;background:#060a22;color:#e8ecff}
.prog{height:8px;border-radius:99px;background:#1a2150;overflow:hidden;flex-basis:100%}
.prog i{display:block;height:100%;background:linear-gradient(90deg,#6ee7ff,#ffd166);transition:width .4s}
.lvhd{margin:18px 0 8px;font-size:15px;color:var(--mut,#9aa5d6)}.lvhd b{color:#ffd166;font-size:20px;margin-right:8px}
.g{display:grid;grid-template-columns:auto 1fr;gap:12px;padding:14px 16px;margin-bottom:10px;border-radius:16px;background:var(--card,#0b1030cc);border:1px solid #2f3b80aa;backdrop-filter:blur(8px)}
.g.done{border-color:#4ade8088}
.g input{width:20px;height:20px;margin-top:2px;accent-color:#4ade80;cursor:pointer}
.g .p{font-weight:800;font-size:16px}.g .v{color:var(--mut,#9aa5d6);font-size:14px;margin:4px 0 6px;line-height:1.6}
.g .ex{font-size:15px;line-height:1.6}.g .ex span{display:block;color:var(--mut,#9aa5d6);font-size:13px}
.g .ex button{margin-left:6px;border:0;background:none;cursor:pointer;font-size:15px}
.empty{color:var(--mut,#9aa5d6);padding:30px;text-align:center}
.note{margin-top:30px;color:var(--mut,#9aa5d6);font-size:12px;line-height:1.8;text-align:center}
</style>
</head>
<body>
<div class="wrap">
 <a class="back" href="../index.html">← Về LingoForge</a>
 <h1>📘 Trạm <i>ngữ pháp</i></h1>
 <p class="sub">Ngữ pháp trọng tâm theo cấp độ — tick ✅ điểm đã nắm để nhận <b>+3 XP</b> (đồng bộ lên tài khoản nếu đã đăng nhập).</p>
 <div class="bar" id="langs"></div>
 <div class="bar lv" id="lvs"></div>
 <div class="tools"><input id="q" placeholder="🔎 Tìm mẫu câu, giải thích, ví dụ…"><span id="cnt"></span><div class="prog"><i id="pg"></i></div></div>
 <div id="list" aria-live="polite"></div>
 <p class="note">Tổng hợp theo khung CEFR · HSK 3.0 · JLPT phổ biến, chỉ mang tính tham khảo — không phải danh sách chính thức của Cambridge/Hanban/Japan Foundation.</p>
</div>
<script src="data.js"></script>
<script>
(() => {
  const D = window.LF_GRAMMAR, KEY = 'lf_grammar';
  const E = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const done = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; } };
  const VOICE = {en: 'en-US', zh: 'zh-CN', ja: 'ja-JP'};
  let lang = (location.hash.slice(1) in D) ? location.hash.slice(1) : 'en', lv = 'all';
  const id = (l, lvl, i) => `${l}:${lvl}:${i}`;
  function bars() {
    document.getElementById('langs').innerHTML = Object.entries(D).map(([k, v]) => `<button type="button" data-lang="${k}" class="${k === lang ? 'on' : ''}">${E(v.name)} · ${v.fw}</button>`).join('');
    const d = done();
    document.getElementById('lvs').innerHTML = `<button type="button" data-lv="all" class="${lv === 'all' ? 'on' : ''}">Tất cả</button>` +
      D[lang].levels.map(L => { const n = L.items.filter((_, i) => d[id(lang, L.lv, i)]).length;
        return `<button type="button" data-lv="${E(L.lv)}" class="${lv === L.lv ? 'on' : ''}">${E(L.lv)} <small>${n}/${L.items.length}</small></button>`; }).join('');
  }
  function list() {
    const q = document.getElementById('q').value.trim().toLowerCase(), d = done();
    let html = '', tot = 0, ok = 0;
    for (const L of D[lang].levels) {
      if (lv !== 'all' && L.lv !== lv) continue;
      const rows = L.items.map((it, i) => ({it, k: id(lang, L.lv, i)})).filter(({it}) => !q || it.join(' ').toLowerCase().includes(q));
      if (!rows.length) continue;
      html += `<div class="lvhd"><b>${E(L.lv)}</b>${E(L.t)}</div>`;
      for (const {it, k} of rows) {
        tot++; if (d[k]) ok++;
        html += `<label class="g ${d[k] ? 'done' : ''}"><input type="checkbox" data-k="${E(k)}" ${d[k] ? 'checked' : ''}>
          <div><div class="p">${E(it[0])}</div><div class="v">${E(it[1])}</div>
          <div class="ex">${E(it[2])}<button type="button" data-say="${E(it[2])}" aria-label="Nghe">🔊</button><span>${E(it[3])}</span></div></div></label>`;
      }
    }
    document.getElementById('list').innerHTML = html || '<div class="empty">Không tìm thấy mục nào.</div>';
    document.getElementById('cnt').textContent = `${ok}/${tot} đã nắm`;
    document.getElementById('pg').style.width = tot ? (ok / tot * 100) + '%' : '0';
  }
  document.getElementById('langs').onclick = e => { const b = e.target.closest('[data-lang]'); if (!b) return; lang = b.dataset.lang; lv = 'all'; history.replaceState(null, '', '#' + lang); bars(); list(); };
  document.getElementById('lvs').onclick = e => { const b = e.target.closest('[data-lv]'); if (!b) return; lv = b.dataset.lv; bars(); list(); };
  document.getElementById('q').oninput = list;
  document.getElementById('list').addEventListener('click', e => {
    const s = e.target.closest('[data-say]'); if (!s) return; e.preventDefault();
    if (!('speechSynthesis' in window)) return; speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(s.dataset.say); u.lang = VOICE[lang]; u.rate = .9; speechSynthesis.speak(u);
  });
  document.getElementById('list').addEventListener('change', e => {
    const k = e.target.dataset.k; if (!k) return; const d = done();
    if (e.target.checked) d[k] = true; else delete d[k];
    localStorage.setItem(KEY, JSON.stringify(d)); bars(); list();
  });
  bars(); list();
})();
</script>
<script>document.write('<script src="../assets/cosmos.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/deepspace.js?t='+Date.now()+'"><\/script>')</script>
<!-- LF-ACCOUNT -->
<script>document.write('<script src="../assets/lf-config.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/account.js?t='+Date.now()+'"><\/script>')</script>
<!-- /LF-ACCOUNT -->
</body>
</html>

````

### ja\kana.html
````html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0">
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>JapanForge · かな Hiragana & Katakana</title>
<style>
:root{--bg:#1c2a26;--bg2:#15201d;--card:#22322dee;--card2:#2a3d37;--line:#35504a;--txt:#e8efe9;--mut:#9fb3ab;--acc:#4fd1c5;--acc2:#2c7a73;--red:#e2726e;--red2:#4a2a2a;--yel:#f2c14e;--fs:1}
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:"Segoe UI",system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--txt);min-height:100vh;font-size:calc(15px*var(--fs));overflow-x:hidden}
button{font-family:inherit;cursor:pointer;border:none;color:inherit;background:none}
input{font-family:inherit}
/* background fx */
.bgfx{position:fixed;inset:0;z-index:-1;overflow:hidden;pointer-events:none}
.bgfx i{position:absolute;border-radius:50%;filter:blur(90px);opacity:.33;animation:drift 22s ease-in-out infinite alternate}
.bgfx i:nth-child(1){width:440px;height:440px;background:#2c7a73;top:-120px;left:-100px}
.bgfx i:nth-child(2){width:380px;height:380px;background:#7a2c4a;bottom:-140px;right:-80px;animation-duration:28s}
.bgfx i:nth-child(3){width:300px;height:300px;background:#6b5a1c;top:40%;left:50%;animation-duration:34s}
@keyframes drift{to{transform:translate(140px,90px) scale(1.25)}}
#fx{position:fixed;inset:0;pointer-events:none;z-index:70}
.vign{position:fixed;inset:0;pointer-events:none;box-shadow:inset 0 0 140px 30px #e2726e;opacity:0;z-index:30}
.danger .vign{animation:vg 1s infinite}
@keyframes vg{50%{opacity:.6}}
header{background:#15201dcc;backdrop-filter:blur(10px);border-bottom:1px solid var(--line);position:sticky;top:0;z-index:20}
.hd{max-width:1200px;margin:auto;display:flex;align-items:center;justify-content:space-between;padding:12px 24px;gap:16px}
.brand b{font-size:26px;font-weight:800;letter-spacing:-.5px}.brand b i{color:var(--red);font-style:normal;display:inline-block;animation:blink 2.4s infinite}
@keyframes blink{50%{transform:translateY(-3px) rotate(-8deg)}}
.brand small{display:block;font-size:10px;letter-spacing:3px;color:var(--mut);font-weight:700}
nav{display:flex;gap:28px}
nav button{font-weight:700;color:var(--mut);padding:8px 2px;border-bottom:2px solid transparent;font-size:15px;transition:color .2s,border-color .2s}
nav button:hover{color:var(--txt)}
nav button.on{color:var(--txt);border-color:var(--acc)}
.tools{display:flex;gap:8px;align-items:center}
.pill{display:flex;border:1px solid var(--line);border-radius:20px;padding:3px}
.pill button{padding:4px 10px;border-radius:16px;font-size:12px;font-weight:700;color:var(--mut);transition:.2s}
.pill button.on{background:var(--acc2);color:#fff}
main{max-width:1000px;margin:auto;padding:28px 20px 120px}
h1{font-size:30px;font-weight:800;margin-bottom:6px}
.hero{background:linear-gradient(90deg,var(--txt),var(--acc),var(--yel),var(--red),var(--txt));background-size:300%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:shine 9s linear infinite;font-size:38px}
@keyframes shine{to{background-position:300%}}
h2{font-size:20px;margin:22px 0 12px}
.mut{color:var(--mut)}
.anim>*{animation:rise .5s cubic-bezier(.2,.8,.2,1) both}
.anim>*:nth-child(2){animation-delay:.05s}.anim>*:nth-child(3){animation-delay:.1s}.anim>*:nth-child(4){animation-delay:.15s}.anim>*:nth-child(5){animation-delay:.2s}.anim>*:nth-child(6){animation-delay:.25s}.anim>*:nth-child(n+7){animation-delay:.3s}
@keyframes rise{from{opacity:0;transform:translateY(22px)}}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px}
.box{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:18px;backdrop-filter:blur(6px)}
.lvcard{cursor:pointer;transition:transform .12s,border-color .2s,box-shadow .3s;will-change:transform}
.lvcard:hover{border-color:var(--acc);box-shadow:0 18px 50px -18px var(--acc)}
.lvtag{display:inline-block;font-weight:900;font-size:22px;padding:6px 14px;border-radius:12px;background:linear-gradient(135deg,var(--acc2),#1d5550);margin-bottom:8px}
.bar{height:7px;background:var(--bg2);border-radius:5px;overflow:hidden;margin-top:10px}.bar i{display:block;height:100%;background:linear-gradient(90deg,var(--acc),var(--yel));transition:width 1s cubic-bezier(.2,.8,.2,1)}
.btn{background:var(--card2);border:1px solid var(--line);padding:10px 16px;border-radius:12px;font-weight:700;transition:transform .1s,border-color .2s,box-shadow .2s}
.btn:hover{border-color:var(--acc)}.btn:active{transform:scale(.94)}
.btn.pri{background:var(--acc);color:#0d2723;border-color:var(--acc)}.btn.pri:hover{box-shadow:0 0 28px -4px var(--acc)}
.btn.dan{background:var(--red2);color:var(--red);border-color:#5a3434}.btn.dan:hover{box-shadow:0 0 28px -6px var(--red)}
.row{display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.types{display:flex;flex-wrap:wrap;gap:8px}
.types span{padding:6px 12px;border-radius:20px;border:1px solid var(--line);background:var(--card2);font-size:13px;font-weight:700;animation:pop .5s cubic-bezier(.2,1.6,.4,1) both}
.lessons{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px}
.lesson{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:12px;cursor:pointer;text-align:left;transition:transform .15s,border-color .2s}
.lesson:hover{border-color:var(--acc);transform:translateY(-3px)}.lesson b{display:block}.lesson small{color:var(--mut)}
.topbar{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px}
.chip{border:1px solid var(--line);border-radius:20px;padding:6px 14px;font-weight:700;font-size:13px}
.crumb{font-size:12px;letter-spacing:2px;color:var(--mut);font-weight:700;margin-left:12px}
.card{background:var(--card);border:1px solid var(--line);border-radius:28px;padding:34px 40px 22px;position:relative;backdrop-filter:blur(8px)}
.kicker{color:var(--red);font-size:12px;letter-spacing:2px;font-weight:800;display:flex;align-items:center;gap:8px}
.kicker:before{content:"";width:22px;height:3px;background:var(--red);border-radius:2px}
.word{font-size:calc(58px*var(--fs));font-weight:900;text-align:center;letter-spacing:-1.5px;margin:20px 0 4px;line-height:1.1}
.word span{display:inline-block;animation:pop .55s cubic-bezier(.2,1.6,.4,1) both}
@keyframes pop{from{opacity:0;transform:translateY(24px) scale(.5) rotate(-10deg)}}
.ipa{text-align:center;color:var(--acc);font-size:18px}
.pos{text-align:center;color:var(--mut);font-size:13px;margin-top:4px}
.streak{position:absolute;top:18px;right:24px;font-weight:900;color:var(--yel);text-shadow:0 0 16px #f2c14e88}
.typer{display:flex;gap:8px;justify-content:center;margin:20px auto 6px;max-width:480px}
.typer input{flex:1;background:var(--bg2);border:1px solid var(--acc2);border-radius:12px;padding:12px;color:var(--txt);font-size:18px;font-weight:700;text-align:center;outline:none;transition:border-color .2s,box-shadow .2s}
.typer input:focus{box-shadow:0 0 0 4px #4fd1c522}
.typer input.ok{border-color:var(--acc);box-shadow:0 0 0 4px #4fd1c533}.typer input.bad{border-color:var(--red);box-shadow:0 0 0 4px #e2726e33}
.fb{text-align:center;font-weight:700;font-size:14px;min-height:22px}
.fb.ok{color:var(--acc)}.fb.bad{color:var(--red)}
.usage{background:#1e4640;border-radius:14px;padding:14px 18px;margin-top:14px;display:flex;gap:12px;align-items:flex-start;font-weight:600}
.usage span.l{background:var(--bg2);border-radius:10px;padding:4px 8px;font-size:9px;font-weight:900;letter-spacing:1px;white-space:nowrap;margin-top:2px}
.exs{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}
.ex{background:#c9d1cd;color:#2d3a36;border-radius:14px;padding:16px 16px 16px 50px;position:relative;font-size:15px;line-height:1.5}
.ex .n{position:absolute;left:12px;top:16px;width:28px;height:28px;border-radius:50%;background:#1e3d38;color:#fff;font-size:10px;display:grid;place-items:center;font-weight:800}
.ex mark{background:#4fd1c555;color:inherit;border-radius:4px;padding:0 2px}
.ex small{display:block;color:#5d6d68;font-size:12px;margin-top:6px}
#det{transition:filter .35s}
.hidden{filter:blur(8px);user-select:none;cursor:pointer}
.acts{display:flex;gap:10px;justify-content:center;margin:16px 0}
.acts .btn{border-radius:20px;font-size:12px;letter-spacing:1px}
.grade{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.grade button{padding:15px;border-radius:12px;font-weight:800;font-size:15px;transition:transform .1s,box-shadow .2s}
.grade button:active{transform:scale(.96)}
.g1{background:var(--red2);color:var(--red)}.g1:hover{box-shadow:0 0 30px -8px var(--red)}
.g2{background:var(--acc);color:#0d2723}.g2:hover{box-shadow:0 0 30px -6px var(--acc)}
.keys{display:flex;gap:14px;justify-content:center;margin-top:14px;font-size:12px;color:var(--mut);flex-wrap:wrap}
.keys kbd{background:var(--card2);border:1px solid var(--line);border-radius:5px;padding:2px 7px;color:var(--txt);margin-right:4px;font-family:inherit;font-weight:700}
.prog{font-size:13px;color:var(--mut);text-align:right}
/* effects */
.shake{animation:shake .45s}
@keyframes shake{15%,55%{transform:translateX(-10px)}35%,75%{transform:translateX(10px)}}
.glow{animation:glow .8s}
@keyframes glow{0%{box-shadow:0 0 0 0 #4fd1c5bb}100%{box-shadow:0 0 0 26px #4fd1c500}}
.flash-red{animation:fr .6s}
@keyframes fr{0%{box-shadow:0 0 0 0 #e2726ecc}100%{box-shadow:0 0 0 26px #e2726e00}}
.flipin{animation:flipin .5s cubic-bezier(.2,.8,.2,1)}
@keyframes flipin{from{transform:perspective(900px) rotateX(-70deg);opacity:0}}
.toast{position:fixed;left:50%;top:38%;font-size:46px;font-weight:900;z-index:80;pointer-events:none;animation:toast 1.3s ease forwards;text-shadow:0 4px 30px #000;white-space:nowrap}
@keyframes toast{0%{opacity:0;transform:translate(-50%,-30%) scale(.4)}20%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}70%{opacity:1;transform:translate(-50%,-55%) scale(1)}100%{opacity:0;transform:translate(-50%,-110%)}}
/* test */
.qbar{height:5px;background:var(--bg2);border-radius:4px;overflow:hidden;margin-bottom:14px}.qbar i{display:block;height:100%;background:linear-gradient(90deg,var(--acc),var(--yel),var(--red));transition:width .5s}
.qhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap}
.timer{font-weight:900;font-size:20px;font-variant-numeric:tabular-nums}.timer.warn{color:var(--red)}
.ring{width:54px;height:54px;position:relative}.ring svg{transform:rotate(-90deg)}.ring b{position:absolute;inset:0;display:grid;place-items:center;font-size:16px}
.ring circle{fill:none;stroke-width:5}.ring .t{stroke:var(--line)}.ring .p{stroke:var(--acc);stroke-linecap:round;transition:stroke-dashoffset 1s linear}
.danger .ring .p{stroke:var(--red)}.danger .ring b{color:var(--red);animation:bump .5s infinite}
@keyframes bump{50%{transform:scale(1.25)}}
.sec{font-size:11px;letter-spacing:2px;font-weight:800;color:var(--yel)}
.qtxt{font-size:calc(20px*var(--fs));line-height:1.6;margin:14px 0 20px}
.qtxt b{color:var(--acc)}
.qtxt u{text-decoration-color:var(--yel);text-decoration-thickness:2px;text-underline-offset:4px}
.qtxt sup{color:var(--yel);font-weight:900;font-size:.6em;margin-left:1px}
.tag{display:inline-block;font-size:10px;font-weight:800;letter-spacing:1px;padding:3px 8px;border-radius:6px;background:var(--bg2);color:var(--mut);margin-right:6px;vertical-align:middle}
.opts{display:grid;gap:10px}
.opt{background:var(--card2);border:1px solid var(--line);border-radius:12px;padding:14px 16px;text-align:left;font-size:16px;display:flex;gap:12px;align-items:center;transition:transform .15s,border-color .15s,background .2s}
.opt:hover{border-color:var(--acc);transform:translateX(5px)}
.opt mark{background:#4fd1c544;color:inherit;border-radius:4px;padding:0 2px}
.opt .k{width:28px;height:28px;border-radius:8px;background:var(--bg2);display:grid;place-items:center;font-weight:800;font-size:13px;flex:none}
.opt.sel{border-color:var(--acc);background:#1e4640}
.opt.right{border-color:var(--acc);background:#1e4640;animation:glow .8s}.opt.wrong{border-color:var(--red);background:var(--red2);animation:shake .45s}
.play{width:88px;height:88px;border-radius:50%;background:var(--acc);color:#0d2723;font-size:34px;display:grid;place-items:center;margin:4px auto 18px;animation:pulse 1.8s infinite}
@keyframes pulse{0%{box-shadow:0 0 0 0 #4fd1c599}70%{box-shadow:0 0 0 24px #4fd1c500}100%{box-shadow:0 0 0 0 #4fd1c500}}
.tokens{display:flex;flex-wrap:wrap;gap:8px;min-height:54px;padding:10px;border:1px dashed var(--line);border-radius:12px;margin-bottom:10px}
.tok{padding:8px 12px;border-radius:10px;background:var(--card2);border:1px solid var(--line);font-weight:700;font-size:16px;transition:transform .15s,border-color .15s,opacity .2s;animation:pop .35s cubic-bezier(.2,1.6,.4,1) both}
.tok:hover{border-color:var(--acc);transform:translateY(-3px)}
.tok.used{opacity:.2;pointer-events:none}
.tokens.ans{border-style:solid;border-color:var(--acc2)}.tokens.ans .tok{background:#1e4640;border-color:var(--acc)}
.qnav{display:flex;flex-wrap:wrap;gap:5px;margin-top:18px}
.qnav button{width:30px;height:30px;border-radius:7px;background:var(--card2);font-size:11px;font-weight:700;border:1px solid var(--line)}
.qnav button.done{background:var(--acc2)}.qnav button.cur{border-color:var(--yel);box-shadow:0 0 10px var(--yel)}
.qnav button.r{background:#1e4640;border-color:var(--acc)}.qnav button.w{background:var(--red2);border-color:var(--red)}
.bigring{width:180px;height:180px;margin:14px auto;position:relative}.bigring svg{transform:rotate(-90deg)}
.bigring circle{fill:none;stroke-width:13}.bigring .t{stroke:var(--line)}.bigring .p{stroke:var(--acc);stroke-linecap:round;transition:stroke-dashoffset 1.6s cubic-bezier(.2,.8,.2,1)}
.bigring b{position:absolute;inset:0;display:grid;place-items:center;font-size:54px;font-weight:900;color:var(--acc)}.bigring small{font-size:18px;color:var(--mut)}
.review .item{border-top:1px solid var(--line);padding:14px 0}.review .item:first-child{border:0}
.cfg{display:grid;grid-template-columns:repeat(auto-fill,minmax(84px,1fr));gap:8px}
.cfg button{padding:12px;border-radius:10px;background:var(--card2);border:1px solid var(--line);font-weight:800;transition:transform .12s,background .2s}
.cfg button:hover{transform:translateY(-2px)}
.cfg button.on{background:var(--acc);color:#0d2723}
table{width:100%;border-collapse:collapse;font-size:14px}td,th{padding:8px;border-bottom:1px solid var(--line);text-align:left}
.toggle{display:flex;align-items:center;gap:12px;cursor:pointer;margin-top:16px}
.sw{width:44px;height:24px;border-radius:12px;background:var(--line);position:relative;transition:.25s;flex:none}
.sw:after{content:"";position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fff;transition:.25s cubic-bezier(.2,1.6,.4,1)}
.sw.on{background:var(--red)}.sw.on:after{left:23px}.sw.y.on{background:var(--yel)}
.lightmode{--bg:#eef3f1;--bg2:#fff;--card:#ffffffee;--card2:#f2f6f4;--line:#cfdcd7;--txt:#14231f;--mut:#5f7770;--red2:#fbe3e2}
.lightmode header{background:#ffffffcc}.lightmode .usage{background:#d7f0ec}.lightmode .opt.sel,.lightmode .opt.right{background:#d7f0ec}.lightmode .tokens.ans .tok{background:#d7f0ec}
@media(max-width:720px){nav{gap:12px}nav button{font-size:13px}.exs{grid-template-columns:1fr}.word{font-size:40px}.card{padding:24px 18px}.hd{flex-wrap:wrap;padding:10px}.tools .pill:first-child{display:none}.hero{font-size:28px}.toast{font-size:30px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}
.han{font-family:"Microsoft YaHei","PingFang SC","Noto Sans SC","SimHei",sans-serif}
.word.han{font-size:calc(76px*var(--fs));letter-spacing:4px}
.ipa.py{font-size:22px;font-weight:700}
.qtxt .big{font-size:34px;font-weight:800;color:var(--acc);margin:0 4px}
.ex small a{color:inherit}
.tokens.han .tok{font-size:20px}
@media(max-width:720px){.word.han{font-size:54px}}

.han{font-family:"Yu Gothic","Meiryo","Hiragino Sans","Noto Sans JP",sans-serif}

.hub{display:inline-block;margin-right:14px;padding:6px 12px;border:1px solid var(--line,#333);border-radius:999px;color:var(--mut);text-decoration:none;font-size:12px;font-weight:700;letter-spacing:1px}.hub:hover{color:var(--acc)}

.hd{flex-wrap:wrap;row-gap:8px}#nav button,.hub,.jnav a{white-space:nowrap}.mut a{color:var(--acc)}.jnav{margin-left:10px}.jnav a{padding:6px 10px;color:var(--mut);text-decoration:none;font-weight:800;border-radius:999px}.jnav a.on{background:var(--acc);color:#10201c}
</style>
<script>document.write('<link rel="stylesheet" href="../assets/cosmos.css?t='+Date.now()+'">')</script>
</head>
<body>
<div class="bgfx"><i></i><i></i><i></i></div><div class="vign"></div>
<header>
<meta http-equiv="Cache-Control" content="no-cache, no-store, must-revalidate"><meta http-equiv="Pragma" content="no-cache"><meta http-equiv="Expires" content="0"><div class="hd">
 <a class="hub" href="../index.html" title="Về LingoForge">← LingoForge</a><div class="brand"><b>Japan<i>Forge</i>.</b><small>かな · ひらがな + カタカナ · 220 chữ</small></div>
 <nav id="nav">
  <button data-v="home">Trang chủ</button><button data-v="path">Lộ trình</button>
  <button data-v="review">Ôn tập</button><button data-v="test">Luyện thi</button><button data-v="hist">Lịch sử</button>
 </nav>
 <div class="tools"><div class="pill jnav"><a href="kana.html" data-m="kana" class="on">かな</a><a href="kanji.html" data-m="kanji">漢字</a><a href="index.html" data-m="vocab">語彙</a></div>
  <div class="pill" id="fsz"><button data-f="0.9">S</button><button data-f="1" class="on">M</button><button data-f="1.12">L</button></div>
  <div class="pill"><button id="sndBtn" title="Âm thanh">🔊</button><button id="themeBtn" title="Sáng/tối">☾</button></div>
 </div>
</div></header>
<main id="app"></main>
<script>
// [chữ, romaji, bảng, nhóm, chữ cặp, từ ví dụ, nghĩa tiếng Việt]
const RAW=[["あ","a","ひらがな","hàng あ","ア","あさ","buổi sáng"],["い","i","ひらがな","hàng あ","イ","いぬ","con chó"],["う","u","ひらがな","hàng あ","ウ","うみ","biển"],["え","e","ひらがな","hàng あ","エ","えき","nhà ga"],["お","o","ひらがな","hàng あ","オ","おかね","tiền"],["か","ka","ひらがな","hàng か","カ","かさ","cái ô"],["き","ki","ひらがな","hàng か","キ","きた","phía bắc"],["く","ku","ひらがな","hàng か","ク","くつ","giày"],["け","ke","ひらがな","hàng か","ケ","けさ","sáng nay"],["こ","ko","ひらがな","hàng か","コ","ここ","ở đây"],["さ","sa","ひらがな","hàng さ","サ","さかな","con cá"],["し","shi","ひらがな","hàng さ","シ","しお","muối"],["す","su","ひらがな","hàng さ","ス","すし","sushi"],["せ","se","ひらがな","hàng さ","セ","せかい","thế giới"],["そ","so","ひらがな","hàng さ","ソ","そら","bầu trời"],["た","ta","ひらがな","hàng た","タ","たべる","ăn"],["ち","chi","ひらがな","hàng た","チ","ちず","bản đồ"],["つ","tsu","ひらがな","hàng た","ツ","つき","mặt trăng"],["て","te","ひらがな","hàng た","テ","てがみ","lá thư"],["と","to","ひらがな","hàng た","ト","とり","con chim"],["な","na","ひらがな","hàng な","ナ","なつ","mùa hè"],["に","ni","ひらがな","hàng な","ニ","にく","thịt"],["ぬ","nu","ひらがな","hàng な","ヌ","いぬ","con chó"],["ね","ne","ひらがな","hàng な","ネ","ねこ","con mèo"],["の","no","ひらがな","hàng な","ノ","のむ","uống"],["は","ha","ひらがな","hàng は","ハ","はな","hoa; mũi"],["ひ","hi","ひらがな","hàng は","ヒ","ひと","người"],["ふ","fu","ひらがな","hàng は","フ","ふゆ","mùa đông"],["へ","he","ひらがな","hàng は","ヘ","へや","căn phòng"],["ほ","ho","ひらがな","hàng は","ホ","ほし","ngôi sao"],["ま","ma","ひらがな","hàng ま","マ","まど","cửa sổ"],["み","mi","ひらがな","hàng ま","ミ","みず","nước"],["む","mu","ひらがな","hàng ま","ム","むし","côn trùng"],["め","me","ひらがな","hàng ま","メ","あめ","mưa; kẹo"],["も","mo","ひらがな","hàng ま","モ","もり","rừng"],["や","ya","ひらがな","hàng や","ヤ","やま","núi"],["ゆ","yu","ひらがな","hàng や","ユ","ゆき","tuyết"],["よ","yo","ひらがな","hàng や","ヨ","よる","ban đêm"],["ら","ra","ひらがな","hàng ら","ラ","さくら","hoa anh đào"],["り","ri","ひらがな","hàng ら","リ","りんご","táo"],["る","ru","ひらがな","hàng ら","ル","はる","mùa xuân"],["れ","re","ひらがな","hàng ら","レ","れきし","lịch sử"],["ろ","ro","ひらがな","hàng ら","ロ","いろ","màu sắc"],["わ","wa","ひらがな","hàng わ","ワ","わたし","tôi"],["を","o","ひらがな","hàng わ","ヲ","ほんをよむ","đọc sách"],["ん","n","ひらがな","hàng わ","ン","ほん","quyển sách"],["が","ga","ひらがな","âm đục / bán đục · が","ガ","がっこう","trường học"],["ぎ","gi","ひらがな","âm đục / bán đục · が","ギ","かぎ","chìa khoá"],["ぐ","gu","ひらがな","âm đục / bán đục · が","グ","ぐあい","tình trạng"],["げ","ge","ひらがな","âm đục / bán đục · が","ゲ","げんき","khoẻ"],["ご","go","ひらがな","âm đục / bán đục · が","ゴ","ごはん","cơm"],["ざ","za","ひらがな","âm đục / bán đục · ざ","ザ","ざっし","tạp chí"],["じ","ji","ひらがな","âm đục / bán đục · ざ","ジ","じかん","thời gian"],["ず","zu","ひらがな","âm đục / bán đục · ざ","ズ","みず","nước"],["ぜ","ze","ひらがな","âm đục / bán đục · ざ","ゼ","かぜ","gió; cảm cúm"],["ぞ","zo","ひらがな","âm đục / bán đục · ざ","ゾ","かぞく","gia đình"],["だ","da","ひらがな","âm đục / bán đục · だ","ダ","だいがく","đại học"],["ぢ","ji","ひらがな","âm đục / bán đục · だ","ヂ","はなぢ","chảy máu cam"],["づ","zu","ひらがな","âm đục / bán đục · だ","ヅ","つづく","tiếp tục"],["で","de","ひらがな","âm đục / bán đục · だ","デ","でんわ","điện thoại"],["ど","do","ひらがな","âm đục / bán đục · だ","ド","まど","cửa sổ"],["ば","ba","ひらがな","âm đục / bán đục · ば","バ","ばしょ","địa điểm"],["び","bi","ひらがな","âm đục / bán đục · ば","ビ","えび","con tôm"],["ぶ","bu","ひらがな","âm đục / bán đục · ば","ブ","ぶどう","nho"],["べ","be","ひらがな","âm đục / bán đục · ば","ベ","たべもの","đồ ăn"],["ぼ","bo","ひらがな","âm đục / bán đục · ば","ボ","ぼうし","cái mũ"],["ぱ","pa","ひらがな","âm đục / bán đục · ぱ","パ","かんぱい","cạn ly"],["ぴ","pi","ひらがな","âm đục / bán đục · ぱ","ピ","えんぴつ","bút chì"],["ぷ","pu","ひらがな","âm đục / bán đục · ぱ","プ","てんぷら","tempura"],["ぺ","pe","ひらがな","âm đục / bán đục · ぱ","ペ","ぺらぺら","trôi chảy"],["ぽ","po","ひらがな","âm đục / bán đục · ぱ","ポ","さんぽ","đi dạo"],["きゃ","kya","ひらがな","âm ghép (拗音) · きゃ","キャ","きゃく","khách"],["きゅ","kyu","ひらがな","âm ghép (拗音) · きゃ","キュ","きゅうり","dưa chuột"],["きょ","kyo","ひらがな","âm ghép (拗音) · きゃ","キョ","きょう","hôm nay"],["しゃ","sha","ひらがな","âm ghép (拗音) · しゃ","シャ","しゃしん","bức ảnh"],["しゅ","shu","ひらがな","âm ghép (拗音) · しゃ","シュ","しゅくだい","bài tập về nhà"],["しょ","sho","ひらがな","âm ghép (拗音) · しゃ","ショ","しょくじ","bữa ăn"],["ちゃ","cha","ひらがな","âm ghép (拗音) · ちゃ","チャ","おちゃ","trà"],["ちゅ","chu","ひらがな","âm ghép (拗音) · ちゃ","チュ","ちゅうい","chú ý"],["ちょ","cho","ひらがな","âm ghép (拗音) · ちゃ","チョ","ちょっと","một chút"],["にゃ","nya","ひらがな","âm ghép (拗音) · にゃ","ニャ","こんにゃく","khoai konjac"],["にゅ","nyu","ひらがな","âm ghép (拗音) · にゃ","ニュ","ぎゅうにゅう","sữa bò"],["にょ","nyo","ひらがな","âm ghép (拗音) · にゃ","ニョ","にょろにょろ","ngoằn ngoèo"],["ひゃ","hya","ひらがな","âm ghép (拗音) · ひゃ","ヒャ","ひゃく","một trăm"],["ひゅ","hyu","ひらがな","âm ghép (拗音) · ひゃ","ヒュ","ひゅうひゅう","vù vù (gió)"],["ひょ","hyo","ひらがな","âm ghép (拗音) · ひゃ","ヒョ","ひょう","bảng biểu"],["みゃ","mya","ひらがな","âm ghép (拗音) · みゃ","ミャ","さんみゃく","dãy núi"],["みゅ","myu","ひらがな","âm ghép (拗音) · みゃ","ミュ","",""],["みょ","myo","ひらがな","âm ghép (拗音) · みゃ","ミョ","みょうじ","họ (tên)"],["りゃ","rya","ひらがな","âm ghép (拗音) · りゃ","リャ","りゃくご","từ viết tắt"],["りゅ","ryu","ひらがな","âm ghép (拗音) · りゃ","リュ","りゅうがく","du học"],["りょ","ryo","ひらがな","âm ghép (拗音) · りゃ","リョ","りょこう","du lịch"],["ぎゃ","gya","ひらがな","âm ghép (拗音) · ぎゃ","ギャ","ぎゃく","ngược lại"],["ぎゅ","gyu","ひらがな","âm ghép (拗音) · ぎゃ","ギュ","ぎゅうにく","thịt bò"],["ぎょ","gyo","ひらがな","âm ghép (拗音) · ぎゃ","ギョ","きんぎょ","cá vàng"],["じゃ","ja","ひらがな","âm ghép (拗音) · じゃ","ジャ","じゃま","làm phiền"],["じゅ","ju","ひらがな","âm ghép (拗音) · じゃ","ジュ","じゅぎょう","giờ học"],["じょ","jo","ひらがな","âm ghép (拗音) · じゃ","ジョ","じょうず","giỏi"],["びゃ","bya","ひらがな","âm ghép (拗音) · びゃ","ビャ","さんびゃく","ba trăm"],["びゅ","byu","ひらがな","âm ghép (拗音) · びゃ","ビュ","びゅんびゅん","vù vù"],["びょ","byo","ひらがな","âm ghép (拗音) · びゃ","ビョ","びょういん","bệnh viện"],["ぴゃ","pya","ひらがな","âm ghép (拗音) · ぴゃ","ピャ","はっぴゃく","tám trăm"],["ぴゅ","pyu","ひらがな","âm ghép (拗音) · ぴゃ","ピュ","ぴゅう","vèo"],["ぴょ","pyo","ひらがな","âm ghép (拗音) · ぴゃ","ピョ","はっぴょう","phát biểu"],["ア","a","カタカナ","hàng ア","あ","アイス","kem"],["イ","i","カタカナ","hàng ア","い","インク","mực"],["ウ","u","カタカナ","hàng ア","う","ウール","len"],["エ","e","カタカナ","hàng ア","え","エアコン","điều hoà"],["オ","o","カタカナ","hàng ア","お","オレンジ","cam"],["カ","ka","カタカナ","hàng カ","か","カメラ","máy ảnh"],["キ","ki","カタカナ","hàng カ","き","キロ","ki-lô"],["ク","ku","カタカナ","hàng カ","く","クラス","lớp học"],["ケ","ke","カタカナ","hàng カ","け","ケーキ","bánh ngọt"],["コ","ko","カタカナ","hàng カ","こ","コーヒー","cà phê"],["サ","sa","カタカナ","hàng サ","さ","サラダ","salad"],["シ","shi","カタカナ","hàng サ","し","シーツ","ga trải giường"],["ス","su","カタカナ","hàng サ","す","スープ","súp"],["セ","se","カタカナ","hàng サ","せ","セーター","áo len"],["ソ","so","カタカナ","hàng サ","そ","ソファー","ghế sofa"],["タ","ta","カタカナ","hàng タ","た","タクシー","taxi"],["チ","chi","カタカナ","hàng タ","ち","チーズ","phô mai"],["ツ","tsu","カタカナ","hàng タ","つ","シャツ","áo sơ mi"],["テ","te","カタカナ","hàng タ","て","テレビ","ti vi"],["ト","to","カタカナ","hàng タ","と","トマト","cà chua"],["ナ","na","カタカナ","hàng ナ","な","ナイフ","con dao"],["ニ","ni","カタカナ","hàng ナ","に","テニス","quần vợt"],["ヌ","nu","カタカナ","hàng ナ","ぬ","カヌー","ca-nô"],["ネ","ne","カタカナ","hàng ナ","ね","ネクタイ","cà vạt"],["ノ","no","カタカナ","hàng ナ","の","ノート","vở"],["ハ","ha","カタカナ","hàng ハ","は","ハンカチ","khăn tay"],["ヒ","hi","カタカナ","hàng ハ","ひ","ヒント","gợi ý"],["フ","fu","カタカナ","hàng ハ","ふ","フランス","nước Pháp"],["ヘ","he","カタカナ","hàng ハ","へ","ヘリコプター","trực thăng"],["ホ","ho","カタカナ","hàng ハ","ほ","ホテル","khách sạn"],["マ","ma","カタカナ","hàng マ","ま","マスク","khẩu trang"],["ミ","mi","カタカナ","hàng マ","み","ミルク","sữa"],["ム","mu","カタカナ","hàng マ","む","ゲーム","trò chơi"],["メ","me","カタカナ","hàng マ","め","メモ","ghi chú"],["モ","mo","カタカナ","hàng マ","も","モデル","người mẫu"],["ヤ","ya","カタカナ","hàng ヤ","や","タイヤ","lốp xe"],["ユ","yu","カタカナ","hàng ヤ","ゆ","ユーモア","hài hước"],["ヨ","yo","カタカナ","hàng ヤ","よ","ヨット","du thuyền"],["ラ","ra","カタカナ","hàng ラ","ら","ラジオ","radio"],["リ","ri","カタカナ","hàng ラ","り","リズム","nhịp điệu"],["ル","ru","カタカナ","hàng ラ","る","ビール","bia"],["レ","re","カタカナ","hàng ラ","れ","レモン","chanh"],["ロ","ro","カタカナ","hàng ラ","ろ","ロボット","rô-bốt"],["ワ","wa","カタカナ","hàng ワ","わ","ワイン","rượu vang"],["ヲ","o","カタカナ","hàng ワ","を","",""],["ン","n","カタカナ","hàng ワ","ん","パン","bánh mì"],["ガ","ga","カタカナ","âm đục / bán đục · ガ","が","ガム","kẹo cao su"],["ギ","gi","カタカナ","âm đục / bán đục · ガ","ぎ","ギター","đàn guitar"],["グ","gu","カタカナ","âm đục / bán đục · ガ","ぐ","グラス","ly thuỷ tinh"],["ゲ","ge","カタカナ","âm đục / bán đục · ガ","げ","ゲーム","trò chơi"],["ゴ","go","カタカナ","âm đục / bán đục · ガ","ご","ゴルフ","golf"],["ザ","za","カタカナ","âm đục / bán đục · ザ","ざ","ピザ","pizza"],["ジ","ji","カタカナ","âm đục / bán đục · ザ","じ","ラジオ","radio"],["ズ","zu","カタカナ","âm đục / bán đục · ザ","ず","チーズ","phô mai"],["ゼ","ze","カタカナ","âm đục / bán đục · ザ","ぜ","ゼロ","số không"],["ゾ","zo","カタカナ","âm đục / bán đục · ザ","ぞ","ゾーン","khu vực"],["ダ","da","カタカナ","âm đục / bán đục · ダ","だ","ダンス","khiêu vũ"],["ヂ","ji","カタカナ","âm đục / bán đục · ダ","ぢ","チヂミ","bánh xèo Hàn"],["ヅ","zu","カタカナ","âm đục / bán đục · ダ","づ","",""],["デ","de","カタカナ","âm đục / bán đục · ダ","で","デパート","bách hoá"],["ド","do","カタカナ","âm đục / bán đục · ダ","ど","ドア","cửa"],["バ","ba","カタカナ","âm đục / bán đục · バ","ば","バス","xe buýt"],["ビ","bi","カタカナ","âm đục / bán đục · バ","び","ビル","toà nhà"],["ブ","bu","カタカナ","âm đục / bán đục · バ","ぶ","ブラシ","bàn chải"],["ベ","be","カタカナ","âm đục / bán đục · バ","べ","ベッド","giường"],["ボ","bo","カタカナ","âm đục / bán đục · バ","ぼ","ボール","quả bóng"],["パ","pa","カタカナ","âm đục / bán đục · パ","ぱ","パン","bánh mì"],["ピ","pi","カタカナ","âm đục / bán đục · パ","ぴ","ピアノ","đàn piano"],["プ","pu","カタカナ","âm đục / bán đục · パ","ぷ","プール","bể bơi"],["ペ","pe","カタカナ","âm đục / bán đục · パ","ぺ","ペン","bút"],["ポ","po","カタカナ","âm đục / bán đục · パ","ぽ","ポスト","hòm thư"],["キャ","kya","カタカナ","âm ghép (拗音) · キャ","きゃ","キャンプ","cắm trại"],["キュ","kyu","カタカナ","âm ghép (拗音) · キャ","きゅ","バーベキュー","tiệc nướng"],["キョ","kyo","カタカナ","âm ghép (拗音) · キャ","きょ","キョロキョロ","nhìn quanh"],["シャ","sha","カタカナ","âm ghép (拗音) · シャ","しゃ","シャワー","vòi sen"],["シュ","shu","カタカナ","âm ghép (拗音) · シャ","しゅ","シューズ","giày"],["ショ","sho","カタカナ","âm ghép (拗音) · シャ","しょ","ショッピング","mua sắm"],["チャ","cha","カタカナ","âm ghép (拗音) · チャ","ちゃ","チャンス","cơ hội"],["チュ","chu","カタカナ","âm ghép (拗音) · チャ","ちゅ","アマチュア","nghiệp dư"],["チョ","cho","カタカナ","âm ghép (拗音) · チャ","ちょ","チョコレート","sô-cô-la"],["ニャ","nya","カタカナ","âm ghép (拗音) · ニャ","にゃ","ニャー","meo (tiếng mèo)"],["ニュ","nyu","カタカナ","âm ghép (拗音) · ニャ","にゅ","ニュース","tin tức"],["ニョ","nyo","カタカナ","âm ghép (拗音) · ニャ","にょ","ニョッキ","gnocchi"],["ヒャ","hya","カタカナ","âm ghép (拗音) · ヒャ","ひゃ","ヒャッホー","yahoo! (reo hò)"],["ヒュ","hyu","カタカナ","âm ghép (拗音) · ヒャ","ひゅ","ヒューズ","cầu chì"],["ヒョ","hyo","カタカナ","âm ghép (拗音) · ヒャ","ひょ","ヒョウ","con báo"],["ミャ","mya","カタカナ","âm ghép (拗音) · ミャ","みゃ","ミャンマー","Myanmar"],["ミュ","myu","カタカナ","âm ghép (拗音) · ミャ","みゅ","ミュージック","âm nhạc"],["ミョ","myo","カタカナ","âm ghép (拗音) · ミャ","みょ","ミョウバン","phèn chua"],["リャ","rya","カタカナ","âm ghép (拗音) · リャ","りゃ","リャマ","lạc đà llama"],["リュ","ryu","カタカナ","âm ghép (拗音) · リャ","りゅ","リュック","ba lô"],["リョ","ryo","カタカナ","âm ghép (拗音) · リャ","りょ","",""],["ギャ","gya","カタカナ","âm ghép (拗音) · ギャ","ぎゃ","ギャラリー","phòng tranh"],["ギュ","gyu","カタカナ","âm ghép (拗音) · ギャ","ぎゅ","レギュラー","chính thức"],["ギョ","gyo","カタカナ","âm ghép (拗音) · ギャ","ぎょ","ギョーザ","sủi cảo"],["ジャ","ja","カタカナ","âm ghép (拗音) · ジャ","じゃ","ジャム","mứt"],["ジュ","ju","カタカナ","âm ghép (拗音) · ジャ","じゅ","ジュース","nước ép"],["ジョ","jo","カタカナ","âm ghép (拗音) · ジャ","じょ","ジョギング","chạy bộ"],["ビャ","bya","カタカナ","âm ghép (拗音) · ビャ","びゃ","ビャクダン","gỗ đàn hương"],["ビュ","byu","カタカナ","âm ghép (拗音) · ビャ","びゅ","インタビュー","phỏng vấn"],["ビョ","byo","カタカナ","âm ghép (拗音) · ビャ","びょ","",""],["ピャ","pya","カタカナ","âm ghép (拗音) · ピャ","ぴゃ","",""],["ピュ","pyu","カタカナ","âm ghép (拗音) · ピャ","ぴゅ","コンピューター","máy tính"],["ピョ","pyo","カタカナ","âm ghép (拗音) · ピャ","ぴょ","ピョンピョン","nhảy tưng tưng"],["ファ","fa","カタカナ","âm mở rộng (ngoại lai)","ふぁ","ファン","người hâm mộ"],["フィ","fi","カタカナ","âm mở rộng (ngoại lai)","ふぃ","フィルム","cuộn phim"],["フェ","fe","カタカナ","âm mở rộng (ngoại lai)","ふぇ","カフェ","quán cà phê"],["フォ","fo","カタカナ","âm mở rộng (ngoại lai)","ふぉ","フォーク","cái nĩa"],["ティ","ti","カタカナ","âm mở rộng (ngoại lai)","てぃ","パーティー","bữa tiệc"],["ディ","di","カタカナ","âm mở rộng (ngoại lai)","でぃ","メディア","truyền thông"],["チェ","che","カタカナ","âm mở rộng (ngoại lai)","ちぇ","チェック","kiểm tra"],["シェ","she","カタカナ","âm mở rộng (ngoại lai)","しぇ","シェフ","đầu bếp"],["ジェ","je","カタカナ","âm mở rộng (ngoại lai)","じぇ","ジェット","máy bay phản lực"],["ウィ","wi","カタカナ","âm mở rộng (ngoại lai)","うぃ","ウィンドウ","cửa sổ (máy tính)"],["ウェ","we","カタカナ","âm mở rộng (ngoại lai)","うぇ","ウェブ","web"],["ヴ","vu","カタカナ","âm mở rộng (ngoại lai)","ゔ","ヴァイオリン","violin"]];
/* ======== JapanForge · かな – cùng chuẩn LingoForge (bài 10 chữ, SRS, phòng thi 50 câu) ======== */
const LEVELS=["ひらがな", "カタカナ"];
const LESSON=10;                                    // 10 từ / ngày, như HanziForge
// Lộ trình: mỗi cấp = ngày học từ mới (10 từ) + ~35% ngày ôn/thi thử, giống tỉ lệ HSK
const DAY0={};
const WORDS=RAW.map((a,i)=>({id:i,w:a[0],py:a[1],reads:[a[0]],r0:a[0],pos:'',vi:'',en:a[1],grp:a[3],pair:a[4],ex:a[5],exp:'',exe:a[5]?`${a[5]} – ${a[6]}`:'',sub:`${a[1]} · ${a[3]}`,lv:a[2]}));
const BY={};LEVELS.forEach(l=>BY[l]=WORDS.filter(w=>w.lv===l));
{let d=1;for(const l of LEVELS){DAY0[l]=d;const nd=Math.ceil(BY[l].length/LESSON);d+=nd+Math.max(8,Math.round(nd*.35))}var TOTAL_DAYS=d-1}
WORDS.forEach(w=>{const k=BY[w.lv].indexOf(w);w.day=DAY0[w.lv]+Math.floor(k/LESSON)});
const mean=w=>w.vi||w.en;                          // hiện chỉ có nghĩa tiếng Anh (OpenJLPT / JMdict)
const $=s=>document.querySelector(s);
const app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- storage (tiền tố jkn_ – tách riêng khỏi các trang khác) ---------- */
const ST={get(k,d){try{const v=JSON.parse(localStorage.getItem('jkn_'+k));return v===null?d:v}catch(e){return d}},set(k,v){try{localStorage.setItem('jkn_'+k,JSON.stringify(v))}catch(e){}}};
let srs=ST.get('srs',{});
let hist=ST.get('hist',[]);
const INT=[0,1,3,7,16,35];
function grade(id,ok){const s=srs[id]||{b:0,d:0};s.b=ok?Math.min(5,s.b+1):0;s.d=Date.now()+(ok?INT[s.b]*864e5:6e5);srs[id]=s;ST.set('srs',srs)}
const known=l=>BY[l].filter(w=>srs[w.id]&&srs[w.id].b>=2).length;
const due=()=>WORDS.filter(w=>srs[w.id]&&srs[w.id].d<=Date.now());
/* ---------- rng ---------- */
function rng(seed){let a=seed>>>0;return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const shuf=(arr,r=Math.random)=>{const a=arr.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=(a,r=Math.random)=>a[Math.floor(r()*a.length)];
/* ---------- kana / romaji ---------- */
const toHira=s=>String(s).replace(/[\u30a1-\u30f6]/g,c=>String.fromCharCode(c.charCodeAt(0)-0x60));
const RM={きゃ:'kya',きゅ:'kyu',きょ:'kyo',しゃ:'sha',しゅ:'shu',しょ:'sho',ちゃ:'cha',ちゅ:'chu',ちょ:'cho',にゃ:'nya',にゅ:'nyu',にょ:'nyo',ひゃ:'hya',ひゅ:'hyu',ひょ:'hyo',みゃ:'mya',みゅ:'myu',みょ:'myo',りゃ:'rya',りゅ:'ryu',りょ:'ryo',ぎゃ:'gya',ぎゅ:'gyu',ぎょ:'gyo',じゃ:'ja',じゅ:'ju',じょ:'jo',びゃ:'bya',びゅ:'byu',びょ:'byo',ぴゃ:'pya',ぴゅ:'pyu',ぴょ:'pyo',ちぇ:'che',しぇ:'she',じぇ:'je',てぃ:'ti',でぃ:'di',ふぁ:'fa',ふぃ:'fi',ふぇ:'fe',ふぉ:'fo',うぃ:'wi',うぇ:'we',うぉ:'wo',ゔぁ:'va',
 あ:'a',い:'i',う:'u',え:'e',お:'o',か:'ka',き:'ki',く:'ku',け:'ke',こ:'ko',さ:'sa',し:'shi',す:'su',せ:'se',そ:'so',た:'ta',ち:'chi',つ:'tsu',て:'te',と:'to',な:'na',に:'ni',ぬ:'nu',ね:'ne',の:'no',は:'ha',ひ:'hi',ふ:'fu',へ:'he',ほ:'ho',ま:'ma',み:'mi',む:'mu',め:'me',も:'mo',や:'ya',ゆ:'yu',よ:'yo',ら:'ra',り:'ri',る:'ru',れ:'re',ろ:'ro',わ:'wa',ゐ:'i',ゑ:'e',を:'o',ん:'n',が:'ga',ぎ:'gi',ぐ:'gu',げ:'ge',ご:'go',ざ:'za',じ:'ji',ず:'zu',ぜ:'ze',ぞ:'zo',だ:'da',ぢ:'ji',づ:'zu',で:'de',ど:'do',ば:'ba',び:'bi',ぶ:'bu',べ:'be',ぼ:'bo',ぱ:'pa',ぴ:'pi',ぷ:'pu',ぺ:'pe',ぽ:'po',ゔ:'vu',ぁ:'a',ぃ:'i',ぅ:'u',ぇ:'e',ぉ:'o',ゃ:'ya',ゅ:'yu',ょ:'yo',ゎ:'wa'};
function romaji(s){s=toHira(s);let o='';for(let i=0;i<s.length;i++){const two=s.slice(i,i+2);if(RM[two]){o+=RM[two];i++;continue}const c=s[i];
 if(c==='っ'){const n=RM[s.slice(i+1,i+3)]||RM[s[i+1]]||'';o+=n?n[0]==='c'?'t':n[0]:'';continue}
 if(c==='ー'){o+=o.slice(-1);continue}o+=RM[c]!==undefined?RM[c]:''}return o}
const rnorm=s=>String(s).toLowerCase().replace(/[^a-z]/g,'').replace(/ou/g,'o').replace(/(a|i|u|e|o)\1+/g,'$1').replace(/nn/g,'n').replace(/m(?=[bpm])/g,'n');
const isJa=s=>/[\u3040-\u30ff\u3400-\u9fff]/.test(s);
const altsOf=w=>[...w.w.split(/\s*\/\s*|\s+/),...w.reads].filter(Boolean);
/* Đáp án gõ: chấp nhận chữ (kanji/kana), cách đọc kana (hiragana = katakana), hoặc romaji (bỏ trường âm). */
function okInput(inp,w){const t=String(inp||'').trim();if(!t)return false;if(w.grp&&!isJa(t)){const h=String(t).toLowerCase().replace(/^si/,'shi').replace(/^ti$/,w.py==='ti'?'ti':'chi').replace(/^tu$/,'tsu').replace(/^hu$/,'fu').replace(/^(zi|di)$/,'ji').replace(/^du$/,'zu').replace(/^sy/,'sh').replace(/^ty/,'ch').replace(/^(zy|jy)/,'j').replace(/^wo$/,'o').replace(/^nn$/,'n');return h===w.py||rnorm(h)===rnorm(w.py)}
 if(isJa(t)){const h=toHira(t.replace(/\s/g,''));return altsOf(w).some(a=>toHira(a)===h)}
 const r=rnorm(t);return w.reads.some(x=>rnorm(romaji(x))===r)}
/* Bẫy cách đọc: trường âm, âm ngắt っ, dakuten, ゃゅょ nhỏ/lớn */
const DK={か:'が',き:'ぎ',く:'ぐ',け:'げ',こ:'ご',さ:'ざ',し:'じ',す:'ず',せ:'ぜ',そ:'ぞ',た:'だ',ち:'ぢ',つ:'づ',て:'で',と:'ど',は:'ば',ひ:'び',ふ:'ぶ',へ:'べ',ほ:'ぼ'};
const DKR={};for(const[k,v]of Object.entries(DK))DKR[v]=k;
const ROW_O='おこそとのほもよろごぞどぼぽょ',ROW_E='えけせてねへめれげぜでべぺ';
function readVariants(r){const c=[...r],out=new Set();
 c.forEach((x,i)=>{const y=DK[x]||DKR[x];if(y){const d=c.slice();d[i]=y;out.add(d.join(''))}
  if(x==='っ'){const d=c.slice();d.splice(i,1);out.add(d.join(''))}
  if('かきくけこさしすせそたちつてとぱぴぷぺぽ'.includes(x)&&i>0&&c[i-1]!=='っ'&&c[i-1]!=='ん'){const d=c.slice();d.splice(i,0,'っ');out.add(d.join(''))}
  if((x==='う'||x==='い'||x==='ー')&&i>0){const d=c.slice();d.splice(i,1);out.add(d.join(''))}
  if(ROW_O.includes(x)&&c[i+1]!=='う'){const d=c.slice();d.splice(i+1,0,'う');out.add(d.join(''))}
  if(x==='ゃ'||x==='ゅ'||x==='ょ'){const d=c.slice();d[i]={ゃ:'や',ゅ:'ゆ',ょ:'よ'}[x];out.add(d.join(''))}});
 out.delete(r);return[...out].filter(x=>x.length>0)}
const KANJI=/[\u3400-\u9fff]/;
/* ---------- speech ---------- */
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='ja-JP';u.rate=.85;const v=speechSynthesis.getVoices().find(v=>/^ja/i.test(v.lang));if(v)u.voice=v;speechSynthesis.speak(u)}catch(e){}}
try{speechSynthesis.getVoices();speechSynthesis.onvoiceschanged=()=>{}}catch(e){}
/* ---------- FX: sound + particles ---------- */
const FX={snd:ST.get('snd',true),ac:null,parts:[],raf:0,
 tone(f,d,type='sine',v=.08,delay=0){if(!this.snd)return;try{this.ac=this.ac||new(window.AudioContext||window.webkitAudioContext)();const c=this.ac,o=c.createOscillator(),g=c.createGain(),t=c.currentTime+delay;o.type=type;o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02)}catch(e){}},
 ok(){this.tone(660,.12,'triangle');this.tone(990,.2,'triangle',.08,.08)},
 bad(){this.tone(180,.28,'sawtooth',.05);this.tone(120,.3,'sawtooth',.05,.08)},
 tick(){this.tone(1300,.04,'square',.025)},
 click(n=0){this.tone(480+n*35,.05,'triangle',.04)},
 win(){[523,659,784,1046,1318].forEach((f,i)=>this.tone(f,.3,'triangle',.07,i*.1))},
 cls(el,c){if(!el||!el.classList)return;el.classList.remove(c);void el.offsetWidth;el.classList.add(c)},
 toast(t,c){const d=document.createElement('div');d.className='toast';d.style.color=c||'var(--yel)';d.innerHTML=t;document.body.appendChild(d);setTimeout(()=>d.remove(),1400)},
 burst(x,y,n=40,cols=['#4fd1c5','#f2c14e','#e2726e','#ffffff']){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=2+Math.random()*7;this.parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-3,l:50+Math.random()*40,c:cols[i%cols.length],r:2+Math.random()*4,rot:Math.random()*6})}this.run()},
 rain(n=160){const cols=['#4fd1c5','#f2c14e','#e2726e','#ffffff','#8ab4ff'];for(let i=0;i<n;i++)this.parts.push({x:Math.random()*innerWidth,y:-20-Math.random()*400,vx:(Math.random()-.5)*3,vy:2+Math.random()*4,l:260,c:cols[i%5],r:3+Math.random()*4,rot:Math.random()*6});this.run()},
 at(el,n=40){if(!el||!el.getBoundingClientRect)return;const r=el.getBoundingClientRect();this.burst(r.left+r.width/2,r.top+r.height/2,n)},
 run(){if(!this.raf)this.raf=requestAnimationFrame(()=>this.loop())},
 loop(){const cv=this.cv,cx=this.cx;if(!cx){this.parts=[];this.raf=0;return}cx.clearRect(0,0,cv.width,cv.height);
  this.parts=this.parts.filter(p=>p.l-->0&&p.y<cv.height+30);
  for(const p of this.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.16;p.vx*=.99;p.rot+=.15;cx.save();cx.globalAlpha=Math.min(1,p.l/30);cx.translate(p.x,p.y);cx.rotate(p.rot);cx.fillStyle=p.c;cx.fillRect(-p.r,-p.r/2,p.r*2,p.r);cx.restore()}
  this.raf=this.parts.length?requestAnimationFrame(()=>this.loop()):0}
};
(()=>{const cv=document.createElement('canvas');cv.id='fx';document.body.appendChild(cv);FX.cv=cv;FX.cx=cv.getContext&&cv.getContext('2d');const rs=()=>{cv.width=innerWidth;cv.height=innerHeight};rs();addEventListener('resize',rs)})();
function countUp(el,to,ms=1000){if(!el)return;const t0=performance.now();const f=t=>{const p=Math.min(1,(t-t0)/ms);el.textContent=Math.round(to*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}
const letters=s=>[...s].map((c,i)=>`<span style="animation-delay:${i*60}ms">${esc(c)}</span>`).join('');
/* ---------- helpers ---------- */
const hasEx=w=>w.ex&&w.ex.includes(w.w);
function highlight(ex,w){return esc(ex).split(esc(w)).join(`<mark>${esc(w)}</mark>`)}
function blankEx(ex,w){const i=ex.indexOf(w);return i<0?esc(ex):esc(ex.slice(0,i))+'<b>＿＿</b>'+esc(ex.slice(i+w.length))}
const meanHTML=w=>`<b>${esc(w.py)}</b> <span class="mut">· ${esc(w.grp)} · cặp: <span class="han">${esc(w.pair)}</span></span>`;
/* ---------- router ---------- */
let view='home',cleanup=null;
function go(v,arg){if(cleanup){cleanup();cleanup=null}view=v;document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.v===v||(v==='study'&&b.dataset.v==='path')||(v==='quiz'&&b.dataset.v==='test')));window.scrollTo(0,0);document.body.classList.remove('danger');V[v](arg);FX.cls(app,'anim')}
document.querySelectorAll('#nav button').forEach(b=>b.onclick=()=>go(b.dataset.v));
document.querySelectorAll('#fsz button').forEach(b=>b.onclick=()=>{document.querySelectorAll('#fsz button').forEach(x=>x.classList.remove('on'));b.classList.add('on');document.documentElement.style.setProperty('--fs',b.dataset.f);ST.set('fs',b.dataset.f)});
$('#themeBtn').onclick=()=>{document.body.classList.toggle('lightmode');ST.set('light',document.body.classList.contains('lightmode'))};
const sndB=$('#sndBtn');const sndUI=()=>{sndB.textContent=FX.snd?'🔊':'🔇'};sndUI();sndB.onclick=()=>{FX.snd=!FX.snd;ST.set('snd',FX.snd);sndUI();FX.ok()};
if(ST.get('light',false))document.body.classList.add('lightmode');
{const f=ST.get('fs',null);if(f){document.documentElement.style.setProperty('--fs',f);document.querySelectorAll('#fsz button').forEach(b=>b.classList.toggle('on',b.dataset.f==f))}}

const TYPES=["Chữ → âm (romaji)", "Âm → chữ", "Bẫy chữ giống nhau", "Hiragana ↔ Katakana", "Nghe → chọn chữ", "Nghe → chọn âm", "Nghe → gõ romaji", "Điền chữ vào từ"];
const LVDESC={"ひらがな": "Chữ mềm · 46 cơ bản + đục + ghép", "カタカナ": "Chữ cứng · từ ngoại lai + âm mở rộng"};
const lessonsOf=l=>{const ws=BY[l],out=[];for(let i=0;i<ws.length;i+=LESSON)out.push({day:DAY0[l]+i/LESSON,list:ws.slice(i,i+LESSON)});return out};
function nextLesson(){for(const l of LEVELS)for(const x of lessonsOf(l))if(x.list.some(w=>!(srs[w.id]&&srs[w.id].b>=1)))return{l,...x};return null}
const V={};
/* ---------- HOME ---------- */
V.home=()=>{
 const d=due().length,tot=Object.values(srs).filter(s=>s.b>=2).length,nx=nextLesson();
 app.innerHTML=`<h1 class="hero">かな · Thuộc bảng chữ trước, học từ sau.</h1>
 <p class="mut"><b id="wc">0</b> chữ hiragana + katakana · 10 chữ/ngày · ${TOTAL_DAYS} ngày · gõ romaji · bẫy シ/ツ, ソ/ン, ぬ/め · nghe chọn chữ · đề 50 câu.</p>
 <div class="row" style="margin:18px 0 6px">
  ${nx?`<button class="btn pri" id="nxBtn">▶ Học tiếp: ${nx.l} · Ngày ${nx.day}</button>`:''}
  <button class="btn" onclick="go('review')">🔁 Ôn ${d} từ đến hạn</button>
  <button class="btn dan" onclick="go('test')">🔥 Vào phòng thi</button>
  <span class="mut">Đã thuộc: <b style="color:var(--acc)">${tot}</b> chữ</span>
 </div>
 <h2>Chọn cấp độ</h2>
 <div class="grid">${LEVELS.map(l=>{const n=BY[l].length,k=known(l);return`<div class="box lvcard" onclick="go('path','${l}')">
  <span class="lvtag">${l}</span><div><b>${n}</b> <span class="mut">chữ · ${Math.ceil(n/LESSON)} ngày học · từ ngày ${DAY0[l]}</span></div>
  <div class="mut" style="font-size:13px;margin-top:4px">${LVDESC[l]}</div>
  <div class="bar"><i style="width:${n?k/n*100:0}%"></i></div><small class="mut">${k}/${n} đã nhớ</small></div>`}).join('')}</div>
 <h2>Các dạng câu hỏi trong phòng thi</h2>
 <div class="types">${TYPES.map((t,i)=>`<span style="animation-delay:${200+i*45}ms">${t}</span>`).join('')}</div>
 <p class="mut" style="margin-top:18px;font-size:12px">Bảng kana: biên soạn cho LingoForge. Từ ví dụ + nghĩa Việt: biên soạn cho LingoForge. Học xong かな → sang <a href="kanji.html">漢字</a> và <a href="index.html">語彙</a>.<br>Mẹo: っ (tsu nhỏ) = ngắt âm, gấp đôi phụ âm sau (きって = kitte) · ー = kéo dài nguyên âm (コーヒー = koohii).</p>`;
 if(nx)$('#nxBtn').onclick=()=>go('study',{list:nx.list,title:`${nx.l} · Ngày ${nx.day}`});
 countUp($('#wc'),WORDS.length,1200);
 document.querySelectorAll('.lvcard').forEach(c=>{c.onmousemove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*16}deg) rotateX(${-y*16}deg) translateY(-4px)`};c.onmouseleave=()=>c.style.transform=''});
};
/* ---------- PATH ---------- */
let curLv=ST.get('lv','ひらがな');if(!LEVELS.includes(curLv))curLv='ひらがな';
V.path=(l)=>{if(l)curLv=l;ST.set('lv',curLv);const ls=lessonsOf(curLv);
 app.innerHTML=`<h1>Lộ trình ${curLv}</h1><div class="row" style="margin:10px 0 18px">${LEVELS.map(x=>`<button class="btn ${x===curLv?'pri':''}" onclick="go('path','${x}')">${x}</button>`).join('')}</div>
 <div class="lessons">${ls.map((x,i)=>{const k=x.list.filter(w=>srs[w.id]&&srs[w.id].b>=2).length;
  return`<button class="lesson" data-i="${i}"><b>Ngày ${x.day}${k===x.list.length?' ✅':''}</b><small style="font-size:15px">${esc(x.list.slice(0,4).map(w=>w.w).join(' '))}…</small><div class="bar"><i style="width:${k/x.list.length*100}%"></i></div></button>`}).join('')}</div>
 <p class="mut" style="margin-top:16px;font-size:13px">Mỗi ngày ${LESSON} từ; số ngày đã chừa sẵn ngày ôn tập giữa các cấp (tổng ${TOTAL_DAYS} ngày). Nhấn "Đã nhớ" để đẩy từ lên hộp ôn xa hơn (1→3→7→16→35 ngày).</p>`;
 document.querySelectorAll('.lesson').forEach(b=>b.onclick=()=>{const x=ls[+b.dataset.i];go('study',{list:x.list,title:`${curLv} · Ngày ${x.day}`})});
};
/* ---------- STUDY ---------- */
let front=ST.get('front','zh');
V.study=({list,title})=>{
 let q=list.slice(),i=0,flipped=false,checked=false,again=[],streak=0;
 function render(){
  if(i>=q.length){if(again.length){q=shuf(again);again=[];i=0;FX.toast('↺ Vòng ôn lại','var(--red)')}else{FX.win();FX.rain();app.innerHTML=`<div class="box" style="text-align:center;padding:50px"><h1 class="hero">🎉 Xong ${esc(title)}</h1><p class="mut">Mọi từ đã được lưu vào lịch ôn tập.</p><div class="row" style="justify-content:center;margin-top:16px"><button class="btn pri" onclick="go('path')">Về lộ trình</button><button class="btn dan" onclick="go('test')">Thi thử ngay</button></div></div>`;FX.cls(app,'anim');return}}
  const w=q[i];flipped=false;checked=false;
  const recall=front==='hint';
  app.innerHTML=`<div class="topbar"><div class="row"><button class="chip" onclick="go('path')">✕ Thoát</button><span class="crumb">${esc(title.toUpperCase())}</span></div>
   <div class="row"><span class="mut" style="font-size:13px">Mặt trước:</span><div class="pill"><button class="${front==='zh'?'on':''}" data-fr="zh">日本語</button><button class="${front==='hint'?'on':''}" data-fr="hint">Nghĩa</button></div></div></div>
  <div class="card" id="sc">
   <div class="kicker">${recall?'ÂM · GÕ CHỮ HOẶC ROMAJI':'CHỮ · ÂM · TỪ VÍ DỤ'} <span style="margin-left:auto;color:var(--mut)">${w.lv} · Ngày ${w.day} · ${i+1}/${q.length}${streak>=3?` · <span style="color:var(--yel)">🔥${streak}</span>`:''}</span></div>
   ${recall?`<div class="word" style="font-size:calc(28px*var(--fs));letter-spacing:0">${esc(mean(w))}</div><div class="ipa">${esc(w.lv)} · ${esc(w.grp)}</div>`
     :`<div class="word han">${letters(w.w)}</div><div class="ipa py">${esc(w.sub)}</div>`}
   <div class="typer"><input id="ty" autocomplete="off" spellcheck="false" placeholder="${recall?'Gõ từ, hiragana hoặc romaji…':'Gõ lại từ / cách đọc để khắc vào não…'}"><button class="btn" id="retype">Gõ lại</button></div>
   <div class="fb" id="fb"></div>
   <div id="det" class="${recall?'hidden':''}">
    <div class="usage"><span class="l">NGHĨA</span><div>${recall?`<span class="han" style="font-size:22px">${esc(w.w)}</span> ${esc(w.py)} — `:''}${meanHTML(w)}</div></div>
    <div class="exs">
     <div class="ex"><span class="n">01</span><span class="han" style="font-size:18px">${w.ex?(recall?blankEx(w.ex,w.w):highlight(w.ex,w.w)):'—'}</span><small>Từ ví dụ</small></div>
     <div class="ex"><span class="n">02</span>${esc(w.exe||'—')}<small>Dịch câu ví dụ · <a href="#" id="spkEx">🔊 nghe câu</a></small></div>
    </div>
   </div>
  </div>
  <div class="acts"><button class="btn" id="spk">🔊 NGHE</button><button class="btn" id="flip">↻ LẬT THẺ</button></div>
  <div class="grade"><button class="g1" id="b1">↺ Cần ôn</button><button class="g2" id="b2">✓ Đã nhớ</button></div>
  <div class="keys"><span><kbd>Ctrl</kbd>+<kbd>Space</kbd>Phát âm</span><span><kbd>Space</kbd>Lật thẻ (ô trống)</span><span><kbd>Enter</kbd>Kiểm tra, rồi sang thẻ</span><span><kbd>1</kbd>Cần ôn</span><span><kbd>2</kbd>Đã nhớ</span></div>`;
  document.querySelectorAll('[data-fr]').forEach(b=>b.onclick=()=>{front=b.dataset.fr;ST.set('front',front);render()});
  const ty=$('#ty');setTimeout(()=>ty&&ty.focus&&ty.focus(),30);
  $('#spk').onclick=()=>speak(w.w);$('#spkEx').onclick=e=>{e.preventDefault();speak(w.ex)};$('#flip').onclick=flip;$('#retype').onclick=()=>{ty.value='';ty.className='';$('#fb').textContent='';checked=false;ty.focus()};
  $('#det').onclick=()=>{if($('#det').classList.contains('hidden'))flip()};
  $('#b1').onclick=()=>next(false);$('#b2').onclick=()=>next(true);
  if(!recall)speak(w.w);FX.cls(app,'anim');
 }
 function flip(){flipped=!flipped;const d=$('#det');d.classList.toggle('hidden',front==='hint'?!flipped:flipped);if(!d.classList.contains('hidden'))FX.cls(d,'flipin');FX.click(3)}
 function check(){const w=q[i],ty=$('#ty');const ok=okInput(ty.value,w);ty.className=ok?'ok':'bad';
  $('#fb').className='fb '+(ok?'ok':'bad');$('#fb').innerHTML=ok?`✓ Đúng: ${esc(w.w)} ${esc(w.py)} (${esc(romaji(w.r0))}). Enter để sang thẻ (Đã nhớ)`:`✗ Đáp án: <b>${esc(w.w)}</b> ${esc(w.py)}. Enter để sang thẻ (Cần ôn)`;checked=ok?'ok':'bad';
  const d=$('#det');if(d.classList.contains('hidden')){d.classList.remove('hidden');FX.cls(d,'flipin')}speak(w.w);
  if(ok){streak++;FX.ok();FX.at(ty,30);FX.cls($('#sc'),'glow');if(streak%5===0){FX.toast('🔥 '+streak+' liên tiếp!');FX.rain(70)}}
  else{streak=0;FX.bad();FX.cls(ty,'shake');FX.cls($('#sc'),'flash-red')}}
 function next(ok){const w=q[i];grade(w.id,ok);if(!ok)again.push(w);else FX.click(6);i++;render()}
 const key=e=>{if(e.isComposing||e.keyCode===229)return;const inInput=document.activeElement&&document.activeElement.id==='ty';
  if(e.key===' '&&e.ctrlKey){e.preventDefault();speak(q[i].w);return}
  if(e.key==='Enter'){e.preventDefault();if(!checked){if($('#ty').value.trim())check();else flip()}else next(checked==='ok');return}
  const empty=!$('#ty').value;if(inInput&&!(empty&&[' ','1','2'].includes(e.key)))return;
  if(e.key===' '){e.preventDefault();flip()}else if(e.key==='1')next(false);else if(e.key==='2')next(true)};
 document.addEventListener('keydown',key);cleanup=()=>document.removeEventListener('keydown',key);
 render();
};
/* ---------- REVIEW ---------- */
V.review=()=>{const d=shuf(due());const seen=Object.keys(srs).length;const zero=Object.values(srs).filter(s=>s.b===0).length;
 app.innerHTML=`<h1>Ôn tập</h1><p class="mut">Lặp lại ngắt quãng: sai → quay về hộp 0, đúng → giãn dần 1/3/7/16/35 ngày.</p>
 <div class="grid" style="margin-top:18px">
  <div class="box"><b style="font-size:44px;display:block" id="c1">0</b><div class="mut">từ đến hạn hôm nay</div><button class="btn pri" style="margin-top:12px" ${d.length?'':'disabled'} onclick='go("study",{list:due().slice(0,60),title:"Ôn tập đến hạn"})'>Ôn ngay</button></div>
  <div class="box"><b style="font-size:44px;color:var(--yel);display:block" id="c2">0</b><div class="mut">từ đã từng học</div></div>
  <div class="box"><b style="font-size:44px;color:var(--red);display:block" id="c3">0</b><div class="mut">từ đang "nằm hộp 0" (hay sai)</div><button class="btn dan" style="margin-top:12px" onclick='go("study",{list:WORDS.filter(w=>srs[w.id]&&srs[w.id].b===0).slice(0,60),title:"Từ hay sai"})'>Cày lại</button></div>
 </div>
 <h2>Học từ ngẫu nhiên theo cấp</h2><div class="row">${LEVELS.map(l=>`<button class="btn" onclick='go("study",{list:shuf(BY["${l}"]).slice(0,20),title:"Random ${l}"})'>${l} × 20</button>`).join('')}</div>`;
 countUp($('#c1'),d.length);countUp($('#c2'),seen);countUp($('#c3'),zero);
};
/* ---------- QUESTION GENERATORS ---------- */
const ORDER=["SECTION 1 · CHỮ → ÂM", "SECTION 2 · ÂM → CHỮ", "SECTION 3 · BẪY CHỮ GIỐNG", "SECTION 4 · NGHE", "SECTION 5 · TRONG TỪ"];
const S=ORDER;
const posKey=w=>(w.pos||'').split('/')[0];
const SEG=(typeof Intl!=='undefined'&&Intl.Segmenter)?new Intl.Segmenter('ja',{granularity:'word'}):null;
function segment(s){if(!SEG)return[];const out=[];for(const x of SEG.segment(s)){if(!x.segment.trim())continue;
 // gộp trợ từ/đuôi 1 kana vào từ đứng trước để thẻ không quá vụn
 if(out.length&&/^[\u3041-\u3093]$/.test(x.segment)&&!/^[はがをにでとへもの]$/.test(x.segment))out[out.length-1]+=x.segment;else out.push(x.segment)}return out}
function samePos(pool,w,n,r,f=x=>x.w){const p=posKey(w);const seen=new Set([f(w)]);const out=[];
 for(const x of shuf(pool.filter(x=>posKey(x)===p),r).concat(shuf(pool,r))){const k=f(x);if(!k||seen.has(k))continue;seen.add(k);out.push(x);if(out.length>=n)break}return out}
function mkMC(type,sec,prompt,correct,dist,r,exp,w){{const sn=new Set([correct]);dist=dist.filter(x=>{if(!x||sn.has(x))return false;sn.add(x);return true})}if(dist.length<3)return null;const o=shuf([correct,...dist.slice(0,3)],r);return{type,sec,prompt,opts:o,ans:o.indexOf(correct),exp,wid:w?w.id:null}}
function expW(w){return `<span class="han" style="font-size:20px"><b>${esc(w.w)}</b></span> ${esc(w.py)} <i>(${esc(romaji(w.r0))})</i> — ${meanHTML(w)}${w.ex?`<br><span class="han">${highlight(w.ex,w.w)}</span><br><span class="mut">${esc(w.exe)}</span>`:''}`}
const sameLen=(pool,w)=>pool.filter(x=>[...x.w].length===[...w.w].length&&KANJI.test(x.w)===KANJI.test(w.w));
const G={
 mean(w,pool,r){return mkMC('mean',S[0],`<span class="tag">TỪ → NGHĨA</span> Từ <span class="han big">${esc(w.w)}</span> nghĩa là gì?`,mean(w),samePos(pool,w,6,r,mean).map(mean),r,expW(w),w)},
 rev(w,pool,r){const q=mkMC('rev',S[0],`<span class="tag">NGHĨA → TỪ</span> Chọn từ có nghĩa: <b>"${esc(mean(w))}"</b>`,w.w,samePos(sameLen(pool,w).length>8?sameLen(pool,w):pool,w,6,r).map(x=>x.w),r,expW(w),w);if(q)q.big=1;return q},
 type(w,pool,r){return{type:'type',sec:S[0],prompt:`<span class="tag">TỰ GÕ</span> Gõ từ có nghĩa <b>"${esc(mean(w))}"</b> <span class="mut" style="font-size:14px">(${[...w.r0].length} kana · gõ từ, hiragana hoặc romaji)</span>`,input:w,exp:expW(w),wid:w.id}},
 char(w,pool,r){const cs=[...w.w].filter(c=>KANJI.test(c));if(!cs.length||[...w.w].length<2)return null;const c=pick(cs,r);const d=shuf(pool.filter(x=>x.w!==w.w&&x.w.includes(c)),r).map(x=>x.w);if(d.length<3)return null;
  const q=mkMC('char',S[0],`<span class="tag">BẪY KANJI GIỐNG</span> Các từ đều chứa <span class="han">「${esc(c)}」</span>. Từ nào nghĩa là <b>"${esc(mean(w))}"</b>?`,w.w,d,r,expW(w),w);if(q)q.big=1;return q},
 py(w,pool,r){if(!KANJI.test(w.w))return null;const d=shuf(sameLen(pool,w).filter(x=>[...x.r0].length===[...w.r0].length),r).map(x=>x.r0);const tv=readVariants(w.r0);if(tv.length)d.unshift(pick(tv,r));
  return mkMC('py',S[1],`<span class="tag">CÁCH ĐỌC</span> Cách đọc đúng của <span class="han big">${esc(w.w)}</span>?`,w.r0,d,r,expW(w),w)},
 tone(w,pool,r){const tv=shuf(readVariants(w.r0),r);if(tv.length<3)return null;const q=mkMC('tone',S[1],`<span class="tag">BẪY TRƯỜNG ÂM · っ · DAKUTEN</span> ${KANJI.test(w.w)?`<span class="han big">${esc(w.w)}</span> đọc là`:`Từ nghĩa <b>"${esc(mean(w))}"</b> viết đúng là`}:`,w.r0,tv,r,expW(w),w);if(q){q.audio=w.r0;q.big=1}return q},
 cloze(w,pool,r){if(!hasEx(w))return null;const d=samePos(sameLen(pool,w).length>8?sameLen(pool,w):pool,w,8,r).map(x=>x.w).filter(x=>!w.ex.includes(x));
  const q=mkMC('cloze',S[2],`<span class="tag">ĐIỀN TỪ</span> Chọn từ điền vào chỗ trống:<br><span class="han" style="font-size:24px">${blankEx(w.ex,w.w)}</span><br><span class="mut" style="font-size:14px">${esc(w.exe)}</span>`,w.w,d,r,expW(w),w);if(q)q.big=1;return q},
 listen(w,pool,r){const pw=w.r0;const near=pool.filter(x=>x.w!==w.w&&(x.r0.slice(0,2)===pw.slice(0,2)||x.w[0]===w.w[0]));
  const d=shuf(near,r).map(x=>x.w).concat(samePos(sameLen(pool,w),w,6,r).map(x=>x.w));
  const q=mkMC('listen',S[3],`<span class="tag">NGHE → TỪ</span> Nghe và chọn từ bạn vừa nghe <span class="mut" style="font-size:14px">(🔊 hoặc phím R để nghe lại)</span>`,w.w,d,r,expW(w),w);if(q){q.audio=w.w;q.big=1}return q},
 lmean(w,pool,r){const q=mkMC('lmean',S[3],`<span class="tag">NGHE → NGHĨA</span> Nghe và chọn nghĩa đúng <span class="mut" style="font-size:14px">(không nhìn chữ)</span>`,mean(w),samePos(pool,w,6,r,mean).map(mean),r,expW(w),w);if(q)q.audio=w.w;return q},
 dict(w,pool,r){if(!hasEx(w))return null;return{type:'dict',sec:S[3],prompt:`<span class="tag">NGHE CÂU · ĐIỀN TỪ</span> Nghe câu và <b>GÕ</b> từ còn thiếu (từ, hiragana hoặc romaji):<br><span class="han" style="font-size:24px">${blankEx(w.ex,w.w)}</span>`,audio:w.ex,input:w,exp:expW(w),wid:w.id}},
 order(w,pool,r){if(!w.ex)return null;const s=w.ex.replace(/[。！？!?.]+$/,'');if(/[，,；;：:“”"、（）()「」]/.test(s))return null;const toks=segment(s);if(toks.length<4||toks.length>9)return null;
  let sh=shuf(toks,r),g=0;while(sh.join('')===toks.join('')&&g++<5)sh=shuf(toks,r);
  return{type:'order',sec:S[4],prompt:`<span class="tag">SẮP XẾP CÂU</span> Sắp xếp thành câu hoàn chỉnh (có <span class="han">「${esc(w.w)}」</span>):<br><span class="mut" style="font-size:14px">${esc(w.exe)}</span>`,words:toks,toks:sh,audio:null,exp:expW(w),wid:w.id}}
};

/* ---- generators riêng cho KANA ---- */
const CONF=[['ぬ','め'],['わ','ね','れ'],['る','ろ'],['は','ほ','け'],['さ','き','ち'],['い','り'],['あ','お'],['ま','も'],['こ','に','た'],['シ','ツ','ソ','ン'],['ク','タ','ケ'],['ウ','ワ','フ','ヲ'],['ユ','コ','ヨ','エ'],['チ','テ'],['ノ','メ','ヌ'],['ア','マ','ヤ'],['セ','サ','ヒ'],['ロ','コ']];
const confOf=c=>{const g=CONF.find(g=>g.includes(c));return g?g.filter(x=>x!==c):[]};
const KMAP={};WORDS.forEach(w=>KMAP[w.w]=w);
const others=(pool,w,r)=>shuf(pool.filter(x=>x.lv===w.lv&&x.py!==w.py&&x.w!==w.w),r);
const near=(pool,w,r)=>{const g=pool.filter(x=>x.lv===w.lv&&x.py!==w.py&&(x.grp===w.grp||x.py[0]===w.py[0]||x.py.slice(-1)===w.py.slice(-1)));return shuf(g,r).concat(others(pool,w,r))};
const kexp=w=>`<span class="han" style="font-size:26px"><b>${esc(w.w)}</b></span> = <b>${esc(w.py)}</b> · ${esc(w.lv)} · ${esc(w.grp)} · cặp <span class="han">${esc(w.pair)}</span>${w.ex?`<br>Ví dụ: <span class="han">${highlight(w.ex,w.w)}</span> <span class="mut">${esc(w.exe.split(' – ')[1]||'')}</span>`:''}`;
const KB=(q)=>{if(q)q.big=1;return q};
Object.assign(G,{
 kmean(w,pool,r){return mkMC('kmean',S[0],`<span class="tag">CHỮ → ÂM</span> <span class="han big">${esc(w.w)}</span> đọc là?`,w.py,near(pool,w,r).map(x=>x.py),r,kexp(w),w)},
 krev(w,pool,r){return KB(mkMC('krev',S[1],`<span class="tag">ÂM → CHỮ</span> Chọn chữ ${esc(w.lv)} đọc là <b>"${esc(w.py)}"</b>`,w.w,near(pool,w,r).map(x=>x.w),r,kexp(w),w))},
 kconf(w,pool,r){const c=confOf(w.w).filter(x=>KMAP[x]&&KMAP[x].py!==w.py);if(c.length<1)return null;const d=c.concat(near(pool,w,r).map(x=>x.w));
  return KB(mkMC('kconf',S[2],`<span class="tag">BẪY CHỮ GIỐNG</span> Chữ nào đọc là <b>"${esc(w.py)}"</b>?`,w.w,d,r,kexp(w),w))},
 kswap(w,pool,r){const p=KMAP[w.pair];if(!p)return null;const d=WORDS.filter(x=>x.lv===p.lv&&x.py!==p.py&&(x.grp===p.grp||confOf(p.w).includes(x.w))).map(x=>x.w).concat(shuf(WORDS.filter(x=>x.lv===p.lv&&x.py!==p.py),r).map(x=>x.w));
  return KB(mkMC('kswap',S[2],`<span class="tag">${w.lv==='ひらがな'?'HIRAGANA → KATAKANA':'KATAKANA → HIRAGANA'}</span> <span class="han big">${esc(w.w)}</span> viết bằng ${esc(p.lv)} là?`,p.w,shuf(d.slice(0,6),r).concat(d.slice(6)),r,kexp(w),w))},
 klisten(w,pool,r){const q=KB(mkMC('klisten',S[3],`<span class="tag">NGHE → CHỮ</span> Nghe và chọn chữ <span class="mut" style="font-size:14px">(🔊 / phím R)</span>`,w.w,near(pool,w,r).map(x=>x.w),r,kexp(w),w));if(q)q.audio=w.w;return q},
 klmean(w,pool,r){const q=mkMC('klmean',S[3],`<span class="tag">NGHE → ÂM</span> Nghe và chọn romaji đúng`,w.py,near(pool,w,r).map(x=>x.py),r,kexp(w),w);if(q)q.audio=w.w;return q},
 ktype(w,pool,r){return{type:'ktype',sec:S[3],prompt:`<span class="tag">NGHE · GÕ ROMAJI</span> Nghe rồi gõ <b>romaji</b> của chữ ${esc(w.lv)}`,audio:w.w,input:w,exp:kexp(w),wid:w.id}},
 kcloze(w,pool,r){if(!w.ex||!w.ex.includes(w.w))return null;return KB(mkMC('kcloze',S[4],`<span class="tag">ĐIỀN CHỮ</span> Điền chữ còn thiếu: <span class="han" style="font-size:28px">${blankEx(w.ex,w.w)}</span> <span class="mut" style="font-size:14px">(${esc(w.exe.split(' – ')[1]||'')})</span>`,w.w,confOf(w.w).filter(x=>KMAP[x]&&KMAP[x].py!==w.py).concat(near(pool,w,r).map(x=>x.w)).filter(x=>!w.ex.includes(x)),r,kexp(w),w))},
 cloze(){return null},py(){return null}
});
const QUOTA={"kmean": 10, "krev": 8, "kconf": 8, "kswap": 6, "klisten": 6, "klmean": 4, "ktype": 4, "kcloze": 4};
const QSEC=["kmean", "krev", "kconf", "kswap", "klisten", "klmean", "ktype", "kcloze"];
const poolOf=lv=>lv==='MIX'?WORDS:BY[lv];
function buildTest(lv,no){
 const r=rng(lv.length*7919+lv.charCodeAt(lv.length-1)*131+no*104729);
 const pool=poolOf(lv);
 const win=shuf(pool,rng(lv.length*999+lv.charCodeAt(lv.length-1)));
 const per=60,start=((no-1)*per)%Math.max(1,win.length);
 let focus=win.slice(start,start+per);if(focus.length<per)focus=focus.concat(win.slice(0,per-focus.length));
 const used=new Set(),qs=[];
 for(const t of QSEC){const n=QUOTA[t];let c=0;for(const w of shuf(focus.concat(shuf(pool,r).slice(0,200)),r)){if(c>=n)break;if(used.has(w.id))continue;const q=G[t](w,pool,r);if(q){qs.push(q);used.add(w.id);c++}}}
 let g=0;while(qs.length<50&&g++<800){const w=pick(pool,r);if(used.has(w.id))continue;const q=G.cloze(w,pool,r)||G.mean(w,pool,r)||G.py(w,pool,r);if(q){qs.push(q);used.add(w.id)}}
 return ORDER.flatMap(s=>shuf(qs.slice(0,50).filter(q=>q.sec===s),r));
}
/* ---------- TEST CONFIG ---------- */
let tcfg=Object.assign({lv:'ひらがな',no:1,hard:false,instant:true},ST.get('tcfg',{}));
const LVNAME={"MIX": "MIX ひらがな + カタカナ"};
V.test=()=>{const lvOpts=[...LEVELS,...Object.keys(LVNAME)];if(!lvOpts.includes(tcfg.lv))tcfg.lv='ひらがな';const pool=poolOf(tcfg.lv);const nTests=Math.max(1,Math.ceil(pool.length/60));
 if(tcfg.no>nTests)tcfg.no=1;
 const best=no=>{const h=hist.filter(x=>x.lv===tcfg.lv&&x.no===no);return h.length?Math.max(...h.map(x=>x.sc)):null};
 app.innerHTML=`<h1>Phòng thi 🔥</h1><p class="mut">50 câu / đề · 5 section · ${TYPES.length} dạng: chữ → âm, âm → chữ, bẫy chữ giống (シ/ツ, ソ/ン, ぬ/め…), hiragana ↔ katakana, nghe chọn chữ/âm, nghe gõ romaji, điền chữ vào từ. Đáp án nhiễu cùng hàng, gần âm.</p>
 <div class="box" style="margin-top:18px"><b>Cấp độ</b><div class="cfg" style="margin-top:10px">${lvOpts.map(l=>`<button class="${l===tcfg.lv?'on':''}" data-l="${l}">${LVNAME[l]||l}</button>`).join('')}</div>
 <div class="toggle" id="hardT"><div class="sw ${tcfg.hard?'on':''}"></div><div><b>🔥 Hardcore mode</b><br><span class="mut" style="font-size:13px">35 giây/câu, hết giờ tự nhảy câu, KHÔNG được quay lại.</span></div></div>
 <div class="toggle" id="instT"><div class="sw y ${tcfg.instant?'on':''}"></div><div><b>⚡ Phản hồi tức thì + Combo</b><br><span class="mut" style="font-size:13px">Chấm ngay từng câu, giải thích liền. Tắt = thi kín, nộp bài mới biết.</span></div></div></div>
 <h2>Chọn đề (${nTests} đề cho ${LVNAME[tcfg.lv]||tcfg.lv})</h2>
 <div class="cfg">${Array.from({length:nTests},(_,i)=>{const b=best(i+1);return`<button data-n="${i+1}" style="${b!==null?`border-color:${b>=40?'var(--acc)':b>=30?'var(--yel)':'var(--red)'}`:''}">Đề ${i+1}${b!==null?`<br><small>${b}/50</small>`:''}</button>`}).join('')}</div>`;
 document.querySelectorAll('[data-l]').forEach(b=>b.onclick=()=>{tcfg.lv=b.dataset.l;tcfg.no=1;ST.set('tcfg',tcfg);V.test()});
 $('#hardT').onclick=()=>{tcfg.hard=!tcfg.hard;ST.set('tcfg',tcfg);$('#hardT .sw').classList.toggle('on',tcfg.hard);FX.click(tcfg.hard?8:2)};
 $('#instT').onclick=()=>{tcfg.instant=!tcfg.instant;ST.set('tcfg',tcfg);$('#instT .sw').classList.toggle('on',tcfg.instant);FX.click(tcfg.instant?8:2)};
 document.querySelectorAll('[data-n]').forEach(b=>b.onclick=()=>{tcfg.no=+b.dataset.n;ST.set('tcfg',tcfg);go('quiz')});
};
/* ---------- QUIZ ---------- */
const ringHTML=(v,m)=>{const C=2*Math.PI*22;return`<div class="ring"><svg width="54" height="54"><circle class="t" cx="27" cy="27" r="22"/><circle class="p" cx="27" cy="27" r="22" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${(C*(1-Math.max(0,v)/m)).toFixed(1)}"/></svg><b>${Math.max(0,v)}</b></div>`};
V.quiz=()=>{
 const qs=buildTest(tcfg.lv,tcfg.no),N=qs.length,ans=new Array(N).fill(null),lock=new Array(N).fill(false);
 let cur=0,done=false,combo=0,maxCombo=0;const hard=tcfg.hard,inst=tcfg.instant,PER=35;let total=40*60,per=PER;const t0=Date.now();
 const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
 const correct=j=>{const q=qs[j],a=ans[j];if(q.type==='order')return Array.isArray(a)&&a.map(i=>q.toks[i]).join('')===q.words.join('');if(q.input!==undefined)return okInput(a,q.input);return a===q.ans};
 const answered=j=>{const a=ans[j];return Array.isArray(a)?a.length>0:(a!==null&&a!=='')};
 function upd(){const el=$('#tm');if(!el)return;if(hard){el.innerHTML=`<div class="row">${ringHTML(per,PER)}<span class="mut">${fmt(total)}</span></div>`;document.body.classList.toggle('danger',per<=8&&!lock[cur])}else el.innerHTML=`<span class="timer ${total<120?'warn':''}">⏱ ${fmt(total)}</span>`}
 const tick=setInterval(()=>{if(done)return;total--;if(total<=0){finish();return}
  if(hard&&!lock[cur]){per--;if(per<=5&&per>0)FX.tick();if(per<=0){if(inst)reveal();else{FX.bad();advance()}return}}upd()},1000);
 function optsHTML(q){return`<div class="opts">${q.opts.map((o,j)=>{let c='';if(lock[cur])c=j===q.ans?'right':j===ans[cur]?'wrong':'';else if(ans[cur]===j)c='sel';return`<button class="opt ${c}" data-j="${j}"><span class="k">${'ABCD'[j]}</span><span class="${q.big?'han':''}" ${q.big?'style="font-size:22px"':''}>${esc(o)}</span></button>`}).join('')}</div>`}
 function tokHTML(q){const a=ans[cur]||[];return`<div class="tokens ans han" id="tA">${a.length?a.map((i,k)=>`<button class="tok" data-k="${k}">${esc(q.toks[i])}</button>`).join(''):'<span class="mut" style="padding:6px">Bấm các từ bên dưới theo đúng thứ tự… (Backspace để xoá)</span>'}</div><div class="tokens han" id="tP">${q.toks.map((t,i)=>`<button class="tok ${a.includes(i)?'used':''}" data-i="${i}">${esc(t)}</button>`).join('')}</div>`}
 function bodyHTML(q){if(q.type==='order')return tokHTML(q);if(q.input!==undefined)return`<div class="typer" style="max-width:100%"><input id="ti" class="${lock[cur]?(correct(cur)?'ok':'bad'):''}" autocomplete="off" spellcheck="false" placeholder="Gõ từ, hiragana hoặc romaji rồi Enter" value="${esc(ans[cur]||'')}" ${lock[cur]?'disabled':''}></div>`;return optsHTML(q)}
 function solHTML(j){const q=qs[j];if(q.type==='order')return`Câu đúng: <b class="han" style="color:var(--acc)">${esc(q.words.join(''))}</b><br>`;if(q.input!==undefined)return`Đáp án: <b style="color:var(--acc)">${esc(q.input.w)} ${esc(q.input.py)}</b><br>`;return''}
 function bindTokens(){if(lock[cur])return;document.querySelectorAll('#tP .tok').forEach(b=>b.onclick=()=>{const a=ans[cur]||[];a.push(+b.dataset.i);ans[cur]=a;FX.click(a.length);redrawTok()});
  document.querySelectorAll('#tA .tok').forEach(b=>b.onclick=()=>{ans[cur].splice(+b.dataset.k,1);FX.click(0);redrawTok()})}
 function redrawTok(){const box=$('#tokwrap');if(box){box.innerHTML=tokHTML(qs[cur]);bindTokens()}}
 function render(){const q=qs[cur];document.body.classList.remove('danger');const L=lock[cur],ok=L&&correct(cur);
  app.innerHTML=`<div class="qbar"><i style="width:${(cur+(L?1:0))/N*100}%"></i></div>
  <div class="qhead"><div><button class="chip" id="quit">✕ Bỏ thi</button> <span class="crumb">${LVNAME[tcfg.lv]||tcfg.lv} · ĐỀ ${tcfg.no} · ${hard?'🔥 HARDCORE':'NORMAL'}${inst?' · ⚡ INSTANT':''}</span></div><div id="tm"></div></div>
  <div class="card" id="qc"><div class="row" style="justify-content:space-between"><div class="sec">${q.sec}</div><div class="prog">Câu ${cur+1}/${N}${inst?` · <b style="color:var(--yel)">🔥 ${combo}</b>`:''}</div></div>
   <div class="qtxt">${q.prompt}</div>
   ${q.audio?`<button class="play" id="play" title="Nghe lại (R)">🔊</button>`:''}
   <div id="tokwrap">${bodyHTML(q)}</div>
   ${L?`<div class="usage flipin" style="margin-top:16px;background:${ok?'#1e4640':'var(--red2)'}"><span class="l">${ok?'✓ ĐÚNG':'✗ SAI'}</span><div style="line-height:1.7">${solHTML(cur)}${q.exp}</div></div>`:''}
   <div class="row" style="justify-content:space-between;margin-top:20px">
    <button class="btn" id="prev" ${hard||cur===0?'disabled style="opacity:.3"':''}>← Câu trước</button>
    ${inst&&!L?'<button class="btn pri" id="chk">Kiểm tra ↵</button>':cur===N-1?'<button class="btn dan" id="sub">Nộp bài</button>':'<button class="btn pri" id="nx">Câu sau →</button>'}
   </div>
   ${hard?'':`<div class="qnav">${qs.map((_,j)=>`<button data-g="${j}" class="${lock[j]?(correct(j)?'r':'w'):answered(j)?'done':''} ${j===cur?'cur':''}">${j+1}</button>`).join('')}</div>`}
  </div><div class="keys"><span><kbd>1-4</kbd>/<kbd>A-D</kbd>Chọn</span><span><kbd>Enter</kbd>${inst?'Kiểm tra / Câu sau':'Câu sau'}</span><span><kbd>R</kbd>Nghe lại</span></div>`;
  upd();FX.cls(app,'anim');
  document.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{if(lock[cur])return;ans[cur]=+b.dataset.j;if(inst)reveal();else{document.querySelectorAll('.opt').forEach(x=>x.classList.toggle('sel',x===b));FX.click(4)}});
  const ti=$('#ti');if(ti&&!L){setTimeout(()=>ti.focus&&ti.focus(),30);ti.oninput=()=>ans[cur]=ti.value}
  bindTokens();
  if($('#play'))$('#play').onclick=()=>speak(q.audio);
  if(q.audio&&!L)setTimeout(()=>speak(q.audio),350);
  $('#quit').onclick=()=>{if(confirm('Bỏ thi? Kết quả sẽ không được lưu.'))go('test')};
  if($('#prev'))$('#prev').onclick=()=>{if(!hard&&cur>0){cur--;render()}};
  if($('#chk'))$('#chk').onclick=()=>reveal();
  if($('#nx'))$('#nx').onclick=()=>advance();
  if($('#sub'))$('#sub').onclick=()=>{const left=qs.filter((_,j)=>!answered(j)).length;if(!left||confirm(`Còn ${left} câu chưa làm. Nộp luôn?`))finish()};
  document.querySelectorAll('[data-g]').forEach(b=>b.onclick=()=>{cur=+b.dataset.g;render()});
  if(L)FX.cls($('#qc'),ok?'glow':'shake');
 }
 function reveal(){if(lock[cur])return;lock[cur]=true;const ok=correct(cur);
  if(ok){combo++;maxCombo=Math.max(maxCombo,combo);FX.ok();if(combo%5===0){FX.toast('🔥 COMBO x'+combo);FX.rain(80)}}
  else{if(combo>=5)FX.toast('💔 Mất combo '+combo,'var(--red)');combo=0;FX.bad()}
  render();if(ok)FX.at($('.opt.right')||$('#tokwrap'),45)}
 function advance(){if(cur<N-1){cur++;per=PER;render()}else finish()}
 function key(e){if(done||view!=='quiz'||e.isComposing||e.keyCode===229)return;const q=qs[cur];const inInput=document.activeElement&&document.activeElement.id==='ti';
  if(e.key==='Enter'){e.preventDefault();if(inst&&!lock[cur]){reveal();return}if(cur===N-1){if($('#sub'))$('#sub').click()}else advance();return}
  if(inInput)return;
  if((e.key==='r'||e.key==='R')&&q.audio){speak(q.audio);return}
  if(q.type==='order'){if(e.key==='Backspace'&&!lock[cur]&&ans[cur]&&ans[cur].length){e.preventDefault();ans[cur].pop();redrawTok()}return}
  if(q.input!==undefined)return;const m={'1':0,'2':1,'3':2,'4':3,a:0,b:1,c:2,d:3}[e.key.toLowerCase()];if(m!==undefined&&m<q.opts.length){const o=document.querySelectorAll('.opt')[m];if(o)o.click()}}
 document.addEventListener('keydown',key);cleanup=()=>{clearInterval(tick);document.removeEventListener('keydown',key);document.body.classList.remove('danger')};
 function revBody(q,j,ok){if(q.type==='order')return`<div>Bạn xếp: <b class="han" style="color:${ok?'var(--acc)':'var(--red)'}">${esc((ans[j]||[]).map(i=>q.toks[i]).join('')||'(bỏ trống)')}</b><br>Câu đúng: <b class="han" style="color:var(--acc)">${esc(q.words.join(''))}</b></div>`;
  if(q.input!==undefined)return`<div>Bạn gõ: <b style="color:${ok?'var(--acc)':'var(--red)'}">${esc(ans[j]||'(bỏ trống)')}</b> · Đáp án: <b style="color:var(--acc)">${esc(q.input.w)} ${esc(q.input.py)}</b></div>`;
  return`<div class="opts">${q.opts.map((o,k)=>`<div class="opt ${k===q.ans?'right':k===ans[j]?'wrong':''}" style="animation:none"><span class="k">${'ABCD'[k]}</span><span class="${q.big?'han':''}">${esc(o)}</span></div>`).join('')}</div>`}
 function finish(){if(done)return;done=true;clearInterval(tick);document.body.classList.remove('danger');
  const res=qs.map((_,j)=>correct(j));const sc=res.filter(Boolean).length;
  res.forEach((ok,j)=>{if(qs[j].wid!==null&&qs[j].wid!==undefined)grade(qs[j].wid,ok)});
  const bySec=ORDER.map(s=>{const ids=qs.map((q,j)=>j).filter(j=>qs[j].sec===s);return[s,ids.filter(j=>res[j]).length,ids.length]}).filter(x=>x[2]);
  const secs=Math.round((Date.now()-t0)/1000);
  hist.unshift({lv:tcfg.lv,no:tcfg.no,sc,hard,inst,combo:maxCombo,t:Date.now(),dur:secs});hist=hist.slice(0,200);ST.set('hist',hist);
  const verdict=sc>=45?'👑 すごい！Lên cấp tiếp.':sc>=38?'💪 いいね – ổn, nhưng chưa đủ để kiêu.':sc>=28?'😬 まあまあ. Bẫy trường âm ăn bạn khá nhiều.':'💀 頑張って！Cày lại flashcard rồi quay lại.';
  const C=2*Math.PI*75;
  app.innerHTML=`<div class="box" style="text-align:center"><div class="sec">${LVNAME[tcfg.lv]||tcfg.lv} · ĐỀ ${tcfg.no} · ${hard?'HARDCORE':'NORMAL'} · ${fmt(secs)}</div>
   <div class="bigring"><svg width="180" height="180"><circle class="t" cx="90" cy="90" r="75"/><circle class="p" id="sr" cx="90" cy="90" r="75" stroke-dasharray="${C.toFixed(1)}" stroke-dashoffset="${C.toFixed(1)}" style="stroke:${sc>=40?'var(--acc)':sc>=28?'var(--yel)':'var(--red)'}"/></svg><b><div><span id="scn">0</span><small>/${N}</small></div></b></div>
   <div style="font-size:20px;font-weight:800">${verdict}</div><p class="mut" style="margin-top:6px">Đây là bài luyện từ vựng, không phải điểm thi JLPT chính thức${inst?` · Combo cao nhất: <b style="color:var(--yel)">🔥 ${maxCombo}</b>`:''}</p>
   <table style="margin-top:16px">${bySec.map(([s,a,b])=>`<tr><td>${s}</td><td style="width:40%"><div class="bar" style="margin:0"><i class="sb" data-w="${a/b*100}" style="width:0"></i></div></td><td style="text-align:right;width:60px"><b>${a}/${b}</b></td></tr>`).join('')}</table>
   <div class="row" style="justify-content:center;margin-top:16px"><button class="btn pri" onclick="go('quiz')">Làm lại đề này</button><button class="btn" onclick="tcfg.no++;ST.set('tcfg',tcfg);go('test')">Đề tiếp theo</button><button class="btn dan" onclick='go("study",{list:WORDS.filter(w=>srs[w.id]&&srs[w.id].b===0).slice(0,50),title:"Từ vừa sai"})'>Học lại từ sai</button></div></div>
   <h2>Chữa bài (${N-sc} câu sai)</h2><div class="box review">${qs.map((q,j)=>({q,j})).sort((a,b)=>res[a.j]-res[b.j]).map(({q,j})=>`<div class="item"><span class="tag">${j+1}</span><span class="tag" style="color:${res[j]?'var(--acc)':'var(--red)'}">${res[j]?'ĐÚNG':'SAI'}</span><span class="tag">${q.sec.split('·')[1]}</span>
    <div class="qtxt" style="font-size:16px;margin:8px 0">${q.prompt}${q.audio&&q.type!=='dict'?` <span class="mut">(audio: <b class="han">${esc(q.audio)}</b>)</span>`:''}</div>${revBody(q,j,res[j])}
    <div style="margin-top:8px;font-size:14px;line-height:1.7">💡 ${q.exp}</div></div>`).join('')}</div>`;
  FX.cls(app,'anim');
  setTimeout(()=>{const sr=$('#sr');if(sr&&sr.style)sr.style.strokeDashoffset=(C*(1-sc/N)).toFixed(1);document.querySelectorAll('.sb').forEach(b=>b.style.width=b.dataset.w+'%')},120);
  countUp($('#scn'),sc,1400);
  if(sc>=40){FX.win();setTimeout(()=>FX.rain(220),500)}else if(sc>=28)FX.win();else FX.bad();
 }
 render();
};
/* ---------- HISTORY ---------- */
V.hist=()=>{const avg=hist.length?(hist.reduce((a,b)=>a+b.sc,0)/hist.length).toFixed(1):'—';const best=hist.length?Math.max(...hist.map(h=>h.sc)):'—';
 app.innerHTML=`<h1>Lịch sử</h1><div class="grid" style="margin:16px 0"><div class="box"><b style="font-size:40px;color:var(--acc);display:block" id="h1">0</b><div class="mut">bài thi</div></div><div class="box"><b style="font-size:40px;color:var(--yel);display:block">${avg}</b><div class="mut">điểm TB /50</div></div><div class="box"><b style="font-size:40px;color:var(--red);display:block">${best}</b><div class="mut">điểm cao nhất</div></div><div class="box"><b style="font-size:40px;color:var(--acc);display:block" id="h2">0</b><div class="mut">từ đã nhớ</div></div></div>
 <div class="box">${hist.length?`<table><tr><th>Thời gian</th><th>Đề</th><th>Mode</th><th>Combo</th><th>Điểm</th></tr>${hist.map(h=>`<tr><td>${new Date(h.t).toLocaleString('vi-VN')}</td><td>${LVNAME[h.lv]||h.lv} · Đề ${h.no}</td><td>${h.hard?'🔥 Hardcore':'Normal'}${h.inst?' ⚡':''}</td><td>${h.combo?'🔥 '+h.combo:'—'}</td><td><b style="color:${h.sc>=40?'var(--acc)':h.sc>=30?'var(--yel)':'var(--red)'}">${h.sc}/50</b></td></tr>`).join('')}</table>`:'<p class="mut">Chưa có bài thi nào.</p>'}</div>
 <div class="row" style="margin-top:16px"><button class="btn dan" onclick="if(confirm('Xoá toàn bộ tiến độ và lịch sử JapanForge かな?')){Object.keys(localStorage).filter(k=>k.startsWith('jkn_')).forEach(k=>localStorage.removeItem(k));location.reload()}">Xoá dữ liệu</button></div>`;
 countUp($('#h1'),hist.length);countUp($('#h2'),Object.values(srs).filter(s=>s.b>=2).length);
};
go('home');

</script>
<script>document.write('<script src="../assets/cosmos.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/deepspace.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/heroes.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/anime.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/director.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/practice.js?t='+Date.now()+'"><\/script>')</script>
<!-- LF-ACCOUNT -->
<script>document.write('<script src="../assets/lf-config.js?t='+Date.now()+'"><\/script>')</script>
<script>document.write('<script src="../assets/account.js?t='+Date.now()+'"><\/script>')</script>
<!-- /LF-ACCOUNT -->
</body>
</html>

````

### supabase\schema.sql
````sql
-- =====================================================================
-- LingoForge · Supabase schema (tài khoản, hồ sơ, tiến độ, bảng xếp hạng)
-- Chạy 1 lần: Supabase Dashboard → SQL Editor → New query → dán → Run.
-- Chạy lại an toàn (idempotent).
-- =====================================================================

-- ---------- 1. HỒ SƠ ----------
create table if not exists public.profiles (
  id           uuid primary key references auth.users(id) on delete cascade,
  username     text unique not null,
  display_name text,
  avatar       text default '🧑‍🚀',
  gender       text default 'hidden',
  birth_year   int,
  hobbies      text[] default '{}',
  goals        text[] default '{}',
  bio          text default '',
  show_rank    boolean default true,
  created_at   timestamptz default now(),
  updated_at   timestamptz default now(),
  constraint username_fmt  check (username ~ '^[a-z0-9_]{3,20}$'),
  constraint display_len   check (char_length(coalesce(display_name,'')) <= 40),
  constraint avatar_len    check (char_length(coalesce(avatar,'')) <= 16),
  constraint gender_val    check (gender in ('male','female','other','hidden')),
  constraint birth_ok      check (birth_year is null or birth_year between 1920 and 2025),
  constraint bio_len       check (char_length(coalesce(bio,'')) <= 300),
  constraint hobbies_cnt   check (coalesce(array_length(hobbies,1),0) <= 12),
  constraint goals_cnt     check (coalesce(array_length(goals,1),0) <= 12)
);

-- ---------- 2. TIẾN ĐỘ (toàn bộ localStorage của app, dạng {key: "chuỗi JSON"}) ----------
create table if not exists public.progress (
  user_id    uuid primary key references auth.users(id) on delete cascade,
  data       jsonb not null default '{}'::jsonb,
  xp_en      int default 0,
  xp_zh      int default 0,
  xp_ja      int default 0,
  xp_grammar int default 0,
  xp_total   int default 0,
  updated_at timestamptz default now()
);

-- ---------- 3. RLS: mỗi người chỉ đọc/sửa của mình ----------
alter table public.profiles enable row level security;
alter table public.progress enable row level security;

drop policy if exists p_profiles_sel on public.profiles;
drop policy if exists p_profiles_upd on public.profiles;
drop policy if exists p_progress_sel on public.progress;
drop policy if exists p_progress_ins on public.progress;
drop policy if exists p_progress_upd on public.progress;

create policy p_profiles_sel on public.profiles for select using (auth.uid() = id);
create policy p_profiles_upd on public.profiles for update using (auth.uid() = id) with check (auth.uid() = id);
create policy p_progress_sel on public.progress for select using (auth.uid() = user_id);
create policy p_progress_ins on public.progress for insert with check (auth.uid() = user_id);
create policy p_progress_upd on public.progress for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- Không có policy DELETE / INSERT profiles → client không xoá được, profile chỉ tạo qua trigger.

-- ---------- 4. Tự tạo profile khi đăng ký ----------
create or replace function public.handle_new_user() returns trigger
language plpgsql security definer set search_path = public as $$
declare u text;
begin
  u := lower(coalesce(new.raw_user_meta_data->>'username', ''));
  if u !~ '^[a-z0-9_]{3,20}$' or exists(select 1 from profiles where username = u) then
    u := 'pilot_' || substr(replace(new.id::text,'-',''),1,8);
  end if;
  insert into profiles(id, username, display_name)
  values (new.id, u, left(coalesce(new.raw_user_meta_data->>'display_name', u), 40));
  insert into progress(user_id) values (new.id) on conflict do nothing;
  return new;
end $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users
for each row execute function public.handle_new_user();

-- ---------- 5. Chống spam ghi: throttle + giới hạn kích thước + tự tính XP ----------
create or replace function public.lf_try_json(t text) returns jsonb
language plpgsql immutable as $$
begin return t::jsonb; exception when others then return null; end $$;

create or replace function public.lf_calc_xp(d jsonb, out en int, out zh int, out ja int, out gr int)
language plpgsql immutable as $$
declare k text; v jsonb; n int; s int;
begin
  en := 0; zh := 0; ja := 0; gr := 0;
  for k, v in select key, lf_try_json(value #>> '{}') from jsonb_each(d) loop
    continue when v is null;
    n := 0; s := 0;
    if k like '%srs' and jsonb_typeof(v) = 'object' then          -- từ "đã nhớ" (b>=2) = 10 XP
      select count(*) into n from jsonb_each(v) e
       where jsonb_typeof(e.value) = 'object' and coalesce((e.value->>'b')::numeric,0) >= 2;
      n := n * 10;
    elsif k like '%wlog' and jsonb_typeof(v) = 'array' then       -- mỗi ⭐ đặt câu = 5 XP
      select coalesce(sum(least(coalesce((e->>'s')::numeric,0),3)),0)::int * 5 into s
        from jsonb_array_elements(v) e where jsonb_typeof(e) = 'object';
      n := s;
    elsif k = 'lf_grammar' and jsonb_typeof(v) = 'object' then    -- mỗi điểm ngữ pháp = 3 XP
      select count(*) * 3 into n from jsonb_each(v) e where e.value::text = 'true';
      gr := gr + n; continue;
    else continue;
    end if;
    if k like 'vf\_%' then en := en + n;
    elsif k like 'j%' then ja := ja + n;
    else zh := zh + n;
    end if;
  end loop;
end $$;

create or replace function public.progress_guard() returns trigger
language plpgsql as $$
declare x record;
begin
  if tg_op = 'UPDATE' and old.updated_at > now() - interval '10 seconds' then
    raise exception 'RATE_LIMIT: chờ 10 giây giữa 2 lần đồng bộ';
  end if;
  if pg_column_size(new.data) > 3000000 then
    raise exception 'TOO_LARGE: dữ liệu tiến độ vượt 3 MB';
  end if;
  select * into x from lf_calc_xp(new.data);
  new.xp_en := x.en; new.xp_zh := x.zh; new.xp_ja := x.ja; new.xp_grammar := x.gr;
  new.xp_total := x.en + x.zh + x.ja + x.gr;
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists trg_progress_guard on public.progress;
create trigger trg_progress_guard before insert or update on public.progress
for each row execute function public.progress_guard();

create or replace function public.profile_guard() returns trigger
language plpgsql as $$
begin
  if old.updated_at > now() - interval '3 seconds' then
    raise exception 'RATE_LIMIT: thao tác quá nhanh';
  end if;
  new.id := old.id; new.created_at := old.created_at;   -- không cho sửa
  new.username := lower(new.username);
  new.updated_at := now();
  return new;
end $$;

drop trigger if exists trg_profile_guard on public.profiles;
create trigger trg_profile_guard before update on public.profiles
for each row execute function public.profile_guard();

-- ---------- 6. BẢNG XẾP HẠNG (chỉ lộ thông tin công khai) ----------
create or replace function public.get_leaderboard(lang text default 'total', lim int default 50)
returns table(pos bigint, username text, display_name text, avatar text, goals text[], xp int, is_me boolean)
language sql stable security definer set search_path = public as $$
  with s as (
    select p.username, p.display_name, p.avatar, p.goals, p.id,
           case lang when 'en' then g.xp_en when 'zh' then g.xp_zh
                     when 'ja' then g.xp_ja when 'grammar' then g.xp_grammar
                     else g.xp_total end as xp
      from profiles p join progress g on g.user_id = p.id
     where p.show_rank
  ), r as (select *, rank() over (order by xp desc) as pos from s)
  select pos, username, display_name, avatar, goals, xp, id = auth.uid()
    from r where pos <= least(greatest(lim,1),100) or id = auth.uid()
   order by pos, username;
$$;

-- Kiểm tra username trống khi đăng ký (không lộ dữ liệu khác)
create or replace function public.username_available(u text) returns boolean
language sql stable security definer set search_path = public as $$
  select lower(u) ~ '^[a-z0-9_]{3,20}$' and not exists(select 1 from profiles where username = lower(u));
$$;

revoke all on function public.get_leaderboard(text,int) from public;
revoke all on function public.username_available(text) from public;
grant execute on function public.get_leaderboard(text,int) to anon, authenticated;
grant execute on function public.username_available(text) to anon, authenticated;

````

### tools\apply_account.py
````py
"""Gắn module Tài khoản/Đồng bộ/Xếp hạng (assets/account.js) + nút Ngữ pháp vào mọi trang LingoForge.
Chạy tại gốc repo:  python tools/apply_account.py
Idempotent (chạy lại không nhân đôi), tạo .bak trước khi sửa. Không đụng logic cũ của trang."""
import pathlib, re, shutil
ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = {"index.html": "", "en/index.html": "../", "zh/index.html": "../",
         "ja/index.html": "../", "ja/kanji.html": "../", "ja/kana.html": "../"}
OLD = re.compile(r"\n?<!-- LF-ACCOUNT -->.*?<!-- /LF-ACCOUNT -->", re.S)
ok = 0
for rel, up in PAGES.items():
    f = ROOT / rel
    if not f.exists():
        print(f"[THIẾU] {rel}"); continue
    s0 = f.read_text(encoding="utf-8")
    block = (f'\n<!-- LF-ACCOUNT -->\n<script src="{up}assets/lf-config.js"></script>\n'
             f'<script src="{up}assets/account.js"></script>\n<!-- /LF-ACCOUNT -->\n')
    s = OLD.sub("", s0)
    j = s.rfind("</body>")
    if j < 0:
        print(f"[LỖI] {rel}: thiếu </body>"); continue
    s = s[:j].rstrip("\n") + block + s[j:]
    if s != s0:
        shutil.copyfile(f, f.with_suffix(f.suffix + ".bak"))
        f.write_text(s, encoding="utf-8"); print(f"[OK] {rel}")
    else:
        print(f"[đã có] {rel}")
    ok += 1
print(f"Xong {ok}/{len(PAGES)} trang.")

````

### tools\apply_cosmos.py
````py
"""Gắn giao diện COSMOS (vũ trụ + deep space + tab Đặt câu) vào các trang học của LingoForge,
đồng thời sửa link thư mục (../  ./  en/) thành …/index.html.
Chạy tại thư mục gốc repo:  python tools/apply_cosmos.py
Idempotent (chạy lại không nhân đôi, tự nâng cấp bản cũ), tạo .bak trước khi sửa."""
import pathlib, re, shutil
ROOT = pathlib.Path(__file__).resolve().parent.parent
PAGES = ["en/index.html", "zh/index.html", "ja/index.html", "ja/kanji.html", "ja/kana.html"]
CSS = '<link rel="stylesheet" href="../assets/cosmos.css">'
JS = ('<script src="../assets/cosmos.js"></script>\n<script src="../assets/deepspace.js"></script>\n'
      '<script src="../assets/heroes.js"></script>\n<script src="../assets/anime.js"></script>\n<script src="../assets/director.js"></script>\n'
      '<script src="../assets/practice.js"></script>')
LINK = re.compile(r'href="(\.\./|\./|\.\.|\.|(?:\.\./)?(?:en|zh|ja)/)"')
OLD = re.compile(r'<link rel="stylesheet" href="\.\./assets/cosmos\.css">\n?|<script src="\.\./assets/(?:cosmos|deepspace|heroes|anime|director|practice)\.js"></script>\n?')
def fix_links(s):
    return LINK.sub(lambda m: 'href="%s"' % {"./": "index.html", ".": "index.html", "..": "../index.html"}.get(m.group(1), m.group(1) + "index.html"), s)
ok = 0
for rel in PAGES:
    f = ROOT / rel
    if not f.exists():
        print(f"[THIẾU] {rel}  ← chép file gốc vào đúng chỗ rồi chạy lại"); continue
    s0 = f.read_text(encoding="utf-8")
    s = OLD.sub("", fix_links(s0))
    i, j = s.rfind("</head>"), s.rfind("</body>")
    if i < 0 or j < 0:
        print(f"[LỖI] {rel}: thiếu </head> hoặc </body>"); continue
    s = s[:j] + JS + "\n" + s[j:]
    s = s[:i] + CSS + "\n" + s[i:]
    if s != s0:
        shutil.copyfile(f, f.with_suffix(f.suffix + ".bak"))
        f.write_text(s, encoding="utf-8"); print(f"[OK] {rel}")
    else:
        print(f"[đã có] {rel}")
    ok += 1
print(f"Xong {ok}/{len(PAGES)} trang. Không commit file *.bak (đã có trong .gitignore).")

````
