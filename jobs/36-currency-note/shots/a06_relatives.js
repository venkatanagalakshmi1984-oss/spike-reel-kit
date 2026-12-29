// Avunu, mana notu mana chokkaaki chuttam: yes, our note is a relative of our shirt.
import { Wd, flat, heart, noteC, say, shirtP, show } from './note.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6ea', '#e86aa8'], cam: [3.0, 9.6, 8.4], items: [{ o: noteC(1.75, 'happy'), at: [-.95, 3.3, .6], sway: [.08, 6] }, { o: shirtP(1.75, 'happy'), at: [.9, 3.2, .5], pop: 1.53, sway: [.08, 6] }, { o: heart(.7), at: [0, 4.6, .9], pop: 2.03, pulse: [.1, 8] }, say('YES!', 0, 5.75, 0.15, '#1f9d4d', { hide: 0.83 }), say('NOTE + SHIRT', 0, 5.75, 0.88, '#2f7fd0', { hide: 1.97 }), say('RELATIVES!', 0, 5.75, 2.01, '#e01b1b')] });
}
