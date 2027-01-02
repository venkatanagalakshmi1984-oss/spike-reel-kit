# The "kaani / andhuke" style (problem, fix, problem, fix)

The owner sent a reference reel on 2 January 2027 (an old van turned into a tiffin centre, about 47 s of story) and asked:
**whatever topic I give, give it with a concept like this.** This is the default for new videos from that day.
Copy the method, never the reference's own story, names, signs or characters. Working sample: `jobs/example-02-pamban-kaani-andhuke/`.

## 1. The idea
**"You" build one thing. It fails. You add one part. That part causes the next problem.** Five times. At the end the thing is complete,
and the viewer knows why every part is there. Nothing is ever explained: each part is the answer to a problem they just saw.

Before writing, fill in this table for the topic. No table, no script.

| | Kaani (problem, seen in one picture) | Andhuke (the part you add) |
|---|---|---|
| 1 | the first, most obvious failure | part 1 |
| 2 | caused by part 1, or the next thing that goes wrong | part 2 |
| 3-5 | ... the last one is the biggest (night, storm, crowd) | ... the last one makes the whole thing light up or work |

Rules for the table: every problem is true, can be shown without words, and makes somebody in the picture suffer. Check facts with a web search.

## 2. The script
- **Written like a story somebody is telling, in short flowing paragraphs. Never a numbered list of lines** (the owner asked for this on 2 January 2027).
  Past tense, one thing leads to the next ("ఒకరోజు...", "అప్పుడు మీకో ఐడియా వచ్చింది...", "తర్వాత...", "ఒక రాత్రి..."). See the sample's `02-script-telugu.txt`.
- **60 to 75 s, 850 to 1,050 Telugu characters** (owner's voice, about 14 characters a second).
- Line 1: **"మీరు ..."** and the thing being built. The viewer is the hero. No greeting, no question, no family story.
- Most problem sentences start with **"కానీ"**, hold the breath with "...", and end on the shock: "కానీ మొదటి ... వెయ్యగానే... అంతా పొగ!"
- Most fix sentences start with **"అందుకే,"** and name one physical part and one action (కట్ చేసి, బిగించి, వేలాడదీసి).
- After fix 2 or 3, one happy line ("ఇప్పుడు ..."), so the story breathes before the next "కానీ".
- Last three lines: the finished thing, then a share line in a friend's own words ("... వెళ్దాం మామా అనే మీ ఫ్రెండ్‌కి, ఇది పంపండి!"), then one tiny joke.
  No "like, subscribe, bell" line in this style.
- One word per idea. If a line needs a second sentence to be understood, the picture is wrong.

## 3. The pictures
- **One place, one object, from the first second to the last.** Build it once in `shots/set.js` with a switch for every part
  (`P.bridge({ mode, grow, lift, drop })` in the sample). Scenes are only cameras, people and actions on that set.
- About 30 scenes in 65 s: a cut every 1.5 to 2.5 s, always on a phrase. Each line gets one wide picture (what happened) and often one close one (who suffers).
- **The part arrives physically:** it drops, is cut with sparks, grows, is pulled. Never fades in. The camera shakes when it lands.
- **Faces carry it.** Problem = `shock`, `worry`, hands on the head. Fix = `strain`, then `happy`. Round white eyes for the big shocks.
- Same family in every video (`LOOK` in `engine/lib/people.js`): nanna / mestri (the hero, red shirt), chinnu (green shirt), amma (orange saree), tatayya (blue lungi), babai, captain, officer.
- Small life in every scene: gulls, a flag, smoke, somebody cheering at the back.
- Daylight first. If the last problem is darkness, the sun goes down once and the last fix switches the lights on.
- Signs on the object in Telugu, 1 to 3 words, real numbers only ("660 టన్నులు").
- Keep heads above y 1400: the caption sits at y 1450. Nothing important in the outer 60 px.

## 4. Captions and sound
- A whole line at a time, **3 to 5 words, white, the spoken word in gold** (`"lines"` in `edit.json`; with a voice give plain strings and the times come from `words.json`).
- Romanized Telugu, exactly as spoken. Montserrat 800, 62 px.
- Light music, and a sound for every physical thing (`boom` when a part lands, `zap` for cutting, `pop` for signs, `whistle`, `ding` when it works).

## 5. Steps
1. Table (section 1), facts checked, then `02-script-telugu.txt`. **First give the owner only the concept and the script, in the chat, written in Telugu**
   (the owner asked for this on 2 January 2027): the idea in two or three lines, then the full script as a story (keep the table for yourself). The owner records it and sends the audio; the video is made after that. No pictures, no test video,
   no English and no technical notes at this point. Start the pictures only after the owner says the script is fine. Then `03-script-captions.txt`.
2. Recording arrives: word times as in `docs/AUTOMATION.md` steps 3 and 4. Put the caption lines in `edit.json` as `"lines": ["...", "..."]`, same words, same order.
3. `shots/set.js` for the place and the object, then one small file per scene (copy the sample). People and poses: `node engine/render.mjs people --stills 0.3,1.5,2.5` shows them all.
4. Stills of every scene, look at each one, fix, look again. Then `tools/build_audio.py`, `tools/render_all.sh`, `tools/render_job.mjs --assemble`.

**Second model: `jobs/61-singareni-story/`** for anything under the ground: `set.js` is a village with the ground cut open in front, parts that can be dug away (`P.mine({ dig, shaft, face })`),
a roof that sags (`P.roof`), headlamps, darkness, and things with faces (gas, steel supports, coal). No children in dangerous work places.

**Model job: `jobs/60-pamban-story/`** (37 scenes, 72 s). All scenes in one file `shots/scenes.js`, the cut times and sounds in `plan.py`.
Lessons from it: use `makeStage({ aoScale: .5 })` (renders 1.6 times faster, same look; about 25 minutes for 72 s, and 4 more for the join); `"sfxDuck": 7` keeps the voice clear;
look at a strip of 8 frames of every finished scene, because captions over a face and things flying past the lens do not show in one still.

Library: `engine/lib/people.js` (people, faces, poses, `hold` for ropes and tools, `blend` between poses) and `engine/lib/story.js`
(sky, sea, paving, palms, boat, train, gulls, smoke, sparks, Telugu boards). New objects for a topic go into that job's `set.js`; move them to `story.js` when a second job needs them.
