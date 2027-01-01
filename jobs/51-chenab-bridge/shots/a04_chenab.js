// This is the Chenab bridge in Jammu and Kashmir.
import { Wd, art, bridgeT, gorgeT, lerp, look, pk, railT, sayT, tagT } from './chenab.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.87 pop 2.27
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { look(g, 540, lerp(760, 700, t / 3), 1 + t * .03, () => { gorgeL(g); function gorgeL(g) { gorgeT(g); bridgeT(g); railT(g, -200 + t * 220, 546, .5, { n: 3, m: 'h' }); } }, 720); tagT(g, 'జమ్మూ కాశ్మీర్', 540, 1000, null, null, '#1f9d4d', pk(t, 0.83), 76); }, items: [sayT('చీనాబ్ వంతెన', 0, 5.5, 2.17, '#e01b1b')] });
}
