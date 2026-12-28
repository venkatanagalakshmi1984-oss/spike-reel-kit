// Anduke cables daanni kindaki koodaa laagutaayi: so cables pull it down too.
import { Wd, arrow2, clothP, flat, pic, say, show } from './stadium.js';
export async function build({ dur = 2.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.7], items: [{ o: clothP(3.4, 'happy'), at: [0, 4.2, .5], mv: [[0.50, 0.90, [0, 3.9, .5]]] }, ...[-1.35, 1.35].map(x => ({ o: pic(60, 700, .16, g => { g.fillStyle = '#1c1612'; g.fillRect(8, 0, 44, 700); g.fillStyle = '#cfd8e0'; g.fillRect(20, 0, 20, 700); }), at: [x, 2.65, .45] })), ...[-.7, .7].map(x => ({ o: arrow2(1.0, '#e01b1b'), at: [x, 2.95, .9], rot: -Math.PI / 2, pop: 1.10, bob: [.1, 9] })), say('PULLED DOWN TOO', 0, 5.75, 0.88, '#1f9d4d')] });
}
