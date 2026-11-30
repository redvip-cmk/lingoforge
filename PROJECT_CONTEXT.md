# PROJECT CONTEXT
- Path: D:\Something\Web\lingoforge
- Time: 2026-11-30 16:06
- Total files: 9

## 1. FILE LIST
```
.nojekyll  (0 KB)
index.html  (3.9 KB)
NOTICE.md  (2 KB)
README.md  (2.2 KB)
en\index.html  (1165.4 KB)
ja\index.html  (1021.8 KB)
ja\kana.html  (82.4 KB)
ja\kanji.html  (684.6 KB)
zh\index.html  (1103.3 KB)
```

## 2. SOURCE + CONFIG

### index.html
````html
<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LingoForge · English · 中文 · 日本語</title>
<style>
:root{--bg:#12201d;--card:#1b2b27;--line:#2c4540;--fg:#e8f1ee;--mut:#93a8a2;--acc:#4fd1c5;--red:#e2726e;--yel:#f2c14e}
*{box-sizing:border-box;margin:0}
body{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;background:radial-gradient(1200px 600px at 20% -10%,#24433d,transparent),radial-gradient(900px 500px at 110% 110%,#3a2a2a,transparent),var(--bg);color:var(--fg);min-height:100vh;display:flex;flex-direction:column;align-items:center;padding:56px 18px}
h1{font-size:clamp(34px,6vw,58px);font-weight:800;letter-spacing:-1px}h1 i{color:var(--red);font-style:normal}
.sub{color:var(--mut);margin:10px 0 40px;text-align:center;max-width:640px;line-height:1.6}
.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:18px;width:min(980px,100%)}
a.card{display:block;background:var(--card);border:1px solid var(--line);border-radius:20px;padding:26px;color:inherit;text-decoration:none;transition:transform .2s,border-color .2s,box-shadow .2s}
a.card:hover,a.card:focus-visible{transform:translateY(-6px);border-color:var(--acc);box-shadow:0 18px 40px #0007;outline:none}
.big{font-size:52px;font-weight:800;line-height:1}.name{font-size:22px;font-weight:800;margin:14px 0 4px}.name i{color:var(--red);font-style:normal}
.meta{color:var(--mut);font-size:14px;line-height:1.6}.tag{display:inline-block;margin-top:14px;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--acc);border:1px solid var(--line);border-radius:999px;padding:4px 10px}
.std{width:min(980px,100%);margin-top:40px;background:#0004;border:1px solid var(--line);border-radius:16px;padding:20px 24px;color:var(--mut);font-size:14px;line-height:1.8}
.std b{color:var(--fg)}footer{margin-top:28px;color:var(--mut);font-size:12px;text-align:center;line-height:1.7}footer a{color:var(--mut)}
@media(prefers-color-scheme:light){:root{--bg:#f3f6f5;--card:#fff;--line:#d5e0dc;--fg:#14211e;--mut:#5d716b}body{background:radial-gradient(1200px 600px at 20% -10%,#d7ece7,transparent),radial-gradient(900px 500px at 110% 110%,#f3dede,transparent),var(--bg)}.std{background:#fff8}}
</style>
</head>
<body>
<h1>Lingo<i>Forge</i>.</h1>
<p class="sub">Ba lò rèn từ vựng chung một chuẩn: <b>10 từ / ngày</b>, flashcard gõ lại, ôn tập ngắt quãng, phòng thi 50 câu. Chọn ngôn ngữ để bắt đầu.</p>
<div class="grid">
 <a class="card" href="en/"><div class="big">Aa</div><div class="name">Vocab<i>Forge</i></div><div class="meta">English · CEFR A1 → C2<br>4.397 từ · IPA · collocation · từ đồng/trái nghĩa</div><span class="tag">ENGLISH ↗</span></a>
 <a class="card" href="zh/"><div class="big">汉</div><div class="name">Hanzi<i>Forge</i></div><div class="meta">中文 · HSK 3.0 cấp 1 → 6<br>5.400 từ · pinyin · bẫy thanh điệu · nghĩa Việt HSK1–3</div><span class="tag">中文 ↗</span></a>
 <a class="card" href="ja/kana.html"><div class="big">語</div><div class="name">Japan<i>Forge</i></div><div class="meta">日本語 · 3 phần, học theo thứ tự:<br><b>かな</b> 220 chữ → <b>漢字</b> 2.211 kanji → <b>語彙</b> 8.334 từ JLPT N5–N1</div><span class="tag">日本語 ↗</span></a>
</div>
<div class="std"><b>Chuẩn chung:</b> mỗi ngày 10 từ, đánh số "Ngày n" xuyên suốt các cấp · giữa các cấp có ngày ôn · thẻ "Đã nhớ / Cần ôn" giãn 1→3→7→16→35 ngày · đề 50 câu, 5 phần, có Hardcore và Combo · nút ▶ Học tiếp nhảy đúng ngày chưa xong · tiến độ lưu trên trình duyệt (không gửi đi đâu), mỗi ngôn ngữ một ngăn riêng.</div>
<footer>Dự án học tập cá nhân, không liên kết với Oxford, Hanban/CLEC hay Japan Foundation.<br>Nguồn dữ liệu và giấy phép: <a href="NOTICE.md">NOTICE.md</a></footer>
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
| `ja/kana.html` | Bảng hiragana/katakana, nhóm chữ, bẫy chữ giống | Biên soạn cho dự án; từ ví dụ lấy từ OpenJLPT | CC BY-SA 4.0 |
| `en/` VocabForge | 4.397 từ CEFR A1–C2: IPA, từ đồng/trái nghĩa, collocation, câu ví dụ | ⚠️ **Chủ repo cần ghi rõ nguồn** trước khi public | ⚠️ Chưa xác định |

## Lưu ý
- JLPT **không công bố** danh sách từ chính thức từ năm 2010; cấp N5–N1 ở đây là ước lượng theo danh sách cộng đồng.
- Đề luyện tập trong app **không phải** đề thi HSK/JLPT/IELTS chính thức.
- EDRDG files (JMdict, KANJIDIC2) are the property of the Electronic Dictionary Research and Development Group and are used in conformance with the Group's [licence](https://www.edrdg.org/edrdg/licence.html).

````

### README.md
````md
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

````

### ja\kana.html
````html
<!DOCTYPE html>
<html lang="vi">
<head>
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
</head>
<body>
<div class="bgfx"><i></i><i></i><i></i></div><div class="vign"></div>
<header><div class="hd">
 <a class="hub" href="../" title="Về LingoForge">← LingoForge</a><div class="brand"><b>Japan<i>Forge</i>.</b><small>かな · ひらがな + カタカナ · 220 chữ</small></div>
 <nav id="nav">
  <button data-v="home">Trang chủ</button><button data-v="path">Lộ trình</button>
  <button data-v="review">Ôn tập</button><button data-v="test">Luyện thi</button><button data-v="hist">Lịch sử</button>
 </nav>
 <div class="tools"><div class="pill jnav"><a href="kana.html" data-m="kana" class="on">かな</a><a href="kanji.html" data-m="kanji">漢字</a><a href="./" data-m="vocab">語彙</a></div>
  <div class="pill" id="fsz"><button data-f="0.9">S</button><button data-f="1" class="on">M</button><button data-f="1.12">L</button></div>
  <div class="pill"><button id="sndBtn" title="Âm thanh">🔊</button><button id="themeBtn" title="Sáng/tối">☾</button></div>
 </div>
</div></header>
<main id="app"></main>
<script>
// [chữ, romaji, bảng, nhóm, chữ cặp, từ ví dụ, nghĩa từ]
const RAW=[["あ","a","ひらがな","hàng あ","ア","あ","Ah"],["い","i","ひらがな","hàng あ","イ","いす","chair"],["う","u","ひらがな","hàng あ","ウ","うそ","a lie"],["え","e","ひらがな","hàng あ","エ","ええ","yes"],["お","o","ひらがな","hàng あ","オ","おや","parents"],["か","ka","ひらがな","hàng か","カ","かぎ","key"],["き","ki","ひらがな","hàng か","キ","きれい","pretty; clean"],["く","ku","ひらがな","hàng か","ク","くれる","to give"],["け","ke","ひらがな","hàng か","ケ","けち","stinginess; miser; miserliness"],["こ","ko","ひらがな","hàng か","コ","ここ","here"],["さ","sa","ひらがな","hàng さ","サ","さあ","well…"],["し","shi","ひらがな","hàng さ","シ","し","10^24 (kanji is JIS X 0212 kuten 4906); septillion (American); quadrillion (British)"],["す","su","ひらがな","hàng さ","ス","する","to do"],["せ","se","ひらがな","hàng さ","セ","せめて","offense; method of attack"],["そ","so","ひらがな","hàng さ","ソ","そこ","that place"],["た","ta","ひらがな","hàng た","タ","たて","length; height"],["ち","chi","ひらがな","hàng た","チ","ちぎる","to cut up fine; to pick (fruit)"],["つ","tsu","ひらがな","hàng た","ツ","つき","moon"],["て","te","ひらがな","hàng た","テ","てんで","(not) at all; altogether; entirely"],["と","to","ひらがな","hàng た","ト","と","1.  if (conjunction); 2.  promoted pawn (shogi) (abbr)"],["な","na","ひらがな","hàng な","ナ","なぜ","why"],["に","ni","ひらがな","hàng な","ニ","におい","a smell"],["ぬ","nu","ひらがな","hàng な","ヌ","ぬれる","to get wet"],["ね","ne","ひらがな","hàng な","ネ","ね","value; price; cost; worth; merit"],["の","no","ひらがな","hàng な","ノ","のど","throat"],["は","ha","ひらがな","hàng は","ハ","はい","yes"],["ひ","hi","ひらがな","hàng は","ヒ","ひげ","beard"],["ふ","fu","ひらがな","hàng は","フ","ふろ","bath"],["へ","he","ひらがな","hàng は","ヘ","へそ","navel; belly-button"],["ほ","ho","ひらがな","hàng は","ホ","ほか","other; the rest"],["ま","ma","ひらがな","hàng ま","マ","また","again; and"],["み","mi","ひらがな","hàng ま","ミ","みんな","everyone"],["む","mu","ひらがな","hàng ま","ム","くるむ","to be engulfed in; to be enveloped by; to wrap up"],["め","me","ひらがな","hàng ま","メ","めまい","dizziness; giddiness"],["も","mo","ひらがな","hàng ま","モ","もう","already"],["や","ya","ひらがな","hàng や","ヤ","やる","to do"],["ゆ","yu","ひらがな","hàng や","ユ","ゆでる","to boil"],["よ","yo","ひらがな","hàng や","ヨ","よく","often; well"],["ら","ra","ひらがな","hàng ら","ラ","あら","oh; ah; saw-edged perch (Niphon spinosus)"],["り","ri","ひらがな","hàng ら","リ","りっぱ","splendid"],["る","ru","ひらがな","hàng ら","ル","ある","to be; to have (used for inanimate objects)"],["れ","re","ひらがな","hàng ら","レ","あれ","that"],["ろ","ro","ひらがな","hàng ら","ロ","ふろ","bath"],["わ","wa","ひらがな","hàng わ","ワ","わざと","on purpose"],["を","o","ひらがな","hàng わ","ヲ","やむをえない","cannot be helped; unavoidable"],["ん","n","ひらがな","hàng わ","ン","うん","(informal) yes"],["が","ga","ひらがな","âm đục / bán đục · が","ガ","がる","feel"],["ぎ","gi","ひらがな","âm đục / bán đục · が","ギ","ぎっしり","tightly; fully"],["ぐ","gu","ひらがな","âm đục / bán đục · が","グ","ぐっと","firmly; fast; much; more"],["げ","ge","ひらがな","âm đục / bán đục · が","ゲ","げっそり","being disheartened; losing weight"],["ご","go","ひらがな","âm đục / bán đục · が","ゴ","ごみ","rubbish"],["ざ","za","ひらがな","âm đục / bán đục · ざ","ザ","ざっと","roughly; in round numbers"],["じ","ji","ひらがな","âm đục / bán đục · ざ","ジ","じっと","fixedly; firmly; patiently; quietly"],["ず","zu","ひらがな","âm đục / bán đục · ざ","ズ","ずれ","gap; slippage"],["ぜ","ze","ひらがな","âm đục / bán đục · ざ","ゼ","ぜひ","without fail"],["ぞ","zo","ひらがな","âm đục / bán đục · ざ","ゾ","ぞんざい","rude; careless; slovenly"],["だ","da","ひらがな","âm đục / bán đục · だ","ダ","だめ","no good"],["ぢ","ji","ひらがな","âm đục / bán đục · だ","ヂ","",""],["づ","zu","ひらがな","âm đục / bán đục · だ","ヅ","",""],["で","de","ひらがな","âm đục / bán đục · だ","デ","で","outflow; coming (going) out; graduate (of)"],["ど","do","ひらがな","âm đục / bán đục · だ","ド","どう","how; in what way"],["ば","ba","ひらがな","âm đục / bán đục · ば","バ","ばね","spring (e.g. coil; leaf)"],["び","bi","ひらがな","âm đục / bán đục · ば","ビ","びり","last on the list; at the bottom"],["ぶ","bu","ひらがな","âm đục / bán đục · ば","ブ","ぶどう","grapes"],["べ","be","ひらがな","âm đục / bán đục · ば","ベ","なるべく","as much as possible"],["ぼ","bo","ひらがな","âm đục / bán đục · ば","ボ","ぼろ","rag; scrap; tattered clothes; fault (esp. in a pretense)"],["ぱ","pa","ひらがな","âm đục / bán đục · ぱ","パ","りっぱ","splendid"],["ぴ","pi","ひらがな","âm đục / bán đục · ぱ","ピ","ぴったり","exactly; neatly; sharp"],["ぷ","pu","ひらがな","âm đục / bán đục · ぱ","プ","たっぷり","full; in plenty; ample"],["ぺ","pe","ひらがな","âm đục / bán đục · ぱ","ペ","ぺん","pen"],["ぽ","po","ひらがな","âm đục / bán đục · ぱ","ポ","しっぽ","tail (animal)"],["きゃ","kya","ひらがな","âm ghép (拗音) · きゃ","キャ","",""],["きゅ","kyu","ひらがな","âm ghép (拗音) · きゃ","キュ","",""],["きょ","kyo","ひらがな","âm ghép (拗音) · きゃ","キョ","",""],["しゃ","sha","ひらがな","âm ghép (拗音) · しゃ","シャ","しゃべる","to talk; to chat; to chatter"],["しゅ","shu","ひらがな","âm ghép (拗音) · しゃ","シュ","",""],["しょ","sho","ひらがな","âm ghép (拗音) · しゃ","ショ","しょうゆ","soy sauce"],["ちゃ","cha","ひらがな","âm ghép (拗音) · ちゃ","チャ","ちゃん","suffix for familiar female person"],["ちゅ","chu","ひらがな","âm ghép (拗音) · ちゃ","チュ","しょっちゅう","always; constantly"],["ちょ","cho","ひらがな","âm ghép (拗音) · ちゃ","チョ","ちょうど","exactly"],["にゃ","nya","ひらがな","âm ghép (拗音) · にゃ","ニャ","",""],["にゅ","nyu","ひらがな","âm ghép (拗音) · にゃ","ニュ","",""],["にょ","nyo","ひらがな","âm ghép (拗音) · にゃ","ニョ","",""],["ひゃ","hya","ひらがな","âm ghép (拗音) · ひゃ","ヒャ","ひゃっかじてん","encyclopedia"],["ひゅ","hyu","ひらがな","âm ghép (拗音) · ひゃ","ヒュ","",""],["ひょ","hyo","ひらがな","âm ghép (拗音) · ひゃ","ヒョ","ひょっと","possibly; accidentally"],["みゃ","mya","ひらがな","âm ghép (拗音) · みゃ","ミャ","",""],["みゅ","myu","ひらがな","âm ghép (拗音) · みゃ","ミュ","",""],["みょ","myo","ひらがな","âm ghép (拗音) · みゃ","ミョ","",""],["りゃ","rya","ひらがな","âm ghép (拗音) · りゃ","リャ","",""],["りゅ","ryu","ひらがな","âm ghép (拗音) · りゃ","リュ","",""],["りょ","ryo","ひらがな","âm ghép (拗音) · りゃ","リョ","",""],["ぎゃ","gya","ひらがな","âm ghép (拗音) · ぎゃ","ギャ","",""],["ぎゅ","gyu","ひらがな","âm ghép (拗音) · ぎゃ","ギュ","",""],["ぎょ","gyo","ひらがな","âm ghép (拗音) · ぎゃ","ギョ","",""],["じゃ","ja","ひらがな","âm ghép (拗音) · じゃ","ジャ","じゃま","hindrance; intrusion"],["じゅ","ju","ひらがな","âm ghép (拗音) · じゃ","ジュ","じゅうたん","carpet"],["じょ","jo","ひらがな","âm ghép (拗音) · じゃ","ジョ","",""],["びゃ","bya","ひらがな","âm ghép (拗音) · びゃ","ビャ","",""],["びゅ","byu","ひらがな","âm ghép (拗音) · びゃ","ビュ","",""],["びょ","byo","ひらがな","âm ghép (拗音) · びゃ","ビョ","",""],["ぴゃ","pya","ひらがな","âm ghép (拗音) · ぴゃ","ピャ","",""],["ぴゅ","pyu","ひらがな","âm ghép (拗音) · ぴゃ","ピュ","",""],["ぴょ","pyo","ひらがな","âm ghép (拗音) · ぴゃ","ピョ","",""],["ア","a","カタカナ","hàng ア","あ","アジア","Asia"],["イ","i","カタカナ","hàng ア","い","インク","ink"],["ウ","u","カタカナ","hàng ア","う","ウール","wool"],["エ","e","カタカナ","hàng ア","え","エンジン","engine"],["オ","o","カタカナ","hàng ア","お","オイル","oil; engine oil; kerosene"],["カ","ka","カタカナ","hàng カ","か","カー","car"],["キ","ki","カタカナ","hàng カ","き","キロ","(abbr) kilo-; kilogram; kilometre; 10^3"],["ク","ku","カタカナ","hàng カ","く","クラス","class"],["ケ","ke","カタカナ","hàng カ","け","ケーキ","cake"],["コ","ko","カタカナ","hàng カ","こ","コート","coat; tennis court"],["サ","sa","カタカナ","hàng サ","さ","サラダ","salad"],["シ","shi","カタカナ","hàng サ","し","シーツ","sheet"],["ス","su","カタカナ","hàng サ","す","スーツ","suit"],["セ","se","カタカナ","hàng サ","せ","セット","set"],["ソ","so","カタカナ","hàng サ","そ","ソロ","solo"],["タ","ta","カタカナ","hàng タ","た","タイプ","type; style"],["チ","chi","カタカナ","hàng タ","ち","チーズ","cheese"],["ツ","tsu","カタカナ","hàng タ","つ","シャツ","shirt"],["テ","te","カタカナ","hàng タ","て","テープ","tape"],["ト","to","カタカナ","hàng タ","と","トイレ","toilet"],["ナ","na","カタカナ","hàng ナ","な","ナイフ","knife"],["ニ","ni","カタカナ","hàng ナ","に","テニス","tennis"],["ヌ","nu","カタカナ","hàng ナ","ぬ","",""],["ネ","ne","カタカナ","hàng ナ","ね","ネガ","(photographic) negative"],["ノ","no","カタカナ","hàng ナ","の","ノート","notebook; exercise book"],["ハ","ha","カタカナ","hàng ハ","は","ハンカチ","handkerchief"],["ヒ","hi","カタカナ","hàng ハ","ひ","ヒント","hint"],["フ","fu","カタカナ","hàng ハ","ふ","フリー","free"],["ヘ","he","カタカナ","hàng ハ","へ","ヘリコプター","helicopter"],["ホ","ho","カタカナ","hàng ハ","ほ","ホテル","hotel"],["マ","ma","カタカナ","hàng マ","ま","ママ","Mama"],["ミ","mi","カタカナ","hàng マ","み","ミス","miss (mistake; error; failure); Miss"],["ム","mu","カタカナ","hàng マ","む","ムード","mood"],["メ","me","カタカナ","hàng マ","め","メモ","memorandum"],["モ","mo","カタカナ","hàng マ","も","モダン","modern"],["ヤ","ya","カタカナ","hàng ヤ","や","ヤング","young"],["ユ","yu","カタカナ","hàng ヤ","ゆ","ユーモア","humor"],["ヨ","yo","カタカナ","hàng ヤ","よ","ヨット","yacht"],["ラ","ra","カタカナ","hàng ラ","ら","ラジオ","radio"],["リ","ri","カタカナ","hàng ラ","り","リズム","rhythm"],["ル","ru","カタカナ","hàng ラ","る","ルーズ","loose"],["レ","re","カタカナ","hàng ラ","れ","レジ","register"],["ロ","ro","カタカナ","hàng ラ","ろ","ロビー","lobby"],["ワ","wa","カタカナ","hàng ワ","わ","ワイン","wine"],["ヲ","o","カタカナ","hàng ワ","を","",""],["ン","n","カタカナ","hàng ワ","ん","パン","bread"],["ガ","ga","カタカナ","âm đục / bán đục · ガ","が","ガス","petrol"],["ギ","gi","カタカナ","âm đục / bán đục · ガ","ぎ","ギター","guitar"],["グ","gu","カタカナ","âm đục / bán đục · ガ","ぐ","グラム","gram"],["ゲ","ge","カタカナ","âm đục / bán đục · ガ","げ","ゲーム","game"],["ゴ","go","カタカナ","âm đục / bán đục · ガ","ご","ゴム","gum; rubber; eraser"],["ザ","za","カタカナ","âm đục / bán đục · ザ","ざ","ブザー","buzzer"],["ジ","ji","カタカナ","âm đục / bán đục · ザ","じ","ジーンズ","jeans"],["ズ","zu","カタカナ","âm đục / bán đục · ザ","ず","ズボン","trousers"],["ゼ","ze","カタカナ","âm đục / bán đục · ザ","ぜ","ゼロ","zero"],["ゾ","zo","カタカナ","âm đục / bán đục · ザ","ぞ","",""],["ダ","da","カタカナ","âm đục / bán đục · ダ","だ","ダム","dumb"],["ヂ","ji","カタカナ","âm đục / bán đục · ダ","ぢ","",""],["ヅ","zu","カタカナ","âm đục / bán đục · ダ","づ","",""],["デ","de","カタカナ","âm đục / bán đục · ダ","で","デモ","(abbr) demo; demonstration"],["ド","do","カタカナ","âm đục / bán đục · ダ","ど","ドア","Western style door"],["バ","ba","カタカナ","âm đục / bán đục · バ","ば","バス","bus"],["ビ","bi","カタカナ","âm đục / bán đục · バ","び","ビル","building or bill"],["ブ","bu","カタカナ","âm đục / bán đục · バ","ぶ","ブラシ","brushy; brush"],["ベ","be","カタカナ","âm đục / bán đục · バ","べ","ベル","bell"],["ボ","bo","カタカナ","âm đục / bán đục · バ","ぼ","ボタン","button"],["パ","pa","カタカナ","âm đục / bán đục · パ","ぱ","パン","bread"],["ピ","pi","カタカナ","âm đục / bán đục · パ","ぴ","ピン","pin"],["プ","pu","カタカナ","âm đục / bán đục · パ","ぷ","プロ","professional"],["ペ","pe","カタカナ","âm đục / bán đục · パ","ぺ","ペン","pen"],["ポ","po","カタカナ","âm đục / bán đục · パ","ぽ","ポスト","post"],["キャ","kya","カタカナ","âm ghép (拗音) · キゃ","きゃ","キャンプ","camp"],["キュ","kyu","カタカナ","âm ghép (拗音) · キゃ","きゅ","サンキュー","thank you"],["キョ","kyo","カタカナ","âm ghép (拗音) · キゃ","きょ","",""],["シャ","sha","カタカナ","âm ghép (拗音) · シゃ","しゃ","シャツ","shirt"],["シュ","shu","カタカナ","âm ghép (拗音) · シゃ","しゅ","ラッシュアワー","rush hour"],["ショ","sho","カタカナ","âm ghép (拗音) · シゃ","しょ","ショー","show"],["チャ","cha","カタカナ","âm ghép (拗音) · チゃ","ちゃ","チャンス","chance; opportunity"],["チュ","chu","カタカナ","âm ghép (拗音) · チゃ","ちゅ","アマチュア","amateur"],["チョ","cho","カタカナ","âm ghép (拗音) · チゃ","ちょ","チョーク","chock; chalk"],["ニャ","nya","カタカナ","âm ghép (拗音) · ニゃ","にゃ","",""],["ニュ","nyu","カタカナ","âm ghép (拗音) · ニゃ","にゅ","ニュー","new"],["ニョ","nyo","カタカナ","âm ghép (拗音) · ニゃ","にょ","",""],["ヒャ","hya","カタカナ","âm ghép (拗音) · ヒゃ","ひゃ","",""],["ヒュ","hyu","カタカナ","âm ghép (拗音) · ヒゃ","ひゅ","",""],["ヒョ","hyo","カタカナ","âm ghép (拗音) · ヒゃ","ひょ","",""],["ミャ","mya","カタカナ","âm ghép (拗音) · ミゃ","みゃ","",""],["ミュ","myu","カタカナ","âm ghép (拗音) · ミゃ","みゅ","ミュージック","music"],["ミョ","myo","カタカナ","âm ghép (拗音) · ミゃ","みょ","",""],["リャ","rya","カタカナ","âm ghép (拗音) · リゃ","りゃ","",""],["リュ","ryu","カタカナ","âm ghép (拗音) · リゃ","りゅ","",""],["リョ","ryo","カタカナ","âm ghép (拗音) · リゃ","りょ","",""],["ギャ","gya","カタカナ","âm ghép (拗音) · ギゃ","ぎゃ","ギャング","gang"],["ギュ","gyu","カタカナ","âm ghép (拗音) · ギゃ","ぎゅ","レギュラー","regular"],["ギョ","gyo","カタカナ","âm ghép (拗音) · ギゃ","ぎょ","",""],["ジャ","ja","カタカナ","âm ghép (拗音) · ジゃ","じゃ","ジャム","jam"],["ジュ","ju","カタカナ","âm ghép (拗音) · ジゃ","じゅ","ジュース","juice; soft drink; deuce"],["ジョ","jo","カタカナ","âm ghép (拗音) · ジゃ","じょ","",""],["ビャ","bya","カタカナ","âm ghép (拗音) · ビゃ","びゃ","",""],["ビュ","byu","カタカナ","âm ghép (拗音) · ビゃ","びゅ","インタビュー","interview"],["ビョ","byo","カタカナ","âm ghép (拗音) · ビゃ","びょ","",""],["ピャ","pya","カタカナ","âm ghép (拗音) · ピゃ","ぴゃ","",""],["ピュ","pyu","カタカナ","âm ghép (拗音) · ピゃ","ぴゅ","コンピューター","computer"],["ピョ","pyo","カタカナ","âm ghép (拗音) · ピゃ","ぴょ","",""],["ファ","fa","カタカナ","âm mở rộng (ngoại lai)","ふぁ","ファン","fan; fun"],["フィ","fi","カタカナ","âm mở rộng (ngoại lai)","ふぃ","フィルム","roll of film"],["フェ","fe","カタカナ","âm mở rộng (ngoại lai)","ふぇ","フェリー","ferry"],["フォ","fo","カタカナ","âm mở rộng (ngoại lai)","ふぉ","フォーク","fork"],["ティ","ti","カタカナ","âm mở rộng (ngoại lai)","てぃ","ティッシュペーパー","tissue paper"],["ディ","di","カタカナ","âm mở rộng (ngoại lai)","でぃ","メディア","media"],["チェ","che","カタカナ","âm mở rộng (ngoại lai)","ちぇ","チェンジ","change"],["シェ","she","カタカナ","âm mở rộng (ngoại lai)","しぇ","",""],["ジェ","je","カタカナ","âm mở rộng (ngoại lai)","じぇ","",""],["ウィ","wi","カタカナ","âm mở rộng (ngoại lai)","うぃ","",""],["ウェ","we","カタカナ","âm mở rộng (ngoại lai)","うぇ","ウェートレス","waitress"],["ヴ","vu","カタカナ","âm mở rộng (ngoại lai)","ゔ","",""]];
/* ======== JapanForge · JLPT N5–N1 – cùng chuẩn HanziForge (10 từ/ngày, SRS, phòng thi 50 câu) ======== */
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
/* ---------- storage (tiền tố hf_ – không đụng dữ liệu VocabForge) ---------- */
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
 <p class="mut" style="margin-top:18px;font-size:12px">Bảng kana: biên soạn cho LingoForge. Từ ví dụ: OpenJLPT (CC BY-SA 4.0). Học xong かな → sang <a href="kanji.html">漢字</a> và <a href="./">語彙</a>.<br>Mẹo: っ (tsu nhỏ) = ngắt âm, gấp đôi phụ âm sau (きって = kitte) · ー = kéo dài nguyên âm (コーヒー = koohii).</p>`;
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
     <div class="ex"><span class="n">01</span><span class="han" style="font-size:18px">${w.ex?(recall?blankEx(w.ex,w.w):highlight(w.ex,w.w)):'—'}</span><small>Câu ví dụ (Tatoeba)</small></div>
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
 app.innerHTML=`<h1>Phòng thi 🔥</h1><p class="mut">50 câu / đề · 5 section · ${TYPES.length} dạng: nghĩa ↔ từ, tự gõ, cách đọc, bẫy trường âm/っ/dakuten, bẫy kanji giống nhau, điền từ vào câu, nghe từ/nghĩa/câu, sắp xếp câu. Đáp án nhiễu cùng số chữ, cùng loại chữ, gần âm.</p>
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
 function tokHTML(q){const a=ans[cur]||[];return`<div class="tokens ans han" id="tA">${a.length?a.map((i,k)=>`<button class="tok" data-k="${k}">${esc(q.toks[i])}</button>`).join(''):'<span class="mut" style="padding:8px;font-size:14px">Bấm các từ bên dưới theo đúng thứ tự… (Backspace để xoá)</span>'}</div><div class="tokens han" id="tP">${q.toks.map((t,i)=>`<button class="tok ${a.includes(i)?'used':''}" data-i="${i}">${esc(t)}</button>`).join('')}</div>`}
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
</body>
</html>

````
