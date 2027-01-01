#!/bin/bash
# Copies the shared picture libraries into a job: shared/new_job.sh jobs/<job>
cd "$(dirname "$0")/.."; mkdir -p "$1/shots"; for f in props village kitchen sea dubai printer ninety touch; do cp jobs/09-touchscreen/shots/$f.js "$1/shots/"; done; cp shared/kit.js shared/more.js shared/live.js shared/te.js "$1/shots/"
