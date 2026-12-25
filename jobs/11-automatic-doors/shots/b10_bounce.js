// Manalni taaki venakki veltaayi: waves hit Taatayya's head and go back to the box.
import { HOLD, Wd, burst, guard, mall, radio, say, show } from './doors.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); const w = radio(scene, 4), v = radio(scene, 4, '#1f9d4d'); const b = burst(scene, 40, '#ffe14a', .07);
  return show(stage, dur, { set: 'none', cam: [3.2, 9.8, 9], who: [['tata', .8, 2.9, [[0, 'dot up - hips'], [0.40, 'wide up - HOLD']], { z: 1.7 }]], items: [{ o: guard(1.5, 'happy'), at: [-.9, 5.0, .9], jit: 0 }, say('GO', -1.1, 3.5, 0.10, '#e01b1b', { w: 1.2 }), say('COME BACK', .75, 5.6, 0.82, '#1f9d4d', { w: 2.3 })], f: t => { w(t, t < 1.10 ? 1 : 0, [-.6, 4.5, 1.3], [.6, 2.7, 1.9], .4, 1.3, 1.2); v(t, t > 0.70 ? 1 : 0, [.75, 2.9, 1.9], [-.5, 4.6, 1.3], .5, 1.1, 1.2); b(t, 0.42, [.75, 2.6, 2], 1.3); } });
}
