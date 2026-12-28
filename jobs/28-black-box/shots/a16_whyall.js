// Enduku idantaa: why all this.
import { Wd, flat, say, show } from './bbox.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [2.9, 9.4, 8.6], who: [['babai', 0, 3.2, 'dot worried flat THINK', { z: 1.2 }]], items: [say('WHY ALL THIS?', 0, 5.6, 0.23, '#8338ec')] });
}
