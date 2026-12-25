// Modati secret baruvantaa kinda: secret one; a big weight drops to the bottom.
import { Wd, faced, flat, say, show, weight } from './cruise.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.0, 9.8, 9], items: [say('SECRET 1', 0, 5.6, 0.13, '#e01b1b'), { o: faced(weight(2.6, ''), 'happy', 1.3, 0, -.45), at: [0, 8, .4], mv: [[1.23, 1.63, [0, 2.6, .4], 'in']] }, say('WEIGHT BELOW', 0, 4.6, 1.78, '#ffffff', { w: 3 })], shake: [[1.63, .13]] });
}
