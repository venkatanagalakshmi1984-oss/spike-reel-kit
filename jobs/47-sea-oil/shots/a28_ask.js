// Like, subscribe, bell.
import { Wd, askT, look, rig, sayT, seaW } from './seaoil.js';
export async function build({ dur = 5.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.60
  return askT(stage, dur, [2.92, 3.62, 4.06, 4.54], { fg: (g, t) => look(g, 540, 300, .7, () => seaW(g, t, { rig: 1, riser: 900, hole: 2100 })), items: [sayT('సముద్రం కింద రహస్యాలు రోజూ!', 0, 5.5, 0.60, '#e01b1b')] });
}
