// Adi graphite: it is graphite.
import { Wd, flat, graphP, say, show } from './pencil.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.4, 8.4], items: [{ o: graphP(2.8, 'smug'), at: [0, 3.0, .5], pop: 0.22 }, say('GRAPHITE!', 0, 5.6, 0.59, '#1c1612')], shake: [0.62] });
}
