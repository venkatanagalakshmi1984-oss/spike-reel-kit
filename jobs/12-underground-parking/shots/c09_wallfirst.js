// Anduke chaalaa chotla mundu goda kadataaru: rule number one: wall first.
import { Wd, faced, flat, pic, rr, say, show } from './park.js';
export async function build({ dur = 4.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const br = pic(900, 700, 3.3, g => { for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) rr(g, 14 + c * 176 - (r % 2) * 40 + 20, 20 + r * 110, 164, 98, 10, r % 2 ? '#c9603a' : '#d9744a', '#1c1612', 13); });
  return show(stage, dur, { set: ['flat', '#d9f6ff', '#8fc7ea'], cam: [3.1, 10, 9], items: [{ o: faced(br, 'happy', 1.7, 0, 0), at: [0, 3.1, .2], pop: 2.80, hop: [.08, 8] }, say('STEP 1', 0, 4.2, 0.20, '#ffd23c', { hide: 2.75, w: 3 }), say('WALL FIRST', 0, 5.7, 3.20, '#1f9d4d')], shake: [[2.85, .07]] });
}
