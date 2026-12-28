// Domalu koodaa paaripoyaayi: even the mosquitoes pack their bags and leave.
import { Wd, flat, mosqP, say, show } from './holmes.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [2.9, 9.6, 8.8], items: [...[[-1.05, 3.0], [.1, 4.0], [1.05, 2.9]].map(([x, y], i) => ({ o: mosqP(1.5, ['worry', 'shout', 'worry'][i]), at: [x, y, .6 + i * .1], pop: 0.05 + i * .1, bob: [.1, 14], jit: .03, mv: [[0.93 + i * .08, 1.59 + i * .08, [x + 3.6, y + 1.6, .6 + i * .1], 'in']] })), say('BYE BYE!', 0, 5.6, 0.85, '#1c1612')] });
}
