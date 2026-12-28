// Pipe aa randhram lonchi gaali peelustundi: the pipe sucks air through that hole.
import { Wd, airP, arrow2, endP, flat, flow, say, show } from './pump.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = flow(scene, 60, '#ffb31a', .09), A = flow(scene, 46, '#ffffff', .09);
  return show(stage, dur, { set: ['flat', '#8fd8c8', '#2f8f7e'], cam: [3.0, 9.5, 8.4], items: [{ o: endP(2.5, 'none', true), at: [.4, 3.8, .3] }, { o: airP(1.3, 'happy'), at: [-1.15, 1.9, .8], pop: 1.07, hop: [.08, 8] }, { o: arrow2(.9, '#ffffff'), at: [-.65, 2.98, 1.0], pop: 0.87, bob: [.06, 10] }, say('IT SUCKS AIR', 0, 5.75, 1.22, '#2f7fd0')], f: t => { F(t, 1, [.6, 5.6, .7], [.6, -.3, .7], 0, .6, 2.2); A(t, t > 0.87 ? 1 : 0, [-1.9, 2.9, .9], [.1, 3.04, .9], 0, .5, 1.5); } });
}
