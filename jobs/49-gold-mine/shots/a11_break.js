// Step two: break the rock that has gold and bring it up.
import { Wd, art, at, boom, boomT, boulT, ez, h1, lerp, look, mineW, pk, rock, rr, sayT, tunT, workT } from './mine.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 boom 2.23 boom 2.73 whoosh 3.33
  return art(stage, dur, { fg: (g, t) => { if (t < 3.21) { tunT(g, t); const b = t > 2.23; if (!b) boulT(g, 700, 1060, .85, 'o', 30); else for (let i = 0; i < 9; i++) { const q = ez((t - 2.23) / .5); at(g, 700 + (i - 4) * 62 * q, 1190 - Math.floor(h1(i) * 2) * 70 - Math.sin(q * 3.1) * 110, .22 + h1(i + 3) * .1, () => boulT(g, 0, 0, 1, null, 14), h1(i) * 4); } workT(g, 300, 1226, 520, b ? 'h' : 'a', 'hold'); at(g, 470, 940, 1, () => { rr(g, -40, -36, 170, 72, 14, '#e0592a', INK, 14); rr(g, 130, -14, 110, 28, 5, '#c9d2da', INK, 10); }, .2 + Math.sin(t * 60) * (t > 1.53 && t < 2.83 ? .05 : 0)); if (b) boomT(g, 'ధమ్!', 720, 760, 120, pk(t, 2.23, 3.03)); } else look(g, 470, lerp(1300, -80, ez((t - 3.23) / .8)), 1.1, () => mineW(g, t, { lift: lerp(1420, 40, ez((t - 3.23) / .8)), load: 'rock' })); }, items: [sayT('2. రాయి పగలగొట్టడం', 0, 5.5, 0.33, '#e01b1b', { hide: 3.23 }), sayT('పైకి తెస్తారు', 0, 5.5, 3.27, '#1f9d4d')], shake: [2.28, 2.73] });
}
