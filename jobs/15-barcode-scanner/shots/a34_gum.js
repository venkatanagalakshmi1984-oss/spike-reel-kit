// Chewing gum: a packet of chewing gum is the hero.
import { Wd, flat, gum, say, show, starP } from './barcode.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ff9ad0', '#8a2a8a'], cam: [3.0, 9.4, 8.5], items: [{ o: gum(3.2, 'happy'), at: [0, 3.2, .5], hop: [.12, 10] }, ...[[-1.3, 4.6], [1.35, 4.5], [-1.4, 1.95], [1.4, 2.0]].map(([x, y], i) => ({ o: starP(.6), at: [x, y, .8], pop: 0.23 + i * .08, spin: 1.4 })), say('CHEWING GUM!', 0, 5.6, 0.13, '#1f9d4d')], shake: [0.13] });
}
