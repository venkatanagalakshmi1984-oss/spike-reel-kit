// A train goes from under the sea!
import { Wd, art, boom, lerp, look, railT, sayT, seaW } from './utrain.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.30 boom 2.30
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 800, 1, () => { seaW(g, t, { tun: 1 }); railT(g, lerp(-500, 900, t / 3.3), 1200, .78, { n: 3, m: 'h' }); }, 800); }, items: [sayT('సముద్రం కింద రైలు!', 0, 5.5, 0.08, '#e01b1b', { hide: 2.24 }), sayT('నిజంగానే!', 0, 5.5, 2.28, '#8338ec')], shake: [2.30] });
}
