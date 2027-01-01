// Water does not burn, so the engine stops.
import { Wd, art, boom, boomT, clamp01, dropT, engT, flatT, pk, sayT } from './fuel.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.13 boom 1.63
  return art(stage, dur, { bg: g => flatT(g, '#dfe6ec', '#7e8d9b', 0), fg: (g, t) => { const w = clamp01((t - 0.13) / .8); engT(g, t < 1.43 ? t : 1.43, 1 - w, w); dropT(g, 540, 790, 62 * w, '#3aa0ea', 'h'); boomT(g, 'టక్!', 830, 1010, 130, pk(t, 1.63)); }, items: [sayT('నీళ్ళు మండవు కదా!', 0, 5.5, 0.09, '#2f7fd0', { hide: 1.19 }), sayT('ఇంజిన్ ఆగిపోతుంది!', 0, 5.5, 1.23, '#e01b1b')], shake: [1.63] });
}
