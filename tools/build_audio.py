# Reads jobs/<job>/edit.json, writes captions.json (1-2 word chunks timed inside each phrase) and
# audio/music.wav, audio/sfx.wav, audio/mix.wav. Music and SFX are generated in code (no downloads).
# python tools/build_audio.py jobs/<job>
import sys, json, wave, os, numpy as np
J = sys.argv[1]; E = json.load(open(os.path.join(J, 'edit.json'), encoding='utf-8')); SR = 44100
FPS = E.get('fps', 30); D = 5 / FPS

# ---- shot timeline (same maths as tools/render_job.mjs) ----
starts, t = [], 0.0
for i, s in enumerate(E['shots']):
    st = t - (D if i and s.get('in') == 'dissolve' else 0); starts.append(st); t = st + s['dur']
DUR = t
cuts = [starts[i] + (D / 2 if s.get('in') == 'dissolve' else 0) for i, s in enumerate(E['shots']) if i]

# ---- captions ----
caps = []
# "lines" (docs/KAANI-ANDHUKE-STYLE.md): whole lines with the spoken word in gold. Either [start, end, line] or just "line" (then the times come from words.json).
if 'lines' in E:
    wt = json.load(open(os.path.join(J, 'words.json'))) if any(isinstance(l, str) for l in E['lines']) else None; k = 0
    for l in E['lines']:
        ws = (l if wt else l[2]).split(' ')
        if wt: t0 = [wt[k + i][1] for i in range(len(ws))] + [wt[k + len(ws) - 1][2]]; k += len(ws)
        else: c = np.cumsum([0] + [len(x) + 1.5 for x in ws]); t0 = list(l[0] + c / c[-1] * (l[1] - l[0]))
        caps += [[round(float(t0[i]), 3), round(float(t0[i + 1]), 3), ' '.join(ws), i] for i in range(len(ws))]
for s, e, ch in E.get('phrases', []):
    w = np.array([len(c.replace(' ', '')) + 2 for c in ch], float); w = w / w.sum() * (e - s); x = s
    for c, d in zip(ch, w): caps.append([round(x, 3), round(x + d, 3), c]); x += d
for i in range(len(caps) - 1):
    if caps[i + 1][0] - caps[i][1] < .5: caps[i][1] = caps[i + 1][0]
caps[-1][1] = round(DUR, 3)
json.dump(caps, open(os.path.join(J, 'captions.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)

# ---- music: playful pizzicato bass + marimba plucks (key/tempo from edit.json "music") ----
M = E.get('music', {}); bpm = M.get('bpm', 112); beat = 60 / bpm; semis = M.get('transpose', 0)
n = int(DUR * SR); mus = np.zeros(n)
def env(x, a, d): return np.minimum(1, x / a) * np.exp(-np.maximum(0, x) / d)
def note(f, at, dur=.35, amp=.3, harm=(1, .5, .25), decay=.18):
    f *= 2 ** (semis / 12); i0 = int(at * SR); m = min(n - i0, int(dur * SR))
    if m <= 0: return
    x = np.arange(m) / SR; y = sum(h * np.sin(2 * np.pi * f * (k + 1) * x) for k, h in enumerate(harm)) * env(x, .004, decay)
    mus[i0:i0 + m] += amp * y
bass = [65.41, 65.41, 98.0, 87.31, 73.42, 73.42, 98.0, 110.0]; mel = [523.25, 659.25, 783.99, 659.25, 587.33, 698.46, 880.0, 698.46]
k, b = 0, 0.0
while b < DUR:
    note(bass[k % 8], b, .4, .5, (1, .3), .22); note(mel[(k * 3) % 8], b + beat / 2, .3, .16, (1, .2, .1, .05), .12)
    if k % 2: note(mel[(k * 5 + 2) % 8] * 2, b + beat * .75, .2, .07, (1, .1), .08)
    k += 1; b += beat
fo = int(.6 * SR); mus[-fo:] *= np.linspace(1, 0, fo)

# ---- SFX: whoosh on every cut + any extra cues in edit.json "sfx" ----
rng = np.random.default_rng(3); sfx = np.zeros(n)
def whoosh(at, L=.45, amp=.35):
    m = int(L * SR); i0 = max(0, int((at - L * .6) * SR)); m = min(m, n - i0); x = np.linspace(0, 1, m); nz = rng.standard_normal(m); y = np.zeros(m); a = 0.0
    for i in range(m): c = .02 + .35 * np.sin(np.pi * x[i]) ** 2; a += c * (nz[i] - a); y[i] = a
    y *= np.sin(np.pi * x) ** 2; sfx[i0:i0 + m] += amp * y / (np.abs(y).max() + 1e-9)
def ding(at, f=2400, amp=.12):
    i0 = int(at * SR); m = min(int(.6 * SR), n - i0); x = np.arange(m) / SR
    sfx[i0:i0 + m] += amp * (np.sin(2 * np.pi * f * x) + .5 * np.sin(2 * np.pi * f * 2.76 * x)) * env(x, .002, .15)
def click(at, amp=.25):
    i0 = int(at * SR); m = min(int(.03 * SR), n - i0); sfx[i0:i0 + m] += amp * rng.standard_normal(m) * np.exp(-np.arange(m) / (SR * .004))
def pop(at, amp=.3):
    i0 = int(at * SR); m = min(int(.15 * SR), n - i0); x = np.arange(m) / SR; f = 900 * np.exp(-x * 18) + 200
    sfx[i0:i0 + m] += amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(x, .002, .05)
def boom(at, amp=.5):
    i0 = int(at * SR); m = min(int(.7 * SR), n - i0); x = np.arange(m) / SR; f = 38 + 70 * np.exp(-x * 14)
    sfx[i0:i0 + m] += amp * np.sin(2 * np.pi * np.cumsum(f) / SR) * env(x, .003, .2)
def noise_bed(at, L, amp, smooth):  # rain / rushing water: filtered noise with soft ends
    i0 = int(at * SR); m = min(int(L * SR), n - i0); y = np.convolve(rng.standard_normal(m), np.ones(smooth) / smooth, 'same'); x = np.linspace(0, 1, m)
    sfx[i0:i0 + m] += amp * y / (np.abs(y).max() + 1e-9) * np.clip(np.minimum(x, 1 - x) * 6, 0, 1)
def rain(at): noise_bed(at, 1.7, .22, 3)
def rush(at): noise_bed(at, 1.6, .3, 14)
def zap(at, amp=.16):
    i0 = int(at * SR); m = min(int(.22 * SR), n - i0); x = np.arange(m) / SR
    sfx[i0:i0 + m] += amp * np.sign(np.sin(2 * np.pi * 110 * x)) * (rng.random(m) > .45) * env(x, .002, .09)
def whistle(at, amp=.13):  # pressure cooker whistle: two detuned high tones with a warble and hiss
    i0 = int(at * SR); m = min(int(.95 * SR), n - i0); x = np.arange(m) / SR; f = 1750 + 350 * np.minimum(1, x / .15) + 35 * np.sin(2 * np.pi * 19 * x); ph = 2 * np.pi * np.cumsum(f) / SR
    sfx[i0:i0 + m] += amp * (np.sin(ph) + .5 * np.sin(1.013 * ph) + .25 * rng.standard_normal(m)) * np.clip(np.minimum(x / .04, (m / SR - x) / .2), 0, 1)
for c in cuts: whoosh(c)
FX = {'whoosh': whoosh, 'ding': ding, 'click': click, 'pop': pop, 'boom': boom, 'rain': rain, 'rush': rush, 'zap': zap, 'whistle': whistle}
for name, times in E.get('sfx', {}).items():
    for at in times: FX[name](at)

# ---- mix: music ~20 dB under the voice, ducked further on words ----
def rd(p):
    w = wave.open(p); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float) / 32768
    if w.getnchannels() > 1: a = a.reshape(-1, w.getnchannels()).mean(1)
    return a
vo = np.zeros(n); vp = os.path.join(J, 'audio', 'vo.wav'); v = rd(vp) if os.path.exists(vp) else np.zeros(1); vo[:min(n, len(v))] = v[:n]
if not os.path.exists(vp): print('NO VOICE FILE: this mix has only music and sound effects')
def box_avg(a, w):  # moving average via running sum (same as np.convolve(a, ones(w)/w, 'same'), far faster)
    c = np.concatenate([[0], np.cumsum(np.pad(a, (w // 2, w - 1 - w // 2)))]); return (c[w:] - c[:-w]) / w
win = int(.05 * SR); rms = np.sqrt(np.maximum(0, box_avg(vo ** 2, win)))
sm = box_avg((rms > .01).astype(float), int(.25 * SR))
db = lambda d: 10 ** (d / 20)
mus = mus / (np.abs(mus).max() + 1e-9) * db(-14) * (1 - sm * (1 - db(-8)))
sfx = sfx * (1 - sm * (1 - db(-E.get('sfxDuck', 0))))  # "sfxDuck": how many dB the effects go down while somebody speaks
mix = vo + mus + sfx * db(-6); mix = mix / np.abs(mix).max() * db(-1.0)
def wr(p, a):
    w = wave.open(p, 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((np.clip(a, -1, 1) * 32767).astype(np.int16).tobytes()); w.close()
for nm, a in (('music', mus), ('sfx', sfx * db(-6)), ('mix', mix)): wr(os.path.join(J, 'audio', nm + '.wav'), a)
print(f'{len(caps)} captions, timeline {DUR:.2f} s, cuts at', [round(c, 2) for c in cuts])

# ---- loudness: raise the mix to about -16 LUFS with a limiter so short peaks do not hold it down ----
import subprocess, re
mp = os.path.join(J, 'audio', 'mix.wav'); tmp = mp[:-4] + '_loud.wav'
def lufs(f): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', f, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])
gain, target = 0.0, E.get('lufs', -16.0); now = lufs(mp)
for _ in range(5):
    if abs(target - now) < .15: break
    gain = min(12, gain + target - now); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp, '-af', f'volume={gain:.2f}dB,alimiter=limit=0.8:level=disabled:attack=3:release=60', '-ar', '44100', '-c:a', 'pcm_s16le', tmp], check=True); now = lufs(tmp)
if gain: os.replace(tmp, mp)
print(f'loudness {now:.1f} LUFS (gain {gain:+.1f} dB)')
