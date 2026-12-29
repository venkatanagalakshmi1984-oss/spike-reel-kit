// Naalugo adugu, tappulu diddadam: step four, fixing mistakes.
import { Wd, clamp01, flat, markP, say, show, stepP } from './ebook.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const K = markP(2.5);
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.6, 8.3], items: [{ o: stepP(4, 2.3, '#2f7fd0'), at: [0, 3.3, .8], pop: 0.19, hide: 1.13 }, { o: K, at: [0, 3.1, .5], pop: 1.13 }, say('FIX THE MISTAKES', 0, 5.7, 1.19, '#e01b1b')], f: t => K.userData.set(Math.floor(clamp01((t - 1.28) / .8) * 4)) });
}
