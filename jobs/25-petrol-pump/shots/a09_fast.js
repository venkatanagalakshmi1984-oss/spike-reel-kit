// Petrol vegangaa veltunte: petrol runs fast through the pipe.
import { Wd, endP, flat, flow, say, show } from './pump.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = flow(scene, 90, '#ffb31a', .1);
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#5f96d8'], cam: [3.0, 9.6, 8.6], items: [{ o: endP(2.5, 'none', true), at: [0, 3.8, .3], jit: .012 }, say('PETROL RUNS FAST', 0, 5.75, 0.37, '#e01b1b')], f: t => F(t, 1, [0, 5.6, .7], [0, -.4, .7], 0, .9, 2.4) });
}
