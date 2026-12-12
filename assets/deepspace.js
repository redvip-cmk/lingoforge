/* =====================================================================
   LingoForge · DEEP SPACE v4  (nạp SAU cosmos.js)
   Chỉ giữ thiên thể thật: hố đen (đĩa bồi tụ + thấu kính hấp dẫn),
   sao neutron/pulsar, sao khổng lồ đỏ, sao lùn nâu/đỏ, sao chổi
   (đuôi bụi cong + đuôi ion thẳng, luôn hướng ngược Mặt Trời).
   Đĩa bay / đại chiến / robot-kaiju đã bỏ từ v6.
   ===================================================================== */
(function(){
  const C=window.COSMOS;if(!C||C.deep)return;C.deep=true;
  const rnd=(a,b)=>a+Math.random()*(b-a),TAU=Math.PI*2;
  const clamp=(x,a,b)=>x<a?a:x>b?b:x,smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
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
    if(near>.05){c.font='600 11px ui-monospace,Consolas,monospace';c.fillStyle=`rgba(255,210,160,${near})`;c.textAlign='center';c.fillText('◇ TARGET · HỐ ĐEN · CHÂN TRỜI SỰ KIỆN',x,y-R*3.4)}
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
    if(near>.05){c.font='600 11px ui-monospace,Consolas,monospace';c.fillStyle=`rgba(190,220,255,${near})`;c.textAlign='center';c.fillText('◇ TARGET · SAO NEUTRON (PULSAR)',x,y-26)}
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
  function spawnComet(){if(comet)return;const L=Math.random()<.5;
    comet={x:L?-120:W+120,y:rnd(H*.06,H*.42),vx:(L?1:-1)*rnd(1.1,1.8),vy:rnd(.05,.4),t:0,trail:[]}}
  function drawComet(c){if(!comet)return;const{x,y}=comet,S=C.sun();
    let ax=x-S.x,ay=y-S.y;const an=Math.hypot(ax,ay)||1;ax/=an;ay/=an;            // hướng ngược Mặt Trời
    const near=1-smooth(0,Math.max(W,H),an),L=(120+near*160)*(W<760?.7:1);
    c.globalCompositeOperation='lighter';
    // đuôi bụi: theo quỹ đạo cũ (cong), vàng nhạt
    const tr=comet.trail;if(tr.length>2){c.lineCap='round';
      for(let i=1;i<tr.length;i++){const k=1-i/tr.length;c.strokeStyle=`rgba(255,236,190,${.18*k})`;c.lineWidth=2+k*9;
        c.beginPath();c.moveTo(tr[i-1][0]+ax*i*.9,tr[i-1][1]+ay*i*.9);c.lineTo(tr[i][0]+ax*(i+1)*.9,tr[i][1]+ay*(i+1)*.9);c.stroke()}}
    // đuôi ion: thẳng, xanh, ngược hướng Mặt Trời
    for(const[w,a]of[[7,.22],[3,.4],[1.2,.7]]){const g=c.createLinearGradient(x,y,x+ax*L,y+ay*L);
      g.addColorStop(0,`rgba(140,200,255,${a})`);g.addColorStop(1,'rgba(90,150,255,0)');
      c.fillStyle=g;c.beginPath();c.moveTo(x-ay*w*.4,y+ax*w*.4);c.lineTo(x+ax*L-ay*w,y+ay*L+ax*w);c.lineTo(x+ax*L+ay*w,y+ay*L-ax*w);c.lineTo(x+ay*w*.4,y-ax*w*.4);c.fill()}
    // đầu sao chổi (coma)
    const g=c.createRadialGradient(x,y,0,x,y,16);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.25,'rgba(190,240,220,.5)');g.addColorStop(1,'rgba(120,220,200,0)');
    c.fillStyle=g;c.beginPath();c.arc(x,y,16,0,TAU);c.fill();c.globalCompositeOperation='source-over'}
  function stepComet(){if(!comet)return;const cm=comet;cm.t++;cm.x+=cm.vx;cm.y+=cm.vy;cm.vy+=.0009;
    if(cm.t%3===0){cm.trail.unshift([cm.x,cm.y]);if(cm.trail.length>40)cm.trail.pop()}
    if(cm.x<-260||cm.x>W+260||cm.y>H+200)comet=null}

  /* ===================== 5. GẮN VÀO ENGINE ===================== */
  C.on('resize',(w,h)=>{W=w;H=h;initBH()});initBH();
  C.on('back',(c,s)=>{drawRG(c,s);drawPulsar(c,s);drawBH(c,s);drawComet(c)});
  C.on('step',()=>{PS.a+=.03*PS.sp;RG.rot+=.0015;stepBH();stepComet()});
  try{['lingoforge_fx'].forEach(k=>localStorage.getItem(k)!==null&&localStorage.removeItem(k))}catch(e){}
  Object.assign(C,{comet:spawnComet,deepBusy:()=>false,deepStop(){comet=null}});
})();
