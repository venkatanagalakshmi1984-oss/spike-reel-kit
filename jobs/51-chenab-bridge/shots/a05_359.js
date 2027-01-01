// Three hundred and fifty nine metres above the river!
import { Wd, art, at, boom, bridgeT, ez, gorgeT, lerp, line, pk, rr, sayT, tagT, txtT } from './chenab.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.63 boom 2.73
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { bridgeT(g); const k = ez((t - 0.53) / 1.6), y = lerp(1236, 590, k); line(g, [[540, 1236], [540, y]], INK, 32); line(g, [[540, 1236], [540, y]], '#ffd23c', 16); for (const Y of [1236, y]) line(g, [[490, Y], [590, Y]], INK, 20); at(g, 540, 900, pk(t, 0.93), () => { rr(g, -230, -120, 460, 230, 40, '#fff', INK, 16); txtT(g, String(Math.round(lerp(100, 359, ez((t - 0.83) / 1.5)))), 0, -30, 150, '#e01b1b'); txtT(g, 'మీటర్లు', 0, 66, 66, INK); }); tagT(g, 'నది', 230, 1180, null, null, '#2f7fd0', pk(t, 0.13), 62); }, items: [sayT('నది నుంచి ఎత్తు', 0, 5.5, 0.23, '#2f7fd0')], shake: [2.78] });
}
