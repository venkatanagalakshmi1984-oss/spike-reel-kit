// Konni stadiyaala kappu koodaa ante: some stadium roofs work the same way.
import { Wd, flat, pic, roofTop, say, show, txt, wheelP } from './stadium.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.1, 9.8, 8.9], items: [{ o: wheelP(1.7, 'happy'), at: [-.95, 4.2, .6], pop: 0.07 }, { o: roofTop(2.1, 'soic'), at: [.6, 2.8, .4], pop: 0.33 }, { o: pic(200, 200, .7, g => txt(g, '=', 100, 110, 230, '#1c1612')), at: [.35, 4.55, .8], pop: 0.85 }, say('SAME IDEA!', 0, 5.85, 1.07, '#e01b1b')], shake: [1.07] });
}
