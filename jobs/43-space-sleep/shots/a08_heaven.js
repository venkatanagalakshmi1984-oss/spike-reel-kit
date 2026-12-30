// Maa baabai ki idi swargam: for Baabai this is heaven.
import { Wd, bagP, flat, heart, say, show } from './spc.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe14a', '#ff8a1a'], cam: [3.0, 9.3, 8.1], items: [{ o: bagP(2.8, { m: 'h', k: 'babai', c: '#2a9d8f' }), at: [0, 3.2, .5], bob: [.12, 4] }, { o: heart(.8), at: [-1.25, 4.4, .7], pop: 1.20, pulse: [.15, 6] }, { o: heart(.8), at: [1.25, 4.4, .7], pop: 1.40, pulse: [.15, 7] }, say('BABAI\'S HEAVEN!', 0, 5.6, 0.40, '#e01b1b')], shake: [1.50] });
}
