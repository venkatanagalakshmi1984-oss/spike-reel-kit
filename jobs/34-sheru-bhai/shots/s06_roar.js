// Bhai gattigaa garjinchaadu: the boss takes a breath and roars at the whole jungle.
import { Wd, jungle, lion, move, ring, say, show } from './sheru.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = [0, 1, 2].map(() => ring(1)); return show(stage, dur, { set: s => jungle(s), items: [{ o: lion(3.3, 'angry hips/hips'), at: [0, 0, .2], mood: [[1.21, 'roar up/up']] }, ...R.map((o, i) => ({ o, at: [0, 3.2, .1 - .02 * i], top: false })), say('GRRRRR!', 0, 5.45, 1.25, '#e01b1b', { z: 1.2 })], shake: [[1.23, .12], [1.51, .12]], f: (m => t => { m(t); R.forEach((r, i) => { const u = ((t - 1.23) * 1.7 + i / 3) % 1; r.visible = t > 1.23; r.scale.setScalar(2.4 + u * 4); r.material.opacity = 1 - u; }); })(move(stage, dur, [0, 3.3, 9.0], [0, 3.5, 7.9], [0, 3.1, 0], [0, 3.35, 0])) });
}
