// Like, subscribe, bell.
import { Wd, askT, lerp, look, railT, sayT, seaW } from './utrain.js';
export async function build({ dur = 5.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77
  return askT(stage, dur, [3.23, 3.93, 4.43, 4.85], { fg: (g, t) => look(g, 540, 800, 1, () => { seaW(g, t, { tun: 1 }); railT(g, lerp(-400, 1900, t / 6), 1200, .78, { n: 3, m: 'h' }); }, 800), items: [sayT('సముద్రం కింద రహస్యాలు రోజూ!', 0, 5.5, 0.77, '#e01b1b')] });
}
