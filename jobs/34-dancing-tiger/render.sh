#!/bin/bash
# Renders the 20 s dance in four 5 s parts (all at once, one per CPU core), joins them with the music: jobs/34-dancing-tiger/render.sh
cd "$(dirname "$0")/../.."; J=jobs/34-dancing-tiger; mkdir -p $J/render $J/out; export BROWSER_PATH=${BROWSER_PATH:-/opt/pw-browsers/chromium}
part(){ node engine/render.mjs $J/shots/dance_main --from $1 --to $(($1+5)) --out $PWD/$J/render/p$1.mp4 > $J/render/p$1.log 2>&1; }
for i in 0 5 10 15; do part $i & done; wait
for i in 0 5 10 15; do echo "file 'p$i.mp4'"; done > $J/render/list.txt
ffmpeg -v error -y -f concat -safe 0 -i $J/render/list.txt -i $J/audio/mix.wav -c:v libx264 -preset slow -crf 17 -pix_fmt yuv420p -c:a aac -b:a 256k -ar 48000 -shortest -movflags +faststart $J/out/dancing-tiger_v${1:-1}.mp4 && echo done
