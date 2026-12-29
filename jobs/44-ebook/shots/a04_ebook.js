// Appudu telisindi, ebook: then he learned about ebooks.
import { Wd, bulb2, flat, phoneE, say, show } from './ebook.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#e6d9ff', '#8f6fe0'], cam: [3.0, 9.5, 8.3], items: [{ o: phoneE(1.9, { mood: 'happy', t: 'EBOOK', bg: '#fff' }), at: [0, 3.0, .5], pop: 1.20, hop: [.06, 7] }, ...[[-1.4, 4.2], [1.4, 4.0], [-1.4, 2.4], [1.4, 2.3]].map(([x, y], i) => ({ o: bulb2(.7), at: [x, y, .6], pop: 0.30 + i * .12, sway: [.15, 6] })), say('THEN HE FOUND...', 0, 5.75, 0.30, '#2f7fd0', { hide: 1.25 }), say('EBOOK!', 0, 5.75, 1.30, '#e01b1b')], shake: [1.35] });
}
