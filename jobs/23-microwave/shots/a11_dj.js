// DJ pettinatte: like a DJ party.
import { Wd, discoBall, discoS, h2o, say, show } from './micro.js';
export async function build({ dur = 1.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => discoS(st), cam: [2.9, 9.4, 8.4], items: [{ o: discoBall(1.2), at: [0, 5.0, .2], sway: [.05, 6] }, ...[-1.0, 1.0, 0].map((x, i) => ({ o: h2o(1.4, 'happy'), at: [x, i === 2 ? 2.3 : 3.2, .5 + i * .1], hop: [.25, 11], sway: [.4, 11] })), say('DJ PARTY!', 0, 5.75, 0.12, '#ffd23c', { z: 1.2 })], shake: .02 });
}
