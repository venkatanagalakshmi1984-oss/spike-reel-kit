// Step three: the bronze shirt.
import { Wd, arrT, art, ez, landT, lerp, sayT, shirtT, statT } from './statue.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.30 pop 1.20
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { statT(g, 330, 1190, .88, { core: 1, cage: 1, full: 0 }); shirtT(g, lerp(1300, 800, ez((t - 0.90) / .5)), 720, .72); arrT(g, 600, 1010, 440, 1010, '#e01b1b', 34, ez((t - 1.40) / .3)); }, items: [sayT('3. కంచు చొక్కా', 0, 5.5, 0.30, '#e01b1b')] });
}
