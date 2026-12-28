// Buggalu lopaliki potaayi kadaa ade idi: the cheeks go in, and this is the same.
import { Wd, arrow2, cheekF, flat, say, show } from './pump.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.5, 8.4], items: [{ o: cheekF(3.0), at: [0, 2.7, .5], jit: .012 }, { o: arrow2(.8, '#e01b1b'), at: [-1.35, 2.4, .9], pop: 0.37, bob: [.06, 12] }, { o: arrow2(.8, '#e01b1b'), at: [1.35, 2.4, .9], rot: Math.PI, pop: 0.37, bob: [.06, 12] }, say('CHEEKS GO IN', 0, 5.7, 0.50, '#8338ec', { hide: 1.77 }), say('SAME THING!', 0, 5.7, 1.84, '#e01b1b')], shake: [1.87] });
}
