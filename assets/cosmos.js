/* =====================================================================
   LingoForge · COSMOS engine v4  (canvas 2D thuần, không thư viện ngoài)
   - Hành tinh dựng từng pixel trên khối cầu (texture thủ tục, tự quay,
     ngày/đêm, khí quyển, vành đai Sao Thổ, Mặt Trăng)
   - Chuột: thị sai nhiều lớp, thấu kính hấp dẫn, bụi sao, sóng xung kích,
     lóe ống kính, rê vào hành tinh hiện tên
   - Hook cho module khác (deepspace.js): COSMOS.on('back'|'front'|'step', fn),
     COSMOS.lens (danh sách thấu kính cố định, vd. hố đen)
   - Tự sửa link thư mục (../, ./, en/) thành …/index.html khi mở bằng file://
   ===================================================================== */
(function(){
  if(window.COSMOS)return;

  /* ---------- 0. Sửa đường dẫn khi chạy cục bộ (file://) ---------- */
  function fixLinks(root){
    if(location.protocol!=='file:')return;
    (root||document).querySelectorAll('a[href]').forEach(a=>{
      const h=a.getAttribute('href');
      if(!h||/^(#|[a-z]+:|\/\/)/i.test(h))return;
      const m=h.match(/^([^?#]*)([?#].*)?$/);const p=m[1],q=m[2]||'';
      if(p===''||p==='.'||p==='./')a.setAttribute('href','index.html'+q);
      else if(p.endsWith('/'))a.setAttribute('href',p+'index.html'+q);
    });
  }
  fixLinks();
  if(location.protocol==='file:')new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1)fixLinks(n.parentNode||n)}))).observe(document.documentElement,{childList:true,subtree:true});

  const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const rnd=(a,b)=>a+Math.random()*(b-a);
  const clamp=(x,a,b)=>x<a?a:x>b?b:x;
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};

  /* ---------- 1. Nhiễu 3D ---------- */
  const PERM=new Uint8Array(512);{const p=[...Array(256).keys()];let s=1337;for(let i=255;i>0;i--){s=(s*16807)%2147483647;const j=s%(i+1);[p[i],p[j]]=[p[j],p[i]]}for(let i=0;i<512;i++)PERM[i]=p[i&255]}
  const h3=(x,y,z)=>PERM[(PERM[(PERM[x&255]+y)&255]+z)&255]/255;
  function noise(x,y,z){const X=Math.floor(x),Y=Math.floor(y),Z=Math.floor(z),fx=x-X,fy=y-Y,fz=z-Z;
    const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),w=fz*fz*(3-2*fz);
    const a=mix(mix(h3(X,Y,Z),h3(X+1,Y,Z),u),mix(h3(X,Y+1,Z),h3(X+1,Y+1,Z),u),v);
    const b=mix(mix(h3(X,Y,Z+1),h3(X+1,Y,Z+1),u),mix(h3(X,Y+1,Z+1),h3(X+1,Y+1,Z+1),u),v);return mix(a,b,w)}
  function fbm(x,y,z,o=5){let s=0,a=.5,f=1;for(let i=0;i<o;i++){s+=a*noise(x*f,y*f,z*f);f*=2.03;a*=.5}return s/(1-Math.pow(.5,o))}

  /* ---------- 2. Texture hành tinh ---------- */
  const TW=384,TH=192;
  const lerpC=(c1,c2,t)=>[mix(c1[0],c2[0],t),mix(c1[1],c2[1],t),mix(c1[2],c2[2],t)];
  const SPEC={};
  const wrap=a=>((a+Math.PI*3)%(Math.PI*2))-Math.PI;
  const GEN={
    'Thuỷ':(x,y,z,lat)=>{const n=fbm(x*3,y*3,z*3),c=fbm(x*9+5,y*9,z*9,3);let g=.42+n*.35;
      g-=smooth(.62,.7,c)*.18;g+=smooth(.7,.74,c)*.12;return[g*255*1.02,g*240,g*222]},
    'Kim':(x,y,z,lat)=>{const w=fbm(x*2,y*6,z*2,4),n=fbm(x*3+w*2,y*9,z*3+w,5);return lerpC([214,170,96],[252,226,170],n).map(v=>v*(.92+.08*w))},
    'Trái Đất':(x,y,z,lat,i)=>{const h=fbm(x*1.9+3,y*1.9,z*1.9,6),cl=fbm(x*3.2+9,y*5,z*3.2,5);let c;
      const ice=smooth(1.17,1.27,Math.abs(lat)+(h-.5)*.35);
      if(h<.52){c=lerpC([6,28,82],[22,92,168],smooth(.3,.52,h));SPEC[i]=1}
      else{const e=smooth(.52,.72,h),dry=fbm(x*4,y*4,z*4,3);c=lerpC(lerpC([46,110,48],[150,128,72],dry),[120,100,80],e);SPEC[i]=0}
      c=lerpC(c,[240,246,255],ice);const cw=smooth(.55,.72,cl);if(cw>0)SPEC[i]=0;return lerpC(c,[250,252,255],cw*.92)},
    'Hoả':(x,y,z,lat)=>{const n=fbm(x*2.6,y*2.6,z*2.6,6),d=fbm(x*1.5+7,y*1.5,z*1.5,4);let c=lerpC([150,62,30],[222,128,76],n);
      c=lerpC(c,[92,44,30],smooth(.5,.68,d)*.7);return lerpC(c,[245,238,232],smooth(1.2,1.3,Math.abs(lat)+(n-.5)*.4))},
    'Mộc':(x,y,z,lat,_k,lon)=>{const w=fbm(x*2,y*3,z*2,5);const b=Math.sin(lat*22+(w-.5)*4.2)*.5+.5,b2=Math.sin(lat*47+w*3)*.5+.5;
      let c=lerpC([176,120,80],[238,222,196],b);c=lerpC(c,[205,160,118],b2*.35);
      const dx=wrap(lon-1.1),dy=(lat+.36)*2.4,e=dx*dx+dy*dy*4;return lerpC(c,[200,80,50],smooth(.1,.015,e))},
    'Thổ':(x,y,z,lat)=>{const w=fbm(x*2,y*3,z*2,4),b=Math.sin(lat*18+(w-.5)*2)*.5+.5;return lerpC([202,168,112],[246,226,180],b).map(v=>v*(.95+.05*w))},
    'Thiên Vương':(x,y,z,lat)=>{const b=Math.sin(lat*10+fbm(x*2,y*2,z*2,3))*.5+.5;return lerpC([150,216,226],[186,236,240],b*.6)},
    'Hải Vương':(x,y,z,lat,_k,lon)=>{const w=fbm(x*2,y*4,z*2,4),b=Math.sin(lat*14+w*3)*.5+.5;let c=lerpC([38,72,186],[78,124,230],b);
      const dx=wrap(lon+.6),dy=(lat+.3)*3,e=dx*dx+dy*dy*3;return lerpC(c,[18,30,96],smooth(.08,.01,e))},
    'Diêm Vương':(x,y,z,lat,_k,lon)=>{const n=fbm(x*3,y*3,z*3,5);let c=lerpC([120,96,80],[216,196,170],n);
      const dx=wrap(lon-.4),dy=lat+.05,e=dx*dx*.8+dy*dy*2.4;return lerpC(c,[250,240,226],smooth(.35,.12,e))},
    'Mặt Trăng':(x,y,z,lat)=>{const n=fbm(x*2.5,y*2.5,z*2.5),m=fbm(x*1.2+4,y*1.2,z*1.2,3);let g=.55+n*.3-smooth(.55,.65,m)*.2;return[g*230,g*228,g*224]},
    'Khổng Lồ Đỏ':(x,y,z,lat)=>{const n=fbm(x*2.2,y*2.2,z*2.2,5),c=fbm(x*6+3,y*6,z*6,3);const k=.55+n*.35+c*.15;return[255*Math.min(1,k*1.15),110*k,50*k*k]}
  };
  const TEX={},SPECMAP={},JOB={};
  function texOf(name,sync){if(TEX[name])return TEX[name];
    const J=JOB[name]||(JOB[name]={d:new Uint8ClampedArray(TW*TH*3),sp:new Uint8Array(TW*TH),j:0});const g=GEN[name];
    const end=sync?TH:Math.min(TH,J.j+12);
    for(;J.j<end;J.j++){const j=J.j,lat=(.5-(j+.5)/TH)*Math.PI,cl=Math.cos(lat),sl=Math.sin(lat);
      for(let i=0;i<TW;i++){const lon=(i/TW)*Math.PI*2,k=j*TW+i;SPEC[k]=0;
        const c=g(Math.cos(lon)*cl*1.6+4,Math.sin(lon)*cl*1.6+4,sl*1.6+4,lat,k,lon);
        J.d[k*3]=c[0];J.d[k*3+1]=c[1];J.d[k*3+2]=c[2];J.sp[k]=SPEC[k]?1:0}}
    if(J.j>=TH){SPECMAP[name]=J.sp;delete JOB[name];return TEX[name]=J.d}
    return null}

  /* ---------- 3. Dựng khối cầu ---------- */
  const ATM={'Trái Đất':[120,190,255,.9],'Kim':[255,226,170,.55],'Thiên Vương':[170,240,255,.6],'Hải Vương':[110,150,255,.65],'Hoả':[255,160,120,.3],'Mộc':[255,230,200,.3],'Thổ':[255,236,190,.3]};
  const GAS={'Mộc':1,'Thổ':1,'Thiên Vương':1,'Hải Vương':1,'Kim':1};
  const cache={};
  function sphereTable(r){if(cache[r])return cache[r];const D=r*2+2,a=[];
    for(let y=0;y<D;y++)for(let x=0;x<D;x++){const nx=(x+.5-r-1)/r,ny=(y+.5-r-1)/r,q=nx*nx+ny*ny;if(q>1)continue;
      const nz=Math.sqrt(1-q);a.push(y*D+x,nx,ny,nz,0,0,Math.min(1,(1-Math.sqrt(q))*r*1.2))}
    return cache[r]={D,a:new Float32Array(a)}}
  function renderSphere(cv,name,r,rot,L,tilt=0,emissive=false){
    const T=sphereTable(r),tx=texOf(name,true),sp=SPECMAP[name],D=T.D,A=T.a;
    if(cv.width!==D){cv.width=D;cv.height=D}
    const c=cv.getContext('2d'),img=c.createImageData(D,D),o=img.data;
    const ln=Math.hypot(L[0],L[1],L[2])||1,lx=L[0]/ln,ly=L[1]/ln,lz=L[2]/ln,gas=GAS[name],earth=name==='Trái Đất';
    const hx=lx,hy=ly,hz=lz+1,hl=Math.hypot(hx,hy,hz);const ct=Math.cos(tilt),st=Math.sin(tilt);
    for(let k=0;k<A.length;k+=7){const idx=A[k],nx=A[k+1],ny=A[k+2],nz=A[k+3];
      const rx=nx*ct+ny*st,ry=-nx*st+ny*ct;const lat=Math.asin(clamp(-ry,-1,1)),lon=Math.atan2(rx,nz)+rot;
      const u=((lon/(Math.PI*2))%1+1)%1,v=.5-lat/Math.PI;const ti=Math.min(TH-1,(v*TH)|0)*TW+((u*TW)|0);
      let R=tx[ti*3],G=tx[ti*3+1],B=tx[ti*3+2];
      if(emissive){const k2=.55+.45*Math.pow(nz,.6);R*=k2;G*=k2*k2;B*=k2*k2}
      else{
        const dif=nx*lx+ny*ly+nz*lz;const lit=smooth(-.08,.25,dif)*(.25+.75*Math.max(0,dif));
        const limb=gas?Math.pow(nz,.35):Math.pow(nz,.15);const k2=(.07+lit*1.05)*limb;
        R*=k2;G*=k2;B*=k2;
        if(earth){
          if(sp[ti]&&dif>0){const sh=Math.pow(Math.max(0,(nx*hx+ny*hy+nz*hz)/hl),40)*190;R+=sh;G+=sh;B+=sh*.95}
          if(dif<-.12&&!sp[ti]&&noise(u*260,v*130,1)>.78){const n=smooth(-.12,-.35,dif)*70;R+=n*1.2;G+=n*.85;B+=n*.4}}
        const at=ATM[name];if(at){const rim=Math.pow(1-nz,3)*at[3]*smooth(-.35,.3,dif);R=mix(R,at[0],rim);G=mix(G,at[1],rim);B=mix(B,at[2],rim)}}
      const p=idx*4;o[p]=R;o[p+1]=G;o[p+2]=B;o[p+3]=255*A[k+6]}
    c.putImageData(img,0,0);return cv}
  function drawRings(c,x,y,r,front,_L,alpha=1){
    const bands=[[1.24,1.52,.55],[1.52,1.95,.9],[1.95,2.02,.05],[2.02,2.3,.7],[2.34,2.42,.35]];
    c.save();c.translate(x,y);c.rotate(-.42);c.scale(1,.28);
    c.beginPath();if(front)c.rect(-r*3,0,r*6,r*3);else c.rect(-r*3,-r*3,r*6,r*3);c.clip();
    for(const[a,b,o]of bands){const g=c.createRadialGradient(0,0,a*r,0,0,b*r);
      g.addColorStop(0,`rgba(226,204,160,${o*.75*alpha})`);g.addColorStop(.5,`rgba(244,226,186,${o*alpha})`);g.addColorStop(1,`rgba(206,182,140,${o*.7*alpha})`);
      c.beginPath();c.arc(0,0,b*r,0,Math.PI*2);c.arc(0,0,a*r,0,Math.PI*2,true);c.fillStyle=g;c.fill()}
    c.restore()}
  function glowRim(c,x,y,r,name,L){const at=ATM[name];if(!at)return;const ln=Math.hypot(L[0],L[1])||1;
    const g=c.createRadialGradient(x+L[0]/ln*r*.25,y+L[1]/ln*r*.25,r*.9,x,y,r*1.5);
    g.addColorStop(0,`rgba(${at[0]},${at[1]},${at[2]},${.32*at[3]})`);g.addColorStop(1,`rgba(${at[0]},${at[1]},${at[2]},0)`);
    c.fillStyle=g;c.beginPath();c.arc(x,y,r*1.5,0,Math.PI*2);c.fill()}

  /* ---------- 4. Canvas nền ---------- */
  const cv=document.createElement('canvas');cv.id='cosmos';
  const veil=document.createElement('div');veil.className='cosmos-veil';
  document.body.prepend(veil);document.body.prepend(cv);
  const cx=cv.getContext('2d');
  let W=0,H=0,DPR=1,stars=[],neb=null,meteors=[],dust=[],waves=[],t=0,warp=0,raf=0,frame=0;
  let LOWQ=false,fts=[],lastT=0;
  let mx=0,my=0,tmx=0,tmy=0,px=-999,py=-999,spx=-999,spy=-999,pin=false,hover=-1,scrollV=0,lastScroll=0;
  const HOOK={back:[],front:[],step:[],resize:[]};
  const LENS=[]; // {x,y,R,k} – thấu kính cố định (hố đen…)
  const SUN={x:0,y:0,r:0};
  const LAYERS=[{n:520,r:[.3,.9],p:.008,a:[.25,.7],lens:.25},{n:200,r:[.6,1.4],p:.022,a:[.4,.9],lens:.6},{n:60,r:[1.1,2.2],p:.05,a:[.6,1],lens:1}];
  const TINT=['#ffffff','#cfe8ff','#fff2d6','#d9d2ff','#ffd9e6'];
  const PL=[['Thuỷ',.16,4.2,.88,.2,0],['Kim',.23,6.5,2.25,-.08,0],['Trái Đất',.31,7.2,3.65,1,.41],['Hoả',.39,5.4,6.87,.95,.44],
    ['Mộc',.53,17,20,2.4,.05],['Thổ',.67,14,32,2.2,.47],['Thiên Vương',.8,9.5,48,1.4,1.2],['Hải Vương',.93,9.2,64,1.5,.5]];
  const OFF=PL.map(()=>document.createElement('canvas'));const ROT=PL.map(()=>Math.random()*6.28);const POS=[];

  function resize(){
    DPR=LOWQ?1:Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;
    cv.width=W*DPR;cv.height=H*DPR;cx.setTransform(DPR,0,0,DPR,0,0);
    const k=Math.min(1.4,(W*H)/(1400*800))*(LOWQ?.55:1);
    stars=[];LAYERS.forEach((L,li)=>{for(let i=0;i<L.n*k;i++)stars.push({x:Math.random()*W,y:Math.random()*H,
      r:rnd(L.r[0],L.r[1]),a:rnd(L.a[0],L.a[1]),tw:rnd(.5,2.4),ph:Math.random()*6.28,li,c:TINT[(Math.random()*TINT.length)|0],ox:0,oy:0})});
    neb=document.createElement('canvas');neb.width=W+120;neb.height=H+120;const n=neb.getContext('2d');
    [[.15,.2,'#3b2a8a'],[.85,.15,'#0f4a7a'],[.7,.85,'#6a1f5c'],[.3,.75,'#123d6e'],[.5,.45,'#2a1a5e']].forEach(([x,y,c])=>{
      const R=Math.max(W,H)*rnd(.35,.55);const g=n.createRadialGradient(x*W+60,y*H+60,0,x*W+60,y*H+60,R);
      g.addColorStop(0,c+'66');g.addColorStop(.5,c+'22');g.addColorStop(1,c+'00');n.fillStyle=g;n.fillRect(0,0,W+120,H+120)});
    n.save();n.translate(W/2+60,H/2+60);n.rotate(-.42);
    for(let i=0;i<900;i++){const x=rnd(-W,W),y=(Math.random()+Math.random()+Math.random()-1.5)*H*.12;
      n.fillStyle=`rgba(255,255,255,${rnd(.03,.16)})`;n.fillRect(x,y,rnd(.4,1.2),rnd(.4,1.2))}
    const mg=n.createLinearGradient(0,-H*.2,0,H*.2);mg.addColorStop(0,'#ffffff00');mg.addColorStop(.5,'#b9c3ff14');mg.addColorStop(1,'#ffffff00');
    n.fillStyle=mg;n.fillRect(-W,-H*.2,W*2,H*.4);n.restore();
    HOOK.resize.forEach(f=>{try{f(W,H)}catch(e){console.warn(e)}});
    if(RM)draw();
  }
  const scaleP=()=>W<760?.75:Math.min(1.6,Math.max(1,W/1300));
  function sunPos(){const small=W<760;return{x:small?W*.5:W*.8,y:small?H*.9:H*.78,R:Math.min(W,H)*(small?.55:.44)}}

  function drawSystem(){
    const S=sunPos(),tilt=.3,cxs=S.x+mx*36,cys=S.y+my*22,sp=scaleP();
    cx.save();cx.lineWidth=1;
    PL.forEach((p,i)=>{cx.beginPath();cx.ellipse(cxs,cys,p[1]*S.R,p[1]*S.R*tilt,0,0,Math.PI*2);
      cx.strokeStyle=i===hover?'rgba(110,231,255,.55)':'rgba(150,170,255,.10)';cx.lineWidth=i===hover?1.4:1;cx.stroke()});
    cx.fillStyle='rgba(200,190,170,.35)';for(let i=0;i<160;i++){const a=i*2.39996+t*.00004,rr=(.45+((i*37)%17)/17*.05)*S.R;cx.fillRect(cxs+Math.cos(a)*rr,cys+Math.sin(a)*rr*tilt,1,1)}
    cx.restore();
    POS.length=0;const pending=PL.findIndex(p=>!TEX[p[0]]);
    PL.forEach((p,i)=>{const ang=t*.00028*(6/p[3])+i*1.7,ca=Math.cos(ang),sa=Math.sin(ang);
      POS.push({i,p,x:cxs+ca*p[1]*S.R,y:cys+sa*p[1]*S.R*tilt,z:sa,L:[-ca,-sa*tilt,-sa*Math.sqrt(1-tilt*tilt)]})});
    const draw1=o=>{const p=o.p,sc=(1+o.z*.16)*(o.i===hover?1.35:1),R=Math.max(2,Math.round(p[2]*sp));
      if(!TEX[p[0]]){if(o.i===pending)texOf(p[0]);cx.fillStyle='rgba(150,160,200,.5)';cx.beginPath();cx.arc(o.x,o.y,R*sc,0,Math.PI*2);cx.fill();o.r=R*sc;return}
      if((frame+o.i)%3===0||!OFF[o.i].width||o.i===hover)renderSphere(OFF[o.i],p[0],R,ROT[o.i],o.L,p[5]);
      const d=OFF[o.i].width*sc;
      if(p[0]==='Thổ')drawRings(cx,o.x,o.y,R*sc,false);
      cx.globalAlpha=clamp(.8+o.z*.2,0,1);cx.drawImage(OFF[o.i],o.x-d/2,o.y-d/2,d,d);cx.globalAlpha=1;
      glowRim(cx,o.x,o.y,R*sc,p[0],o.L);
      if(p[0]==='Thổ')drawRings(cx,o.x,o.y,R*sc,true);
      if(p[0]==='Trái Đất'){const ma=t*.0012,mr=R*sc*2.6;const mxp=o.x+Math.cos(ma)*mr,myp=o.y+Math.sin(ma)*mr*.35;
        cx.fillStyle=Math.sin(ma)>0?'#d8d6d0':'#8a8986';cx.beginPath();cx.arc(mxp,myp,Math.max(1.2,R*sc*.27),0,Math.PI*2);cx.fill()}
      o.r=R*sc;
      if(o.i===hover){cx.font='600 11px ui-monospace,Consolas,monospace';cx.fillStyle='rgba(238,240,255,.95)';cx.textAlign='center';
        cx.fillText(p[0],o.x,o.y-R*sc-12);cx.strokeStyle='rgba(110,231,255,.6)';cx.beginPath();cx.arc(o.x,o.y,R*sc+6,0,Math.PI*2);cx.stroke()}};
    POS.filter(o=>o.z<0).forEach(draw1);
    const sr=Math.min(W,H)*(W<760?.05:.04),pul=1+Math.sin(t*.002)*.03;SUN.x=cxs;SUN.y=cys;SUN.r=sr;
    const dm=Math.hypot(spx-cxs,spy-cys),near=pin?smooth(320,40,dm):0;
    const cor=cx.createRadialGradient(cxs,cys,sr*.8,cxs,cys,sr*(6+near*3)*pul);
    cor.addColorStop(0,'rgba(255,220,140,.6)');cor.addColorStop(.25,'rgba(255,160,60,.2)');cor.addColorStop(1,'rgba(255,110,40,0)');
    cx.fillStyle=cor;cx.beginPath();cx.arc(cxs,cys,sr*(6+near*3)*pul,0,Math.PI*2);cx.fill();
    cx.save();cx.translate(cxs,cys);cx.globalCompositeOperation='lighter';
    for(let i=0;i<14;i++){const a=i/14*Math.PI*2+t*.00012*(i%2?1:-1),l=sr*(2.2+Math.sin(t*.0013+i*2.1)*.6+near*1.4);
      const g=cx.createLinearGradient(0,0,Math.cos(a)*l,Math.sin(a)*l);g.addColorStop(0,'rgba(255,210,120,.22)');g.addColorStop(1,'rgba(255,170,80,0)');
      cx.strokeStyle=g;cx.lineWidth=sr*.18;cx.beginPath();cx.moveTo(0,0);cx.lineTo(Math.cos(a)*l,Math.sin(a)*l);cx.stroke()}
    cx.restore();
    const sg=cx.createRadialGradient(cxs,cys,0,cxs,cys,sr);sg.addColorStop(0,'#fffef2');sg.addColorStop(.55,'#ffe08a');sg.addColorStop(.88,'#ffae45');sg.addColorStop(1,'#ff7a2a');
    cx.fillStyle=sg;cx.beginPath();cx.arc(cxs,cys,sr,0,Math.PI*2);cx.fill();
    cx.save();cx.beginPath();cx.arc(cxs,cys,sr,0,Math.PI*2);cx.clip();cx.globalAlpha=.16;
    for(let i=0;i<40;i++){const a=i*2.4+t*.0003,rr=sr*Math.sqrt((i*.618)%1);cx.fillStyle=i%2?'#fff3c4':'#ff9a3c';cx.beginPath();cx.arc(cxs+Math.cos(a)*rr,cys+Math.sin(a)*rr,sr*.14,0,Math.PI*2);cx.fill()}
    cx.restore();
    POS.filter(o=>o.z>=0).forEach(draw1);
    if(pin&&!RM){const vx=spx-cxs,vy=spy-cys;cx.save();cx.globalCompositeOperation='lighter';
      [[.35,10,'rgba(110,231,255,.10)'],[.6,22,'rgba(179,157,255,.08)'],[.85,6,'rgba(255,209,102,.16)'],[1.15,34,'rgba(110,231,255,.05)']].forEach(([k,r,c])=>{
        cx.fillStyle=c;cx.beginPath();cx.arc(cxs+vx*k,cys+vy*k,r*(W<760?.6:1),0,Math.PI*2);cx.fill()});cx.restore()}
  }
  const ST=()=>({W,H,t,mx,my,px:spx,py:spy,pin,frame,RM,LOWQ,scroll:scrollY||0});
  function draw(){
    cx.clearRect(0,0,W,H);
    const bg=cx.createLinearGradient(0,0,0,H);bg.addColorStop(0,'#04051a');bg.addColorStop(1,'#080a26');cx.fillStyle=bg;cx.fillRect(0,0,W,H);
    const sy=(scrollY||0);
    cx.save();cx.translate(-60+mx*-44,-60+my*-30-sy*.03);cx.globalAlpha=.9;cx.drawImage(neb,0,0);cx.restore();
    if(pin){const g=cx.createRadialGradient(spx,spy,0,spx,spy,220);g.addColorStop(0,'rgba(120,140,255,.10)');g.addColorStop(1,'rgba(120,140,255,0)');cx.fillStyle=g;cx.fillRect(spx-220,spy-220,440,440)}
    const LR=170;
    for(const s of stars){const L=LAYERS[s.li];
      let x=(s.x-mx*W*L.p-(sy*L.p*1.4))%W,y=(s.y-my*H*L.p-sy*L.p*3-scrollV*L.p*2)%H;if(x<0)x+=W;if(y<0)y+=H;
      let tx=0,ty=0,boost=0;
      if(pin){const dx=x-spx,dy=y-spy,d=Math.hypot(dx,dy);if(d<LR&&d>.1){const f=(1-d/LR);const push=f*f*46*L.lens;tx=dx/d*push;ty=dy/d*push;boost=f*.7}}
      for(const Ln of LENS){const dx=x-Ln.x,dy=y-Ln.y,d=Math.hypot(dx,dy);if(d<Ln.R&&d>.1){const f=1-d/Ln.R;const push=f*f*Ln.k;tx+=dx/d*push;ty+=dy/d*push;boost+=f*.4}}
      for(const w of waves){const dx=x-w.x,dy=y-w.y,d=Math.hypot(dx,dy),e=Math.abs(d-w.r);if(e<60&&d>.1){const f=(1-e/60)*w.a*L.lens;tx+=dx/d*f*24;ty+=dy/d*f*24;boost+=f*.6}}
      s.ox+=(tx-s.ox)*.18;s.oy+=(ty-s.oy)*.18;x+=s.ox;y+=s.oy;
      const a=Math.min(1,s.a*(RM?1:(.65+.35*Math.sin(t*.001*s.tw+s.ph)))+boost);
      cx.globalAlpha=a;cx.fillStyle=s.c;
      if(warp>0){const dx=x-W/2,dy=y-H/2,len=warp*(.04+s.li*.05);cx.strokeStyle=s.c;cx.lineWidth=s.r;cx.beginPath();cx.moveTo(x,y);cx.lineTo(x+dx*len,y+dy*len);cx.stroke()}
      else{cx.beginPath();cx.arc(x,y,s.r*(1+boost*.6),0,Math.PI*2);cx.fill();
        if(s.li===2&&s.r>1.8){cx.globalAlpha=a*.35;cx.fillRect(x-s.r*3,y-.3,s.r*6,.6);cx.fillRect(x-.3,y-s.r*3,.6,s.r*6)}}}
    cx.globalAlpha=1;
    if(pin&&!RM){cx.strokeStyle='rgba(150,180,255,.07)';cx.lineWidth=10;cx.beginPath();cx.arc(spx,spy,34,0,Math.PI*2);cx.stroke()}
    const st=ST();
    HOOK.back.forEach(f=>{try{cx.save();f(cx,st);cx.restore()}catch(e){console.warn(e)}});
    drawSystem();
    HOOK.front.forEach(f=>{try{cx.save();f(cx,st);cx.restore()}catch(e){console.warn(e)}});
    for(const w of waves){cx.strokeStyle=`rgba(110,231,255,${w.a*.35})`;cx.lineWidth=2;cx.beginPath();cx.arc(w.x,w.y,w.r,0,Math.PI*2);cx.stroke()}
    cx.globalCompositeOperation='lighter';
    for(const d of dust){cx.globalAlpha=d.l/d.L;cx.fillStyle=d.c;cx.beginPath();cx.arc(d.x,d.y,d.s*(d.l/d.L),0,Math.PI*2);cx.fill()}
    cx.globalAlpha=1;cx.globalCompositeOperation='source-over';
    for(const m of meteors){const tl=m.tail||14;
      const g=cx.createLinearGradient(m.x,m.y,m.x-m.vx*tl,m.y-m.vy*tl);g.addColorStop(0,'rgba(255,255,255,.95)');g.addColorStop(.3,m.c||'rgba(160,220,255,.6)');g.addColorStop(1,'rgba(110,231,255,0)');
      cx.strokeStyle=g;cx.lineWidth=m.w||1.6;cx.beginPath();cx.moveTo(m.x,m.y);cx.lineTo(m.x-m.vx*tl,m.y-m.vy*tl);cx.stroke();
      if(m.w>2){cx.fillStyle='#fff';cx.beginPath();cx.arc(m.x,m.y,m.w*.7,0,Math.PI*2);cx.fill()}}
  }
  function step(){t+=16;frame++;
    mx+=(tmx-mx)*.05;my+=(tmy-my)*.05;spx+=(px-spx)*.25;spy+=(py-spy)*.25;
    const sc=scrollY||0;scrollV+=((sc-lastScroll)-scrollV)*.1;lastScroll=sc;
    PL.forEach((p,i)=>ROT[i]+=.004*p[4]*(i===hover?3:1));
    if(warp>0)warp=Math.max(0,warp-.9);
    for(const m of meteors){m.x+=m.vx;m.y+=m.vy;m.l--}meteors=meteors.filter(m=>m.l>0);
    for(const d of dust){d.x+=d.vx;d.y+=d.vy;d.vx*=.96;d.vy*=.96;d.l--}dust=dust.filter(d=>d.l>0);
    for(const w of waves){w.r+=7;w.a*=.965}waves=waves.filter(w=>w.a>.03);
    if(Math.random()<.005&&meteors.length<4)meteor1();
    const st=ST();HOOK.step.forEach(f=>{try{f(st)}catch(e){console.warn(e)}})}
  function loop(now){step();draw();
    if(!LOWQ&&lastT){fts.push(now-lastT);if(fts.length===120){const a=fts.slice(20).reduce((x,y)=>x+y,0)/100;if(a>28){LOWQ=true;resize()}}}lastT=now;
    raf=requestAnimationFrame(loop)}
  function meteor1(o){meteors.push(Object.assign({x:rnd(W*.1,W*.9),y:rnd(0,H*.4),vx:rnd(6,11)*(Math.random()<.5?-1:1),vy:rnd(2.5,5),l:rnd(40,70)},o||{}))}
  function shower(n=14){const dir=Math.random()<.5?-1:1,ox=dir>0?rnd(0,W*.4):rnd(W*.6,W);
    for(let i=0;i<n;i++)setTimeout(()=>meteor1({x:ox+rnd(-W*.2,W*.2),y:rnd(-20,H*.3),vx:dir*rnd(8,13),vy:rnd(4,6),l:rnd(50,90),w:Math.random()<.2?3:1.6,tail:Math.random()<.2?22:14,
      c:['rgba(160,220,255,.6)','rgba(180,255,200,.6)','rgba(255,200,160,.6)'][i%3]}),i*rnd(60,220))}

  /* ---------- 5. Tương tác chuột ---------- */
  let lx=0,ly=0;
  addEventListener('resize',resize);
  addEventListener('pointermove',e=>{tmx=e.clientX/W-.5;tmy=e.clientY/H-.5;px=e.clientX;py=e.clientY;
    if(!pin){spx=px;spy=py}pin=true;
    const v=Math.hypot(px-lx,py-ly);if(!RM&&v>2&&dust.length<160){const n=Math.min(4,v/8|0)+1;
      for(let i=0;i<n;i++)dust.push({x:px+rnd(-3,3),y:py+rnd(-3,3),vx:rnd(-.6,.6)-(px-lx)*.04,vy:rnd(-.6,.6)-(py-ly)*.04,s:rnd(.8,2.2),l:40,L:40,c:Math.random()<.5?'#6ee7ff':Math.random()<.5?'#ffffff':'#b39dff'})}
    lx=px;ly=py;
    let h=-1;for(const o of POS){if(o.r&&Math.hypot(px-o.x,py-o.y)<o.r+10)h=o.i}hover=h},{passive:true});
  document.addEventListener('pointerleave',()=>{pin=false;hover=-1});
  addEventListener('blur',()=>{pin=false});
  addEventListener('pointerdown',e=>{if(RM)return;waves.push({x:e.clientX,y:e.clientY,r:4,a:1});
    if(hover>=0)for(let i=0;i<24;i++){const a=i/24*Math.PI*2;dust.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*rnd(1,3),vy:Math.sin(a)*rnd(1,3),s:rnd(1,2.4),l:50,L:50,c:'#ffd166'})}},{passive:true});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0;lastT=0}else if(!RM&&!raf)raf=requestAnimationFrame(loop)});

  /* ---------- 6. API ---------- */
  const IMG={};
  function sphere(name,size=64){
    if(!GEN[name])name='Mặt Trăng';const key=name+'|'+size;if(IMG[key])return IMG[key];
    const SK='lfsph4|'+key;try{const v=sessionStorage.getItem(SK);if(v)return IMG[key]=v}catch(e){}
    const ringed=name==='Thổ',R=Math.round(size/(ringed?2.6:2.3)),pad=ringed?R*1.6:R*.6,c=document.createElement('canvas');
    c.width=c.height=Math.round(R*2+pad*2+4);const g=c.getContext('2d'),m=c.width/2;
    const off=renderSphere(document.createElement('canvas'),name,R,1.2,[-.55,-.45,.7],name==='Thổ'?.47:name==='Trái Đất'?.41:0);
    if(ringed)drawRings(g,m,m,R,false);
    g.drawImage(off,m-off.width/2,m-off.height/2);glowRim(g,m,m,R,name,[-.55,-.45]);
    if(ringed)drawRings(g,m,m,R,true);
    const url=c.toDataURL('image/png');try{sessionStorage.setItem(SK,url)}catch(e){}return IMG[key]=url}
  window.COSMOS={
    warp(){if(RM)return;warp=60;const f=document.createElement('div');f.className='warp-flash';document.body.appendChild(f);setTimeout(()=>f.remove(),950)},
    meteor(n=3){for(let i=0;i<n;i++)meteor1()},
    shower,sphere,fixLinks,renderSphere,texOf,noise,fbm,
    burst(x,y,c='#ffd166',n=30){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=rnd(.5,4);dust.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,s:rnd(1,2.8),l:60,L:60,c})}},
    on(k,f){HOOK[k]&&HOOK[k].push(f)},
    ripple(x,y,a=1){if(!RM)waves.push({x,y,r:4,a})},
    sun(){return SUN},
    lens:LENS,
    get state(){return ST()},
    planets:['Thuỷ','Kim','Trái Đất','Hoả','Mộc','Thổ','Thiên Vương','Hải Vương','Diêm Vương']
  };
  resize();
  if(!RM)raf=requestAnimationFrame(loop);else draw();
  document.querySelectorAll('img[data-planet]').forEach(im=>{im.src=sphere(im.dataset.planet,+im.dataset.size||96)});
})();

