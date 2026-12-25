// Aa geetalu andam kosam kaadu: the tyre poses with a mirror and lipstick; no, not for beauty.
import { Wd, compact, cross, flat, limbsOn, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe3ef', '#ff9dc0'], cam: [3.1, 9.8, 9.2], items: [{ o: limbsOn(tyreGuy(2.5, 'new', 'smug'), 2.5, 'hips'), at: [-.4, 2.9, .4], sway: [.08, 6] }, { o: compact(1.1), at: [1.4, 3.3, .8], sway: [.1, 7] }, say('FASHION?', 0, 5.6, 0.73), { o: cross(2.6), at: [0, 3.1, 1.3], pop: 1.29 }], shake: [1.33] });
}
