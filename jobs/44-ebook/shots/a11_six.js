// Chadivindi sumaaru aarugure: only about six people read it.
import { Wd, flat, headP, say, show } from './ebook.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.4, 8.2], items: [...['boss', 'guy', 'pinni', 'kid', 'guy', 'boss'].map((k, i) => ({ o: headP(1.15, k, 'h'), at: [-1.15 + (i % 3) * 1.15, i < 3 ? 4.0 : 2.75, .5], pop: 0.27 + i * .18, hop: [.05, 8] })), say('HOW MANY READ IT?', 0, 5.65, 0.11, '#2f7fd0', { hide: 1.37 }), say('ABOUT 6 PEOPLE!', 0, 5.65, 1.41, '#e01b1b')], shake: [1.47] });
}
