# Vana Vana: a father and his little daughter in the rain (30.3 s)

- Song: a sound picked by the owner in the YouTube app ("Vana Vana", Udit Narayan, Chitra; the cover shows the film "Daddy", Aditya Music), sent as a screen recording. The sound is not in this repository.
- Part used: the whole unbroken preview, 0.70 s to 31.06 s of the recording. Save as `audio/vo.wav` (stereo), then run `python3 tools/song_mix.py jobs/53-vana-vana`. The owner adds the same sound at its default start inside the YouTube app.
- 90 beats a minute; the first beat is at 0.095 s and the cuts are on the beat.
- Story, line by line: rain, honey rain, out on his shoulders, moonlight rain, a cloud squeezed like a sponge, his heart melts, the child's eyes, her milk tooth smile, a garland of lightning, a paper boat in the first stream, soaked, dancing on his feet, one towel for two. The last picture is the window of the first one, so it loops. Made-up characters, not the film's actors.
- Delivered twice: with the song, and without any sound.

Order: `tools/make_shots.py`, `tools/song_mix.py`, `tools/render_all.sh`, `tools/render_job.mjs <job> --assemble`.
