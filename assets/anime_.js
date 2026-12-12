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
