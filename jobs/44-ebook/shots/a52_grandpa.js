// Taatayya koodaa chaduvutunnaadu: Grandpa is reading it too.
import { REACH, Wd, homeS, phoneE, say, show, specP } from './ebook.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#d9f0e2'), cam: [2.9, 9.5, 8.4], who: [['tata', -.9, 3.0, 'happy up - REACH', { z: 1.0 }]], items: [{ o: phoneE(1.5, { t: 'SLEEP', n: 13 }), at: [.85, 3.2, .8] }, { o: specP(1.0), at: [.85, 4.75, .9], pop: 0.73, sway: [.1, 5] }, say('GRANDPA READS IT TOO', 0, 5.7, 0.33, '#1f9d4d')] });
}
