// Ippudu computer pani modalu: a computer cracks its knuckles and starts.
import { Wd, flat, pcP, say, show } from './plate.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.7], items: [{ o: pcP(3.1, 'smug'), at: [0, 3.2, .4], hop: [.08, 9] }, say('COMPUTER TIME', 0, 5.6, 0.48, '#2f7fd0')] });
}
