# Cartoon score and sound effects for this job, all made in code. There is no voice in this sample: vo.wav is silence.
# python3 jobs/32-free-mangoes/audio.py      writes audio/{vo,music,sfx,mix}.wav (44.1 kHz)
import numpy as np, wave, os, re, subprocess
from scipy.signal import lfilter, butter, sosfilt
J = os.path.dirname(os.path.abspath(__file__)); SR, DUR = 44100, 60.0; N = int(SR * DUR); rng = np.random.default_rng(7)
mus, sfx = np.zeros(N), np.zeros(N)
def put(buf, at, y, g=1.0):
    i = max(0, int(at * SR)); m = min(len(y), N - i)
    if m > 0: buf[i:i + m] += g * y[:m]
X = lambda d: np.arange(int(d * SR)) / SR
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
band = lambda y, a, b: sosfilt(butter(2, [a, b], 'band', fs=SR, output='sos'), y)
low = lambda y, a: sosfilt(butter(2, a, 'low', fs=SR, output='sos'), y)
def fade(y, a=.004, r=.03):
    n, k = int(a * SR), int(r * SR); y = y.copy(); y[:n] *= np.linspace(0, 1, n); y[-k:] *= np.linspace(1, 0, k); return y
# ---------- instruments ----------
cache = {}
def pluck(m, d=.6, g=.994, br=.5):                       # plucked string
    k = ('p', m, d, g)
    if k not in cache:
        P = int(SR / hz(m)); x = np.zeros(int(d * SR)); b = low(rng.uniform(-1, 1, P), 2500 + br * 6000); x[:P] = b
        a = np.zeros(P + 2); a[0] = 1; a[P] = -g / 2; a[P + 1] = -g / 2; y = lfilter([1], a, x); cache[k] = fade(y / np.abs(y).max(), .001, .08)
    return cache[k]
def marimba(m, d=.35): x = X(d); f = hz(m); return fade((np.sin(2 * np.pi * f * x) + .35 * np.sin(2 * np.pi * f * 3.93 * x) * np.exp(-x * 30)) * np.exp(-x * 9), .002)
def whistle(m, d): x = X(d); f = hz(m) * (1 + .006 * np.sin(2 * np.pi * 5.6 * x) * np.minimum(1, x * 5)); p = 2 * np.pi * np.cumsum(f) / SR; return fade((np.sin(p) + .08 * np.sin(2 * p) + .03 * rng.standard_normal(len(x))) * .8, .03, .06)
def tuba(m, d=.3): x = X(d); f = hz(m); y = sum(np.sin(2 * np.pi * f * k * x) / k for k in range(1, 7)); return fade(low(y, 700) * np.exp(-x * 4), .012, .05)
def brass(m, d, bend=0): x = X(d); f = hz(m) * 2 ** (bend * x / d / 12) * (1 + .008 * np.sin(2 * np.pi * 6 * x)); p = np.cumsum(f) / SR; y = 2 * (p % 1) - 1; return fade(low(y, 1700), .03, .08)
def clar(m, d): x = X(d); p = 2 * np.pi * hz(m) * x; return fade((np.sin(p) + .45 * np.sin(3 * p) + .2 * np.sin(5 * p)) * np.exp(-x * 2.2), .008, .04)
def kick(): x = X(.2); return np.sin(2 * np.pi * np.cumsum(50 + 90 * np.exp(-x * 40)) / SR) * np.exp(-x * 16)
def shaker(): x = X(.06); return band(rng.standard_normal(len(x)), 5000, 12000) * np.exp(-x * 60)
def clapn(): x = X(.13); return band(rng.standard_normal(len(x)), 900, 3500) * np.exp(-x * 32)
def wood(f=900): x = X(.09); return np.sin(2 * np.pi * f * x) * np.exp(-x * 55)
# ---------- score: 124 bpm; each scene picks a mood ----------
B = 60 / 124
def happy(a, b, key=0, lead=True, full=True):            # bright ukulele + whistle
    ch = [(60, 64, 67), (57, 60, 64), (65, 69, 72), (67, 71, 74)]; tune = [76, 79, 84, 83, 81, 79, 76, 72, 77, 81, 84, 81, 79, 83, 86, 83]; k, t = 0, a
    while t < b - .05:
        c = ch[(k // 4) % 4]; put(mus, t, tuba(c[0] - 24 + (7 if k % 2 else 0) + key), .34); put(mus, t, kick(), .3 if k % 2 == 0 else 0); put(mus, t, clapn(), .22 if k % 2 and full else 0)
        for o in (.5, .75) if k % 2 else (.5,): [put(mus, t + o * B + i * .012, pluck(n + key, .4), .2) for i, n in enumerate(c)]
        for o in (0, .5): put(mus, t + o * B, shaker(), .12)
        if lead: put(mus, t, whistle(tune[k % 16] + key, B * (.9 if k % 4 != 3 else .5)), .17); put(mus, t, marimba(tune[k % 16] - 12 + key), .16)
        k += 1; t += B
def sneak(a, b, key=0, step=1.0, up=0):                  # tiptoe pizzicato, minor
    pat = [45, 48, 52, 51, 50, 53, 57, 56, 45, 52, 48, 51, 50, 57, 53, 44]; k, t = 0, a
    while t < b - .05:
        n = pat[k % 16] + key + (k * up); put(mus, t, pluck(n, .35, .988), .5); put(mus, t, pluck(n + 12, .3, .985), .3); put(mus, t + step * B / 2, wood(1100 if k % 2 else 820), .2)
        if k % 4 == 3: put(mus, t + step * B / 2, clar(n + 24, .2), .12); put(mus, t + step * B * .75, clar(n + 25, .2), .1)
        k += 1; t += B * step
def chase(a, b, key=0):                                  # fast gallop
    pat = [69, 72, 76, 72, 69, 72, 77, 76, 74, 71, 68, 71, 74, 76, 77, 79]; k, t = 0, a
    while t < b - .03:
        put(mus, t, marimba(pat[k % 16] + key, .2), .3); put(mus, t, pluck(pat[k % 16] - 12 + key, .2), .22)
        if k % 2 == 0: put(mus, t, tuba((45, 52, 44, 52)[(k // 2) % 4] + key, .16), .45); put(mus, t, kick(), .3)
        else: put(mus, t, clapn(), .2)
        k += 1; t += B / 2
def wah(at, g=.3):                                       # sad trombone
    for i, (n, d, bd) in enumerate([(58, .28, 0), (57, .28, 0), (56, .28, 0), (55, .8, -2)]): put(mus, at + i * .3, brass(n, d, bd), g)
def stabs(ts, ch=(45, 52, 57, 60), d=.28, g=.16):
    for t in ts: [put(mus, t, brass(n, d), g) for n in ch]
def tada(at, g=.15): [put(mus, at, brass(n, .13), g) for n in (60, 64, 67)]; [put(mus, at + .17, brass(n, .8), g) for n in (60, 64, 67, 72)]
def tremolo(a, b, n=57, g=.1): x = X(b - a); y = sum(np.sin(2 * np.pi * hz(m) * x + i) for i, m in enumerate((n, n + 1, n + 6))) * (.6 + .4 * np.sin(2 * np.pi * 13 * x)) * np.linspace(.3, 1, len(x)); put(mus, a, fade(y, .05, .05), g)
def drum_roll(a, b, g=.22):
    t = a
    while t < b: put(mus, t, band(rng.standard_normal(int(.05 * SR)), 180, 3000) * np.exp(-X(.05) * 50), g * (.4 + .6 * (t - a) / (b - a))); t += .045
sneak(0, .9, 12, .5); chase(1.78, 4.6); happy(4.7, 7.5); sneak(7.6, 10.2); happy(10.3, 11.4, 0, True, False); wah(11.75)
happy(12.7, 15.0, 2); sneak(15.1, 15.4, 5, .5); chase(15.45, 17.5, 3); wah(17.75); stabs([19.62, 20.05, 20.75, 21.1, 21.45]); drum_roll(19.65, 20.02)
sneak(22.0, 23.05); [put(mus, 23.2 + i * .07, marimba(72 + n), .28) for i, n in enumerate((0, 4, 7, 12, 16, 19, 24))]; happy(23.35 + B * .5, 24.6, 5)
happy(24.75, 27.2, -3); tremolo(27.3, 28.65, 50, .09); [put(mus, 28.75 + i * .06, marimba(76 + n), .3) for i, n in enumerate((0, 5, 9, 12, 17))]
happy(29.05, 29.9, 9, False, False); drum_roll(29.9, 30.36); chase(30.7, 31.6, 5); drum_roll(31.7, 32.12, .2); tada(32.16); happy(32.2 + B * 2, 33.4, 5, False); stabs([33.55, 33.8, 34.05], (57, 60, 63), .15, .13); sneak(34.3, 35.0, 12, .5)
[put(mus, 35.15 + i * B, pluck(n, .5), .5) for i, n in enumerate((40, 43, 45))]; [put(mus, 35.15 + i * B + B / 2, clapn(), .3) for i in range(3)]
sneak(36.6, 38.15); stabs([38.22], (56, 62, 65, 68), .5, .12); tremolo(38.5, 39.35, 52, .07); sneak(39.4, 42.3, 1, .75, .5); tremolo(42.4, 43.2, 55, .08); chase(43.65, 45.1, 2)
drum_roll(45.2, 45.48, .3); drum_roll(45.7, 46.38, .34); drum_roll(46.5, 47.08, .4); [put(mus, 45.5 + i * B / 2, marimba(60 + i * 2, .3), .25) for i in range(6)]; tada(47.1); happy(47.6, 48.2, 0, False)
happy(48.3, 50.7, 0, False); sneak(50.8, 53.1, 3); happy(53.2, 54.4, -2); tremolo(54.5, 55.35, 57, .05); [put(mus, 55.45 + i * B, tuba(n, .35), .55) for i, n in enumerate((43, 38, 43))]; happy(56.75, 58.05, 0)
sneak(58.1, 58.7, 0, .5); [put(mus, 59.15 + i * .13, pluck(n, .5), .4) for i, n in enumerate((67, 64, 60, 55, 48))]
# ---------- effects ----------
def sweep(f0, f1, d, g=.3, vib=0, shape=1): x = X(d); u = (x / d) ** shape; f = f0 * (f1 / f0) ** u * (1 + vib * np.sin(2 * np.pi * 14 * x)); return g * fade(np.sin(2 * np.pi * np.cumsum(f) / SR), .01, .05)
def boing(d=.7, f=170): x = X(d); q = f * (1 + .55 * np.sin(2 * np.pi * (9 - 4 * x) * x) * np.exp(-x * 3)) * (1 + .5 * x); p = 2 * np.pi * np.cumsum(q) / SR; return fade((np.sin(p) + .5 * np.sin(2 * p) + .25 * np.sin(3 * p)) * np.exp(-x * 4) * .45, .003)
def pop(f=700): x = X(.09); return fade(np.sin(2 * np.pi * np.cumsum(f * (1 + 9 * x)) / SR) * np.exp(-x * 30), .002) * .45
def ding(f=1800): x = X(.7); return fade((np.sin(2 * np.pi * f * x) + .4 * np.sin(2 * np.pi * f * 2.76 * x)) * np.exp(-x * 6), .001) * .25
def thud(g=.8): x = X(.45); return fade(np.sin(2 * np.pi * np.cumsum(42 + 110 * np.exp(-x * 25)) / SR) * np.exp(-x * 9) + .3 * low(rng.standard_normal(len(x)), 900) * np.exp(-x * 18), .001) * g
def crash(d=1.1): x = X(d); y = sum(np.roll(band(rng.standard_normal(len(x)), a, a * 3), 0) * np.exp(-x * k) for a, k in ((200, 5), (900, 6), (2500, 9))); return fade(y / np.abs(y).max(), .001) * .7
def whoosh(d=.4, g=.3): x = X(d); y = band(rng.standard_normal(len(x)), 500, 2600) * np.sin(np.pi * x / d) ** 2; return g * y / np.abs(y).max()
def voice(f, fm, d, g=.35):                              # buzz through mouth shapes: f = pitch curve, fm = [(formant hz, width)]
    x = X(d); q = np.interp(x / d, np.linspace(0, 1, len(f)), f) * (1 + .015 * np.sin(2 * np.pi * 6 * x)); p = np.cumsum(q) / SR; src = 2 * (p % 1) - 1; y = sum(band(src, a - w, a + w) * k for a, w, k in fm); return g * fade(y / (np.abs(y).max() + 1e-9), .02, .06)
A, O, E, M = [(800, 120, 1), (1250, 150, .7), (2700, 250, .3)], [(450, 90, 1), (850, 120, .6), (2500, 250, .15)], [(420, 80, 1), (2000, 220, .7), (2800, 250, .4)], [(260, 80, 1), (1100, 200, .15)]
def scream(p=1.0, d=1.0): return voice([420 * p, 640 * p, 600 * p, 660 * p, 430 * p], A, d, .3)
def mumble(at, dur, p=1.0, tone=0, g=.3):                # nonsense cartoon talk, no real words
    t = at
    while t < at + dur - .06:
        d = rng.uniform(.08, .15); k = (t - at) / dur; b = 170 * p * (1 + .25 * rng.uniform(-1, 1) + tone * k); put(sfx, t, voice([b, b * rng.uniform(.9, 1.2)], [A, O, E, M][rng.integers(4)], d, g)); t += d + rng.uniform(.0, .03)
def gasp(p=1): x = X(.3); return .3 * fade(band(rng.standard_normal(len(x)), 900 * p, 2800 * p) * np.linspace(.1, 1, len(x)) / 1.5, .02)
def bark(p=1.0, g=.5): x = X(.17); y = voice([330 * p, 420 * p, 210 * p], O, .17, 1) + .5 * band(rng.standard_normal(len(x)), 400, 2200)[:len(voice([330, 330], O, .17))] * np.exp(-x * 14) * .6; return g * fade(y, .004)
def growl(d): x = X(d); return .4 * fade(voice([78, 92, 84, 95], O, d, 1) * (.55 + .45 * np.sin(2 * np.pi * 27 * x)), .04)
def crunch(): 
    y = np.zeros(int(.3 * SR))
    for _ in range(16): i = int(rng.uniform(0, .2) * SR); z = band(rng.standard_normal(600), 1200, 7000) * np.exp(-np.arange(600) / 130); y[i:i + 600] += z * rng.uniform(.4, 1)
    return .7 * y / np.abs(y).max()
def burp(d=1.05): x = X(d); q = np.interp(x / d, [0, .15, .6, 1], [70, 118, 92, 55]) * (1 + .12 * rng.standard_normal(len(x)).cumsum() / 60); p = np.cumsum(q) / SR; s = 2 * (p % 1) - 1; y = band(s, 250, 620) + .6 * band(s, 800, 1300); y *= .7 + .3 * np.sign(np.sin(2 * np.pi * 31 * x)); return .75 * fade(y / np.abs(y).max(), .02, .15)
def snore(): d = .75; x = X(d); return .3 * fade(voice([62, 70, 58], M, d, 1) * (.6 + .4 * np.sin(2 * np.pi * 22 * x)) * np.sin(np.pi * x / d), .05)
def steps(a, b, gap=.11, f=500, g=.22):
    k, t = 0, a
    while t < b: put(sfx, t, wood(f * (1.25 if k % 2 else 1)), g); k += 1; t += gap
def crickets(a, b): x = X(b - a); y = np.sin(2 * np.pi * 4300 * x) * (np.sin(2 * np.pi * 26 * x) > 0) * (np.sin(2 * np.pi * 1.9 * x) > .2); put(sfx, a, fade(low(y, 6000), .1, .1), .022)
def birds(a, b):
    t = a + .15
    while t < b - .3: [put(sfx, t + i * .1, sweep(rng.uniform(2600, 3400), rng.uniform(3600, 4600), .07, .045)) for i in range(rng.integers(2, 4))]; t += rng.uniform(.7, 1.3)
def cry(a, b, p=1.0): 
    t = a
    while t < b - .3: put(sfx, t, voice([330 * p, 450 * p, 300 * p], A, .38, .24)); t += .43
for a, b in ((0, 2.5), (4.7, 7.5), (10.3, 11.4), (53.3, 54.3), (58.1, 58.7)): birds(a, b)
for a, b in ((7.6, 10.3), (22.0, 23.0), (36.5, 38.2), (42.4, 43.2)): crickets(a, b)
put(sfx, .9, gasp()); put(sfx, 1.0, scream(1.0, .55)); put(sfx, 1.12, scream(1.5, .5)); put(sfx, 1.3, thud(.4)); put(sfx, 1.45, thud(.3)); put(sfx, 1.75, sweep(300, 1100, .3, .2))
put(sfx, 2.5, scream(.95, 1.5)); put(sfx, 2.6, scream(1.45, 1.5)); steps(2.5, 4.6, .055, 620, .2); put(sfx, 2.6, pop())
mumble(5.0, .9, .8, .2, .22); [put(sfx, 5.4 + i * .48, pop(900 + 150 * i), .6) for i in range(4)]; steps(7.7, 10.1, .24, 380, .2); put(sfx, 9.0, voice([240, 300, 260, 320, 270], E, .5, .12))
steps(10.35, 11.05, .2, 480); put(sfx, 11.45, gasp()); put(sfx, 11.6, scream(.7, .85)); put(sfx, 11.75, thud(.6)); put(sfx, 11.75, pop(500))
put(sfx, 12.9, pop()); [put(sfx, 12.8 + i * .125, (wood(300) * .9 + .6 * low(crash(.1), 1500)[:len(wood(300))]), .5) for i in range(12)]; put(sfx, 14.35, sweep(400, 900, .2, .2)); put(sfx, 14.6, thud(.7))
for a, p in ((15.45, 1.0), (16.0, 1.4)): put(sfx, a - .3, sweep(300, 520, .28, .15)); put(sfx, a, boing(.75, 150 * p), 1.1); put(sfx, a + .1, voice([350 * p, 520 * p, 480 * p], E, .55, .2)); put(sfx, a + .45, sweep(1500, 420, .45, .13))
put(sfx, 16.98, pop(600)); put(sfx, 17.02, pop(800)); mumble(17.05, .45, 1.3, .3, .25); put(sfx, 17.7, pop(400)); cry(17.85, 19.55, .75)
put(sfx, 19.75, sweep(1400, 200, .3, .2)); put(sfx, 20.05, thud(1)); put(sfx, 20.2, growl(.5)); [put(sfx, t, bark(.8, .7)) for t in (20.75, 21.1, 21.45)]; put(sfx, 21.62, growl(.35)); put(sfx, 19.8, pop())
put(sfx, 22.05, growl(.8), .8); put(sfx, 22.3, voice([260, 300, 280, 310], M, .5, .2)); put(sfx, 22.85, whoosh(.25, .2)); put(sfx, 23.1, crunch()); put(sfx, 23.3, crunch(), .7); [put(sfx, 23.5 + i * .22, bark(1.7, .3)) for i in range(2)]; put(sfx, 24.0, voice([900, 1300, 1000], E, .3, .1)); put(sfx, 24.35, bark(1.7, .3))
steps(24.75, 27.2, .175, 420, .24); put(sfx, 25.95, pop()); [put(sfx, t, bark(1.5, .33)) for t in (26.0, 26.25)]; mumble(26.5, .6, 1.2, .3, .22)
put(sfx, 27.4, growl(.4), .6); x = X(1.15); put(sfx, 27.5, fade(band(rng.standard_normal(len(x)), 2500, 7000), .1, .1), .13); put(sfx, 27.55, sweep(700, 2300, 1.05, .12, .02)); mumble(27.7, .85, .75, .4, .33); put(sfx, 28.75, sweep(400, 1200, .12, .2)); put(sfx, 28.8, ding(2000), 1.4); put(sfx, 28.95, voice([260, 420], A, .3, .3))
put(sfx, 30.0, voice([200, 330], A, .33, .3)); put(sfx, 30.2, whoosh(.25, .4)); put(sfx, 30.38, crash(), 1.1); put(sfx, 30.38, thud(1.2)); [put(sfx, 30.7 + rng.uniform(0, .7), wood(rng.uniform(180, 420)), .4) for _ in range(12)]; mumble(31.05, .4, .8, .5, .25)
put(sfx, 31.8, sweep(1800, 250, .34, .22)); put(sfx, 32.15, thud(1.2)); put(sfx, 32.16, boing(.6, 90), .5); mumble(32.6, .55, .8, .3, .25); put(sfx, 33.55, pop()); mumble(33.6, .95, 2.0, .5, .4); put(sfx, 35.3, sweep(1300, 700, .42, .12)); put(sfx, 35.76, ding(2600)); mumble(35.85, .5, .65, -.2, .3)
steps(36.6, 37.7, .22, 380, .2); put(sfx, 37.88, wood(1500), .5); put(sfx, 38.2, gasp()); put(sfx, 38.3, voice([420, 600, 560], O, .35, .25)); put(sfx, 38.42, voice([620, 820, 760], O, .35, .2))
mumble(39.5, .5, 1.0, .7, .3); [put(sfx, t, pop(f)) for t, f in ((40.0, 500), (40.7, 620), (41.4, 760))]; mumble(40.7, .6, 1.0, -.3, .25); mumble(41.45, .7, 1.5, .5, .25)
put(sfx, 42.9, wood(1400), .4); put(sfx, 42.95, sweep(1500, 500, .3, .2)); put(sfx, 43.25, wood(520), 1.0); put(sfx, 43.25, thud(.4)); put(sfx, 43.3, boing(.35, 260), .6); put(sfx, 43.4, scream(1.5, 1.2)); put(sfx, 43.65, scream(1.0, 1.1)); steps(43.9, 45.0, .055, 620, .2)
[put(sfx, 44.72 + i * .11, voice([700 - i * 60, 560 - i * 60], A, .08, .22)) for i in range(4)]
put(sfx, 45.5, ding(1200)); put(sfx, 46.4, ding(1500)); put(sfx, 47.1, ding(1900), 1.6); [put(sfx, 46.4 + i * .06, pop(600 + i * 80), .6) for i in range(4)]; [put(sfx, 47.14 + i * .05, pop(600 + i * 70), .6) for i in range(8)]
x = X(1.0); put(sfx, 47.15, fade(band(rng.standard_normal(len(x)), 700, 3500) * (.6 + .4 * np.sin(2 * np.pi * 17 * x)), .1, .4), .16); put(sfx, 47.2, voice([330, 520, 480], E, .6, .2)); put(sfx, 47.25, voice([500, 760, 700], E, .6, .16))
put(sfx, 48.35, thud(.5)); put(sfx, 48.5, pop()); put(sfx, 49.2, whoosh(.4)); put(sfx, 49.7, pop(900)); put(sfx, 49.75, thud(.4)); mumble(49.75, .85, 1.2, .3, .25); mumble(49.8, .8, 1.8, .3, .2)
put(sfx, 50.85, sweep(250, 420, .25, .15, .1)); put(sfx, 50.95, pop(700)); put(sfx, 51.05, pop(850)); put(sfx, 52.05, pop(420)); put(sfx, 52.1, voice([190, 170, 210], M, .6, .3)); steps(52.0, 53.0, .2, 380, .2)
put(sfx, 53.35, snore()); put(sfx, 54.45, crunch(), 1.2); put(sfx, 54.85, crunch(), 1.2); put(sfx, 54.65, voice([200, 330], M, .25, .3)); put(sfx, 55.2, crunch(), .9)
put(sfx, 55.5, voice([210, 260, 180], M, .7, .3)); put(sfx, 56.2, sweep(300, 900, .5, .12)); put(sfx, 57.0, pop()); put(sfx, 57.05, boing(.5, 120), .5); put(sfx, 57.5, bark(1.2, .3)); put(sfx, 58.35, gasp(), .7); put(sfx, 58.75, burp(), 1.25); put(sfx, 58.75, thud(.5)); put(sfx, 59.0, whoosh(.7, .25))
for c in (4.7, 7.6, 17.6, 36.6, 45.2, 53.2): put(sfx, c - .25, whoosh(.4, .16))
# ---------- mix ----------
def ma(a, w): c = np.concatenate([[0], np.cumsum(np.pad(a, (w // 2, w - 1 - w // 2)))]); return (c[w:] - c[:-w]) / w
d1, d2 = int(.031 * SR), int(.047 * SR); room = mus.copy(); room[d1:] += .16 * mus[:-d1]; room[d2:] += .1 * mus[:-d2]
mus = room / np.sqrt(np.mean(room ** 2)) * .075; sfx = np.tanh(sfx * 1.1); duck = 1 - .45 * np.clip(ma(np.abs(sfx), int(.12 * SR)) / .12, 0, 1); mus = mus * duck
mus[-int(.35 * SR):] *= np.linspace(1, 0, int(.35 * SR)); mix = mus + sfx * .62; mix *= .85 / np.abs(mix).max()
def wr(n, a):
    with wave.open(os.path.join(J, 'audio', n + '.wav'), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes())
for n, a in (('vo', np.zeros(N)), ('music', mus), ('sfx', sfx * .62), ('mix', mix)): wr(n, a)
mp = os.path.join(J, 'audio', 'mix.wav'); tmp = mp[:-4] + '_l.wav'
lufs = lambda f: float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
g, now = 0., lufs(mp); print('before', now)
for _ in range(6):
    if abs(-15 - now) < .2: break
    g += -15 - now; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp, '-af', f'volume={g:.2f}dB,alimiter=limit=0.84:level=disabled:attack=3:release=60', '-ar', '44100', '-c:a', 'pcm_s16le', tmp], check=True); now = lufs(tmp)
if g: os.replace(tmp, mp)
print(f'loudness {now:.1f} LUFS, gain {g:+.1f} dB')
