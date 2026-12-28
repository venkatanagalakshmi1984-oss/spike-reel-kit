# Chitti Padava (The Little Boat): 90 s cartoon, 16:9, no speech

One continuous story on one rainy evening, no separate gags. Original characters, drawn and scored by code.

1. A cat that fears water sleeps on its porch. Next door a mouse gives her child a paper boat.
2. A gust takes her umbrella. While she runs after it, the stream carries the child away.
3. She cannot catch the boat, so she wakes the one she fears most: the cat. It is about to eat her, then hears the child cry.
4. The cat is terrified of the rain, but lifts her on its head and leaps out.
5. Chase along the bank to the waterfall. They hang from a branch and save the child. The branch cracks; the cat throws both mice to safety and falls.
6. The mice search the pool. Only the boat floats in... then the cat rises with it on its head.
7. That night all three sleep on the porch. One drop falls on the cat's nose, and it jumps onto the post.

Music: one tune throughout (playful, frightened, heroic, sad, joyful, lullaby).

Render: `python3 audio.py music.wav`; `node render.cjs part i n part_i.mp4` for i = 0..n-1; join, add the sound with
`loudnorm=I=-15:TP=-1.5:LRA=11`. Stills: `node render.cjs sheet out.jpg 1.6,24,54`.
