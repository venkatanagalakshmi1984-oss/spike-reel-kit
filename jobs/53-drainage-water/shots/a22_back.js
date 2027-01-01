// If the pipe is blocked, that water comes back to your own house!
import { MUD, Wd, arrT, art, boom, cir, ell, ez, junkT, pk, sayT, streetT, tagT, wpipeT } from './drain.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.63 rush 1.73 pop 2.23
  return art(stage, dur, { bg: g => streetT(g), fg: (g, t) => { const b = ez((t - 1.03) / .9); wpipeT(g, [[590, 660], [590, 873]], 44, MUD, t, 1, .6); wpipeT(g, [[950, 660], [950, 916]], 44, MUD, t, 1, .6); wpipeT(g, [[-60, 820], [1140, 964]], 96, MUD, -t, b > 0 ? 1.4 : 0, .9); wpipeT(g, [[230, 830], [230, 660]], 44, MUD, t, b > 0 ? 1.6 : 0, .9); for (let i = 0; i < 6; i++) junkT(g, 700 + (i % 3) * 44, 900 + (i % 2) * 34, .62, i, i); if (b > 0) { g.fillStyle = MUD; for (const X of [-1, 1]) for (let i = 0; i < 6; i++) { const q = (i / 6 + t * 1.3) % 1; cir(g, 268 + X * q * 130, 520 - Math.sin(q * 3.1) * 130 + q * 90, 20, MUD, 7); } ell(g, 250, 622, 260 * b, 26, MUD, 9); } tagT(g, 'మూసుకుపోయింది', 680, 1100, 740, 950, '#e01b1b', pk(t, 0.43), 56); arrT(g, 560, 760, 330, 740, '#ffd23c', 36, ez((t - 1.63) / .4)); }, items: [sayT('తిరిగి మీ ఇంటికే!', 0, 5.5, 1.63, '#e01b1b')], shake: [0.68] });
}
