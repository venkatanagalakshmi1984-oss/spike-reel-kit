// Aa chinna gaaju gottame pipe lo unna neellani aaputundi: the tiny bulb pushes up against a pipe full of water drops.
import { Wd, bulb3, drop, flat, pipeBig, say, show } from './sprink.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#dff1ff', '#8fc0ea'], cam: [3.3, 10, 9], items: [{ o: pipeBig(4.4), at: [0, 4.6, 0] }, ...[-1.4, -.75, .75, 1.4, 0].map((x, i) => ({ o: drop(.75, ['angry', 'happy', 'happy', 'angry', 'angry'][i]), at: [x, i === 4 ? 4.35 : 4.7, .2 + i * .02], hop: [.09, 9 + i] })), { o: bulb3(.72, '#e01b1b', 'angry'), at: [0, 2.5, .5], jit: .02 }, say('STOPS THE WATER', 0, 6.35, 2.42, '#1f9d4d')], shake: .008 });
}
