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
