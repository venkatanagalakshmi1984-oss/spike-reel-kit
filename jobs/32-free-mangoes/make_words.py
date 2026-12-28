# This job has no narration: caps.txt (start end text) gives the caption times. Writes 03-script-captions.txt, words.json, video.json for tools/make_shots.py.
import re, json, os
J = os.path.dirname(os.path.abspath(__file__)); p = lambda f: os.path.join(J, f); W, C = [], []
for l in open(p('caps.txt'), encoding='utf-8').read().split('\n'):
    if not l.strip(): continue
    a, b, s = l.split(' ', 2); a, b = float(a), float(b); n = s.split(); C.append(s)
    for i, w in enumerate(n): W.append([re.sub(r'[^a-z]', '', w.lower()), round(a + (b - a) * i / len(n), 3), round(a + (b - a) * (i + 1) / len(n), 3), 1])
open(p('03-script-captions.txt'), 'w', encoding='utf-8').write('\n'.join(C) + '\n'); json.dump(W, open(p('words.json'), 'w'))
json.dump({'name': 'free-mangoes-cartoon', 'end': 60.0, 'lib': 'mango', 'music': {'bpm': 124, 'transpose': 0}, 'sfx': {}}, open(p('video.json'), 'w'))
json.dump([[float(l.split(' ', 2)[0]), float(l.split(' ', 2)[1]), l.split(' ', 2)[2]] for l in open(p('caps.txt'), encoding='utf-8').read().split('\n') if l.strip()], open(p('captions.json'), 'w'), ensure_ascii=False)
