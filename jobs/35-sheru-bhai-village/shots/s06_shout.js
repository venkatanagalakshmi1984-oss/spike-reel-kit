// Bhai gattigaa arichaadu: the boss takes a breath and shouts at the whole village.
import { Wd, man, move, orchard, ring, say, show } from './people.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = [0, 1, 2].map(() => ring(1)); return show(stage, dur, { set: s => orchard(s), items: [{ o: man('boss', 3.4, 'angry hips/hips'), at: [0, 0, .2], mood: [[1.17, 'shout up/up']] }, ...R.map((o, i) => ({ o, at: [0, 3.2, .1 - .02 * i] })), say('EVADRAAA!', 0, 5.6, 1.21, '#e01b1b', { z: 1.2 })], shake: [[1.19, .12], [1.45, .1]], f: (m => t => { m(t); R.forEach((r, i) => { const u = ((t - 1.19) * 1.7 + i / 3) % 1; r.visible = t > 1.19; r.scale.setScalar(2.4 + u * 4); r.material.opacity = 1 - u; }); })(move(stage, dur, [0, 3.3, 9.0], [0, 3.5, 8.1], [0, 3.1, 0], [0, 3.4, 0])) });
}
