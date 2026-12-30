// Godaki kattesukuni: tied to the wall.
import { Wd, bagP, isS, say, show } from './spc.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.4, 8.1], items: [{ o: bagP(2.9, { tie: true, m: 'h' }), at: [0, 3.35, .7] }, say('TIED TO THE WALL!', 0, 5.65, 0.17, '#e01b1b')], shake: [0.97] });
}
