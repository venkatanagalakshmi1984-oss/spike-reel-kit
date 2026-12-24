#!/bin/bash
# Renders every scene of a job, four at a time, then checks the frame count of each. About 20 minutes; run it in the background.
# tools/render_all.sh jobs/<job>        then: node tools/render_job.mjs jobs/<job> --assemble
export BROWSER_PATH=${BROWSER_PATH:-/opt/pw-browsers/chromium}; cd "$(dirname "$0")/.."; J=$1; mkdir -p "$J/render"
python3 -c "
import json
for s in sorted(json.load(open('$J/edit.json'))['shots'],key=lambda s:-s['dur']): print(s['file'])" | xargs -P4 -I{} sh -c "node tools/render_job.mjs $J --only {} > $J/render/{}.log 2>&1 || echo FAIL {}"
python3 - "$J" <<'P'
import json,subprocess,sys
J=sys.argv[1]; bad=0
for s in json.load(open(J+'/edit.json'))['shots']:
    n=int(subprocess.run(['ffprobe','-v','error','-count_packets','-show_entries','stream=nb_read_packets','-of','csv=p=0',f"{J}/render/{s['file']}.mp4"],capture_output=True,text=True).stdout.strip().strip(',') or 0)
    if n!=round(s['dur']*30): bad+=1; print('BAD',s['file'],n,'of',round(s['dur']*30))
print('all scenes complete' if not bad else f'{bad} scenes to render again')
P
