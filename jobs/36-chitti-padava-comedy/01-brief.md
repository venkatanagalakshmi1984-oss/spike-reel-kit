# Chitti Padava, comedy cut: 90 s cartoon, 16:9, no speech

The same single story as job 35, played for laughs. Original characters, drawn and scored by code.
The child has a wonderful time throughout; the grown-ups panic, and the cat takes every knock.

1. One drop of water lands on the sleeping cat: it ends up hanging from the lantern (running joke, three times).
2. The wind carries the mother mouse off by her umbrella. The child waves bye-bye and floats away.
3. She runs after the boat, straight into a palm tree. She shouts at the cat, then pulls its whisker.
4. The cat eats her; she opens its mouth from inside and explains. The cat first thinks she means a fish.
5. "I will save the child!" One drop: lantern again. It returns with a cooking-pot helmet, swim ring and umbrella, and has to be kicked out.
6. Chase: it shows off and hits the "Jagratta!" (careful) board. They reach the child, who only gives a high five.
7. Waterfall, branch, rescue. The umbrella saves the falling cat, then turns inside out.
8. The cat "drowns" in the pool until the child walks over: the water is ankle deep.
9. Night. The child brings a bigger boat: "Malli!" (again!). Both grown-ups faint. One more drop: lantern, both of them.

Render: `python3 audio.py music.wav`; `node render.cjs part i n part_i.mp4` for i = 0..n-1; join with `-c:v copy` and add the
sound with loudnorm plus a limiter. Stills: `node render.cjs sheet out.jpg 5.5,30.8,43.2`.
