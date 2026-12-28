# Laddu Donga (laddu thief): slapstick cat and mouse cartoon

28.4 s, 1920x1080, 30 fps, no speech. Own characters (a calico village cat with a green collar and bell, a purple mouse
with a red kanduva), own story, everything drawn and played by code. No footage, characters or music of any other cartoon.

1. Title. 2. The mouse tiptoes to the laddus while the cat sleeps; the snore bubble pops. 3. Tap tap on the shoulder.
4. Chase, pots fly. 5. The laddu sticks in the hole, the cat hits the wall. 6. Mousetrap on the tail, up through the roof.
7. The cat lands, a pot lands on the cat, the mouse eats the laddu on top.

Build:
- `node render.cjs sheet out.jpg 1.2,4.8,12.5` draws check frames
- `node render.cjs part 0 4 p0.mp4` (parts 0-3 in parallel) draws the film
- `python3 audio.py vo.wav` makes the score and effects (needs numpy, scipy); join with ffmpeg

`toon.js` = the character rig, props and effects. `film.js` = scenes and timing. Font: Chango (Google Fonts).
