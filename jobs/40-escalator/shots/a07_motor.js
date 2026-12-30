// Motor daanni tipputundi: a motor turns it.
import { Wd, chainP, flat, motG, say, show } from './esc.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = chainP(3.6);
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.5, 8.2], items: [{ o: C, at: [0, 4.2, .4] }, { o: motG(1.9, 'happy'), at: [-.2, 2.75, .8], pop: 0.13, jit: .012 }, say('A MOTOR TURNS IT', 0, 5.7, 0.17, '#1f9d4d')], f: t => C.userData.set((t - -0.03) * .3) });
}
