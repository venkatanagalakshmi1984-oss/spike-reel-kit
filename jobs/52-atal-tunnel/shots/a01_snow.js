// Through the inside of a snow mountain, a nine kilometre road!
import { Wd, arrT, art, boom, carT, ez, lerp, mountT, pk, sayT, snowT, tagT } from './atal.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.30 boom 1.50
  return art(stage, dur, { bg: g => mountT(g), fg: (g, t) => { carT(g, lerp(-100, 900, t / 3.2), 1146, .46, '#e63946', null, t); snowT(g, t); const k = ez((t - 1.30) / .6); arrT(g, 540, 940, 540 - 430 * k - 1, 940, '#ffd23c', 30); arrT(g, 540, 940, 540 + 430 * k + 1, 940, '#ffd23c', 30); tagT(g, '9 కి.మీ', 540, 840, null, null, '#e01b1b', pk(t, 1.50), 92); }, items: [sayT('మంచు కొండ లోపల రోడ్డు!', 0, 5.5, 0.10, '#e01b1b')] });
}
