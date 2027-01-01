// It is still below the ground at the bottom of the sea!
import { Wd, arrT, art, ez, look, pk, railT, sayT, seaW, tagT } from './utrain.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.63 whoosh 1.93 ding 2.73
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 1.83) / .6); look(g, 540, 800, 1, () => { seaW(g, t, { tun: 1 }); railT(g, 380 + t * 60, 1200, .78, { n: 3, m: 'h' }); }, 800); tagT(g, 'సముద్రం అడుగు', 290, 610, 290, 770, '#2f7fd0', pk(t, 0.48), 58); arrT(g, 820, 770, 820, 990, '#e01b1b', 44, k); tagT(g, '40 మీ కింద', 800, 680, null, null, '#fff', pk(t, 2.03), 58); }, items: [sayT('నేలకి ఇంకా కింద!', 0, 5.5, 1.93, '#1f9d4d')] });
}
