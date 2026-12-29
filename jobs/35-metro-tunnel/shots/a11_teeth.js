// Daaniki gatti pallu: with strong teeth.
import { Wd, flat, say, show, toothP } from './metro.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.4, 8.3], items: [-1.15, 0, 1.15].map((x, i) => ({ o: toothP(1.25, ['smug', 'angry', 'happy'][i]), at: [x, 3.0, .5 + i * .02], pop: 0.12 + i * .15, hop: [.08, 8 + i] })).concat([say('STRONG TEETH!', 0, 5.65, 0.50, '#e01b1b')]) });
}
