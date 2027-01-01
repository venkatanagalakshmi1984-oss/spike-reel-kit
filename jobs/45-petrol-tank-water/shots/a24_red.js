// Where water touched, the paste changes colour: it shows how much water there is.
import { Wd, arrT, art, at, boom, ez, flatT, line, pk, sayT, stickT, tagT } from './fuel.js';
export async function build({ dur = 5.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.33 boom 2.23 pop 3.43 ding 4.43
  return art(stage, dur, { bg: g => flatT(g, '#fff3cf', '#f0b45a'), fg: (g, t) => { const r = 190 * ez((t - 1.43) / .9); stickT(g, 430, 1190, 860, 520, r * 1.0, 0, 1); at(g, 430, 1190, 1, () => 0); tagT(g, 'పేస్ట్ పసుపు', 770, 760, 452, 780, '#ffd23c', pk(t, 0.77), 54); tagT(g, 'నీళ్ళు తగిలి ఎరుపు!', 760, 1000, 452, 1100, '#e01b1b', pk(t, 2.13), 48); if (t > 3.11) { const k = ez((t - 3.13) / .4); line(g, [[300, 1000], [400, 1000]], INK, 9); line(g, [[300, 1186], [400, 1186]], INK, 9); arrT(g, 330, 1093, 330, 1006, '#2f7fd0', 24, k); arrT(g, 330, 1093, 330, 1180, '#2f7fd0', 24, k); tagT(g, 'ఇంత నీళ్ళు', 190, 920, null, null, '#2f7fd0', pk(t, 3.43), 52); } }, items: [sayT('రంగు మారిపోతుంది!', 0, 5.5, 1.89, '#e01b1b')], shake: [2.28] });
}
