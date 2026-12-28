// Ante pipe oopiri teesukuntundi: so the pipe is breathing.
import { Wd, flat, flow, nozP, say, show } from './pump.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const A = flow(scene, 40, '#ffffff', .1);
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.5, 8.4], items: [{ o: nozP(3.2, 'calm'), at: [-.1, 2.9, .5], pulse: [.06, 5], mood: [[0, 'calm'], [1.23, 'happy']] }, say('THE PIPE BREATHES!', 0, 5.7, 1.24, '#1f9d4d')], f: t => A(t, 1, [1.9, .6, .9], [1.25, 1.75, .9], 0, .5, 1.2) });
}
