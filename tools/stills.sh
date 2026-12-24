#!/bin/bash
# Test pictures of a job's scenes, four at a time, into renders/<scene>_<t>.jpg
# tools/stills.sh jobs/<job>                    two pictures of every scene
# tools/stills.sh jobs/<job> s03:0.4,1.6 s07    only these scenes (at these seconds of the scene)
export BROWSER_PATH=${BROWSER_PATH:-/opt/pw-browsers/chromium}; cd "$(dirname "$0")/.."; J=$1; shift
python3 - "$J" "$@" <<'P' | xargs -P4 -I{} sh -c '{}' 2>&1 | grep -iE "error|fail" | grep -v 404 | head -20
import json,sys
J=sys.argv[1]; E=json.load(open(J+'/edit.json')); t=0; pick=dict(a.split(':') if ':' in a else (a,'') for a in sys.argv[2:])
for i,s in enumerate(E['shots']):
    st=t-(5/30 if i and s.get('in')=='dissolve' else 0); t=st+s['dur']; f=s['file']; k=f.split('_')[0]
    if pick and k not in pick: continue
    ts=pick.get(k) or f"{s['dur']*.3:.2f},{s['dur']-.2:.2f}"
    print(f"timeout 110 node engine/render.mjs {J}/shots/{f} --dur {s['dur']} --caps {J}/captions.json --offset {st:.3f} --stills {ts} --out renders/ck/{f}.mp4 || echo FAIL {f}")
P
exit 0
