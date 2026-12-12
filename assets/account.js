/* LingoForge · account.js v3 — Đăng nhập / tạo tài khoản / hồ sơ / đồng bộ / xếp hạng (Supabase)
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
  const isSyncKey = k => k && !k.startsWith('sb-') && !k.startsWith('lf_acct_') && !k.startsWith('lf_ui_') && !k.startsWith('lingoforge_');  // bỏ qua phiên đăng nhập + tuỳ chọn giao diện riêng từng máy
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
    if (/BIRTH_YEAR|birth_ok/.test(t)) return 'Năm sinh không hợp lệ.';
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
    /* Sau khi kéo dữ liệu cloud về: nạp lại srs/hist đang nằm trong bộ nhớ của trang,
     nếu không lần ghi kế tiếp của trang sẽ ghi đè mất tiến độ vừa đồng bộ. */
  function refreshPage() {
    try {
      (0, eval)(`(function(){if(typeof ST==='undefined')return;
        if(typeof srs!=='undefined'){srs=ST.get('srs',{});if(typeof lfFixSrs==='function')lfFixSrs()}
        if(typeof hist!=='undefined')hist=ST.get('hist',[]);
        if(typeof view!=='undefined'&&typeof go==='function'&&['home','path','review','hist','test'].includes(view))go(view)})()`);
    } catch (e) { console.warn('[LingoForge refresh]', e); }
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
      refreshPage();
    }
    if (!SAME(next, cloud)) { dirty = true; await push(true); } else dot('ok');
    const FLAG = 'lf_acct_loaded_' + user.id;            // lưu vĩnh viễn trên máy, không đồng bộ
    const first = !LS.getItem(FLAG);
    RAW_SET.call(LS, FLAG, '1');
    if (changed && first) location.reload();             // chỉ 1 lần duy nhất / máy / tài khoản
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty) push(); });
  addEventListener('pagehide', () => { if (dirty) push(); });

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
      <div><label>Năm sinh</label><input name="by" type="number" min="1920" max="${new Date().getFullYear()}" value="${E(p.birth_year || '')}"></div></div>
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

