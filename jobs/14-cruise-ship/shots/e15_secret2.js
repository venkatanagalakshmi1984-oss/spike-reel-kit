// Rendo secret, ship chaalaa vedalpugaa untundi: secret two; the hull stretches wide.
import { Wd, arrow2, clamp01, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.3);
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 9.2], items: [say('SECRET 2', 0, 6.2, 0.17, '#e01b1b'), { o: front(2.1, 'happy'), at: [0, 2.6, 0] }, ...[-1, 1].map(s => ({ o: arrow2(1.0), top: 1, at: [s * 1.1, 1.75, 1.4], rot: s < 0 ? Math.PI : 0, pop: 2.07, mv: [[2.07, 2.47, [s * 1.35, 1.75, 1.4]]] })), say('VERY WIDE', 0, 5.0, 2.12, '#ffffff', { w: 2.6 })], f: (t, { I }) => { w(t); I[1].g.scale.x = 1 + .5 * Wd.ease(clamp01((t - 1.77) / .5)); } });
}
