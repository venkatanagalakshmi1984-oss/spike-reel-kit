// Chedalu koodaa pattavu: even termites cannot eat it.
import { Wd, flat, phoneE, say, show, termP } from './ebook.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.3, 8.1], items: [{ o: phoneE(1.5, { mood: 'smug', t: '' }), at: [.95, 3.1, .5] }, { o: termP(1.8, 'sad'), at: [-.95, 2.9, .8], jit: .02 }, say('TERMITES STAY HUNGRY!', 0, 5.6, 0.13, '#e01b1b')], shake: [0.58] });
}
