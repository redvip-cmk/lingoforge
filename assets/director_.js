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
