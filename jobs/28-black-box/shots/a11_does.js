// Adi em chestundi: what does it do.
import { Wd, bbP, cloudy, flat, say, show } from './bbox.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.4, 8.7], items: [{ o: bbP(3.1, 'smug'), at: [0, 2.7, .5] }, { o: cloudy('?', 1.7), at: [.6, 4.4, .6], pop: 0.40 }, say('WHAT DOES IT DO?', 0, 5.75, 0.36, '#8338ec')] });
}
