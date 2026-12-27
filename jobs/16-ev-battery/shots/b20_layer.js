// Anduke madhyalo oka sannani pora pedataaru: a thin white sheet comes down between them.
import { Wd, flat, plateGuy, say, separator, show } from './ev.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9f6ff', '#7fc4e6'], cam: [3.0, 9.8, 9], items: [{ o: plateGuy(1.5, '#e08a4a', 'angry', 'Cu'), at: [-1.2, 2.8, .3], mood: [[1.60, 'happy']] }, { o: plateGuy(1.5, '#cdd6de', 'angry', 'Al'), at: [1.2, 2.8, .3], mood: [[1.60, 'happy']] }, { o: separator(.85, 3.6), at: [0, 7.6, .6], mv: [[1.00, 1.55, [0, 2.9, .6], 'in']] }, say('THIN LAYER', 0, 5.7, 1.70)], shake: [1.55] });
}
