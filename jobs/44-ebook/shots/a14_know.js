// Meeku baagaa telisina okka vishayam teesukondi: take one thing you know well.
import { Wd, bulb2, flat, headP, say, show } from './ebook.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.4], items: [{ o: headP(1.9, 'pinni', 'h'), at: [0, 2.7, .5] }, { o: bulb2(1.2), at: [0, 4.35, .6], pop: 0.80, pulse: [.06, 8] }, say('WHAT YOU KNOW WELL', 0, 5.75, 0.15, '#2f7fd0', { hide: 1.40 }), say('JUST ONE THING!', 0, 5.75, 1.46, '#e01b1b')], shake: [1.50] });
}
