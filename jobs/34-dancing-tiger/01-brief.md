# Dancing tiger cub (20 s, loops)
A dance reel, not an explainer. The owner sent another creator's dancing-bunny reel as the mood and asked for a dance video.
This one is original: a furry tiger cub in a red scarf and ankle bells, on a festival stage with marigold strings, a muggu floor and dhol drums.
- 120 BPM, 40 beats, 8 moves: teenmaar step, tiger claws, swing, spin jump, close-up with a wink, arm waves, paw roll, star jump. Beat 40 joins beat 0.
- No voice, no captions. The song in the reference was not used (the file was silent); the music is made by `make_music.py`.
- Files: `shots/tiger.js` (character), `shots/dance.js` (moves), `shots/dance_main.js` (stage, camera), `make_music.py`, `render.sh`.
- Make it again: `python3 make_music.py`, then
  `ffmpeg -y -i audio/raw.wav -af "volume=-3dB,alimiter=limit=0.84:level=disabled" -c:a pcm_s16le audio/mix.wav`, then `./render.sh 2`.
