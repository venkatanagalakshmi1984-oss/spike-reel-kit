# Code-made cartoon score and sound effects, timed to film.js (CUT table).
import numpy as np, wave, sys
from scipy.signal import butter, sosfilt
SR=44100; D=28.4; N=int(D*SR); rng=np.random.default_rng(5); mus=np.zeros(N); fx=np.zeros(N); T_,A,B,C,Dd,E,F=0,2,8,11,15.6,19.6,24.6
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
# --- title
for i,m in enumerate([60,64,67,72,71,72,76,79]): put(mus,.05+i*.13,brass(m,.13 if i<7 else .7),.34); put(mus,.05+i*.13,xyl(m+12),.3)
for i,ch in enumerate([(48,52,55),(48,53,57),(47,53,55),(48,52,55)]): [put(mus,.05+i*.26,brass(m,.2 if i<3 else .8),.2) for m in ch]
for i in range(6): put(mus,.05+i*.26,snare(),.12)
put(fx,1.62,slide(1200,300,.36),.16)
# --- A sneaky tiptoe, one plucked note per step
bass=[50,57,50,57,49,57,49,57]
for i,m in enumerate([62,65,64,65,69,68,69,65]): t=A+1.15+i*.2; put(mus,t+.06,pizz(m),.5); put(mus,t+.06,pizz(bass[i]-12,.6),.45); put(mus,t+.06,xyl(m+12,.2),.12)
for i,m in enumerate([62,65,69,74]): put(mus,A+.25+i*.12,pizz(m),.3)
for i,(m,d) in enumerate([(69,.18),(70,.18),(69,.3)]): put(mus,A+2.78+i*.16,clar(m-12,d),.22)
for i,m in enumerate([69,65,62]): put(mus,A+4.0+i*.25,pizz(m),.5); put(mus,A+4.0+i*.25,pizz(m-24,.6),.4)
for k in range(2): t=x(1.1); put(fx,A+.35+k*2.42,nz(1.1,120,420)*np.sin(np.pi*t/1.1)**1.5*(.6+.4*np.sin(2*np.pi*27*t)),.34); put(fx,A+1.6+k*2.42,slide(900,520,.7),.05)
put(fx,A+3.2,slide(420,1150,.4),.2); put(fx,A+3.6,xyl(88),.3)
put(fx,A+4.6,nz(.08,500,5000,45),.7); put(fx,A+4.6,slide(300,1500,.06),.6)
t=x(1.3); put(mus,A+4.75,sum(clar(m,1.3) for m in (62,63,68))*(.55+.45*np.sign(np.sin(2*np.pi*12*t)))*np.linspace(.3,1,len(t)),.12)
put(fx,A+4.97,boing(260,.4),.3); [put(mus,A+5.45,brass(m,.5),.22) for m in (38,50,56)]
# --- B looming, tap tap, gulp, roar
put(mus,B+.05,slide(70,150,.7),.3); [put(mus,B+.65,brass(m,.6),.17) for m in (38,45,51)]
for t0 in (.97,1.22): put(fx,B+t0,xyl(79,.2),.5); put(fx,B+t0,nz(.05,300,1800,60),.4)
for i in range(9): put(mus,B+1.35+i*.085,pizz(74-i,.2),.22)
put(fx,B+1.72,slide(420,150,.13),.5); put(fx,B+1.86,slide(170,330,.1),.45)
[put(mus,B+1.98+i*.06,xyl(84+i%2,.1),.16) for i in range(3)]
put(fx,B+2.12,voice(210,120,.75,[(300,900,1),(1000,2400,.8)],1.),.62); [put(mus,B+2.12,brass(m,.45),.3) for m in (38,44,50,56)]
put(fx,B+2.2,voice(780,1050,.35,[(900,2000,1),(2500,4200,.7)]),.26); put(fx,B+2.58,whoosh(.4,700,6000),.6); put(fx,B+2.58,slide(500,2200,.28),.2)
# --- C chase
q=.1533; mel=[76,75,76,79,84,79,76,72,74,73,74,77,81,77,74,71,72,74,76,77,79,81,83,84,86,84,83,81,79,77]; L=int(4.6/q)
for i in range(L):
    t=C+i*q; put(mus,t,xyl(mel[i%30]),.4); put(mus,t+q/2,xyl(mel[i%30]-5 if i%2 else mel[i%30]+0,.15),.2)
    r=[48,48,55,55,50,50,55,55][(i//4)%8]
    if i%2==0: put(mus,t,pizz(r-12+(7 if i%4 else 0),.4),.6)
    else: [put(mus,t,brass(r+k,.09),.13) for k in (12,16,19)]; put(mus,t,snare(),.17)
    if i%4==0: put(mus,t,clar(mel[i%30]-12,q*3.4),.17)
for i in range(int(4.5*8)): put(fx,C+.02+i/8,nz(.05,150,700,55),.22)
put(fx,C+1.3,slide(380,1100,.24),.26); put(fx,C+1.54,slide(1100,420,.24),.22)
for i in range(3): put(fx,C+1.78+i*.07,crash(.9,i*170),.5)
put(fx,C+1.78,boom(90),.5); put(fx,C+1.82,voice(420,620,.4,[(500,1300,1),(1500,2800,.7)],.4),.3); put(fx,C+2.6,ring([700,1130,1760],.4,14),.12)
for t0 in (2.62,3.05): put(fx,C+t0,whoosh(.24,900,7000),.75)
t=x(.5); put(fx,C+3.47,nz(.5,150,900)*(np.sin(2*np.pi*31*t)>0)*env(t,.5),.36)
put(fx,C+4.0,slide(500,2400,.5),.2); put(fx,C+4.0,whoosh(.6,600,6000),.5)
# --- D stuck laddu, skid, slam, birds
for i in range(5): put(fx,Dd+.02+i*.09,xyl(76+i*2,.15),.3)
put(fx,Dd+.44,boing(130,.3),.3)
for i in range(6): put(fx,Dd+.52+i*.075,slide(700+120*(i%2),900+120*(i%2),.06),.18)
put(fx,Dd+1.03,slide(250,1300,.07),.6); put(fx,Dd+1.03,nz(.06,600,5000,50),.5)
for i in range(4): put(fx,Dd+.72+i*.1,nz(.06,120,600,45),.4)
t=x(.5); put(fx,Dd+1.12,sum(np.sin(2*np.pi*(f*t-120*t*t)+2*np.sin(2*np.pi*37*t)) for f in (1250,1690))*env(t,.5,.02,.05),.12); put(fx,Dd+1.12,nz(.5,1500,6000),.18); put(fx,Dd+1.14,voice(520,760,.46,[(600,1500,1),(1700,3000,.7)],.3),.3)
put(fx,Dd+1.62,boom(62,.9),1.); put(fx,Dd+1.62,crash(1.1),.62); [put(mus,Dd+1.62,brass(m,.35),.25) for m in (36,42,48)]
put(fx,Dd+2.15,boing(120,.8),.5); put(fx,Dd+2.12,slide(300,700,.12),.3)
for i in range(9): f=2300+500*rng.random(); put(fx,Dd+2.6+i*.155,slide(f,f*1.35,.07),.13)
for i,m in enumerate([72,71,69,68,69,71]): put(mus,Dd+2.6+i*.22,xyl(m,.4),.2)
# --- E trap
for i,m in enumerate([62,65,64,65,69,68,69,65]): t=E+.78+i*.156; put(mus,t,pizz(m),.5); put(mus,t,pizz(bass[i]-12,.5),.4)
for i in range(3): put(fx,E+.1+i*.24,nz(.14,300,1500),.12)
put(fx,E+2.2,xyl(72,.2),.3); put(fx,E+2.25,slide(500,900,.08),.12)
put(fx,E+2.55,nz(.12,800,9000,30),1.); put(fx,E+2.55,ring([1200,1870,2900],.5,12),.4); put(fx,E+2.55,boom(120,.3),.5)
t=x(.72); put(mus,E+2.78,slide(180,900,.72,.02)*(.5+.5*np.sin(2*np.pi*14*t)),.26); put(fx,E+2.9,nz(.6,3000,9000)*np.linspace(0,1,int(.6*SR)),.2)
put(fx,E+3.5,voice(560,1000,.75,[(700,1500,1),(1700,3200,.8)],.35)*np.linspace(1,.35,int(.75*SR)),.6); put(fx,E+3.5,slide(300,2600,.3),.25); put(fx,E+3.5,boing(200,.4),.3)
put(fx,E+3.95,boom(80,.6),.85); put(fx,E+3.95,crash(.7,60),.4)
for i in range(10): put(fx,E+4.35+i*.05,nz(.03,1500,6000,90),.12)
put(fx,E+4.15,slide(2200,260,.85,.01),.26)
# --- F thud, pot, eating, ending
put(fx,F,boom(58,.9),1.); put(fx,F,nz(.4,150,1200,9),.45); put(fx,F+.05,boing(100,.5),.3)
for i in range(3): put(fx,F+.32+i*.09,slide(1500-300*i,1100-300*i,.09),.12)
put(fx,F+.62,ring([196,311,523,784,1108,1480],2.2,2.2),.62); put(fx,F+.62,nz(.06,800,6000,50),.6)
put(fx,F+1.0,slide(1300,500,.3),.16); put(fx,F+1.32,boing(300,.35),.35); put(fx,F+1.32,ring([420,690],.5,9),.2)
for t0 in (1.72,2.12,2.52):
    put(fx,F+t0,nz(.09,900,6500,26),.6)
    for i in range(3): put(fx,F+t0+.13+i*.09,nz(.05,500,2600,50),.28)
for i,(m,b) in enumerate([(67,48),(69,None),(71,43),(72,None),(76,48),(74,43),(72,48)]):
    t=F+1.45+i*.2; put(mus,t,xyl(m+12),.26); put(mus,t,clar(m,.18),.2)
    if b: put(mus,t,pizz(b-12,.5),.45)
for i,(ch,d) in enumerate([((55,59,65),.16),((55,59,65),.16),((48,55,60,64),.5)]):
    t=F+2.9+[0,.18,.42][i]; [put(mus,t,brass(m,d),.24) for m in ch]; put(mus,t,pizz(ch[0]-12,.6),.5); put(mus,t,snare(),.14)
put(fx,F+3.45,slide(900,250,.22),.14); put(mus,F+3.68,xyl(84,.4),.3)
rv=np.zeros(N)
for d,g in ((.023,.3),(.037,.24),(.061,.18),(.089,.12)): k=int(d*SR); rv[k:]+=(mus+.5*fx)[:-k]*g
y=mus*.8+fx+rv*.5; y=np.tanh(y*1.05)*np.minimum(1,(D-np.arange(N)/SR)/.08); y*=.85/abs(y).max(); w=wave.open(sys.argv[1],'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((y*32767).astype(np.int16).tobytes()); w.close()
