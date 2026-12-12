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
