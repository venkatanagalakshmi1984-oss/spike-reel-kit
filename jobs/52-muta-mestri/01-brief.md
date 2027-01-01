# Muta Mestri: vegetable market song reel (29.5 s)

- Song: a sound picked by the owner in the YouTube app ("Mutamestri Telugu Movie | Ee Petaku N...", Shemaroo Telugu), sent as a screen recording. The sound is not in this repository.
- Part used: the whole unbroken preview, 1.113 s to 30.65 s of the recording. The preview always starts at the same place of the sound, so a Short made with that sound at its default start should match. Save as `audio/vo.wav` (stereo), then run `python3 tools/song_mix.py jobs/52-muta-mestri`.
- 100.3 beats a minute; the first beat is at 0.00 s and every cut is on a beat.
- Story: a market foreman and his crew dance with vegetables that have faces; the gourd shows off, the bitter gourd turns sweet with jaggery, prices jump, the idle man feasts, the worker loses his roti to a crow, the foreman shares his tiffin. The foreman is a made-up character, not the film's actor.
- Delivered twice: with the song, and without any sound.

Order: `tools/make_shots.py`, `tools/song_mix.py`, `tools/render_all.sh`, `tools/render_job.mjs <job> --assemble`.
