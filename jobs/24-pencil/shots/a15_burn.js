// Aa kaddi arichindi nannu raayadaanikaa kaalchadaanikaa: the rod shouts, am I for writing or for burning.
import { Wd, flame, flat, rodP, say, show } from './pencil.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffb37a', '#c23a1e'], cam: [3.0, 9.6, 8.5], items: [{ o: flame(1.3, 'happy'), at: [-1.3, 2.3, .4] }, { o: flame(1.3, 'happy'), at: [1.3, 2.3, .4] }, { o: rodP(1.05, 3.8, 'worry'), at: [0, 3.2, .6], jit: .02, mood: [[0, 'worry'], [0.60, 'shout']] }, say('TO WRITE...', 0, 5.75, 1.14, '#2f7fd0', { hide: 2.10 }), say('OR TO BURN?!', 0, 5.75, 2.14, '#e01b1b')], shake: [2.20] });
}
