// It burst upside down!
import { Wd, art, boom, bursT, heart, nightT, personD, sayT } from './fire.js';
export async function build({ dur = 1.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.63
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { bursT(g, 540, 690, 380, t - 0.43, '#ff4d6d', 'heart', 46, 5, Math.PI); personD(g, 170, 1240, 320, 'babai', 'o', 'up'); personD(g, 910, 1240, 300, 'pinni', 'o', 'down'); }, items: [sayT('తలకిందులుగా పేలింది!', 0, 5.5, 0.23, '#e01b1b')], shake: [0.53] });
}
