// Not paint: they are the colours of metals!
import { Wd, art, at, boom, cir, crossT, ell, ez, flatT, pk, poly, rr, sayT, txtT } from './fire.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.50 pop 1.40 ding 2.10
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { const p = ez((t - 1.20) / .3); at(g, 540, 780, (1 - p) * pk(t, 0.00) + .001, () => { rr(g, -170, -160, 340, 380, 18, '#dfe5ea', INK, 20); ell(g, 0, -160, 170, 46, '#ff3b3b', 17); txtT(g, 'పెయింట్', 0, 60, 90, INK, 300); }); crossT(g, 720, 640, 110, t < 1.20 ? pk(t, 0.50) : 0); for (let i = 0; i < 3; i++) at(g, 250 + i * 290, 820, pk(t, 1.30 + i * .15), () => { poly(g, [[-110, 60], [-80, -50], [-10, -90], [70, -70], [112, 20], [80, 80], [-40, 90]], ['#b9c2ca', '#9aa5ae', '#cfd6dc'][i], 17); poly(g, [[-60, -20], [-10, -60], [30, -46], [-20, 0]], 'rgba(255,255,255,.7)', 0); cir(g, 0, 200, 50, ['#ff3b3b', '#4be05a', '#ffd23c'][i], 14); }); }, items: [sayT('పెయింట్ కాదు!', 0, 5.5, 0.40, '#e01b1b', { hide: 1.30 }), sayT('లోహాల రంగులు!', 0, 5.5, 1.34, '#1f9d4d')] });
}
