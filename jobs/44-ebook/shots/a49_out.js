// Chivariki baabai ebook vachchesindi: at last Baabai's ebook is out.
import { Wd, confP, flat, h1, say, show, wedP } from './ebook.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.6, 8.3], items: [{ o: wedP(2.4), at: [0, 3.1, .5], pop: 1.02, hop: [.06, 8] }, ...Array.from({ length: 26 }, (_, i) => ({ o: confP(.26, i), at: [-1.8 + h1(i) * 3.6, 6.6, .9], spin: 4, mv: [[1.67 + h1(i + 3) * .4, 3.07 + h1(i + 3) * .5, [-1.9 + h1(i + 9) * 3.8, -.4, .9], 'lin']] })), say('AT LAST...', 0, 5.75, 0.25, '#2f7fd0', { hide: 1.47 }), say('BABAI\'S EBOOK IS OUT!', 0, 5.75, 1.51, '#e01b1b')], shake: [1.87] });
}
