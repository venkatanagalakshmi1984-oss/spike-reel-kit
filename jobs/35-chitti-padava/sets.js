// Shared helpers and props (from jobs 33 and 34).
const W=1920,Hh=1080,FL=770;
const off=(w,h,f)=>{const v=document.createElement('canvas');v.width=w;v.height=h;const o=c;c=v.getContext('2d');f();c=o;return v;};
const grad=(x0,y0,x1,y1,...s)=>{const g=c.createLinearGradient(x0,y0,x1,y1);s.forEach(([o,k])=>g.addColorStop(o,k));return g;}, rg=(x,y,r,...s)=>{const g=c.createRadialGradient(x,y,0,x,y,r);s.forEach(([o,k])=>g.addColorStop(o,k));return g;};
const rr=(x,y,w,h,r)=>{const p=new Path2D();p.roundRect(x,y,w,h,r);return p;};
const BL=3.2; // thinner, softer line for background
const cam=(cx,cy,z,f)=>{c.save();c.translate(W/2,Hh/2);c.scale(z,z);c.translate(-cx,-cy);f();c.restore();};
const shake=(u,t0,d,a)=>{const k=u<t0||u>t0+d?0:(1-(u-t0)/d)**2*a;return [k*sin(u*95),k*cos(u*117)];};
const run=(ph,A,L)=>{const f=(q)=>[A*cos(q),sin(q)<0?L*sin(q):0],a=(q)=>sin(q)<0?.75*-sin(q)*(cos(q)<0.3?1:-.4):(cos(q)>.6?-.25:0);return {fl:f(ph),fr:f(ph+PI),fla:a(ph),fra:a(ph+PI)};};
function iris(x,y,r){c.fillStyle='#1a0b12';c.beginPath();c.rect(0,0,W,Hh);c.arc(x,y,max(0,r),0,TAU,true);c.fill();}
function speed(u,n=16,a=.5){for(let i=0;i<n;i++){const y=60+rnd(i)*960,l=200+rnd(i+30)*500,x=W+600-((u*(3600+1500*rnd(i+8))+rnd(i+60)*3400)%3400);c.globalAlpha=a*(.4+.6*rnd(i+3));line([[x,y],[x+l,y]],3+rnd(i+2)*5,'#fff');}c.globalAlpha=1;}
const lerpP=(a,b,u)=>[lerp(a[0],b[0],u),lerp(a[1],b[1],u)];
const mixc=(a,b,u)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),x=h(a),y=h(b);return '#'+x.map((v,i)=>Math.round(lerp(v,y[i],cl(u))).toString(16).padStart(2,'0')).join('');};
function palm(x,y,h,l,n){line([[x,y],[x+l*.2,y-h*.5],[x+l,y-h]],24,n?'#3b3550':'#8a6238');line([[x-5,y],[x+l*.2-6,y-h*.5],[x+l-5,y-h]],7,n?'#4d4668':'#a87c4c');for(let i=0;i<9;i++){const a=-3.3+i*.44,X=x+l,Y=y-h,q=new Path2D(),ex=X+cos(a)*175,ey=Y+sin(a)*90+62;q.moveTo(X,Y);q.quadraticCurveTo(X+cos(a)*100,Y+sin(a)*110-26,ex,ey);q.quadraticCurveTo(X+cos(a)*80,Y+sin(a)*60+18,X,Y);q.closePath();shp(q,n?(i%2?'#1f4a52':'#286058'):(i%2?'#3f8f49':'#5cb052'),0,0,0,BL);}for(const s of [-12,10])shp(ell(x+l+s,y-h+12,13,14),n?'#4a3a3a':'#a8672f',0,0,0,BL);}
function hut(x,y,s,n){at(x,y,0,s,s,()=>{LW=BL;shp(rr(-170,-170,340,170,4),n?'#8d6a78':'#f3dfbd',n?'#6d4f63':'#d8b88a',-22,0);c.fillStyle=n?'#7a3c40':'#b5533a';c.fillRect(-168,-44,336,42);shp(rr(-40,-124,84,124,4),n?'#ffb84d':'#7a4526',n?'#e08a2c':'#55301a',-8,0);for(const w of [-126,86]){shp(rr(w,-120,56,52,3),n?'#ffd36b':'#6fb5c8',0,0,0);line([[w+28,-120],[w+28,-68]],4,'#5a3323');}
  const q=new Path2D();q.moveTo(-224,-140);q.quadraticCurveTo(-150,-230,-84,-326);q.quadraticCurveTo(0,-344,84,-326);q.quadraticCurveTo(150,-230,224,-140);q.quadraticCurveTo(0,-172,-224,-140);q.closePath();shp(q,n?'#7d6a5c':'#d9a94e',n?'#5b4b48':'#b3812f',-26,-10);for(let i=0;i<30;i++){const a=rnd(i+3)*2-1,b=rnd(i+40);line([[a*(80+110*b),-316+b*150],[a*(96+124*b),-286+b*150]],3,n?'#5b4b48':'#b3812f');}});}
const grade=(col='#bcc4f4')=>{c.save();c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='multiply';c.fillStyle=col;c.fillRect(0,0,W,Hh);c.restore();};
const glow=(x,y,r,col,a=1)=>{c.save();c.globalCompositeOperation='lighter';c.globalAlpha=a;c.fillStyle=rg(x,y,r,[0,col],[1,'rgba(0,0,0,0)']);c.fillRect(x-r,y-r,r*2,r*2);c.restore();};
function moon(x,y,r){c.fillStyle='#fff6d2';c.fill(ell(x,y,r,r));c.fillStyle='rgba(226,205,150,.55)';for(const [a,b,k] of [[-.35,-.2,.2],[.3,.25,.26],[.1,-.5,.13],[-.2,.45,.15]])c.fill(ell(x+a*r,y+b*r,k*r,k*r*.9));}
function drops(x,y,u,n,vx,vy,seed=0,s=1){if(u<0)return;for(let i=0;i<n;i++){const a=(rnd(i+seed)-.5)*2,X=x+a*vx*u,Y=y-vy*(.5+.6*rnd(i+seed+20))*u+1500*u*u;if(Y>1200)continue;const r=(6+13*rnd(i+seed+40))*s;shp(ell(X,Y,r*.8,r),'#8fd8ff','#4aa8e0',-3,-4,3);}}
function heart(x,y,s,a=0){at(x,y,a,s,s,()=>{const q=new Path2D();q.moveTo(0,16);q.bezierCurveTo(-34,-8,-18,-36,0,-16);q.bezierCurveTo(18,-36,34,-8,0,16);q.closePath();shp(q,'#ff5570','#d23350',-3,-4,LW*.8/s);});}
