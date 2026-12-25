#!/bin/bash
# Test pictures of a job in contact sheets: shared/check.sh jobs/<job> <name for sheets> <out dir> [scenes...]
set -u; cd "$(dirname "$0")/.."; J=${1:?}; N=${2:?}; O=${3:?}; shift 3
python3 tools/make_shots.py "$J" || exit 1
C=$(mktemp -d); for f in "$J"/shots/*.js; do cp "$f" "$C/c.mjs"; node --check "$C/c.mjs" || echo "BAD $f"; done
python3 tools/build_audio.py "$J" | tail -2; touch "$C/stamp"; sleep 1
tools/stills.sh "$J" "$@"; mapfile -t L < <(find renders -maxdepth 1 -name '*.jpg' -newer "$C/stamp" | sort); echo "${#L[@]} pictures"
for k in 0 1 2 3 4 5; do [ -n "${L[$((k*16))]:-}" ] && montage "${L[@]:$((k*16)):16}" -tile 8x2 -geometry 270x480+3+3 "$O/$N$k.jpg" & done; wait
