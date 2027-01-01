// When we stand in a bus, we do the same.
import { Wd, art, busIn, sayT } from './statue.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27
  return art(stage, dur, { fg: (g, t) => busIn(g, t, Math.sin(t * 5) * .03, .7), items: [sayT('బస్సులో మనం కూడా!', 0, 5.5, 0.27, '#2f7fd0')] });
}
