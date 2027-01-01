// One hundred and eighty two metres.
import { Wd, art, at, boom, ez, landT, lerp, line, pk, sayT, statT, txtT } from './statue.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.20 boom 1.20
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { statT(g, 400, 1190, .88); const k = ez((t - 0.10) / 1), y = lerp(1190, 312, k); line(g, [[690, 1190], [690, y]], INK, 30); line(g, [[690, 1190], [690, y]], '#ffd23c', 15); for (const Y of [1190, y]) line(g, [[640, Y], [740, Y]], INK, 20); for (let i = 1; i < 9; i++) if (1190 - i * 98 > y) line(g, [[690, 1190 - i * 98], [726, 1190 - i * 98]], INK, 11); at(g, 880, 740, pk(t, 0.90), () => { txtT(g, String(Math.round(lerp(100, 182, ez((t - 0.60) / .6)))), 0, -50, 170, '#e01b1b'); txtT(g, 'మీటర్లు', 0, 80, 76, INK); }); }, items: [sayT('182 మీటర్లు!', 0, 5.5, 0.70, '#e01b1b')], shake: [1.25] });
}
