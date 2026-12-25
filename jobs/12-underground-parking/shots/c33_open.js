// Parking ready, Baabai santoshangaa car pettaadu: ribbon and confetti; Baabai parks his blue car.
import { Wd, burst, carPic, hall, pSign, say, show } from './park.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  hall(stage); const C = ['#e63946', '#ffd23c', '#3ddc84'].map(c => burst(scene, 40, c, .08));
  return show(stage, dur, { set: 'none', cam: [2.9, 10, 9.2], who: [['babai', -1.35, 2.6, 'happy up grin UP', { z: 1.9, bob: .12, f: 11 }]], items: [{ o: carPic(2.9, '#2f7fd0', 'happy'), at: [4, 2.0, .6], mv: [[1.27, 2.47, [.5, 2.0, .6], 'out']] }, { o: pSign(1.3), at: [1.1, 4.2, -.5] }, say('PARKING READY!', 0, 5.7, 0.17, '#1f9d4d')], f: t => C.forEach((b, i) => b(t, 0.27 + i * .15, [0, 4.6, 1.2], 3, 1.2)) });
}
