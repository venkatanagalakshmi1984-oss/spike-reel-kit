# Code-made cartoon score and sound effects, timed to film.js (CUT table). Chitti Padava, comedy cut, 90 s.
import numpy as np, wave, sys
from scipy.signal import butter, sosfilt
SR=44100; D=90.0; N=int(D*SR); rng=np.random.default_rng(5); mus=np.zeros(N); fx=np.zeros(N); A,B,C,Dd,E,F,G,H=3.2,9.2,17.6,23.2,40.2,53.4,66,78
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

# one tune runs through the whole film: playful, then frightened, heroic, sad, joyful, and last a lullaby
TH=[(76,1),(79,1),(84,1.5),(83,.5),(81,1),(79,2),(77,1),(81,1),(86,1.5),(84,.5),(83,1),(79,2)]
TM=[(76,1),(79,1),(81,1.5),(80,.5),(81,1),(76,2),(77,1),(81,1),(84,1.5),(83,.5),(80,1),(76,2)]
CH=[(48,55,60,64),(53,57,60,65),(50,57,62,65),(55,59,62,67)]; CM=[(45,57,60,64),(41,57,60,65),(45,57,60,65),(40,56,59,64)]
def tune(t0,q,ins,g,mel=TH,tr=0,n=12,stac=0):
    t=t0
    for m,b in mel[:n]: put(mus,t,ins(m+tr,b*q*(.55 if stac else 1.04)),g); t+=b*q
    return t
def pads(t0,q,g,chs=CH,n=4,bar=3): [put(mus,t0+i*bar*q,strg(m,bar*q*1.12),g) for i in range(n) for m in chs[i%4]]
def waltz(t0,q,bars,g,chs=CH):
    for i in range(bars):
        r=chs[i%4]; put(mus,t0+i*3*q,pizz(r[0]-12,.6),g*1.3); [put(mus,t0+(i*3+k)*q,pizz(m,.3),g*.5) for k in (1,2) for m in r[1:]]
mbox=lambda m,d: xyl(m+12,max(.6,d))*1.0+.4*xyl(m,max(.6,d))
def drive(t0,d,q,chs,g=1.,maj=0): # galloping strings and drum
    for i in range(int(d/q)):
        t=t0+i*q; r=chs[(i//8)%4]; put(mus,t,pizz(r[1+(i%3)],.18),.42*g); 
        if i%2==0: put(mus,t,pizz(r[0]-12+(12 if i%4 else 0),.35),.62*g)
        if i%8 in (0,3,6): [put(mus,t,brass(m,.1),.09*g) for m in r[1:]]; put(mus,t,boom(78,.22),.3*g)
        else: put(mus,t,snare(.07),.1*g)
def trem(ms,t0,d,g,up=1): t=x(d); [put(mus,t0,strg(m,d)*(.55+.45*np.sign(np.sin(2*np.pi*13*t)))*(np.linspace(.25,1.,len(t)) if up else 1),g) for m in ms]
def cry(t0,g=.22,f=1000,n=2): # small sobbing voice
    for i in range(n): put(fx,t0+i*.34,voice(f*(1.1-.08*i),f*.72,.27,[(800,1700,1),(2300,4200,.7)],.15),g)
def squeak(t0,f0,f1,d=.14,g=.18): put(fx,t0,voice(f0,f1,d,[(900,2200,1),(2600,4600,.6)],.05),g)
def giggle(t0,n=5,f=1150,g=.15): [squeak(t0+i*.12,f+90*(i%2),f*1.25-40*i,.085,g) for i in range(n)]
def plip(t0,f=900,g=.2): put(fx,t0,slide(f,f*1.9,.07),g)
def spl(t0,g=.5,d=.6): put(fx,t0,nz(d,400,6500,7/d*.6),g); put(fx,t0,boom(95,.3),g*.6); [plip(t0+.12+rng.random()*d*.8,600+700*rng.random(),g*.16) for _ in range(6)]
def pat(t0,d,rate=9,g=.16): [put(fx,t0+i/rate,nz(.09,500,4200,40),g) for i in range(int(d*rate))]
def snore(t0,g=.13): put(fx,t0,nz(.8,110,420)*np.sin(np.pi*x(.8)/.8)*(1+.7*np.sin(2*np.pi*27*x(.8))),g); put(fx,t0+1.0,slide(620,420,.5),g*.18)
def thun(t0,g=.5): t=x(2.6); put(fx,t0,(nz(2.6,35,240)*np.exp(-t*1.5)+.35*nz(2.6,200,1400)*np.exp(-t*6)),g)
def bed(t0,t1,a,b,g0,g1,fi=.4,fo=.4): d=t1-t0; t=x(d); y=bp(rng.standard_normal(len(t)),a,b); put(fx,t0,y/y.std()*np.linspace(g0,g1,len(t))*np.minimum(1,t/fi)*np.minimum(1,np.maximum(0,(d-t))/fo))
# weather and water, all the way through

bed(0,40,1800,8500,.012,.013,.3); bed(40,53.4,1500,8500,.018,.02); bed(53.4,66,1500,8500,.018,.008,.4,1.2); bed(0,40,250,900,.012,.014); bed(40,49,250,1200,.018,.024); bed(49.6,53.4,70,1500,.01,.06,.8); bed(53.4,66,70,1500,.045,.055); bed(66,78,200,2600,.022,.011,.2,1.); bed(77.8,90,250,800,.007,.006,1.)
def bone(m0,m1,d,g=.3,t0=0): # sliding trombone
    t=x(d); f=hz(m0)*(hz(m1)/hz(m0))**(t/d)*(1+.012*np.sin(2*np.pi*6*t)); p=2*np.pi*np.cumsum(f)/SR; put(mus,t0,sum(np.sin(k*p)/k**.9 for k in range(1,9))*env(t,d,.03,.08)*.4,g)
def wah(t0,q=.3,g=.26): # the classic "wah wah wah waaah"
    for i,m in enumerate([58,57,56]): bone(m,m-.4,q*.9,g,t0+i*q)
    bone(55,52.5,q*3.2,g*1.15,t0+3*q)
def scream(t0,f0=520,f1=900,d=.5,g=.45): put(fx,t0,voice(f0,f1,d,[(700,1500,1),(1700,3200,.8)],.3),g)
def bonk(t0,f=480,g=.6): put(fx,t0,ring([f,f*1.51,f*2.62,f*3.9],1.1,4.5),g*.5); put(fx,t0,boom(120,.25),g); put(fx,t0,nz(.05,900,6000,50),g*.6)
def lamp(t0): # drop, panic, up to the lantern
    plip(t0,1500,.45); put(fx,t0,xyl(101,.6),.4); sting(t0+.05,(47,53,59,65),.28,.3); scream(t0+.16,560,1050,.42,.42); put(fx,t0+.22,whoosh(.35,500,5000),.8); put(fx,t0+.3,slide(350,1500,.25),.22)
    for i in range(5): put(fx,t0+.55+i*.48,slide(900-60*(i%2),700-60*(i%2),.16,.05),.05/(1+.2*i)); put(mus,t0+.6+i*.24,pizz(65-i%2,.2),.22)
def march(t0,q,bars,g=1.):
    for i in range(bars*4):
        t=t0+i*q; put(mus,t,brass(36+(7 if i%2 else 0),.18),.36*g); put(mus,t,boom(75,.2),.35*g); 
        if i%2: put(mus,t,snare(.1),.22*g); [put(mus,t,brass(m,.09),.1*g) for m in (60,64,67)]
def tiptoe(t0,q,n,g=.42):
    M=[57,60,64,63,57,60,65,64,56,59,62,61]
    for i in range(n): put(mus,t0+i*q,pizz(M[i%12],.22),g); put(mus,t0+i*q,xyl(M[i%12]+12,.12),g*.22)
# title
tune(.1,.17,xyl,.34); waltz(.1,.17,4,.42); tune(.1,.17,lambda m,d:flute(m,d),.13); squeak(.8,900,1500,.2,.2); giggle(1.3,7); [put(mus,2.2+i*.12,mbox(m,.6),.3) for i,m in enumerate([72,76,79,84])]
# A one drop
for i in range(5): bone([41,48,41,46,41][i],[41,48,41,46,41][i],.24,.24,A+.05+i*.33)
snore(A+.1,.26); snore(A+1.0,.24); put(fx,A+1.35,slide(1700,700,.35),.12); lamp(A+1.7)
put(mus,A+3.25,mbox(76,.4),.24); squeak(A+3.3,700,760,.2,.1); put(fx,A+4.05,slide(1300,200,.3),.26); put(fx,A+4.37,boom(75,.5),.95); put(fx,A+4.37,nz(.2,200,2500,18),.5); put(fx,A+4.4,boing(200,.6),.3)
giggle(A+4.4,14,1150,.15); giggle(A+4.45,13,830,.12); [put(fx,A+4.6+i*.17,xyl(96+3*(i%3),.2),.12) for i in range(5)]; snore(A+5.1,.2)
# B the boat and the flying mother
waltz(B,.255,6,.4); tune(B+.05,.255,lambda m,d:clar(m-12,d*.8),.22,stac=1,n=11); tune(B+.05,.255,xyl,.22,n=11)
giggle(B+.7,5); squeak(B+1.7,1000,1700,.2); spl(B+3.0,.32,.4); put(fx,B+3.55,slide(400,1100,.3),.2); spl(B+4.05,.5); giggle(B+4.2,5)
put(fx,B+4.7,whoosh(1.6,250,2600),.6); put(fx,B+5.2,slide(400,1700,1.3,.02),.2); scream(B+5.25,700,1100,.9,.32); tune(B+5.3,.2,flute,.25,n=11); waltz(B+5.3,.2,5,.36); giggle(B+5.5,8); giggle(B+7.0,8)
# C gone
[put(mus,C+.02+i*.13,xyl(m,.3),.3) for i,m in enumerate([84,81,79,76,72])]; put(fx,C+.02,slide(1200,500,.7,.03),.12); put(fx,C+.76,boing(300,.3),.25); squeak(C+.95,1100,900,.2,.1)
put(mus,C+1.15,pizz(48,.4),.5); sting(C+1.42,(45,51,57,60,63),.7,.3); scream(C+1.45,600,1500,.8,.6); put(fx,C+1.42,boom(60,.8),.6)
tune(C+2.3,.12,lambda m,d:xyl(m,d),.32,n=9); waltz(C+2.3,.12,3,.4); giggle(C+2.45,7); put(fx,C+2.65,slide(500,1200,.3),.15); spl(C+3.3,.3,.3)
drive(C+3.4,1.1,.105,CM,.95); pat(C+3.4,1.1,11,.2); scream(C+3.5,800,1000,.35,.28); scream(C+4.0,850,1050,.35,.28); giggle(C+4.0,4)
put(fx,C+4.52,nz(.3,150,4000,14),1.); put(fx,C+4.52,boom(95,.5),1.1); bonk(C+4.52,300,.5); [put(fx,C+4.75+i*.13,xyl(98+4*(i%3),.2),.13) for i in range(5)]; put(fx,C+5.02,slide(800,250,.35,.03),.2); bonk(C+5.02,700,.3); put(fx,C+5.4,boing(300,.25),.3)
# D the cat
snore(Dd+.1,.24); tiptoe(Dd+.25,.16,10); snore(Dd+1.2,.22)
put(fx,Dd+1.9,nz(.25,600,3000)*np.linspace(.1,1,int(.25*SR)),.25); scream(Dd+2.15,650,900,.7,.7); put(fx,Dd+2.15,whoosh(.75,400,3000),.5); snore(Dd+2.75,.3); put(mus,Dd+2.95,pizz(45,.4),.5); put(mus,Dd+3.1,pizz(44,.5),.5)
put(fx,Dd+3.4,slide(260,900,.55,.02),.25); put(fx,Dd+3.95,boing(420,.6),.6); put(fx,Dd+3.95,ring([660,990],.5,8),.3); bone(41,40,.8,.4,Dd+4.2)
put(fx,Dd+4.8,whoosh(.25,500,5000),.6); sting(Dd+5.0,(40,46,52,58),.35,.28); scream(Dd+5.05,900,1300,.35,.3); put(fx,Dd+5.55,voice(110,170,.6,[(200,800,1),(900,2100,.8)],1.),.5); squeak(Dd+5.7,1100,1500,.4,.3); put(fx,Dd+6.1,slide(1300,300,.2),.2)
t0=Dd+6.3; put(fx,t0+.05,boom(170,.2),.7); put(fx,t0+.12,slide(500,180,.25),.3); put(mus,t0+.42,pizz(60,.2),.3); [put(fx,t0+.48+i*.07,boing(260+60*(i%2),.12),.25) for i in range(5)]; put(fx,t0+.86,boing(200,.5),.5); put(fx,t0+.86,nz(.06,500,5000,40),.7)
[squeak(t0+1.12+i*.095,900+rng.integers(0,500),1000+rng.integers(0,500),.08,.22) for i in range(8)]; put(mus,t0+1.98,mbox(79,.5),.3); put(mus,t0+2.12,mbox(84,.6),.3); put(fx,t0+2.2,voice(200,280,.45,[(250,800,1),(900,1700,.4)]),.32)
put(fx,t0+2.76,nz(.12,700,6000,30),1.2); put(fx,t0+2.76,boom(150,.15),.6); [put(mus,t0+3.0+i*.09,mbox(m,.6),.32) for i,m in enumerate([72,76,79,84])]; put(fx,t0+3.1,voice(180,320,.5,[(250,900,1),(900,1900,.5)]),.35)
t0=Dd+10.2; [sting(t0+i*.17,c,.15 if i<4 else .3,.17) for i,c in enumerate([(55,59,62),(55,59,62),(57,60,64),(59,62,67),(60,64,67,72)])]; march(t0+.2,.19,1,.8); lamp(t0+1.4); wah(t0+2.35,.2,.24); [put(fx,t0+2.5+i*.21,boom(260,.06),.25) for i in range(3)]
t0=Dd+13.4; march(t0,.2,2,1.1); [put(mus,t0+i*.2,brass(m,.18),.34) for i,m in enumerate([67,67,67,72,76,72,79])]; [put(mus,t0+i*.2,brass(m-12,.18),.24) for i,m in enumerate([67,67,67,72,76,72,79])]; tiptoe(t0+1.42,.15,4)
plip(t0+2.2,1500,.3); bonk(t0+2.2,1050,.5); trem((59,62,65),t0+2.24,.25,.3,0); squeak(t0+2.45,1500,900,.25,.2); pat(t0+2.45,.3,16,.2); put(fx,t0+2.72,boom(90,.4),1.1); put(fx,t0+2.72,nz(.12,300,5000,25),1.); put(fx,t0+2.74,slide(400,1700,.6,.02),.25); scream(t0+2.76,600,950,.75,.5); spl(t0+3.5,.6,.4)
# E the race
sting(E,(48,55,60,64,67),.4,.22); drive(E,2.65,.108,CH,1.); e=tune(E,.216,lambda m,d:brass(m-12,d),.25,n=11); tune(E,.216,xyl,.2,n=11); pat(E,2.7,11,.2); squeak(E+.4,900,1300,.3,.25); put(fx,E+1.35,whoosh(.5,300,3000),.4); put(fx,E+1.4,slide(400,1000,.4),.12); put(fx,E+2.0,ring([1560,2340,3120],.6,6),.16); scream(E+2.3,900,1300,.35,.3)
bonk(E+2.7,360,1.3); put(fx,E+2.7,nz(.25,300,5000,14),.9); [put(fx,E+2.95+i*.12,xyl(97+4*(i%3),.2),.13) for i in range(7)]; bone(50,38,.5,.36,E+2.8); drive(E+3.2,.8,.108,CM,.8); pat(E+2.8,1.2,11,.2); scream(E+3.3,900,1200,.4,.25)
# the child, meanwhile, on holiday
t0=E+4.0; tune(t0,.17,lambda m,d:flute(m,d),.3,n=8); waltz(t0,.17,2,.5); spl(t0+.75,.25,.3); put(fx,t0+1.05,boom(130,.3),.6); put(fx,t0+1.06,slide(400,1500,.45,.02),.22); squeak(t0+1.08,1200,1900,.4,.32); giggle(t0+1.5,5); spl(t0+1.55,.6,.4); [put(mus,t0+1.1+i*.1,mbox(m,.5),.3) for i,m in enumerate([72,76,79,84,88])]
t0=E+6.0; drive(t0,1.95,.108,CH,.95); tune(t0,.216,lambda m,d:brass(m-12,d),.24,n=6); pat(t0,3.3,11,.18); trem((60,64,67,72),t0+.8,1.15,.28); squeak(t0+.9,900,1300,.4,.24)
put(fx,t0+1.95,nz(.09,700,7000,35),1.4); [put(mus,t0+1.95+i*.07,mbox(m,.5),.36) for i,m in enumerate([79,84,91])]; giggle(t0+2.1,7,1200,.18); bone(48,41,.7,.3,t0+2.3); [put(mus,t0+2.75+i*.108,pizz(48 if i%2 else 43,.2),.35) for i in range(5)]
t0=E+9.3; put(mus,t0+.05,pizz(45,.3),.4); [put(fx,t0+.38+i*.13,xyl(93,.08),.14) for i in range(2)]; [put(fx,t0+.1+i*.35,np.sin(2*np.pi*4200*x(.2))*(np.sin(2*np.pi*22*x(.2))>0)*env(x(.2),.2),.05) for i in range(2)]; sting(t0+.8,(39,45,51,57),.55,.32); scream(t0+.8,480,900,.5,.5); squeak(t0+.85,1100,1600,.45,.3); put(fx,t0+.8,boom(50,.6),.8)
drive(E+10.6,2.6,.1,CM,1.1); tune(E+10.6,.2,lambda m,d:brass(m-12,d),.24,TM,n=11); pat(E+10.6,2.6,12,.2); giggle(E+11.2,6); scream(E+12.2,800,1100,.4,.25)
# F the branch
drive(F,1.,.1,CM,1.); [put(mus,F+.1+i*.075,xyl(57+[0,2,3,5,7,8,11,12,14,15,17,19][i]+12,.15),.3) for i in range(12)]; put(fx,F+.98,whoosh(.5,300,4000),.5); bonk(F+1.25,500,.35); put(fx,F+1.52,boing(160,.6),.6)
for i in range(7): put(mus,F+1.65+i*.23,pizz(45 if i%2 else 57,.3),.45); put(mus,F+1.65+i*.23,boom(70,.2),.3)
trem((57,60,64),F+1.6,1.8,.26); giggle(F+2.2,6)
for i in range(3): put(mus,F+3.45+i*.5,boom(58,.3),.7); put(mus,F+3.6+i*.5,boom(52,.25),.45)
trem((69,72,76,81),F+3.4,1.6,.26); trem((45,52),F+3.4,1.6,.33); [put(mus,F+5.0,strg(m,1.7),.45) for m in (48,55,60,64,67,72)]; [put(mus,F+5.0+i*.06,mbox(m,.8),.3) for i,m in enumerate([72,76,79,84,88])]; giggle(F+5.05,8,1200,.18); tune(F+5.35,.2,flute,.3,n=5); waltz(F+5.35,.2,2,.4)
for i in range(5): put(fx,F+6.75+i*.08,nz(.045,900,5000,60),.75+.08*i)
put(mus,F+7.22,pizz(44,.5),.5); put(mus,F+7.45,pizz(43,.6),.5); put(fx,F+7.5,slide(300,180,.25),.25); squeak(F+7.55,500,450,.3,.14)
put(fx,F+7.95,whoosh(.5,200,2000),.4); put(fx,F+8.4,whoosh(.5,500,5000),.7); sting(F+8.57,(53,57,60,65),.3,.2); put(fx,F+8.57,slide(500,1400,.5),.24); giggle(F+8.7,5); put(fx,F+9.1,boing(240,.3),.4)
t0=F+9.3; put(fx,t0+.12,nz(.22,500,7000,14),1.); put(fx,t0+.12,boom(120,.3),.7); put(fx,t0+.38,nz(.08,700,5000,30),.7); tune(t0+.4,.16,flute,.3,n=4); [put(mus,t0+.4+i*.16,pizz(m,.2),.35) for i,m in enumerate([48,55,60,55])]
put(fx,t0+1.15,nz(.1,300,4000,30),1.1); put(fx,t0+1.17,boing(180,.25),.4); put(mus,t0+1.3,pizz(40,.3),.4); put(fx,t0+1.45,slide(1500,180,.6,.01,.8),.3); scream(t0+1.5,900,500,.5,.45); spl(t0+2.05,1.,1.); spl(t0+2.2,.6,.8); [put(mus,t0+2.35+i*.16,brass(m-12,.15),.2) for i,m in enumerate([67,64,60,55])]; put(fx,t0+3.0,slide(700,250,.3),.14)
# G the pool
[put(mus,G+.05,strg(m,1.7),.28) for m in (41,57,60,65)]; pat(G+.05,.6,12,.12); squeak(G+.85,800,1050,.3,.28); squeak(G+1.2,1100,1400,.3,.24); pads(G+1.7,.42,.3,CM,1); tune(G+1.75,.42,flute,.36,TM,n=4); cry(G+2.0,.12,1050,2); cry(G+2.6,.12,820,2)
t0=G+3.5; put(mus,t0-.02,nz(.2,300,3000)*np.linspace(1,.1,int(.2*SR)),.4); spl(t0,.9,.7); drive(t0+.1,2.8,.1,CM,.75)
for i in range(6): scream(t0+.15+i*.47,520+80*(i%2),760,.34,.36); spl(t0+.3+i*.45,.36,.35)
squeak(t0+.4,1000,1400,.4,.26); [plip(t0+1.4+i*.16,700+90*(i%2),.16) for i in range(6)]; [put(fx,t0+2.6+i*.09,xyl(88,.06),.16) for i in range(4)]; put(fx,t0+2.95,nz(.1,500,4000,30),.5)
t0=G+7.0; put(mus,t0+.15,pizz(48,.3),.5); put(mus,t0+.38,pizz(47,.4),.5); put(fx,t0+.55,slide(300,800,.65),.2); spl(t0+.7,.25,.4); put(fx,t0+1.3,boing(500,.2),.35); put(fx,t0+1.3,slide(500,1500,.4),.12); wah(t0+1.42,.2,.28); giggle(t0+1.4,10,1200,.18); giggle(t0+1.5,9,850,.14); put(fx,t0+1.85,ring([1560,2340,3120],.5,6),.12)
t0=G+9.6; q=.196; put(fx,t0,slide(500,1400,.35),.16); waltz(t0,q,4,.55); pads(t0,q,.34); tune(t0,q,flute,.28); tune(t0,q,lambda m,d:brass(m-12,d),.18); tune(t0,q,mbox,.22); giggle(t0+.5,5)
# H again?
for i in range(12): put(fx,H+.2+i*.98,np.sin(2*np.pi*4200*x(.3))*(np.sin(2*np.pi*22*x(.3))>0)*env(x(.3),.3),.018)
tune(H+.05,.3,mbox,.28,n=2); put(fx,H+.7,voice(260,520,.62,[(400,1200,1),(1500,3000,.6)],.6)*np.linspace(.2,1,int(.62*SR)),.4); put(fx,H+1.35,voice(620,260,.28,[(700,1900,1),(2000,4500,1)],.8),.8); put(fx,H+1.35,nz(.4,900,8000,9),1.1); put(fx,H+1.35,boom(70,.5),.8); squeak(H+1.4,1200,1700,.18,.25)
bonk(H+1.6,420,.6); put(fx,H+1.6,nz(.15,200,3000,22),.8); squeak(H+1.98,500,560,.25,.14); put(mus,H+1.98,pizz(55,.3),.35); put(fx,H+2.3,slide(700,250,.5,.03),.2); put(fx,H+2.82,boing(300,.25),.35); giggle(H+2.85,5)
q=.27; pads(H+3.4,q*1.2,.28,n=1); tune(H+3.45,q,mbox,.3,n=4); [put(fx,H+4.6+i*.15,nz(.12,150,900),.4) for i in range(6)]; squeak(H+4.7,900,1000,.6,.08); [sting(H+5.55+i*.12,c,.1 if i<2 else .4,.22) for i,c in enumerate([(60,64,67),(60,64,67),(65,69,72,77)])]; squeak(H+5.6,1200,1800,.18,.32); squeak(H+5.82,1300,1900,.25,.32); giggle(H+6.1,3)
put(mus,H+6.42,pizz(48,.4),.5); put(mus,H+6.97,pizz(47,.4),.5); put(fx,H+7.0,xyl(90,.08),.15); put(fx,H+7.12,xyl(90,.08),.15); sting(H+7.45,(41,47,53,59),.5,.3); put(fx,H+7.45,slide(400,1200,.2),.2)
put(fx,H+8.2,slide(1300,300,.35),.26); put(fx,H+8.55,boom(62,.7),1.3); put(fx,H+8.55,nz(.3,150,2500,12),1.); put(fx,H+8.62,boom(90,.4),.7); [put(fx,H+8.75+i*.13,xyl(96+4*(i%3),.2),.14) for i in range(9)]; put(fx,H+8.85,slide(400,900,.3),.15); put(fx,H+9.2,boing(260,.3),.4); squeak(H+9.4,900,700,.2,.2); put(fx,H+9.7,slide(1700,700,.35),.12)
lamp(H+10.05); scream(H+10.35,900,1400,.35,.28); giggle(H+10.5,13,1200,.2)
for i,(ch,d) in enumerate([((53,57,60,65),.15),((55,59,62,67),.15),((48,55,60,64,72),.45)]): t0=H+11.2+[0,.18,.38][i]; sting(t0,ch,d,.22); put(mus,t0,pizz(ch[0]-12,.4),.55); put(mus,t0,mbox(ch[-1]+12,.4),.25)
rv=np.zeros(N)
for d,g in ((.023,.3),(.037,.24),(.061,.18),(.089,.12)): k=int(d*SR); rv[k:]+=(mus+.5*fx)[:-k]*g
y=mus*.8+fx+rv*.5; y=np.tanh(y*1.05)*np.minimum(1,(D-np.arange(N)/SR)/.08); y*=.85/abs(y).max(); w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
