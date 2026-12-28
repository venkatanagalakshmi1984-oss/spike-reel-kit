// Vimaanam ettu vegam daari annee raasukuntundi: it writes down height, speed, path, everything.
import { Wd, jetP, logP, say, show, skyS } from './bbox.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const L = logP(2.7);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.5], items: [{ o: L, at: [0, 2.8, .5] }, { o: jetP(1.4, 'none'), at: [-1.5, 5.75, .7], mv: [[0.03, 2.63, [1.5, 5.85, .7], 'lin']], hide: 2.73 }, say('WRITES EVERYTHING!', 0, 5.75, 2.77, '#e01b1b')], shake: [2.83], f: t => L.userData.n((t > 0.63) + (t > 1.37) + (t > 2.15)) });
}
