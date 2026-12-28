# Code-made teenmaar-style dance track for the tiger reel: 120 BPM, triplet feel, 40 beats = 20 s, seamless loop. No samples.
import numpy as np, wave, os, sys
SR = 48000; B = .5; TR = B / 3; N = int(20 * SR); rng = np.random.default_rng(5); H = os.path.dirname(os.path.abspath(__file__))
bus = {k: np.zeros((N, 2)) for k in ('drum', 'bass', 'lead', 'perc', 'fx')}
def put(b, at, y, g=1., pan=0.):  # wraps round the loop so tails of the end ring into the start
    i = (int(round(at * SR)) + np.arange(len(y))) % N; a = (pan + 1) * np.pi / 4
    np.add.at(bus[b], (i, 0), y * g * np.cos(a) * 1.414); np.add.at(bus[b], (i, 1), y * g * np.sin(a) * 1.414)
T = lambda d: np.arange(int(d * SR)) / SR
def filt(x, lo, hi): F = np.fft.rfft(x, 2 * len(x)); f = np.fft.rfftfreq(2 * len(x), 1 / SR); return np.fft.irfft(F / (1 + (f / hi) ** 4) * (f / lo) ** 2 / (1 + (f / lo) ** 2))[:len(x)]
nz = lambda d: rng.standard_normal(int(d * SR))
def kick(): x = T(.32); return np.tanh(2.2 * np.sin(2 * np.pi * np.cumsum(48 + 130 * np.exp(-x * 38)) / SR) * np.exp(-x * 9)) + .25 * filt(nz(.32), 1500, 6000) * np.exp(-x * 160)
def dhol(f=88): x = T(.4); s = 2 * np.pi * np.cumsum(f * (1 + .55 * np.exp(-x * 30))) / SR; return np.tanh(1.6 * (np.sin(s) + .5 * np.sin(1.59 * s) * np.exp(-x * 14)) * np.exp(-x * 8.5)) + .3 * filt(nz(.4), 300, 2500) * np.exp(-x * 55)
def slap(f=330): x = T(.16); s = 2 * np.pi * np.cumsum(f * (1 + .25 * np.exp(-x * 60))) / SR; return (.7 * np.sin(s) + .5 * np.sin(2.14 * s) + .35 * np.sin(3.3 * s)) * np.exp(-x * 34) + 1.1 * filt(nz(.16), 1400, 7000) * np.exp(-x * 60)
def clap(): x = T(.28); e = sum(np.where(x > o, np.exp(-(x - o) * k), 0) for o, k in ((0, 160), (.011, 160), (.023, 26))); return filt(nz(.28), 900, 5200) * e
def bell(): x = T(.11); return sum(np.sin(2 * np.pi * f * x + p) for f, p in ((5210, 0), (6830, 1), (8120, 2), (9400, 3))) * .25 * np.exp(-x * 42) + .4 * filt(nz(.11), 6000, 15000) * np.exp(-x * 60)
def crash(): x = T(1.8); return filt(nz(1.8), 3500, 15000) * np.exp(-x * 2.6)
KK, DL, DH, CL, BE, CR = kick(), dhol(), dhol(128), clap(), bell(), crash(); S1, S2 = slap(), slap(420)
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
def saw(f, x, n): ph = 2 * np.pi * np.cumsum(f) / SR; return sum(np.sin(k * ph) / k for k in range(1, n))
def bass(m, d): x = T(d); f = np.full(len(x), hz(m)); y = np.tanh(1.5 * (np.sin(2 * np.pi * hz(m) * x) + .45 * saw(f, x, 9) * np.exp(-x * 9))); return y * np.minimum(1, x / .004) * np.minimum(1, (d - x) / .02) * np.exp(-x * 2.2)
def reed(m, d, prev=None):  # bright double-reed voice: pitch glide in, late vibrato
    x = T(d + .05); g = (hz(prev) / hz(m)) ** np.exp(-x * 55) if prev else 1 - .04 * np.exp(-x * 50); f = hz(m) * g * (1 + .010 * np.sin(2 * np.pi * 5.8 * x) * np.clip((x - .13) * 8, 0, 1))
    y = saw(f, x, 14) + .6 * saw(f * 1.006, x, 14); y = filt(y, 500, 3800) + .5 * filt(y, 1100, 2100); return np.tanh(.8 * y) * np.minimum(1, x / .012) * np.minimum(1, np.maximum(0, d + .05 - x) / .05)
def pluck(m, d=.4): x = T(d); f = hz(m); return (np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * 3.93 * f * x) * np.exp(-x * 30) + .2 * np.sin(4 * np.pi * f * x)) * np.exp(-x * 8) * np.minimum(1, x / .002)
at = lambda b, tr=0: b * B + tr * TR
# ---- drums ----
for b in range(40):
    soft, brk = 20 <= b < 24, 8 <= b < 12
    if b in (17, 35): continue                     # hold the breath before the landing / the jump
    put('drum', at(b), KK, .85 if not soft else .55)
    if not soft:
        put('drum', at(b), DL, .55, -.15); put('drum', at(b, 2), DH, .42, .2)
        if b % 2: put('drum', at(b, 1), S1, .36, .3); put('drum', at(b, 2), S2, .26, -.3)
        else: put('drum', at(b, 2), S1, .34, .3)
        if b % 4 == 3: [put('drum', at(b, k / 2), S2 if k % 2 else S1, .20 + .05 * k, .3 - .12 * k) for k in range(6)]
        if brk: put('drum', at(b, 1), DL, .55, -.3); put('drum', at(b, 1.5), S2, .3, .4)
    if b % 2: put('drum', at(b), CL, .5 if not soft else .42)
    for k in range(3): put('perc', at(b, k), BE, (.20, .07, .13)[k], .45)
for k in range(24): put('drum', at(32 + k * .125), S1 if k % 2 else S2, .05 + .013 * k, .5 * (-1) ** k)
for b in (0, 18, 24, 36): put('fx', at(b), CR, .22 if b != 36 else .34)
# ---- bass (D minor folk colour: D F G A C) ----
root = [38, 38, 41, 43, 38, 38, 36, 36, 38, 38]
for bar, r in enumerate(root):
    for b in range(4):
        q = bar * 4 + b
        if q in (17, 35): continue
        put('bass', at(q), bass(r, .27), .50); put('bass', at(q, 2), bass(r + (12 if b % 2 else 7 if b == 2 else 0), .15), .38)
# ---- lead: an original tune, (beat, triplet, midi, length in triplets) ----
A = [(0, 0, 74, 2), (0, 2, 77, 1), (1, 0, 79, 2), (1, 2, 77, 1), (2, 0, 74, 1), (2, 1, 72, 1), (2, 2, 74, 1), (3, 0, 74, 2.6), (4, 0, 79, 2), (4, 2, 81, 1), (5, 0, 79, 1), (5, 1, 77, 1), (5, 2, 74, 1), (6, 0, 77, 1), (6, 1, 74, 1), (6, 2, 72, 1), (7, 0, 74, 2.6)]
C_ = [(0, 0, 81, 2), (0, 2, 84, 1), (1, 0, 86, 2), (1, 2, 84, 1), (2, 0, 81, 1), (2, 1, 84, 1), (2, 2, 81, 1), (3, 0, 79, 2.6), (4, 0, 77, 1), (4, 1, 79, 1), (4, 2, 81, 1), (5, 0, 79, 2), (5, 2, 77, 1), (6, 0, 74, 1), (6, 1, 77, 1), (6, 2, 72, 1), (7, 0, 74, 2.6)]
E_ = [(0, 0, 74, 1), (0, 2, 74, 1), (1, 0, 77, 1), (1, 2, 74, 1), (2, 0, 79, 1), (2, 2, 77, 1), (3, 0, 74, 1), (3, 1, 72, 1), (3, 2, 74, 1)]
def tune(notes, start, g, pl=.3):
    prev = None
    for b, t, m, l in notes: put('lead', at(start + b, t), reed(m, l * TR * .92, prev if t else None), g, -.1); put('lead', at(start + b, t), pluck(m + 12), g * pl, .35); prev = m
tune(A, 0, .24); tune(E_, 12, .25); tune(C_, 24, .26); tune(A[:8], 36, .25)
tune([(0, 0, 74, 1), (0, 1, 77, 1), (0, 2, 79, 1), (1, 0, 81, 3.4)], 16, .22); tune([(0, 0, 86, 2), (0, 2, 84, 1), (1, 0, 86, 2.6)], 18, .25)
for k, m in enumerate([74, 77, 81, 84, 81, 77, 79, 77, 74, 77, 81, 86]): put('lead', at(20, k), pluck(m, .6), .34, .4 * (-1) ** k)
for k in range(9): put('lead', at(32, k), pluck([62, 65, 67, 69, 72, 74, 77, 79, 81][k], .5), .34, .3 * (-1) ** k); put('lead', at(32, k), reed([62, 65, 67, 69, 72, 74, 77, 79, 81][k], TR * .8), .10 + .012 * k)
# ---- fx: tiny tiger "rawr", risers, wink bell, pops ----
def rawr(d=.62, f0=300): x = T(d); f = f0 * (1 + .5 * np.sin(np.pi * np.minimum(1, x / d)) ** 1.5) * (1 + .05 * np.sin(2 * np.pi * 27 * x)); y = saw(f, x, 16) * (1 + .5 * np.sign(np.sin(2 * np.pi * 34 * x))) ; o = .5 + .5 * np.sin(np.pi * x / d); return np.tanh(.9 * (filt(y, 500, 1500) * o + .6 * filt(y, 1500, 2600) * o ** 2 + .15 * filt(nz(d), 800, 4000))) * np.sin(np.pi * np.minimum(1, x / d)) ** .6
put('fx', at(10.9), rawr(), .42)
def rise(d): x = T(d); return filt(nz(d), 700, 9000) * (x / d) ** 2.4
put('fx', at(18) - .9, rise(.9), .34); put('fx', at(36) - 1.1, rise(1.1), .40)
def ding(f): x = T(.9); return (np.sin(2 * np.pi * f * x) + .5 * np.sin(2 * np.pi * 2.76 * f * x)) * np.exp(-x * 6)
put('fx', at(22), ding(1760), .16, .3); put('fx', at(22, .5), ding(2349), .13, .5)
for k in range(7): x = T(.12); put('fx', at(36) + .07 * k + .02 * rng.random(), np.sin(2 * np.pi * np.cumsum(300 + 900 * np.exp(-x * 30)) / SR) * np.exp(-x * 30), .22, rng.random() * 1.6 - .8)
# ---- mix: loop-safe reverb, side-chain, glue ----
x = np.arange(N) / SR; ir = rng.standard_normal((N, 2)) * np.exp(-x * 5.5)[:, None] * (x > .012)[:, None]; ir /= np.sqrt((ir ** 2).sum(0)); F = np.fft.rfftfreq(N, 1 / SR); shp = ((F / 300) ** 2 / (1 + (F / 300) ** 2) / (1 + (F / 6000) ** 2))[:, None]
rev = lambda b: np.fft.irfft(np.fft.rfft(b, axis=0) * np.fft.rfft(ir, axis=0) * shp, N, axis=0)
duck = (1 - .45 * np.exp(-((x % B) / .11)))[:, None]; mix = bus['drum'] + bus['perc'] + bus['bass'] * duck + bus['lead'] * (.6 + .4 * duck) + bus['fx'] + .20 * rev(bus['lead']) + .07 * rev(bus['drum']) + .15 * rev(bus['fx'])
mix = np.tanh(mix / np.percentile(np.abs(mix), 99.7) * .95) * .8
os.makedirs(os.path.join(H, 'audio'), exist_ok=True); w = wave.open(os.path.join(H, 'audio', 'raw.wav'), 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype('<i2').tobytes()); w.close()
