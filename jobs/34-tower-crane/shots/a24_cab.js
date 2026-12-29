// Driver paina chinna gadilo untaadu: the driver sits in a small room on top.
import { Wd, cabP, say, show, skyS } from './crane.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], who: [['engineer', 0, 2.2, 'happy up grin wave', { z: .4, y: 1.95, bob: .04 }]], items: [{ o: cabP(3.3), at: [0, 3.1, .8] }, say('THE DRIVER\'S ROOM', 0, 5.75, 1.34, '#e01b1b')] });
}
