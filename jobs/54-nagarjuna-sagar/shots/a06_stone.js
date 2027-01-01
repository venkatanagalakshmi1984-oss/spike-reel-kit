// It is built mostly of stone!
import { Wd, art, boom, ez, flatT, lerp, rr, sayT, txtT } from './sagar.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.40 boom 0.80 boom 1.20 ding 2.00
  return art(stage, dur, { bg: g => flatT(g, '#ffe9c2', '#c98a4e'), fg: (g, t) => { let n = 0; for (let r = 0; r < 5; r++) for (let c = 0; c < 4; c++) { const a = 0.10 + n++ * .075, q = ez((t - a) / .22); if (q <= 0) continue; const X = 235 + c * 204 + (r % 2) * 40 - 20, Y = lerp(200, 1110 - r * 138, q); rr(g, X - 98, Y - 64, 196, 128, 30, ['#a9a294', '#c4beb2', '#b2aa9c', '#9d978b'][(r * 3 + c) % 4], INK, 15); } if (t > 1.80) { rr(g, 300, 690, 480, 190, 50, '#fff', INK, 15); txtT(g, 'రాళ్ళ గోడ', 540, 792, 100, INK); } }, items: [sayT('ఎక్కువగా రాళ్ళతోనే!', 0, 5.5, 1.10, '#8a6a44')], shake: [[0.40, .04], [0.80, .04], [1.20, .04]] });
}
