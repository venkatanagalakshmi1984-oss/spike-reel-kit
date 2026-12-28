#!/bin/bash
# Rebuilds the scenes and makes contact sheets: check.sh <out dir> [scene:time,time ...]   (four times per scene by default)
cd "$(dirname "$0")/../.."; J=jobs/32-free-mangoes; O=$1; shift; export BROWSER_PATH=${BROWSER_PATH:-/opt/pw-browsers/chromium}
python3 $J/make_words.py && python3 tools/make_shots.py $J || exit 1; rm -f renders/s[0-9][0-9]_*.jpg "$O"/sheet*.jpg
python3 - "$@" <<'P' | xargs -P4 -I{} sh -c '{}' 2>&1 | grep -iE "error|fail" | grep -v 404
import json,sys
J='jobs/32-free-mangoes'; E=json.load(open(J+'/edit.json')); t=0; pick=dict(a.split(':') if ':' in a else (a,'') for a in sys.argv[1:])
for i,s in enumerate(E['shots']):
    st=t-(5/30 if i and s.get('in')=='dissolve' else 0); t=st+s['dur']; k=s['file'].split('_')[0]
    if pick and k not in pick: continue
    d=s['dur']; ts=pick.get(k) or ','.join(f'{d*x:.2f}' for x in (.2,.55,.93))
    print(f"timeout 100 node engine/render.mjs {J}/shots/{s['file']} --dur {d} --caps {J}/captions.json --offset {st:.3f} --stills {ts} || echo FAIL {s['file']}")
P
ls renders/s[0-9][0-9]_*.jpg | split -l 27 - /tmp/shl_; n=0; for f in /tmp/shl_*; do montage $(cat $f) -tile 9x3 -geometry 214x380+2+2 "$O/sheet$n.jpg" & n=$((n+1)); done; wait; rm -f /tmp/shl_*
