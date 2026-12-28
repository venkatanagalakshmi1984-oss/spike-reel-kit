// Mukhamantaa raktam kaadu erra rangu: his face is all red, no, it is red paint.
import { REACH, Wd, flat, paintP, say, show } from './holmes.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [2.9, 9.4, 8.2], who: [['fatherr', -.8, 3.4, [[0, 'half worried wavy'], [1.45, 'dot up flat ONE'], [2.23, 'half smug smirk REACH']], { z: .9 }]], items: [{ o: paintP(1.6), at: [.85, 3.0, 1.1], pop: 2.17, sway: [.06, 7] }, say('OH NO!', 0, 5.5, 0.83, '#e01b1b', { hide: 2.13 }), say('ONLY RED PAINT!', 0, 5.5, 2.21, '#1f9d4d')], shake: [2.23] });
}
