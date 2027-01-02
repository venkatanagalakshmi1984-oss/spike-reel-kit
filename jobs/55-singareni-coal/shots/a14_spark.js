// One small spark, and it explodes!
import { Wd, art, at, boom, ez, fireT, galT, gasT, lamp, lerp, line, pk, sayT, txtT } from './coal.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.17 boom 1.47
  return art(stage, dur, { fg: (g, t) => { galT(g, t, { lamp: 0 }); const b = t > 1.43; if (!b) { gasT(g, 660, 840, 1.5, t > 0.87 ? 'o' : 'j'); const X = lerp(-60, 300, ez((t - 0.07) / .6)); line(g, [[X - 130, 1120], [X, 980]], INK, 34); line(g, [[X - 130, 1120], [X, 980]], '#d9a35c', 17); fireT(g, X + 12, 940, 74 * (1 + .1 * Math.sin(t * 30)), 1, t); } fireT(g, 560, 850, 620, ez((t - 1.41) / .22), t); if (b) at(g, 540, 850, pk(t, 1.51), () => txtT(g, 'ధడేల్!', 0, 10, 200, INK, 780)); }, items: [sayT('చిన్న నిప్పు చాలు!', 0, 5.5, 0.13, '#c2410c', { hide: 1.37 }), sayT('పేలిపోతుంది!', 0, 5.5, 1.41, '#e01b1b')], shake: [[1.45, .16], [1.72, .1]] });
}
