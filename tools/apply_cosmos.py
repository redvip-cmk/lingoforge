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
