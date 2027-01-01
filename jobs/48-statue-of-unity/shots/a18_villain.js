// Now the real villain: wind!
import { Wd, art, boom, gustT, pk, sayT, skyT, windT } from './statue.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.27 rush 1.87
  return art(stage, dur, { bg: g => skyT(g, 1920, '#6f8496', '#c2ced8'), fg: (g, t) => { windT(g, t, 1.2, 380, 1150, 9); gustT(g, 540, 760, 1.6 * pk(t, 1.07) * (1 + .03 * Math.sin(t * 12)), 'a'); }, items: [sayT('అసలు విలన్...', 0, 5.5, 0.37, '#4a4f57', { hide: 1.77 }), sayT('గాలి!', 0, 5.5, 1.81, '#e01b1b')], shake: [1.27, 1.87] });
}
