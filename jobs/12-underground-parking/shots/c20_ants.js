// Cheemalu chakkera mosinattu: ants march with sugar cubes.
import { Wd, ant, flat, say, show } from './park.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff3c4', '#ffd07a'], cam: [3.0, 9.8, 9], items: [...[0, 1, 2, 3].map(i => ({ o: ant(1.9), at: [-3 + i * 1.3, 4.6 - i * .8, .2 + i * .2], mv: [[0, dur, [-1.4 + i * 1.0, 4.5 - i * .8, .2 + i * .2], 'lin']], hop: [.12, 13] })), say('SUGAR!', 0, 5.8, 0.93)] });
}
