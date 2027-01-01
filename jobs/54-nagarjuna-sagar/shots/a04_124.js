// About one hundred and twenty four metres high!
import { Wd, art, at, boom, ez, lerp, line, pk, rr, sayT, sideT, txtT } from './sagar.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.70 boom 2.30
  return art(stage, dur, { fg: (g, t) => { sideT(g, t, { m: 'h' }); const k = ez((t - 0.60) / 1.2), y = lerp(1130, 410, k); line(g, [[960, 1130], [960, y]], INK, 30); line(g, [[960, 1130], [960, y]], '#ffd23c', 15); for (const Y of [1130, y]) line(g, [[915, Y], [1005, Y]], INK, 19); at(g, 300, 760, pk(t, 1.10), () => { rr(g, -200, -120, 400, 230, 40, '#fff', INK, 16); txtT(g, String(Math.round(lerp(30, 124, ez((t - 1.00) / 1.1)))), 0, -30, 150, '#e01b1b'); txtT(g, 'మీటర్లు', 0, 66, 66, INK); }); }, items: [sayT('ఎంత ఎత్తు?', 0, 5.5, 0.30, '#2f7fd0')], shake: [2.35] });
}
