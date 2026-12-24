# Finds the start and end time of every spoken word (works for Telugu with romanized words).
# python tools/align_words.py jobs/<job> <model.onnx>     needs: pip install numpy onnxruntime, ffmpeg
# Reads audio/vo.wav and 03-script-captions.txt (one sentence per line, caption chunks split by |), writes words.json.
# Model (1.26 GB, not in this repo): https://huggingface.co/deskpai/ctc_forced_aligner -> the .onnx file. Check its licence before commercial use.
import sys, os, re, json, subprocess, numpy as np, onnxruntime as ort
J, model = sys.argv[1:3]; words = re.sub(r'[^a-z\n ]', '', open(os.path.join(J, '03-script-captions.txt'), encoding='utf-8').read().replace('|', ' ').lower()).split()
a = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(J, 'audio', 'vo.wav'), '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
so = ort.SessionOptions(); so.intra_op_num_threads = 4; s = ort.InferenceSession(model, so); inp = s.get_inputs()[0].name
W, C, em = 16000 * 24, 16000 * 2, []
for i in range(0, len(a), W):  # 24 s windows with 2 s of context
    l, r = max(0, i - C), min(len(a), i + W + C); x = a[l:r].copy()
    if len(x) < 16000: x = np.pad(x, (0, 16000 - len(x)))
    y = s.run(None, {inp: x[None]})[0][0]; f = (i - l) // 320; em.append(y[f:f + round((min(len(a), i + W) - i) / 320)])
e = np.concatenate(em); e = e - np.log(np.exp(e).sum(1, keepdims=True))
V = dict(zip("aienuotsrmkldghybpwcvjzf'qx", range(4, 31))) if e.shape[1] >= 31 else dict(zip("aienotusrmkldghybpwcvjzf'qx", range(1, 28)))
tok, wi = [], []
for k, w in enumerate(words):
    for c in w: tok.append(V[c]); wi.append(k)
S = [0]
for t in tok: S += [t, 0]
S = np.array(S); T, N = len(e), len(S); D = np.full(N, -1e9); D[0], D[1] = e[0, 0], e[0, S[1]]; B = np.zeros((T, N), np.int8)
ok = np.zeros(N, bool); ok[3::2] = S[3::2] != S[1:-2:2]
for t in range(1, T):
    c = np.stack([D, np.r_[-1e9, D[:-1]], np.r_[-1e9, -1e9, D[:-2]]]); c[2][~ok] = -1e9; B[t] = c.argmax(0); D = c.max(0) + e[t, S]
j = N - 1 if D[-1] > D[-2] else N - 2; P = []
for t in range(T - 1, -1, -1): P.append(j); j -= int(B[t, j])
r = {}
for t, j in enumerate(P[::-1]):
    if j % 2: k = wi[j // 2]; r.setdefault(k, [t, t, []]); r[k][1] = t; r[k][2].append(e[t, S[j]])
res = [[words[k], round(v[0] * .02, 2), round(v[1] * .02 + .02, 2), round(float(np.mean(v[2])), 1)] for k, v in r.items()]
json.dump(res, open(os.path.join(J, 'words.json'), 'w')); print(len(res), 'words;', 'least certain:', sorted(res, key=lambda x: x[3])[:5])
