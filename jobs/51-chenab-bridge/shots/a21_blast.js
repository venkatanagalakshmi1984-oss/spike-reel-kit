// Special steel that stands up to explosions.
import { Wd, art, at, bombT, boom, boomT, cir, clamp01, faceT, flatT, pk, rr, sayT, tagT } from './chenab.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.40 pop 1.40 ding 2.30
  return art(stage, dur, { bg: g => flatT(g, '#ffe0c4', '#b5431c'), fg: (g, t) => { const b = t > 0.40; if (!b) bombT(g, 260, 780, 1.1, t); else { const q = clamp01((t - 0.40) / .5); boomT(g, 'ఢాం!', 290, 760, 210, pk(t, 0.40) * (1 - .25 * q)); } at(g, 760 + (b ? Math.sin(t * 60) * 8 * Math.exp(-(t - 0.40) * 4) : 0), 800, 1, () => { rr(g, -90, -330, 180, 660, 16, '#8b969f', INK, 22); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) cir(g, s * 56, -280 + i * 112, 15, '#dfe5ea', 7); faceT(g, 0, -40, 80, b ? 'j' : '-'); }); tagT(g, 'ప్రత్యేకమైన ఉక్కు', 660, 1190, null, null, '#fff', pk(t, 1.30), 62); }, items: [sayT('పేలుళ్ళని కూడా!', 0, 5.5, 0.20, '#e01b1b')], shake: [0.45] });
}
