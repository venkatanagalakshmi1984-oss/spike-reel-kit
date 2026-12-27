// Daaniki jolapaata paadutunnaadu: he sings a lullaby; the camera yawns.
import { Wd, camFront, dark, note, say, show } from './cctv.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => dark(st), cam: [2.9, 9.6, 8.7], who: [['tata', -.95, 3.0, 'happy up - OPEN', { z: 1.4, bob: .08, f: 5 }]], items: [{ o: camFront(1.8, 'sleepy'), at: [1.0, 3.7, .7], sway: [.12, 3.5] }, ...[[-1.5, 4.3], [-.95, 4.85], [-.35, 4.3], [0, 4.95]].map(([x, y], i) => ({ o: note(.55, ['#ffd23c', '#ff8fb8', '#3ddc84', '#58d2ff'][i]), at: [x, y, 1.2], pop: 0.05 + i * .2, bob: [.12, 5 + i], sway: [.15, 5] })), say('LULLABY', 0, 5.85, 0.35, '#8338ec')], f: (t, { I }) => I[0].u.on(1) });
}
