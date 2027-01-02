// You may not be able to breathe!
import { FY, RY, Wd, art, dropT, ez, galT, gasT, gaugT, lerp, sayT, workT } from './coal.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.17
  return art(stage, dur, { fg: (g, t) => { galT(g, t); g.fillStyle = 'rgba(120,150,90,.34)'; g.fillRect(0, RY, 1080, FY - RY); for (let i = 0; i < 4; i++) gasT(g, [110, 420, 700, 240][i] + Math.sin(t * 2 + i) * 26, [720, 690, 740, 1060][i], .52, null, '#a9cf7c'); workT(g, 430, FY - 4 + Math.abs(Math.sin(t * 9)) * 6, 480, t > 0.67 ? 's' : 'o', 'hips'); for (let i = 0; i < 3; i++) dropT(g, [318, 542, 560][i], 740 + ((t * 1.6 + i * .33) % 1) * 90, 15, '#8fe3ff', null, 5); gaugT(g, 860, 800, lerp(.6, .07, ez((t - 0.17) / 1.1)), 'గాలి'); }, items: [sayT('ఊపిరి ఆడకపోవచ్చు!', 0, 5.5, 0.13, '#e01b1b')] });
}
