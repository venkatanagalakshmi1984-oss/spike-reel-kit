# Sound effects for show() scenes: pop = signs and things that appear, boom = shakes, whoosh = moves, plus the ending. Writes video.json.
# python3 shared/autosfx.py jobs/<job> <name> <lib> <bpm> <transpose>
import re, sys, json
J, name, lib, bpm, tr = sys.argv[1:6]; s = open(J + '/shots.txt').read(); F = dict(pop=[], boom=[], ding=[], rush=[], whoosh=[], click=[], zap=[])
for b in re.split(r'^### ', s, flags=re.M)[1:]:
    st = float(b.split()[0]); g = lambda p: [float(x) for x in re.findall(p, b)]
    for x in g(r'pop: @([\d.]+)') + g(r"sayT?\([^@]*?@([\d.]+)"): F['pop'].append(x)
    for m in re.findall(r'shake: \[(.*?)\](?:,|\s*\})', b): F['boom'] += [float(x) for x in re.findall(r'@([\d.]+)', m)]
    F['whoosh'] += g(r'mv: \[\[@([\d.]+)'); 
    if 'burst(' in b: F['ding'] += g(r'\(t, @([\d.]+)')
    if 'steam(' in b or 'flow(' in b or 'drops(' in b: F['rush'].append(st + .1)
    for ln in re.findall(r'^// fx (.*)$', b, flags=re.M):  # sounds written by hand: // fx pop @1.2 boom @2.0
        for k, x in re.findall(r'(pop|boom|ding|rush|whoosh|click|zap) @([\d.]+)', ln): F[k].append(float(x))
    m = re.search(r'(?:ending|askT)\(stage, dur, \[@([\d.]+), @([\d.]+), @([\d.]+), @([\d.]+)', b)
    if m: a = [float(x) for x in m.groups()]; F['pop'] += [a[0], a[1], a[3]]; F['click'].append(a[2]); F['ding'] += [a[0] + .02, a[3] + .15]
for k in F:  # at least .12 s apart
    o = []
    for x in sorted(set(F[k])):
        if not o or x - o[-1] > .12: o.append(round(x, 2))
    F[k] = o
json.dump({'name': name, 'end': 90.0, 'lib': lib, 'music': {'bpm': int(bpm), 'transpose': int(tr)}, 'sfx': F}, open(J + '/video.json', 'w')); print({k: len(v) for k, v in F.items()})
