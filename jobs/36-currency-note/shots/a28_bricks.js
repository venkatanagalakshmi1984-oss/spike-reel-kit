// Itukallaa nokkestaaru: they are pressed into bricks.
import { Wd, brikP, flat, say, show } from './note.js';
export async function build({ dur = 1.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.4, 8.3], items: [...[[-.85, 2.35], [.85, 2.35], [0, 3.4]].map(([x, y], i) => ({ o: brikP(1.65, ['happy', 'calm', 'smug'][i]), at: [x, y, .5 + i * .05], pop: 0.10 + i * .25 })), say('PRESSED INTO BRICKS!', 0, 5.65, 0.62, '#e01b1b')], shake: [0.15, 0.40, 0.65] });
}
