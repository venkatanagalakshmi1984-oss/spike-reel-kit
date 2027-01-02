# Making the videos (5 a day, with the owner's own voice)

**Changed on 25 December 2026 at the owner's request:** the owner records the voice for every video, and we make up to 5 videos a day.
Two parts:
- **A. Scripts (daily scheduled run).** Keep 5 scripts ready. If scripts are still waiting for a recording, write no new ones: remind the owner which
  ones are waiting. When all have a recording, do steps 1 and 2 for the next 5 topics, put them in `scripts-to-record.html` (big letters, one part per video),
  commit, push and send that file. No voice tool is used.
- **B. Videos (when recordings arrive in the chat).** For each recording do steps 3 to 13. The owner's recording is `vo_raw`; keep the owner's words:
  if they said something differently, change the script and captions to match the recording. Never change speech speed. If a recording is unclear or a
  line is missing, ask for that one again and go on with the others.

Length: the owner speaks about 14 characters a second (earlier recordings), so a 90 s script is **1,280 to 1,340 characters**, not 1,450.
The Charan voice (`tools/make_voice.py`) is used only if the owner asks for it again.

**Every video is about 90 seconds long (88 to 92 s). The owner asked for this.** Copy the length and pace of
`jobs/08-3d-printed-house-90s/` (40 scenes) and the style of `jobs/06-dubai/`, which the owner liked. They did not like the island video (`jobs/05`) or the flat
voice of the cooker video (`jobs/04`). What Dubai does well: a story from start to finish, a new joke in every scene,
characters with feelings (even the sun and the concrete), short scenes (about 2.2 s each), and Taatayya getting it wrong at the end.
About 90 s, 15 to 17 lines, about 40 scenes.

## New default style: "kaani / andhuke" (the owner asked for it on 2 January 2027)
The owner sent a reference reel and asked that every topic be given with that concept. **Read `docs/KAANI-ANDHUKE-STYLE.md` before any new script or picture.**
Round 3D people instead of flat cards, one place from start to finish, problem ("కానీ") then the part that fixes it ("అందుకే") five times, told like a story, 60 to 75 s.
Where it differs from the notes below (length, like/subscribe line, first line, caption style), the new file wins. Jobs 55 to 59 were written before it: ask the owner before rewriting them.

## Clearer videos (since 30 December 2026, the owner asked for more views, more subscribers and easier explanations)
- **Topics:** big constructions and hidden things under the ground or the sea do best on this channel. Small machines and gadgets do worst. Pick topics from the first group.
- **First line:** a strong question about the topic itself, with a surprising fact. Never start with a family story: viewers leave before the question comes.
- **Bad first, then good (the owner's idea, 2 January 2027, from job 55 on):** lines 1 to 3 show the danger, the loss or the failure (a real event when there is one, never an invented one). Line 4 turns it round with "కానీ". Then every step is a problem and its answer, and the end is hopeful. No joke next to deaths. The first 20 seconds decide whether people stay, so the first pictures must show the danger itself.
- **Explaining:** go step by step ("మొదటి పని, రెండో పని"), and say *why* each step is needed. Compare with something from daily life. Two or three short jokes in the whole video, not one in every scene.
- **Like, subscribe, bell:** one short line about three quarters in, with a reason, before the last answer. Not at the very end: viewers leave as soon as it starts.
- **Last line:** a question to answer in the comments.
- **Signs on the picture:** in Telugu letters (Noto Sans Telugu 800 from Google Fonts works in the renderer), few words, and arrows and labels on the parts being explained.
- **Picture kit for this style:** `shared/te.js` (signs, labels with pointers, soil and rock, arrows, ask scene). Jobs 45 to 49 are the models: each has one picture file of its own plus `shots.txt`. Signs at y 5.5, important things between y 290 and 1230, labels between x 100 and 980.
These rules replace the older style notes above and the "like, subscribe, bell at the end" note in step 2.

## Rules
- Charan voice, only when the owner asks for it: free plan only, 20,000 characters a month, at most 2 requests at a time, one voice take per video. Never pay.
  A 90 s video uses about 1,450, so the free plan covers about 13 videos a month.
  Never use a computer voice in place of a missing recording.
- YouTube uploads are always **Private**. Only the channel owner makes a video public.
- Never skip a check, never report a check that did not run. A failed run uploads nothing.
- This repository is public: no keys, no e-mail addresses, no Zapier address in any file.
- Render one video at a time. Speech speed is never changed.

## Setup in a fresh session
```bash
(cd engine && npm ci --no-audit --no-fund); pip install -q numpy onnxruntime
curl -sL -o /tmp/al.onnx https://huggingface.co/deskpai/ctc_forced_aligner/resolve/main/04ac86b67129634da93aea76e0147ef3.onnx   # 1.26 GB
fc-list | grep -i montserrat   # may be empty: the page loads the font from fonts.googleapis.com
```

## Steps
1. Topic: in `TOPICS.md`, first an unticked idea under "The user's own ideas", otherwise the first unticked topic.
   Check the main facts with a web search. Wrong or doubtful facts stay out of the script.
2. Make `jobs/<NN>-<name>/` with `02-script-telugu.txt` (one sentence group per line) and `03-script-captions.txt` (the same
   words in English letters, same lines, 1-2 word chunks split by `|`). End with like, subscribe, bell icon as in Dubai.
3. Voice: save the owner's recording as `jobs/<job>/audio/vo_raw.*`, check its length and loudness. Then `ffmpeg -i vo_raw.wav -ac 1 -ar 44100 -c:a pcm_s16le vo.wav`.
4. Word times: `python3 tools/align_words.py jobs/<job> /tmp/al.onnx`, look at the least certain words,
   then `python3 tools/tighten_voice.py jobs/<job> .34` (shortens silences and updates `words.json`).
5. Scenes: `shared/new_job.sh jobs/<job>` copies the picture libraries. Add one file for the new topic that starts with
   `export * from './kit.js'` (one name per `export` line; look at `jobs/11-automatic-doors/shots/doors.js`), then write `shots.txt` with
   `show(stage, dur, {set, cam, who, items, shake, f})` (explained at the top of `shared/kit.js`; copy the style of jobs 10-14, 33-37 scenes).
   `python3 shared/autosfx.py jobs/<job> <name>-telugu <lib> <bpm> <transpose>` writes `video.json` with the sound effects.
6. Test pictures: `shared/check.sh jobs/<job> A <folder> [scene:time,time ...]` builds everything and makes contact sheets. Look at every one.
   Fix: anything cut off at the edges, captions over a face (caption height = camera look y minus 0.2 x visible height),
   things hidden behind water, soil or signs, things poking through each other. Look again after fixing.
7. Render in the background: `tools/render_all.sh jobs/<job>`, then `node tools/render_job.mjs jobs/<job> --assemble`.
8. Check the final file: 1080x1920, 30 fps, right frame count, loudness -14 to -18 LUFS, no black frames (`blackdetect`),
   and a contact sheet of the whole video.
9. Write `01-brief.md`, `07-prompts-used.md` and `upload.json` (Telugu title with `#shorts`, description with the real facts, tags).
10. Tick the topic in `TOPICS.md`, commit the job to `main` and push.
    **Since 28 December 2026 the owner uploads by hand: send the finished mp4 with its title, description and tags in the chat, and skip
    steps 11 and 12 (Zapier) unless the owner asks for direct uploads again.**
11. Make a small upload copy: `ffmpeg -i <final>.mp4 -c:v libx264 -preset fast -crf 24 -pix_fmt yuv420p -c:a copy -movflags +faststart up.mp4`
    (about 25 MB, looks the same). Put it on the branch `latest-video` as one fresh commit (force push). **Keep every mp4 there that is not
    on YouTube yet** (Zapier may still be waiting to upload it); drop only those that are. Check that
    `https://raw.githubusercontent.com/<owner>/<repo>/latest-video/<file>.mp4` answers 200 with the full size.
12. Send title, description, tags and that link **once** as JSON (`title`, `description`, `tags`, `video`) to the Zapier address
    given in the scheduled task. Zapier uploads it as Private. An answer with `"status":"success"` means Zapier received it,
    not that YouTube has the video. Never send it twice.
    Zapier's free and trial plans allow 5 YouTube uploads in 24 hours. Refused tries seem to
    count too, so never retry every hour: the workflow waits 25 hours between tries (3 tries). Never send more than 5 in 24 hours.
    YouTube has its own daily limit too, shared with the owner's uploads by hand ("exceeded the number of videos they may upload"): that run
    fails and does not try again. First compare the channel's list with the finished videos, send only those that are missing, and tell the owner the rest.
    A run that says `started` is waiting: do not send it again. If the limit is full, offer the owner a page with download
    links and texts, so they can upload by hand.
13. Finish with a short, plain message to the owner: topic, title, length, what was checked, credits used, anything that failed,
    and "watch it in YouTube Studio, then make it Public if you like it". When 3 or fewer topics are left, ask for the next list.
