// Daadaapu rendu vela ella kritame: a clock runs back two thousand years; the mall turns into a temple.
import { Wd, desert, say, show, temple } from './doors.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = temple(4.0), H = ['TODAY', '1500', '1000', '500', '2000\nYEARS AGO'];
  return show(stage, dur, { set: 'desert', cam: [3.2, 10, 9.2], items: [{ o: T, at: [0, 2.4, 0], pop: 1.30 }, ...H.map((h, i) => Object.assign(say(h, 0, i === 4 ? 5.7 : 4, [0.10, 0.35, 0.55, 0.75, 0.95][i], '#ffd23c', { w: i === 4 ? 3.2 : 2.8 }), { hide: [0.35, 0.55, 0.75, 0.95, 99][i] }))] });
}
