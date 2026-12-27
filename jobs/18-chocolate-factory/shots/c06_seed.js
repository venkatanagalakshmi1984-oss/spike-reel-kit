// Ginjagaa puttaanu: the pod opens; a baby bean pops out.
import { Wd, bean, flat, pod, say, show } from './choco.js';
export async function build({ dur = 1.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe0', '#58c06a'], cam: [3.0, 9.6, 8.7], items: [{ o: pod(2.7, true, null), at: [0, 3.35, .3], pop: 0.03 }, { o: bean(1.05, 'happy', '#c98a5a'), at: [0, 3.2, 1], pop: 0.37, hop: [.18, 9] }, say('BABY BEAN', 0, 5.8, 0.47, '#e01b1b')] });
}
