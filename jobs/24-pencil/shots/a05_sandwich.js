// Pencil ante oka sandwich: a pencil is a sandwich.
import { Wd, flat, rodP, say, show, slatS } from './pencil.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.6, 8.5], items: [{ o: slatS(3.4), at: [0, 6.6, .7], mv: [[0.83, 1.17, [0, 3.62, .7], 'in']] }, { o: rodP(.42, 3.2, 'none'), at: [0, 3.2, .55], rot: Math.PI / 2 }, { o: slatS(3.4, 'happy'), at: [0, 2.72, .5] }, say('PENCIL =', 0, 5.6, 0.13, '#ffd23c', { hide: 1.13 }), say('SANDWICH!', 0, 5.6, 1.19, '#e01b1b')], shake: [[1.17, .1]] });
}
