// All the strength is inside.
import { Wd, art, boom, ez, landT, pk, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.43 boom 0.93
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const k = ez((t - 0.33) / .6); statT(g, 540, 1190, .88, { core: k > .02 ? 1 : 0, cage: k > .02 ? 1 : 0, a: 1 - k * .85 }); tagT(g, 'బలం ఇక్కడ', 840, 700, 590, 700, '#e01b1b', pk(t, 0.88), 62); }, items: [sayT('బలం అంతా లోపలే!', 0, 5.5, 0.23, '#8338ec')], shake: [0.93] });
}
