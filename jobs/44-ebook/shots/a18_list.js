// Rendo adugu, list, mundu adhyaayaala perlu raasukondi: step two, first write the chapter names.
import { Wd, clamp01, flat, listG, say, show, stepP } from './ebook.js';
export async function build({ dur = 3.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const L = listG(3.0);
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.7, 8.4], items: [{ o: stepP(2, 2.3, '#1f9d4d'), at: [0, 3.3, .8], pop: 0.11, hide: 1.47 }, { o: L, at: [0, 3.2, .5], pop: 1.47 }, say('A LIST!', 0, 5.75, 0.99, '#e01b1b', { hide: 2.05 }), say('WRITE CHAPTER NAMES', 0, 5.75, 2.09, '#2f7fd0')], shake: [1.02], f: t => L.userData.set(Math.floor(clamp01((t - 1.87) / 1.3) * 5)) });
}
