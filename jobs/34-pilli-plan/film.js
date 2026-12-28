// "Pilli Plan": the cat's three plans, ten scenes, 90 seconds. Same cat and mouse as job 33.
const CUT={T:0,A:2.6,B:10.2,C:17.6,D:28,E:36.2,F:41.6,G:47,H:60,I:72.5,J:80.5,END:90};
const legs=(ph,A,L)=>{const r=run(-ph,A,L);r.fl[0]*=-1;r.fr[0]*=-1;return r;};
const win=(u,a,b)=>u>=a&&u<b, blink=(u,o=0)=>((u+o)%2.7)<.1?0:1;
const steps=(u,a,b,x0,x1,n)=>{const k=seg(u,a,b)*n,i=floor(k),q=E.io(cl((k-i)*1.5));return {x:lerp(x0,x1,(i+q)/n),ph:(i+q)*PI,on:u>=a&&u<b};};
const catRun=(cp)=>({...legs(cp,118,92),hip:140,lean:.62+.05*sin(cp*2),hdx:26,hdy:18,ht:-.42,turn:1,px:.7,py:.1,eo:1.05,ps:.85,lid:.2,brow:1,mouth:'open',mo:.34+.1*sin(cp*2),ear:.4,hl:[150+70*sin(cp),-215+30*cos(cp)],hr:[190-70*sin(cp),-205-30*cos(cp)],ml:'claw',mr:'claw',tail:[2.95,.5,.32,16]});
const mouRun=(mp)=>({...legs(mp,62,56),hip:60,lean:.38,wind:1,turn:.9,px:.6,ht:-.2,mouth:'grin',eo:1.05,ear:-.25+.1*sin(mp*2)});
const feetDust=(u,x,y,s)=>{for(let i=0;i<4;i++){const q=(u*3+i/4)%1;dust(x-q*320,y,q,s,floor(u*3+i/4)*4+i);}};
const scrollBg=(im,u,V,off=0,b=5)=>{const o=(u*V+off)%3840;for(let i=0;i<b;i++){c.globalAlpha=1/(i+1);for(const q of [0,3840])c.drawImage(im,q-o+(i-2)*13,0);}c.globalAlpha=1;};
const half=(x,y,r,s=1,rot=0)=>at(x,y,rot,s,1,()=>{const q=new Path2D();q.moveTo(0,-r);q.arc(0,0,r,-PI/2,PI/2,true);q.lineTo(5,r*.6);q.lineTo(-4,r*.2);q.lineTo(6,-r*.2);q.lineTo(-3,-r*.6);q.closePath();shp(q,'#ffb02e','#e07f14',-r*.14,-r*.14);c.save();c.clip(q);for(let i=0;i<30;i++){const a=rnd(i)*TAU,d=sqrt(rnd(i+90))*r*.95;c.fillStyle=i%7==0?'#7ea23a':i%2?'#ffcf62':'#ee9420';c.fill(ell(cos(a)*d,sin(a)*d,r*.09,r*.08,a));}c.restore();});
// ---------- title
function sT(u){ for(let i=9;i>=0;i--){c.fillStyle=['#ffd05e','#2f9a8a','#17505a'][i%3];const r=(i+1)*135+sin(u*3)*10;c.fill(ell(W/2,560,r,r));}
  const pk=E.back(seg(u,.3,.8));toon(CAT,{x:430,y:1370-pk*310,s:1.42,t:u,turn:.8,px:.7,py:-.1,lid:.25,brow:.9,mouth:'grin',hl:[70,-190+12*sin(u*13)],hr:[96,-196-12*sin(u*13)],hla:-1.2,hra:-1.7,al:1,ar:-1});
  const m=E.back(seg(u,.6,1));toon(MOU,{x:1500,y:1330-m*330,s:1.3,f:-1,t:u,turn:.3,px:.5,mouth:'smile',lid:.3,hl:[-70,-86],hr:[74,-150],mr:'fist',ml:'fist',hra:-1.6});
  const s=E.back(seg(u,.05,.45));at(W/2,190,.03,s,s,()=>{c.textAlign='center';c.textBaseline='middle';c.font="200px 'Chango'";c.lineJoin='round';for(const [dy,w,k] of [[14,52,'#0d2b33'],[0,40,'#0d2b33'],[0,22,'#fff3df']]){c.lineWidth=w;c.strokeStyle=k;c.strokeText('Pilli Plan!',0,dy);}c.fillStyle=grad(0,-90,0,90,[0,'#ffcb3d'],[1,'#ef4a2f']);c.fillText('Pilli Plan!',0,0);});
  if(u>2.2)iris(W/2,560,1250*(1-E.i(seg(u,2.2,2.58)))); }
// ---------- A: the basket trap
const BX=980,BY=965;
const smell=(u,x0,x1,y0,y1,a)=>{c.save();c.globalAlpha=a;for(const o of [0,18]){c.beginPath();for(let i=0;i<=40;i++){const k=i/40;c.lineTo(lerp(x0,x1,k),lerp(y0,y1,k)+sin(k*13-u*6)*18*sin(k*PI)+o);}c.lineWidth=9;c.strokeStyle=o?'#ffe9a8':'#ffc23d';c.lineCap='round';c.stroke();}c.restore();};
function trapSet(up,str){LW=5.5;if(up){line([[BX+120,BY-2],[BX+126,BY-150]],13,INK);line([[BX+120,BY-4],[BX+126,BY-148]],7,'#c98f58');if(str)line([[BX+122,BY-20],[BX+330,BY-4+str],[1560,BY-190]],5,'#fff3df');}}
function sA(u){ cam(kf(u,[[0,860],[1.4,900],[3.6,1010],[5.6,1010],[7.6,980]]),kf(u,[[0,640],[4,660],[7.6,670]]),kf(u,[[0,1.12],[3.6,1.12],[5.4,1.3],[7.6,1.42]]),()=>{ c.drawImage(KIT,0,0);fire(1960,FL+26,u);
  const look=win(u,4.5,5.5),hide=kf(u,[[4.35,0],[4.5,1],[5.5,1],[5.75,0]]);
  c.save();c.beginPath();c.rect(1200,0,900,960);c.clip();toon(CAT,{x:1640,y:940+hide*230,s:1.05,f:-1,t:u,turn:.7,px:.75,py:.15,lid:.28,brow:.9,mouth:'grin',hl:[60,-240],hr:[92,-235+5*sin(u*8)],ml:'fist',mr:'fist',eo:blink(u,.8),ear:.06*sin(u*4),ht:.05*sin(u*2)});c.restore();
  bigSack(1640,985,2.05);
  shadow(BX,BY+4,170);LW=5.5;laddu(BX-20,BY-44,43);trapSet(1,30+6*sin(u*3));basket(BX-20,BY-58,1.05,-.42);
  if(u>.5&&u<3.6)smell(u,lerp(BX-60,250,E.o(seg(u,.5,1.3))),BX-60,lerp(BY-60,700,E.o(seg(u,.5,1.3))),BY-60,seg(u,.5,.8)*(1-seg(u,3.2,3.6))*.85);
  const M={s:.62,t:u};
  if(u<1.7){const k=E.back(seg(u,1.0,1.3));c.save();c.clip(hole(HOLE[0],HOLE[1]+30,HOLE[2],HOLE[3]+30));toon(MOU,{...M,x:HOLE[0]-110+k*105,y:FL+20,turn:.8,eo:u>1.45?0:1,sleep:0,mouth:'smile',ht:-.14*k+.05*sin(u*24),hl:[-40,-120],hr:[50,-120]});c.restore();}
  else if(u<3.7){const k=E.io(seg(u,1.7,3.6)),x=lerp(HOLE[0]+20,790,k),y=lerp(FL+10,950,k)-70*sin(k*PI)-14*sin(u*5);shadow(x,955,50);toon(MOU,{...M,x,y,rot:.5*sin(k*PI),lean:.35,turn:.9,eo:0,sleep:1,mouth:'smile',fl:[-60,-10+8*sin(u*6)],fr:[-20,-4-8*sin(u*6)],fla:.9,fra:.9,hl:[60,-140],hr:[90,-150],hla:.6,hra:.6,ht:-.2,ear:.1*sin(u*5)});}
  else {const st=steps(u,6.5,7.5,790,930,4),r=st.on?legs(st.ph,36,54):{},smirk=win(u,5.55,6.45);shadow(st.x,955,62);
    toon(MOU,{...M,x:st.x,y:952,...r,hip:st.on?70:62,sq:kf(u,[[3.7,.8],[3.85,1.1],[4,1]]),turn:kf(u,[[4.5,.9],[5.4,.9],[5.6,.05],[6.4,.05],[6.6,.9]]),px:smirk?0:.6,py:kf(u,[[4,.2],[4.2,-.8],[4.6,-.8],[4.8,.3],[5.3,.3],[5.5,0]]),lid:smirk?.42:0,brow:smirk?.4:0,browy:u<5?.4:0,eo:u<3.95?.6:1.05,mouth:smirk?'grin':u<4.6?'smile':'o',hl:smirk?[-104,-168]:[-40,-120],hr:smirk?[112,-168]:win(u,4.8,5.4)?[120,-150]:[50,-120],hla:smirk?-2.4:null,hra:smirk?-.7:null,ht:smirk?.12:0});}
 }); }
// ---------- B: the basket walks away
function sB(u){ const sh=shake(u,1.02,.35,16),sh2=shake(u,6.05,.7,30);cam(kf(u,[[0,1040],[1.2,1100],[2.6,960],[4.2,900],[5,900],[7.4,900]])+sh[0]+sh2[0],kf(u,[[0,680],[7.4,665]])+sh[1]+sh2[1],kf(u,[[0,1.4],[1.2,1.2],[2.6,1.12],[4.8,1.2],[5.7,1.12],[7.4,1.3]]),()=>{ c.drawImage(KIT,0,0);fire(1960,FL+26,u);LW=5.5;
  const fell=seg(u,.92,1.04),bx=kf(u,[[2.5,BX-20],[4.0,590]]),walk=win(u,2.4,4.05),st=steps(u,2.5,4.0,BX-20,590,9);
  // stick flies
  if(u>.9&&u<2){const q=u-.9;at(BX+120+q*900,BY-90-700*q+1400*q*q,q*14,1,1,()=>shp(rr(-75,-6,150,12,5),'#c98f58','#96602f',0,-5));}
  const bigSackX=1640;
  // cat
  const cd=u<1.35,dance=win(u,1.7,3.45),dt=win(u,3.45,4.25),go=win(u,4.25,4.7);
  let cx=cd?1640:kf(u,[[1.35,1640],[1.7,1420],[4.25,1420],[4.7,770],[5.62,770]]),cy=cd?940:950-(win(u,1.35,1.7)?150*sin(seg(u,1.35,1.7)*PI):0);
  if(u<1.35){toon(CAT,{x:cx,y:cy,s:1.05,f:-1,t:u,turn:.7,px:.8,lid:u>.85?.1:.28,brow:1,mouth:u>.85?'open':'grin',mo:.4,hl:[-20,u>.85?-330:-240],hr:[u>.85?20:92,u>.85?-350:-235],ml:'fist',mr:'fist',ht:u>.85?-.15:0});}
  bigSack(bigSackX,985,2.05); if(u<.95)trapSet(1,kf(u,[[.6,30],[.85,-90]]));else if(u<1.2)line([[1560,775],[1450,900],[1300,960]],5,'#fff3df');
  // mouse inside before the fall
  if(u<1.04){shadow(BX-20,BY+4,170);const g=.9*seg(u,.25,.55);toon(MOU,{x:940,y:955,s:.62,t:u,turn:.8,px:.6,py:.2,mouth:'grin',hl:g>.9?[-40,-322]:[60,-70],hr:g>.9?[60,-322]:[110,-70],armsBack:g>.9,al:g>.9?-1:1,ar:g>.9?1:-1,bigBack:g>.9?()=>laddu(6,-392,69):0,sq:kf(u,[[.2,1],[.35,.8],[.55,1.1],[.7,1]])});laddu(BX-20,BY-44-24*abs(sin(seg(u,.4,.9)*TAU)),43);basket(BX-20,lerp(BY-58,BY,fell*fell)-(u>.92?0:0),1.05,-.42*(1-fell));}
  else if(u<5.0){const hop=walk?abs(sin(st.ph))*10:0,lift=walk||win(u,2.2,2.5)?26:0;const X=u<2.5?BX-20:st.x;shadow(X,BY+4,170);
    if(lift){const r=legs(st.ph,34,24);for(const [f,a] of [[r.fl,r.fla],[r.fr,r.fra]]){line([[X-f[0]*.8,BY-34],[X-f[0],BY-14+f[1]*.4]],13,INK);line([[X-f[0]*.8,BY-34],[X-f[0],BY-14+f[1]*.4]],7,MOU.col);at(X-f[0],BY+2+f[1]*.4,-a*.5,-1,1,()=>foot(0,0,0,.6,'#e9dff7','#cdbfe6'));}}
    if(u<4.8)basket(X,BY-lift-hop,1.05,walk?.05*sin(st.ph*2):0); }
  if(u>1.02&&u<1.6)dust(BX-20,BY,seg(u,1.02,1.6),1.6,3);
  if(win(u,2.2,4.1)){for(const s of [-1,1]){const X=st.x+s*26-10,Y=BY-70;shp(ell(X,Y,15,19),'#fff',0,0,0,4);c.fillStyle=INK;c.fill(ell(X-(u<2.6?-5:6),Y,6,8));}}
  // cat again
  if(!cd){ if(u<5.62)shadow(cx,955,160);const hopY=dance?abs(sin((u-1.7)*7.2))*70:0;let p={x:cx,y:cy-hopY,s:1.05,f:-1,t:u};
   if(win(u,1.35,1.7))p={...p,lean:.3,fl:[-80,-30],fr:[90,-40],hl:[-80,-380],hr:[120,-380],mouth:'open',mo:.5,eo:1};
   else if(dance){const k=(u-1.7)*7.2;p={...p,sq:1+.1*sin(k*2-1),fl:[-40-20*sin(k),-16],fr:[44+20*sin(k),-10],hl:[-90,-370+50*sin(k)],hr:[100,-370-50*sin(k)],turn:.5*sin(k),eo:0,sleep:1,mouth:'grin',ht:.16*sin(k)};}
   else if(dt)p={...p,hl:[-90,-150],hr:[100,-150],turn:.9,px:.8,py:.2,eo:u<3.7?.9:1.1,pop:kf(u,[[3.75,0],[3.88,1,'back']]),ps:u>3.75?.4:1,mouth:u>3.75?'open':'flat',mo:.7,brow:-1,ear:-.2,lean:u>4.1?-.25:.12};
   else if(go)p={...p,...catRun(u*TAU*3)};
   else if(u<5.62){const lift=E.back(seg(u,4.78,5.0)),down=seg(u,5.3,5.42);const by=u<5.3?lerp(-60,-440,lift):lerp(-440,-150,down*down);
     p={...p,lean:u<4.8?.5:.02,hl:[-120,by+20],hr:[130,by+20],mouth:u<4.85?'grin':u<5.3?'smile':'flat',turn:u<5.1?.8:.4,px:.6,py:u<5.1?.7:-.6,eo:1.05,brow:u<5?.8:-.6,armFront:u>5.3,sq:u>5.4?kf(u,[[5.4,.84],[5.62,1]]):1,over(hp){at(4,u<5.3?by+30:lerp(by+30,-190,down),0,1,lerp(1,1.6,down),()=>basket(0,0,1.12,.03*sin(u*20)));}};}
   else {const q=seg(u,5.62,6.05),k=u*TAU*3.4;p={...p,x:lerp(770,2050,q*q),f:1,...legs(k,118,92),hip:140,lean:.2,hl:[-150,-250],hr:[150,-250],mouth:'flat',over(hp){at(16,-190,0,1,1.6,()=>basket(0,0,1.12,.12*sin(u*30)));}};}
   if(p.x<2000)toon(CAT,p);}
  // mouse under the basket, hops out, dusts hands
  if(u>=4.82){const X=590,j=seg(u,5.02,5.34),fin=u>5.4;const mx=u<5.02?640:lerp(640,430,j),my=952-(j>0&&j<1?240*sin(j*PI):0);shadow(mx,955,60);const du=win(u,6.35,7.0);
    toon(MOU,{x:mx,y:my,s:.62,t:u,armsBack:u<5.02?1:0,turn:u>6.9?.1:.85,px:u<5.02?.4:.5,py:u<5.02?-.7:0,mouth:'grin',eo:u<4.95?1.2:u>7.05?.6:1,lid:u>6.9?.35:0,hl:u<5.02?[-40,-322]:du?[34+16*sin(u*34),-140]:[-50,-104],hr:u<5.02?[60,-322]:du?[60-16*sin(u*34),-140]:u>6.98?[70,-215]:[64,-104],hra:u>6.98?-1.5:null,al:u<5.02?-1:1,ar:u<5.02?1:-1,armFront:du,mr:u>6.98?'fist':'open',bigBack:u<5.02?()=>laddu(6,-392,69):0,fl:j>0&&j<1?[-50,-30]:[-30,0],fr:j>0&&j<1?[60,-40]:[34,0]});
    if(fin||u>=5.02)laddu(u<5.34?mx-60:360,u<5.34?my-150:912,43);}
  if(u>6.05){for(let i=0;i<6;i++){const q=u-6.05;const x=1760-q*(300+rnd(i)*500),y=300+i*30-400*q*rnd(i+3)+1300*q*q;if(y<1200)at(x,y,q*(6+i),1,1,()=>i%2?pot(0,30,.8,0,i%4==1):shp(ell(0,0,46,12),'#d8dde2','#9fa9b3',0,-5));}}
 }); if(win(u,6.05,6.3))burst(W-60,430,420*E.o(seg(u,6.05,6.13)),.2); }
// ---------- C: the Diwali rocket
const RK=[720,770,-.1];
const rideCat=(p={},K=CAT)=>toon(K,{x:-20,y:58,s:.98,hip:100,fl:[112,-104],fr:[136,-98],fla:-.5,fra:-.5,...p});
function sC(u){ const sh=shake(u,9.2,.6,24);cam(kf(u,[[0,960],[1.6,900],[4.6,820],[5.6,760],[8.6,760],[9.2,900],[10.4,960]])+sh[0],kf(u,[[0,600],[4.6,620],[8.6,620],[9.3,560],[10.4,520]])+sh[1],kf(u,[[0,1.02],[1.6,1.12],[4.6,1.3],[5.6,1.25],[7.6,1.28],[8.6,1.5],[9.2,1.12],[10.4,1.05]]),()=>{ c.drawImage(NIGHT,-520,0);moon(1560,190,95);
  // mouse on the wall
  if(u<5){const j=seg(u,4.5,4.9);toon(MOU,{x:1500-j*60,y:652+330*j*j-120*sin(j*PI),s:.6,f:-1,t:u,hip:j?62:30,fl:j?[-30,10]:[70,20+8*sin(u*3)],fr:j?[30,10]:[92,16-8*sin(u*3)],fla:j?0:-.4,fra:j?0:-.5,hl:[16,-92],hr:[100,-92],hra:3.4,armFront:1,turn:.6,px:.6,py:.2,mouth:'chew',mo:abs(sin(u*11)),puff:1+.3*sin(u*22),eo:blink(u),over(hp){laddu(62,-88,58,.5);}});}
  // rocket stand
  const blast=seg(u,9.2,9.75),rx=RK[0]+2100*blast**2,ry=RK[1]-900*blast**2,ra=RK[2]-.25*blast;LW=5.5;
  line([[520,975],[560,800]],20,INK);line([[640,975],[600,800]],20,INK);line([[520,973],[560,802]],12,'#8a5231');line([[640,973],[600,802]],12,'#8a5231');line([[860,975],[890,770]],20,INK);line([[960,975],[930,770]],20,INK);line([[860,973],[890,772]],12,'#8a5231');line([[960,973],[930,772]],12,'#8a5231');shadow(720,985,280);
  if(blast<1){at(rx,ry,ra,1,1,()=>{ const f1=seg(u,2.0,3.3),out=u>3.35,f2=seg(u,7.05,9.15),lit=win(u,2,3.35)||win(u,7.05,9.2),k=u<3.4?f1:.5+.5*f2; // fuse
     const fp=v=>[-262-120*(1-v),60*(1-v)*(1-v)*1.4+14*sin(v*7)];if(!blast)line(Array.from({length:12},(_,i)=>fp(lerp(k*.98,1,i/11))),8,'#e9dcc0');
     const j=u>9?sin(u*120)*4:0;
     let p={t:u};
     if(u<1.25)p={...p,turn:.4,px:.2,mouth:'grin',lid:.25,brow:.8,hl:[60,-240],hr:[92,-236],ml:'fist',mr:'fist'};
     else if(u<2.1)p={...p,lean:-.32,turn:-.9,px:-.7,py:.4,mouth:'grin',lid:.2,brow:.8,hl:[lerp(-60,-262,E.io(seg(u,1.3,1.8))),lerp(-200,-20,E.io(seg(u,1.3,1.8)))],hr:[90,-150],ml:'fist'};
     else if(u<3.5)p={...p,lean:.12,turn:.6,eo:0,sleep:0,mouth:'wavy',hl:[-108,-330],hr:[128,-330],hla:-.4,hra:-2.7,ml:'fist',mr:'fist',armFront:1,ar:1,ear:.5,sq:1+.012*sin(u*70)};
     else if(u<4.5)p={...p,turn:.5,eo:u<4?0:1,lid:u<4?0:.3,px:-.4,mouth:'flat',hl:[-100,-240],hr:[120,-240],ml:'fist',mr:'fist',ear:.3};
     else if(u<5.3)p={...p,turn:0,px:0,eo:blink(u*2.2),lid:.36,mouth:'flat',hl:[-90,-130],hr:[100,-130]};
     else if(u<6.9)p={...p,turn:.7,px:.4,lid:.4,py:.1,mouth:'flat',lean:.08,hl:[-60,-140],hr:[78,-268+3*sin(u*9)],mr:'fist',hra:-1.2,armFront:1};
     else if(u<8.05)p={...p,lean:-.2,turn:-.8,px:-.7,py:.5,mouth:u>7.3?'smile':'flat',eo:1,hl:[-120,-180],hr:u>7.4?[120,-330+0*u]:[100,-150],hra:u>7.4?-1.5+.5*sin(u*16):null,ht:u>7.25&&u<7.6?.18*sin(u*18):0};
     else p={...p,turn:kf(u,[[8.05,-.8],[8.5,0]]),px:0,eo:1.05,pop:kf(u,[[8.6,0],[8.75,1,'back']]),ps:u>8.6?.4:.9,mouth:u>8.62?'open':'flat',mo:u>9.1?1:.55,brow:-1,ear:-.3,hl:u>8.6?[-110,-300]:[-90,-130],hr:u>8.6?[120,-300]:[100,-130],lean:blast?-.5:0,rot:0};
     at(j,-j*.6,0,1,1,()=>{ rocket(0,0,0,1);rideCat(p);});
     if(u>1.25&&u<2.1){const h=[-20-262*.98,58-20*.98+ -4];}
     if(win(u,3.35,4.4)){const q=seg(u,3.35,4.4);c.globalAlpha=1-q;shp(ell(-322,-10-90*q,20+30*q,18+26*q),'#cfc9d8',0,0,0,3);c.globalAlpha=1;}
     if(blast){for(let i=0;i<14;i++){const l=rnd(i+floor(u*30));c.fillStyle=['#ff7a1e','#ffd23c','#fff'][i%3];c.beginPath();c.moveTo(-200,-36+i*5.5);c.lineTo(-300-420*l,(i-7)*14);c.lineTo(-200,-22+i*5.5);c.fill();}}
     sC.f=lit?fp(k*.98):null; if(sC.f){const m=c.getTransform();sC.g=[m.a*sC.f[0]+m.c*sC.f[1]+m.e,m.b*sC.f[0]+m.d*sC.f[1]+m.f];}else sC.g=null; }); }
  // mouse helper with a match
  if(u>5.5){const inn=steps(u,5.5,6.7,20,268,6),out=steps(u,8.0,8.8,268,-60,4),w=inn.on?inn:out,mx=u<8?inn.x:out.x;const mv=inn.on||out.on;const wave=win(u,7.3,8);
    const M2=u>9.2;if(!M2){shadow(mx,985,58);toon(MOU,{x:mx,y:982,s:.64,f:u<8?1:-1,t:u,...(mv?legs(w.ph,36,54):{}),hip:mv?70:62,turn:.8,px:.6,py:-.2,mouth:'smile',lid:u>7?0:0,eo:blink(u,.4),hl:[-50,-104],hr:wave?[90,-250]:u<7.2?[lerp(66,120,seg(u,6.7,7)),lerp(-150,-190,seg(u,6.7,7))]:[60,-104],hra:wave?-1.5+.5*sin(u*18):-.6,mr:wave?'open':'fist',ar:wave?1:-1});
      if(u<7.2){const hx=mx+.64*lerp(66,120,seg(u,6.7,7)),hy=982-.64*lerp(150,190,seg(u,6.7,7));line([[hx,hy],[hx+34,hy-40]],7,'#8a5231');sC.m=[hx+36,hy-46];}else sC.m=null;}
    else {toon(MOU,{x:kf(u,[[9.2,-60],[9.6,420]]),y:982,s:.64,t:u,turn:.7,px:.5,py:-.9,eo:1.1,mouth:'o',ht:-.25,...(u<9.6?legs(u*TAU*4,50,50):{}),hl:[-50,-104],hr:[84,-250],hra:-2.8,ar:-1,armFront:1});sC.m=null;}}
  if(u>9.2)for(let i=0;i<16;i++){const k=i/16,q=seg(u,9.2+k*.35,10.4+k*.3);if(q>0&&q<1){c.globalAlpha=(1-q)*.9;const X=RK[0]-300+1900*k*k,Y=RK[1]-760*k*k;shp(ell(X,Y-q*40,40+70*q,36+60*q),'#d8cfe0','#a99fb8',-8,-8,3);c.globalAlpha=1;}}
  grade(); if(sC.g){c.save();c.setTransform(1,0,0,1,0,0);spark(sC.g[0],sC.g[1],52,u);c.restore();}
  if(win(u,1.3,2.05)){const k=E.io(seg(u,1.3,1.8)),X=lerp(640,430,k),Y=lerp(600,836,k);glow(X,Y,90,'rgba(255,170,60,.8)');c.fillStyle='#ffd86b';c.fill(ell(X,Y,8,13));}
  if(sC.m){glow(sC.m[0],sC.m[1],80,'rgba(255,170,60,.8)');c.fillStyle='#ffd86b';c.fill(ell(sC.m[0],sC.m[1],8,13+2*sin(u*30)));}
  if(blast&&blast<1)glow(rx-260,ry+40,420,'rgba(255,150,50,.9)');
 }); }
// ---------- D: sky ride and fireworks
function skyBg(px,py){c.fillStyle=grad(0,0,0,Hh,[0,'#0d1340'],[.7,'#27357f'],[1,'#5b4fa0']);c.fillRect(0,0,W,Hh);for(let i=0;i<170;i++){c.globalAlpha=.4+.6*rnd(i);c.fillStyle='#fff';const r=1.2+2.6*rnd(i+4);c.fill(ell((rnd(i+8)*2400-px*(.1+.1*rnd(i))+4800)%2400-200,(rnd(i+2)*1300-py*.12+2600)%1300-60,r,r));}c.globalAlpha=1;moon(...(sD.m||[1420-px*.04,250-py*.05]),130);for(let k=0;k<7;k++){const x=(k*520-px*.5+7200)%3600-500,y=160+rnd(k)*760-py*.1;c.globalAlpha=.5;c.fillStyle='#8a92da';for(const [a,b,r] of [[0,0,72],[80,-30,88],[172,-4,74],[86,26,84],[-60,22,50]])c.fill(ell(x+a,y+b,r*1.2,r*.66));c.globalAlpha=1;}}
const catHeadPts=(()=>{const P=[];for(let i=0;i<26;i++){const a=-.5+i/25*(PI+1);P.push([cos(a)*150,sin(a)*118]);}for(const s of [-1,1])for(let i=0;i<7;i++){P.push([s*lerp(134,112,i/6),lerp(-50,-190,i/6)]);if(i)P.push([s*lerp(112,46,i/6),lerp(-190,-106,i/6)]);}for(const s of [-1,1])for(let i=0;i<8;i++){const a=i/8*TAU;P.push([s*52+cos(a)*24,-20+sin(a)*30]);}for(let i=0;i<9;i++){const a=i/8*PI;P.push([cos(a)*56,36+sin(a)*30]);}for(const s of [-1,1])for(const q of [-1,0,1])for(let i=0;i<3;i++)P.push([s*(170+i*30),30+q*(20+i*9)]);return P;})();
function sD(u){ const BO=5.35,sh=shake(u,BO,.9,40),fly=u<4.5; sD.m=u<BO?null:[1730,190]; skyBg(u<BO?u*(fly?2600:500):BO*900,u*200);
 const path=v=>v<1.5?[lerp(-400,1150,E.io(v/1.5)),kf(v,[[0,980],[.8,850],[1.5,800]]),-.35]:v<2.7?(()=>{const a=PI/2-(v-1.5)/1.2*TAU;return [1150-300*0+280*cos(a)*1,800-280+280*sin(a),-(v-1.5)/1.2*TAU-.1];})():v<3.2?[lerp(1150,960,E.io(seg(v,2.7,3.2))),lerp(800,600,E.io(seg(v,2.7,3.2))),-.12]:[960+8*sin(v*50)*(v<4.5?1:0),600+7*cos(v*61)*(v<4.5?1:0)+(v>4.5?16*sin((v-4.5)*5):0),-.12+(v>4.5?.12*seg(v,4.5,4.9):0)];
 c.save();c.translate(sh[0],sh[1]);
 if(u<BO){ // trail
  if(u<4.55)for(let i=26;i>0;i--){const v=u-i*.035;if(v<0)continue;const p=path(v),k=i/26,x=p[0]-cos(p[2])*300-(u>1.5?0:0)-(u>=3.0?i*46:0),y=p[1]-sin(p[2])*300+rnd(i+floor(u*20))*20;c.globalAlpha=(1-k)*.8;shp(ell(x,y,22+56*k,20+48*k),i<5?'#ffb14a':'#cfc6e2',0,0,0,0);c.globalAlpha=1;}
  const p=path(u),s=kf(u,[[0,.62],[2.7,.62],[3.3,1.5],[5.3,1.62]]),calm=u>4.5;
  at(p[0],p[1],p[2],s,s,()=>{LW=5.5/sqrt(s);if(!calm)for(let i=0;i<12;i++){const l=rnd(i+floor(u*30));c.fillStyle=['#ff7a1e','#ffd23c','#fff'][i%3];c.beginPath();c.moveTo(-200,-36+i*6);c.lineTo(-290-260*l,(i-6)*12);c.lineTo(-200,-20+i*6);c.fill();}
   rocket(0,0,0,1);const w=sin(u*40);
   rideCat(!calm?{t:u,lean:-.55,hl:[150,-120],hr:[176,-112],ml:'claw',mr:'claw',ht:-.1+.06*w,turn:.9,pop:u<3.3?1:.5,ps:.4,px:.6,mouth:'open',mo:.85+.15*w,brow:-1,ear:.75,hs:[1.12+.05*w,.94],fl:[60,-108],fr:[-120,-150+20*w],fra:1.1,tail:[3.1,.1,.3,30]}
     :{t:u,turn:kf(u,[[4.5,.6],[4.9,0]]),eo:u<4.75?0:1,sleep:0,px:0,mouth:u<4.8?'wavy':'smile',brow:-.6,hl:[-60,-140],hr:win(u,4.7,5.15)?[60+20*sin(u*22),-338]:[90,-150],hra:-2.6,armFront:1,ear:.1}); LW=5.5;});
  if(u>4.95){const q=seg(u,4.95,BO);glow(p[0]+60,p[1]+20,200+700*q,'rgba(255,210,120,.95)',q);}
 } else {const v=u-BO;
  [[960,560,520,'rgb(255,80,110)',0,1.35],[420,360,330,'rgb(90,220,255)',.25,1.2],[1500,400,360,'rgb(130,255,130)',.42,1.2],[760,250,300,'rgb(255,200,70)',.6,1.15],[1240,700,300,'rgb(210,130,255)',.75,1.1]].forEach(([x,y,r,k,d,l],i)=>bloom(x,y,(v-d)/l,r,k,i*40,72));
  if(v<.2){c.fillStyle='rgba(255,250,225,'+(1-v/.2)+')';c.fillRect(-100,-100,W+200,Hh+200);}
  const w=seg(v,1.5,1.8),f=1-seg(v,2.6,2.85);if(w>0){c.save();c.globalCompositeOperation='lighter';catHeadPts.forEach((q,i)=>{const X=960+q[0]*2*E.o(w),Y=540+q[1]*2*E.o(w)+60*seg(v,2.2,2.85)**2;c.globalAlpha=f*(.7+.3*sin(v*30+i));c.fillStyle=i%2?'#ffd86b':'#ff9a3c';c.fill(ell(X,Y,15,15));c.fillStyle='#fff';c.fill(ell(X,Y,7,7));});c.restore();glow(960,540,620,'rgba(255,150,60,.25)',f*w);} }
 c.restore(); }
// ---------- E: soot
function sE(u){ const L=.42,sh=shake(u,L,.5,26);cam(960+sh[0],600+sh[1],kf(u,[[0,1.05],[1,1.15],[3.2,1.45],[4.3,1.3],[5.4,1.12]]),()=>{ c.drawImage(NIGHT,-1500,0);moon(360,200,95);const X=980,Y=965;shadow(X,Y+6,290);
  const go=u>4.45,cx=go?lerp(X,2300,seg(u,4.55,5.4)**1.6):X;
  hay(X,Y,1.35*1,1);
  if(u<L)toon(SOOT,{x:X,y:-200+870*(u/L)**2,s:1,t:u,sq:1.2,hl:[-150,-400],hr:[150,-400],mouth:'open',mo:.8,pop:1,ps:.4,fl:[-60,-60],fr:[70,-70],turn:.2});
  else if(!go){const v=u-L,sit=kf(v,[[0,.6],[.12,1.2],[.26,.92],[.4,1]]),ang=u>3.7;
   toon(SOOT,{x:X,y:710,s:1,t:u,hip:46,sq:sit,fl:[110,10],fr:[138,16],fla:-1,fra:-1.1,hl:ang?[-110,-190]:[-96,-10],hr:ang?[120,-200]:[96,-8],ml:ang?'fist':'open',mr:ang?'fist':'open',hla:ang?null:1.4,hra:ang?null:1.4,turn:u>2.7?-.8:0,px:u>2.7?-.7:0,py:u>2.7?.2:0,eo:u<1?(v<.3?0:1):blink(u*1.7),lid:ang?.24:.34,brow:ang?1:-.3,mouth:win(u,1.5,1.75)?'open':ang?'grin':'flat',mo:.3,ear:.35,ht:.03*sin(u*3),tailPts:s=>{const P=[];for(let i=0;i<=26;i++){const a=i/26;P.push([s[0]-190*a,s[1]-20-150*a*a+10*sin(u*3-a*4)*a]);}return P;}});
   if(win(u,1.5,2.6)){const q=seg(u,1.5,2.6);c.globalAlpha=1-q;for(const o of [0,1,2])shp(ell(X+10+o*22*q,470-160*q-o*24*q,20+40*q,17+34*q),'#b9b2c4','#8f889c',-5,-5,3);c.globalAlpha=1;}}
  else toon(SOOT,{x:cx,y:lerp(710,955,E.i(seg(u,4.45,4.7))),s:1,t:u,...catRun(u*TAU*2.9)});
  // straw flies
  if(u>L&&u<1.6)for(let i=0;i<26;i++){const q=u-L,x=X+(rnd(i)-.5)*2*620*q,y=700-(500+500*rnd(i+3))*q+1400*q*q;at(x,y,q*9*(rnd(i+5)-.5),1,1,()=>line([[-24,0],[24,0]],7,'#e0b957'));}
  // tail flame; the mouse blows it out
  const te=[X-70-190,Y-0]; const fx=X-72*0-238,fy=710-46-14-20-150+30; const fl=u<3.1?1:0;
  const mw=steps(u,1.9,2.7,380,600,5),run_=u>4.2;const mx=run_?lerp(600,2500,seg(u,4.2,5.3)**1.5):mw.x;const up=kf(u,[[2.6,0],[2.75,1],[4.1,1],[4.25,0]]);shadow(mx,972,60);
  toon(MOU,{x:mx,y:968-300*0*up,s:.72,t:u,...(run_?{...mouRun(u*TAU*4)}:{...(mw.on?legs(mw.ph,36,54):{}),hip:62,sq:win(u,2.75,3.0)?1.12:win(u,3.0,3.3)?.94:1,turn:.8,px:.6,py:-.6,ht:-.12,mouth:win(u,3.0,3.35)?'o':'smile',puff:win(u,2.75,3.0)?1.6:0,eo:u>3.5?1.1:1,hl:[-40,-110],hr:[54,-120],brow:u>3.9?-1:0,pop:win(u,3.95,4.2)?.8:0})});
  if(win(u,3.0,3.3))for(let i=0;i<4;i++)line([[660+i*6,760-i*12],[720+60*seg(u,3,3.2),690-i*16]],5,'#fff');
  if(u>=3.1&&u<3.9){const q=seg(u,3.1,3.9);c.globalAlpha=1-q;shp(ell(fx,fy-20-90*q,14+22*q,12+20*q),'#cfc9d8',0,0,0,3);c.globalAlpha=1;}
  grade(); if(fl&&u>L+.2&&!go){glow(fx,fy-10,130,'rgba(255,150,50,.8)');at(fx,fy+14,0,.42,.62,()=>{for(const [k,f] of [[1,'#ff7a1e'],[.62,'#ffd23c']]){const q=new Path2D();q.moveTo(-40*k,0);q.quadraticCurveTo(-46*k,-50*k,(6+10*sin(u*17))*k,(-120-16*sin(u*23))*k);q.quadraticCurveTo(46*k,-50*k,40*k,0);q.closePath();c.fillStyle=f;c.fill(q);}});}
 }); }
// ---------- F: day chase, washing line
const cloth=(x,y,w,h,t,col,sh,i)=>{const q=new Path2D(),f=v=>12*sin(t*5+v*5+i);q.moveTo(x,y);q.lineTo(x+w,y);q.bezierCurveTo(x+w+f(0),y+h*.4,x+w-f(1),y+h*.7,x+w+f(.5),y+h);q.quadraticCurveTo(x+w/2,y+h+f(.8)+10,x+f(.2),y+h);q.bezierCurveTo(x-f(1),y+h*.7,x+f(0),y+h*.4,x,y);q.closePath();shp(q,col,sh,-14,-10);line([[x+f(.2)+6,y+h-22],[x+w/2,y+h-12+f(.8)],[x+w+f(.5)-6,y+h-22]],8,'#ffd23c');for(const s of [.12,.88])shp(rr(x+w*s-5,y-12,10,26,3),'#c98f58',0,0,0,3);};
const veil=(hp,t,w=1)=>{const q=new Path2D(),[x,y]=hp,f=v=>14*sin(t*11+v)*w;q.moveTo(x-116,y+96+f(0));q.bezierCurveTo(x-150,y-10,x-126,y-86,x-86,y-134);q.quadraticCurveTo(x-54,y-108,x,y-104);q.quadraticCurveTo(x+54,y-108,x+86,y-134);q.bezierCurveTo(x+132,y-80,x+140,y-10,x+118,y+112+f(1));q.quadraticCurveTo(x+60,y+84+f(2),x,y+116+f(3));q.quadraticCurveTo(x-60,y+84+f(4),x-116,y+96+f(0));q.closePath();shp(q,'#e8447a','#b22c5b',12,-12);c.save();c.clip(q);for(let i=0;i<22;i++){c.fillStyle='#ffd8e4';c.fill(ell(x-120+rnd(i)*240,y-110+rnd(i+30)*210,7,7));}c.restore();line([[x-108,y+82+f(0)],[x-50,y+76+f(4)],[x,y+100+f(3)]],7,'#ffd23c');line([[x,y+100+f(3)],[x+60,y+70+f(2)],[x+110,y+96+f(1)]],7,'#ffd23c');};
function sF(u){ const V=1750,sh=shake(u,3.0,.4,14),lx=1250+(2.6-u)*V;cam(W/2+sh[0],Hh/2+20+sh[1]+6*sin(u*20),1.04,()=>{ scrollBg(YARD,u,V,500);const Y=965;
  const cx=kf(u,[[0,250],[1.4,640],[2.4,700],[3.1,560],[4.2,700],[5.4,760]]),mx=kf(u,[[0,1150],[1.4,1290],[4.2,1330],[5.4,1560]]);const cp=u*TAU*2.7,mp=u*TAU*4,veiled=lx+90<cx+40;
  // hens scatter
  for(let i=0;i<3;i++){const hx=1100+i*170+(1.15-u)*V,q=u-1.05-i*.05;if(hx>-300-V&&hx<2400){const y=q>0?Y-30-620*q+500*q*q-i*30:Y-10,X=q>0?hx+q*V*.9:hx;if(y>-200&&X>-200&&X<2200)at(X,y,q>0?.3*sin(u*30):0,1,1,()=>{const w=q>0?sin(u*50+i)*50:0;line([[-6,30],[-8,54]],5,'#e8952e');line([[10,30],[12,54]],5,'#e8952e');const b=new Path2D();b.moveTo(-50,-26);b.quadraticCurveTo(-20,8,6,-14);b.quadraticCurveTo(14,-50,34,-50);b.quadraticCurveTo(56,-44,46,-14);b.quadraticCurveTo(44,34,0,36);b.quadraticCurveTo(-44,32,-50,-26);shp(b,i==1?'#c9682f':'#fffaf0',i==1?'#97471d':'#dccdb8',-7,-7,4);shp(ell(-6,2-w*.4,24,abs(w)*.5+12,-.4),i==1?'#a8521f':'#eadfce',0,0,0,4);const m=new Path2D();m.moveTo(26,-50);m.lineTo(30,-66);m.lineTo(37,-54);m.lineTo(44,-66);m.lineTo(46,-48);shp(m,'#e2372f',0,0,0,3.4);const k=new Path2D();k.moveTo(50,-38);k.lineTo(68,-31);k.lineTo(49,-26);shp(k,'#f0a12e',0,0,0,3.4);c.fillStyle=INK;c.fill(ell(40,-37,4,5));});if(q>0)for(let k=0;k<3;k++)at(X-60-k*40,y+40+k*22,u*4+k,1,1,()=>shp(ell(0,0,15,5),'#fff',0,0,0,2.6));}}
  // washing line behind
  if(lx>-900&&lx<2900){for(const p of [-420,560])shp(rr(lx+p-11,360,22,620,4),'#8a5231','#5f351d',-8,0);line([[lx-410,400],[lx+70,452],[lx+560,400]],6,'#fff3df');cloth(lx-360,416,190,250,u,'#3f8fd6','#2a659c',1);if(!veiled)cloth(lx-120,436,260,330,u,'#e8447a','#b22c5b',2);cloth(lx+230,424,210,230,u,'#62b356','#3f8238',3);}
  shadow(cx,Y+6,170);const p={...catRun(cp),x:cx,y:Y-abs(sin(cp))*26,s:1.02,t:u};
  if(veiled)Object.assign(p,{mouth:'flat',lean:.35,ht:0,hl:[150+20*sin(u*20),-290+40*cos(u*17)],hr:[190+20*cos(u*20),-270+40*sin(u*19)],rot:.09*sin(u*9),over(hp){veil(hp,u);}});
  toon(CAT,p);
  if(veiled&&u<3.4)burst(cx+90,Y-380,130*E.o(seg(u,2.98,3.1))*(1-seg(u,3.2,3.4)),.3);
  const duck=win(u,2.35,2.75),tease=win(u,3.7,4.6);shadow(mx,Y+6,74);
  toon(MOU,{...mouRun(mp),x:mx,y:Y-abs(sin(mp))*12,s:.66,t:u,...carry({lr:u*3}),hip:60,sq:duck?.7:1+.04*sin(mp*2),turn:tease?-1:.9,px:tease?-.7:.6,ht:-.2,mouth:tease?'':'grin',tongue:tease,eo:tease?.6:1.05});
  feetDust(u,mx-70,Y+4,.45);feetDust(u+.1,cx-130,Y+4,.9);}); speed(u,12,.4); }
// ---------- G: the well
function sG(u){ const [wx,wy]=WELL,SP=6.7,sh=shake(u,SP+.05,.6,24);cam(kf(u,[[0,1000],[1.3,1000],[2.4,1010],[4.6,1010],[6.2,1010],[9,1080],[13,1090]])+sh[0],kf(u,[[0,610],[1.3,560],[2.6,545],[5.3,540],[6.2,590],[9,590],[13,600]])+sh[1],kf(u,[[0,1.02],[1.3,1.03],[2.8,1.2],[5.3,1.24],[6.2,1.06],[9.4,1.12],[13,1.18]]),()=>{ c.drawImage(YARD,-330,0);LW=5.5;
  shadow(wx,wy+14,300,.35);wellBack();shp(ell(wx,wy-786,30,30),'#8c97a3','#69737e',-5,-5);
  const HY=745,over=u>1.35,sw=u>8.6; // rope and bucket
  const bk=kf(u,[[8.6,0],[10.9,1]]),by=lerp(1060,610,bk);
  const inWell=f=>{c.save();const q=new Path2D();q.rect(-500,-900,3200,900+wy-196);q.ellipse(wx,wy-196,176,38,0,0,PI);c.clip(q);f();c.restore();};
  // cat arrives, hangs in the air
  if(u<SP){ let p;
   if(u>.75&&!over){const q=seg(u,.75,1.35),x=lerp(120,wx,q);p={...catRun(u*TAU*2.8),x,y:lerp(985,HY,E.io(seg(q,.62,1)))-60*sin(seg(q,.62,1)*PI),mouth:'flat',lean:.3,ht:0,hl:[150,-290],hr:[190,-270],over(hp){veil(hp,u);}};}
   else if(over){const ph=u*TAU*2.8*(u<2.3?1:0),off=u>2.75,dn=u>5.75;const lk=win(u,4.0,4.6);
    p={x:wx,y:HY-6*sin(u*3)*(dn?0:1),hip:140,...(u<2.3?legs(ph,100,80):{fl:[-40,0],fr:[44,0]}),hl:[-90,-150],hr:[96,-150],turn:0,mouth:'flat'};
    if(!off)p.over=hp=>veil(hp,u,u<2.3?1:.3);
    if(u<2.3)Object.assign(p,{hl:[-130,-260+20*sin(u*20)],hr:[140,-270+20*cos(u*20)],lean:.12});
    else if(!off)Object.assign(p,{hl:[-60,-330],hr:[70,-340],ml:'fist',mr:'fist',armFront:1});
    else if(u<3.4)Object.assign(p,{mouth:'grin',lid:.25,brow:.7,turn:.4*sin(u*5),px:.5*sin(u*5)});
    else if(u<4.0)Object.assign(p,{mouth:'flat',fr:[50,34+30*abs(sin(u*11))],fra:.5,py:.4,px:.3,eo:1});
    else if(lk)Object.assign(p,{mouth:'flat',py:.95,ht:.12,hdy:10,eo:1.05,ps:.8,ear:.2});
    else if(u<5.3)Object.assign(p,{py:0,px:0,eo:1.12,ps:.45,mouth:'wavy',brow:-1,browy:.6,ear:.45});
    else if(!dn)Object.assign(p,{py:0,eo:1.1,ps:.5,mouth:'wavy',brow:-1,ear:.6,hr:[110,-320],hra:-1.55+.45*sin(u*20),ar:1});
    else {const b=seg(u,5.75,6.05),f=seg(u,6.05,6.4);Object.assign(p,{y:HY+700*f*f+120*b*(1-0*f),hdy:-120*b*(1-f)-10,fl:[-26,20],fr:[26,24],fla:1.1,fra:1.1,hl:[-100,-330-120*b],hr:[100,-330-120*b],pop:1,ps:.35,mouth:f?'open':'wavy',mo:.8,brow:-1,ear:-.3,sq:1+.25*b});}}
   if(p&&u<6.45)inWell(()=>toon(CAT,{s:1,t:u,...p}));
   if(over&&u<2.3)for(let i=0;i<3;i++){const q=(u*4+i/3)%1;c.globalAlpha=1-q;shp(ell(wx-60-120*q,HY+6+i*10,18*(1-q*.4),15*(1-q*.4)),'#fff',0,0,0,3);c.globalAlpha=1;}
   if(u>2.75&&u<3.9){const q=u-2.75;inWell(()=>at(wx-170*q-60,HY-330+320*q*q+120*q,-.6*q,1-.1*q,1-.3*q,()=>veil([0,0],u,1)));}}
  if(sw){line([[wx,wy-766],[wx,by-150]],7,INK);line([[wx,wy-766],[wx,by-150]],4,'#e4c48a');}
  // bucket with the soaked cat
  if(sw){const v=u-10.9,spit=win(u,11.35,12.0),sway=.06*sin(u*4);inWell(()=>{at(wx,by-150,sway,1,1,()=>{ line([[-92,80],[0,0],[92,80]],6,'#8c97a3');
     toon(WET,{x:-6,y:252,s:.9,t:u,hip:54,fl:[-34,-70],fr:[4,-70],hl:[-100,-212],hr:[100,-212],hla:1.6,hra:1.6,turn:.1,eo:u>12.35?1:blink(u,.3),lid:.44,py:.1,mouth:spit?'o':'flat',puff:0,brow:-.3,ear:.85,ht:.04*sin(u*5),tail:[2.6,-1.2,.1,3],hs:win(u,10.4,11.35)?[1.12,1]:[1,1],armFront:1,over(hp){at(hp[0]-4,hp[1]-92,.12*sin(u*14)+(u>12.2?.4*sin(u*34)*max(0,1-(u-12.2)):0),1,1,()=>{const f=new Path2D();f.moveTo(-78,0);f.quadraticCurveTo(-10,-52,56,-6);f.lineTo(96,-34);f.lineTo(90,26);f.lineTo(56,2);f.quadraticCurveTo(-10,40,-78,0);shp(f,'#ff9b4a','#d96d22',-6,-8);shp(ell(-48,-8,9,10),'#fff',0,0,0,3);c.fillStyle=INK;c.fill(ell(-49,-8,4,5));for(let i=0;i<3;i++)line([[-16+i*22,-18],[-8+i*22,-4],[-16+i*22,10]],3.4,'#d96d22');});}});
     const b=new Path2D();b.moveTo(-104,80);b.lineTo(104,80);b.lineTo(80,232);b.quadraticCurveTo(0,250,-80,232);b.closePath();shp(b,'#a9b6c2','#7b8996',-16,-10);shp(rr(-110,70,220,18,8),'#c9d4dd','#8c97a3',0,-7);line([[-92,150],[0,164],[92,150]],5,'#7b8996');});});
     if(spit){for(let i=0;i<16;i++){const q=((u-11.35)*1.7+i/16)%1;if((u-11.35)*1.7<i/16*.6)continue;shp(ell(wx+40+260*q,by-178-240*q*(1-q)*1.9+230*q*q,13,10),'#8fd8ff','#4aa8e0',-3,-3,3);}}
     for(let i=0;i<5;i++){const q=(u*1.5+i/5)%1;if(bk>.3)inWell(()=>shp(ell(wx-90+i*44,by+90+240*q*q,6,10),'#8fd8ff',0,0,0,2.6));}}
  wellFront();wellTop();
  // splash column
  if(u>SP&&u<SP+1.25){const q=u-SP,h=520*sin(min(1,q/1.1)*PI);const w=new Path2D();w.moveTo(wx-150,wy-190);w.bezierCurveTo(wx-90,wy-190-h*.5,wx-150,wy-190-h*.9,wx-90,wy-190-h);w.quadraticCurveTo(wx-40,wy-240-h,wx,wy-196-h);w.quadraticCurveTo(wx+50,wy-250-h,wx+96,wy-186-h);w.bezierCurveTo(wx+150,wy-190-h*.9,wx+90,wy-190-h*.5,wx+150,wy-190);w.closePath();if(h>10){shp(w,'#8fd8ff','#55b2e8',-26,-10);line([[wx-50,wy-200],[wx-40,wy-190-h*.6]],9,'#d8f3ff');line([[wx+30,wy-210],[wx+20,wy-190-h*.75]],9,'#d8f3ff');}drops(wx,wy-300,q,22,520,900,3);}
  // mouse
  const jp=seg(u,.18,.75),crank=win(u,8.4,10.9);let mx=u<.18?lerp(-200,560,u/.18):u<.75?lerp(560,1430,jp):kf(u,[[.75,1430],[1.0,1470],[7.9,1470],[8.4,1395]]),my=985-(jp>0&&jp<1?430*sin(jp*PI):0);shadow(mx,990,64*(jp>0&&jp<1?.6:1));
  const ca=u*8.5,wav=win(u,5.35,5.9);const hx=wx+232,hy=wy-330;
  if(sw||u>7.5){at(hx-24,hy,0,1,1,()=>{const a=crank?ca:0;line([[-14,0],[24,0]],14,INK);line([[-14,0],[24,0]],8,'#8c97a3');line([[24,0],[24+20*cos(a),58*sin(a)]],14,INK);line([[24,0],[24+20*cos(a),58*sin(a)]],8,'#8c97a3');line([[24+20*cos(a),58*sin(a)],[70+20*cos(a),58*sin(a)]],18,INK);line([[24+20*cos(a),58*sin(a)],[70+20*cos(a),58*sin(a)]],11,'#c98f58');});}
  const S=.72,loc=(X,Y)=>[-(X-mx)/S,(Y-my)/S];const grip=loc(hx+30+20*cos(ca),hy+58*sin(ca));
  const lg=win(u,12.0,13.1);
  toon(MOU,{x:mx,y:my-(lg?abs(sin(u*22))*8:0),s:S,f:u<1?1:-1,t:u,...(u<.18||win(u,7.9,8.4)?legs(u*TAU*4,50,50):jp>0&&jp<1?{fl:[-70,-20],fr:[80,-44],fla:.8,fra:-.5}:{}),...(u<8?carry({}):{}),hip:62,lean:jp>0&&jp<1?.3:crank?.12*sin(ca):0,rot:jp>0&&jp<1?lerp(-.25,.25,jp):0,wind:u<1?1:0,
    turn:.7,px:.6,py:u<5.7&&u>1?-.6:win(u,8.4,13)?-.4:0,mouth:lg?'grin':crank?'wavy':win(u,1.3,4)?'smile':win(u,SP,SP+1)?'wavy':'grin',eo:lg?0:win(u,SP,SP+.9)?0:blink(u,1.1),sleep:lg,ht:lg?-.15+.1*sin(u*22):-.06,
    ...(wav?{hr:[110,-250],hra:-1.5+.5*sin(u*20),bigBack(){laddu(-30,-384,LR);}}:{}),...(crank?{hl:grip,hr:[grip[0],grip[1]-8],ml:'fist',mr:'fist',armsBack:0,armFront:1,brow:.5}:{}),...(lg?{hl:[40,-70],hr:[80,-76],armFront:1}:{})});
  if(u>=8)laddu(1580,945,52);
  if(crank)for(let i=0;i<2;i++)sweat(mx-40+i*90,my-240-60*((u*1.7+i*.5)%1),.9,(u*1.7+i*.5)%1);
 }); }
// ---------- H: cold and hungry
function sH(u){ const sn=win(u,1.65,2.0),sh=shake(u,1.68,.4,14);cam(kf(u,[[0,1130],[4.3,1100],[5.1,560],[7.4,560],[9.2,880],[12.5,900]])+sh[0],kf(u,[[0,640],[4.3,700],[5.1,640],[7.4,640],[9.2,690],[12.5,700]])+sh[1],kf(u,[[0,1.1],[4.3,1.4],[5.1,1.4],[7.4,1.5],[9.2,1.3],[10.5,1.4],[12.5,1.5]]),()=>{ c.drawImage(NIGHT,-260,0);moon(960,170,100);
  const X=1130,Y=960,a=u-0,sad=u<10.4,got=u>11.2;shadow(X,Y+6,190);c.fillStyle='rgba(120,190,240,.35)';c.fill(ell(X+30,Y+12,230,26));
  // empty plate
  shp(ell(X-215,Y+4,84,15),'#d8dde2','#9fa9b3',0,-5);c.fillStyle='#b9c2cb';c.fill(ell(X-215,Y+1,58,8));
  const shv=u<9?sin(u*62)*2.6:0,wob=win(u,3.0,3.9)?sin(u*44)*.03:0;
  toon(WET,{x:X+shv,y:Y,s:1.08,f:-1,t:u,hip:54,wx:1+wob,sq:sn?.9:win(u,1.1,1.65)?1.06:1+.012*sin(u*3),lean:sn?.3:win(u,1.1,1.65)?-.12:.05,fl:[96,0],fr:[122,6],fla:-1.1,fra:-1.15,
    hl:got?[116,-150]:sad?[44,-120]:[60,-130],hr:got?[150,-150]:sad?[-40,-128]:[90,-120],hla:got?-.4:null,hra:got?-.4:sad?3:null,ml:'open',armFront:got,al:1,ar:sad?1:-1,
    turn:u<9.8?.35:.85,px:u<9.8?-.1:.7,py:u<4.6?.65:u<9.8?.6:.55,eo:sn?0:u<1.65&&u>1.1?.4:sad?1:1.12,lid:sad?.36:0,brow:-1,browy:sad?0:.6,ear:sad?.8:kf(u,[[10.4,.8],[10.8,-.1]]),mouth:sn?'open':u<1.65&&u>1.1?'wavy':got?'smile':u>10.4?'o':'wavy',mo:.5,ht:sad?.12:0,
    tail:[2.5,-.8,.06,2],over(hp){if(got)half(134,-172,52,1,.1);const t2=u>3.9&&u<9.6;if(t2)for(const s of [-1,1]){const q=((u-3.9)*.55+(s>0?.5:0))%1;shp(ell(hp[0]+9+s*40,hp[1]+14+110*q*q,7,11),'#9fe0ff','#5bb4e6',-2,-2,3);}if(got)for(const s of [-1,1])shp(ell(hp[0]+22+s*36,hp[1]+22,6,8),'#9fe0ff',0,0,0,2.5);}});
  if(u<9)for(const s of [-1,1])for(let i=0;i<2;i++)line([[X+s*(170+i*26),Y-330],[X+s*(182+i*26)+6*sin(u*30),Y-290],[X+s*(170+i*26),Y-250]],5,'#dfe8ff');
  if(sn)for(let i=0;i<12;i++){const q=seg(u,1.65,2.0);line([[X-150-60*q,Y-350+i*8],[X-150-(140+200*rnd(i))*q-60,Y-380+i*18+60*q]],4,'#d8f3ff');}
  if(win(u,3.0,3.9))for(let i=0;i<3;i++){const q=((u-3)*2.2+i/3)%1;c.globalAlpha=1-q;c.beginPath();c.arc(X-10,Y-90,80+q*110,-.5,.5);c.lineWidth=7;c.strokeStyle='#fff';c.stroke();c.beginPath();c.arc(X-10,Y-90,80+q*110,PI-.5,PI+.5);c.stroke();c.globalAlpha=1;}
  // mouse on an upturned pot
  const PX=420,PY=965;at(PX,PY-150,PI,1.4,1.4,()=>{const o=LW;LW=o/1.4;potShape();LW=o;});
  const top=PY-150+2,jm=seg(u,7.5,7.85),wk=steps(u,7.95,9.3,560,770,7),br=u>9.7,give=u>10.2;
  let m={s:.7,t:u};const bite=win(u,4.95,5.45);
  if(u<7.5){const s=u>5.45;Object.assign(m,{x:PX+4,y:top,hip:30,fl:[74,10+5*sin(u*3)],fr:[96,6-5*sin(u*3)],fla:-.6,fra:-.7,hl:[16,bite?-122:-92],hr:[104,bite?-122:-92],hra:3.4,armFront:1,turn:s&&u<6.3?.95:.6,px:s?.8:.3,py:s?.1:.2,mouth:bite?'open':s?'wavy':'smile',mo:.5,ear:s?.6:0,brow:s?-1:0,lid:win(u,6.4,7.4)?.3:0,ht:s?.05:0,sq:win(u,6.6,7.0)?1.06:1});if(win(u,6.3,7.4))m.py=.9;m.over=()=>laddu(62,bite?-124:-88,56);}
  else if(u<7.95)Object.assign(m,{x:lerp(PX+4,560,jm),y:lerp(top,960,jm*jm)-60*sin(jm*PI),turn:.8,hl:[16,-92],hr:[104,-92],hra:3.4,armFront:1,mouth:'smile',sq:u>7.85?.85:1.08,over(){laddu(62,-88,56);}});
  else Object.assign(m,{x:wk.x,y:962,...(wk.on?legs(wk.ph,36,46):{}),hip:wk.on?68:62,turn:.85,px:.7,py:-.35,eo:blink(u,.2)||.5,mouth:br?'smile':'smile',lean:give&&!got?.18:0,sq:win(u,9.45,9.7)?.9:1,armFront:1,
     hl:give?(got?[-20,-96]:[-10,-96]):br?[-14,-150]:[20,-110],hr:give?(got?[60,-100]:[150,-170]):br?[112,-150]:[104,-110],hra:give&&!got?-.4:br?0:3.4,hla:br?3:null,ear:-.05,
     over(){if(!br)laddu(62,-106+(win(u,9.45,9.7)?6*sin(u*70):0),56);else{half(give?10:lerp(56,18,E.o(seg(u,9.7,9.9))),give?-112:-158,56,1,0);if(!got)half(give?lerp(100,176,E.io(seg(u,10.2,10.5))):lerp(68,104,E.o(seg(u,9.7,9.9))),give?lerp(-158,-190,E.io(seg(u,10.2,10.5))):-158,56,-1,0);}}});
  if(u>=7.5)shadow(m.x,966,62);toon(MOU,m);
  if(win(u,9.68,9.9))burst(wk.x+44,850,70*E.o(seg(u,9.68,9.76)),.2);
  grade(); glow(960,170,360,'rgba(255,240,190,.4)');
 }); }
// ---------- I: friends, and a shadow
function sI(u){ const th=[4.0,4.65,5.3],sh=th.map(t=>shake(u,t,.35,13)).reduce((a,b)=>[a[0]+b[0],a[1]+b[1]],[0,0]);cam(960+sh[0],kf(u,[[0,640],[4.8,640],[6,560],[8,555]])+sh[1],kf(u,[[0,1.42],[4,1.48],[4.8,1.42],[6,1.1],[8,1.16]]),()=>{ c.drawImage(NIGHT,-420,0);moon(960,250,150);glow(960,250,520,'rgba(255,240,190,.35)');
  const rise=E.o(seg(u,5.3,6.1)),stop=u>4.15,turnb=u>6.3,scr=u>6.95,hug=u>7.15;
  if(rise>0)toon(DOG,{x:985,y:1290-rise*290,s:1.5,t:u,turn:0,px:0,py:.9,lid:scr?.12:.3,brow:1,mouth:scr?'open':'grin',mo:.55,drool:scr?0:abs(sin(u*2.6)),ht:.03*sin(u*3),hl:[-150,-330+20*sin(u*4)],hr:[150,-330-20*sin(u*4)],ml:'claw',mr:'claw',ear:.05*sin(u*6)});
  const sq=[.75,1.55,2.35,3.2].some(t=>win(u,t-.1,t+.08)),ch=!stop&&u>.8,X=1085,Y=965;const jmp=th.reduce((a,t)=>a+(win(u,t,t+.2)?26*sin(seg(u,t,t+.2)*PI):0),0);shadow(X,Y+6,190);shadow(820,Y+6,70);
  const pat=win(u,2.7,3.7),sq2=k=>k;
  toon(WET,{x:X-(hug?70:0)+(scr?sin(u*80)*3:0),y:Y-jmp,s:1.08,f:-1,t:u,hip:54,fl:[96,0],fr:[122,6],fla:-1.1,fra:-1.15,sq:1+(ch?.012*sin(u*26):0)+(scr?.06:0),hl:hug?[120,-150]:[70,sq?-250:-190],hr:hug?[150,-190]:pat?[248,-245+14*sin(u*14)]:[108,sq?-250:-190],hra:hug?0:pat?1.3:null,armFront:1,
    turn:turnb&&!scr?0:scr?.2:.6,px:turnb?0:stop?-.0:.4,py:turnb?-.95:stop?0:.2,eo:sq||(ch&&!pat)?.12:pat?0:1.08,sleep:pat,pop:scr?1:0,ps:turnb?.45:1,mouth:scr?'open':sq?'open':ch?'grin':stop?'wavy':'smile',mo:scr?.9:.4,brow:stop?-1:0,ear:stop?-.2:.15,ht:turnb&&!scr?-.16:0,over(hp){if(!hug)half(100,sq?-272:-212,50,1,.1);}});
  toon(MOU,{x:820+(hug?90:0)+(scr?sin(u*83)*3:0),y:Y-jmp*1.3-(hug?60*E.o(seg(u,7.15,7.3)):0),s:.8,t:u,hip:hug?62:36,fl:hug?[-20,-10]:[66,4],fr:hug?[40,-16]:[90,-2],fla:hug?.4:-.9,fra:hug?.4:-1,hl:hug?[90,-150]:[22,sq?-122:-92],hr:hug?[126,-170]:[96,sq?-122:-92],hra:hug?0:3.4,armFront:1,turn:turnb&&!scr?0:.7,px:turnb?.1:stop?0:.5,py:turnb?-.95:stop?0:pat?-.4:.1,eo:sq?.1:ch&&!pat?.14:1.1,pop:scr?1:0,ps:turnb?.45:1,mouth:scr?'open':sq?'open':ch?'chew':stop?'wavy':'smile',mo:scr?.7:abs(sin(u*14)),puff:ch&&!sq?1+.3*sin(u*28):0,brow:stop?-1:0,ear:stop?.3:-.05,ht:turnb&&!scr?-.18:pat?.1:0,over(hp){if(!hug)half(60,sq?-120:-86,54,1,0);}});
  if(u>.9&&u<4.2)for(let i=0;i<6;i++){const q=(u*.5+i/6)%1;c.globalAlpha=sin(q*PI);heart(940+60*sin(q*6+i*2)+(i-3)*22,700-380*q,.7+.7*rnd(i),.25*sin(q*8));c.globalAlpha=1;}
  c.save();c.setTransform(1,0,0,1,0,0);const k=E.io(seg(u,4.5,5.9));if(k>0){c.fillStyle='rgba(16,8,40,'+.34*k*(scr?.3:1)+')';c.fillRect(0,0,W,Hh);}c.restore();
  grade('#ccd2f8');
 }); }
// ---------- J: run together, share again
function dogEats(u){ cam(960,kf(u,[[0,620],[1.7,600]]),kf(u,[[0,1.2],[1.7,1.42]]),()=>{ c.drawImage(NIGHT,-1000,0);moon(1380,190,95);const X=930,Y=975;shadow(X,Y+10,250);
  toon(DOG,{x:X,y:Y,s:1.3,t:u,hip:72,fl:[112,0],fr:[142,6],fla:-1,fra:-1,hl:[60,-200],hr:[140,-205],hra:-2.6,armFront:1,turn:.25,eo:0,sleep:1,mouth:'chew',mo:abs(sin(u*15)),ht:.07*sin(u*7),ear:.16*sin(u*14),sq:1+.02*sin(u*15),tail:[2.5,.5,.55,24],over(){half(96,-214,46,1,.2);}});
  for(let i=0;i<6;i++){const q=(u*.8+i/6)%1;c.globalAlpha=sin(q*PI);heart(X+(i-2.5)*74,Y-470-170*q,1.2+.6*rnd(i),.25*sin(q*9));c.globalAlpha=1;}
  for(let i=0;i<7;i++){const q=(u*2+i/7)%1;c.fillStyle='#ffb02e';c.globalAlpha=1-q;c.fill(ell(X+40+(rnd(i)-.5)*190*q,Y-330+190*q*q,6,5));c.globalAlpha=1;}
  grade('#ccd2f8'); }); }
function sJ(u){ if(win(u,4.15,5.75))return dogEats(u-4.15); const V=1800,TS=3.0,CT=3.75,stopT=4.05,hi=win(u,6.2,6.75);cam(W/2,Hh/2+20+6*sin(u*20),1.04,()=>{ scrollBg(NIGHT,u,V,300);moon(1500,190,95);const Y=965;const cp=u*TAU*2.8;
  const cx=kf(u,[[0,900],[2,1180],[5,1160],[6,1050],[9.5,1050]]),fall=u>stopT?V*.92*(u-stopT)**1.25:0,dx=kf(u,[[0,250],[2.6,560],[3.75,560]])-fall;
  if(dx>-500){const st=u>stopT;shadow(dx,Y+16,230);toon(DOG,{x:dx,y:Y+14-(st?0:abs(sin(cp*.9))*26),s:1.28,t:u,...(st?{hip:70,fl:[110,0],fr:[140,6],fla:-1,fra:-1,hl:[70,-190],hr:[112,-190],armFront:1,turn:.5,eo:0,sleep:1,mouth:'chew',mo:abs(sin(u*16)),ear:-.1+.1*sin(u*12),tail:[2.6,.6,.5,22]}:{...catRun(cp*.9),brow:1,lean:.5,mo:u>TS?.95:.45+.1*sin(cp*2),py:u>TS?-.6:.1,pop:u>TS+.2?.4:0,ps:u>TS?1.2:.85,tail:[2.95,.5,.3,16]})});
    if(st)for(let i=0;i<4;i++){const q=(u*1.2+i/4)%1;c.globalAlpha=sin(q*PI);heart(dx+(i-1.5)*60,Y-430-160*q,1.1,.2*sin(q*9));c.globalAlpha=1;}else feetDust(u,dx-170,Y+10,1.1);}
  shadow(cx,Y+6,170);const happy=u>4.6,ca=catRun(cp);
  toon(CAT,{...ca,x:cx,y:Y-abs(sin(cp))*26,s:1.02,t:u,lean:happy?.3:.55,ht:happy?-.1:-.35,brow:happy?0:-1,lid:0,turn:win(u,2.2,4.4)?-1:.9,px:win(u,2.2,4.4)?-.8:.5,pop:u<2.2?.6:0,ps:u<2.2?.5:1,eo:happy?(hi?0:1):1.1,sleep:hi,mouth:happy?'grin':'open',mo:.5,ml:'open',mr:'open',hr:hi?[110,-440]:ca.hr,hra:hi?-1.4:null,ar:hi?1:-1,armFront:0,over(hp){
     const [hx,hy]=hp,thr=seg(u,TS-.5,TS),h2=hi?1:0;
     toon(MOU,{x:hx-6,y:hy-58,s:.62,t:u,hip:32,fl:[60,6],fr:[86,2],fla:-.8,fra:-.9,wind:1,turn:win(u,2.2,4.4)?-1:.8,px:win(u,2.2,4.4)?-.8:.5,brow:happy?0:-1,eo:hi?0:1.08,sleep:hi,pop:u<2.2?.5:0,mouth:happy?'grin':u<2.2?'open':'smile',mo:.5,armFront:1,rot:thr>0&&thr<1?-.3*sin(thr*PI):0,
       hl:u<TS?[lerp(20,-80,E.io(thr)),lerp(-110,-260,E.io(thr))]:u<TS+.35?[-150,-150]:[-50,-110],hr:u<TS-.5?[100,-110]:hi?[120,-250]:happy?[90,-230+20*sin(u*12)]:[70,-110],hra:hi?-1:null,ar:hi?1:-1,over(){if(u<TS)half(lerp(60,-84,E.io(thr)),lerp(-112,-300,E.io(thr)),58,1,0);}});}});
  if(u>=TS&&u<CT+.3){const q=seg(u,TS,CT),sx=cx-70,sy=Y-620;half(lerp(sx,dx+225,q),lerp(sy,Y-370,q)-260*sin(q*PI),38,1,q*12);}
  if(win(u,CT+.28,CT+.5))burst(dx+225,Y-370,110*E.o(seg(u,CT+.28,CT+.36)),.1,'#fff','#ffb02e');
  if(hi&&u<6.55)burst(cx+140,Y-545,90*E.o(seg(u,6.25,6.32)),.2);
  feetDust(u,cx-130,Y+4,.9); grade(); }); speed(u,10,.3);
  const r=kf(u,[[7.0,1400],[7.7,370],[8.75,370],[9.15,0,'i']]);if(u>7)iris(1080,470,r); }
function render(n){ const t=n/30;c=document.getElementById('v').getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;LW=5.5;c.fillStyle='#1a0b12';c.fillRect(0,0,W,Hh);
  const k=['J','I','H','G','F','E','D','C','B','A','T'].find(k=>t>=CUT[k]-1e-6),u=t-CUT[k];({T:sT,A:sA,B:sB,C:sC,D:sD,E:sE,F:sF,G:sG,H:sH,I:sI,J:sJ})[k](u);
  c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;if(k=='A'&&u<.45)iris(W*.5,600,1900*E.i(seg(u,0,.45)));
  for(const [q,x,y] of [['C',600,600],['F',500,700],['H',1000,620]])if(k==q&&u<.4)iris(x,y,2000*E.i(seg(u,.02,.4)));for(const [q,d,x,y] of [['B',7.4,560,760],['E',5.4,1700,650],['G',13,1000,430]])if(k==q&&u>d-.35)iris(x,y,2000*(1-E.o(seg(u,d-.35,d-.02))));
  const g=c.createRadialGradient(W/2,Hh/2,500,W/2,Hh/2,1150);g.addColorStop(0,'rgba(40,5,25,0)');g.addColorStop(1,'rgba(40,5,25,.34)');c.fillStyle=g;c.fillRect(0,0,W,Hh);c.drawImage(GR,0,0,W,Hh); }
