/* LingoForge · account.js — Đăng nhập / tạo tài khoản / hồ sơ / đồng bộ tiến độ / xếp hạng (Supabase)
   Cần nạp trước: assets/lf-config.js. Không phụ thuộc file nào khác, không sửa logic cũ của trang:
   chỉ đọc/ghi localStorage mà các trang vốn đã dùng. */
(() => {
  if (window.__LF_ACCOUNT) return; window.__LF_ACCOUNT = 1;
  const CFG = window.LF_CONFIG || {};
  const ME = document.currentScript && document.currentScript.src;
  const BASE = ME ? ME.replace(/assets\/account\.js.*$/, '') : '../';
  const CDN = 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js';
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
  const $ = (s, r = root) => r.querySelector(s);
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  /* ---------------- UI khung ---------------- */
  const css = `
  #lfA{--a:#6ee7ff;--b:#b39dff;--y:#ffd166;--bg:#0b1030f2;--ln:#2f3b80;--t:#e8ecff;--m:#9aa5d6;font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
  #lfA .fab{position:fixed;top:14px;right:14px;z-index:9990;display:flex;gap:8px}
  #lfA .fab button,#lfA .fab a{display:flex;align-items:center;gap:7px;padding:8px 14px;border-radius:999px;border:1px solid #6ee7ff66;background:#0b1030cc;color:var(--t);font:700 13px inherit;cursor:pointer;text-decoration:none;backdrop-filter:blur(8px)}
  #lfA .fab button:hover,#lfA .fab a:hover{border-color:var(--a);box-shadow:0 0 18px #6ee7ff55}
  #lfA .dot{width:8px;height:8px;border-radius:50%;background:#7f8bb8}#lfA .dot.ok{background:#4ade80}#lfA .dot.busy{background:var(--y)}#lfA .dot.err{background:#f87171}
  #lfA .ov{position:fixed;inset:0;z-index:9995;background:#02041099;backdrop-filter:blur(4px);display:none;align-items:flex-start;justify-content:center;padding:6vh 12px;overflow:auto}
  #lfA .ov.on{display:flex}
  #lfA .box{width:min(560px,100%);background:var(--bg);border:1px solid var(--ln);border-radius:20px;padding:20px 22px 22px;color:var(--t);box-shadow:0 30px 80px -20px #000}
  #lfA .hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:12px}#lfA .hd b{font-size:18px}
  #lfA .x{background:none;border:0;color:var(--m);font-size:22px;cursor:pointer}
  #lfA .tabs{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:14px}
  #lfA .tabs button{flex:1;min-width:90px;padding:8px;border-radius:10px;border:1px solid var(--ln);background:transparent;color:var(--m);font-weight:700;cursor:pointer}
  #lfA .tabs button.on{color:#0b1030;background:linear-gradient(90deg,var(--a),var(--b));border-color:transparent}
  #lfA label{display:block;font-size:12px;color:var(--m);margin:10px 0 4px;font-weight:700}
  #lfA input,#lfA select,#lfA textarea{width:100%;box-sizing:border-box;padding:9px 11px;border-radius:10px;border:1px solid var(--ln);background:#060a22;color:var(--t);font:14px inherit}
  #lfA input:focus,#lfA select:focus,#lfA textarea:focus{outline:2px solid #6ee7ff88;border-color:var(--a)}
  #lfA textarea{min-height:70px;resize:vertical}
  #lfA .row{display:grid;grid-template-columns:1fr 1fr;gap:10px}
  #lfA .btn{margin-top:14px;width:100%;padding:11px;border-radius:12px;border:0;font-weight:800;cursor:pointer;color:#0b1030;background:linear-gradient(90deg,var(--a),var(--b))}
  #lfA .btn.ghost{background:transparent;color:var(--t);border:1px solid var(--ln)}
  #lfA .btn:disabled{opacity:.5;cursor:wait}
  #lfA .msg{min-height:18px;margin-top:10px;font-size:13px}#lfA .msg.err{color:#fca5a5}#lfA .msg.ok{color:#86efac}
  #lfA .hp{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}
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
  @media(max-width:520px){#lfA .row{grid-template-columns:1fr}#lfA .stat{grid-template-columns:repeat(2,1fr)}#lfA .fab span.t{display:none}}`;
  const root = document.createElement('div'); root.id = 'lfA';
  root.innerHTML = `<style>${css}</style>
   <div class="fab"><a id="lfGr" ${/\/grammar\//.test(location.pathname)?'hidden':''} href="${BASE}grammar/index.html${langHash()}" title="Ngữ pháp">📘 <span class="t">Ngữ pháp</span></a>
     <button type="button" id="lfBtn"><span class="dot" id="lfDot"></span><span id="lfBtnT">👤 <span class="t">Đăng nhập</span></span></button></div>
   <div class="ov" id="lfOv" role="dialog" aria-modal="true"><div class="box">
     <div class="hd"><b id="lfTitle">Trạm phi hành</b><button type="button" class="x" id="lfX" aria-label="Đóng">×</button></div>
     <div class="tabs" id="lfTabs"></div><div id="lfBody"></div><div class="msg" id="lfMsg" aria-live="polite"></div>
   </div></div>`;
  function langHash() { const p = location.pathname; return /\/en\//.test(p) ? '#en' : /\/zh\//.test(p) ? '#zh' : /\/ja\//.test(p) ? '#ja' : ''; }
  const mount = () => document.body.appendChild(root);
  document.body ? mount() : document.addEventListener('DOMContentLoaded', mount);

  const msg = (t, cls = '') => { const m = $('#lfMsg'); m.className = 'msg ' + cls; m.textContent = t || ''; };
  const dot = s => { const d = $('#lfDot'); d.className = 'dot ' + (s || ''); };
  const open = tab => { $('#lfOv').classList.add('on'); render(tab); };
  const close = () => $('#lfOv').classList.remove('on');
  root.addEventListener('click', e => {
    if (e.target.id === 'lfOv' || e.target.id === 'lfX') close();
    if (e.target.closest('#lfBtn')) open();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

  /* ---------------- Chống spam phía client ---------------- */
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
    if (form.querySelector('.hp input').value) return 'Lỗi xác thực.';            // honeypot
    if (Date.now() - formOpenedAt < 1500) return 'Bạn thao tác hơi nhanh, thử lại nhé.';
    if (CFG.TURNSTILE_SITEKEY && !captchaToken) return 'Hãy hoàn tất ô xác minh "Tôi không phải robot".';
    return '';
  }
  function mountCaptcha(el) {
    captchaToken = null; if (!CFG.TURNSTILE_SITEKEY) return;
    const go = () => { try { captchaId = window.turnstile.render(el, {sitekey: CFG.TURNSTILE_SITEKEY, theme: 'dark', callback: t => captchaToken = t, 'expired-callback': () => captchaToken = null}); } catch {} };
    if (window.turnstile) return go();
    const s = document.createElement('script'); s.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'; s.onload = go; document.head.appendChild(s);
  }
  const resetCaptcha = () => { captchaToken = null; try { window.turnstile && window.turnstile.reset(captchaId); } catch {} };

  /* ---------------- Supabase ---------------- */
  let sb = null, user = null, profile = null, myStat = null;
  const ready = new Promise(res => {
    if (!CFG.SUPABASE_URL || /YOUR-/.test(CFG.SUPABASE_URL + CFG.SUPABASE_ANON)) { console.warn('[LingoForge] Chưa cấu hình assets/lf-config.js'); return res(false); }
    const go = () => { sb = window.supabase.createClient(CFG.SUPABASE_URL, CFG.SUPABASE_ANON, {auth: {persistSession: true, autoRefreshToken: true, detectSessionInUrl: true}}); res(true); };
    if (window.supabase && window.supabase.createClient) return go();
    const s = document.createElement('script'); s.src = CDN; s.onload = go; s.onerror = () => res(false); document.head.appendChild(s);
  });
  const errVi = e => {
    const t = (e && (e.message || e.error_description)) || String(e);
    if (/Invalid login/i.test(t)) return 'Sai email hoặc mật khẩu.';
    if (/Email not confirmed/i.test(t)) return 'Email chưa được xác nhận — mở hộp thư để bấm link xác nhận.';
    if (/already registered|already been registered/i.test(t)) return 'Email này đã có tài khoản.';
    if (/rate limit|too many|429/i.test(t)) return 'Quá nhiều yêu cầu, thử lại sau ít phút.';
    if (/RATE_LIMIT/.test(t)) return 'Đồng bộ quá nhanh, sẽ tự thử lại.';
    if (/captcha/i.test(t)) return 'Xác minh CAPTCHA thất bại, thử lại.';
    if (/Password should be/i.test(t)) return 'Mật khẩu quá yếu (tối thiểu 8 ký tự).';
    if (/username_fmt/.test(t)) return 'Username chỉ gồm a-z, 0-9, _ (3–20 ký tự).';
    if (/duplicate key.*username/.test(t)) return 'Username đã có người dùng.';
    return t;
  };

  /* ---------------- Đồng bộ tiến độ ---------------- */
  const snapshot = () => { const o = {}; for (let i = 0; i < LS.length; i++) { const k = LS.key(i); if (isSyncKey(k)) o[k] = LS.getItem(k); } return o; };
  const pj = s => { try { return JSON.parse(s); } catch { return undefined; } };
  function merge(local, cloud) {
    const out = {...cloud};
    for (const [k, lv] of Object.entries(local)) {
      const cv = cloud[k];
      if (cv == null) { out[k] = lv; continue; }
      const L = pj(lv), C = pj(cv);
      if (/srs$/.test(k) && L && C && typeof L === 'object' && typeof C === 'object') {          // giữ thẻ tiến xa hơn
        const m = {...C}; for (const [id, s] of Object.entries(L)) { const c = m[id]; if (!c || (s.b || 0) > (c.b || 0) || ((s.b || 0) === (c.b || 0) && (s.d || 0) > (c.d || 0))) m[id] = s; }
        out[k] = JSON.stringify(m);
      } else if (Array.isArray(L) && Array.isArray(C)) {                                         // lịch sử: gộp không trùng
        const seen = new Set(), m = []; for (const x of [...C, ...L]) { const j = JSON.stringify(x); if (!seen.has(j)) { seen.add(j); m.push(x); } }
        out[k] = JSON.stringify(m);
      } else if (k === 'lf_grammar' && L && C) { out[k] = JSON.stringify({...C, ...L}); }
      else out[k] = lv;                                                                          // cài đặt: ưu tiên máy này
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
    if (error) { dirty = true; dot('err'); if (/RATE_LIMIT/.test(error.message)) { pushTimer = setTimeout(push, 12000); } else console.warn('[LingoForge sync]', error); return; }
    myStat = data; dot('ok'); paintBtn();
  }
  async function pull() {
    dot('busy');
    const {data, error} = await sb.from('progress').select('*').eq('user_id', user.id).maybeSingle();
    if (error) { dot('err'); return; }
    myStat = data;
    const cloud = (data && data.data) || {}, local = snapshot(), owner = LS.getItem('lf_acct_uid');
    let next;
    if (owner && owner !== user.id) next = cloud;                     // máy đang chứa dữ liệu của người khác → lấy cloud
    else if (!Object.keys(cloud).length) next = local;                 // cloud trống → đưa dữ liệu khách lên
    else next = merge(local, cloud);
    RAW_SET.call(LS, 'lf_acct_uid', user.id);
    const changed = JSON.stringify(next) !== JSON.stringify(local);
    if (changed) {
      suppress = true;
      for (const k of Object.keys(local)) if (!(k in next)) RAW_DEL.call(LS, k);
      for (const [k, v] of Object.entries(next)) RAW_SET.call(LS, k, v);
      suppress = false;
    }
    if (JSON.stringify(next) !== JSON.stringify(cloud)) { dirty = true; await push(true); } else dot('ok');
    if (changed && !sessionStorage.getItem('lf_reloaded')) { sessionStorage.setItem('lf_reloaded', '1'); location.reload(); }
    else sessionStorage.removeItem('lf_reloaded');
  }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && dirty) push(); });

  /* ---------------- Phiên đăng nhập ---------------- */
  async function loadProfile() {
    const {data} = await sb.from('profiles').select('*').eq('id', user.id).maybeSingle();
    profile = data;
  }
  function paintBtn() {
    const t = $('#lfBtnT'); if (!t) return;
    if (!user) { t.innerHTML = '👤 <span class="t">Đăng nhập</span>'; dot(''); return; }
    const xp = (myStat && myStat.xp_total) || 0;
    t.innerHTML = `${E(profile?.avatar || '🧑‍🚀')} <span class="t">${E(profile?.display_name || profile?.username || 'Phi hành gia')} · ${xp} XP</span>`;
  }
  ready.then(async ok => {
    if (!ok) { dot('err'); return; }
    sb.auth.onAuthStateChange(async (ev, session) => {
      const was = user && user.id; user = session ? session.user : null;
      if (user && was !== user.id) { await loadProfile(); paintBtn(); await pull(); paintBtn(); }
      if (!user) { profile = null; myStat = null; paintBtn(); }
      if (ev === 'PASSWORD_RECOVERY') open('pass');
    });
  });

  /* ---------------- Màn hình ---------------- */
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
  const HP = '<div class="hp" aria-hidden="true"><input tabindex="-1" autocomplete="off" name="website"></div>';
  const CAP = () => CFG.TURNSTILE_SITEKEY ? '<div id="lfCap" style="margin-top:12px"></div>' : '';

  function login() {
    $('#lfBody').innerHTML = `<form id="f">${HP}<label>Email</label><input type="email" name="email" required autocomplete="email">
      <label>Mật khẩu</label><input type="password" name="pw" required autocomplete="current-password" minlength="8">${CAP()}
      <button class="btn">🚀 Đăng nhập</button></form>`;
    mountCaptcha($('#lfCap'));
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = e.target, w = guard.wait('login');
      if (w) return msg(`Sai quá nhiều lần. Đợi ${w}s rồi thử lại.`, 'err');
      const bad = botCheck(f); if (bad) return msg(bad, 'err');
      f.querySelector('button').disabled = true; msg('Đang kết nối…');
      const {error} = await sb.auth.signInWithPassword({email: f.email.value.trim(), password: f.pw.value, options: {captchaToken: captchaToken || undefined}});
      f.querySelector('button').disabled = false; resetCaptcha();
      if (error) { guard.fail('login'); await sleep(600); return msg(errVi(error), 'err'); }
      guard.ok('login'); msg('Đăng nhập thành công! Đang đồng bộ tiến độ…', 'ok'); setTimeout(() => render('me'), 900);
    };
  }
  function signup() {
    $('#lfBody').innerHTML = `<form id="f">${HP}<div class="row"><div><label>Username</label><input name="u" required pattern="[a-z0-9_]{3,20}" maxlength="20" placeholder="cookie_cao" autocomplete="username"><div class="hint" id="uh">a-z, 0-9, _ · 3–20 ký tự</div></div>
      <div><label>Tên hiển thị</label><input name="dn" maxlength="40" placeholder="Hào"></div></div>
      <label>Email</label><input type="email" name="email" required autocomplete="email">
      <div class="row"><div><label>Mật khẩu</label><input type="password" name="pw" required minlength="8" autocomplete="new-password"></div>
      <div><label>Nhập lại</label><input type="password" name="pw2" required minlength="8" autocomplete="new-password"></div></div>
      <div class="hint">Tối thiểu 8 ký tự, nên có chữ hoa, số và ký hiệu.</div>${CAP()}
      <button class="btn">✨ Tạo tài khoản</button></form>`;
    mountCaptcha($('#lfCap'));
    let t; $('#f').u.oninput = e => { const v = e.target.value = e.target.value.toLowerCase(); clearTimeout(t);
      t = setTimeout(async () => { if (!/^[a-z0-9_]{3,20}$/.test(v)) return $('#uh').textContent = 'a-z, 0-9, _ · 3–20 ký tự';
        const {data} = await sb.rpc('username_available', {u: v}); $('#uh').textContent = data ? '✅ Dùng được' : '❌ Đã có người dùng'; }, 600); };
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = e.target, w = guard.wait('signup');
      if (w) return msg(`Vừa tạo tài khoản, đợi ${w}s nữa.`, 'err');
      const bad = botCheck(f); if (bad) return msg(bad, 'err');
      if (f.pw.value !== f.pw2.value) return msg('Mật khẩu nhập lại không khớp.', 'err');
      if (!/(?=.*[A-Za-z])(?=.*\d)/.test(f.pw.value)) return msg('Mật khẩu cần có cả chữ và số.', 'err');
      f.querySelector('button').disabled = true; msg('Đang tạo…');
      const {data: free} = await sb.rpc('username_available', {u: f.u.value});
      if (!free) { f.querySelector('button').disabled = false; return msg('Username không hợp lệ hoặc đã có người dùng.', 'err'); }
      const {data, error} = await sb.auth.signUp({email: f.email.value.trim(), password: f.pw.value,
        options: {data: {username: f.u.value, display_name: f.dn.value.trim() || f.u.value}, captchaToken: captchaToken || undefined, emailRedirectTo: location.href.split('#')[0]}});
      f.querySelector('button').disabled = false; resetCaptcha();
      if (error) { guard.fail('signup'); return msg(errVi(error), 'err'); }
      guard.lock('signup', 60000);
      msg(data.session ? 'Tạo tài khoản thành công!' : '📩 Đã gửi email xác nhận — bấm link trong email rồi quay lại đăng nhập.', 'ok');
    };
  }
  function forgot() {
    $('#lfBody').innerHTML = `<form id="f">${HP}<label>Email đã đăng ký</label><input type="email" name="email" required>${CAP()}<button class="btn">📩 Gửi link đặt lại</button></form>`;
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
      <div class="card hint">XP = từ "Đã nhớ" ×10 + ⭐ đặt câu ×5 + điểm ngữ pháp đã học ×3. Đồng bộ lần cuối: ${s.updated_at ? new Date(s.updated_at).toLocaleString('vi-VN') : '—'}</div>
      <button class="btn" id="sync">🔄 Đồng bộ ngay</button><button class="btn ghost" id="out">Đăng xuất</button>`;
    $('#sync').onclick = async () => { dirty = true; msg('Đang đồng bộ…'); await push(true); msg(dirty ? 'Chưa đồng bộ được (giới hạn 10s/lần), thử lại sau.' : 'Đã đồng bộ ✓', dirty ? 'err' : 'ok'); me(); };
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
    $('#lfBody').innerHTML = `<form id="f">${HP}<label>Avatar</label><div class="av">${AVATARS.map(a => `<button type="button" class="${a === p.avatar ? 'on' : ''}">${a}</button>`).join('')}</div>
      <div class="row"><div><label>Tên hiển thị</label><input name="dn" maxlength="40" value="${E(p.display_name)}"></div>
      <div><label>Username</label><input name="u" maxlength="20" pattern="[a-z0-9_]{3,20}" value="${E(p.username)}"></div></div>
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
      const tags = n => [...f.querySelectorAll(`[data-chips="${n}"] .chip.on`)].map(x => x.textContent).slice(0, 12);
      const row = {display_name: f.dn.value.trim().slice(0, 40), username: f.u.value.toLowerCase().trim(), gender: f.g.value,
        birth_year: f.by.value ? +f.by.value : null, hobbies: tags('hobbies'), goals: tags('goals'), bio: f.bio.value.slice(0, 300),
        show_rank: f.sr.checked, avatar: (f.querySelector('.av .on') || {}).textContent || p.avatar};
      f.querySelector('.btn').disabled = true;
      const {data, error} = await sb.from('profiles').update(row).eq('id', user.id).select().single();
      f.querySelector('.btn').disabled = false;
      if (error) return msg(errVi(error), 'err');
      profile = data; paintBtn(); msg('Đã lưu ✓', 'ok');
    };
  }
  async function rank(lang = 'total') {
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
    $('#lfBody').innerHTML = `<form id="f">${HP}<label>Mật khẩu mới</label><input type="password" name="pw" minlength="8" required autocomplete="new-password">
      <label>Nhập lại</label><input type="password" name="pw2" minlength="8" required autocomplete="new-password"><button class="btn">🔐 Đổi mật khẩu</button></form>`;
    $('#f').onsubmit = async e => {
      e.preventDefault(); const f = e.target;
      if (f.pw.value !== f.pw2.value) return msg('Không khớp.', 'err');
      const {error} = await sb.auth.updateUser({password: f.pw.value});
      msg(error ? errVi(error) : 'Đã đổi mật khẩu ✓', error ? 'err' : 'ok');
    };
  }
})();
