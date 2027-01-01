// Step two: a cage with thousands of tons of steel around them.
import { Wd, art, boom, ez, landT, pk, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 4.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.30 rush 2.30 boom 4.10
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const k = ez((t - 1.60) / 2.3); statT(g, 540, 1190, .88, { core: 1, cage: k > .01 ? k : 0, full: 0 }); tagT(g, 'స్టీల్', 870, 760, 690, 760, '#2f7fd0', pk(t, 2.90), 70); }, items: [sayT('2. స్టీల్ పంజరం', 0, 5.5, 0.30, '#e01b1b', { hide: 2.10 }), sayT('వేల టన్నుల స్టీల్!', 0, 5.5, 2.14, '#2f7fd0')], shake: [4.10] });
}
