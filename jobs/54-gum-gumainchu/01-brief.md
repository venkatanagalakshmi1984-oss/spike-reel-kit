# Gum Gumainchu: a winter village gets ready for Sankranti (59.7 s)

- Song: a sound picked by the owner in the YouTube app ("Gum Gumainchu", Mano, Chitra; the cover shows the film "Kodama Simham"), sent as a screen recording. The sound is not in this repository.
- Part used: 0.68 s to 60.4 s of the recording, unbroken. The recording is 63 s; the video stays under one minute because YouTube blocks a longer Short with a copyright claim. Save as `audio/vo.wav` (stereo), then run `python3 tools/song_mix.py jobs/54-gum-gumainchu`.
- 104.6 beats a minute; the first beat is at 0.20 s and every cut is on a bar (2.294 s).
- Story: rooster and rangoli at dawn, a swing, hot payasam, the Bhogi fire, the cold as a small ghost that runs away, jasmine, kites, the decorated ox, a doll wedding, a slingshot and a mango, the smell of sweets, the feast, a broken cot, lamps, one blanket for the whole family, a family photo. The couple is the one from job 51. Family friendly: the song's romantic lines are shown as festival fun.
- Delivered twice: with the song, and without any sound.

Order: `tools/make_shots.py`, `tools/song_mix.py`, `tools/render_all.sh`, `tools/render_job.mjs <job> --assemble`.
