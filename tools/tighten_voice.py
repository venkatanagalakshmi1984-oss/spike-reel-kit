# Shortens long silent gaps between words (speech speed is never changed). Run once, after align_words.py.
# python tools/tighten_voice.py jobs/<job> [max gap s, default 0.36] [quiet level .012] [silence kept .16]   updates audio/vo.wav and words.json (originals kept as *_full.*)
import sys, os, json, wave, shutil, numpy as np
J = sys.argv[1]; G = float(sys.argv[2]) if len(sys.argv) > 2 else .36; TH = float(sys.argv[3]) if len(sys.argv) > 3 else .012; PAD = float(sys.argv[4]) if len(sys.argv) > 4 else .16; p = lambda *a: os.path.join(J, *a)
if os.path.exists(p('words_full.json')): sys.exit('already tightened')
shutil.copy(p('words.json'), p('words_full.json')); shutil.copy(p('audio', 'vo.wav'), p('audio', 'vo_full.wav'))
w = wave.open(p('audio', 'vo.wav')); sr = w.getframerate(); a = np.frombuffer(w.readframes(w.getnframes()), np.int16).astype(float); w.close(); W = json.load(open(p('words.json')))
fr = int(.02 * sr); e = np.array([np.sqrt(np.mean(a[i:i + fr] ** 2)) for i in range(0, len(a) - fr, fr)]) / 32768; cuts = []
for x, y in zip(W, W[1:]):
    if y[1] - x[2] <= G: continue
    i, j = int((x[2] + .04) / .02), int((y[1] - .04) / .02); best, s = (0, 0), None  # longest quiet stretch inside the gap
    for k in range(i, j + 1):
        q = k < j and e[k] < TH
        if q and s is None: s = k
        if not q and s is not None: best = max(best, (k - s, s)); s = None
    n, s = best; cut = min(y[1] - x[2] - G, n * .02 - PAD)
    if cut > .03: m = (s + n / 2) * .02; cuts.append((m - cut / 2, m + cut / 2))
out, last, fade = [], 0, int(.008 * sr)
for s, t in cuts:
    seg = a[last:int(s * sr)].copy(); seg[-fade:] *= np.linspace(1, 0, fade); out.append(seg); last = int(t * sr); a[last:last + fade] *= np.linspace(0, 1, fade)
out = np.concatenate(out + [a[last:]]); f = lambda t: round(t - sum(min(max(t - s, 0), u - s) for s, u in cuts), 2)
w = wave.open(p('audio', 'vo.wav'), 'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(out.astype(np.int16).tobytes()); w.close()
json.dump([[x[0], f(x[1]), f(x[2]), x[3]] for x in W], open(p('words.json'), 'w')); print(f'{len(cuts)} gaps shortened, {len(a) / sr:.1f} s -> {len(out) / sr:.1f} s')
