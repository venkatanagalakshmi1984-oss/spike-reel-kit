// Okaroju jebulo chocolate karigipoyindata: one day, they say, the chocolate in his pocket melted.
import { Wd, flat, pop, say, shirtP, show } from './micro.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.6], items: [{ o: shirtP(3.6), at: [0, 3.1, .4], hide: 2.37 }, { o: shirtP(3.6, 1), at: [0, 3.1, .42], pop: 2.17 }, say('ONE DAY...', 0, 5.75, 0.22, '#2f7fd0', { hide: 2.32 }), say('CHOCOLATE MELTED!', 0, 5.75, 2.37, '#e01b1b')], shake: [2.42], f: (t, { I }) => { I[0].g.visible = t < 2.37; I[1].g.visible = t >= 2.37; I[1].g.scale.setScalar(1); } });
}
