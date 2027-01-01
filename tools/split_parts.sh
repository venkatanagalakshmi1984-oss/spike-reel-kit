#!/bin/bash
# Cuts a finished song reel in two at a hard cut, each part with the song and once without sound (to add the song inside the YouTube app).
# tools/split_parts.sh jobs/<job> <cut second>      YouTube blocks a Short longer than one minute that has a copyright claim, a shorter one not always.
set -e; cd "$(dirname "$0")/.."; O=$1/out; C=$2; F=$(ls -t $O/*_v*.mp4 | grep -v -e phone -e part | head -1); B=${F%.mp4}; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$F")
V="-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -movflags +faststart"
ffmpeg -v error -y -i "$F" -t $C $V -af "afade=t=out:st=$(echo "$C-0.45" | bc):d=0.45" -c:a aac -b:a 256k "${B}_part1.mp4" &
ffmpeg -v error -y -i "$F" -ss $C $V -af "asetpts=PTS-STARTPTS,afade=t=in:d=0.03" -c:a aac -b:a 256k "${B}_part2.mp4" & wait
for k in 1 2; do ffmpeg -v error -y -i "${B}_part$k.mp4" -an -c:v copy -movflags +faststart "${B}_part${k}_silent.mp4"; done; ls -la $O
