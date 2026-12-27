// Ippudu rendu rekulu pakkapakkana pettaali: the two foils stand side by side.
import { Wd, factory, plateGuy, say, show } from './ev.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'factory', cam: [3.0, 9.8, 9], items: [{ o: plateGuy(1.6, '#e08a4a', 'happy', 'Cu'), at: [-3.6, 2.8, .4], mv: [[0.10, 0.70, [-.98, 2.8, .4], 'out']], hop: [.08, 9] }, { o: plateGuy(1.6, '#cdd6de', 'happy', 'Al'), at: [3.6, 2.8, .4], mv: [[0.30, 0.90, [.98, 2.8, .4], 'out']], hop: [.08, 9] }, say('SIDE BY SIDE', 0, 5.6, 1.35, '#ffd23c')] });
}
