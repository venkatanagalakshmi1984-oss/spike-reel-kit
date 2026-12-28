// Saayantram Holmes church father vesham vesaadu: Holmes comes out dressed as a church father.
import { Wd, baker, curtain, flat, say, show } from './holmes.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => baker(st), cam: [2.9, 9.8, 8.7], who: [['father', 0, 3.3, [[0, 'dot up flat PRAY'], [2.27, 'happy up smile PRAY'], [2.87, 'half smug smirk PRAY']], { z: .5 }]], items: [{ o: curtain(2.5), at: [0, 2.1, .9], mv: [[1.47, 1.87, [-3.6, 2.1, .9]]], sway: [.02, 12] }, say('THAT EVENING...', 0, 5.6, 0.23, '#2f7fd0', { hide: 1.67 }), say('CHURCH FATHER!', 0, 5.6, 1.77, '#8338ec')] });
}
