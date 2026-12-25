// Nijam kaadu: a huge FALSE stamp.
import { Wd, flat, say, show } from './sprink.js';
export async function build({ dur = 0.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd0c4', '#ff6b5c'], cam: [3.1, 9.4, 8.6], items: [Object.assign(say('FALSE!', 0, 3.6, 0.03, '#e01b1b', { w: 3.4 }), { sway: [.06, 12] })], shake: [[0.08, .1]] });
}
