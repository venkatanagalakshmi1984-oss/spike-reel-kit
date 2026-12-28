// Telivaina baddhakam ante ide: this is clever laziness.
import { Wd, flat, motorP, pillow, say, show, zzz } from './lift.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.4, 8.4], items: [{ o: motorP(2.8, 'smug'), at: [0, 2.9, .5], sway: [.03, 4] }, { o: pillow(1.3), at: [-1.0, 3.95, .7], rot: .15 }, { o: zzz(.9), at: [1.1, 4.5, .9], pop: 0.33 }, say('SMART AND LAZY!', 0, 5.6, 0.62, '#8338ec')] });
}
