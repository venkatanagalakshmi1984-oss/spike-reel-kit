// Talupu meeda chinna chinna randhraala jalleda choosaaraa: the door has a net of tiny holes.
import { Wd, flat, meshP, micro, pop, say, show } from './micro.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfd8e2', '#6f8296'], cam: [3.0, 9.8, 8.6], items: [{ o: micro(3.2, 'happy', true), at: [0, 3.0, .3], hide: 1.53 }, { o: meshP(3.5), at: [0, 3.1, .5], pop: 1.53 }, say('LOOK AT THE DOOR', 0, 5.75, 0.23, '#2f7fd0', { hide: 1.63 }), say('TINY HOLES', 0, 5.75, 1.67, '#e01b1b')] });
}
