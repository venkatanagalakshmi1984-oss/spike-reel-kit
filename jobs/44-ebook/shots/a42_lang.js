// Kaani mundu mee bhaasha teesukuntaaro ledo choodandi: but first check whether they accept your language.
import { Wd, flat, langP, magG, say, show } from './ebook.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const L = langP(3.1);
  return show(stage, dur, { set: ['flat', '#e6d9ff', '#8f6fe0'], cam: [3.0, 9.6, 8.4], items: [{ o: L, at: [0, 3.3, .5] }, { o: magG(1.3), at: [1.9, 4.6, 1.0], mv: [[0.60, 1.30, [.95, 2.45, 1.0]]] }, say('BUT FIRST...', 0, 5.75, 0.15, '#1c1612', { hide: 0.90 }), say('CHECK YOUR LANGUAGE!', 0, 5.75, 0.94, '#e01b1b')], shake: [1.20], f: t => L.userData.set(t > 1.16 ? 1 : 0) });
}
