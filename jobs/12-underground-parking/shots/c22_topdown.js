// Pai antastu mundu katti tarvaata kindaki veltaaru: the top floor is built first, then floors go down one after another.
import { Wd, arrow2, clamp01, ground, say, show, updown } from './park.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  ground(stage); const u = updown(2.7); scene.add(u);
  return show(stage, dur, { set: 'none', cam: [3.4, 10.2, 9.2], items: [say('1', -1.55, 5.1, 0.13, '#ffd23c', { w: .8 }), say('2', -1.55, 3.9, 1.63, '#ffd23c', { w: .8 }), say('3', -1.55, 3.0, 2.13, '#ffd23c', { w: .8 }), { o: arrow2(1.2, '#e01b1b'), at: [1.5, 2.6, .5], rot: -1.57, pop: 1.43, bob: [.25, 9] }], f: t => u.userData.set(clamp01((t - .1) / .5), 5 * clamp01((t - 1.37) / 1.4) * .6) });
}
