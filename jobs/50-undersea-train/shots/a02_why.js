// While digging, why didn't the sea water come in?
import { Wd, art, dropT, look, pk, qT, sayT, seaW, tbmT } from './utrain.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.20 pop 2.50
  return art(stage, dur, { fg: (g, t) => { look(g, 560, 860, 1.12, () => { seaW(g, t, { tun: 1, x1: 640 }); tbmT(g, 690, 1110, .9, t, { spin: 1, m: t > 2.40 ? 'o' : 'h' }); }, 800); for (let i = 0; i < 3; i++) dropT(g, 300 + i * 250, 590 + Math.sin(t * 5 + i) * 18, 56 * pk(t, 1.40 + i * .14), '#3aa0ea', 'a'); qT(g, 900, 470, 100, pk(t, 2.48)); }, items: [sayT('నీళ్ళు ఎందుకు రాలేదు?', 0, 5.5, 1.80, '#e01b1b')] });
}
