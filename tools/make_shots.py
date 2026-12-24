# Builds shots/*.js, edit.json and 05-shotlist.md of a job from its shots.txt, words.json and 03-script-captions.txt.
# python tools/make_shots.py jobs/<job>        settings come from jobs/<job>/video.json: {name, end, lib, music, sfx}
#   shots.txt   "### <start s> <-|cut|dissolve> <file> | <line and picture>" then the body of build(); @12.3 = video time 12.3 s
#   words.json  [[word, start, end, score], ...] from the aligner; captions file: one line per sentence, chunks split by |
import re, json, sys, os
J = sys.argv[1]; p = lambda *a: os.path.join(J, *a); C = json.load(open(p('video.json'), encoding='utf-8')); END = C['end']; lib = C['lib']
L = []
for b in re.split(r'^### ', open(p('shots.txt'), encoding='utf-8').read(), flags=re.M)[1:]:
    h, body = b.split('\n', 1); m = re.match(r'([\d.]+) (\S+) (\S+) \| (.*)', h); L.append((float(m[1]), m[2], m[3], m[4], body))
names, seen, todo = set(), set(), [lib + '.js']
while todo:
    f = todo.pop(); seen.add(f); s = open(p('shots', f), encoding='utf-8').read()
    names |= set(re.findall(r'^export (?:async )?(?:function|const) (\w+)', s, re.M))
    for x in re.findall(r'^export \{([^}]*)\}', s, re.M): names |= {n.strip() for n in x.split(',')}
    todo += [x for x in re.findall(r"^export \* from '\./([^']+)'", s, re.M) if x not in seen]
fr = [round(c * 30) - (3 if m == 'dissolve' else 0) for c, m, *_ in L]; shots = []
for i, (c, m, f, d, body) in enumerate(L):
    e = round(END * 30) if i == len(L) - 1 else fr[i + 1] + (5 if L[i + 1][1] == 'dissolve' else 0)
    s = {'file': f, 'dur': round((e - fr[i]) / 30, 4)}
    if m != '-': s['in'] = m
    shots.append(s); body = re.sub(r'@([\d.]+)', lambda q: f'{float(q[1]) - fr[i] / 30:.2f}', body); night = str('night: true' in body).lower()
    local = set(re.findall(r'(?:const|let|,) (\w+) = ', body)); use = sorted(n for n in names if re.search(rf'(?<![\w.$]){re.escape(n)}\b', body) and n not in local)
    use = sorted(set(use) | {'Wd'})
    open(p('shots', f + '.js'), 'w', encoding='utf-8').write(f"// {d}\nimport {{ {', '.join(use)} }} from './{lib}.js';\nexport async function build({{ dur = {s['dur']} }} = {{}}) {{\n  const stage = Wd.makeStage({{ night: {night} }}); const {{ scene }} = stage;\n  " + body.rstrip().replace('\n', '\n  ') + '\n}\n')
W = json.load(open(p('words.json'), encoding='utf-8')); cl = lambda s: re.sub(r'[^a-z]', '', s.lower()); P, k = [], 0
for l in open(p('03-script-captions.txt'), encoding='utf-8').read().split('\n'):
    for ch in filter(None, l.split('|')):
        n = ch.split()
        for j, w in enumerate(n): assert cl(w) == W[k + j][0], (w, W[k + j])
        P.append([W[k][1], max(W[k + len(n) - 1][2], W[k][1] + .2), [ch.strip()]]); k += len(n)
assert k == len(W), 'captions and words.json do not match'
json.dump({'name': C['name'], 'fps': 30, 'phrases': P, 'shots': shots, 'music': C['music'], 'sfx': C['sfx']}, open(p('edit.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
o = [f"# Shot list: {C['name']} ({END:g} s)", '', '| # | Start | Cut | Line and picture | Code |', '|---|---|---|---|---|'] + [f"| {i + 1} | {fr[i] / 30:.2f} | {x[1] if i else 'start'} | {x[3]} | shots/{x[2]}.js |" for i, x in enumerate(L)]
open(p('05-shotlist.md'), 'w', encoding='utf-8').write('\n'.join(o) + '\n'); print(len(L), 'shots, shortest', min(s['dur'] for s in shots), 'longest', max(s['dur'] for s in shots))
