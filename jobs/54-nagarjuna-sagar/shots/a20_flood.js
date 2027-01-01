// If a flood comes? There are twenty six big gates!
import { Wd, art, at, boom, clamp01, frontT, lerp, look, pk, rainT, rr, sayT, txtT } from './sagar.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.30 boom 1.90
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 800, lerp(1, 1.12, clamp01((t - 0.10) / 3)), () => { frontT(g, t, { gt: 0, n: 26 }); rainT(g, t, 200, 1080, 50); }, 800); at(g, 540, 940, pk(t, 1.40), () => { rr(g, -250, -94, 500, 188, 50, '#fff', INK, 16); txtT(g, '26 గేట్లు', 0, 8, 124, '#e01b1b'); }); }, items: [sayT('వరద వస్తే?', 0, 5.5, 0.30, '#2f7fd0')], shake: [1.90] });
}
