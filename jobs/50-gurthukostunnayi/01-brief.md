# Gurthukostunnayi: childhood memories reel (song video, 50.6 s)

- Song: "Gurthukostunnayi", Naa Autograph (2004), as named in the tags of the file the owner sent. The sound is not in this repository.
- Song parts used: 0:53.70 to 1:03.93 (title line, then one bar of music) joined to 1:51.93 to 2:32.30 (first verse). Both are at 70 beats a minute; the join is on the bar, with a 0.05 s crossfade. Short fade at the end.
- To make the sound again: cut those two parts, join them, save as `audio/vo.wav` (stereo, 44.1 kHz), then run `python3 tools/song_mix.py jobs/50-gurthukostunnayi`. Nothing is added to the song: no music, no sound effects.
- Story: a man alone in a city flat at night opens an old album. Each line of the verse is one memory of two friends (blue shirt and yellow shirt). The verse ends with the loss of the friend; the man wipes his eyes and smiles at their photo. The last picture leads back to the first.
- Captions: only the title word. Full captions need the lyrics from the owner (speech recognition got several words wrong).

Order: `tools/make_shots.py`, `tools/song_mix.py`, `tools/render_all.sh`, `tools/render_job.mjs <job> --assemble`.
