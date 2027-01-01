// Like, subscribe, bell.
import { Wd, askT, landT, sayT, statT } from './statue.js';
export async function build({ dur = 6.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77
  return askT(stage, dur, [3.40, 4.12, 4.57, 5.10], { bg: g => landT(g), fg: (g, t) => statT(g, 540, 1190, .88), items: [sayT('కట్టడాల రహస్యాలు రోజూ!', 0, 5.5, 0.77, '#e01b1b')] });
}
