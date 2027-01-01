// They need breath too; so air bubbles are sent from below.
import { Wd, art, bacT, cir, curvT, h1, pk, plantB, rr, sayT, tagT, tankT } from './drain.js';
export async function build({ dur = 5.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.80 rush 2.50 pop 3.50
  return art(stage, dur, { bg: g => plantB(g), fg: (g, t) => { const on = t > 2.40; tankT(g, 540, 1160, 880, 460, .84, '#7fa98a', t, () => { if (on) for (let i = 0; i < 46; i++) { const q = (h1(i) + t * (.7 + h1(i + 2) * .5)) % 1; cir(g, 130 + (i % 8) * 117 + Math.sin(t * 6 + i) * 12, 1130 - q * 340, 9 + h1(i + 5) * 13, 'rgba(255,255,255,.75)', 5, '#fff'); } for (let i = 0; i < 5; i++) bacT(g, 200 + i * 170, 960 + Math.sin(t * 3 + i * 2) * 50, 56, on ? 'h' : 'o', ['#7ed957', '#4fd0a8'][i % 2], t + i); }); rr(g, 110, 1112, 860, 26, 10, '#ffd23c', INK, 9); curvT(g, [[1040, 560], [1040, 1124], [970, 1124]], '#ffd23c', 24); tagT(g, 'ఊపిరి కావాలి!', 540, 560, null, null, '#fff', pk(t, 0.90, 2.40), 72); tagT(g, 'గాలి బుడగలు', 540, 570, 540, 860, '#2f7fd0', pk(t, 3.30), 66); }, items: [sayT('వాటికీ ఊపిరి కావాలి!', 0, 5.5, 0.80, '#8338ec', { hide: 3.00 }), sayT('కింద నుంచి గాలి!', 0, 5.5, 3.04, '#2f7fd0')] });
}
