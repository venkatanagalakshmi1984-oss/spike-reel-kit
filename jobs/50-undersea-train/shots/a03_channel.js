// This is the Channel Tunnel between England and France.
import { Wd, art, ez, flagsT, landsU, pk, sayT, tagT, tubeU } from './utrain.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77 pop 1.37 rush 2.37
  return art(stage, dur, { fg: (g, t) => { landsU(g, t); const k = ez((t - 2.17) / 1); if (k > 0) { g.save(); g.beginPath(); g.rect(0, 0, 1080 * k, 1920); g.clip(); tubeU(g); g.restore(); } flagsT(g, 235, 572, .88 * pk(t, 0.77), 'uk'); flagsT(g, 850, 572, .88 * pk(t, 1.35), 'fr'); tagT(g, 'ఇంగ్లాండ్', 240, 390, null, null, '#fff', pk(t, 0.87), 56); tagT(g, 'ఫ్రాన్స్', 840, 390, null, null, '#fff', pk(t, 1.42), 56); }, items: [sayT('ఛానల్ టన్నెల్', 0, 5.5, 2.37, '#2f7fd0')] });
}
