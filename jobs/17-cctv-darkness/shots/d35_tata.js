// Taatayya maatram camera nidrapovaalani: Taatayya looks at the wide-awake camera.
import { Wd, camFront, cloudy, dark, show } from './cctv.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.8, 9], who: [['tata', -.95, 3.0, 'happy smug - THINK', { z: 1.4 }]], items: [{ o: camFront(1.8, 'happy'), at: [1.0, 3.9, .7] }, { o: cloudy('SLEEP!', 1.9), at: [-.6, 5.3, 1.0], pop: 1.30 }], f: (t, { I }) => I[0].u.on(1) });
}
