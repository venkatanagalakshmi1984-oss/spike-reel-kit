// One mistake, and it is hard to get out!
import { FY, Wd, arrT, art, boom, boulT, clamp01, crossT, dustT, galT, h1, lerp, pk, sayT, tagT, workT } from './coal.js';
export async function build({ dur = 3.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.07 boom 1.37 pop 1.67
  return art(stage, dur, { fg: (g, t) => { galT(g, t, { props: 1 }); tagT(g, 'బయటికి', 850, 720, null, null, '#1f9d4d', 1, 62); arrT(g, 720, 830, 950, 830, '#1f9d4d', 34, 1); for (let i = 0; i < 15; i++) { const a = 0.82 + h1(i) * .3, q = clamp01((t - a) / .35); if (t < a) continue; const r = i < 5 ? 0 : i < 9 ? 1 : i < 12 ? 2 : i < 14 ? 3 : 4, c = [0, 5, 9, 12, 14][r]; boulT(g, 590 + (i - c) * 112 + r * 52, lerp(560, 1112 - r * 104, q * q), .29 + h1(i + 4) * .05); } dustT(g, 780, 1120, (t - 1.17) / .9, 330); workT(g, 250, FY - 4, 470, t > 0.97 ? 's' : 'o', t > 0.97 ? 'down' : 'hold'); crossT(g, 790, 840, 130, pk(t, 1.87)); }, items: [sayT('ఒక్క తప్పు చాలు!', 0, 5.5, 0.13, '#e01b1b', { hide: 1.59 }), sayT('బయటికి రావడం కష్టం!', 0, 5.5, 1.63, '#e01b1b')], shake: [[1.07, .1], [1.37, .07]] });
}
