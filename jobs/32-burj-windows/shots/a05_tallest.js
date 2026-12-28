// Prapanchamlone ettaina building enimidi vandala meterlaki paigaa: the tallest building in the world, over 800 metres.
import { Wd, bldP, clamp01, counter, say, show, skyS, towP } from './burjw.js';
export async function build({ dur = 4.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(1.45, .65, '#14181c', '#8dff6a');
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.8, 8.7], items: [{ o: bldP(.8, 1.5), at: [-1.35, 1.55, .4], pop: 0.17 }, { o: bldP(.8, 2.1, '#e8b46a'), at: [1.35, 1.85, .4], pop: 0.37 }, { o: towP(1.8, 4.6, 'smug'), at: [0, 3.0, .6], grow: [0.27, 1.17, .5, 1] }, { o: C, at: [1.0, 4.5, .9], pop: 2.32 }, say('TALLEST IN THE WORLD', 0, 5.85, 0.92, '#e01b1b', { hide: 2.32, z: 1.6 }), say('MORE THAN 800 m!', 0, 5.85, 2.36, '#1c1612', { z: 1.6 })], f: t => C.userData.set(Math.round(800 * clamp01((t - 2.37) / .9)) + ' m+') });
}
