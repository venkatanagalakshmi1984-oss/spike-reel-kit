// Uncle brought a heart rocket for aunty.
import { Wd, art, nightT, personD, pk, rokT, sayT, txtT } from './fire.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.90 pop 1.70
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { personD(g, 300, 1240, 600, 'babai', 'h', 'hold'); personD(g, 830, 1240, 540, 'pinni', 'h', 'hips'); rokT(g, 560, 800, .85 * pk(t, 1.20), .1, -1, '#ff4d6d', () => txtT(g, '♥', 0, 62, 80, '#fff')); }, items: [sayT('పిన్ని కోసం హార్ట్ రాకెట్!', 0, 5.5, 1.20, '#8338ec')] });
}
