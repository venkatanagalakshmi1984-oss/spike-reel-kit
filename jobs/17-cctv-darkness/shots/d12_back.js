// Venakki vastundi: the light bounces back into the lens.
import { Wd, camFront, dark, radio, say, show } from './cctv.js';
export async function build({ dur = 1.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio(scene, 5, '#3ddc84');
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.4, 8.6], who: [['babai', 1.0, 3.1, 'dot up tache BELLY', { z: 1.3 }]], items: [{ o: camFront(1.6, 'happy'), at: [-1.1, 4.5, .6], pulse: [.03, 14] }, say('COMES BACK', 0, 5.75, 0.30, '#1f9d4d')], f: (t, { I }) => { I[0].u.on(1); r(t, 1, [.8, 1.8, 1.5], [-.95, 4.0, 1.2], .8, .4, 1.1); } });
}
