// Bhookampam vaste ani daani kappuni verugaa kattaaru: the roof stands apart because of earthquakes.
import { Wd, arrow2, bowlOnly, flat, roofOnly, say, show } from './stadium.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.6, 8.6], items: [{ o: bowlOnly(3.7), at: [0, 2.7, .3], jit: .05 }, { o: roofOnly(3.8), at: [0, 3.5, .5], mv: [[1.53, 2.13, [0, 4.35, .5], 'out']], bob: [.04, 6] }, { o: arrow2(.8, '#ffd23c'), at: [0, 3.62, .9], rot: Math.PI / 2, pop: 1.83 }, say('EARTHQUAKE!', 0, 5.7, 0.09, '#1c1612', { hide: 1.53 }), say('SEPARATE ROOF', 0, 5.7, 1.77, '#1f9d4d')], shake: [[0.13, .09], [0.53, .09], [0.93, .07]] });
}
