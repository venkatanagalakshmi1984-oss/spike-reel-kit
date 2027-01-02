// Gas can explode!
import { Wd, art, at, boom, cir, ez, fireT, galT, gasT, lamp, pk, sayT, txtT } from './coal.js';
export async function build({ dur = 1.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.47
  return art(stage, dur, { fg: (g, t) => { galT(g, t, { lamp: 0 }); if (t < 0.49) { gasT(g, 330, 850, 1, 'a'); gasT(g, 760, 930, 1.15, 'a'); cir(g, 560, 1060, 26 + 10 * Math.sin(t * 60), '#ffd23c', 8); } fireT(g, 540, 850, 560, ez((t - 0.43) / .22), t); if (t > 0.53) at(g, 540, 850, pk(t, 0.51), () => txtT(g, 'ధడేల్!', 0, 10, 190, INK, 760)); }, items: [sayT('గ్యాస్ పేలొచ్చు!', 0, 5.5, 0.07, '#e01b1b')], shake: [[0.45, .16], [0.77, .1]] });
}
