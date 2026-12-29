// Rojuki okka page chaalu: one page a day is enough.
import { Wd, calP, flat, pageP, say, show } from './ebook.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.3, 8.2], items: [{ o: calP(1.6, 'TODAY', '1'), at: [-.95, 3.2, .5], pop: 0.21 }, { o: pageP(1.5, 'happy'), at: [.9, 3.2, .5], pop: 0.61, hop: [.06, 8] }, say('ONE PAGE A DAY!', 0, 5.6, 0.67, '#1f9d4d')] });
}
