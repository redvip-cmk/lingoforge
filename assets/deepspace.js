/* =====================================================================
   LingoForge · DEEP SPACE  (nạp SAU cosmos.js)
   Thiên thể cố định: hố đen (đĩa bồi tụ + thấu kính hấp dẫn), sao neutron/
   pulsar (chùm tia quay), sao khổng lồ đỏ, sao lùn nâu, sao chổi.
   Sự kiện: mưa sao băng · đĩa bay người ngoài hành tinh (chiếu tia hút) ·
   đại chiến phi đội không gian · robot khổng lồ đại chiến kaiju.
   Tất cả hình vẽ bằng code, phong cách tự thiết kế (không dùng tài sản có bản quyền).
   Bảng điều khiển góc trái dưới: bấm để gọi sự kiện, chế độ Đầy đủ / Yên tĩnh.
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||C.deep)return;C.deep=true;
  const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const KEY='lingoforge_fx';let MODE=localStorage.getItem(KEY)||'full';
  let W=innerWidth,H=innerHeight;
  const par=(x,y,d,s)=>[x-s.mx*W*d,y-s.my*H*d-s.scroll*d*.6];

  /* ===================== 1. HỐ ĐEN ===================== */
  const BH={parts:[],R:0,x:0,y:0,spin:1};
  const lensBH={x:0,y:0,R:0,k:0};C.lens.push(lensBH);
  function initBH(){BH.R=Math.max(14,Math.min(W,H)*.032);BH.parts=[];
    for(let i=0;i<(W<760?260:520);i++){const r=BH.R*rnd(1.6,4.6);BH.parts.push({a:Math.random()*TAU,r,v:.9/Math.sqrt(r/BH.R),s:rnd(.6,1.8),h:Math.random()})}}
  function drawBH(c,s){
    const[x,y]=par(W<760?W*.16:W*.11,W<760?H*.2:H*.3,.03,s);BH.x=x;BH.y=y;const R=BH.R;
    lensBH.x=x;lensBH.y=y;lensBH.R=R*6;lensBH.k=R*2.2;
    const near=s.pin?smooth(320,60,Math.hypot(s.px-x,s.py-y)):0;BH.spin=1+near*2.5;
    // quầng
    let g=c.createRadialGradient(x,y,R,x,y,R*7);g.addColorStop(0,'rgba(255,150,60,.16)');g.addColorStop(.4,'rgba(140,60,200,.07)');g.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,R*7,0,TAU);c.fill();
    const tilt=.26,rot=-.35;
    const drawDisk=(back)=>{c.save();c.translate(x,y);c.rotate(rot);c.globalCompositeOperation='lighter';
      for(const p of BH.parts){const sa=Math.sin(p.a);if(back?sa>0:sa<=0)continue;
        const px=Math.cos(p.a)*p.r,py=sa*p.r*tilt,dop=.55+.45*Math.cos(p.a+1.6), heat=1-(p.r/R-1.6)/3;
        const col=heat>.7?`rgba(255,240,220,${.55*dop})`:heat>.4?`rgba(255,180,90,${.5*dop})`:`rgba(255,110,60,${.38*dop})`;
        c.fillStyle=col;c.fillRect(px,py,p.s*(1+dop),p.s*.7)}
      // phần đĩa bị bẻ cong vòng qua phía trên (ảnh hấp dẫn)
      if(back){c.strokeStyle='rgba(255,190,110,.35)';c.lineWidth=R*.35;c.beginPath();c.ellipse(0,-R*.15,R*1.55,R*1.25,0,Math.PI*1.05,Math.PI*1.95);c.stroke()}
      c.restore()};
    drawDisk(true);
    // vòng photon + chân trời sự kiện
    c.strokeStyle='rgba(255,220,170,.75)';c.lineWidth=1.6;c.beginPath();c.arc(x,y,R*1.08,0,TAU);c.stroke();
    g=c.createRadialGradient(x,y,R*.6,x,y,R*1.05);g.addColorStop(0,'#000');g.addColorStop(1,'#000');c.fillStyle='#000';c.beginPath();c.arc(x,y,R,0,TAU);c.fill();
    drawDisk(false);
    if(near>.05){c.font='700 11px system-ui,Segoe UI,sans-serif';c.fillStyle=`rgba(255,210,160,${near})`;c.textAlign='center';c.fillText('Hố đen · chân trời sự kiện',x,y-R*3.4)}
  }
  function stepBH(){for(const p of BH.parts){p.a+=.012*p.v*BH.spin;if(Math.random()<.0008*BH.spin)p.r=Math.max(BH.R*1.5,p.r-BH.R*.4);if(p.r<BH.R*1.55)p.r=BH.R*rnd(3.5,4.6)}}

  /* ===================== 2. PULSAR ===================== */
  const PS={a:0,sp:1};
  function drawPulsar(c,s){
    const[x,y]=par(W*.47,H*.13,.02,s);const near=s.pin?smooth(260,40,Math.hypot(s.px-x,s.py-y)):0;PS.sp=1+near*5;
    const flash=Math.pow(Math.max(0,Math.cos(PS.a*2)),24);
    c.globalCompositeOperation='lighter';
    for(const k of[0,Math.PI]){const a=PS.a+k;c.save();c.translate(x,y);c.rotate(a);
      const L=Math.min(W,H)*(.22+near*.1);const g=c.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(170,210,255,.55)');g.addColorStop(1,'rgba(120,160,255,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.lineTo(L,-L*.07);c.lineTo(L,L*.07);c.closePath();c.fill();c.restore()}
    let g=c.createRadialGradient(x,y,0,x,y,22+flash*30);g.addColorStop(0,`rgba(220,240,255,${.9})`);g.addColorStop(.2,`rgba(150,200,255,${.35+flash*.4})`);g.addColorStop(1,'rgba(120,160,255,0)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,22+flash*30,0,TAU);c.fill();
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,2.2,0,TAU);c.fill();
    c.globalCompositeOperation='source-over';
    if(near>.05){c.font='700 11px system-ui,Segoe UI,sans-serif';c.fillStyle=`rgba(190,220,255,${near})`;c.textAlign='center';c.fillText('Sao neutron (pulsar)',x,y-26)}
  }

  /* ===================== 3. KHỔNG LỒ ĐỎ + SAO LÙN NÂU ===================== */
  const RG={cv:document.createElement('canvas'),rot:0,ready:false,R:0};
  function drawRG(c,s){
    const R=Math.round(Math.min(W,H)*(W<760?.16:.13));if(R!==RG.R){RG.R=R;RG.ready=false}
    const[x,y]=par(W*.985,H*.04,.012,s);
    let g=c.createRadialGradient(x,y,R*.9,x,y,R*2.4);g.addColorStop(0,'rgba(255,90,40,.25)');g.addColorStop(.5,'rgba(180,40,30,.08)');g.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,R*2.4,0,TAU);c.fill();
    if(!RG.ready||s.frame%10===0){const rr=Math.min(R,s.LOWQ?60:90);C.renderSphere(RG.cv,'Khổng Lồ Đỏ',rr,RG.rot,[0,0,1],0,true);RG.ready=true}
    c.globalAlpha=.95;c.drawImage(RG.cv,x-R-1,y-R-1,R*2+2,R*2+2);c.globalAlpha=1;
    // sao lùn nâu (gần như tắt) + sao lùn đỏ
    const[bx,by]=par(W*.3,H*.09,.015,s);g=c.createRadialGradient(bx-2,by-2,0,bx,by,7);g.addColorStop(0,'#7a3a2a');g.addColorStop(1,'#1a0806');
    c.fillStyle=g;c.beginPath();c.arc(bx,by,6,0,TAU);c.fill();c.strokeStyle='rgba(160,60,40,.35)';c.lineWidth=1;c.stroke();
    const[dx,dy]=par(W*.62,H*.36,.018,s);g=c.createRadialGradient(dx,dy,0,dx,dy,14);g.addColorStop(0,'rgba(255,140,110,.95)');g.addColorStop(.25,'rgba(255,70,50,.5)');g.addColorStop(1,'rgba(255,40,30,0)');
    c.fillStyle=g;c.beginPath();c.arc(dx,dy,14,0,TAU);c.fill();
  }

  /* ===================== 4. SAO CHỔI ===================== */
  let comet=null;
  function spawnComet(){const L=Math.random()<.5;comet={x:L?-80:W+80,y:rnd(H*.05,H*.45),vx:(L?1:-1)*rnd(1.2,2),vy:rnd(.1,.5),t:0}}
  function drawComet(c){if(!comet)return;const{x,y,vx,vy}=comet;const n=Math.hypot(vx,vy),ux=-vx/n,uy=-vy/n;
    c.globalCompositeOperation='lighter';
    for(let i=0;i<3;i++){const L=[150,110,70][i],w=[10,6,3][i];const g=c.createLinearGradient(x,y,x+ux*L,y+uy*L);
      g.addColorStop(0,['rgba(150,220,255,.35)','rgba(200,240,255,.45)','rgba(255,255,255,.7)'][i]);g.addColorStop(1,'rgba(150,220,255,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(x-uy*w*.3,y+ux*w*.3);c.lineTo(x+ux*L-uy*w,y+uy*L+ux*w);c.lineTo(x+ux*L+uy*w,y+uy*L-ux*w);c.lineTo(x+uy*w*.3,y-ux*w*.3);c.fill()}
    c.fillStyle='#fff';c.beginPath();c.arc(x,y,2.4,0,TAU);c.fill();c.globalCompositeOperation='source-over'}
  function stepComet(){if(!comet)return;comet.x+=comet.vx;comet.y+=comet.vy;if(comet.x<-200||comet.x>W+200)comet=null}

  /* ===================== 5. ĐĨA BAY ===================== */
  let ufo=null;
  function spawnUFO(){const L=Math.random()<.5;ufo={x:L?-60:W+60,y:rnd(H*.15,H*.4),vx:L?2.2:-2.2,t:0,beam:0,state:'fly',life:0,hue:0}}
  function drawUFO(c,s){if(!ufo)return;const u=ufo,x=u.x,y=u.y+Math.sin(u.t*.05)*6,sc=W<760?.75:1,tilt=clamp(u.vx*.06,-.25,.25);
    // tia hút
    if(u.beam>.02&&s.pin){const ty=Math.max(y+40,s.py),bw=(ty-y)*.35;const g=c.createLinearGradient(x,y,x,ty);
      g.addColorStop(0,`rgba(140,255,170,${.45*u.beam})`);g.addColorStop(1,`rgba(140,255,170,${.04*u.beam})`);
      c.fillStyle=g;c.beginPath();c.moveTo(x-14*sc,y+8);c.lineTo(x+14*sc,y+8);c.lineTo(s.px+bw,ty);c.lineTo(s.px-bw,ty);c.closePath();c.fill();
      c.strokeStyle=`rgba(180,255,200,${.25*u.beam})`;for(let i=0;i<4;i++){const k=((u.t*.03+i/4)%1);c.beginPath();c.ellipse(x+(s.px-x)*k,y+(ty-y)*k,14*sc+bw*k,4+bw*k*.2,0,0,TAU);c.stroke()}}
    c.save();c.translate(x,y);c.rotate(tilt);c.scale(sc,sc);
    // vòm + người ngoài hành tinh
    let g=c.createRadialGradient(-4,-14,2,0,-8,18);g.addColorStop(0,'rgba(220,255,255,.9)');g.addColorStop(1,'rgba(110,200,255,.25)');
    c.fillStyle=g;c.beginPath();c.ellipse(0,-8,16,15,0,Math.PI,0);c.fill();
    c.fillStyle='#7dff8a';c.beginPath();c.ellipse(0,-12,6,7.5,0,0,TAU);c.fill();c.fillRect(-3,-6,6,6);
    c.fillStyle='#071';c.beginPath();c.ellipse(-2.6,-12.5,2.2,3.2,-.4,0,TAU);c.fill();c.beginPath();c.ellipse(2.6,-12.5,2.2,3.2,.4,0,TAU);c.fill();
    c.strokeStyle='#7dff8a';c.lineWidth=1;c.beginPath();c.moveTo(-3,-19);c.lineTo(-5,-24);c.moveTo(3,-19);c.lineTo(5,-24);c.stroke();
    c.fillStyle='#ff5';c.beginPath();c.arc(-5,-24,1.3,0,TAU);c.arc(5,-24,1.3,0,TAU);c.fill();
    // thân đĩa
    g=c.createLinearGradient(0,-8,0,10);g.addColorStop(0,'#e8eef8');g.addColorStop(.45,'#8d98ad');g.addColorStop(1,'#3a4256');
    c.fillStyle=g;c.beginPath();c.ellipse(0,0,40,10,0,0,TAU);c.fill();
    c.fillStyle='#2a3042';c.beginPath();c.ellipse(0,5,22,5,0,0,TAU);c.fill();
    for(let i=0;i<8;i++){const a=i/8*TAU+u.t*.08,lx=Math.cos(a)*32,ly=Math.sin(a)*5+1;if(Math.sin(a)<-.2)continue;
      c.fillStyle=`hsl(${(u.hue+i*45)%360},100%,65%)`;c.shadowColor=c.fillStyle;c.shadowBlur=8;c.beginPath();c.arc(lx,ly,2,0,TAU);c.fill()}
    c.shadowBlur=0;c.restore()}
  function stepUFO(s){if(!ufo)return;const u=ufo;u.t++;u.hue+=3;u.life++;
    const near=s.pin&&Math.abs(s.px-u.x)<300&&s.py>u.y;
    if(u.state==='fly'){u.x+=u.vx;if(near&&u.life>60)u.state='hover';if(u.x<-120||u.x>W+120)ufo=null}
    else if(u.state==='hover'){u.x+=((s.px)-u.x)*.03;u.y+=((Math.max(H*.08,s.py-200))-u.y)*.02;u.beam=Math.min(1,u.beam+.03);
      if(u.life>60*9||!s.pin){u.state='leave';u.vx=(u.x<W/2?-1:1)*7}
      if(u.beam>.5&&Math.random()<.35)C.burst(s.px+rnd(-20,20),s.py+rnd(-5,5),'#9effb4',1)}
    else{u.beam=Math.max(0,u.beam-.05);u.x+=u.vx;u.y-=1.5;u.vx*=1.04;if(u.x<-200||u.x>W+200)ufo=null}}
  function hitUFO(x,y){if(ufo&&Math.hypot(x-ufo.x,y-ufo.y)<45){C.burst(ufo.x,ufo.y,'#7dff8a',40);ufo.state='leave';ufo.vx=(Math.random()<.5?-1:1)*9;return true}}

  /* ===================== 6. ĐẠI CHIẾN PHI ĐỘI ===================== */
  let war=null;
  function spawnWar(){const dir=Math.random()<.5?1:-1,sx=dir>0?-140:W+140,by=rnd(H*.18,H*.45);
    const ships=[];
    for(let i=0;i<3;i++)ships.push({side:'x',x:sx-dir*i*70,y:by+rnd(-60,60),ph:Math.random()*6,vx:dir*rnd(3.6,4.2),hp:2});
    for(let i=0;i<3;i++)ships.push({side:'t',x:sx-dir*(260+i*60),y:by+rnd(-70,70),ph:Math.random()*6,vx:dir*rnd(3.9,4.5),hp:1});
    war={dir,ships,shots:[],boom:[],t:0,cap:{x:dir>0?-W*.5:W*1.5,y:rnd(H*.08,H*.18),vx:dir*.9}}}
  function xWing(c,s){ // tiêm kích cánh chữ X (tự thiết kế)
    c.fillStyle='#d9dee8';c.fillRect(-s*1.1,-s*.12,s*2.2,s*.24);
    c.beginPath();c.moveTo(s*1.1,-s*.12);c.lineTo(s*1.6,0);c.lineTo(s*1.1,s*.12);c.fill();
    c.fillStyle='#c33';c.fillRect(-s*.2,-s*.12,s*.25,s*.24);
    c.fillStyle='#9aa3b5';[[-1],[1]].forEach(([k])=>{c.beginPath();c.moveTo(-s*.9,0);c.lineTo(-s*.2,0);c.lineTo(-s*.5,k*s*.95);c.lineTo(-s*1.05,k*s*.95);c.fill();
      c.fillStyle='#c33';c.fillRect(-s*.95,k*s*.95-(k>0?s*.1:0),s*.45,s*.1);c.fillStyle='#bfc6d4';c.fillRect(-s*.6,k*s*.95-s*.04,s*1.2,s*.08);c.fillStyle='#9aa3b5'});
    c.fillStyle='#4af';c.fillRect(-s*.15,-s*.08,s*.25,s*.16);
    c.globalCompositeOperation='lighter';c.fillStyle='rgba(255,140,80,.9)';c.beginPath();c.arc(-s*1.15,0,s*.16,0,TAU);c.fill();c.globalCompositeOperation='source-over'}
  function tFighter(c,s){ // tiêm kích cánh lục giác (tự thiết kế)
    c.fillStyle='#596273';c.fillRect(-s*.75,-s*.06,s*1.5,s*.12);
    for(const k of[-1,1]){c.save();c.translate(k*s*.75,0);c.fillStyle='#2b313d';c.beginPath();
      for(let i=0;i<6;i++){const a=i/6*TAU+Math.PI/6;c.lineTo(Math.cos(a)*s*.22,Math.sin(a)*s*.95)}c.closePath();c.fill();
      c.strokeStyle='#7a8496';c.lineWidth=1;c.stroke();c.beginPath();c.moveTo(0,-s*.9);c.lineTo(0,s*.9);c.stroke();c.restore()}
    const g=c.createRadialGradient(-s*.1,-s*.1,1,0,0,s*.38);g.addColorStop(0,'#c3cad6');g.addColorStop(1,'#596273');
    c.fillStyle=g;c.beginPath();c.arc(0,0,s*.36,0,TAU);c.fill();
    c.fillStyle='#111a';c.beginPath();c.arc(0,0,s*.2,0,TAU);c.fill();c.strokeStyle='#8fa0b8';c.beginPath();c.moveTo(-s*.2,0);c.lineTo(s*.2,0);c.moveTo(0,-s*.2);c.lineTo(0,s*.2);c.stroke()}
  function capital(c,s){ // chiến hạm hình nêm
    c.fillStyle='#8a93a5';c.beginPath();c.moveTo(s*2,0);c.lineTo(-s*1.4,-s*.55);c.lineTo(-s*1.4,s*.35);c.closePath();c.fill();
    c.fillStyle='#6b7486';c.beginPath();c.moveTo(s*2,0);c.lineTo(-s*1.4,s*.35);c.lineTo(-s*1.4,s*.12);c.closePath();c.fill();
    c.fillStyle='#a2abbc';c.fillRect(-s*1.05,-s*.85,s*.5,s*.32);c.fillRect(-s*1.18,-s*.95,s*.76,s*.1);
    c.strokeStyle='#5d6576';c.lineWidth=1;for(let i=0;i<9;i++){c.beginPath();c.moveTo(s*(1.6-i*.33),-s*(.06+i*.055));c.lineTo(s*(1.6-i*.33),s*(.04+i*.035));c.stroke()}
    c.globalCompositeOperation='lighter';for(const yy of[-.3,0,.2]){c.fillStyle='rgba(120,170,255,.8)';c.beginPath();c.arc(-s*1.42,s*yy,s*.07,0,TAU);c.fill()}c.globalCompositeOperation='source-over'}
  function drawWar(c){if(!war)return;const sc=W<760?.6:1;
    const cp=war.cap;c.save();c.translate(cp.x,cp.y);if(war.dir<0)c.scale(-1,1);c.globalAlpha=.8;capital(c,60*sc);c.restore();
    for(const sh of war.shots){c.globalCompositeOperation='lighter';c.strokeStyle=sh.c;c.lineWidth=2.4;c.shadowColor=sh.c;c.shadowBlur=10;
      c.beginPath();c.moveTo(sh.x,sh.y);c.lineTo(sh.x-sh.vx*2.4,sh.y-sh.vy*2.4);c.stroke();c.shadowBlur=0;c.globalCompositeOperation='source-over'}
    for(const s of war.ships){if(s.hp<=0)continue;c.save();c.translate(s.x,s.y);if(war.dir<0)c.scale(-1,1);c.rotate(Math.cos(s.ph+war.t*.05)*.12);
      (s.side==='x'?xWing:tFighter)(c,18*sc);c.restore()}
    for(const b of war.boom){const k=b.t/40;c.globalCompositeOperation='lighter';const g=c.createRadialGradient(b.x,b.y,0,b.x,b.y,8+k*46);
      g.addColorStop(0,`rgba(255,255,220,${1-k})`);g.addColorStop(.3,`rgba(255,170,60,${.8*(1-k)})`);g.addColorStop(1,'rgba(255,60,20,0)');
      c.fillStyle=g;c.beginPath();c.arc(b.x,b.y,8+k*46,0,TAU);c.fill();c.strokeStyle=`rgba(255,220,160,${.6*(1-k)})`;c.lineWidth=2;c.beginPath();c.arc(b.x,b.y,k*70,0,TAU);c.stroke();c.globalCompositeOperation='source-over'}}
  function stepWar(){if(!war)return;const w=war;w.t++;w.cap.x+=w.cap.vx;
    for(const s of w.ships){if(s.hp<=0)continue;s.x+=s.vx;s.y+=Math.sin(s.ph+w.t*.04)*1.6;
      if(Math.random()<.035){const tg=w.ships.filter(o=>o.side!==s.side&&o.hp>0);
        // tiêm kích X bắn ngược ra sau về phía kẻ đuổi, cánh lục giác bắn về phía trước
        const fwd=s.side==='t'?1:-1;if(s.side==='x'&&Math.random()<.6)continue;
        const tgt=tg.sort((a,b)=>Math.abs(a.x-s.x)-Math.abs(b.x-s.x))[0];
        const vx=w.dir*fwd*14,vy=tgt?clamp((tgt.y-s.y)/Math.max(10,Math.abs(tgt.x-s.x))*14,-5,5):0;
        w.shots.push({x:s.x+w.dir*fwd*20,y:s.y,vx,vy,c:s.side==='x'?'#ff4a4a':'#4dff6a',from:s.side,l:60})}}
    for(const sh of w.shots){sh.x+=sh.vx;sh.y+=sh.vy;sh.l--;
      for(const s of w.ships){if(s.hp>0&&s.side!==sh.from&&Math.hypot(s.x-sh.x,s.y-sh.y)<16){sh.l=0;if(Math.random()<.45){s.hp--;if(s.hp<=0){w.boom.push({x:s.x,y:s.y,t:0});C.burst(s.x,s.y,'#ffb347',26)}}}}}
    w.shots=w.shots.filter(s=>s.l>0);for(const b of w.boom)b.t++;w.boom=w.boom.filter(b=>b.t<40);
    if(w.t>60*16)war=null}

  /* ===================== 7. ROBOT KHỔNG LỒ vs KAIJU ===================== */
  let kj=null;
  function spawnKaiju(){kj={t:0,dur:60*17,shake:0,fx:[],fists:[],cool:0,hit:0}}
  function seg(c,x1,y1,x2,y2,w){c.lineWidth=w;c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
  function drawMech(c,x,g,S,ph,punch,fire){ // robot chiến đấu (tự thiết kế)
    const sil='#0d1430',rim='#3b5aa8';c.lineCap='round';c.strokeStyle=sil;c.fillStyle=sil;
    const hip=g-S*.45,sh=g-S*.8,step=Math.sin(ph)*S*.05;
    // chân
    seg(c,x-S*.06,hip,x-S*.1+step,g-S*.22,S*.08);seg(c,x-S*.1+step,g-S*.22,x-S*.08+step,g,S*.075);
    seg(c,x+S*.06,hip,x+S*.1-step,g-S*.22,S*.08);seg(c,x+S*.1-step,g-S*.22,x+S*.12-step,g,S*.075);
    c.fillRect(x-S*.16+step,g-S*.03,S*.14,S*.03);c.fillRect(x+S*.04-step,g-S*.03,S*.14,S*.03);
    // thân
    c.beginPath();c.moveTo(x-S*.17,sh);c.lineTo(x+S*.17,sh);c.lineTo(x+S*.1,hip);c.lineTo(x-S*.1,hip);c.closePath();c.fill();
    c.fillRect(x-S*.24,sh-S*.04,S*.48,S*.08);
    // đầu + kính
    c.fillRect(x-S*.05,sh-S*.13,S*.1,S*.1);c.fillStyle='#ffd166';c.shadowColor='#ffd166';c.shadowBlur=12;c.fillRect(x-S*.04+S*.01,sh-S*.1,S*.08,S*.02);c.shadowBlur=0;
    // lò phản ứng ngực
    const pulse=.7+.3*Math.sin(ph*3)+fire;c.fillStyle=`rgba(110,210,255,${clamp(pulse,0,1)})`;c.shadowColor='#6ee7ff';c.shadowBlur=20+fire*30;
    c.beginPath();c.arc(x,sh+S*.09,S*.035*(1+fire*.6),0,TAU);c.fill();c.shadowBlur=0;
    // tay (tay phải đấm về phía kaiju)
    c.strokeStyle=sil;seg(c,x-S*.22,sh,x-S*.27,sh+S*.18,S*.07);seg(c,x-S*.27,sh+S*.18,x-S*.22,sh+S*.32,S*.075);
    const ex=x+S*.22+punch*S*.18,ey=sh+S*.1-punch*S*.04;seg(c,x+S*.22,sh,ex,ey,S*.07);
    const fx=ex+S*.08+punch*S*.22,fy=ey+S*.06-punch*S*.1;seg(c,ex,ey,fx,fy,S*.075);c.fillRect(fx-S*.04,fy-S*.04,S*.08,S*.08);
    // viền sáng
    c.strokeStyle=rim;c.lineWidth=1.2;c.globalAlpha=.6;c.beginPath();c.moveTo(x-S*.24,sh-S*.04);c.lineTo(x-S*.17,sh);c.lineTo(x-S*.1,hip);c.stroke();c.globalAlpha=1;
    return{fx,fy,cx:x,cy:sh+S*.09}}
  function drawKaijuBody(c,x,g,S,ph,hurt,roar){ // kaiju (tự thiết kế)
    const sil='#160d26',glow=`rgba(90,240,255,${.55+.45*Math.sin(ph*2)})`;c.fillStyle=sil;c.strokeStyle=sil;c.lineCap='round';
    const bob=Math.sin(ph)*S*.015,rx=hurt*S*.08;x+=rx;
    // đuôi
    c.lineWidth=S*.09;c.beginPath();c.moveTo(x+S*.15,g-S*.25);c.quadraticCurveTo(x+S*.45,g-S*.05,x+S*.62,g-S*.08+Math.sin(ph*1.5)*S*.04);c.stroke();
    c.lineWidth=S*.04;c.beginPath();c.moveTo(x+S*.55,g-S*.07);c.lineTo(x+S*.72,g-S*.1+Math.sin(ph*1.5)*S*.05);c.stroke();
    // chân
    c.lineWidth=S*.12;seg(c,x-S*.05,g-S*.25,x-S*.1,g-S*.02,S*.12);seg(c,x+S*.12,g-S*.25,x+S*.14,g-S*.02,S*.12);
    // thân
    c.beginPath();c.ellipse(x+S*.03,g-S*.42+bob,S*.2,S*.25,-.25,0,TAU);c.fill();
    // đầu + hàm
    const hx=x-S*.18,hy=g-S*.62+bob-roar*S*.03;c.beginPath();c.ellipse(hx,hy,S*.13,S*.08,-.3+roar*-.2,0,TAU);c.fill();
    c.beginPath();c.moveTo(hx-S*.02,hy+S*.02);c.lineTo(hx-S*.2,hy+S*.03+roar*S*.06);c.lineTo(hx-S*.02,hy+S*.07+roar*S*.05);c.fill();
    c.beginPath();c.moveTo(hx,hy-S*.03);c.lineTo(hx-S*.21,hy-S*.01);c.lineTo(hx,hy+S*.03);c.fill();
    // mắt
    c.fillStyle='#ff3b3b';c.shadowColor='#ff3b3b';c.shadowBlur=10;c.beginPath();c.arc(hx-S*.06,hy-S*.02,S*.012,0,TAU);c.fill();c.shadowBlur=0;
    // tay
    c.strokeStyle=sil;seg(c,x-S*.1,g-S*.5+bob,x-S*.26,g-S*.42,S*.06);seg(c,x-S*.26,g-S*.42,x-S*.3,g-S*.32,S*.05);
    // gai lưng phát sáng
    c.fillStyle=glow;c.shadowColor='#5af0ff';c.shadowBlur=14;
    for(let i=0;i<7;i++){const k=i/6,bx=x-S*.12+k*S*.4,by=g-S*.66+k*S*.32+bob;const h=S*(.09-k*.04);
      c.beginPath();c.moveTo(bx-S*.025,by);c.lineTo(bx+S*.01,by-h);c.lineTo(bx+S*.035,by+S*.01);c.fill()}
    c.shadowBlur=0;
    return{mx:hx-S*.2,my:hy+S*.03,x}}
  function drawKaiju(c,s){if(!kj)return;const T=kj.t/kj.dur,wide=W>=1100,S=wide?Math.min(H*.56,W*.2):Math.min(H*.36,W*.32),fade=smooth(0,.06,T)*(1-smooth(.92,1,T));
    const sh=kj.shake>0?rnd(-1,1)*kj.shake:0;c.globalAlpha=fade;c.translate(sh,sh*.5);
    // đường chân trời mặt trăng
    let gr=c.createLinearGradient(0,H-S*.25,0,H);gr.addColorStop(0,'rgba(40,50,110,0)');gr.addColorStop(1,'rgba(40,50,110,.35)');c.fillStyle=gr;c.fillRect(0,H-S*.25,W,S*.25);
    c.fillStyle='#0a0f24';c.beginPath();c.moveTo(0,H);c.lineTo(0,H-S*.04);c.quadraticCurveTo(W*.5,H-S*.12,W,H-S*.04);c.lineTo(W,H);c.fill();
    c.strokeStyle='rgba(120,160,255,.35)';c.lineWidth=1.2;c.beginPath();c.moveTo(0,H-S*.04);c.quadraticCurveTo(W*.5,H-S*.12,W,H-S*.04);c.stroke();
    const meet=smooth(.04,.2,T);let mx,kx;
    if(wide){mx=W*.02+meet*W*.06;kx=W*.98-meet*W*.06}   // màn rộng: đứng hai mép, đánh tầm xa
    else{const base=W*.5,gap=S*.5;mx=base-gap*1.6+meet*gap*.75;kx=base+gap*1.6-meet*gap*.75}
    const ph=kj.t*.08;
    const pc=T>.24&&T<.5?Math.max(0,Math.sin((T-.24)*60)):0;            // đấm / phóng nắm đấm tên lửa
    const roar=T>.5&&T<.66?smooth(.5,.54,T):0;                           // kaiju gầm + phun tia
    const fire=T>.68&&T<.8?smooth(.68,.72,T):0;                          // robot bắn plasma
    const hurt=(!wide&&pc>.85?1:0)+(T>.72&&T<.82?smooth(.72,.74,T)*2:0)+(kj.hit>0?1:0);
    const gy=H-S*.07;
    c.shadowColor='#3b5aa8';c.shadowBlur=18;
    const M=drawMech(c,mx,gy,S,ph*(meet<1?1:.3),wide?Math.min(pc,.5):pc,fire);
    c.shadowColor='#7b3bd8';
    const K=drawKaijuBody(c,kx,gy,S,ph,hurt*.6,roar);c.shadowBlur=0;
    c.globalCompositeOperation='lighter';
    // nắm đấm tên lửa (màn rộng)
    if(wide&&pc>.9&&!kj.cool){kj.fists.push({x:M.fx,y:M.fy,tx:K.x-S*.05,ty:gy-S*.45,k:0});kj.cool=40}
    for(const f of kj.fists){const x=f.x+(f.tx-f.x)*f.k,y=f.y+(f.ty-f.y)*f.k-Math.sin(f.k*Math.PI)*S*.15;
      c.fillStyle='#1a2448';c.fillRect(x-S*.035,y-S*.035,S*.07,S*.07);
      const g=c.createLinearGradient(x,y,x-(f.tx-f.x)*.08,y);g.addColorStop(0,'rgba(255,200,90,.95)');g.addColorStop(1,'rgba(255,90,30,0)');
      c.strokeStyle=g;c.lineWidth=S*.04;c.beginPath();c.moveTo(x-S*.035,y);c.lineTo(x-(f.tx-f.x)*.08,y);c.stroke();
      if(f.k>=1&&!f.done){f.done=1;kj.fx.push({x:f.tx,y:f.ty,t:0});kj.shake=8;kj.hit=12}}
    if(roar>0){const g=c.createLinearGradient(K.mx,K.my,M.cx,M.cy);g.addColorStop(0,'rgba(120,250,255,.95)');g.addColorStop(1,'rgba(60,160,255,.2)');
      c.strokeStyle=g;c.lineWidth=S*.05*roar*(1+.2*Math.sin(kj.t));c.shadowColor='#5af0ff';c.shadowBlur=30;c.beginPath();c.moveTo(K.mx,K.my);c.lineTo(M.cx+S*.18,M.cy-S*.05);c.stroke();c.shadowBlur=0;
      c.strokeStyle='rgba(150,230,255,.5)';c.lineWidth=2;c.beginPath();c.arc(M.cx+S*.12,M.cy-S*.05,S*.18,-1.2,1.2);c.stroke()} // khiên năng lượng
    if(fire>0){c.strokeStyle='rgba(255,220,120,.95)';c.lineWidth=S*.035*fire;c.shadowColor='#ffd166';c.shadowBlur=30;
      c.beginPath();c.moveTo(M.cx,M.cy);c.lineTo(K.x-S*.02,gy-S*.42);c.stroke();c.shadowBlur=0}
    if(!wide&&pc>.85&&kj.t%6===0){kj.fx.push({x:M.fx,y:M.fy,t:0});kj.shake=6}
    if(fire>.9&&kj.t%5===0){kj.fx.push({x:K.x-S*.02+rnd(-20,20),y:gy-S*.42+rnd(-20,20),t:0});kj.shake=10}
    for(const f of kj.fx){const k=f.t/30;const g=c.createRadialGradient(f.x,f.y,0,f.x,f.y,S*.12*(.3+k));g.addColorStop(0,`rgba(255,250,220,${1-k})`);g.addColorStop(.4,`rgba(255,160,60,${.7*(1-k)})`);g.addColorStop(1,'rgba(255,80,20,0)');
      c.fillStyle=g;c.beginPath();c.arc(f.x,f.y,S*.12*(.3+k),0,TAU);c.fill()}
    c.globalCompositeOperation='source-over';c.globalAlpha=1}
  function stepKaiju(){if(!kj)return;kj.t++;if(kj.cool>0)kj.cool--;if(kj.hit>0)kj.hit--;for(const f of kj.fists)f.k=Math.min(1,f.k+.022);kj.fists=kj.fists.filter(f=>!f.done||f.k<1&&0);kj.shake*=.85;for(const f of kj.fx)f.t++;kj.fx=kj.fx.filter(f=>f.t<30);if(kj.t>kj.dur)kj=null}

  /* ===================== 8. GẮN VÀO ENGINE ===================== */
  C.on('resize',(w,h)=>{W=w;H=h;initBH()});initBH();
  C.on('back',(c,s)=>{drawRG(c,s);drawPulsar(c,s);drawBH(c,s);drawComet(c)});
  C.on('front',(c,s)=>{drawWar(c);drawKaiju(c,s);drawUFO(c,s)});
  let next=60*8;
  C.on('step',s=>{PS.a+=.03*PS.sp;RG.rot+=.0015;stepBH();stepComet();stepUFO(s);stepWar();stepKaiju();
    if(s.RM||C.director||MODE!=='full')return;
    if(--next<=0){next=60*rnd(28,55);const r=Math.random();
      if(r<.3)spawnUFO();else if(r<.5)C.shower(16);else if(r<.65&&!war)spawnWar();else if(r<.75&&!kj)spawnKaiju();else spawnComet()}});
  addEventListener('pointerdown',e=>hitUFO(e.clientX,e.clientY),{passive:true});

  /* ===================== 9. BẢNG ĐIỀU KHIỂN ===================== */
  const dock=document.createElement('div');dock.className='fxdock';dock.setAttribute('role','toolbar');dock.setAttribute('aria-label','Sự kiện vũ trụ');
  const B=[['☄️','Mưa sao băng',()=>C.shower(18)],['🛸','Đĩa bay',()=>spawnUFO()],['⚔️','Đại chiến không gian',()=>{if(!war)spawnWar()}],
    ['🦖','Robot vs Kaiju',()=>{if(!kj)spawnKaiju()}],['🌠','Sao chổi',()=>spawnComet()]];
  dock.innerHTML=B.map((b,i)=>`<button data-i="${i}" title="${b[1]}">${b[0]}</button>`).join('')+`<button data-m title="Tự động sự kiện: bật/tắt" class="mode">${MODE==='full'?'✨':'🌙'}</button>`;
  dock.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;
    if(b.hasAttribute('data-m')){MODE=MODE==='full'?'calm':'full';localStorage.setItem(KEY,MODE);b.textContent=MODE==='full'?'✨':'🌙';b.title=MODE==='full'?'Tự động sự kiện: BẬT':'Tự động sự kiện: TẮT (yên tĩnh để học)';return}
    B[+b.dataset.i][2]()});
  document.body.appendChild(dock);
  if(MODE==='full'&&!matchMedia('(prefers-reduced-motion: reduce)').matches)setTimeout(()=>{if(!C.director)spawnUFO()},5000);
  Object.assign(C,{ufo:spawnUFO,war:()=>{if(!war)spawnWar()},kaiju:()=>{if(!kj)spawnKaiju()},comet:spawnComet,deepBusy:()=>!!(war||kj||ufo),deepStop(){ufo=null;war=null;kj=null;comet=null}});
})();
