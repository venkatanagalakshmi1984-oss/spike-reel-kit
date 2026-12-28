# Code-made cartoon score and sound effects, timed to film.js (CUT table). Chitti Padava, 90 s.
import numpy as np, wave, sys
from scipy.signal import butter, sosfilt
SR=44100; D=90.0; N=int(D*SR); rng=np.random.default_rng(5); mus=np.zeros(N); fx=np.zeros(N); A,B,C,Dd,E,F,G,H=3.2,6.6,15,22.2,37,49.4,62.4,75.4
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
bed(0,15,1800,8500,.014,.016,.3); bed(15,37,1800,8500,.017,.015); bed(37,49.4,1500,8500,.022,.026); bed(49.4,60.8,1500,8500,.024,.013); bed(60.8,64.5,2500,8500,.011,.003,.1,2.5)
bed(0,37,250,900,.014,.018); bed(37,46,250,1200,.022,.032); bed(45.2,49.4,70,1500,.01,.075,.8); bed(49.4,60.9,70,1500,.055,.07); bed(60.9,62.5,70,1300,.06,.045); bed(62.4,75.4,200,2600,.026,.012,.3,1.); bed(75,90,250,800,.008,.007,1.)
# title
tune(.1,.17,xyl,.34); waltz(.1,.17,4,.42); tune(.1,.17,lambda m,d:flute(m,d),.13)
squeak(.8,900,1500,.2,.2); plip(.55); giggle(1.35,5); put(fx,2.75,slide(1100,350,.4),.1)
for i,m in enumerate([72,76,79,84]): put(mus,2.2+i*.12,mbox(m,.6),.3)
# A porch
pads(A,.42,.26,n=3); tune(A+.1,.42,flute,.24,n=5); snore(A+.35); snore(A+2.0); [plip(A+.5+i*.42,1100+200*(i%3),.07) for i in range(7)]; giggle(A+1.9,4,1200,.1)
# B the boat
waltz(B,.255,7,.36); tune(B+.05,.255,lambda m,d:clar(m-12,d*.8),.2,stac=1); tune(B+.05,.255,xyl,.2)
giggle(B+.7,5); squeak(B+1.7,1000,1700,.2); put(fx,B+2.35,nz(.2,1500,6000),.12); spl(B+3.0,.32,.4); put(fx,B+3.55,slide(400,1100,.3),.16); squeak(B+3.6,1100,1700,.3,.2); spl(B+4.05,.5); giggle(B+4.3,5)
put(fx,B+4.8,whoosh(1.5,250,2600),.55); put(fx,B+4.95,slide(500,1400,.5,.03),.1); squeak(B+5.0,900,1300,.3,.24); pat(B+5.35,.95,9,.12)
trem((57,60,64),B+5.4,3.0,.3); put(mus,B+5.7,clar(64,.5),.14); put(mus,B+6.3,clar(65,.5),.15); put(mus,B+6.9,clar(68,.7),.16); squeak(B+7.25,1100,800,.2,.2); cry(B+7.75,.22)
# C gone
[put(mus,C+.05+i*.19,pizz(m,.3),.4) for i,m in enumerate([60,64,67,72])]; put(mus,C+.85,pizz(48,.6),.45)
sting(C+1.05,(45,51,57,60,63),.7,.26); put(fx,C+1.05,boom(60,.8),.6); squeak(C+1.1,700,1300,.6,.42)
thun(C+2.0,.75); cry(C+2.0,.26,1050,3); trem((45,52,57,60),C+1.95,1.05,.3,0)
drive(C+3.0,1.65,.118,CM,.9); tune(C+3.0,.236,lambda m,d:brass(m-12,d),.16,TM,n=5); pat(C+3.0,1.6,10,.2); squeak(C+3.4,900,1250,.35,.3); cry(C+3.7,.14)
put(fx,C+4.55,slide(900,300,.24),.2); spl(C+4.79,.6,.5); put(fx,C+4.79,boom(110,.3),.5)
[put(mus,C+5.3,strg(m,2.),.32) for m in (45,57,60,64)]; tune(C+5.4,.34,lambda m,d:clar(m-12,d),.24,TM,n=4); cry(C+5.6,.12,820); put(mus,C+6.75,brass(52,.45),.2); put(mus,C+6.75,boom(70,.4),.4)
# D the cat
snore(Dd+.1,.2); snore(Dd+1.5,.2)
for i in range(9): put(mus,Dd+.35+i*.194,pizz([57,60,64,63,57,60,65,64,56][i],.25),.4); put(mus,Dd+.35+i*.194,xyl([57,60,64,63,57,60,65,64,56][i]+12,.15),.1)
put(fx,Dd+2.5,slide(260,640,.55,.02),.2); put(fx,Dd+3.05,boing(420,.5),.4); put(mus,Dd+3.35,brass(40,.6),.4); put(mus,Dd+3.35,brass(41,.6),.3)
put(fx,Dd+4.0,whoosh(.25,500,5000),.6); sting(Dd+4.2,(40,46,52,58),.4,.3); squeak(Dd+4.15,900,1500,.25,.35)
trem((40,47,52,53),Dd+4.6,1.35,.42); t=x(.85); put(fx,Dd+5.05,voice(110,165,.85,[(200,800,1),(900,2100,.8)],1.),.55); cry(Dd+4.75,.18,820,1); cry(Dd+5.5,.24,820,4)
put(mus,Dd+5.97,pizz(45,.5),.35); put(mus,Dd+6.3,clar(57,.4),.16)
thun(Dd+6.75,.55); cry(Dd+6.85,.2,1050,3); pads(Dd+6.75,.4,.3,CM,1)
[put(mus,Dd+7.95+i*.22,pizz(m,.4),.35) for i,m in enumerate([57,56,55,54,53])]; put(fx,Dd+9.25,xyl(100,.6),.35); plip(Dd+9.25,1500,.35)
put(fx,Dd+9.33,voice(520,900,.4,[(700,1500,1),(1700,3200,.8)],.3),.4); trem((59,62,65,68),Dd+9.33,.6,.34,0); put(fx,Dd+9.33,boing(300,.3),.25)
pads(Dd+9.95,.36,.3,CM,2); tune(Dd+10.0,.36,flute,.3,TM,n=6); cry(Dd+10.2,.14,820,2); cry(Dd+11.0,.12,820,2); put(fx,Dd+10.8,voice(210,180,.18,[(200,600,1),(700,1300,.4)]),.28); put(fx,Dd+11.05,voice(210,170,.22,[(200,600,1),(700,1300,.4)]),.28)
cry(Dd+12.1,.14,1080,3); [put(mus,Dd+12.35,strg(m,.9),.36) for m in (53,57,60,65)]; put(mus,Dd+12.4,flute(76,.35),.24); put(mus,Dd+12.75,flute(79,.35),.26)
for i,m in enumerate([55,59,62,67,71,74]): put(mus,Dd+13.0+i*.14,brass(m,.2 if i<5 else .7),.2+.02*i); put(mus,Dd+13.0+i*.14,boom(80,.2),.35)
put(fx,Dd+13.6,slide(300,900,.3),.22); trem((55,59,62,65),Dd+13.7,.75,.4); put(fx,Dd+14.15,whoosh(.65,300,5000),.7); spl(Dd+14.4,.35,.3)
# E the race, the tune turns heroic
sting(E,(48,55,60,64,67),.5,.24); put(fx,E,boom(55,.7),.7); drive(E,8.25,.115,CH,1.); 
e=tune(E,.23,lambda m,d:brass(m-12,d),.25); tune(E,.23,lambda m,d:brass(m,d),.1); e2=tune(e,.23,lambda m,d:brass(m-12,d),.2,TM); tune(e,.23,flute,.16,TM); tune(e2,.23,lambda m,d:brass(m-10,d),.25,n=7)
pat(E,3.3,10.8,.2); pat(E+5.2,3.1,10.8,.2); thun(E+.9,.7); put(fx,E+2.05,whoosh(.5,300,3000),.35); put(fx,E+2.6,nz(.15,300,3000,25),.4); cry(E+2.7,.14)
for i in range(4): spl(E+3.4+i*.26,.14,.2)
put(fx,E+4.35,boom(130,.3),.8); spl(E+4.4,.6,.5); squeak(E+4.4,1100,1600,.35,.34); cry(E+5.5,.12); squeak(E+6.1,850,1250,.4,.25)
trem((60,64,67,72),E+6.2,1.2,.3); put(fx,E+7.4,slide(1500,450,.35),.25); spl(E+7.42,.6,.5); squeak(E+7.5,900,700,.35,.3); cry(E+7.75,.16)
sting(E+8.75,(39,45,51,57),1.0,.32); put(fx,E+8.75,boom(48,.9),.9); put(fx,E+8.8,voice(480,820,.7,[(700,1500,1),(1700,3200,.8)],.3),.3); squeak(E+8.85,1100,1500,.6,.22)
drive(E+9.7,2.7,.115,CM,1.); [put(mus,E+9.7+i*.92,brass(m,.88),.26) for i,ms in enumerate([(45,52),(44,51),(43,50)]) for m in ms]; tune(E+9.7,.23,lambda m,d:brass(m-12,d),.18,TM,n=9); cry(E+10.2,.16)
# F the branch
drive(F,1.,.115,CM,1.); [put(mus,F+.1+i*.075,xyl(57+[0,2,3,5,7,8,11,12,14,15,17,19][i]+12,.15),.3) for i in range(12)]; put(fx,F+.98,whoosh(.5,300,4000),.5); put(fx,F+1.52,boing(160,.5),.5)
for i in range(8): put(mus,F+1.65+i*.23,pizz(45 if i%2 else 57,.3),.45); put(mus,F+1.65+i*.23,boom(70,.2),.3)
trem((57,60,64),F+1.6,1.9,.3); cry(F+2.3,.16); squeak(F+2.8,900,1200,.35,.2)
for i in range(4): put(mus,F+3.5+i*.46,boom(58,.3),.7); put(mus,F+3.64+i*.46,boom(52,.25),.45)
trem((69,72,76,81),F+3.5,1.66,.26); trem((45,52),F+3.5,1.66,.35)
[put(mus,F+5.15,strg(m,1.95),.5) for m in (48,55,60,64,67,72)]; put(fx,F+5.15,ring([1320,1980,2640],1.2,4),.12); [put(mus,F+5.15+i*.06,mbox(m,.8),.28) for i,m in enumerate([72,76,79,84,88])]; tune(F+5.6,.24,flute,.32,n=5); giggle(F+5.75,4)
put(fx,F+6.4,slide(900,250,.6),.12); 
for i in range(5): put(fx,F+7.1+i*.085,nz(.045,900,5000,60),.7+.08*i)
put(mus,F+7.62,pizz(44,.6),.5); put(mus,F+7.95,pizz(43,.7),.5)
put(fx,F+8.25,whoosh(.5,200,2000),.4); put(fx,F+8.7,whoosh(.5,500,5000),.7); sting(F+8.87,(53,57,60,65),.3,.22); put(fx,F+8.87,slide(500,1300,.3),.2); put(fx,F+9.45,nz(.2,200,2500,18),.5)
put(fx,F+9.92,nz(.22,500,7000,14),1.1); put(fx,F+9.92,boom(120,.3),.8); put(fx,F+9.98,slide(1500,190,.68,.01,.8),.26); squeak(F+10.0,1000,1500,.6,.32); spl(F+10.66,1.0,1.1); put(fx,F+11.1,voice(700,300,.5,[(700,1500,1),(1700,3200,.7)],.3),.2)
[put(mus,F+11.55+i*.02,strg(m,1.7),.3) for i,m in enumerate((45,52,57,60))]; put(mus,F+11.9,clar(64,.4),.2); put(mus,F+12.35,clar(60,.8),.2); cry(F+12.0,.1,820,2)
# G the pool: searching, silence, the hat
[put(mus,G+.1,strg(m,2.9),.28) for m in (41,57,60,65)]; pat(G+.1,.9,11,.12); squeak(G+1.25,800,1050,.35,.3); squeak(G+1.75,1100,1400,.35,.26); squeak(G+2.25,780,1000,.4,.22)
pads(G+2.95,.46,.3,CM,2); tune(G+3.0,.46,flute,.32,TM,n=6); cry(G+3.6,.13,1050,2); cry(G+4.7,.12,820,2)
for i in range(9): plip(G+5.95+i*.11,350+90*i,.2)
for i,m in enumerate([60,62,64,65,67,69,71,72]): put(mus,G+6.35+i*.125,pizz(m,.3),.4)
put(mus,G+7.42,xyl(84,.6),.35); put(fx,G+7.45,nz(.5,1200,6000),.2); put(fx,G+7.45,slide(500,900,.45),.06)
q=.215; t0=G+7.98; [squeak(t0+i*.2,1000+150*i,1500+100*i,.16,.24) for i in range(3)]
for r in range(2):
    s0=t0+r*12.0*q
    waltz(s0,q,4,.5); pads(s0,q,.34); tune(s0,q,flute,.26); tune(s0,q,lambda m,d:brass(m-12,d),.17); tune(s0,q,mbox,.2)
put(fx,G+8.55,slide(500,1400,.4),.16); spl(G+9.05,.5); put(fx,G+9.6,voice(240,330,.4,[(250,800,1),(900,1700,.4)]),.2); giggle(G+9.7,5); [put(mus,G+12.35+i*.06,mbox(m,.9),.26) for i,m in enumerate([72,76,79,84,88,91])]; [put(mus,G+12.2,strg(m,.95),.4) for m in (48,55,60,64,67)]
# H home: the lullaby
for i in range(17): put(fx,H+.3+i*.83,np.sin(2*np.pi*4200*x(.3))*(np.sin(2*np.pi*22*x(.3))>0)*env(x(.3),.3),.022)
q=.4; pads(H+.1,q,.26,n=2); tune(H+.1,q,mbox,.26,n=3); pads(H+2.6,q,.26,n=4); e=tune(H+2.6,q,mbox,.28); tune(H+2.6,q,flute,.15)
put(fx,H+1.25,nz(.48,800,3200)*np.linspace(.1,1,int(.48*SR)),.22); put(fx,H+1.75,voice(620,300,.22,[(700,1900,1),(2000,4500,1)],.8),.5); put(fx,H+1.75,nz(.3,1500,8000,12),.4); giggle(H+2.4,7)
put(fx,H+4.05,ring([1560,2340,3120],.9,5),.13); giggle(H+4.2,4,1200,.1); squeak(H+5.45,900,1300,.35,.12); squeak(H+5.8,1300,700,.45,.12)
q=.44; tune(e+.05,q,mbox,.2,n=6); [put(mus,e+.05,strg(m,2.4),.2) for m in (48,55,60,64)]; snore(H+8.2,.12); snore(H+9.9,.12)
DR=H+11.7; put(fx,DR-.42,slide(1600,700,.4),.1); plip(DR,1500,.4); put(fx,DR,xyl(101,.6),.4); put(fx,DR+.14,boing(330,.35),.3); put(fx,DR+.3,voice(560,980,.45,[(700,1500,1),(1700,3200,.8)],.3),.45); sting(DR+.14,(47,53,59,65),.35,.26); put(fx,DR+.55,whoosh(.3,500,5000),.6); put(fx,DR+.83,boom(140,.2),.5)
giggle(DR+1.45,9,1150,.17); giggle(DR+1.5,8,850,.13)
for i,(ch,d) in enumerate([((53,57,60,65),.2),((55,59,62,67),.2),((48,55,60,64,72),.8)]): t0=DR+1.75+[0,.22,.5][i]; sting(t0,ch,d,.2); put(mus,t0,pizz(ch[0]-12,.6),.55); put(mus,t0,mbox(ch[-1]+12,.8),.25)
rv=np.zeros(N)
for d,g in ((.023,.3),(.037,.24),(.061,.18),(.089,.12)): k=int(d*SR); rv[k:]+=(mus+.5*fx)[:-k]*g
y=mus*.8+fx+rv*.5; y=np.tanh(y*1.05)*np.minimum(1,(D-np.arange(N)/SR)/.08); y*=.85/abs(y).max(); w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
