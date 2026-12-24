> Reference for the agent. The step-by-step flow is in AGENTS.md; where the two differ, AGENTS.md wins (it uses tools/*.mjs and tools/*.py, and edit.json per job).

# "Spike Effect" style: guide + pipeline

Source studied: the short "The Spike Effect" (720p, 60 s), frame by frame.
(9:16, 720x1280 download, 30 fps, 60.17 s, 1805 frames, AAC stereo, -17.4 LUFS integrated, LRA 1.5 LU).
Every frame was reviewed on 31 contact sheets at 10 fps, plus a per-frame difference scan of all 1805
frames (no hidden flash frames; the only spikes are the hard cuts listed below). Working files:
the analysis (contact sheets, key stills, transcript, spectrogram).

Give me any topic and I run the pipeline at the bottom (Three.js, code only). Everything in this guide is the target, not a suggestion.

---

## 1. The format in one line

(Reference is 60 s English; our default is the **30-40 s Telugu cut in section 2b**.)
A 60-second **animated fable that explains one counter-intuitive idea**: a nameless town, one
protagonist with a job, two failed fixes, one absurd fix, public outrage, a sign/number that proves it
worked, then the named mechanism, then 3 rapid real-life proofs, ending on a funny concrete image.
Shown with **2D stickman cutouts living inside a lit, textured, stylised-realistic 3D city**, with a
camera that never stops moving and one or two words of caption on screen at a time.

## 2. Script and hook (replicate beat for beat)

Reference VO, 165 words in 60 s (~2.9 words/s, ~175 wpm, no pauses longer than ~0.3 s except one
dramatic beat before the dialogue):

| # | Time | Beat | What the reference does | Template |
|---|------|------|-------------------------|----------|
| 1 | 0.0-3.7 | **Hook: absurd conditional stated as fact** | "If every car had a spike on the steering wheel, fewer people would die." | "If [absurd, dangerous-sounding change], [good outcome] would [happen]." One sentence, under 4 s, no intro, no "today we'll". |
| 2 | 3.9-8.8 | **Story world** | "You see, this city has the worst drivers in the country, and their traffic chief had tried everything." | "You see, this [place] has the worst [problem] in the [world], and their [role] had tried everything." |
| 3 | 9.0-12.5 | **Failed fix 1** | Seatbelts... "and somehow, the crashes didn't budge." | Obvious sensible fix, result unchanged. |
| 4 | 12.6-17.9 | **Failed fix 2** | Better brakes... "crashed just as much as before." | A second, more expensive sensible fix, still unchanged. Rule of two, not three. |
| 5 | 18.1-25.8 | **The absurd fix, told vividly** | "So one night, he goes through the city, car by car, and bolts a long steel spike to the middle of every steering wheel, pointing right at the driver's chest." | "So one night..." present tense, concrete physical details, sensory verbs. Longest sentence of the video. |
| 6 | 25.9-30.0 | **Backlash + one-line comeback** | Crowd outside office. Character voice: "Are you insane?" Protagonist, calm: "Give it a month." | One angry quote from a side character (different voice), one deadpan 4-word reply from the hero. |
| 7 | 30.1-39.9 | **Proof device (counter / sign / number)** | Sign "Days since last crash" said 0 for 20 years; "Now, it starts ticking up. One, then two, then thirty." Crowd flips to cheering. | A visible counter or scoreboard that was stuck, then moves. Count it out loud in 3 steps with an accelerating jump. |
| 8 | 40.1-44.5 | **Name the mechanism (the lesson)** | "You see, every safety feature makes you feel a little safer. So, you drive a little worse." | Second "You see," then the principle in two short parallel sentences. |
| 9 | 44.7-48.9 | **Callback to the failed fixes** | Seatbelts made people speed; better brakes made taxis brake later. | Explain why fix 1 and fix 2 failed using the principle. |
| 10 | 49.0-60.0 | **Rapid real-world proof triplet + comic button** | Nobody tailgates. People stop at yellow like it's red. The guy who texted for 10 years drives with both hands at 10 and 2 "and his seat pushed all the way back." | Three quick consequences, last one is a specific person with a funny physical detail. **No CTA, no outro**: the last word ends the video so the loop restarts on the hook. |

Voice and wording rules
- Second person and casual connectors: "You see," (used twice as section turns), "So," "And somehow," "Now,".
- Every clause is something you can draw. No abstract sentence without a visual noun in it.
- Numbers are concrete and spoken (20 years, ten and two, thirty).
- The town and hero are never named in VO; names live on props (reference: "Bumperton Department of Traffic Safety").
- Title = "The [X] Effect" (the named principle). The real economics term is never said; the story teaches it.
- Any language works with the same structure. Captions follow whatever is spoken, in English letters.

## 2b. Short cut example: 30-40 s Telugu

Same story engine, squeezed to 8 beats. Telugu TTS runs about 2.2 words/s, so **75-85 Telugu words = ~35 s**.

| # | Time | Beat | Rule |
|---|------|------|------|
| 1 | 0-3 s | Hook | Absurd "if X, then good thing" stated as fact. Under 12 words. |
| 2 | 3-6 s | World | "చూడండి, ..." the place has the worst [problem]. One sentence. |
| 3 | 6-11 s | Two failed fixes | One short sentence each, then "అయినా ... తగ్గలేదు." |
| 4 | 11-16 s | Absurd fix | "అందుకే ఒక రాత్రి, ..." one vivid physical sentence. |
| 5 | 16-20 s | Backlash + comeback | Crowd, one angry quote (2nd voice), hero's 3-4 word reply. |
| 6 | 20-25 s | Proof counter | Stuck number moves: "ఒకటి, రెండు, ముప్పై!" |
| 7 | 25-29 s | Principle | The lesson in one parallel sentence. |
| 8 | 29-36 s | Proof + comic button | One or two quick consequences, end on a funny specific person. No CTA. |

**Natural Telugu script rules** (for Cartesia Sonic / Google AI Studio Gemini TTS):
- Spoken, everyday Telugu (వ్యావహారిక), the way a friend explains it on a call. Never bookish/grantha Telugu, never translated-English word order.
- Keep English words Telugu people actually say in English: car, steering, seatbelt, brakes, signal, traffic, accident, phone, office, safety. Write them in Telugu script inside the TTS script (కార్, సీట్‌బెల్ట్) so the voice reads them with a Telugu accent.
- 6-12 words per sentence. Commas where you want a breath, "..." for a dramatic pause before a reveal.
- Numbers as words (ఇరవై ఏళ్ళు, ముప్పై).
- Character lines in quotes, delivered by a second voice.
- I always deliver two versions: **TTS script in Telugu script** (paste into Cartesia / AI Studio) and **Tanglish in English letters** (used for the 1-2 word captions, per channel rule: no Telugu script on screen).
- AI Studio style prompt to paste above the script: "Read this in natural, conversational Telugu like a friendly storyteller explaining something surprising. Medium-fast pace, playful, clear. Small pause at '...'."

Example (the reference story, 35 s Telugu version):
> ప్రతి కార్ స్టీరింగ్ మధ్యలో ఒక పదునైన స్పైక్ పెడితే... యాక్సిడెంట్స్ తగ్గిపోతాయి. చూడండి, ఈ సిటీలో దేశంలోనే వరస్ట్ డ్రైవర్స్ ఉన్నారు. ట్రాఫిక్ చీఫ్ అందరికీ సీట్‌బెల్ట్స్ పెట్టించాడు. టాక్సీలకి కొత్త బ్రేక్స్ వేయించాడు. అయినా యాక్సిడెంట్స్ ఒక్కటి కూడా తగ్గలేదు. అందుకే ఒక రాత్రి, ప్రతి కార్ స్టీరింగ్ మీద, డ్రైవర్ ఛాతీ వైపు చూస్తూ, ఒక పొడవాటి స్టీల్ స్పైక్ బిగించేశాడు. పొద్దున్నే ఆఫీస్ ముందు జనం. "నీకేమైనా పిచ్చా?" ఆయన ఒక్కటే అన్నాడు, "ఒక్క నెల ఆగండి." ఇరవై ఏళ్ళుగా సున్నా దగ్గర ఆగిపోయిన బోర్డ్... ఒకటి, రెండు, ముప్పై! సేఫ్టీ ఎంత పెరిగితే, మనం అంత రిలాక్స్ అయిపోయి, అంత రాష్‌గా డ్రైవ్ చేస్తాం. కానీ ఛాతీ ముందు స్పైక్ ఉంటే? ఎల్లో సిగ్నల్‌కి కూడా ఆగిపోతారు. పదేళ్ళుగా ఫోన్ చూస్తూ డ్రైవ్ చేసినోడు, ఇప్పుడు రెండు చేతులతో స్టీరింగ్ పట్టుకుని, సీట్ వెనక్కి జరిపి కూర్చుంటున్నాడు.

Shot count for 35 s: ~18-20 shots (still one new picture every ~1.8 s).

## 3. Shot grammar and pacing

- **~33 shots in 60 s = one new picture every ~1.8 s**, always on a phrase boundary. A sentence usually gets 2-3 shots.
- **Literal illustration**: the image shows exactly the noun being said at that moment ("every car" = two cars; "spike" = spike; "tried everything" = a pile of STOP signs and a hand-painted PLEASE sign; "brakes" = stack of red brake discs; "one night" = night).
- **Camera never still.** Moves used: slow push-in on a face (most common), lateral dolly past a character, crane up from street to aerial, top-down drone drift, fly-through (through a car window from outside to inside; out of a window up a facade to a sign), quick orbit around a car, push into a prop close-up (steering wheel, phone, traffic light).
- **Transitions** (measured):
  - Hard cuts: 0.90, 2.20, 10.67, 27.00, 27.97, 29.13, 32.30, 55.93 s. Used for punchlines and dialogue.
  - Quick cross-dissolves of 4-6 frames (0.13-0.2 s) at most other joins (12.6, 18.1, 20.2, 24.0, 25.7, 40.4, 43.6, 44.6, 45.4, 49.1, 50.7, 52.2, 53.8 s).
  - Continuous camera "fly" joins instead of cuts in 2 places (3-6 s city reveal, 30-32 s window to sign).
  - No glitches, no zoom-blur, no flashes, no wipes.
- **Shot types**, in rough proportion: car-interior character close-up from the dashboard (30%), street-level medium with character + vehicle (30%), aerial/drone city (15%), prop macro (10%), crowd/building wide (15%).
- Hero location is reused (the teal department building) so the viewer learns the map.

Reference shot list (for timing study):
0.0 two cars on elevated road, push in / 0.9 through window: nervous driver, spike nearly touching chest / 2.2 car pulls away, crane up / 2.7 car crashes into barrier by junkyard billboard "See you soon!" / 4.4 rise over junkyard to aerial / 5.0 top-down street, red car weaving / 6.6 descend to intersection / 7.3 chief among popping STOP signs, PLEASE sign, SEAT BELT CHECKPOINT / 9.3 interior: tough driver buckles up, smug / 10.7 chief by car, car drives off / 12.6 taxi row, chief fitting new brake discs / 16.2 taxis crash behind him, shrug / 18.1 night: chief pulls a wagon of spikes past parked cars / 20.2 steering wheel macro, orange drill bolts chrome spike / 24.0 chief in driver seat at night, sweating / 25.7 morning office, feet up, coffee, startled / 27.0 POV through blinds: huge crowd / 28.0 news reporter + angry old man "Are you insane?" / 29.1 chief on balcony with mug "Give it a month." / 30.4 fly up facade, crowd below, marquee sign / 32.3 sign macro, flip digits spin, stuck on 0, cobwebs / 38.0 flips 1, 2, 30; dove flies off / 39.3 pull back: crowd cheering, "THANK YOU CHIEF" placards / 40.4 driver relaxes, airbag, sunglasses with red glint / 43.6 red car flattens cone / 44.6 smug driver in seatbelt / 45.4 orange car past speed-limit 25 sign, speeds off / 46.4 taxis brake late, tyre smoke / 49.1 taxi driver with spike, sweating / 50.7 drone: taxi keeps a huge gap / 52.2 crosswalk, light turns yellow, taxi stops, old lady crosses / 53.8 phone on dash (5:47) / 55.9 same guy, both hands on wheel, scared / 58.4 exterior side view, seat pushed far back.

## 4. 3D environment: look and lighting

What it is: a **stylised-realistic game-engine city** (Unreal/Unity-style asset kits): clean geometry,
real PBR materials, nothing photoreal-gritty, nothing flat low-poly.
- **Materials**: brick with visible mortar, painted teal stucco/brick, glass curtain-wall towers with
  sky reflections, asphalt with lane paint and manhole covers, concrete pavement tiles, glossy car paint
  with clear-coat highlights, chrome, leather/fabric car interiors with stitching, emissive dashboards.
- **Palette**: saturated teal (#1fb59c-#24c4a8), brick red/orange, taxi yellow (#ffd21a), crimson cars,
  white road paint, sky blue (#6fa6e8 to #cfe3f7). Characters' clothes are the strongest colours.
- **Day light**: one strong warm sun from high side angle (~35-50 deg), crisp long shadows, bright blue
  sky with soft cumulus, skylight fill so shadows stay blue-grey not black, soft ambient occlusion in
  corners, gentle bloom on highlights and chrome, very slight vignette, mild lens flare when facing sun.
- **Night**: deep blue moonlight ambient, warm sodium/LED street lamps with strong bloom halos, lit
  windows, emissive signage; characters pick up warm key on one side, blue on the other.
- **Interiors**: car cabins lit from the windows (sky-blue fill), glowing teal/blue instrument clusters.
- **Props carry the jokes** (text on signs is legible and part of the story): hand-painted "PLEASE",
  "SEAT BELT CHECKPOINT", junkyard billboard "See you soon!", "DAYS SINCE LAST CRASH" marquee with bulbs
  and flip digits, "THANK YOU CHIEF" placards, CH 6 NEWS van and mic.
- Lens: mostly 24-35 mm equivalent, deep focus (little or no depth of field), 30 fps, motion blur light.

## 5. 2D stickman characters

Kit: `characters\kit.js` (SVG generator) + `characters\character-sheet.png`.
- **Head**: big near-circle, warm off-white `#f3efe6`, slight shade at the jaw, thick near-black ink outline `#1c1612`. Head is ~29% of body height.
- **Face**: dot eyes (vertical ovals) or round white eyes with pupils for fear/shock; thick short brows that carry the emotion; tiny mouth line; open red mouth for shouting/shock; sweat drop (light blue) for nervous; sunglasses with red glint for cocky.
- **Hair/hats** are flat colour shapes with ink outline and 1-2 strand lines (side-part brown, bob, grey sides; police cap, flat cap, baseball cap).
- **Body**: bean-shaped torso = the clothing (vest with reflective strips, shirt + tie, jacket with buttons), seatbelt drawn across when seated.
- **Limbs**: single thick ink lines with round ends, solid black ball hands, straight stick legs, no feet.
- **In 3D**: characters are flat cutout cards placed in the scene. They **receive the scene light**
  (warm in sun, blue at night, darker inside cars) and **cast real soft shadows** on the ground and seats.
  They sit in real car seats, behind real steering wheels, lean on real railings.
- **Animation**: limited, snappy: blinks, brow changes, mouth flaps on dialogue, head tilts, pose swaps
  on the beat, a walking bob (legs scissor), small idle sway. Roughly 12 drawings per second, while the
  3D camera moves at full 30 fps. Emotion changes are instant swaps, not tweens.
- Crowds: 20-60 varied characters (different hats, hair, shirt colours, placards), some facing away.

## 6. Captions

- Font: **Montserrat 900** (Google Font; closest match to the reference's heavy geometric sans).
- White fill, ~9 px black stroke (at 1080 wide), 0 5 px hard drop shadow at 55% black. No box. No italics.
- **1-2 words at a time** (max ~14 characters), word-synced, punctuation kept ("wheel," "die.").
- Position: centred horizontally, about **70% down** the frame (y ~ 1340 of 1920), which sits below faces and above the Instagram/Shorts bottom UI.
- Size ~92 px at 1080 wide. No pop/scale animation: hard swap on each word.
- Dialogue lines show the full short line at once ("Are you insane?", "Give it a month.").

## 7. Sound

- Narrator: one clear, warm, slightly playful male voice, close-mic, compressed, -17 LUFS-ish integrated, very even (LRA 1.5).
- Side characters get their own voice for their one line.
- Continuous light music bed (quirky/curious), low under VO the whole way.
- SFX on every physical action: car pass-bys and whooshes on camera moves, crash/crunch, drill whirr, sign-flip clacks, crowd murmur and cheer, brake squeal, airbag pop, phone tap.

## 8. Production pipeline (any new topic)

1. **Topic to fable** (me): pick the counter-intuitive principle, invent the town + protagonist + two failed fixes + absurd fix + proof counter + 3 proofs. Write VO to the 30-40 s Telugu beat table (2b), 75-85 Telugu words (or the 60 s table, 150-170 words, if asked), then a shot list with one image per phrase.
2. **Voice**: the user generates the VO in Cartesia or Google AI Studio from the voice script and drops the audio in the chat. Character lines get a second voice.
3. **Timing**: transcribe the VO with word timestamps (faster-whisper, language te), match it to the known script, and lock captions (Tanglish, 1-2 words) and shot cuts to phrase boundaries.
4. **3D scenes: Three.js, code only** (no Blender, no downloaded assets). Engine in `engine\`:
   - `lib\tex.js`: every texture is drawn in code (brick with mortar, painted/stone facades with window bays, blinds and lit-window emissive maps, shopfronts, striped awnings, curtain-wall glass, asphalt with lane paint, crosswalks, pavement tiles, roofs, signs, clouds).
   - `lib\world.js`: stage (ACES tone mapping, Sky shader, sun with 4K soft shadows, hemisphere fill, GTAO ambient occlusion, bloom, saturation + vignette grade, MSAA), day/night presets, city grid + building generator (water towers, AC units, cornices, lettering), street lamps, traffic lights, STOP signs, trees, cars (extruded clear-coat body, glass cabin, wheels, emissive lights, taxi variant), camera paths, and stickman cards.
   - `shots\<name>.js`: one file per shot: builds the set, places characters, defines camera keys, caption timings and per-frame animation.
   - Stickman cards: `characters\kit.js` SVG drawn to a texture on a plane, alpha-cut, self-lit 32% plus real scene light, casts real shadows (custom depth material), yaw-billboards to camera. Expressions/poses are texture swaps on 12 fps steps.
5. **Render**: `node engine\render.mjs <shot>` starts a local server, drives the installed Edge (headless, GPU) frame by frame at 30 fps and pipes to ffmpeg (1080x1920 H.264). `--stills 0,2.5` for quick checks.
6. Shots are rendered separately and joined in assembly.
7. **Assemble**: shots + 4-6 frame dissolves / hard cuts per the grammar, captions (Montserrat 900 spec), music bed + SFX, mix to about -14 LUFS for Shorts/Reels.
8. **Deliver**: final MP4, Premiere timeline (FCP7 XML), phone preview under 30 MB.

## 8b. Job folder = the subscriber workflow pack

Every video gets `jobs\<NN-topic>\` with each step saved, so the whole workflow can be shown to an audience:
- `01-brief.md`: the topic as given, the principle chosen, the story (town, hero, 2 failed fixes, absurd fix, proof counter).
- `02-script-telugu.txt`: TTS script in Telugu script.
- `03-script-tanglish.txt`: same lines in English letters (captions).
- `04-voice-prompt.txt`: the exact style prompt + settings used in Cartesia / AI Studio.
- `05-shotlist.md`: shot by shot: time, line, picture, camera move, characters + expressions.
- `06-shots\*.js`: the Three.js code for each shot (renders with `node engine\render.mjs`).
- `07-prompts-used.md`: the prompts the user sent, in order, for a "how I made this" guide.
- final MP4, phone preview, Premiere XML.

## 8c. Glitch prevention (learned on test01)

- Overlapping buildings flicker through each other (z-fighting). Every building claims a footprint (`claim()`); the generator never places two in the same space, side rows skip the corners, and each facade gets a small random setback.
- Flat layers on the ground or walls (roads, crossings, shopfronts, lettering) sit a few cm above the surface with polygon offset; camera near plane 0.4 m.
- 2D cards are hidden from the ambient-occlusion pre-pass, otherwise a dark rectangle shows around each character.

## 9. Honest limits

- The reference was very likely built in Unreal Engine with paid marketplace city/car packs. With code-only Three.js the models are built from primitives and procedural textures, so cars and props are simpler than the reference's; the target is the same look (lit textured city, sun shadows, bloom, cutout stickmen with real shadows), same camera language, same script engine and captions.
- Only dependency: the `three` npm package (0.187, in `engine\node_modules`). Fonts come from Google Fonts. Renders use the installed Edge; no Chrome download.

