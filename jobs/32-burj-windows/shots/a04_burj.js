// Adi Dubai Burj Khalifa: that is the Burj Khalifa in Dubai.
import { Wd, dubS, say, show, towP } from './burjw.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dubS(st), cam: [3.0, 9.8, 8.8], items: [{ o: towP(1.9, 5.0, 'happy'), at: [0, -1.6, .4], mv: [[0.33, 1.43, [0, 2.9, .4], 'out']] }, say('DUBAI', 0, 5.85, 0.75, '#2f7fd0', { hide: 1.25, z: 1.6 }), say('BURJ KHALIFA', 0, 5.85, 1.29, '#e01b1b', { z: 1.6 })], shake: [1.43] });
}
