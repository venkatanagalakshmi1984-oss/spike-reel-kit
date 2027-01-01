# Vana Jallu: a playful rain song reel (90 s, also in two parts)

- Song: "Vana Jallu", Yamudiki Mogudu (1988), as named in the tags of the file the owner sent. The sound is not in this repository.
- Song parts used: 0:33.60 to 1:21.78 (chorus) joined to 2:10.86 to 2:52.66 (first verse), on the beat, with a 0.05 s crossfade and a short fade at the end. Save as `audio/vo.wav` (stereo), then run `python3 tools/song_mix.py jobs/51-vana-jallu`. Nothing is added to the song.
- Story: naughty raindrops bother a young man and a young woman of the village; a banana leaf, an umbrella, the children, a rainbow, the moon, hot bajji and paper boats bring them together. Family friendly. The last drop lands where the first one did, so the reel loops.
- Parts: the hard cut at 48.17 s splits it into two Shorts of 48 s and 42 s. YouTube blocks any Short over one minute that has an active copyright claim. Each part is one unbroken piece of the song.
- Captions: only the song name. Full captions need the lyrics from the owner.

Order: `tools/make_shots.py`, `tools/song_mix.py`, `tools/render_all.sh`, `tools/render_job.mjs <job> --assemble`, `tools/split_parts.sh <job> 48.1667`.
