# Code-made cartoon score and sound effects, timed to film.js (CUT table). Pilli Plan, 90 s.
import numpy as np, wave, sys
from scipy.signal import butter, sosfilt
SR=44100; D=90.0; N=int(D*SR); rng=np.random.default_rng(5); mus=np.zeros(N); fx=np.zeros(N); A,B,C,Dd,E,F,G,H,I,J=2.6,10.2,17.6,28,36.2,41.6,47,60,72.5,80.5
def bp(y,a,b): return sosfilt(butter(2,[a,min(b,SR/2-100)],'band',fs=SR,output='sos'),y)
def put(bus,t,y,g=1.):
    i=int(t*SR); n=min(len(y),N-i)
    if n>0: bus[i:i+n]+=y[:n]*g
def x(d): return np.arange(int(d*SR))/SR
hz=lambda m:440*2**((m-69)/12)
def env(t,d,a=.005,r=.05): return np.minimum(1,t/a)*np.clip((d-t)/r,0,1)
def pizz(m,d=.5): t=x(d); f=hz(m); return sum(np.sin(2*np.pi*f*k*t)*np.exp(-t*(7+3.5*k))/k**1.1 for k in range(1,8))*np.minimum(1,t/.002)
def xyl(m,d=.35): t=x(d); f=hz(m); return (np.sin(2*np.pi*f*t)*np.exp(-t*11)+.5*np.sin(2*np.pi*f*3.0*t)*np.exp(-t*26)+.25*np.sin(2*np.pi*f*6.2*t)*np.exp(-t*50))*np.minimum(1,t/.001)
def clar(m,d,vib=5): t=x(d); ph=2*np.pi*hz(m)*t+.25*np.sin(2*np.pi*vib*t)*np.minimum(1,t*3); return (np.sin(ph)+.45*np.sin(3*ph)+.18*np.sin(5*ph)+.1*np.sin(2*ph))*env(t,d,.02,.05)*.6
def brass(m,d): t=x(d); f=hz(m); br=np.minimum(1,t/.05); y=sum(np.sin(2*np.pi*f*k*t+.1*k)*br**(k*.35)/k**.85 for k in range(1,11)); return y*env(t,d,.012,.07)*.4
def slide(f0,f1,d,vib=0,curve=1.): t=x(d); u=(t/d)**curve; f=f0*(f1/f0)**u*(1+vib*np.sin(2*np.pi*7*t)); p=2*np.pi*np.cumsum(f)/SR; return (np.sin(p)+.12*np.sin(2*p))*env(t,d,.02,.04)
def nz(d,a,b,dec=0): t=x(d); y=bp(rng.standard_normal(len(t)),a,b); return y/abs(y).max()*(np.exp(-t*dec) if dec else env(t,d,.01,.05))
def boom(f=70,d=.7): t=x(d); return np.sin(2*np.pi*(f*t+f*.12*(1-np.exp(-t*22))*1.6))*np.exp(-t*6)
def ring(fs,d,dec): t=x(d); return sum(np.sin(2*np.pi*f*t+i)*np.exp(-t*dec*(1+.4*i))/(1+i*.5) for i,f in enumerate(fs))
def boing(f=170,d=.6): t=x(d); fm=f*(1+.5*np.sin(2*np.pi*(9+14*t)*t)*np.exp(-t*3)); p=2*np.pi*np.cumsum(fm)/SR; return (np.sin(p)+.4*np.sin(2*p)+.3*np.sin(3*p))*np.exp(-t*4.5)
def snare(d=.12): return nz(d,1200,7000,28)
def whoosh(d,a=400,b=3500): t=x(d); return nz(d,a,b)*np.sin(np.pi*t/d)**2
def crash(d=1.,s=0): return nz(d,900,9000,7)*.8+ring([520+s,843+s,1290+s,1911+s,2730+s],d,6)*.35
def voice(f0,f1,d,form,rough=0): # cartoon yell: buzzy tone through two formants
    t=x(d); f=f0*(f1/f0)**(t/d)*(1+.03*np.sin(2*np.pi*8*t)+rough*rng.standard_normal(len(t))*.02); p=np.cumsum(f)/SR; y=2*(p%1)-1; y=y+rough*.5*rng.standard_normal(len(t)); return sum(bp(y,a,b)/max(1e-6,abs(bp(y,a,b)).max())*g for a,b,g in form)*env(t,d,.02,.08)

def strg(m,d,g=1.): # soft strings
    t=x(d); f=hz(m); y=sum(np.sin(2*np.pi*f*(1+dt)*k*t+k+dt*900+.3*np.sin(2*np.pi*5.2*t))/k**1.7 for dt in (-.0022,0,.0025) for k in range(1,7)); return y*np.minimum(1,t/.18)*np.clip((d-t)/.3,0,1)*.2*g
def flute(m,d): t=x(d); ph=2*np.pi*hz(m)*t+.12*np.sin(2*np.pi*5.4*t)*np.minimum(1,t*2.5); return (np.sin(ph)+.22*np.sin(2*ph)+.06*np.sin(3*ph)+.03*rng.standard_normal(len(t)))*env(t,d,.05,.12)*.7
def tip(t0,n,dt,ms,bs,g=.5):
    for i in range(n): put(mus,t0+i*dt,pizz(ms[i%len(ms)]),g); put(mus,t0+i*dt,pizz(bs[i%len(bs)]-12,.6),g*.85); put(mus,t0+i*dt,xyl(ms[i%len(ms)]+12,.2),.1)
def gallop(t0,d,q,mel,roots,g=1.,minor=0):
    for i in range(int(d/q)):
        t=t0+i*q; m=mel[i%len(mel)]; r=roots[(i//4)%len(roots)]; put(mus,t,xyl(m),.4*g); put(mus,t+q/2,xyl(m-5 if i%2 else m,.15),.2*g)
        if i%2==0: put(mus,t,pizz(r-12+(7 if i%4 else 0),.4),.6*g)
        else: [put(mus,t,brass(r+k,.09),.13*g) for k in (12,15 if minor else 16,19)]; put(mus,t,snare(),.17*g)
        if i%4==0: put(mus,t,clar(m-12,q*3.4),.17*g)
def patter(t0,d,rate=8,g=.2):
    for i in range(int(d*rate)): put(fx,t0+i/rate,nz(.05,150,700,55),g)
def sting(t,ms,d=.4,g=.24): [put(mus,t,brass(m,d),g) for m in ms]
sneak=[62,65,64,65,69,68,69,65]; sbass=[50,57,50,57,49,57,49,57]
# title
for i,m in enumerate([67,67,72,71,67,69,71,74,76,79]): put(mus,.05+i*.14,brass(m,.14 if i<9 else .8),.32); put(mus,.05+i*.14,xyl(m+12),.28)
for i,ch in enumerate([(48,52,55),(53,57,60),(55,59,62),(47,50,55),(48,52,55)]): sting(.05+i*.28,ch,.22 if i<4 else .9,.18); put(fx,.05+i*.28,snare(),.12)
put(fx,2.2,slide(1200,300,.38),.16)
# A: smell, float, suspicion
for i,m in enumerate([62,65,69,74]): put(mus,A+.95+i*.1,pizz(m),.35)
put(fx,A+1.35,nz(.12,1500,5000),.12); put(fx,A+1.52,nz(.12,1500,5000),.14)
for i,(m,d) in enumerate([(74,.5),(76,.25),(77,.25),(81,.6),(79,.3)]): put(mus,A+1.7+sum([.5,.25,.25,.6,.3][:i]),flute(m,d+.05),.3)
[put(mus,A+1.7,strg(m,2.0),.35) for m in (50,57,65)]; put(fx,A+3.7,boing(240,.3),.25)
put(fx,A+4.2,slide(500,900,.2),.14); put(fx,A+4.5,slide(700,300,.18),.2); put(fx,A+4.52,nz(.1,200,900,30),.3)
for i,(m,d) in enumerate([(69,.18),(70,.18),(69,.3)]): put(mus,A+4.75+i*.2,clar(m-12,d),.24)
for i,m in enumerate([74,78,81]): put(mus,A+5.6+i*.09,xyl(m+12),.3)
sting(A+5.86,(50,57,62,66),.4,.12); tip(A+6.55,4,.25,sneak,sbass)
# B: snap, dance, walking basket, basket on the head, crash
put(mus,B+.05,clar(57,.5),.15); put(fx,B+.85,slide(300,900,.08),.4); put(fx,B+.9,ring([520,830],.3,16),.25); put(fx,B+1.02,boom(85,.5),.7); put(fx,B+1.02,nz(.3,300,3000,12),.5); put(fx,B+1.35,slide(350,1100,.3),.2)
for i,m in enumerate([72,76,79,76,74,77,81,77,79,83,86,83]): put(mus,B+1.7+i*.1455,brass(m-12,.12),.24); put(mus,B+1.7+i*.1455,xyl(m),.3); (put(mus,B+1.7+i*.1455,pizz([48,55,50,57,55,50][i//2]-12,.4),.5) if i%2==0 else put(fx,B+1.7+i*.1455,snare(),.12))
for i in range(9): put(fx,B+2.52+i*.166,xyl(91+(i%2)*3,.12),.22)
put(fx,B+3.75,boing(300,.35),.35); sting(B+3.75,(48,54,57,63),.35,.2); patter(B+4.25,.45,12,.35); put(fx,B+4.25,whoosh(.45,500,4000),.4)
put(fx,B+4.8,slide(300,1000,.2),.25); put(fx,B+4.92,xyl(88,.5),.35); put(fx,B+5.02,slide(500,1300,.16),.2); put(fx,B+5.42,boom(100,.4),.6); put(fx,B+5.42,nz(.2,300,2500,16),.45)
patter(B+5.62,.45,14,.35); put(fx,B+5.62,voice(260,420,.42,[(250,700,1),(800,1500,.4)]),.3); put(fx,B+6.05,boom(60,.8),.95)
for i in range(4): put(fx,B+6.05+i*.13,crash(.9,i*140),.42)
for i in range(4): put(fx,B+6.38+i*.15,nz(.06,900,4000,40),.3)
for i,m in enumerate([67,71,74,79]): put(mus,B+6.7+i*.1,xyl(m+12),.28)
sting(B+7.1,(43,55,59,67),.25,.16)
# C: rocket; night march, fuse, silence, help, blast
for i in range(12): put(mus,C+.15+i*.26,pizz([50,53,57,53,49,52,57,52][i%8]-12,.5),.5)
for i,(b,m,d) in enumerate([(0,69,.4),(2,74,.25),(3,72,.25),(4,73,.75),(8,69,.3),(9,70,.3),(10,69,.6)]): put(mus,C+.15+b*.26,clar(m-12,d),.26)
put(fx,C+1.28,nz(.3,2500,8000,9),.4)
def fuse(t0,d): t=x(d); put(fx,t0,nz(d,2500,9500)*(.6+.4*np.sin(2*np.pi*31*t)*np.sin(2*np.pi*7*t)),.2)
fuse(C+2.0,1.35); t=x(1.3); put(mus,C+2.05,sum(strg(m,1.3) for m in (50,56,62))*np.linspace(.2,1.2,len(t))*(.6+.4*np.sign(np.sin(2*np.pi*11*t))),.5)
put(fx,C+3.35,slide(900,130,.4),.25); put(fx,C+3.75,nz(.12,300,1800,25),.3)
for i in range(6): put(fx,C+3.0+i*1.9+(.9 if i>1 else 1.1),sum(np.sin(2*np.pi*4300*x(.35))*(np.sin(2*np.pi*24*x(.35))>0) for _ in [0])*env(x(.35),.35),.035)
put(mus,C+4.5,pizz(50-12),.5); put(mus,C+4.85,pizz(49-12),.5); put(fx,C+4.55,xyl(76,.3),.15); put(fx,C+4.85,slide(600,250,.2),.12)
tip(C+5.6,6,.19,sneak,sbass,.45); put(fx,C+7.0,nz(.2,2500,8000,12),.35)
for i,m in enumerate([72,76,79]): put(mus,C+7.3+i*.12,xyl(m+12),.28)
fuse(C+7.05,2.15); tip(C+8.0,4,.19,[69,65,64,62],[50,49],.4)
sting(C+8.6,(46,52,55,61),.5,.26); put(fx,C+8.6,boing(300,.4),.3); t=x(.6); put(mus,C+8.65,slide(200,800,.55)*(.5+.5*np.sin(2*np.pi*15*x(.55))),.2)
put(fx,C+9.2,boom(55,1.),1.); put(fx,C+9.2,nz(1.4,200,5000,2.2),.75); put(fx,C+9.2,slide(300,2600,1.0),.3); put(fx,C+9.22,voice(520,980,1.0,[(700,1500,1),(1700,3200,.8)],.35),.42)
# D: sky
put(fx,Dd,nz(4.5,250,3500)*(.7+.3*np.sin(2*np.pi*9*x(4.5))),.34); gallop(Dd+.05,4.4,.147,[81,79,77,76,74,77,81,86,84,81,79,77,76,79,82,85],[50,50,55,45],.85,1)
put(fx,Dd+.3,voice(700,1000,.7,[(700,1500,1),(1700,3200,.7)],.3),.26); put(fx,Dd+1.5,slide(700,2000,.6),.14); put(fx,Dd+2.1,slide(2000,700,.6),.14); put(fx,Dd+3.1,voice(640,1100,1.2,[(700,1500,1),(1700,3200,.8)],.4),.36)
put(fx,Dd+4.5,slide(700,90,.35),.35); put(fx,Dd+4.72,nz(.25,400,1500),.1)
for i,m in enumerate([72,74]): put(mus,Dd+4.75+i*.16,xyl(m+12,.3),.25)
put(fx,Dd+5.1,slide(400,2400,.25),.2)
for t0,f,g in ((5.35,48,1.1),(5.6,66,.6),(5.77,60,.65),(5.95,72,.55),(6.1,64,.6)): put(fx,Dd+t0,boom(f,1.1),g); put(fx,Dd+t0,nz(.7,300,6000,6),g*.55); [put(fx,Dd+t0+.18+rng.random()*.7,nz(.02,3000,9000,120),.14) for _ in range(16)]
for i,m in enumerate([72,76,79,84,88,91,96]): put(mus,Dd+6.8+i*.08,xyl(m,.7),.3)
[put(mus,Dd+6.85,strg(m,1.3),.55) for m in (60,64,67,72,76)]
# E: soot
put(fx,E,slide(2000,300,.42),.3); put(fx,E+.42,boom(70,.6),.8); put(fx,E+.42,nz(.5,500,4000,8),.5); put(fx,E+.5,boing(110,.6),.35)
put(fx,E+1.5,nz(.16,300,1500,14),.5); put(fx,E+1.66,nz(.12,300,1500,18),.4); tip(E+1.95,5,.16,[62,65,64,65,69],sbass,.4); put(mus,E+.95,clar(50,.35),.24); put(mus,E+1.2,clar(49,.4),.24)
put(fx,E+2.72,nz(.25,900,3500),.16); put(fx,E+3.0,nz(.3,700,4500,7),.4); put(fx,E+3.1,slide(700,350,.12),.2)
t=x(.7); put(fx,E+3.7,voice(95,120,.7,[(120,500,1),(600,1100,.5)],1.),.45); sting(E+3.72,(38,45,51),.5,.2); put(fx,E+3.95,boing(350,.25),.3)
put(fx,E+4.2,slide(500,2200,.3),.2); put(fx,E+4.2,whoosh(.4,600,6000),.5); patter(E+4.5,.8,13,.3); put(fx,E+4.55,voice(200,150,.5,[(300,900,1),(1000,2400,.8)],1.),.35)
# F: day chase
maj=[76,75,76,79,84,79,76,72,74,73,74,77,81,77,74,71,72,74,76,77,79,81,83,84,86,84,83,81,79,77]
gallop(F,5.35,.1486,maj,[48,55,50,55]); patter(F+.02,5.3)
for i in range(7): t0=F+1.02+i*.09+rng.random()*.05; put(fx,t0,voice(700+300*rng.random(),1300,.09,[(900,2400,1),(2600,4500,.6)],.4),.2)
put(fx,F+1.05,nz(.5,900,5000,5)*np.abs(np.sin(2*np.pi*14*x(.5))),.35); put(fx,F+2.35,slide(900,500,.15),.2); put(fx,F+3.0,nz(.25,500,5000,12),.6); put(fx,F+3.0,boing(200,.3),.3); put(fx,F+3.1,voice(300,380,.5,[(250,700,1),(800,1500,.4)]),.24)
t=x(.5); put(fx,F+3.75,nz(.5,150,900)*(np.sin(2*np.pi*31*t)>0)*env(t,.5),.3)
# G: well
put(fx,G+.18,slide(400,1300,.3),.26); put(fx,G+.48,slide(1300,500,.27),.22); put(fx,G+.76,boing(220,.3),.25); patter(G+.75,.6,12,.3); put(fx,G+1.2,slide(350,900,.2),.2)
for i in range(9): put(fx,G+1.4+i*.1,xyl(80-(i%2)*4,.08),.2*(1-i*.05))
for i,m in enumerate([62,None,61]): m and put(mus,G+2.35+i*.18,pizz(m-12,.6),.5)
put(fx,G+2.75,whoosh(.35,700,4000),.3)
for i,m in enumerate([72,76,79,76]): put(mus,G+2.85+i*.13,xyl(m+12,.2),.24)
for i in range(4): put(fx,G+3.42+i*.143,xyl(67,.1),.3)
for i,m in enumerate([65,64,63,62,61]): put(mus,G+4.0+i*.14,clar(m-12,.14),.24)
sting(G+4.65,(46,52,55,61),.45,.2); put(fx,G+4.65,xyl(98,.5),.2)
for i,m in enumerate([67,64]): put(mus,G+5.35+i*.2,clar(m-12,.2),.22)
put(fx,G+5.75,slide(250,700,.28),.2); put(fx,G+6.05,slide(1900,170,.68,.01,.8),.34); put(fx,G+6.05,voice(900,380,.6,[(700,1500,1),(1700,3200,.7)],.3),.24)
put(fx,G+6.72,boom(65,.7),.9); put(fx,G+6.72,nz(1.3,300,6000,2.8),.7); [put(fx,G+7.4+rng.random()*.8,slide(500+500*rng.random(),1300,.05),.1) for _ in range(12)]
for i in range(9): put(fx,G+8.45+i*.27,slide(620+60*(i%2),820+90*(i%2),.12,.03),.13); put(mus,G+8.45+i*.27,pizz([50,52,53,55,57,58,60,62,64][i]-12,.5),.45); put(mus,G+8.45+i*.27,xyl([62,64,65,67,69,70,72,74,76][i],.2),.2)
sting(G+10.92,(48,55,60,64),.35,.2); put(fx,G+10.92,ring([420,700,1100],.4,9),.2); put(fx,G+11.35,nz(.65,1200,6000),.22); put(fx,G+11.35,slide(500,900,.6,.05),.07)
for i in range(3): put(fx,G+12.2+i*.17,nz(.05,400,2500,40),.4)
for i in range(6): put(fx,G+12.15+i*.13,slide(1100+80*(i%2),1500-60*(i%3),.08),.16)
for i,m in enumerate([72,71,69,67]): put(mus,G+12.3+i*.14,clar(m-12,.13),.2)
# H: sad, then kind
for t0,ch in ((.1,(45,57,60,64)),(2.6,(41,57,60,65)),(5.0,(43,55,58,62)),(7.4,(45,57,60,64)),(9.3,(43,55,59,65))): [put(mus,H+t0,strg(m,2.7),.42) for m in ch]
for b,m,d in ((.3,76,.7),(1.0,74,.35),(2.1,72,1.0),(3.95,69,.5),(4.45,72,.9),(5.5,74,.7),(6.2,70,.6),(6.9,69,.6),(8.0,72,.4),(8.4,74,.4),(8.8,76,.8)): put(mus,H+b,flute(m,d),.3)
put(fx,H+1.1,nz(.5,800,3000)*np.linspace(.1,1,int(.5*SR)),.25); put(fx,H+1.65,voice(620,300,.22,[(700,1900,1),(2000,4500,1)],.8),.5); put(fx,H+1.65,nz(.3,1500,8000,12),.45)
t=x(.9); put(fx,H+3.0,bp(np.sin(2*np.pi*(70*t+4*np.sin(2*np.pi*3.1*t)))+.6*nz(.9,60,260),50,420)*(.6+.4*np.sin(2*np.pi*13*t))*env(t,.9,.05,.2),.8)
for t0 in (4.9,5.8,6.8): put(fx,H+t0,slide(1300,700,.09),.08)
put(fx,H+7.5,slide(900,500,.2),.12); put(fx,H+7.85,boing(260,.2),.2)
for i in range(7): put(mus,H+8.0+i*.186,pizz([57,60,64,60,57,60,64][i],.4),.3)
put(fx,H+9.68,nz(.08,900,6000,30),.6); put(fx,H+9.72,nz(.05,700,3000,50),.4)
for i,m in enumerate([67,72,76,79]): put(mus,H+10.25+i*.13,xyl(m+12,.6),.26)
[put(mus,H+10.6,strg(m,2.1),.5) for m in (48,55,60,64,67)]; put(mus,H+11.2,flute(79,1.1),.3)
# I: friends, then thuds
for t0,ch in ((0.,(53,57,60,65)),(1.35,(55,59,62,67)),(2.7,(48,55,60,64))): [put(mus,I+t0,strg(m,1.5),.42) for m in ch]
for b,m,d in ((.05,81,.4),(.45,79,.25),(.7,77,.6),(1.35,79,.4),(1.75,77,.25),(2.0,74,.6),(2.7,76,.4),(3.1,72,.8)): put(mus,I+b,flute(m,d),.26); put(mus,I+b,xyl(m,.4),.14)
for i in range(12): put(mus,I+i*.335,pizz([53,60,65,60,55,62,67,62,48,55,64,60][i],.4),.3)
for t0 in (.7,1.5,2.3,3.15): put(fx,I+t0,nz(.09,900,6500,26),.5); put(fx,I+t0+.12,nz(.05,500,2600,50),.25)
for i,t0 in enumerate((4.0,4.65,5.3)): put(fx,I+t0,boom(48,.8),.85+.1*i); put(mus,I+t0,brass(33,.4),.35); put(mus,I+t0,brass(34 if i else 33,.4),.3)
t=x(1.6); put(fx,I+5.45,voice(62,78,1.6,[(90,420,1),(500,1000,.5)],1.),.5); put(mus,I+5.5,sum(strg(m,1.5) for m in (50,56,59))*(.6+.4*np.sign(np.sin(2*np.pi*12*x(1.5)))),.5)
put(fx,I+6.3,slide(400,900,.3),.1); put(fx,I+6.95,voice(150,95,.8,[(250,800,1),(900,2200,.8)],1.),.7); sting(I+6.95,(38,44,50,56),.6,.32); put(fx,I+7.0,voice(800,1150,.7,[(700,1500,1),(1700,3200,.8)],.3),.3); put(fx,I+7.05,voice(1200,1600,.5,[(1200,2500,1),(2700,4500,.7)],.2),.18); put(fx,I+7.6,whoosh(.4,500,5000),.5)
# J: run, throw, dog happy, high five, end
gallop(J,4.1,.1464,[81,80,81,84,88,84,81,76,79,78,79,82,86,82,79,75],[45,45,50,40],1.,1); patter(J,4.1,9)
for i in range(5): put(fx,J+.25+i*.55,voice(230,150,.13,[(300,900,1),(1000,2400,.8)],1.),.45)
put(fx,J+2.55,slide(350,700,.4),.16); put(fx,J+3.0,slide(700,1700,.35),.22); put(fx,J+3.35,slide(1700,700,.4),.2); put(fx,J+3.78,nz(.07,300,3500,40),.8); put(fx,J+3.8,boom(120,.25),.5)
for i,(m,b) in enumerate([(72,48),(76,55),(79,52),(76,55),(77,53),(81,57),(79,55),(74,50)]): t0=J+4.2+i*.19; put(mus,t0,xyl(m,.4),.35); put(mus,t0,clar(m-12,.17),.2); put(mus,t0,pizz(b-12,.4),.5)
for i in range(6): put(fx,J+4.25+i*.24,nz(.06,500,3500,40),.32)
put(fx,J+4.5,voice(300,420,.22,[(300,900,1),(1000,2000,.5)],.6),.2)
gallop(J+5.75,2.9,.1486,[72,76,79,84,83,79,76,79,81,84,88,84,83,86,91,86],[48,53,55,48]); patter(J+5.75,2.9)
put(fx,J+6.25,nz(.07,600,6000,40),.8); put(fx,J+6.25,xyl(96,.5),.3)
for i,(ch,d) in enumerate([((55,59,65,71),.16),((55,59,65,71),.16),((48,55,60,64,72),.75)]): t0=J+8.62+[0,.17,.4][i]; sting(t0,ch,d,.24); put(mus,t0,pizz(ch[0]-12,.6),.5); put(fx,t0,snare(),.15)
put(fx,J+8.8,slide(900,250,.33),.12)
rv=np.zeros(N)
for d,g in ((.023,.3),(.037,.24),(.061,.18),(.089,.12)): k=int(d*SR); rv[k:]+=(mus+.5*fx)[:-k]*g
y=mus*.8+fx+rv*.5; y=np.tanh(y*1.05)*np.minimum(1,(D-np.arange(N)/SR)/.08); y*=.85/abs(y).max(); w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
