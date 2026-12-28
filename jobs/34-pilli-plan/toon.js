// Hand-made 2D cartoon rig (canvas): rubber-hose limbs, squash and stretch, own cat and mouse.
const INK='#2b1620', TAU=Math.PI*2, {sin,cos,abs,max,min,PI,hypot,sqrt,floor}=Math;
const cl=(v,a=0,b=1)=>max(a,min(b,v)), lerp=(a,b,u)=>a+(b-a)*u, seg=(t,a,b)=>cl((t-a)/(b-a));
const E={io:u=>u*u*(3-2*u),o:u=>1-(1-u)**3,i:u=>u*u*u,l:u=>u,back:u=>1+2.7*(u-1)**3+1.7*(u-1)**2,el:u=>u<=0?0:u>=1?1:2**(-9*u)*sin((u*8-.75)*TAU/3)+1};
function kf(t,k){ if(t<=k[0][0])return k[0][1]; for(let i=1;i<k.length;i++) if(t<=k[i][0]) return lerp(k[i-1][1],k[i][1],(E[k[i][2]||'io'])(seg(t,k[i-1][0],k[i][0]))); return k[k.length-1][1]; }
const rnd=s=>{let x=sin(s*127.1+311.7)*43758.5453;return x-floor(x)};
let c, LW=5;
const at=(x,y,r,sx,sy,f)=>{c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);f();c.restore();};
function shp(p,fill,shade,dx=-10,dy=-10,lw=LW,ink=INK){ c.fillStyle=fill;c.fill(p); if(shade){c.save();c.clip(p);c.translate(dx,dy);const q=new Path2D();q.rect(-4000,-4000,8000,8000);q.addPath(p);c.fillStyle=shade;c.fill(q,'evenodd');c.restore();} if(lw){c.strokeStyle=ink;c.lineWidth=lw;c.lineJoin=c.lineCap='round';c.stroke(p);} }
const ell=(x,y,rx,ry,r=0)=>{const p=new Path2D();p.ellipse(x,y,max(.1,rx),max(.1,ry),r,0,TAU);return p;};
const line=(pts,w=LW,col=INK)=>{c.beginPath();c.moveTo(...pts[0]);if(pts.length==3)c.quadraticCurveTo(...pts[1],...pts[2]);else if(pts.length==4)c.bezierCurveTo(...pts[1],...pts[2],...pts[3]);else for(const q of pts.slice(1))c.lineTo(...q);c.lineWidth=w;c.strokeStyle=col;c.lineCap=c.lineJoin='round';c.stroke();};
function tube(P,W,col,shade,capEnd){ const n=P.length,L=[],R=[]; for(let i=0;i<n;i++){const a=P[max(0,i-1)],b=P[min(n-1,i+1)],d=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/d,ny=(b[0]-a[0])/d,w=W(i/(n-1))/2;L.push([P[i][0]+nx*w,P[i][1]+ny*w]);R.push([P[i][0]-nx*w,P[i][1]-ny*w]);}
  const poly=(A,B,f)=>{c.beginPath();c.moveTo(...A[0]);A.forEach(q=>c.lineTo(...q));[...B].reverse().forEach(q=>c.lineTo(...q));c.closePath();c.fillStyle=f;c.fill();};
  c.beginPath();c.arc(P[0][0],P[0][1],W(0)/2,0,TAU);c.fillStyle=typeof col=='function'?col(0):col;c.fill();
  if(typeof col=='function'){for(let i=0;i<n-1;i++)poly(L.slice(i,i+2),R.slice(i,i+2),col(i/(n-1)));} else poly(L,R,col);
  if(shade){const lowL=L[n>>1][1]>R[n>>1][1],S=lowL?L:R,M=S.map((q,i)=>[lerp(q[0],P[i][0],.62),lerp(q[1],P[i][1],.62)]);c.globalAlpha*=.8;poly(S,M,shade);c.globalAlpha/=.8;}
  if(capEnd){c.beginPath();c.arc(P[n-1][0],P[n-1][1],W(1)/2+1,0,TAU);c.fillStyle=typeof col=='function'?col(1):col;c.fill();}
  c.strokeStyle=INK;c.lineWidth=LW;c.lineJoin=c.lineCap='round';c.beginPath();L.forEach((q,i)=>i?c.lineTo(...q):c.moveTo(...q));if(capEnd){const e=P[n-1],p=P[n-2],d=hypot(e[0]-p[0],e[1]-p[1])||1,w=W(1)/2;c.quadraticCurveTo(e[0]+(e[0]-p[0])/d*w*1.5,e[1]+(e[1]-p[1])/d*w*1.5,...R[n-1]);[...R].reverse().forEach(q=>c.lineTo(...q));}else{c.moveTo(...R[0]);R.forEach(q=>c.lineTo(...q));}c.stroke(); }
function limb(x0,y0,x1,y1,len,dir,w0,w1,col,shade){const d=hypot(x1-x0,y1-y0)||1,b=d<len?sqrt(len*len-d*d)/2:0,mx=(x0+x1)/2-(y1-y0)/d*b*dir*1.25,my=(y0+y1)/2+(x1-x0)/d*b*dir*1.25,P=[];for(let i=0;i<=16;i++){const u=i/16,v=1-u;P.push([v*v*x0+2*u*v*mx+u*u*x1,v*v*y0+2*u*v*my+u*u*y1]);}tube(P,u=>lerp(w0,w1,u),col,shade);return Math.atan2(y1-my,x1-mx);}
function hand(x,y,a,r,mode,col){ const F=mode=='fist'?[[.5,-.55,.42],[.72,0,.42],[.5,.55,.42]]:mode=='claw'?[[1.0,-.95,.36],[1.35,-.3,.38],[1.3,.4,.38],[.8,1.0,.34]]:[[.75,-.95,.36],[1.3,-.38,.38],[1.32,.3,.38],[.85,.9,.36]];
  at(x,y,a,r,r,()=>{for(const k of [1,0]){const e=k?LW/r:0;c.fillStyle=c.strokeStyle=k?INK:col;c.lineCap='round';c.beginPath();c.arc(.1,0,.78+e/2,0,TAU);c.fill();for(const f of F){c.lineWidth=f[2]*2+e;c.beginPath();c.moveTo(.2,0);c.lineTo(f[0],f[1]);c.stroke();}}
   if(mode=='claw')for(const f of F){const d=hypot(f[0],f[1]),ux=f[0]/d,uy=f[1]/d,p=new Path2D();p.moveTo(f[0]+ux*.2-uy*.2,f[1]+uy*.2+ux*.2);p.lineTo(f[0]+ux*.95,f[1]+uy*.95);p.lineTo(f[0]+ux*.2+uy*.2,f[1]+uy*.2-ux*.2);p.closePath();shp(p,'#fff',0,0,0,LW*.6/r);}
   if(mode=='fist'){c.lineWidth=.09;c.strokeStyle=INK;for(const q of [-.28,.28]){c.beginPath();c.moveTo(.45,q);c.lineTo(1.05,q*1.05);c.stroke();}} }); }
function foot(x,y,a,s,col,shade){at(x,y,a,s,s,()=>{const p=new Path2D();p.moveTo(-16,-22);p.bezierCurveTo(-26,-8,-22,2,-8,2);p.lineTo(46,2);p.bezierCurveTo(66,1,66,-24,44,-27);p.bezierCurveTo(26,-30,18,-26,14,-30);p.bezierCurveTo(6,-34,-10,-32,-16,-22);shp(p,col,shade,-2,-8,LW/s);line([[50,-1],[45,-6],[47,-13]],LW*.7/s);line([[37,-1],[32,-6],[34,-13]],LW*.7/s);});}

const CAT={hip:148,len:128,bw:70,tw:42,col:'#fbe9cf',sh:'#e2bd9a',belly:'#fffaf0',pt:'#e8893b',pt2:'#7a4a35',inner:'#f4a3a0',leg:150,arm:150,lw0:44,lw1:30,aw0:34,aw1:24,hr:25,fs:1.12,hx:14,hy:82,sho:34};
const MOU={hip:62,len:78,bw:52,tw:30,col:'#9a86c4',sh:'#7561a3',belly:'#e9dff7',inner:'#f7a9bd',leg:74,arm:110,lw0:26,lw1:19,aw0:20,aw1:15,hr:18,fs:.86,hx:6,hy:78,sho:22,mouse:1};
// p: x y s f(lip) sq rot lean hy(hip lift) fl fr hl hr (points) fla fra hla hra ht(head rot) hdx hdy turn  eyes/mouth  t(time)
function toon(K,p){ p={x:0,y:0,s:1,f:1,sq:1,rot:0,lean:0,hip:K.hip,fl:[-30,0],fr:[34,0],fla:0,fra:0,hl:[-70,-150],hr:[70,-150],ml:'open',mr:'open',ht:0,hdx:0,hdy:0,turn:.6,eo:1,px:.3,py:0,ps:1,brow:0,browy:0,lid:0,lid2:0,mouth:'smile',mo:0,ear:0,t:0,tail:[2.7,1.6,.25,5],armsBack:0,kl:-1,kr:-1,al:1,ar:-1,...p};
  c.save(); c.translate(p.x,p.y); c.scale(p.s*p.f/sqrt(p.sq)*(p.wx||1),p.s*p.sq); if(p.rot){c.translate(0,-K.hip-40);c.rotate(p.rot);c.translate(0,K.hip+40);} const lw=LW; LW=LW*(p.s<.8?.78:1)/p.s*(p.wx&&p.wx<.8?.7:1);
  const H=[p.hipx||0,-p.hip],sl=sin(p.lean),co=cos(p.lean),R=(x,y)=>[H[0]+x*co-y*sl,H[1]+x*sl+y*co],hot=p.hot||0,mix=(q)=>q;
  // tail
  {const [a0,curl,amp,spd]=p.tail,n=26,L=K.mouse?165:235,P=[];let [x,y]=R(-K.bw*.55,14),a=-a0;for(let i=0;i<=n;i++){P.push([x,y]);const u=i/n;a=-a0+curl*u*u*1.3+amp*sin(p.t*spd-u*4.2)*(.25+u);x+=cos(a)*L/n;y+=sin(a)*L/n;} if(p.tailPts)P.splice(0,P.length,...p.tailPts(R(-K.bw*.55,14)));p.tailEnd=P[P.length-1]; tube(P,u=>K.mouse?lerp(13,5,u):lerp(27,21,u),K.mouse?'#f0a0b5':u=>(u>.86||(u>.3&&u<.44)||(u>.58&&u<.72))?K.pt:K.col,0,1);}
  const S=R(0,-K.len+14),sl0=R(-K.sho,-K.len+24),sr0=R(K.sho,-K.len+24);
  const arm=(s0,h,ang,m,dir,far)=>{const a=limb(s0[0],s0[1],h[0],h[1],K.arm,dir,K.aw0,K.aw1,far?K.sh:K.col,far?0:K.sh);hand(h[0],h[1],ang==null?a:ang,K.hr,m,far?(K.paw2||(K.mouse?'#cdbfe6':'#eedbc4')):(K.paw||(K.mouse?'#e9dff7':'#fffaf0')));};
  const leg=(hx,ft,ang,dir,far)=>{const h=R(hx,14);limb(h[0],h[1],ft[0],ft[1]-20*K.fs,K.leg,dir,K.lw0,K.lw1,far?K.sh:K.col,far?0:K.sh);foot(ft[0],ft[1],ang,K.fs,far?(K.paw2||(K.mouse?'#cdbfe6':'#eedbc4')):(K.paw||(K.mouse?'#e9dff7':'#fffaf0')),far?0:'#d9c3b4');};
  if(p.ghost)for(let i=1;i<4;i++){c.globalAlpha=.16;const q=p.ghost(i);leg(-10,q[0],q[2],p.kl,1);leg(12,q[1],q[3],p.kr,1);c.globalAlpha=1;}
  arm(sl0,p.hl,p.hla,p.ml,p.al,1); if(p.armsBack)arm(sr0,p.hr,p.hra,p.mr,p.ar,0);
  leg(-K.bw*.34,p.fl,p.fla,p.kl,1); if(p.bigBack)p.bigBack();
  // body
  c.save();c.translate(...H);c.rotate(p.lean);{const b=K.bw,w=K.tw,l=K.len,q=new Path2D();q.moveTo(0,-l-16);q.bezierCurveTo(w*1.1,-l-16,w*1.15,-l*.7,b*.93,-l*.22);q.bezierCurveTo(b*1.22,b*.5,b*.55,b*.66,0,b*.66);q.bezierCurveTo(-b*.55,b*.66,-b*1.22,b*.5,-b*.93,-l*.22);q.bezierCurveTo(-w*1.15,-l*.7,-w*1.1,-l-16,0,-l-16);shp(q,K.col,K.sh,b*.24,-b*.16,0);c.save();c.clip(q);c.fillStyle=K.belly;c.fill(ell(b*.32,-l*.1,b*.62,l*.62));if(!K.mouse){c.fillStyle=K.pt;c.fill(ell(-b*.95,-l*.42,b*.55,l*.32,.4));c.fillStyle=K.pt2;c.fill(ell(-b*.9,b*.35,b*.42,b*.42));}c.restore();c.strokeStyle=INK;c.lineWidth=LW;c.stroke(q);}c.restore();
  leg(K.bw*.3,p.fr,p.fra,p.kr,0);
  const scarf=()=>{at(...R(0,-K.len+2),p.lean,1,1,()=>{const col=K.mouse||K.dog?'#e2372f':'#2f9a62',w=K.tw*1.18,q=new Path2D();if(K.mouse){const f=sin(p.t*(p.wind?22:3))*8,d=p.wind||0;const k=new Path2D();k.moveTo(-w*.6,0);k.quadraticCurveTo(-w-30-d*30,14-d*10+f,-w-34-d*66,52-d*52+f*1.6);k.lineTo(-w-4-d*66,60-d*36+f*1.6);k.quadraticCurveTo(-w*.6-d*16,30,-w*.1,14);k.closePath();shp(k,col,'#b0211f',4,-8);}q.moveTo(-w,-8);q.quadraticCurveTo(0,16,w,-8);q.lineTo(w*1.02,10);q.quadraticCurveTo(0,38,-w*1.02,10);q.closePath();shp(q,col,K.mouse||K.dog?'#b0211f':'#1f7547',0,-9);if(!K.mouse){shp(ell(6,30,13,13),'#ffcf3f','#d99a1c',-3,-4);line([[-1,33],[13,33]],LW*.7);}});};
  // head
  const hp=R(K.hx+p.hdx,-K.len-K.hy+p.hdy); const head=()=>{c.save();c.translate(...hp);c.rotate(p.lean*.35+p.ht);if(p.hs)c.scale(p.hs[0],p.hs[1]);K.head?K.head(p,K):K.mouse?mouseHead(p,K):catHead(p,K);c.restore();};
  scarf(); if(!p.armsBack&&!p.armFront)arm(sr0,p.hr,p.hra,p.mr,p.ar,0); head(); if(p.armFront)arm(sr0,p.hr,p.hra,p.mr,p.ar,0); if(p.over)p.over(hp);
  LW=lw; c.restore(); }
function eyes(p,ex,ey,gap,rx,ry,lidCol,scl){ for(const s of [-1,1]){const x=ex+s*gap,k=p.pop?1+p.pop*.55:1,w=rx*(s*p.turn>0?.9:1)*k,h=ry*k,y=ey-(p.pop||0)*18; if(p.eo<=.06){line([[x-w*.9,y+4],[x,y+h*(p.sleep?.42:-.42)],[x+w*.9,y+4]],LW*1.35);continue;}
   if(p.spin){shp(ell(x,y,w,h),scl);c.beginPath();for(let i=0;i<46;i++){const r=i/46*w*.85,a=i*.42+p.t*9*s;c.lineTo(x+cos(a)*r,y+sin(a)*r*h/w);}c.lineWidth=LW*.75;c.strokeStyle=INK;c.stroke();continue;}
   const q=ell(x,y+(1-min(1,p.eo))*h*.35,w,h*p.eo);shp(q,scl,'#cfd6e6',0,7,0);c.save();c.clip(q);const px=x+p.px*w*.52,py=y+p.py*h*.5,ps=p.ps;c.fillStyle='#1b1016';c.fill(ell(px,py,w*.47*ps,h*.46*ps));c.fillStyle='#fff';c.fill(ell(px-w*.13*ps,py-h*.18*ps,w*.17*ps,h*.14*ps));
   const l=s<0?p.lid:(p.lid2||p.lid);if(l){c.save();c.translate(x,y-h*p.eo+l*h*2*p.eo);c.rotate(-p.brow*.4*s);c.fillStyle=lidCol(s);c.fillRect(-w*2,-h*3,w*4,h*3);line([[-w*2,0],[w*2,0]],LW);c.restore();}c.restore();c.lineWidth=LW;c.strokeStyle=INK;c.stroke(q);
   const by=y-h*p.eo-11-p.browy*14;at(x,by,-p.brow*.5*s,1,1,()=>line([[-w*.75,3],[0,-9],[w*.75,3]],LW*1.7)); } }
function mouthOpen(mx,my,w,o,fang,skin,sh){ const d=o*95+8; const j=new Path2D();j.moveTo(mx-w-13,my-4);j.bezierCurveTo(mx-w-10,my+d+30,mx+w+10,my+d+30,mx+w+13,my-4);j.closePath();shp(j,skin,sh,0,-9); const q=new Path2D();q.moveTo(mx-w,my-4);q.bezierCurveTo(mx-w*.95,my+d*1.18,mx+w*.95,my+d*1.18,mx+w,my-4);q.closePath();shp(q,'#6d1426',0,0,0,LW*.9);c.save();c.clip(q);c.fillStyle='#f0687a';c.fill(ell(mx+2,my+d*.92,w*.66,d*.42));c.fillStyle='#fff';if(fang){for(const s of [-1,1]){c.beginPath();c.moveTo(mx+s*w*.86,my-6);c.lineTo(mx+s*w*.6,my+min(34,d*.5));c.lineTo(mx+s*w*.36,my-6);c.fill();}}else c.fillRect(mx-w*.36,my-6,w*.72,min(20,d*.4)+6);c.restore(); }
function grin(mx,my,w,h){const q=new Path2D();q.moveTo(mx-w,my-6);q.quadraticCurveTo(mx,my+h*.5,mx+w,my-6);q.quadraticCurveTo(mx+w*.9,my+h*1.5,mx,my+h*1.55);q.quadraticCurveTo(mx-w*.9,my+h*1.5,mx-w,my-6);shp(q,'#fff','#d5dbea',0,-6);c.save();c.clip(q);const nt=w<50?2:4;for(let i=-nt;i<=nt;i++)line([[mx+i*w*.21*4/(nt==2?2.4:4),my-10],[mx+i*w*.19*4/(nt==2?2.4:4),my+h*1.8]],LW*.55);line([[mx-w,my+h*.42],[mx,my+h*1.15],[mx+w,my+h*.42]],LW*.55);c.restore();}
function catHead(p,K){ const fx=p.turn*26; for(const s of [-1,1])at(s*54+fx*.25,-52,s*(.12+p.ear),1,1,()=>{const q=new Path2D();q.moveTo(-34,22);q.quadraticCurveTo(-26,-40,s*14,-82);q.quadraticCurveTo(32,-34,36,22);q.closePath();shp(q,s<0?K.pt2:K.pt,s<0?(K.pt2s||'#5a3325'):(K.pts||'#c56a24'),-7,4);const i=new Path2D();i.moveTo(-15,14);i.quadraticCurveTo(-10,-26,s*11,-52);i.quadraticCurveTo(18,-20,18,14);i.closePath();shp(i,K.inner,0,0,0,0);});
  const q=new Path2D();q.moveTo(0,-76);q.bezierCurveTo(58,-78,94,-44,96,-2);q.lineTo(120,14);q.lineTo(98,20);q.lineTo(113,40);q.lineTo(86,40);q.bezierCurveTo(62,66,30,70,0,70);q.bezierCurveTo(-30,70,-62,66,-86,40);q.lineTo(-113,40);q.lineTo(-98,20);q.lineTo(-120,14);q.lineTo(-96,-2);q.bezierCurveTo(-94,-44,-58,-78,0,-76);
  const jaw=()=>{shp(q,K.col,K.sh,7,-9,0);c.save();c.clip(q);c.fillStyle=K.pt;c.fill(ell(fx+44,-34,54,58,.3));c.fillStyle=K.pt2;c.fill(ell(-92+fx*.3,-52,34,34));c.restore();c.lineWidth=LW;c.strokeStyle=INK;c.stroke(q);};
  jaw(); if(p.mouth=='open')mouthOpen(fx*1.4,40,44,p.mo,1,K.belly,K.sh);
  eyes(p,fx,-16,30,29,38,s=>s>0?K.pt:K.col,'#fffbe6'); const mx=fx*1.4;
  if(p.mouth=='grin')grin(mx,38,62,22); if(p.mouth=='flat')line([[mx-26,54],[mx,50],[mx+26,55]],LW*1.1); if(p.mouth=='wavy')line([[mx-34,54],[mx-10,38],[mx+10,66],[mx+34,50]],LW*1.1);
  for(const s of [-1,1]){shp(ell(mx+s*21,29,27,19,s*.15),K.muz||'#fffaf0',K.sh,0,-6);for(const w of [-1,0,1])line([[mx+s*36,28+w*6],[mx+s*78,22+w*13],[mx+s*108,26+w*22+sin(p.t*7+w)*2]],LW*.5);for(const d of [[14,26],[24,32],[27,23]]){c.fillStyle=INK;c.fill(ell(mx+s*d[0],d[1],2,2));}}
  if(p.mouth=='smile'){line([[mx-40,38],[mx-21,58],[mx,45]],LW*1.1);line([[mx,45],[mx+21,58],[mx+40,38]],LW*1.1);}
  const n=new Path2D();n.moveTo(mx-15,6);n.quadraticCurveTo(mx,-1,mx+15,6);n.quadraticCurveTo(mx+12,17,mx,22);n.quadraticCurveTo(mx-12,17,mx-15,6);shp(n,'#ef6b7b','#c64a60',2,-4);c.fillStyle='#fff';c.fill(ell(mx-5,7,4,2.4)); }
function mouseHead(p,K){ const fx=p.turn*24; for(const s of [-1,1])at(s*70+fx*-.35,-66,s*p.ear,1,1,()=>{shp(ell(0,0,58,60),K.col,K.sh,-5,-8);shp(ell(s*3,4,39,42),K.inner,'#e2859f',-4,-6,0);});
  const q=new Path2D();q.moveTo(0,-74);q.bezierCurveTo(54,-74,84,-40,84,4);q.bezierCurveTo(84,46,48,66,0,66);q.bezierCurveTo(-48,66,-84,46,-84,4);q.bezierCurveTo(-84,-40,-54,-74,0,-74);
  shp(q,K.col,K.sh,8,-8);
  c.save();c.clip(q);c.fillStyle=K.belly;c.fill(ell(fx*1.5,42,60,40));c.fillStyle='rgba(245,120,150,.45)';for(const s of [-1,1])c.fill(ell(fx*1.3+s*52,26,15,10));c.restore();
  for(const d of [[-10,-96],[4,-104],[18,-94]])line([[2,-70],[d[0]*.5,-84],d],LW*1.2);
  if(p.mouth=='open')mouthOpen(fx*1.7,34,32,p.mo,0,K.belly,K.sh);
  eyes(p,fx,-16,27,25,37,()=>K.col,'#ffffff'); const mx=fx*1.7;
  if(p.mouth=='grin'){grin(mx,30,38,15);} if(p.mouth=='wavy')line([[mx-26,44],[mx-8,32],[mx+8,54],[mx+26,42]],LW*1.1); if(p.mouth=='o')shp(ell(mx,46,9,11),'#6d1426');
  if(p.mouth=='smile'||p.mouth=='chew'){const w=p.mouth=='chew'?p.mo*7:0;const b=new Path2D();b.rect(mx-9,38,18,17-w);shp(b,'#fff',0,0,0,LW*.8);line([[mx,39],[mx,53-w]],LW*.6);line([[mx-32,30-w],[mx,52+w],[mx+32,30-w]],LW*1.1);}
  if(p.tongue){shp(ell(mx+8,54,12,17,-.2),'#f0687a');line([[mx-28,32],[mx,48],[mx+28,32]],LW*1.1);}
  for(const s of [-1,1])for(const w of [-1,1])line([[mx+s*20,24+w*4],[mx+s*50,20+w*10],[mx+s*76,22+w*17+sin(p.t*9+w)*3]],LW*.45);
  if(p.puff){for(const s of [-1,1])shp(ell(mx+s*32,34,20+p.puff*6,17+p.puff*6),K.belly,0,0,0,LW*.7);}
  shp(ell(mx,14,14,11),'#e8455f','#b52b46',2,-3);c.fillStyle='#fff';c.fill(ell(mx-4,10,4,3)); }
// props and effects
function laddu(x,y,r,bite=0,rot=0){at(x,y,rot,1,1,()=>{const q=new Path2D();if(bite){q.arc(0,0,r,-.55+bite*.9,-1.35-bite*.4+TAU);const a=-1.35-bite*.4,b=-.55+bite*.9;q.quadraticCurveTo(cos(a)*r*.5,sin(a)*r*.6,cos((a+b)/2)*r*.45,sin((a+b)/2)*r*.45);q.quadraticCurveTo(cos(b)*r*.55,sin(b)*r*.45,cos(b)*r,sin(b)*r);}else q.arc(0,0,r,0,TAU);shp(q,'#ffb02e','#e07f14',-r*.16,-r*.18,LW);c.save();c.clip(q);for(let i=0;i<46;i++){const a=rnd(i)*TAU,d=sqrt(rnd(i+90))*r*.96;c.fillStyle=i%9==0?'#7ea23a':i%5==0?'#fff0c0':i%2?'#ffcf62':'#ee9420';c.fill(ell(cos(a)*d,sin(a)*d,r*.09,r*.075,a));}c.restore();c.fillStyle='rgba(255,255,255,.55)';c.fill(ell(-r*.38,-r*.45,r*.2,r*.12,-.6));});}
function pot(x,y,s,rot=0,cop=0){at(x,y,rot,s,s,()=>{const l=LW;LW=l/s;const q=new Path2D();q.moveTo(-34,-96);q.bezierCurveTo(-34,-78,-72,-72,-72,-38);q.bezierCurveTo(-72,-6,-40,0,0,0);q.bezierCurveTo(40,0,72,-6,72,-38);q.bezierCurveTo(72,-72,34,-78,34,-96);q.closePath();shp(q,cop?'#d9733f':'#f0b73a',cop?'#a94c26':'#c07f17',-16,-9);c.fillStyle='rgba(255,255,255,.6)';c.fill(ell(-38,-48,8,18,.35));line([[-68,-52],[0,-40],[68,-52]],LW*.6,cop?'#8a3a1c':'#96600f');const r=new Path2D();r.roundRect(-46,-110,92,16,8);shp(r,cop?'#e88a56':'#ffd05e',cop?'#a94c26':'#c98a1d',0,-6);LW=l;});}
function burst(x,y,r,a,col='#fff',col2='#ffd23c',n=11){at(x,y,a,1,1,()=>{for(const [k,f] of [[1,col2],[.62,col]]){const q=new Path2D();for(let i=0;i<n*2;i++){const R=(i%2?r*.52:r*(.85+.3*rnd(i)))*k,b=i/n*PI;q.lineTo(cos(b)*R,sin(b)*R);}q.closePath();shp(q,f,0,0,0,k==1?LW*1.2:0);}});}
function star(x,y,r,a=0,col='#ffe04a'){at(x,y,a,1,1,()=>{const q=new Path2D();for(let i=0;i<10;i++){const R=i%2?r*.45:r,b=i/5*PI-PI/2;q.lineTo(cos(b)*R,sin(b)*R);}q.closePath();shp(q,col,'#f0a81e',-r*.14,-r*.14,LW*.8);});}
function dust(x,y,u,s=1,seed=0){if(u<=0||u>=1)return;for(let i=0;i<7;i++){const a=PI+rnd(seed+i)*PI,d=s*E.o(u)*(40+80*rnd(seed+i+20)),r=s*(16+20*rnd(seed+i+40))*(1-u*.8);c.globalAlpha=1-u*u;shp(ell(x+cos(a)*d*1.3,y+sin(a)*d*.5-r*.5,r,r*.88),'#f7e6d2','#d9bfa6',-r*.2,-r*.2,LW*.7);}c.globalAlpha=1;}
const shadow=(x,y,w,a=.28)=>{c.fillStyle=`rgba(50,12,20,${a})`;c.fill(ell(x,y,w,w*.14));};
function sweat(x,y,s,u){if(u<=0||u>=1)return;at(x,y,0,s,s,()=>{const q=new Path2D();q.moveTo(0,-16);q.quadraticCurveTo(12,4,0,10);q.quadraticCurveTo(-12,4,0,-16);shp(q,'#9fe0ff','#5bb4e6',-3,-3,LW*.6/s);});}

const DOG={...CAT,dog:1,hip:158,len:150,bw:98,tw:74,col:'#b9773f',sh:'#8c5428',belly:'#ecd3ad',pt:'#a5652f',pt2:'#7c4723',lw0:58,lw1:40,aw0:52,aw1:38,hr:34,fs:1.4,hy:84,sho:56,arm:170,leg:160,paw:'#f0dcbc',paw2:'#cfae84'};
DOG.head=(p,K)=>{ const fx=p.turn*26,mx=fx*1.4; const q=new Path2D();q.moveTo(0,-84);q.bezierCurveTo(66,-86,98,-50,100,-4);q.bezierCurveTo(128,40,104,92,54,88);q.quadraticCurveTo(0,98,-54,88);q.bezierCurveTo(-104,92,-128,40,-100,-4);q.bezierCurveTo(-98,-50,-66,-86,0,-84);
  shp(q,K.col,K.sh,9,-11,0);c.save();c.clip(q);c.fillStyle=K.belly;c.fill(ell(mx,50,88,56));c.fillStyle=K.pt2;c.fill(ell(fx-40,-20,40,48));c.restore();c.lineWidth=LW;c.strokeStyle=INK;c.stroke(q);
  if(p.mouth=='open')mouthOpen(mx,54,56,p.mo,1,K.belly,K.sh);
  eyes(p,fx,-20,33,30,36,s=>s<0?K.pt2:K.col,'#fffbe6');
  if(p.mouth=='grin'){grin(mx,48,74,24);} if(p.mouth=='flat'||p.mouth=='smile'){const b=p.mouth=='smile'?-12:12;line([[mx-52,62],[mx,62-b*1.6],[mx+52,62]],LW*1.2);for(const s of [-1,1]){const f=new Path2D();f.moveTo(mx+s*40-9,62);f.lineTo(mx+s*40,38);f.lineTo(mx+s*40+9,62);f.closePath();shp(f,'#fff',0,0,0,LW*.7);}}
  if(p.mouth=='chew'){const w=p.mo*8;line([[mx-50,54-w],[mx,70+w],[mx+50,54-w]],LW*1.2);}
  for(const s of [-1,1])shp(ell(mx+s*30,32,37,25,s*.2),K.belly,'#d3b083',0,-7);
  shp(ell(mx,6,24,17),'#33201f','#170c0d',2,-4);c.fillStyle='#fff';c.fill(ell(mx-7,0,7,4));
  for(const s of [-1,1])at(s*80+fx*.2,-66,s*(.25+(p.ear||0)),s,1,()=>{const e=new Path2D();e.moveTo(-26,-12);e.quadraticCurveTo(10,-46,40,-10);e.quadraticCurveTo(66,40,40,82);e.quadraticCurveTo(14,74,8,30);e.quadraticCurveTo(-4,6,-26,-12);shp(e,K.pt2,'#553018',-8,-6);});
  if(p.drool)for(const s of [-1,1])shp(ell(mx+s*46,76+p.drool*18,6,12+p.drool*14),'#bfe8ff',0,0,0,LW*.6); };
const tint=(K,q)=>({...K,...q});
const SOOT=tint(CAT,{col:'#453b40',sh:'#2d2529',belly:'#574b50',pt:'#383033',pt2:'#2a2225',pts:'#1f191b',pt2s:'#1f191b',inner:'#6b4a4c',paw:'#574b50',paw2:'#3a3135',muz:'#655a5e'});
const WET=tint(CAT,{col:'#dccdb8',sh:'#b59c84',belly:'#e8e2d8',pt:'#c4743a',pt2:'#66402f',paw:'#e8e2d8',paw2:'#cbb9a4',muz:'#ece5da',bw:60,tw:36});
