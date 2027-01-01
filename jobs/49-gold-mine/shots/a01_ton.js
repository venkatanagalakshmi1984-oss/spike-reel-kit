// If you break one ton of rock, how much gold do you get?
import { Wd, art, at, boom, boulT, flatT, line, pk, qT, rr, sayT, tagT } from './mine.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.00 boom 1.50 pop 2.00
  return art(stage, dur, { bg: g => flatT(g, '#ffe9a8', '#e08a3c'), fg: (g, t) => { const hit = t > 1.00 && t < 1.25 || t > 1.50 && t < 1.75 ? Math.sin(t * 80) * 9 : 0; boulT(g, 500 + hit, 860, 1.05, t > 1.00 ? 'o' : 'j', 0); if (t > 1.00) line(g, [[480, 600], [540, 700], [470, 780], [530, 870]], INK, 16); tagT(g, '1 టన్ను', 460, 1150, null, null, '#fff', pk(t, 0.10), 84); const r = Math.abs(Math.sin((t - 0.40) * 6)) * (t < 1.90 ? 1 : .2); at(g, 860, 560, 1, () => { rr(g, -22, -30, 44, 330, 10, '#b5793f', INK, 13); rr(g, -110, -90, 220, 110, 16, '#59636b', INK, 15); }, -1.1 + r * .8); qT(g, 190, 520, 100, pk(t, 1.95)); }, items: [sayT('ఎంత బంగారం దొరుకుతుంది?', 0, 5.5, 1.94, '#e01b1b')], shake: [1.00, 1.50] });
}
