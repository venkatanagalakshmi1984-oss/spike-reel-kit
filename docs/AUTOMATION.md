# Making a video without a recording (automatic run)

One finished example to copy: `jobs/04-cooker-whistle/`. Length 40-50 s, about 80 Telugu words (550-650 characters).

1. Pick a topic not yet used in `jobs/`: an everyday thing with a surprising true reason. Check the facts.
2. Write `02-script-telugu.txt` (Telugu script, one sentence group per line) and `03-script-captions.txt` (the same words
   in English letters, same line breaks, 1-2 word chunks split by `|`). End with like, subscribe, bell icon.
3. Voice: `python tools/make_voice.py jobs/<job>/02-script-telugu.txt jobs/<job>/audio/vo_raw.wav --max-chars 750`.
   The user chose Charan in the lively "excited" style (the default). At most 2 requests at a time. Free plan only, 20,000 characters a month. If it stops with an error, stop the run and report it. Never pay.
   Then `ffmpeg -i vo_raw.wav -ac 1 -ar 44100 -c:a pcm_s16le vo.wav`.
4. Word times: `python tools/align_words.py jobs/<job> <model.onnx>`. Look at the least certain words.
   Then `python tools/tighten_voice.py jobs/<job> .34` shortens long silences (never the speech). Topics come from `TOPICS.md`.
5. Scenes: copy `props.js`, `village.js`, `kitchen.js` into `shots/`, add the props the story needs, write `shots.txt` and
   `video.json`, then `python tools/make_shots.py jobs/<job>` and `python tools/build_audio.py jobs/<job>`.
6. Test pictures of every scene: `node engine/render.mjs jobs/<job>/shots/<file> --dur <s> --caps jobs/<job>/captions.json --offset <s> --stills 0.5,1.5`.
   Look at all of them. Fix anything cut off at the edges, captions over faces, objects poking through each other.
7. Render: `node tools/render_job.mjs jobs/<job> --only <file>`, four at a time, then `--assemble`.
8. Check the final: frame count, length, 1080x1920, loudness -14 to -18 LUFS, no black frames, and look at a contact sheet.
9. Write `upload.json` (title, description, tags). Upload is always **private**. Only the channel owner makes a video public.

Set `BROWSER_PATH=/opt/pw-browsers/chromium` in the cloud. Rendering a 47 s video takes about half an hour there.
