// Velugu bayatiki vastundi: light can come out.
import { Wd, flat, lightP, say, show, wallH } from './micro.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff6c9', '#ffc94a'], cam: [3.0, 9.6, 8.5], items: [{ o: wallH(.8, 5.4, .75), at: [0, 3.0, .5] }, ...[0, 1, 2].map(i => ({ o: lightP(.62, 'happy'), at: [-1.7, 4.4 - i * 1.18, .8], mv: [[0.08 + i * .2, 1.03 + i * .2, [1.5, 4.4 - i * 1.18, .8], 'lin']] })), say('LIGHT: OK!', 0, 5.75, 0.35, '#1f9d4d', { z: 1.2 })] });
}
