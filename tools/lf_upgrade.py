"""LingoForge · nâng cấp v6 cho mọi trang HTML (chạy tại gốc repo):

    python tools/lf_upgrade.py              # áp dụng v6 (an toàn khi chạy lại nhiều lần)
    python tools/lf_upgrade.py --bump 6.0.1 # chỉ đổi số phiên bản asset (mỗi lần deploy)

Những gì script làm:
  1. Asset dùng ?v=<phiên bản> thay cho ?t=Date.now()  → trình duyệt được cache, tải nhanh hơn
  2. Bỏ heroes.js / anime.js / director.js, thêm phenomena.js (đài quan sát thiên văn)
  3. Xoá thẻ <meta http-equiv> đặt nhầm trong <header>
  4. Trang học (en, zh, ja, kanji, kana): ID từ ổn định "cấp|từ" + tự chuyển tiến độ SRS cũ (ID số)
  5. Sửa mô tả phòng thi Kanji, comment tiền tố localStorage, chữ gợi ý trang chủ
Tạo bản sao *.v5.bak trước khi sửa lần đầu. Không đụng dữ liệu từ vựng.
"""
import pathlib, re, shutil, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
VERSION = "6.0.0"
PAGES = ["index.html", "en/index.html", "zh/index.html", "ja/index.html",
         "ja/kanji.html", "ja/kana.html", "grammar/index.html"]
LEARN = {"en/index.html", "zh/index.html", "ja/index.html", "ja/kanji.html", "ja/kana.html"}

DW = re.compile(r"<script>document\.write\('<script src=\"([^\"]*?)assets/(\w[\w-]*)\.js\?[^\"]*\"><\\/script>'\)</script>\n?")
CSSW = re.compile(r"(<script>document\.write\('<link rel=\"stylesheet\" href=\"[^\"]*?assets/cosmos\.css)\?[^\"]*(\"[^\n]*)")
LFV = re.compile(r"<script>var LFV='[^']*'</script>\n?")
HDR_META = re.compile(r"(<header>\s*)<meta http-equiv=\"Cache-Control\"[^>]*><meta http-equiv=\"Pragma\"[^>]*><meta http-equiv=\"Expires\"[^>]*>")

ID_MARK = "/*LF-ID v6*/"
ID_CODE = (ID_MARK + "{const seen={};for(const w of WORDS){let k=w.lv+'|'+w.w;seen[k]=(seen[k]||0)+1;"
           "if(seen[k]>1)k+='#'+seen[k];w.id=k}}\n")
MIG_MARK = "/*LF-MIG v6*/"
MIG_CODE = (MIG_MARK + "function lfFixSrs(){let ch=0;for(const k of Object.keys(srs)){if(!/^\\d+$/.test(k))continue;"
            "const w=WORDS[+k],n=srs[k];if(w&&n){const o=srs[w.id];if(!o||(n.b||0)>(o.b||0)||((n.b||0)===(o.b||0)&&(n.d||0)>(o.d||0)))srs[w.id]=n}"
            "delete srs[k];ch=1}if(ch)ST.set('srs',srs)}lfFixSrs();\n")

KANJI_OLD = ("50 câu / đề · 5 section · ${TYPES.length} dạng: nghĩa ↔ từ, tự gõ, cách đọc, bẫy trường âm/っ/dakuten, "
             "bẫy kanji giống nhau, điền từ vào câu, nghe từ/nghĩa/câu, sắp xếp câu. Đáp án nhiễu cùng số chữ, cùng loại chữ, gần âm.")
KANJI_NEW = "50 câu / đề · ${ORDER.length} section · ${TYPES.length} dạng: ${TYPES.join(' · ')}. Đáp án nhiễu cùng cấp, gần số nét, gần âm."
HINT = re.compile(r'<p class="hint">.*?</p>', re.S)
HINT_NEW = ('<p class="hint">🖱️ Rê chuột để ngắm: ánh sao bị bẻ cong quanh hố đen · lại gần pulsar / Mặt Trời để xem phản ứng · click tạo sóng xung kích<br>'
            'Bấm 🔭 <b>Đài quan sát</b> ở góc trái dưới: bật/tắt tự động, chọn tần suất, hoặc gọi 14 hiện tượng thiên văn '
            '(nhật thực, sóng hấp dẫn, chuẩn tinh, vành Einstein…).</p>')


def script_tag(prefix, name):
    return f"<script>document.write('<script src=\"{prefix}assets/{name}.js?v='+LFV+'\"><\\/script>')</script>\n"


def upgrade(rel, s, ver):
    notes = []
    # 1. phiên bản asset
    s2 = LFV.sub("", s)
    s2 = s2.replace("<head>\n", f"<head>\n<script>var LFV='{ver}'</script>\n", 1)
    s2 = CSSW.sub(lambda m: m.group(1) + "?v='+LFV+'" + m.group(2), s2)
    # 2. danh sách script
    names = [(m.group(1), m.group(2)) for m in DW.finditer(s2)]
    prefix = names[0][0] if names else ("" if rel == "index.html" else "../")
    def keep(m):
        n = m.group(2)
        if n in ("heroes", "anime", "director", "phenomena"):
            return ""
        tag = script_tag(m.group(1), n)
        if n == "deepspace":
            tag += script_tag(m.group(1), "phenomena")
        return tag
    s2 = DW.sub(keep, s2)
    if "assets/phenomena.js" not in s2:
        notes.append("không thấy deepspace.js → chưa gắn phenomena.js")
    # 3. meta trong header
    s2 = HDR_META.sub(r"\1", s2)
    # 4. ID ổn định + chuyển tiến độ cũ
    if rel in LEARN:
        if ID_MARK not in s2:
            i = s2.find("const ST={get(k,d)")
            if i < 0: notes.append("không thấy 'const ST=' → bỏ qua ID ổn định")
            else: s2 = s2[:i] + ID_CODE + s2[i:]
        if MIG_MARK not in s2:
            key = "let srs=ST.get('srs',{});"
            i = s2.find(key)
            if i < 0: notes.append("không thấy 'let srs=' → bỏ qua chuyển tiến độ")
            else:
                j = i + len(key)
                s2 = s2[:j] + "\n" + MIG_CODE + s2[j:].lstrip("\n")
    # 5. sửa nhỏ
    if rel == "ja/kanji.html":
        s2 = s2.replace(KANJI_OLD, KANJI_NEW)
    for pre in ("jf_", "jkj_"):
        if f"localStorage.getItem('{pre}'" in s2:
            s2 = s2.replace("/* ---------- storage (tiền tố hf_ – không đụng dữ liệu VocabForge) ---------- */",
                            f"/* ---------- storage (tiền tố {pre} – tách riêng khỏi các trang khác) ---------- */")
    if rel == "index.html":
        s2 = HINT.sub(HINT_NEW, s2, count=1)
    return s2, notes


def main():
    ver = VERSION
    if "--bump" in sys.argv:
        ver = sys.argv[sys.argv.index("--bump") + 1]
    done = 0
    for rel in PAGES:
        f = ROOT / rel
        if not f.exists():
            print(f"[THIẾU] {rel}"); continue
        s0 = f.read_text(encoding="utf-8")
        s, notes = upgrade(rel, s0, ver)
        for n in notes: print(f"  ⚠ {rel}: {n}")
        if s != s0:
            bak = f.with_suffix(f.suffix + ".v5.bak")
            if not bak.exists(): shutil.copyfile(f, bak)
            f.write_text(s, encoding="utf-8"); print(f"[OK] {rel}")
        else:
            print(f"[đã mới] {rel}")
        done += 1
    print(f"Xong {done}/{len(PAGES)} trang · asset v{ver}. Có thể xoá assets/heroes.js, anime.js, director.js.")


if __name__ == "__main__":
    main()
