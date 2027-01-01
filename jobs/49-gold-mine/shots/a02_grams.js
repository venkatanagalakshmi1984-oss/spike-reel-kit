// Only four or five grams!
import { Wd, art, ez, flatT, lerp, nugT, pk, rr, sayT, starT, txtT } from './mine.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.73 ding 1.33
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { rr(g, 240, 880, 600, 220, 30, '#fff', INK, 20); rr(g, 360, 930, 360, 120, 14, '#1c1612', INK, 8); txtT(g, t > 0.73 ? '4-5 గ్రా' : '0 గ్రా', 540, 994, 78, '#8dff6a'); rr(g, 200, 830, 680, 50, 16, ST1(), INK, 16); function ST1() { return '#c9d2da'; } const y = lerp(300, 792, ez((t - 0.23) / .5) ** 2); nugT(g, 540, y, .8); if (t > 0.83) { starT(g, 620, 720, 46, pk(t, 0.93)); starT(g, 440, 740, 34, pk(t, 1.13)); } }, items: [sayT('4-5 గ్రాములే!', 0, 5.5, 0.71, '#e01b1b')] });
}
