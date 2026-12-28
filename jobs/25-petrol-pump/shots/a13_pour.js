// Poyandi baaboo poyandi inkaa chaalaa khaalee undi: pour, pour, there is a lot of space.
import { Wd, flat, flow, say, show, tankC } from './pump.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = tankC(3.3, 'happy'), F = flow(scene, 40, '#ffb31a', .08);
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.6, 8.6], items: [{ o: T, at: [0, 2.35, .4], hop: [.05, 9] }, say('POUR, POUR!', 0, 5.75, 0.08, '#e01b1b', { hide: 1.35 }), say('LOTS OF SPACE!', 0, 5.75, 1.43, '#1f9d4d')], f: t => { T.userData.lv(.12 + .1 * (t - -0.01)); F(t, 1, [.69, 5.1, .6], [.69, 1.6, .6], 0, .2, 2); } });
}
