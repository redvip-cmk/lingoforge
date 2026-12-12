/* =====================================================================
   LingoForge · PHENOMENA v6 — Đài quan sát (nạp SAU cosmos.js + deepspace.js)
   Chỉ hiện tượng thiên văn có thật, vẽ bằng canvas, không nhân vật:
   ☄️ mưa sao băng · 🌠 sao chổi · 🌌 cực quang · 💥 siêu tân tinh · ✳️ chòm sao
   🌑 nhật thực toàn phần · ☀️ bão Mặt Trời (CME → cực quang) · 🌀 thiên hà xoắn ốc
   🔭 chuẩn tinh (tia tương đối tính) · 🫧 tinh vân hành tinh · 〰️ sóng hấp dẫn
   (sao neutron hợp nhất → kilonova) · 💍 vành Einstein · ⚪ nova sao đôi · 🛰️ vệ tinh lóe sáng
   Kèm HUD máy móc: tâm ngắm theo chuột, dải đo đạc, cảnh báo sự kiện, bảng điều khiển radar.
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||C.phen)return;C.phen=true;
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COARSE=matchMedia('(pointer: coarse)').matches;
  let W=innerWidth,H=innerHeight;C.on('resize',(w,h)=>{W=w;H=h});
  const EV=[];const busy=k=>EV.some(e=>e.k===k);
  const MONO='ui-monospace,"Cascadia Mono",Consolas,monospace';
  try{['lingoforge_director'].forEach(k=>localStorage.getItem(k)!==null&&localStorage.removeItem(k))}catch(e){}
  function add(k,dur,draw,step,name){if(busy(k))return false;EV.push({k,t:0,dur,draw,step});if(name)alert(name);return true}
  function tag(c,txt,x,y,a,col='200,225,255'){if(a<=.02)return;c.font=`600 11px ${MONO}`;c.textAlign='left';
    const w=c.measureText(txt).width;x=clamp(x,8,W-w-8);c.fillStyle=`rgba(5,10,30,${.55*a})`;c.fillRect(x-6,y-12,w+12,17);
    c.strokeStyle=`rgba(${col},${.5*a})`;c.lineWidth=1;c.strokeRect(x-6+.5,y-12+.5,w+11,16);c.fillStyle=`rgba(${col},${a})`;c.fillText(txt,x,y)}
  const glow=(c,x,y,r,stops)=>{const g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(([o,s])=>g.addColorStop(o,s));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  const fadeIO=(t,d,a=60,b=90)=>sm(0,a,t)*(1-sm(d-b,d,t));

  /* ---------- 1 · 🌌 Cực quang ---------- */
  function aurora(){add('aurora',60*22,function(c){const t=this.t,a=fadeIO(t,this.dur,120,150);
    c.globalCompositeOperation='lighter';
    [['rgba(90,240,170,','rgba(60,150,255,'],['rgba(150,110,255,','rgba(90,240,170,'],['rgba(80,220,255,','rgba(220,110,255,']].forEach((b,i)=>{
      const y0=H*(.08+i*.07),amp=H*.05;
      for(let x=0;x<=W;x+=6){const y=y0+Math.sin(x*.004+t*.01+i)*amp+Math.sin(x*.011-t*.007)*amp*.4,h=H*(.16+.06*Math.sin(x*.006+t*.02+i));
        const g=c.createLinearGradient(0,y,0,y+h);g.addColorStop(0,b[0]+'0)');g.addColorStop(.25,b[0]+(.16*a)+')');g.addColorStop(1,b[1]+'0)');
        c.fillStyle=g;c.fillRect(x,y,6,h)}});
    c.globalCompositeOperation='source-over'},null,'CỰC QUANG · GIÓ MẶT TRỜI VA TỪ QUYỂN')}

  /* ---------- 2 · 💥 Siêu tân tinh ---------- */
  function supernova(){const x=rnd(W*.2,W*.8),y=rnd(H*.12,H*.45),hue=[190,280,20,330][(Math.random()*4)|0];
    const sh=[...Array(90)].map(()=>({a:rnd(0,TAU),v:rnd(.4,1),s:rnd(.6,1.8)}));
    add('nova',60*10,function(c){const t=this.t,swell=sm(0,90,t),boom=sm(90,110,t),k=sm(100,this.dur,t),fade=1-sm(this.dur*.6,this.dur,t);
      c.globalCompositeOperation='lighter';
      if(t<110){const r=4+swell*10+Math.sin(t*.5)*swell*2;glow(c,x,y,r*4,[[0,'rgba(255,255,255,.95)'],[.3,`hsla(${hue},90%,70%,.5)`],[1,`hsla(${hue},90%,60%,0)`]])}
      if(t>=95&&t<160){c.fillStyle=`rgba(255,255,255,${.22*(1-sm(95,160,t))})`;c.fillRect(0,0,W,H)}
      if(boom>0){const R=k*Math.min(W,H)*.45;
        for(let i=0;i<3;i++){const rr=R*(1-i*.18),g=c.createRadialGradient(x,y,rr*.7,x,y,rr);g.addColorStop(0,`hsla(${hue+i*40},80%,60%,0)`);g.addColorStop(.8,`hsla(${hue+i*40},85%,65%,${.22*fade})`);g.addColorStop(1,`hsla(${hue+i*40},85%,65%,0)`);
          c.fillStyle=g;c.beginPath();c.arc(x,y,rr,0,TAU);c.fill()}
        for(const s of sh){const d=R*s.v;c.fillStyle=`hsla(${hue+s.v*60},90%,80%,${.8*fade})`;c.beginPath();c.arc(x+Math.cos(s.a)*d,y+Math.sin(s.a)*d,s.s,0,TAU);c.fill()}
        glow(c,x,y,14,[[0,`rgba(220,240,255,${.9*fade})`],[1,'rgba(150,200,255,0)']])}
      c.globalCompositeOperation='source-over';
      tag(c,'SN · '+(t<95?'LÕI SẮT SỤP ĐỔ…':'SÓNG XUNG KÍCH '+Math.round(k*30000)+' km/s'),x+18,y-18,fadeIO(t,this.dur,30,120))},
      function(){if(this.t===100)C.ripple(x,y,1.3)},'SIÊU TÂN TINH · SAO KHỔNG LỒ NỔ TUNG')}

  /* ---------- 3 · ✳️ Chòm sao ---------- */
  const CONS=[['BẮC ĐẨU · URSA MAJOR',[[0,.2],[.18,.22],[.33,.3],[.47,.38],[.55,.6],[.8,.62],[.85,.38]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]],
    ['LẠP HỘ · ORION',[[.1,0],[.7,.05],[.3,.45],[.42,.48],[.54,.5],[.15,.95],[.8,.9],[.4,.15]],[[0,7],[7,1],[0,2],[1,4],[2,3],[3,4],[2,5],[4,6]]],
    ['THIÊN HẬU · CASSIOPEIA',[[0,.3],[.25,.7],[.5,.35],[.75,.75],[1,.4]],[[0,1],[1,2],[2,3],[3,4]]],
    ['THIÊN NGA · CYGNUS',[[.5,0],[.5,.35],[.5,.75],[.5,1],[.05,.3],[.95,.45]],[[0,1],[1,2],[2,3],[4,1],[1,5]]],
    ['THIÊN YẾT · SCORPIUS',[[0,.05],[.12,.15],[.2,.3],[.3,.42],[.38,.6],[.42,.78],[.55,.92],[.72,.95],[.85,.85],[.9,.7]],[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,7],[7,8],[8,9]]]];
  function constellation(){const[n,pts,ln]=CONS[(Math.random()*CONS.length)|0],S=Math.min(W,H)*rnd(.22,.3),ox=rnd(W*.08,W*.92-S),oy=rnd(H*.1,H*.6-S*.6);
    add('cons',60*11,function(c){const t=this.t,a=fadeIO(t,this.dur,60,90),P=pts.map(([x,y])=>[ox+x*S,oy+y*S*.7]);
      c.strokeStyle=`rgba(150,210,255,${.5*a})`;c.lineWidth=1;c.setLineDash([2,4]);
      ln.forEach(([i,j],k)=>{const p=sm(30+k*12,70+k*12,t);if(p<=0)return;c.beginPath();c.moveTo(P[i][0],P[i][1]);c.lineTo(P[i][0]+(P[j][0]-P[i][0])*p,P[i][1]+(P[j][1]-P[i][1])*p);c.stroke()});
      c.setLineDash([]);c.globalCompositeOperation='lighter';
      P.forEach(([x,y],i)=>{const r=2.2+Math.sin(t*.08+i)*.7;glow(c,x,y,r*5,[[0,`rgba(255,255,255,${a})`],[.3,`rgba(180,210,255,${.5*a})`],[1,'rgba(150,180,255,0)']]);
        if(sm(20+i*8,40+i*8,t)>0){c.strokeStyle=`rgba(110,231,255,${.35*a})`;c.strokeRect(x-7,y-7,14,14)}});
      c.globalCompositeOperation='source-over';tag(c,'✦ CHÒM '+n,ox,oy-14,a)},null,'NHẬN DẠNG CHÒM SAO')}

  /* ---------- 4 · 🌑 Nhật thực toàn phần ---------- */
  function eclipse(){const R=Math.min(W,H)*(W<760?.09:.07),x=rnd(W*.3,W*.7),y=rnd(H*.18,H*.34);
    const rays=[...Array(34)].map(()=>({a:rnd(0,TAU),l:rnd(1.4,3.2),w:rnd(.08,.22)}));
    add('eclipse',60*16,function(c){const t=this.t,a=fadeIO(t,this.dur,60,90),u=(t/this.dur-.5)*2,
        d=Math.sign(u)*Math.pow(Math.abs(u),1.7)*R*2.6,cover=1-sm(0,R*2,Math.abs(d)),tot=sm(.9,.995,cover);
      c.fillStyle=`rgba(1,3,12,${.5*sm(.55,1,cover)*a})`;c.fillRect(0,0,W,H);
      c.globalCompositeOperation='lighter';c.globalAlpha=a;
      glow(c,x,y,R*(3-tot*1.6),[[0,`rgba(255,240,200,${.5*(1-tot)})`],[1,'rgba(255,200,120,0)']]);
      if(tot>0){glow(c,x,y,R*2.4,[[.38,`rgba(235,240,255,${.55*tot})`],[.6,`rgba(190,210,255,${.18*tot})`],[1,'rgba(160,180,255,0)']]);
        c.save();c.translate(x,y);for(const r of rays){c.rotate(r.a);const g=c.createLinearGradient(R,0,R*r.l,0);g.addColorStop(0,`rgba(230,238,255,${.32*tot})`);g.addColorStop(1,'rgba(200,215,255,0)');
          c.fillStyle=g;c.beginPath();c.moveTo(R*.95,-R*r.w*.5);c.lineTo(R*r.l,0);c.lineTo(R*.95,R*r.w*.5);c.fill();c.rotate(-r.a)}c.restore()}
      c.fillStyle=`rgba(255,248,225,${1-tot*.98})`;c.beginPath();c.arc(x,y,R,0,TAU);c.fill();
      c.globalCompositeOperation='source-over';
      c.fillStyle='#02030a';c.beginPath();c.arc(x+d,y,R*1.02,0,TAU);c.fill();
      if(tot>.6){c.globalCompositeOperation='lighter';for(let i=0;i<4;i++){const an=rnd(-.4,.4)+(i%2?Math.PI:0);
          c.fillStyle=`rgba(255,90,120,${.5*tot})`;c.beginPath();c.arc(x+Math.cos(an)*R,y+Math.sin(an)*R,R*.05,0,TAU);c.fill()}}
      const ring=sm(.86,.95,cover)*(1-sm(.97,.995,cover));
      if(ring>0&&d!==0){c.globalCompositeOperation='lighter';const bx=x-Math.sign(d)*R*.98;
        glow(c,bx,y,R*.9*ring,[[0,`rgba(255,255,255,${ring})`],[.15,`rgba(255,245,220,${.6*ring})`],[1,'rgba(255,230,180,0)']]);
        c.strokeStyle=`rgba(255,255,255,${.6*ring})`;c.lineWidth=1;c.beginPath();c.moveTo(bx-R*.9*ring,y);c.lineTo(bx+R*.9*ring,y);c.moveTo(bx,y-R*.6*ring);c.lineTo(bx,y+R*.6*ring);c.stroke()}
      c.globalCompositeOperation='source-over';c.globalAlpha=1;
      tag(c,tot>.5?'TOÀN PHẦN · VẦNG NHẬT HOA':ring>.3?'NHẪN KIM CƯƠNG':'CHE PHỦ '+Math.round(cover*100)+'%',x-R,y+R*2.2,a)},null,'NHẬT THỰC TOÀN PHẦN')}

  /* ---------- 5 · ☀️ Bão Mặt Trời / CME ---------- */
  function flare(){const th=rnd(-Math.PI*.95,-Math.PI*.15),P=[...Array(120)].map(()=>({a:th+rnd(-.35,.35),v:rnd(1.5,5),s:rnd(.6,2)}));
    add('flare',60*7,function(c){const t=this.t,S=C.sun(),R=S.r,a=fadeIO(t,this.dur,20,90),ex=S.x+Math.cos(th)*R,ey=S.y+Math.sin(th)*R;
      c.globalCompositeOperation='lighter';
      const loop=sm(0,90,t);c.strokeStyle=`rgba(255,150,70,${.7*a})`;c.lineWidth=R*.12;c.lineCap='round';
      c.beginPath();c.arc(S.x+Math.cos(th)*R*1.05,S.y+Math.sin(th)*R*1.05,R*.35*loop,th+Math.PI*.2,th+Math.PI*1.8,true);c.stroke();
      if(t>70&&t<110)glow(c,ex,ey,R*3*(1-sm(70,110,t))+R,[[0,`rgba(255,255,240,${.9})`],[1,'rgba(255,200,120,0)']]);
      if(t>80){const k=t-80;for(const p of P){const d=R+k*p.v*1.6;c.fillStyle=`rgba(255,${150+p.v*20|0},90,${.7*(1-sm(80,this.dur,t))})`;
          c.beginPath();c.arc(S.x+Math.cos(p.a)*d,S.y+Math.sin(p.a)*d,p.s,0,TAU);c.fill()}}
      c.globalCompositeOperation='source-over';tag(c,'BÙNG NỔ LỚP X · PHÓNG KHỐI NHẬT HOA',S.x-160,S.y-R*2.6,a,'255,210,150')},
      function(){if(this.t===85)C.ripple(C.sun().x,C.sun().y,.8);if(this.t===this.dur-30&&!busy('aurora'))setTimeout(aurora,1500)},'BÃO MẶT TRỜI · CME HƯỚNG VỀ TRÁI ĐẤT')}

  /* ---------- 6 · 🌀 Thiên hà xoắn ốc ---------- */
  let GAL=null;
  function galaxyTex(){if(GAL)return GAL;const S=360,cv=document.createElement('canvas');cv.width=cv.height=S;const g=cv.getContext('2d'),m=S/2;
    g.globalCompositeOperation='lighter';
    for(let i=0;i<3200;i++){const arm=i%2,r=Math.pow(Math.random(),.7)*m*.95,a=arm*Math.PI+r*.035+rnd(-.35,.35)*(1-r/m*.5);
      const x=m+Math.cos(a)*r,y=m+Math.sin(a)*r,blue=r>m*.3&&Math.random()<.5;
      g.fillStyle=blue?`rgba(150,190,255,${rnd(.25,.7)})`:`rgba(255,${200+rnd(0,40)|0},170,${rnd(.2,.55)})`;g.fillRect(x,y,rnd(.8,2),rnd(.8,2));
      if(Math.random()<.03){g.fillStyle='rgba(255,120,180,.35)';g.fillRect(x,y,2,2)}}
    const b=g.createRadialGradient(m,m,0,m,m,m*.28);b.addColorStop(0,'rgba(255,245,220,.9)');b.addColorStop(.4,'rgba(255,210,150,.25)');b.addColorStop(1,'rgba(255,200,140,0)');
    g.fillStyle=b;g.fillRect(0,0,S,S);return GAL=cv}
  function galaxy(){const tex=galaxyTex(),L=Math.random()<.5,sz=Math.min(W,H)*rnd(.32,.45),y=rnd(H*.15,H*.55),tilt=rnd(.32,.5),rot0=rnd(0,TAU);
    add('galaxy',60*30,function(c){const t=this.t,a=fadeIO(t,this.dur,180,180),p=t/this.dur,x=L?W*(-.15+p*1.3):W*(1.15-p*1.3);
      c.save();c.globalAlpha=a;c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(-.5);c.scale(1,tilt);c.rotate(rot0+t*.0012);
      c.drawImage(tex,-sz/2,-sz/2,sz,sz);c.restore();
      tag(c,'THIÊN HÀ XOẮN ỐC · CÁCH ~30 TRIỆU NĂM ÁNH SÁNG',x-sz*.3,y-sz*.32,a*.9)},null,'THIÊN HÀ XOẮN ỐC TRÔI QUA')}

  /* ---------- 7 · 🔭 Chuẩn tinh (tia tương đối tính) ---------- */
  function quasar(){const x=rnd(W*.15,W*.85),y=rnd(H*.15,H*.6),ang=rnd(-.5,.5)-Math.PI/2,L=Math.min(W,H)*rnd(.25,.38);
    const knots=[...Array(10)].map(()=>({p:Math.random(),v:rnd(.004,.009),s:rnd(.6,1.4)}));
    add('quasar',60*13,function(c){const t=this.t,a=fadeIO(t,this.dur,60,120),grow=sm(20,160,t);
      c.globalCompositeOperation='lighter';c.save();c.translate(x,y);c.rotate(ang);
      for(const sg of[1,-1]){const ll=L*grow*(sg>0?1:.85);const g=c.createLinearGradient(0,0,0,-sg*ll);
        g.addColorStop(0,`rgba(200,230,255,${.75*a})`);g.addColorStop(.7,`rgba(120,160,255,${.25*a})`);g.addColorStop(1,'rgba(160,110,255,0)');
        c.fillStyle=g;c.beginPath();c.moveTo(-2,0);c.lineTo(-7,-sg*ll);c.lineTo(7,-sg*ll);c.lineTo(2,0);c.fill();
        glow(c,0,-sg*ll,18*grow,[[0,`rgba(200,160,255,${.4*a})`],[1,'rgba(160,110,255,0)']]);
        for(const k of knots){const d=k.p*ll;glow(c,0,-sg*d,5*k.s,[[0,`rgba(255,255,255,${.8*a})`],[1,'rgba(180,210,255,0)']])}}
      c.save();c.scale(1,.28);glow(c,0,0,34,[[0,`rgba(255,250,235,${a})`],[.35,`rgba(255,180,90,${.5*a})`],[1,'rgba(255,120,60,0)']]);c.restore();
      c.restore();c.globalCompositeOperation='source-over';
      tag(c,'QSO · LỖ ĐEN SIÊU NẶNG ~10⁹ M☉',x+20,y+24,a)},
      function(){for(const k of knots){k.p+=k.v;if(k.p>1)k.p=0}},'CHUẨN TINH · TIA PHẢN LỰC TƯƠNG ĐỐI TÍNH')}

  /* ---------- 8 · 🫧 Tinh vân hành tinh ---------- */
  function nebula(){const x=rnd(W*.15,W*.85),y=rnd(H*.15,H*.6),R=Math.min(W,H)*rnd(.08,.12),rot=rnd(0,TAU),sq=rnd(.7,.9);
    const kn=[...Array(70)].map(()=>({a:rnd(0,TAU),r:rnd(.85,1.15),s:rnd(1,3)}));
    add('pneb',60*16,function(c){const t=this.t,a=fadeIO(t,this.dur,120,150),k=.35+.65*sm(0,600,t),r=R*k;
      c.save();c.globalCompositeOperation='lighter';c.translate(x,y);c.rotate(rot);c.scale(1,sq);
      glow(c,0,0,r*1.9,[[.55,'rgba(255,90,90,0)'],[.75,`rgba(255,110,90,${.08*a})`],[1,'rgba(255,90,90,0)']]);
      glow(c,0,0,r*1.25,[[0,`rgba(90,220,230,${.25*a})`],[.55,`rgba(110,230,200,${.32*a})`],[.8,`rgba(255,170,80,${.4*a})`],[.92,`rgba(255,80,80,${.35*a})`],[1,'rgba(255,60,80,0)']]);
      for(const q of kn){c.fillStyle=`rgba(255,${120+q.s*30|0},110,${.35*a})`;c.beginPath();c.arc(Math.cos(q.a)*r*q.r,Math.sin(q.a)*r*q.r,q.s*k,0,TAU);c.fill()}
      c.restore();c.globalCompositeOperation='lighter';glow(c,x,y,7,[[0,`rgba(235,245,255,${a})`],[1,'rgba(180,210,255,0)']]);
      c.globalCompositeOperation='source-over';tag(c,'TINH VÂN HÀNH TINH · LÕI SAO LÙN TRẮNG',x+R*1.2,y-R*.6,a)},null,'TINH VÂN HÀNH TINH')}

  /* ---------- 9 · 〰️ Sóng hấp dẫn (sao neutron hợp nhất) ---------- */
  function merger(){const x=rnd(W*.25,W*.75),y=rnd(H*.2,H*.55),M=300,T=60*11;
    add('gw',T,function(c){const t=this.t,a=fadeIO(t,this.dur,30,120),p=Math.min(1,t/M),r=Math.max(2,46*Math.pow(1-p,.35)),ph=this.ph||0;
      c.globalCompositeOperation='lighter';
      if(t<M){for(const sg of[1,-1]){const bx=x+Math.cos(ph)*r*sg,by=y+Math.sin(ph)*r*.45*sg;glow(c,bx,by,10,[[0,`rgba(220,235,255,${a})`],[1,'rgba(150,190,255,0)']])}
        c.strokeStyle=`rgba(110,231,255,${.2*a})`;c.beginPath();c.ellipse(x,y,r,r*.45,0,0,TAU);c.stroke()}
      else{const k=sm(M,T,t),f=1-k;glow(c,x,y,20+k*150,[[0,`rgba(255,240,210,${f})`],[.3,`rgba(255,150,70,${.45*f})`],[.7,`rgba(200,60,40,${.2*f})`],[1,'rgba(160,40,30,0)']]);
        const jl=Math.min(W,H)*.5*sm(M,M+40,t)*f;c.strokeStyle=`rgba(200,230,255,${.6*f})`;c.lineWidth=2;c.beginPath();c.moveTo(x,y-jl);c.lineTo(x,y+jl);c.stroke()}
      c.globalCompositeOperation='source-over';
      tag(c,t<M?'GW · CHIRP '+Math.round(30+p*p*400)+' Hz':'KILONOVA · TỔNG HỢP VÀNG, BẠCH KIM',x+56,y-30,a,t<M?'150,230,255':'255,210,150')},
      function(){const p=Math.min(1,this.t/M);this.ph=(this.ph||0)+.03+p*p*.5;
        const every=Math.max(4,Math.round(40*(1-p)));if(this.t<M&&this.t%every===0)C.ripple(x,y,.25+p*.6);if(this.t===M){C.ripple(x,y,1.6);C.ripple(x,y,1)}},'SÓNG HẤP DẪN · HAI SAO NEUTRON HỢP NHẤT')}

  /* ---------- 10 · 💍 Vành Einstein (thấu kính hấp dẫn) ---------- */
  function einstein(){const y=rnd(H*.2,H*.55),L=Math.random()<.5,R=Math.min(W,H)*.06,lens={x:-999,y,R:R*4,k:R*1.6};
    add('ering',60*14,function(c){const t=this.t,a=fadeIO(t,this.dur,60,90),p=t/this.dur,x=W*.5+(L?-1:1)*(p-.5)*W*.5,bx=W*.5,al=1-sm(0,W*.12,Math.abs(x-bx));
      lens.x=x;lens.y=y;c.globalCompositeOperation='lighter';
      glow(c,x,y,R*.9,[[0,`rgba(255,230,190,${.55*a})`],[1,'rgba(255,200,150,0)']]);
      for(let i=0;i<5;i++){const ox=Math.cos(i*1.3)*R*.5,oy=Math.sin(i*2.1)*R*.4;glow(c,x+ox,y+oy,R*.25,[[0,`rgba(255,220,170,${.4*a})`],[1,'rgba(255,200,150,0)']])}
      const span=Math.PI*(.25+1.75*al),dir=Math.atan2(0,bx-x);c.lineWidth=2.4;
      for(const sg of[1,-1]){c.strokeStyle=`rgba(140,190,255,${(.35+.45*al)*a})`;c.beginPath();c.arc(x,y,R*1.15,dir+(sg>0?0:Math.PI)-span/2*(sg>0?1:.6),dir+(sg>0?0:Math.PI)+span/2*(sg>0?1:.6));c.stroke()}
      c.globalCompositeOperation='source-over';tag(c,al>.8?'VÀNH EINSTEIN · CĂN THẲNG HOÀN HẢO':'THẤU KÍNH HẤP DẪN · CỤM THIÊN HÀ',x+R*1.5,y-R,a)},
      null,'THẤU KÍNH HẤP DẪN')&&
    C.lens.push(lens);setTimeout(()=>{const i=C.lens.indexOf(lens);if(i>=0)C.lens.splice(i,1)},60*14*16.7+400)}

  /* ---------- 11 · ⚪ Nova trong hệ sao đôi ---------- */
  function binary(){const x=rnd(W*.2,W*.8),y=rnd(H*.15,H*.55),D=Math.min(W,H)*.07,FL=60*8;
    add('binary',60*13,function(c){const t=this.t,a=fadeIO(t,this.dur,60,120),ph=t*.02,wx=x+Math.cos(ph)*D*.35,wy=y+Math.sin(ph)*D*.12,rx=x-Math.cos(ph)*D*.65,ry=y-Math.sin(ph)*D*.22;
      c.globalCompositeOperation='lighter';
      glow(c,rx,ry,D*.5,[[0,`rgba(255,170,120,${.9*a})`],[.5,`rgba(255,90,60,${.4*a})`],[1,'rgba(255,60,40,0)']]);
      c.save();c.translate(wx,wy);c.scale(1,.35);c.strokeStyle=`rgba(170,210,255,${.45*a})`;for(let i=0;i<3;i++){c.lineWidth=2-i*.5;c.beginPath();c.arc(0,0,D*(.14+i*.06),0,TAU);c.stroke()}c.restore();
      c.strokeStyle=`rgba(255,160,110,${.4*a})`;c.lineWidth=2;c.beginPath();c.moveTo(rx,ry);c.quadraticCurveTo((rx+wx)/2,(ry+wy)/2-D*.18,wx,wy);c.stroke();
      const f=t>FL?Math.exp(-(t-FL)/50):0;glow(c,wx,wy,6+f*D*1.4,[[0,`rgba(255,255,255,${a})`],[.3,`rgba(190,220,255,${(.3+.6*f)*a})`],[1,'rgba(150,190,255,0)']]);
      c.globalCompositeOperation='source-over';tag(c,t>FL?'NOVA · ĐỘ SÁNG +10 CẤP':'SAO ĐÔI · DÒNG BỒI TỤ',x+D,y-D*.6,a)},
      function(){if(this.t===FL)C.ripple(x,y,.5)},'SAO ĐÔI · LÙN TRẮNG HÚT VẬT CHẤT')}

  /* ---------- 12 · 🛰️ Vệ tinh lóe sáng ---------- */
  function satellite(){const L=Math.random()<.5,y0=rnd(H*.08,H*.4),y1=y0+rnd(-H*.1,H*.2),T=60*rnd(9,13),fp=rnd(.35,.65);
    add('sat',T,function(c){const t=this.t,p=t/this.dur,x=L?W*(-.05+p*1.1):W*(1.05-p*1.1),y=y0+(y1-y0)*p,f=Math.exp(-Math.pow((p-fp)*18,2));
      c.globalCompositeOperation='lighter';glow(c,x,y,3+f*34,[[0,'rgba(255,255,255,.95)'],[.2,`rgba(220,235,255,${.3+.5*f})`],[1,'rgba(200,220,255,0)']]);
      c.globalCompositeOperation='source-over';tag(c,'SAT · ALT 780 km · '+(f>.3?'LÓE PHẢN XẠ':'QUỸ ĐẠO THẤP'),x+12,y-10,.8*(1-sm(.9,1,p))*sm(0,.05,p))},null,'VỆ TINH ĐI QUA')}

  /* ---------- danh mục ---------- */
  const FX=[
    {ic:'☄️',n:'Mưa sao băng',run:()=>{C.shower(18);alert('MƯA SAO BĂNG')}},
    {ic:'🌠',n:'Sao chổi',run:()=>{C.comet&&C.comet();alert('SAO CHỔI · ĐUÔI ION NGƯỢC MẶT TRỜI')}},
    {ic:'🌌',n:'Cực quang',run:aurora},
    {ic:'💥',n:'Siêu tân tinh',run:supernova},
    {ic:'✳️',n:'Chòm sao',run:constellation},
    {ic:'🌑',n:'Nhật thực',run:eclipse},
    {ic:'☀️',n:'Bão Mặt Trời',run:flare},
    {ic:'🌀',n:'Thiên hà xoắn ốc',run:galaxy},
    {ic:'🔭',n:'Chuẩn tinh',run:quasar},
    {ic:'🫧',n:'Tinh vân hành tinh',run:nebula},
    {ic:'〰️',n:'Sóng hấp dẫn',run:merger},
    {ic:'💍',n:'Vành Einstein',run:einstein},
    {ic:'⚪',n:'Nova sao đôi',run:binary},
    {ic:'🛰️',n:'Vệ tinh lóe sáng',run:satellite}];
  function stopAll(){EV.length=0;try{C.deepStop&&C.deepStop()}catch(e){}}

  C.on('front',(c,s)=>{for(const e of EV){c.save();try{e.draw.call(e,c,s)}catch(er){console.warn(er)}c.restore()}reticle(c,s)});
  C.on('step',s=>{for(const e of EV){e.t++;if(e.step)try{e.step.call(e,s)}catch(er){console.warn(er)}}for(let i=EV.length-1;i>=0;i--)if(EV[i].t>EV[i].dur)EV.splice(i,1)});

  /* ---------- HUD: tâm ngắm ---------- */
  function reticle(c,s){if(RM||COARSE||!s.pin)return;const x=s.px,y=s.py,r=17,a=s.t*.0016;
    c.strokeStyle='rgba(110,231,255,.38)';c.lineWidth=1;
    for(let i=0;i<4;i++){const b=a+i*Math.PI/2;c.beginPath();c.arc(x,y,r,b,b+.9);c.stroke()}
    c.beginPath();c.moveTo(x-r-7,y);c.lineTo(x-r+3,y);c.moveTo(x+r-3,y);c.lineTo(x+r+7,y);c.moveTo(x,y-r-7);c.lineTo(x,y-r+3);c.moveTo(x,y+r-3);c.lineTo(x,y+r+7);c.stroke()}

  /* ---------- HUD: cảnh báo sự kiện ---------- */
  const al=document.createElement('div');al.className='hud-alert';al.setAttribute('aria-live','polite');document.body.appendChild(al);
  let alT=0,typer=0;
  function alert(txt){clearTimeout(alT);clearInterval(typer);const full='▸ PHÁT HIỆN · '+txt;let i=0;al.textContent='';al.classList.add('on');
    typer=setInterval(()=>{al.textContent=full.slice(0,++i);if(i>=full.length)clearInterval(typer)},18);
    alT=setTimeout(()=>al.classList.remove('on'),4200)}

  /* ---------- HUD: dải đo đạc ---------- */
  const tele=document.createElement('div');tele.className='hud-tele';tele.setAttribute('aria-hidden','true');document.body.appendChild(tele);
  let fps=60,lastNow=performance.now(),acc=0,nf=0;
  C.on('step',()=>{const n=performance.now();acc+=n-lastNow;lastNow=n;if(++nf>=30){fps=Math.round(1000/(acc/nf));acc=0;nf=0}});
  const p2=n=>String(n).padStart(2,'0');
  setInterval(()=>{if(document.hidden)return;const s=C.state,d=new Date(),ra=((s.px>0?s.px:W/2)/W)*24,dec=(.5-(s.py>0?s.py:H/2)/H)*180;
    const ev=EV.length?EV[EV.length-1].k.toUpperCase():'—';
    tele.innerHTML=`<b>LF-OS 6</b><i>UTC ${p2(d.getUTCHours())}:${p2(d.getUTCMinutes())}:${p2(d.getUTCSeconds())}</i><i>RA ${p2(ra|0)}h${p2((ra%1)*60|0)}m</i><i>DEC ${dec>=0?'+':'−'}${p2(Math.abs(dec)|0)}°</i><i>${fps} FPS</i><i>EVT ${ev}</i>`},500);

  /* ---------- lịch ngẫu nhiên ---------- */
  const KEY='lf_ui_obs';
  let st={on:true,freq:'mid'};try{st=Object.assign(st,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
  const GAP={low:[45,75],mid:[18,32],high:[7,13]};
  let next=60*7,last=-1;
  C.on('step',s=>{if(s.RM||!st.on)return;if(--next>0)return;const g=GAP[st.freq]||GAP.mid;next=60*rnd(g[0],g[1]);
    if(EV.length>=2)return;const pool=FX.map((f,i)=>i).filter(i=>i!==last);last=pool[(Math.random()*pool.length)|0];FX[last].run()});

  /* ---------- bảng điều khiển ---------- */
  const el=document.createElement('div');el.className='obs';
  el.innerHTML=`<button type="button" class="obs-fab" aria-expanded="false" title="Đài quan sát"><i class="sweep"></i><span>🔭</span><i class="dot"></i></button>
   <div class="obs-panel" role="dialog" aria-label="Đài quan sát">
    <div class="obs-head"><b>ĐÀI QUAN SÁT<small>OBSERVATORY · ${FX.length} HIỆN TƯỢNG</small></b>
     <label class="obs-sw"><input type="checkbox" ${st.on?'checked':''}><span></span><em>Tự động</em></label></div>
    <div class="obs-freq"><small>TẦN SUẤT</small>${[['low','Ít'],['mid','Vừa'],['high','Nhiều']].map(([k,n])=>`<button type="button" data-f="${k}" class="${st.freq===k?'on':''}">${n}</button>`).join('')}</div>
    <div class="obs-grid">${FX.map((f,i)=>`<button type="button" data-i="${i}" title="${f.n}"><code>EVT-${p2(i+1)}</code><span>${f.ic}</span><small>${f.n}</small></button>`).join('')}</div>
    <div class="obs-foot"><button type="button" class="stop">■ Dừng tất cả</button><button type="button" class="rand">◆ Ngẫu nhiên 1</button></div>
   </div>`;
  document.body.appendChild(el);
  const fab=el.querySelector('.obs-fab'),sw=el.querySelector('.obs-sw input');
  const sync=()=>{el.classList.toggle('auto',st.on);fab.title=st.on?'Đài quan sát · tự động BẬT':'Đài quan sát · tự động TẮT'};sync();
  fab.onclick=()=>{const o=el.classList.toggle('open');fab.setAttribute('aria-expanded',o)};
  sw.onchange=()=>{st.on=sw.checked;save();sync();if(st.on)next=60*2};
  el.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{st.freq=b.dataset.f;save();el.querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b));next=Math.min(next,60*3)});
  el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{if(RM)return;FX[+b.dataset.i].run()});
  el.querySelector('.stop').onclick=stopAll;
  el.querySelector('.rand').onclick=()=>{if(!RM){last=(Math.random()*FX.length)|0;FX[last].run()}};
  document.addEventListener('keydown',e=>{if(e.key==='Escape')el.classList.remove('open')});
  document.addEventListener('pointerdown',e=>{if(!el.contains(e.target))el.classList.remove('open')});
  if(RM){st.on=false;sync()}
  try{if(!sessionStorage.getItem('lf_boot')){sessionStorage.setItem('lf_boot','1');setTimeout(()=>alert('LF-OS ONLINE · ĐÀI QUAN SÁT SẴN SÀNG'),700)}}catch(e){}
  Object.assign(C,{fxList:FX,fxStop:stopAll,fxAuto:v=>{st.on=!!v;sw.checked=st.on;save();sync()}});
})();
