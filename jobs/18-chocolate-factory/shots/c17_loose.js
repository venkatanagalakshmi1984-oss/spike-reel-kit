// Vegaaka pottu vadulavutundi: the roasted bean's shirt becomes loose.
import { Wd, bean, flat, husk, say, show } from './choco.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.7], items: [{ o: bean(1.9, 'smug', '#5a2f18'), at: [0, 3.2, .4], mood: [[0, 'calm'], [1.10, 'worry']] }, { o: husk(1.3), at: [-.75, 3.2, .8], mv: [[1.10, 1.70, [-1.35, 3.7, .8], 'out']], rot: .3 }, { o: husk(1.3), at: [.75, 3.0, .8], mv: [[1.10, 1.70, [1.35, 3.5, .8], 'out']], rot: 2.6 }, say('SKIN GETS LOOSE', 0, 5.6, 1.15, '#1f9d4d')] });
}
