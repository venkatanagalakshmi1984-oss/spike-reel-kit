// Chocolate ruchi akkade modalavutundi: the bean smells itself; taste starts here.
import { Wd, bean, burst, flat, say, show } from './choco.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 40, '#ffd23c', .09);
  return show(stage, dur, { set: ['flat', '#ffe3a8', '#e08a4a'], cam: [3.0, 9.4, 8.5], items: [{ o: bean(2.2, 'smug', '#c98a5a'), at: [0, 3.2, .4], hide: 1.03 }, { o: bean(2.2, 'happy', '#8a4a26'), at: [0, 3.2, .4], pop: 1.03, hop: [.12, 8] }, say('TASTE STARTS HERE', 0, 5.6, 1.03, '#e01b1b')], f: t => b(t, 1.03, [0, 3.2, .8], 2.8, .9) });
}
