// "Laddu Donga": six scenes, all drawn in code. Times in seconds.
const W=1920,Hh=1080,FL=770;
const CUT={T:0,A:2,B:8,C:11,D:15.6,E:19.6,F:24.6,END:28.4};
const off=(w,h,f)=>{const v=document.createElement('canvas');v.width=w;v.height=h;const o=c;c=v.getContext('2d');f();c=o;return v;};
const grad=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,k])=>g.addColorStop(o,k));return g;}, rg=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([o,k])=>g.addColorStop(o,k));return g;};
const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p;};
const BL=3.2; // thinner, softer line for background
function room(w){ c.fillStyle=grad(0,0,0,FL,[0,'#5fa9a5'],[.55,'#7cc4b8'],[1,'#8fd0c0']);c.fillRect(0,0,w,FL);
  for(let i=0;i<w/7;i++){c.globalAlpha=.05+.06*rnd(i);c.fillStyle=i%2?'#ffffff':'#2f7d80';const x=rnd(i+5)*w,y=rnd(i+9)*560;c.fill(ell(x,y,40+90*rnd(i+3),6+12*rnd(i+4),rnd(i+7)*.5-.25));}c.globalAlpha=1;
  c.fillStyle=grad(0,590,0,FL,[0,'#c4603d'],[1,'#a94a30']);c.fillRect(0,590,w,FL-590);c.fillStyle='#fff3df';c.fillRect(0,582,w,9);
  c.strokeStyle='#fff3df';c.lineWidth=4;c.lineCap='round';for(let x=30;x<w;x+=80){c.beginPath();c.moveTo(x,640);c.quadraticCurveTo(x+20,600,x+40,640);c.quadraticCurveTo(x+20,680,x,640);c.stroke();c.fillStyle='#fff3df';c.fill(ell(x+20,640,5,5));c.fill(ell(x+60,640,4,4));c.beginPath();c.moveTo(x+48,640);c.lineTo(x+72,640);c.stroke();}
  c.fillStyle=grad(0,FL,0,Hh,[0,'#8f3f2c'],[.12,'#b5563a'],[1,'#d1744c']);c.fillRect(0,FL,w,Hh-FL+200);c.fillStyle='rgba(60,15,20,.35)';c.fillRect(0,FL,w,8);
  for(let i=0;i<w/16;i++){c.globalAlpha=.07;c.fillStyle=i%2?'#ffd9b0':'#6a2418';c.fill(ell(rnd(i+50)*w,FL+20+rnd(i+60)*300,50+80*rnd(i),3+6*rnd(i+2)));}c.globalAlpha=1;}
function windowB(x,y){LW=BL;shp(rr(x-14,y-14,308,368,10),'#8a5231','#69391f',-8,-8);c.save();c.beginPath();c.rect(x,y,280,340);c.clip();c.fillStyle=grad(0,y,0,y+340,[0,'#7fd0f2'],[.7,'#fdf0c4'],[1,'#fbe3a0']);c.fillRect(x,y,280,340);c.fillStyle='#fff8d8';c.fill(ell(x+205,y+80,36,36));c.fillStyle='#5fae5a';c.fill(ell(x+60,y+345,150,70));c.fillStyle='#4a9650';c.fill(ell(x+240,y+350,130,60));line([[x+90,y+330],[x+110,y+220],[x+96,y+130]],11,'#8a6238');for(let i=0;i<7;i++){const a=-2.9+i*.45;line([[x+96,y+130],[x+96+cos(a)*50,y+118+sin(a)*40],[x+96+cos(a)*88,y+140+sin(a)*30]],10,i%2?'#3f8f49':'#57a852');}c.restore();for(let i=1;i<4;i++)shp(rr(x+i*70-6,y,12,340,3),'#8a5231','#69391f',-3,0);shp(rr(x-28,y+340,336,22,6),'#a5673f','#7a4526',0,-8);}
function shelf(x,y,w,s){LW=BL;for(const b of [x+30,x+w-40]){const q=new Path2D();q.moveTo(b,y+16);q.lineTo(b+16,y+16);q.lineTo(b+8,y+70);q.closePath();shp(q,'#7a4526');}for(let i=0;i<w/112-.6;i++){const X=x+62+i*112,k=floor(rnd(s+i)*4);if(k<2)pot(X,y,.78+.25*rnd(s+i+4),0,k);else if(k==2){shp(rr(X-32,y-92,64,92,14),'#e9f3ee','#b9cfc8',-10,0);shp(rr(X-36,y-106,72,20,6),'#c23b33','#8f2622',0,-6);c.fillStyle='#e0a03a';c.fill(rr(X-26,y-52,52,46,10));}else{for(let j=0;j<4;j++)shp(rr(X-38+j*2,y-22-j*20,76-j*4,20,6),'#d8dde2','#9fa9b3',0,-6);}}shp(rr(x,y,w,18,5),'#a5673f','#7a4526',0,-7);}
function stove(x,y){LW=BL;const q=new Path2D();q.moveTo(x-150,y);q.lineTo(x-140,y-120);q.quadraticCurveTo(x-132,y-140,x-110,y-140);q.lineTo(x+110,y-140);q.quadraticCurveTo(x+132,y-140,x+140,y-120);q.lineTo(x+150,y);q.closePath();shp(q,'#c98f68','#9c6644',-18,-6);const d=new Path2D();d.moveTo(x-70,y);d.quadraticCurveTo(x-70,y-96,x,y-96);d.quadraticCurveTo(x+70,y-96,x+70,y);d.closePath();shp(d,'#2d1512');c.fillStyle='#fff3df';for(let i=0;i<9;i++){const a=PI+i/8*PI;c.fill(ell(x+cos(a)*92,y-10+sin(a)*104,5,5));}pot(x,y-136,1.35,0,1);}
function fire(x,y,t){for(const [k,f] of [[1,'#ff7a1e'],[.68,'#ffb52e'],[.38,'#fff0a0']]){const q=new Path2D();q.moveTo(x-46*k,y);for(let i=0;i<5;i++){const X=x-46*k+(i+.5)*92*k/5;q.quadraticCurveTo(X-9*k,y-(34+22*sin(t*13+i*2))*k,X,y-(58+20*sin(t*11+i*1.7))*k*(i%2?.7:1));q.quadraticCurveTo(X+4,y-20*k,X+9*k,y-14*k);}q.lineTo(x+46*k,y);q.closePath();c.fillStyle=f;c.fill(q);}for(const a of [-.2,.16])at(x,y-6,a,1,1,()=>shp(rr(-60,-8,120,15,7),'#7a4526','#53290f',0,-5,BL));}
function sack(x,y){LW=BL;const q=new Path2D();q.moveTo(x-80,y);q.bezierCurveTo(x-112,y-60,x-86,y-150,x-52,y-164);q.lineTo(x+52,y-164);q.bezierCurveTo(x+86,y-150,x+112,y-60,x+80,y);q.closePath();shp(q,'#dcc08e','#b5945e',-18,-6);shp(ell(x,y-164,56,17),'#b5945e');shp(ell(x,y-168,46,14),'#fffaf0','#e4dccb',0,-5);}
function chilli(x,y){line([[x,y-90],[x,y+130]],4,'#6b4a2c');for(let i=0;i<14;i++){const s=i%2?1:-1,Y=y+i*9;at(x,Y,s*.5,1,1,()=>{const q=new Path2D();q.moveTo(-5,0);q.quadraticCurveTo(s*16,22,s*6,52);q.quadraticCurveTo(-s*6,24,-5,0);shp(q,i%3?'#d8322b':'#b8241f',0,0,0,2.4);});}}
function hole(x,y,w,h){const q=new Path2D();q.moveTo(x-w,y);q.lineTo(x-w,y-h*.55);q.bezierCurveTo(x-w,y-h*1.12,x+w,y-h*1.12,x+w,y-h*.55);q.lineTo(x+w,y);q.closePath();return q;}
const HOLE=[210,FL+4,84,208];
let KIT,KITB,RUN,TITLE,GR;
function init(){ KIT=off(2300,1280,()=>{room(2300);windowB(420,130);shelf(850,360,470,3);shelf(1390,300,360,11);chilli(1345,150);stove(1960,FL+30);sack(740,FL+24);LW=5;shp(hole(HOLE[0],HOLE[1],HOLE[2]+13,HOLE[3]+13),'#7d3521',0,0,0,BL);shp(hole(...HOLE),'#200d12',0,0,0,BL);
    const g=c.createLinearGradient(520,200,900,1000);g.addColorStop(0,'rgba(255,240,180,.42)');g.addColorStop(1,'rgba(255,240,180,0)');c.fillStyle=g;c.beginPath();c.moveTo(420,130);c.lineTo(700,130);c.lineTo(1280,1080);c.lineTo(760,1080);c.closePath();c.fill();
    c.fillStyle=rg(1960,700,620,[0,'rgba(255,150,50,.38)'],[1,'rgba(255,150,50,0)']);c.fillRect(1300,0,1000,1280);});
  KITB=off(1150,640,()=>{c.filter='blur(5px)';c.drawImage(KIT,0,0,1150,640);});
  RUN=off(3840,1280,()=>{room(3840);windowB(260,130);shelf(720,350,470,3);sack(1330,FL+22);chilli(1500,150);shelf(1660,320,360,11);windowB(2180,130);shelf(2620,360,470,23);stove(3290,FL+26);chilli(3560,160);fire(3290,FL+22,1);});
  GR=off(480,270,()=>{const d=c.createImageData(480,270);for(let i=0;i<d.data.length;i+=4){const v=120+rnd(i*.37)*30;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=16;}c.putImageData(d,0,0);}); }
const cam=(cx,cy,z,f)=>{c.save();c.translate(W/2,Hh/2);c.scale(z,z);c.translate(-cx,-cy);f();c.restore();};
const shake=(u,t0,d,a)=>{const k=u<t0||u>t0+d?0:(1-(u-t0)/d)**2*a;return [k*sin(u*95),k*cos(u*117)];};
const run=(ph,A,L)=>{const f=(q)=>[A*cos(q),sin(q)<0?L*sin(q):0],a=(q)=>sin(q)<0?.75*-sin(q)*(cos(q)<0.3?1:-.4):(cos(q)>.6?-.25:0);return {fl:f(ph),fr:f(ph+PI),fla:a(ph),fra:a(ph+PI)};};
const MS=.58, LR=74; // laddu radius in mouse units
const carry=(p={})=>({armsBack:1,hl:[-52,-318],hr:[60,-318],hla:-1.7,hra:-1.4,al:-1,ar:1,bigBack(){laddu(4,-384,LR,p.bite||0,p.lr||0);},...p});
function iris(x,y,r){c.fillStyle='#1a0b12';c.beginPath();c.rect(0,0,W,Hh);c.arc(x,y,max(0,r),0,TAU,true);c.fill();}
function speed(u,n=16,a=.5){for(let i=0;i<n;i++){const y=60+rnd(i)*960,l=200+rnd(i+30)*500,x=W+600-((u*(3600+1500*rnd(i+8))+rnd(i+60)*3400)%3400);c.globalAlpha=a*(.4+.6*rnd(i+3));line([[x,y],[x+l,y]],3+rnd(i+2)*5,'#fff');}c.globalAlpha=1;}
function trap(x,y,s,shut){at(x,y,0,s,s,()=>{const l=LW;LW=l/s;shp(rr(-62,-16,124,16,5),'#c98f58','#96602f',0,-6);if(shut){line([[18,-16],[18,-44],[-30,-44],[-30,-16]],7,'#8c97a3');}else line([[-10,-16],[-4,-74],[34,-74],[30,-16]],7,'#8c97a3');shp(ell(26,-18,10,6),'#ffe04a');LW=l;});}
// ---------- scenes ----------
function sT(u){ const g=E.o(seg(u,0,.4));for(let i=9;i>=0;i--){c.fillStyle=['#f6b93b','#e2572b','#8f1f2e'][i%3];c.fill(ell(W/2,560,(i+1)*135+sin(u*3)*10,(i+1)*135+sin(u*3)*10));}
  const pk=E.back(seg(u,.35,.8));toon(CAT,{x:470,y:1350-pk*300,s:1.42,t:u,turn:.9,px:.8,py:-.1,lid:.2,brow:.7,mouth:'grin',hl:[-80,-230],hr:[120,-270],ml:'claw',mr:'claw',armFront:1});
  const m=E.back(seg(u,.6,1));toon(MOU,{x:1500,y:1330-m*330,s:1.3,f:-1,t:u,...carry(),turn:.2,px:.2,mouth:'grin',lr:u});
  const s=E.back(seg(u,.05,.45));at(W/2,190,-.035,s*.94,s*.94,()=>{c.textAlign='center';c.textBaseline='middle';c.font="190px 'Chango'";c.lineJoin='round';for(const [dy,w,k] of [[14,52,'#3a0d1a'],[0,40,'#3a0d1a'],[0,22,'#fff3df']]){c.lineWidth=w;c.strokeStyle=k;c.strokeText('Laddu Donga',0,dy);}c.fillStyle=grad(0,-90,0,90,[0,'#ffcb3d'],[1,'#ef6a1f']);c.fillText('Laddu Donga',0,0);});
  if(u>1.62)iris(W/2,560,1250*(1-E.i(seg(u,1.62,1.98)))); }
const stack=(x,y,top)=>{LW=5;shp(rr(x-135,y-40,270,20,6),'#a5673f','#7a4526',0,-7);for(const s of [-1,1])shp(rr(x+s*90-14,y-22,28,24,4),'#7a4526','#5a2f17',0,-6);shp(ell(x,y-46,132,20),'#ffd05e','#c98a1d',0,-6);const r=41;for(const [a,b] of [[-82,0],[0,0],[82,0],[-41,-1],[41,-1],...(top?[[0,-2]]:[])])laddu(x+a,y-46-r+b*69,r,0,a);};
const bub=(x,y,r)=>{c.globalAlpha=.85;shp(ell(x,y,r,r),'rgba(190,235,255,.55)',0,0,0,3.5);c.fillStyle='#fff';c.fill(ell(x-r*.35,y-r*.4,r*.2,r*.13,-.6));c.globalAlpha=1;};
function sA(u){ const mx=kf(u,[[0,520],[1,560],[2.7,860],[4,900],[5,980],[6,1010]]),z=kf(u,[[0,1.3],[.9,1.25],[2.4,1.12],[4.3,1.12],[4.9,1.22],[6,1.3]]);
 cam(max(W/2/z,mx),kf(u,[[0,650],[2.5,640],[6,650]]),z,()=>{ c.drawImage(KIT,0,0);fire(1960,FL+26,u);
  // cat asleep
  const wake=seg(u,4.95,5.2),br=sin(u*2.6),cx=1420,cy=925;shadow(cx+20,cy+6,190);
  toon(CAT,{x:cx,y:cy,s:1.05,f:-1,t:u,hip:54,lean:-.16+br*.02,fl:[118,-2],fr:[138,4],fla:-1.15,fra:-1.25,hl:[-66,-66],hr:[52,-70],sq:1+br*.022,ht:u<4.6?.28+br*.05:kf(u,[[4.6,.28],[4.8,-.12],[5.3,0]]),eo:u<4.95?0:u<5.35?(.55*wake):kf(u,[[5.35,.55],[5.5,1.1]]),lid:u>4.95?.34:0,brow:u>5.4?.8:0,px:.6,py:.15,mouth:u>5.45?'grin':'smile',sleep:1,turn:.65,tail:[2.95,.7,u>4.9?.5:.12,u>4.9?9:2],hdy:-br*3});
  const nx=cx-52,ny=cy-250; if(u<4.6)bub(nx-16-0*br,ny+4,20+16*(1+sin(u*2.6-1.2))+(u>4.3?(u-4.3)*70:0));else if(u<4.75){burst(nx-20,ny,60*E.o(seg(u,4.6,4.75))+20,.2,'#fff','#bfeaff',9);}
  for(let i=0;i<3;i++){const k=(u*.45+i/3)%1;if(u<4.5){const x=cx-20+k*90+sin(k*6)*14,y=cy-430-k*150,s=14+k*26;c.globalAlpha=sin(k*PI);for(const [w,q] of [[13,INK],[6,'#fff']])line([[x,y],[x+s,y],[x,y+s],[x+s,y+s],[x+s,y+s]],w,q);c.globalAlpha=1;}}
  const px=940,py=965,got=u>3.55;stack(px,py,!got);
  // mouse
  let M={s:MS,t:u}; const step=(a,b,x0,x1,n)=>{const k=seg(u,a,b)*n,i=floor(k),q=E.io(cl((k-i)*1.5));return {x:lerp(x0,x1,(i+q)/n),ph:(i+q)*PI};};
  const Y=950;
  if(u<.95){const k=E.back(seg(u,.25,.6));c.save();c.clip(hole(HOLE[0],HOLE[1]+30,HOLE[2],HOLE[3]+30));toon(MOU,{...M,x:HOLE[0]-95+k*92,y:FL+20,turn:u>.7?.9:-.2,px:.7,eo:1.1,hr:[70,-120],rot:.14*k});c.restore();}
  else if(u<1.15){const k=seg(u,.95,1.15);toon(MOU,{...M,x:lerp(HOLE[0],290,k),y:lerp(FL+20,Y,k)-60*sin(k*PI),sq:1+.15*sin(k*PI),turn:.9});}
  else if(u<2.75){const {x,ph}=step(1.15,2.75,290,728,8),r=run(-ph,38,62);shadow(x,Y+3,58);r.fl[0]*=-1;r.fr[0]*=-1;toon(MOU,{...M,x,y:Y-6*abs(sin(ph)),...r,hip:70+10*abs(sin(ph)),lean:.16,hl:[38,-150+8*sin(ph)],hr:[78,-160-8*sin(ph)],hla:.9,hra:.9,turn:.9,px:.75,py:-.1,browy:.4,mouth:'smile',sq:1+.05*sin(ph*2),ear:.08*sin(ph*2)});}
  else {const gr=seg(u,3.2,3.55),st=kf(u,[[2.75,1],[3.05,1],[3.2,.82],[3.38,1.32],[3.62,1.05],[3.75,.82],[3.95,1]]);
   if(u<3.9){const hx=728+kf(u,[[3.2,0],[3.38,70],[3.75,30]]);shadow(hx,Y+3,62);const top=[px,py-46-41-138],wl=[hx+4*MS,Y-384*MS*st];const hold=seg(u,3.55,3.8);const L=[lerp(top[0],wl[0],E.io(hold)),lerp(top[1],wl[1],E.io(hold))-40*sin(hold*PI)];
     const loc=(q)=>[(q[0]-hx)/MS*sqrt(st),(q[1]-Y)/(MS*st)];const reach=u>3.2,h=loc(L);
     toon(MOU,{...M,x:hx,y:Y,sq:st,armsBack:got,hl:reach?[lerp(40,h[0]-56,gr),lerp(-150,h[1]+50,gr)]:[-46,-110],hr:reach?[lerp(70,h[0]+50,gr),lerp(-150,h[1]+60,gr)]:(u>2.9?[66,-206]:[60,-120]),mr:reach?'open':'fist',armFront:!got,turn:u<3.15?kf(u,[[2.75,.9],[2.9,-.4],[3.05,.9]]):.7,px:.6,py:-.5,ps:u>3.1?1.25:1,mouth:u>3.1?'grin':'smile'});if(got)laddu(L[0],L[1],LR*MS);}
   else {const {x,ph}=step(3.95,4.7,760,630,3),fr=u>4.6,r=run(-ph,34,50);r.fl[0]*=-1;r.fr[0]*=-1;const j=fr?sin(u*70)*2.5:0;shadow(x,Y+3,64);if(fr)Object.assign(r,{fl:[-26,0],fr:[40,0],fla:0,fra:-.5});
     toon(MOU,{...M,x:x+j,y:Y,f:-1,...carry({lr:.2*sin(ph)}),...r,hip:fr?56:66,sq:fr?kf(u,[[4.6,.86],[4.8,1.04],[5,1]]):1,turn:fr?kf(u,[[4.9,.8],[5.3,-.9]]):.8,px:fr?kf(u,[[4.7,0],[5.1,-.8]]):.7,ps:fr?.62:1,eo:fr?1.18:1,brow:fr?-1:0,browy:fr?.6:0,ear:fr?.35:0,mouth:fr?'wavy':'grin'});for(let i=0;i<2;i++)sweat(x+60+i*30,Y-215+i*24-40*((u*1.6+i*.5)%1),.8,fr?(u*1.6+i*.5)%1:0);}}
 }); }
function sB(u){ c.drawImage(KITB,120,60,940,529,0,0,W,Hh);c.fillStyle='rgba(20,8,30,.22)';c.fillRect(0,0,W,Hh); const roar=seg(u,2.12,2.3),z=1+.05*u/3+(u>2.12?.05*E.o(roar):0),sh=shake(u,2.15,.6,14);
 cam(W/2+sh[0],Hh/2+sh[1],z,()=>{ const up=E.back(seg(u,.1,.7)),tap=(u>.95&&u<1.12)||(u>1.2&&u<1.37),gone=u>2.62,look=E.io(seg(u,1.42,1.72));
  toon(CAT,{x:1230,y:2050-520*up+(u>2.12?-40*E.o(roar):0),s:2.35,f:-1,t:u,lean:.1+.14*up+(u>2.12?.05:0),turn:.75,px:gone?1:.75,py:gone?.1:.55,lid:u>2.12?.16:.36,brow:1,mouth:u>2.12?'open':'grin',mo:E.back(roar)*.62,eo:1,ps:u>2.12?.7:1,ear:u>2.12?.35:0,ht:.05*sin(u*3)-(u>2.12?.12:0),hl:u>2.12?lerpP([-60,-200],[-185,-400],E.back(roar)):[-60,-160],ml:'claw',hr:u>2.12?lerpP([150,-210],[205,-410],E.back(roar)):[182,-196+(tap?22:0)-20*up],mr:u>2.12?'claw':'open',hra:u>2.12?-1:.7,armFront:u<2.12,ar:u>2.12?1:-1});
  if(!gone){const an=seg(u,2.42,2.6),jit=u>1.72?sin(u*75)*3:0;toon(MOU,{x:560+jit+an*40,y:1215,s:1.55,f:-1,t:u,...carry({lr:.1*sin(u*2)}),sq:tap?.95:u>2.12?lerp(1.14,.8,an):1,wx:1,turn:lerp(.8,-1,look),ht:.06*look,px:u<.95?.5:lerp(.6,-.7,look),py:lerp(.1,-.7,look),eo:u<.9?.95:1.12,ps:kf(u,[[1.6,1],[1.8,.55]]),pop:kf(u,[[2.12,0],[2.24,1,'back']]),brow:u>1.4?-1:0,browy:.5*look,ear:.42*look,mouth:u>2.12?'open':u<1.4?'chew':u<1.95?'wavy':'grin',mo:u>2.12?.55:abs(sin(u*12)),lean:an*-.5,fl:[-36,0],fr:[36,0]});
   for(let i=0;i<4;i++){const k=(u*1.4+i*.27)%1;if(u>1.6)sweat(560+[-190,-150,170,200][i]*(1+k*.2),900-120*sin(k*PI)+i*20,1.7,k);}}
  else{for(let i=0;i<9;i++){c.globalAlpha=1-seg(u,2.62,2.95);line([[-200,760+i*48],[620-rnd(i)*200,760+i*48]],5+5*rnd(i+3),'#fff');}c.globalAlpha=1;dust(600,1080,seg(u,2.6,3.15),3,4);}
 }); }
const lerpP=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
const mirror=f=>{c.save();c.translate(W,0);c.scale(-1,1);f();c.restore();};
function sC(u){ mirror(()=>{ const V=1900,o=(u*V+600)%3840,sh=shake(u,1.78,.5,14),k=5;cam(W/2+sh[0],Hh/2+20+sh[1]+6*sin(u*20),1.04,()=>{
  for(let i=0;i<k;i++){c.globalAlpha=1/(i+1);for(const q of [0,3840])c.drawImage(RUN,q-o+(i-2)*13,0);}c.globalAlpha=1;
  const Y=955,cx=kf(u,[[0,250],[1.2,600],[1.8,640],[2.3,430],[3.2,790],[3.7,770],[4.6,1250]]),mx=kf(u,[[0,1180],[1.3,1300],[3.3,1250],[3.95,1210],[4.5,2350,'i']]);
  const cp=u*TAU*2.7,mp=u*TAU*4,hit=u>1.78&&u<2.35,jm=seg(u,1.32,1.78);
  // pots on the way
  const pots=[0,1,2].map(i=>{const x0=1330+(1.52-u)*V+i*120-120,th=1.5+(1330-cx-150)/V+i*.05,q=u-1.78-i*.04;return q<0?[x0,Y+8-(i==1?0:0),0]:[840+q*(260+i*330)+i*60,Y-(950+i*160)*q+1500*q*q,q*(7+i*3)];});
  const drawPots=()=>pots.forEach((p,i)=>{if(p[0]>-200&&p[0]<2300&&p[1]<1250){if(!p[2])shadow(p[0],Y+8,70);at(p[0],p[1]-(p[2]?45:0),p[2],1,1,()=>pot(0,p[2]?45:0,1.05,0,i==1));}});
  // cat
  const sw=[2.62,3.05].map(a=>seg(u,a,a+.22)),sA_=sw[0]>0&&sw[0]<1?sw[0]:0,sB_=sw[1]>0&&sw[1]<1?sw[1]:0,bob=abs(sin(cp))*26;
  shadow(cx,Y+6,170);const r=run(-cp,118,92);r.fl[0]*=-1;r.fr[0]*=-1;
  toon(CAT,{x:cx,y:Y-bob-(hit?90*sin(seg(u,1.78,2.35)*PI):0),s:1.02,t:u,...r,hip:140,rot:hit?.35*sin(seg(u,1.78,2.35)*TAU):0,lean:hit?.1:.62+.05*sin(cp*2),hdx:26,hdy:18,ht:hit?0:-.42,turn:1,px:.7,py:hit?0:.1,eo:1.05,pop:hit?.8:0,ps:hit?.45:.85,lid:hit?0:.2,brow:hit?-1:1,mouth:'open',mo:hit?.8:.34+.1*sin(cp*2),ear:hit?-.2:.4,hl:hit?[-150,-260+60*sin(u*40)]:[150+70*sin(cp),-215+30*cos(cp)],hr:hit?[170,-300+60*cos(u*40)]:sA_?[lerp(60,300,E.o(sA_)),lerp(-420,-90,E.o(sA_))]:sB_?[lerp(60,310,E.o(sB_)),lerp(-420,-80,E.o(sB_))]:[190-70*sin(cp),-205-30*cos(cp)],ml:'claw',mr:'claw',armFront:sA_||sB_,tail:[2.95,.5,.32,16]});
  for(const s of [sA_,sB_])if(s){c.globalAlpha=.75*(1-s);for(let i=0;i<4;i++){c.beginPath();c.arc(cx+130,Y-190,200+i*26,-1.4,-1.4+2.1*E.o(s));c.lineWidth=10-i;c.strokeStyle='#fff';c.lineCap='round';c.stroke();}c.globalAlpha=1;}
  if(u>1.78&&u<2.1)burst(850,Y-110,190*E.o(seg(u,1.78,1.88)),.3,'#fff','#ffd23c');
  drawPots();
  // mouse
  const duck=u>3.0&&u<3.35,tease=u>3.45&&u<4.0,h=300*sin(jm*PI),m=run(-mp,62,56);m.fl[0]*=-1;m.fr[0]*=-1;shadow(mx,Y+6,74*(1-h/500));if(jm>0&&jm<1)Object.assign(m,{fl:[-70,-20],fr:[80,-44],fla:.8,fra:-.5});
  toon(MOU,{x:mx,y:Y-h-abs(sin(mp))*12,s:.66,t:u,...carry({lr:u*3}),...m,hip:60,lean:.38,wind:1,rot:jm>0&&jm<1?lerp(-.25,.3,jm):0,sq:duck?.72:jm>0&&jm<1?1.12:1+.04*sin(mp*2),turn:tease?-1:.9,px:tease?-.7:.6,ht:-.2,mouth:tease?'':u>2.4&&u<3.4?'open':'grin',mo:.35,tongue:tease,eo:tease?.6:1.05,pop:duck?.5:0,ear:-.25+.1*sin(mp*2)});
  for(let i=0;i<4;i++){const q=(u*3+i/4)%1;dust(mx-70-q*300,Y+4,q,.45,floor(u*3+i/4)*4+i);dust(cx-130-q*330,Y+4,q,.9,floor(u*3+i/4)*7+i);}
  }); speed(u); }); }
const SW=[[1500,-300],[2400,-300],[2400,1660],[1500,770]];
function sideWall(){ c.save();const q=new Path2D();q.moveTo(1500,-300);q.lineTo(2400,-300);q.lineTo(2400,1670);q.lineTo(1500,770);q.closePath();c.fillStyle=grad(1500,0,2000,0,[0,'#4b8f90'],[1,'#69b0a8']);c.fill(q);c.clip(q);const b=new Path2D();b.moveTo(1500,590);b.lineTo(2400,1130);b.lineTo(2400,1700);b.lineTo(1500,770);b.closePath();c.fillStyle=grad(1500,0,2000,0,[0,'#8f3f2a'],[1,'#b0553a']);c.fill(b);line([[1500,586],[2400,1126]],10,'#fff3df');for(let i=0;i<8;i++){const x=1530+i*62,y=650+i*50;line([[x,y],[x+16,y-26],[x+32,y+20]],4,'#fff3df');line([[x+32,y+20],[x+16,y+42],[x,y]],4,'#fff3df');}c.restore();line([[1500,-300],[1500,770]],4,'rgba(50,20,30,.5)');line([[1500,770],[2400,1670]],5,'rgba(50,20,30,.6)');
  const h=sHole(9);shp(h,'#6d2c1b',0,0,0,BL);shp(sHole(0),'#200d12',0,0,0,BL); }
const sHole=e=>{const q=new Path2D();q.moveTo(1592-e,862-e);q.lineTo(1592-e,770-e);q.bezierCurveTo(1596-e,664-e,1706+e,736-e,1710+e,850);q.lineTo(1710+e,980+e);q.closePath();return q;};
const inHole=f=>{c.save();const q=new Path2D();q.moveTo(-400,-400);q.lineTo(1500,-400);q.lineTo(1500,770);q.lineTo(2400,1670);q.lineTo(-400,1670);q.closePath();q.addPath(sHole(0));c.clip(q);f();c.restore();};
function sD(u){ mirror(()=>{ const S=1.62,sh=shake(u,S,.7,30);cam(kf(u,[[0,980],[1,1040],[S,1120],[2.4,1180],[4,1190]])+sh[0],kf(u,[[0,560],[S,570],[4,640]])+sh[1],kf(u,[[0,1.04],[S,1.12],[2.4,1.3],[4,1.36]]),()=>{ c.save();c.translate(-300,0);c.drawImage(KIT,0,0);c.restore();sideWall();
  const Y=935,mx=kf(u,[[0,-150],[.5,1640,'l']]),mp=u*TAU*4.5;
  if(u<.62)inHole(()=>{const r=run(-mp,62,56);r.fl[0]*=-1;r.fr[0]*=-1;shadow(mx,Y,60);toon(MOU,{x:kf(u,[[0,-150],[.52,1690,'l']]),y:Y,s:.6,t:u,armsBack:1,hl:[-52,-318],hr:[60,-318],hla:-1.7,hra:-1.4,al:-1,ar:1,...r,lean:.38,wind:1,turn:.9,px:.6,mouth:'grin'});});
  // laddu gets stuck, then pops in
  if(u<1.12){const st=u>.46,w=st?sin((u-.46)*50)*5*(u<.98?1:0):0;const lx=st?1622+w-(u>.98?16*sin(seg(u,.98,1.12)*PI):0):min(1622,kf(u,[[0,-150],[.52,1690,'l']])+6),ly=st?842:Y-230;const d=()=>at(lx,ly,0,u>1.03?1.3:1,u>1.03?.75:1,()=>laddu(0,0,44,0,u*3*(st?0:1)));if(u>1.03)inHole(()=>{c.translate(kf(u,[[1.03,0],[1.12,130]]),20);d();});else d();if(st&&u<1){inHole(()=>{hand(lx+22,ly+30,PI,11,'fist','#e9dff7');});}}
  if(u>1.05&&u<1.4)dust(1600,Y-40,seg(u,1.05,1.4),.7,3);
  // cat
  if(u>.72){const br=u>1.12,cp=u*TAU*2.8;let p;
   if(u<S){const x=kf(u,[[.72,-160],[1.12,880,'l'],[S,1560,'l']]);shadow(x,Y+20,170);const r=run(-cp,118,92);r.fl[0]*=-1;r.fr[0]*=-1;
     p=!br?{x,...r,hip:140,lean:.62,hdx:26,hdy:18,ht:-.42,turn:1,px:.7,brow:1,lid:.2,mouth:'open',mo:.4,ear:.4,hl:[150+70*sin(cp),-215],hr:[190-70*sin(cp),-205],ml:'claw',mr:'claw'}
       :{x,hip:120,lean:-.42,fl:[150,-8],fr:[182,2],fla:-.75,fra:-.8,hl:[-160+40*sin(u*45),-300+70*cos(u*45)],hr:[90+50*cos(u*45),-330+60*sin(u*45)],turn:.9,px:.6,pop:1,ps:.4,brow:-1,mouth:'open',mo:.85,ear:-.3,ht:.1,tail:[2.2,-.6,.4,20]};
     if(br)for(let i=0;i<4;i++){const q=(u*5+i/4)%1;dust(x+150-q*160,Y+26,q,.95,i*9);if(i<2)line([[x+120,Y+14+i*12],[x-260,Y+14+i*12]],5,'rgba(70,20,20,.35)');}}
   else {const pe=seg(u,2.15,2.5),fl=u<2.15,wob=u>2.4?sin((u-2.4)*4.6)*.13:0;
     p=fl?{x:1628,wx:kf(u,[[S,.55],[S+.05,.34],[S+.14,.5],[S+.24,.42]]),sq:kf(u,[[S,1],[S+.05,1.42],[S+.14,1.22],[S+.24,1.3],[2.15,1.18]]),hip:140,fl:[-70,-60],fr:[60,-70],hl:[-110,-360],hr:[120,-370],turn:.3,px:0,pop:1,ps:.75,mouth:'wavy',ear:.2,brow:-1}
       :{x:lerp(1628,1370,E.o(seg(u,2.15,2.6))),wx:lerp(.42,1,E.el(pe)),rot:-.25*sin(seg(u,2.2,2.7)*PI)+wob,hip:138,fl:[-52,0],fr:[56,0],hl:[-104,-130+10*sin(u*5)],hr:[100,-126-10*sin(u*5)],turn:.3+.4*sin(u*3),spin:1,eo:1.1,mouth:'wavy',ear:.5,brow:-1,ht:.2*sin(u*4.6+1),lean:0};if(!fl)shadow(p.x,Y+20,150);}
   toon(CAT,{y:Y+15,s:1.05,t:u,...p});
   if(u>S&&u<S+.3){const e=E.o(seg(u,S,S+.08));burst(1600,Y-300,380*e,.2);}
   if(u>S)for(let i=0;i<7;i++){const q=u-S,a=PI*(.5+.13*i);if(q<.9)star(1600+cos(a)*q*900,Y-300+sin(a)*q*500*-1+900*q*q,20+14*rnd(i+4),q*9);}
   if(u>2.5){const hx=p.x+30,hy=Y-478;for(let i=0;i<5;i++){const a=u*4.2+i/5*TAU;if(sin(a)>-2)star(hx+cos(a)*150,hy+sin(a)*36,sin(a)>0?27:19,a);}}}
  }); }); }
const mixc=(a,b,u)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],cl(u))).toString(16).padStart(2,'0')).join('');};
function sE(u){ mirror(()=>{ const SN=2.55,JU=3.5,sh1=shake(u,SN,.35,12),sh2=shake(u,3.95,.6,26);cam(kf(u,[[0,1240],[1,1120],[JU,1120],[JU+.3,1090]])+sh1[0]+sh2[0],kf(u,[[0,660],[1,650],[JU,650],[JU+.25,560]])+sh1[1]+sh2[1],kf(u,[[0,1.3],[1,1.16],[SN,1.2],[JU,1.3],[JU+.25,1.02]]),()=>{ c.save();c.translate(-300,0);c.drawImage(KIT,0,0);c.restore();sideWall();
  const Y=945,X=1290,hot=seg(u,SN+.25,JU-.15),K={...CAT,col:mixc(CAT.col,'#f2553d',hot),sh:mixc(CAT.sh,'#c2331f',hot),belly:mixc(CAT.belly,'#ff8a6a',hot),pt:mixc(CAT.pt,'#e23a1c',hot)};
  const jump=seg(u,JU,JU+.26),fall=seg(u,4.72,5),gone=u>JU+.3,sn=u>SN;
  const wag=sin(u*7)*26*(u<1.9?1:.15);const tl=s=>{const e=sn?[-352,-14]:[-350,-10+wag*-.3],P=[];for(let i=0;i<=26;i++){const v=i/26,a=1-v;P.push([a*a*a*s[0]+3*a*a*v*(s[0]-90)+3*a*v*v*(-230)+v*v*v*e[0],a*a*a*s[1]+3*a*a*v*(s[1]+20)+3*a*v*v*(6-abs(wag)*.6)+v*v*v*e[1]]);}return P;};
  if(!gone){shadow(X,Y+6,200*(1-jump));const an=seg(u,JU-.2,JU),sr=!sn,g=sin(u*13);
   const p=u<JU-.2?{x:X,y:Y,hip:74,lean:sr?.42+.03*g:kf(u,[[SN,.42],[SN+.12,.2]]),fl:[-90,0],fr:[40,0],hl:[-40,-20],ml:'fist',hr:sr?[322+16*g,-88]:[150,-40],hra:0,al:1,ar:-1,turn:sr?1:kf(u,[[SN,1],[SN+.14,.15]]),px:sr?.8:0,py:sr?.3:0,lid:sr?.3:0,brow:sr?.5:-1,mouth:sr?'smile':'flat',ht:sr?.12+.04*g:0,eo:sr?1:kf(u,[[SN,.7],[SN+.7,1.2]]),pop:sr?0:kf(u,[[SN+.3,0],[JU-.2,.9]]),ps:sr?1:.38,browy:sr?0:1,ear:sr?0:-.25,armFront:0,tailPts:tl,wx:sr?1:1+.012*sin(u*90)*hot}
     :{x:X,y:Y-1500*jump*jump,hip:148,sq:u<JU?lerp(1,.55,E.o(an)):1.55,fl:u<JU?[-60,0]:[-26,20],fr:u<JU?[60,0]:[26,26],fla:u<JU?0:1.2,fra:u<JU?0:1.2,hl:[-120,-400],hr:[120,-400],turn:.1,pop:1,ps:.3,mouth:'open',mo:1.1,brow:-1,ear:-.4,tail:[1.75,0,.1,30]};
   if(u<JU-.2)toon(K,{s:1.05,t:u,...p});else{toon(K,{s:1.05,t:u,...p});if(u>JU){for(let i=0;i<8;i++)line([[X-150+i*42,Y],[X-150+i*42,Y-500*rnd(i)-200]],6,'rgba(255,255,255,.7)');}}
   if(u<JU){if(sn){const te=[X-352*1.05,Y-14*1.05];trap(te[0]-4,Y+10,1.05,1);shp(ell(te[0]-44,te[1]-6,24+4*sin(u*30),21+4*sin(u*30)),'#f0402e','#b81f1a',-6,-6);if(u<SN+.22)burst(te[0],te[1]-40,150*E.o(seg(u,SN,SN+.07)),.2);for(let i=0;i<5;i++){const a=-PI*.9+i*.45,q=.6+.4*abs(sin(u*22));line([[te[0]-40+cos(a)*50,te[1]+sin(a)*50],[te[0]-40+cos(a)*(50+40*q),te[1]+sin(a)*(50+40*q)]],7,'#e2372f');}}}}
  // steam from hot ears
  if(hot>.4&&u<JU)for(let i=0;i<6;i++){const q=(u*3+i/6)%1,s=i%2?1:-1;c.globalAlpha=(1-q)*.9;shp(ell(X+30+s*(120+q*130),Y-330-q*70,14+q*30,12+q*24),'#fff',0,0,0,3);c.globalAlpha=1;}
  // mouse with the trap
  const mt=u<.75?0:seg(u,.75,2.0),ph=mt*PI*8,far=u>SN,mx=kf(u,[[.75,330],[2,800],[2.2,800],[2.5,690]]),MY=965;
  if(u>.7){const r=run(-ph,38,56);r.fl[0]*=-1;r.fr[0]*=-1;const walk=u<2,put=seg(u,2,2.2),ears=u>2.3&&u<SN+.4,lk=u>JU;shadow(mx,MY+3,60);
   const tx=walk?mx+18:lerp(mx+18,X-370,E.io(put)),ty=walk?MY-222-4*abs(sin(ph)):lerp(MY-222,Y+10,E.i(put))-30*sin(put*PI);
   if(!sn&&u>=2)trap(tx,ty,1.05,0);
   toon(MOU,{x:mx,y:MY,s:.64,t:u,...(walk?r:{fl:[-30,0],fr:[34,0]}),hip:walk?68+8*abs(sin(ph)):62,lean:walk?.14:u<2.25?.35:0,armsBack:walk,hl:walk?[-40,-322]:u<2.25?lerpP([-40,-322],[90,-60],seg(u,2,2.18)):ears?[-84,-226]:lk?[-60,-110]:[-20,-150],hr:walk?[92,-322]:u<2.25?lerpP([92,-322],[130,-60],seg(u,2,2.18)):ears?[104,-226]:lk?[84,-250]:[36,-152],hla:walk?-1.6:ears?-.4:null,hra:walk?-1.5:ears?-2.6:lk?-2.8:null,ml:ears?'fist':'open',mr:ears?'fist':'open',al:walk?-1:1,ar:walk||ears?1:-1,armFront:ears||lk,turn:lk?.3:.9,px:lk?.4:.6,py:lk?-.9:0,eo:ears?(u>2.45?0:.6):1,mouth:ears?'wavy':u>JU?'o':'grin',brow:walk?.6:0,ht:lk?-.22:0,sleep:0,ear:walk?.05*sin(ph*2):0});if(walk)trap(tx+6,ty+14,1.05,0);}
  // plaster falls, shadow grows
  if(u>3.95)for(let i=0;i<16;i++){const q=u-3.95-rnd(i)*.25;if(q>0)at(X-260+rnd(i+3)*520,-60+900*q*q+200*q,q*8,1,1,()=>shp(rr(-12,-9,18+16*rnd(i),15,4),'#e9f3ee','#b9cfc8',-4,-4,3));}
  if(u>4.2)shadow(X-60,Y+10,60+230*seg(u,4.2,5),.2+.3*seg(u,4.2,5));
  if(u>4.78){const q=seg(u,4.78,5);toon(CAT,{x:X-60,y:-300+1240*q*q,s:1.05,t:u,sq:1.3,hip:120,fl:[90,-60],fr:[120,-40],hl:[-150,-420],hr:[150,-420],pop:1,ps:.35,mouth:'open',mo:.8,brow:-1,turn:.2});}
  }); }); }
function sF(u){ const P=.62,sh=shake(u,0,.4,26),sh2=shake(u,P,.45,16);cam(kf(u,[[0,960],[1,960],[2.6,990]])+sh[0]+sh2[0],kf(u,[[0,560],[1,540],[2.6,490]])+sh[1]+sh2[1],kf(u,[[0,1.08],[1,1.12],[2.8,1.42]]),()=>{ c.save();c.translate(-420,0);c.drawImage(KIT,0,0);c.restore();fire(1540,FL+26,u);
  const X=960,Y=960,on=u>P,sq=u<P?kf(u,[[0,.5],[.12,1.18],[.24,.94],[.36,1]]):kf(u,[[P,1],[P+.06,.68],[P+.18,1.08],[P+.3,1]]);shadow(X+20,Y+8,220);let top=[X,400];
  toon(CAT,{x:X,y:Y,s:1.12,t:u,hip:54,sq,fl:[118,2],fr:[150,8],fla:-1.1,fra:-1.2,hl:[-108,-18],hr:[104,-14],hla:1.4,hra:1.4,turn:.15,spin:1,eo:1.05,mouth:u>1?'flat':'wavy',ht:on?.05*sin(u*46)*max(0,1-(u-P)*1.4)+.03*sin(u*2):.16*sin(u*8),lean:.03*sin(u*2),tail:[2.95,.9,.15,3],over(hp){if(on)at(hp[0],hp[1]-2,.05*sin(u*46)*max(0,1-(u-P)*1.4),1,1,()=>{const l=LW;at(0,-246,PI,2.5,2.35,()=>{const o=LW;LW=o/2.5;potShape();LW=o;});});}});
  if(!on&&u>.3){const q=seg(u,.36,P);at(X+18,Y-360*1.0-900*(1-q*q)-270,PI,2.7,2.55,()=>{const o=LW;LW=o/2.7;potShape();LW=o;});}
  if(on&&u<P+.25)burst(X+20,Y-420,300*E.o(seg(u,P,P+.08)),.1);
  if(u<.3){dust(X-140,Y,seg(u,0,.5),2,2);dust(X+140,Y,seg(u,0,.5),2,12);}
  // rings from the pot
  if(on&&u<P+.7)for(let i=0;i<3;i++){const q=seg(u,P+i*.1,P+.5+i*.1);if(q>0&&q<1){c.globalAlpha=1-q;for(const s of [-1,1]){c.beginPath();c.arc(X+18,Y-440,230+q*170,s>0?-.5:PI-.5,s>0?.5:PI+.5);c.lineWidth=8;c.strokeStyle='#fff';c.stroke();}c.globalAlpha=1;}}
  const ty=Y-(54+128+82)*1.12-246*1.12+8; const la=seg(u,1.0,1.32);
  if(la>0){const land=la>=1,b=u<1.75?0:u<2.15?.35:u<2.55?.6:.85,ch=(u>1.75&&u<2.1)||(u>2.15&&u<2.5)||u>2.55,wk=u>2.9;const bite=[1.75,2.15,2.55].some(a=>u>a-.12&&u<a+.03);
   toon(MOU,{x:X+22,y:land?ty:ty-700*(1-la*la),s:.62,t:u,hip:land?30:62,fl:land?[74,8]:[-30,10],fr:land?[96,2]:[34,10],fla:land?-.9:.4,fra:land?-1:.4,sq:land?kf(u,[[1.32,.68],[1.42,1.12],[1.52,1]])*(1+(ch?.03*sin(u*30):0)):1.12,hl:[14,bite?-122:-92],hr:[104,bite?-122:-92],hla:-.2,hra:3.4,al:1,ar:-1,armFront:1,turn:wk?.1:.55,px:wk?0:.4,py:wk?0:.35,eo:wk?1.05:ch?.12:1,lid:0,mouth:bite?'open':ch?'chew':'grin',mo:bite?.45:abs(sin(u*15)),puff:ch&&!wk?1+.3*sin(u*30):0,ht:bite?.12:.04*sin(u*6),wind:land?0:1,tail:[2.6,1.4,.3,4],over(hp){laddu(62,bite?-120:-86,56,b);if(wk&&u<3.35){const e=[-16+.1*24+27+0,-16];}}});
   if(ch&&u<2.9)for(let i=0;i<7;i++){const q=(u*2.2+i/7)%1;c.fillStyle='#ffb02e';c.globalAlpha=1-q;c.fill(ell(X+60+(rnd(i)-.5)*120*q+10,ty-60+130*q*q,5,4));c.globalAlpha=1;}}
  });
  const r=kf(u,[[2.75,1300],[3.2,250],[3.45,250],[3.68,0,'i']]);if(u>2.75)iris(kf(u,[[2.75,960],[3.2,952]]),kf(u,[[2.75,540],[3.2,300]]),r); }
function potShape(){const q=new Path2D();q.moveTo(-34,-96);q.bezierCurveTo(-34,-78,-72,-72,-72,-38);q.bezierCurveTo(-72,-6,-40,0,0,0);q.bezierCurveTo(40,0,72,-6,72,-38);q.bezierCurveTo(72,-72,34,-78,34,-96);q.closePath();shp(q,'#f0b73a','#c07f17',14,-7);c.fillStyle='rgba(255,255,255,.6)';c.fill(ell(42,-38,8,18,.2));line([[-68,-52],[0,-40],[68,-52]],LW*.8,'#96600f');shp(rr(-48,-110,96,16,8),'#ffd05e','#c98a1d',0,6);}
function render(n){ const t=n/30;c=document.getElementById('v').getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;LW=5.5;c.fillStyle='#000';c.fillRect(0,0,W,Hh);
  const k=['F','E','D','C','B','A','T'].find(k=>t>=CUT[k]-1e-6);({T:sT,A:sA,B:sB,C:sC,D:sD,E:sE,F:sF})[k](t-CUT[k]);
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;if(k=='A'&&t-CUT.A<.45)iris(W*.23,730,1900*E.i(seg(t-CUT.A,0,.45)));
  c.fillStyle=(()=>{const g=c.createRadialGradient(W/2,Hh/2,500,W/2,Hh/2,1150);g.addColorStop(0,'rgba(40,5,25,0)');g.addColorStop(1,'rgba(40,5,25,.36)');return g;})();c.fillRect(0,0,W,Hh);c.drawImage(GR,0,0,W,Hh); }
