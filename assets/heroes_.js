/* =====================================================================
   LingoForge · HEROES  (nạp SAU cosmos.js + deepspace.js)
   4 sự kiện "fan-art" vẽ bằng code, phong cách chibi tự thiết kế:
   👊 Anh hùng đầu trọc  – bay tới, MỘT ĐẤM phá nát thiên thạch khổng lồ
   🌀 Pháp sư bịt mắt   – cầu Xanh (hút) + cầu Đỏ (đẩy) → hợp nhất thành cầu Tím xuyên màn hình
   ⚡ Chiến binh tóc vàng – gom chưởng xanh rồi xả luồng năng lượng khổng lồ
   🚂 Chuyến tàu Ngân Hà – mèo máy xanh và nhóm bạn đi tàu tốc hành dọc dải ngân hà
   Không dùng ảnh, logo hay tên thương mại; chỉ là hình vẽ tri ân phi thương mại.
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||C.heroes)return;C.heroes=true;
  const TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,sm=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W=innerWidth,H=innerHeight;C.on('resize',(w,h)=>{W=w;H=h});
  const EV=[];                      // sự kiện đang chạy
  const busy=k=>EV.some(e=>e.k===k);
  function label(c,txt,x,y,size,col,a=1){if(a<=0.01)return;size=Math.min(size,34);c.save();c.globalAlpha=a;
    c.font=`italic 800 ${size}px "Segoe UI",system-ui,sans-serif`;c.textAlign='center';c.lineJoin='round';
    const w=c.measureText(txt).width;x=clamp(x,w/2+12,W-w/2-12);
    c.lineWidth=Math.max(3,size*.16);c.strokeStyle='rgba(12,10,32,.88)';c.strokeText(txt,x,y);
    const g=c.createLinearGradient(0,y-size,0,y);g.addColorStop(0,'#ffffff');g.addColorStop(1,col);
    c.fillStyle=g;c.shadowColor=col;c.shadowBlur=8;c.fillText(txt,x,y);c.restore()}
  function glow(c,x,y,r,stops){const g=c.createRadialGradient(x,y,0,x,y,r);stops.forEach(([o,col])=>g.addColorStop(o,col));c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  function face(c,x,y,r,skin='#ffd9b0'){const g=c.createRadialGradient(x-r*.3,y-r*.35,r*.1,x,y,r);g.addColorStop(0,'#fff3e4');g.addColorStop(.5,skin);g.addColorStop(1,'#d9a57a');
    c.fillStyle=g;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}
  function eyes(c,x,y,r,dx=0){c.fillStyle='#1b1b2a';c.beginPath();c.arc(x-r*.35+dx,y,r*.09,0,TAU);c.arc(x+r*.35+dx,y,r*.09,0,TAU);c.fill()}
  function limb(c,x1,y1,x2,y2,w,col){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke()}
  function ball(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()}

  /* =============== 1. ANH HÙNG ĐẦU TRỌC · MỘT ĐẤM =============== */
  function heroBald(c,x,y,S,t,punch){ // gốc toạ độ = giữa thân
    const wave=Math.sin(t*.25);
    // áo choàng trắng bay
    c.fillStyle='#f4f6ff';c.beginPath();c.moveTo(x-S*.14,y-S*.16);c.quadraticCurveTo(x-S*.55,y-S*.05+wave*S*.05,x-S*.62,y+S*.28+wave*S*.08);
    c.quadraticCurveTo(x-S*.3,y+S*.2,x-S*.08,y+S*.16);c.closePath();c.fill();
    c.strokeStyle='#c9d0ea';c.lineWidth=1.5;c.stroke();
    // chân + ủng đỏ
    limb(c,x-S*.06,y+S*.14,x-S*.16,y+S*.36,S*.09,'#ffd23f');limb(c,x+S*.06,y+S*.14,x+S*.02,y+S*.38,S*.09,'#ffd23f');
    ball(c,x-S*.17,y+S*.39,S*.06,'#e23b3b');ball(c,x+S*.02,y+S*.41,S*.06,'#e23b3b');
    // thân bộ đồ vàng + thắt lưng
    c.fillStyle='#ffd23f';c.beginPath();c.roundRect(x-S*.14,y-S*.18,S*.28,S*.34,S*.08);c.fill();
    c.fillStyle='#22222e';c.fillRect(x-S*.14,y+S*.06,S*.28,S*.04);ball(c,x,y+S*.08,S*.025,'#ffd23f');
    // tay trái
    limb(c,x-S*.13,y-S*.13,x-S*.22,y+S*.02,S*.08,'#ffd23f');ball(c,x-S*.23,y+S*.05,S*.055,'#e23b3b');
    // tay phải đấm
    const fx=x+S*.2+punch*S*.55,fy=y-S*.08-punch*S*.04;
    limb(c,x+S*.13,y-S*.13,fx-S*.04,fy,S*.08,'#ffd23f');ball(c,fx,fy,S*.07*(1+punch*.25),'#e23b3b');
    // đầu trọc bóng loáng
    const hx=x+S*.01,hy=y-S*.32;face(c,hx,hy,S*.15);
    c.fillStyle='rgba(255,255,255,.75)';c.beginPath();c.ellipse(hx-S*.05,hy-S*.08,S*.04,S*.02,-.6,0,TAU);c.fill();
    // mặt "chán đời" kinh điển: mắt chấm + miệng gạch
    eyes(c,hx,hy-S*.01,S*.15);c.strokeStyle='#3a2a2a';c.lineWidth=1.6;c.beginPath();c.moveTo(hx-S*.04,hy+S*.07);c.lineTo(hx+S*.04,hy+S*.07);c.stroke();
    return{fx,fy}}
  function rock(c,x,y,R,rot){c.save();c.translate(x,y);c.rotate(rot);
    const g=c.createRadialGradient(-R*.3,-R*.3,R*.1,0,0,R);g.addColorStop(0,'#9a8a7a');g.addColorStop(1,'#3a2f28');c.fillStyle=g;
    c.beginPath();for(let i=0;i<12;i++){const a=i/12*TAU,r=R*(.82+.18*Math.sin(i*2.7));c.lineTo(Math.cos(a)*r,Math.sin(a)*r)}c.closePath();c.fill();
    c.fillStyle='rgba(0,0,0,.25)';[[.3,.2,.18],[-.35,.1,.13],[.05,-.4,.1]].forEach(([a,b,r])=>{c.beginPath();c.arc(a*R,b*R,r*R,0,TAU);c.fill()});
    c.restore();
    // vệt lửa khi lao vào khí quyển
    c.globalCompositeOperation='lighter';glow(c,x+R*.9,y-R*.5,R*1.6,[[0,'rgba(255,170,80,.35)'],[1,'rgba(255,80,20,0)']]);c.globalCompositeOperation='source-over'}
  function evBald(){const e={k:'bald',t:0,dur:420,parts:[]};
    e.draw=(c)=>{const t=e.t,S=Math.min(H*.26,W*.2),hx=W*(W<760?.3:.32),hy=H*.58;
      const fly=sm(0,70,t),x=-S+(hx+S)*fly-sm(340,420,t)*0,y=hy+Math.sin(t*.06)*S*.04-sm(340,420,t)*H;
      // thiên thạch khổng lồ lao tới
      const R=S*.9,rk=sm(40,200,t),rx=W+R*2-(W+R*2-(hx+S*.95))*rk,ry=-R*2+(hy-S*.1+R*2)*rk;
      if(t<205)rock(c,rx,ry,R,t*.02);
      const punch=t>=185&&t<230?sm(185,200,t):t>=230?1-sm(230,270,t):0;
      if(fly>0)heroBald(c,x,y,S,t,punch);
      if(t===202){for(let i=0;i<90;i++){const a=rnd(-1.2,1.2)-.3,v=rnd(4,18);e.parts.push({x:hx+S*.9,y:hy-S*.1,vx:Math.cos(a)*v,vy:Math.sin(a)*v,r:rnd(3,S*.12),rot:rnd(0,6),l:rnd(60,120)})}
        C.burst(hx+S*.9,hy-S*.1,'#ffd166',60);document.body.classList.add('lf-shake');setTimeout(()=>document.body.classList.remove('lf-shake'),600)}
      if(t>=200&&t<290){const k=(t-200)/90;c.globalCompositeOperation='lighter';
        glow(c,hx+S*.9,hy-S*.1,S*(.6+k*4),[[0,`rgba(255,255,240,${.9*(1-k)})`],[.3,`rgba(255,210,120,${.5*(1-k)})`],[1,'rgba(255,150,60,0)']]);
        c.strokeStyle=`rgba(255,236,200,${.55*(1-k)})`;c.lineWidth=3*(1-k)+.6;c.beginPath();c.arc(hx+S*.9,hy-S*.1,k*Math.max(W,H)*.9,0,TAU);c.stroke();
        // vệt tốc độ
        for(let i=0;i<18;i++){const a=i/18*TAU+.2,r0=S*.5+k*S*3;c.beginPath();c.moveTo(hx+S*.9+Math.cos(a)*r0,hy-S*.1+Math.sin(a)*r0);c.lineTo(hx+S*.9+Math.cos(a)*(r0+S),hy-S*.1+Math.sin(a)*(r0+S));c.stroke()}
        c.globalCompositeOperation='source-over';label(c,'BỐP!',hx+S*1.3,hy-S*.9,Math.max(28,S*.38),'#ffd23f',1-sm(250,290,t))}
      for(const p of e.parts){c.save();c.translate(p.x,p.y);c.rotate(p.rot);c.fillStyle='#5a4a3e';c.fillRect(-p.r/2,-p.r/2,p.r,p.r*.7);c.restore()}
      if(t>300&&t<380)label(c,'…Ok.',x+S*.1,y-S*.6,Math.max(16,S*.16),'#ffffff',1-sm(360,380,t))};
    e.step=()=>{for(const p of e.parts){p.x+=p.vx;p.y+=p.vy;p.vy+=.05;p.rot+=.1;p.l--}e.parts=e.parts.filter(p=>p.l>0)};
    EV.push(e)}

  /* =============== 2. PHÁP SƯ BỊT MẮT · XANH + ĐỎ = TÍM =============== */
  function sorcerer(c,x,y,S,t){
    // thân áo đồng phục xanh đen cổ cao
    c.fillStyle='#1b2240';c.beginPath();c.moveTo(x-S*.16,y-S*.14);c.lineTo(x+S*.16,y-S*.14);c.lineTo(x+S*.2,y+S*.36);c.lineTo(x-S*.2,y+S*.36);c.closePath();c.fill();
    c.fillStyle='#252e55';c.beginPath();c.roundRect(x-S*.09,y-S*.2,S*.18,S*.1,S*.03);c.fill();
    c.strokeStyle='#3a4680';c.lineWidth=1.4;c.beginPath();c.moveTo(x,y-S*.12);c.lineTo(x,y+S*.34);c.stroke();
    // đầu
    const hx=x,hy=y-S*.32;face(c,hx,hy,S*.13,'#ffe3c8');
    // tóc trắng dựng đứng
    c.fillStyle='#f6f8ff';c.beginPath();
    for(let i=0;i<=8;i++){const a=Math.PI+i/8*Math.PI,r=S*(i%2?.17:.27);c.lineTo(hx+Math.cos(a)*r*1.05,hy-S*.04+Math.sin(a)*r)}c.closePath();c.fill();
    c.fillStyle='#e3e8ff';c.beginPath();c.moveTo(hx-S*.12,hy-S*.08);c.lineTo(hx-S*.05,hy+S*.0);c.lineTo(hx,hy-S*.09);c.lineTo(hx+S*.06,hy+S*.01);c.lineTo(hx+S*.12,hy-S*.08);c.fill();
    // băng bịt mắt đen
    c.fillStyle='#0b0b12';c.fillRect(hx-S*.14,hy-S*.03,S*.28,S*.06);
    c.strokeStyle='#3a3a4c';c.lineWidth=1;c.strokeRect(hx-S*.14,hy-S*.03,S*.28,S*.06);
    // nụ cười tự tin
    c.strokeStyle='#7a4a3a';c.lineWidth=1.6;c.beginPath();c.arc(hx+S*.01,hy+S*.06,S*.035,.2,Math.PI-.4);c.stroke();
    return{lx:x-S*.32,ly:y-S*.12,rx:x+S*.32,ry:y-S*.12,hx,hy}}
  function orb(c,x,y,r,core,edge,t){c.globalCompositeOperation='lighter';glow(c,x,y,r*2.4,[[0,core],[.35,edge],[1,'rgba(0,0,0,0)']]);
    c.strokeStyle=edge;c.lineWidth=1.5;for(let i=0;i<3;i++){c.beginPath();c.ellipse(x,y,r*(1.1+i*.25),r*(.5+i*.15),t*.05*(i%2?1:-1)+i,0,TAU);c.stroke()}
    ball(c,x,y,r*.55,'#fff');c.globalCompositeOperation='source-over'}
  function evGojo(){const e={k:'gojo',t:0,dur:600,parts:[],trail:[]};
    e.draw=(c)=>{const t=e.t,S=Math.min(H*.26,W*.2),x=W*(W<760?.72:.74),y=H*.5+Math.sin(t*.04)*6,a=sm(0,50,t)*(1-sm(560,600,t));
      c.globalAlpha=a;
      // vô hạn: rào chắn lục giác mờ
      c.strokeStyle='rgba(170,200,255,.18)';c.lineWidth=1;for(let i=0;i<3;i++){c.beginPath();for(let k=0;k<=6;k++){const an=k/6*TAU+t*.004*(i+1),r=S*(.65+i*.12);c.lineTo(x+Math.cos(an)*r,y-S*.1+Math.sin(an)*r)}c.stroke()}
      const P=sorcerer(c,x,y,S,t);
      const blue=sm(60,120,t),red=sm(150,210,t),merge=sm(250,320,t),fire=t>330;
      const bx=P.lx+(x-S*.1-P.lx)*merge,by=P.ly+(y-S*.75-P.ly)*merge,rx=P.rx+(x-S*.1-P.rx)*merge,ry=P.ry+(y-S*.75-P.ry)*merge;
      if(!fire){
        if(blue>0){orb(c,bx,by,S*.12*blue,'rgba(200,230,255,.95)','rgba(60,130,255,.55)',t);
          if(t%2===0)e.parts.push({x:bx+rnd(-1,1)*S*1.2,y:by+rnd(-1,1)*S*1.2,tx:bx,ty:by,k:0,c:'#7fb2ff',in:1})}
        if(red>0){orb(c,rx,ry,S*.12*red,'rgba(255,220,210,.95)','rgba(255,60,60,.55)',t);
          if(t%2===0){const an=rnd(0,TAU);e.parts.push({x:rx,y:ry,tx:rx+Math.cos(an)*S*1.4,ty:ry+Math.sin(an)*S*1.4,k:0,c:'#ff7a7a',in:0})}}
        if(merge>.95){const m=sm(320,330,t);orb(c,x-S*.1,y-S*.75,S*(.18+m*.1),'rgba(250,220,255,.95)','rgba(170,60,255,.6)',t)}
        if(blue>0&&t<150)label(c,'Thuật thức · XANH',bx,by-S*.35,Math.max(13,S*.1),'#8fc0ff',blue);
        if(red>0&&t<240)label(c,'Đảo ngược · ĐỎ',rx,ry-S*.35,Math.max(13,S*.1),'#ff8a8a',red);
      }else{
        // cầu TÍM lao sang trái, xoá sạch mọi thứ trên đường đi
        const k=sm(330,470,t),px=x-S*.1-(x+S*2)*k,py=y-S*.75+(H*.15)*k,R=S*(.45+.2*Math.sin(t*.3));
        if(t<480)e.trail.push({x:px,y:py,r:R,l:60});
        c.globalCompositeOperation='lighter';
        for(const q of e.trail){const f=q.l/60;glow(c,q.x,q.y,q.r*1.6,[[0,`rgba(200,120,255,${.18*f})`],[1,'rgba(120,40,200,0)']])}
        if(t<480){glow(c,px,py,R*3,[[0,'rgba(255,240,255,1)'],[.25,'rgba(200,110,255,.85)'],[.6,'rgba(110,40,220,.35)'],[1,'rgba(60,0,140,0)']]);
          c.strokeStyle='rgba(255,200,255,.7)';c.lineWidth=2;for(let i=0;i<5;i++){c.beginPath();c.arc(px,py,R*(1+i*.3),t*.1+i,t*.1+i+2);c.stroke()}}
        c.globalCompositeOperation='source-over';
        label(c,'Hư thức · TÍM',x,y-S*.95,Math.max(18,S*.17),'#d59bff',1-sm(440,500,t));
        if(t===335){document.body.classList.add('lf-shake');setTimeout(()=>document.body.classList.remove('lf-shake'),500)}
      }
      c.globalAlpha=1;
      for(const p of e.parts){const k=p.k,xx=p.x+(p.tx-p.x)*k,yy=p.y+(p.ty-p.y)*k;c.globalAlpha=p.in?k:1-k;ball(c,xx,yy,1.6,p.c)}c.globalAlpha=1};
    e.step=()=>{for(const p of e.parts)p.k+=.03;e.parts=e.parts.filter(p=>p.k<1);for(const q of e.trail)q.l--;e.trail=e.trail.filter(q=>q.l>0)};
    EV.push(e)}

  /* =============== 3. CHIẾN BINH TÓC VÀNG · XẢ CHƯỞNG =============== */
  function warrior(c,x,y,S,t,charge,shoot){
    // hào quang vàng bùng cháy
    c.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const a=-Math.PI/2+(i/13-.5)*2.6,h=S*(.5+.25*Math.sin(t*.4+i*1.7))*(1+charge*.4);
      c.fillStyle=`rgba(255,${200+i%3*15},80,.16)`;c.beginPath();c.moveTo(x+Math.cos(a-.18)*S*.25,y+Math.sin(a-.18)*S*.25);c.lineTo(x+Math.cos(a)*h,y-S*.1+Math.sin(a)*h);c.lineTo(x+Math.cos(a+.18)*S*.25,y+Math.sin(a+.18)*S*.25);c.fill()}
    glow(c,x,y-S*.1,S*.7,[[0,'rgba(255,230,120,.25)'],[1,'rgba(255,200,60,0)']]);c.globalCompositeOperation='source-over';
    // chân (thế tấn)
    limb(c,x-S*.06,y+S*.12,x-S*.22,y+S*.38,S*.1,'#ff8a1c');limb(c,x+S*.06,y+S*.12,x+S*.2,y+S*.38,S*.1,'#ff8a1c');
    ball(c,x-S*.24,y+S*.41,S*.06,'#2b4bd1');ball(c,x+S*.22,y+S*.41,S*.06,'#2b4bd1');
    // thân võ phục cam, áo trong xanh, đai xanh
    c.fillStyle='#ff8a1c';c.beginPath();c.roundRect(x-S*.16,y-S*.2,S*.32,S*.34,S*.07);c.fill();
    c.fillStyle='#2b4bd1';c.beginPath();c.moveTo(x-S*.07,y-S*.2);c.lineTo(x,y-S*.08);c.lineTo(x+S*.07,y-S*.2);c.fill();c.fillRect(x-S*.16,y+S*.05,S*.32,S*.05);
    // hai tay chụm lại bên hông (gom) → đẩy thẳng về trước (xả)
    const hx=shoot?x+S*.38:x-S*.2,hy=shoot?y-S*.08:y+S*.02;
    limb(c,x-S*.12,y-S*.15,hx,hy-S*.03,S*.08,'#ffd9b0');limb(c,x+S*.12,y-S*.15,hx,hy+S*.03,S*.08,'#ffd9b0');
    ball(c,hx,hy-S*.04,S*.05,'#2b4bd1');ball(c,hx,hy+S*.04,S*.05,'#2b4bd1');
    // đầu + tóc vàng dựng ngược
    const qx=x,qy=y-S*.34;
    c.fillStyle='#ffe14d';c.shadowColor='#ffd23f';c.shadowBlur=20;c.beginPath();
    const sp=[[-.2,.02],[-.32,-.12],[-.18,-.1],[-.24,-.3],[-.08,-.17],[-.04,-.38],[.06,-.18],[.18,-.33],[.14,-.12],[.3,-.16],[.2,.02]];
    c.moveTo(qx-S*.14,qy);sp.forEach(([a,b])=>c.lineTo(qx+a*S,qy+b*S));c.closePath();c.fill();c.shadowBlur=0;
    face(c,qx,qy,S*.13);
    c.fillStyle='#ffe14d';c.beginPath();c.moveTo(qx-S*.13,qy-S*.05);c.lineTo(qx-S*.05,qy-S*.14);c.lineTo(qx+S*.02,qy-S*.04);c.lineTo(qx+S*.08,qy-S*.14);c.lineTo(qx+S*.13,qy-S*.04);c.lineTo(qx+S*.1,qy-S*.13);c.lineTo(qx-S*.1,qy-S*.13);c.fill();
    // mắt xanh ngọc, nhíu mày
    c.fillStyle='#fff';c.fillRect(qx-S*.08,qy-S*.01,S*.05,S*.025);c.fillRect(qx+S*.03,qy-S*.01,S*.05,S*.025);
    c.fillStyle='#16b8c9';c.fillRect(qx-S*.06,qy-S*.008,S*.02,S*.02);c.fillRect(qx+S*.05,qy-S*.008,S*.02,S*.02);
    c.strokeStyle='#5a3a10';c.lineWidth=1.8;c.beginPath();c.moveTo(qx-S*.09,qy-S*.04);c.lineTo(qx-S*.03,qy-S*.02);c.moveTo(qx+S*.09,qy-S*.04);c.lineTo(qx+S*.03,qy-S*.02);c.stroke();
    c.beginPath();c.moveTo(qx-S*.03,qy+S*.07);c.lineTo(qx+S*.03,qy+S*.07);c.stroke();
    return{hx,hy}}
  function evGoku(){const e={k:'goku',t:0,dur:540,sparks:[]};
    const CALL=['Ka…','me…','ha…','me…'];
    e.draw=(c)=>{const t=e.t,S=Math.min(H*.26,W*.2),x=W*(W<760?.25:.16),y=H*.62,a=sm(0,40,t)*(1-sm(500,540,t));c.globalAlpha=a;
      const charge=sm(40,250,t),shoot=t>=260&&t<470;
      const P=warrior(c,x,y,S,t,charge,shoot);
      if(!shoot&&t<260&&charge>0){const r=S*(.04+.13*charge);c.globalCompositeOperation='lighter';
        glow(c,P.hx,P.hy,r*3,[[0,'rgba(255,255,255,1)'],[.3,'rgba(140,220,255,.85)'],[1,'rgba(40,120,255,0)']]);
        c.strokeStyle='rgba(200,240,255,.9)';c.lineWidth=1.4;for(let i=0;i<4;i++){c.beginPath();let px=P.hx,py=P.hy;c.moveTo(px,py);
          for(let k=0;k<4;k++){px+=rnd(-1,1)*r*1.6;py+=rnd(-1,1)*r*1.6;c.lineTo(px,py)}c.stroke()}
        c.globalCompositeOperation='source-over';
        const n=Math.min(3,Math.floor((t-40)/52));label(c,CALL.slice(0,n+1).join(''),x+S*.1,y-S*.85,Math.max(16,S*.15),'#9fe3ff')}
      if(shoot){const k=sm(260,290,t)*(1-sm(440,470,t)),bh=S*(.18+.04*Math.sin(t*.8))*k,x0=P.hx+S*.05,x1=W+40,yy=P.hy;
        c.globalCompositeOperation='lighter';
        const g=c.createLinearGradient(0,yy-bh*2,0,yy+bh*2);g.addColorStop(0,'rgba(40,120,255,0)');g.addColorStop(.3,'rgba(90,190,255,.55)');g.addColorStop(.5,'rgba(255,255,255,.95)');g.addColorStop(.7,'rgba(90,190,255,.55)');g.addColorStop(1,'rgba(40,120,255,0)');
        c.fillStyle=g;c.beginPath();c.moveTo(x0,yy-bh*.6);for(let px=x0;px<=x1;px+=24)c.lineTo(px,yy-bh*(1.6+.25*Math.sin(px*.03+t*.6)));
        for(let px=x1;px>=x0;px-=24)c.lineTo(px,yy+bh*(1.6+.25*Math.sin(px*.03-t*.6)));c.closePath();c.fill();
        glow(c,x0,yy,bh*4,[[0,'rgba(255,255,255,1)'],[.4,'rgba(120,210,255,.6)'],[1,'rgba(40,120,255,0)']]);
        if(t%3===0)e.sparks.push({x:x0+rnd(0,W-x0),y:yy+rnd(-1,1)*bh*2,vx:rnd(4,10),vy:rnd(-2,2),l:30});
        c.globalCompositeOperation='source-over';
        label(c,'HAAA!',x+S*.6,y-S*.85,Math.max(26,S*.3),'#7fd8ff',1-sm(400,470,t));
        if(t===262){document.body.classList.add('lf-shake');setTimeout(()=>document.body.classList.remove('lf-shake'),900)}}
      c.globalCompositeOperation='lighter';for(const s of e.sparks){c.globalAlpha=a*s.l/30;ball(c,s.x,s.y,2,'#bff0ff')}c.globalCompositeOperation='source-over';c.globalAlpha=1};
    e.step=()=>{for(const s of e.sparks){s.x+=s.vx;s.y+=s.vy;s.l--}e.sparks=e.sparks.filter(s=>s.l>0)};
    EV.push(e)}

  /* =============== 4. CHUYẾN TÀU NGÂN HÀ =============== */
  function catBot(c,x,y,r,t){ // mèo máy xanh
    ball(c,x,y,r,'#1ea0e6');c.fillStyle='#fff';c.beginPath();c.ellipse(x,y+r*.15,r*.78,r*.72,0,0,TAU);c.fill();
    c.fillStyle='#fff';c.beginPath();c.ellipse(x-r*.2,y-r*.38,r*.2,r*.25,0,0,TAU);c.ellipse(x+r*.2,y-r*.38,r*.2,r*.25,0,0,TAU);c.fill();
    c.strokeStyle='#222';c.lineWidth=1;c.stroke();
    ball(c,x-r*.14,y-r*.33,r*.07,'#111');ball(c,x+r*.14,y-r*.33,r*.07,'#111');
    ball(c,x,y-r*.12,r*.12,'#e2232b');ball(c,x-r*.03,y-r*.15,r*.04,'#fff');
    c.strokeStyle='#222';c.lineWidth=1;c.beginPath();c.moveTo(x,y-r*.02);c.lineTo(x,y+r*.42);
    for(const s of[-1,1])for(const k of[-1,0,1]){c.moveTo(x+s*r*.22,y+r*.08+k*r*.12);c.lineTo(x+s*r*.7,y+r*.02+k*r*.2)}c.stroke();
    c.beginPath();c.arc(x,y+r*.1,r*.42,.25,Math.PI-.25);c.stroke();
    c.fillStyle='#e2232b';c.fillRect(x-r*.75,y+r*.82,r*1.5,r*.16);ball(c,x,y+r*1.02,r*.14,'#ffd23f')}
  function kid(c,x,y,r,type,t){
    const skin='#ffd9b0';
    if(type==='girl'){ball(c,x-r*1.05,y+r*.2,r*.38,'#3a2418');ball(c,x+r*1.05,y+r*.2,r*.38,'#3a2418')}
    face(c,x,y,r,skin);
    c.fillStyle=type==='girl'?'#3a2418':'#111';
    if(type==='spiky'){c.fillStyle='#3a2a1a';c.beginPath();c.moveTo(x-r,y-r*.1);c.lineTo(x-r*.6,y-r*1.3);c.lineTo(x-r*.2,y-r*.9);c.lineTo(x+r*.4,y-r*1.5);c.lineTo(x+r*.5,y-r*.9);c.lineTo(x+r*1.2,y-r*1.1);c.lineTo(x+r,y-r*.1);c.closePath();c.fill()}
    else{c.beginPath();c.arc(x,y-r*.1,r*1.02,Math.PI*1.05,Math.PI*1.95);c.fill();if(type==='big'){c.fillRect(x-r*.9,y-r*.75,r*1.8,r*.3)}}
    if(type==='glasses'){c.strokeStyle='#222';c.lineWidth=1.3;c.beginPath();c.arc(x-r*.36,y+r*.05,r*.26,0,TAU);c.moveTo(x+r*.62,y+r*.05);c.arc(x+r*.36,y+r*.05,r*.26,0,TAU);c.moveTo(x-r*.1,y+r*.05);c.lineTo(x+r*.1,y+r*.05);c.stroke()}
    eyes(c,x,y+r*.05,r);
    c.strokeStyle='#7a3a2a';c.lineWidth=1.3;c.beginPath();c.arc(x,y+r*.35,r*.22,.2,Math.PI-.2);c.stroke();
    if(type==='girl'){ball(c,x-r*.55,y+r*.32,r*.12,'rgba(255,120,150,.5)');ball(c,x+r*.55,y+r*.32,r*.12,'rgba(255,120,150,.5)')}}
  function evTrain(){const e={k:'train',t:0,dur:900,puffs:[]};
    const ang=-.42,PASS=[['cat'],['glasses','girl'],['big','spiky']],SHIRT={glasses:'#ffd23f',girl:'#ff7fb0',big:'#ff8a1c',spiky:'#36c06a'};
    const path=s=>{const cx=W/2,cy=H*.45,L=Math.hypot(W,H)*.75,d=(s-.5)*2*L;return{x:cx+Math.cos(ang)*d,y:cy+Math.sin(ang)*d+Math.sin(s*TAU*1.3)*H*.05}};
    e.draw=(c,st)=>{const t=e.t,S=Math.max(26,Math.min(H*.08,W*.06)),a=sm(0,40,t)*(1-sm(860,900,t));c.globalAlpha=a;
      // đường ray ánh sáng dọc ngân hà
      c.globalCompositeOperation='lighter';c.strokeStyle='rgba(255,214,120,.35)';c.lineWidth=2;c.setLineDash([2,10]);c.lineDashOffset=-t*2;
      c.beginPath();for(let s=0;s<=1;s+=.01){const p=path(s);s?c.lineTo(p.x,p.y+S*.6):c.moveTo(p.x,p.y+S*.6)}c.stroke();c.setLineDash([]);
      for(const p of e.puffs){c.globalAlpha=a*p.l/80;glow(c,p.x,p.y,p.r,[[0,'rgba(255,255,255,.6)'],[1,'rgba(180,200,255,0)']]);
        c.fillStyle='#fff6c2';c.font=`${p.r*.7}px system-ui`;c.textAlign='center';c.fillText('✦',p.x,p.y+p.r*.25)}
      c.globalAlpha=a;c.globalCompositeOperation='source-over';
      const head=-.05+sm(0,880,t)*1.25,gap=S*2.35/(Math.hypot(W,H)*1.5);
      const cars=[{loco:1},...PASS.map(p=>({p}))];
      cars.forEach((car,i)=>{const s=head-i*gap;if(s<-.05||s>1.05)return;const p=path(s),q=path(s+.002),rot=Math.atan2(q.y-p.y,q.x-p.x),bob=Math.sin(t*.3+i)*1.2;
        c.save();c.translate(p.x,p.y+bob);c.rotate(rot);
        if(car.loco){
          // đầu máy hơi nước đen viền vàng
          glow(c,S*1.6,0,S*2.2,[[0,'rgba(255,240,180,.35)'],[1,'rgba(255,220,120,0)']]);
          c.fillStyle='#14161f';c.beginPath();c.roundRect(-S*1.05,-S*.55,S*2.1,S*1,S*.15);c.fill();
          c.fillStyle='#1d2130';c.beginPath();c.roundRect(-S*.2,-S*.5,S*1.4,S*.75,S*.37);c.fill();
          c.strokeStyle='#d8a93a';c.lineWidth=2;[0.15,.55,.95].forEach(k=>{c.beginPath();c.moveTo(S*k,-S*.5);c.lineTo(S*k,S*.25);c.stroke()});
          c.fillStyle='#14161f';c.fillRect(S*.7,-S*.95,S*.24,S*.45);c.fillStyle='#d8a93a';c.fillRect(S*.66,-S*1,S*.32,S*.08);
          c.fillStyle='#c0262e';c.beginPath();c.moveTo(S*1.05,S*.1);c.lineTo(S*1.45,S*.45);c.lineTo(S*1.05,S*.45);c.fill();
          ball(c,S*1.2,-S*.15,S*.12,'#fff6c2');
          // buồng lái: mèo máy lái tàu
          c.fillStyle='#2a3050';c.fillRect(-S*1,-S*1.05,S*.8,S*.55);catBot(c,-S*.6,-S*.75,S*.26,t);
          c.fillStyle='#14161f';c.fillRect(-S*1.08,-S*1.12,S*.96,S*.1);
        }else{
          // toa khách xanh đậm viền vàng
          c.fillStyle='#16337a';c.beginPath();c.roundRect(-S*1.05,-S*.95,S*2.1,S*1.4,S*.14);c.fill();
          c.strokeStyle='#d8a93a';c.lineWidth=2;c.strokeRect(-S*1.05,-S*.2,S*2.1,0);c.beginPath();c.roundRect(-S*1.05,-S*.95,S*2.1,S*1.4,S*.14);c.stroke();
          car.p.forEach((who,k)=>{const wx=-S*.5+k*S;c.fillStyle='#0d1a3e';c.beginPath();c.roundRect(wx-S*.4,-S*.85,S*.8,S*.62,S*.1);c.fill();
            c.save();c.beginPath();c.roundRect(wx-S*.4,-S*.85,S*.8,S*.62,S*.1);c.clip();
            c.fillStyle=SHIRT[who];c.fillRect(wx-S*.3,-S*.38,S*.6,S*.2);kid(c,wx,-S*.52,S*.2,who,t);c.restore();
            // vẫy tay
            if(Math.sin(t*.15+k+i)>.3){c.save();c.translate(wx+S*.28,-S*.62);c.rotate(Math.sin(t*.4+k)*.5);ball(c,0,-S*.12,S*.06,'#ffd9b0');c.restore()}});
        }
        // bánh xe
        for(const wx of[-S*.65,S*.65]){ball(c,wx,S*.52,S*.17,'#0b0c12');c.strokeStyle='#d8a93a';c.lineWidth=1.4;c.beginPath();c.arc(wx,S*.52,S*.13,0,TAU);
          c.moveTo(wx,S*.52);c.lineTo(wx+Math.cos(t*.3)*S*.13,S*.52+Math.sin(t*.3)*S*.13);c.stroke()}
        c.restore();
        if(car.loco&&t%6===0){const ch=path(s);e.puffs.push({x:ch.x+Math.cos(rot)*S*.8-Math.sin(rot)*-S*1.05,y:ch.y+Math.sin(rot)*S*.8+Math.cos(rot)*-S*1.05,vx:rnd(-.6,.2),vy:rnd(-1,-.4),r:rnd(S*.25,S*.45),l:80})}
        if(car.loco&&st.pin&&Math.hypot(st.px-p.x,st.py-p.y)<S*2&&t%5===0)C.burst(p.x,p.y-S,'#fff6c2',6)});
      if(t>60&&t<220)label(c,'Chuyến tàu tốc hành Ngân Hà',W/2,H*.18,Math.max(16,Math.min(28,W*.022)),'#ffe9a8',sm(60,90,t)*(1-sm(190,220,t)));
      c.globalAlpha=1};
    e.step=()=>{for(const p of e.puffs){p.x+=p.vx;p.y+=p.vy;p.r*=1.01;p.l--}e.puffs=e.puffs.filter(p=>p.l>0)};
    EV.push(e)}

  /* =============== gắn vào engine =============== */
  const SPAWN={bald:evBald,gojo:evGojo,goku:evGoku,train:evTrain};
  const fire=k=>{if(RM||busy(k))return;SPAWN[k]()};
  // lớp phủ riêng NỔI TRÊN nội dung (không chặn chuột) để nhân vật không bị thẻ kính che mất
  const ov=document.createElement('canvas');ov.id='heroes';document.body.appendChild(ov);const oc=ov.getContext('2d');let dirty=false;
  function fit(){const d=Math.min(2,devicePixelRatio||1);ov.width=innerWidth*d;ov.height=innerHeight*d;oc.setTransform(d,0,0,d,0,0)}
  fit();addEventListener('resize',fit);
  function render(s){if(!EV.length&&!dirty)return;oc.clearRect(0,0,W,H);dirty=EV.length>0;
    for(const e of EV){oc.save();try{e.draw(oc,s)}catch(err){console.warn(err)}oc.restore()}}
  let next=60*20;
  C.on('step',s=>{for(const e of EV){e.t++;e.step&&e.step()}for(let i=EV.length-1;i>=0;i--)if(EV[i].t>EV[i].dur)EV.splice(i,1);
    render(s);
    if(s.RM||C.director||(localStorage.getItem('lingoforge_fx')||'full')!=='full')return;
    if(--next<=0){next=60*rnd(40,80);if(!EV.length){const ks=Object.keys(SPAWN);fire(ks[(Math.random()*ks.length)|0])}}});
  Object.assign(C,{hero:fire,_heroEV:EV,label,glow,stage:{add:e=>EV.push(e),busy,list:EV,clear:()=>{EV.length=0}}});
  // nút trên bảng sự kiện
  const addBtns=()=>{const d=document.querySelector('.fxdock');if(!d)return setTimeout(addBtns,200);
    const m=d.querySelector('.mode');
    [['👊','Anh hùng một đấm','bald'],['🌀','Pháp sư bịt mắt · Tím','gojo'],['⚡','Chiến binh tóc vàng xả chưởng','goku'],['🚂','Chuyến tàu Ngân Hà','train']].forEach(([ic,ti,k])=>{
      const b=document.createElement('button');b.textContent=ic;b.title=ti;b.onclick=e=>{e.stopPropagation();fire(k)};d.insertBefore(b,m)})};
  if(!document.querySelector('script[src*="director.js"]'))addBtns();
})();
