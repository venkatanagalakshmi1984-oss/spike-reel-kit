1. "మీరు నాకు కార్టూన్ వీడియోస్ కూడా చేసిస్తారా? నేను ఒక ఎగ్జాంపుల్ ఇస్తాను, అదే విధంగా చేస్తారా?"
2. "ముందు నాకు ఒక ఎగ్జాంపుల్ ఇవ్వండి. ఒక 60 seconds వీడియో ఇవ్వండి. నచ్చితే అదే కంటిన్యూ చేద్దాం."
# What was used
- Pictures: Three.js, shots/mango.js (acting stickmen, Tiger, mango tree) on top of the earlier job libraries. No image or video generator.
- Music and sounds: audio.py, all made in code. No voice and no voice tool.
- Rebuild: `python3 make_words.py`, `python3 tools/make_shots.py jobs/32-free-mangoes`, `python3 audio.py` (needs scipy), `tools/render_all.sh jobs/32-free-mangoes`,
  `node tools/render_job.mjs jobs/32-free-mangoes --assemble`.
