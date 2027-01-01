// They lay the pellets in a heart shape inside.
import { SHP, Wd, art, at, cir, clamp01, ez, flatT, lerp, sayT } from './fire.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.43 pop 1.73
  return art(stage, dur, { bg: g => flatT(g, '#ffd6e0', '#d1487a'), fg: (g, t) => { const p = clamp01((t - 0.93) / 1.3); at(g, 540, 800, 1.15, () => { cir(g, 0, 0, 300, '#c98a4e', 24); cir(g, 0, 0, 254, '#3d3550', 14); SHP.heart(22).forEach(([a, b], i) => { const q = ez(p * 3 - i * .09); if (q > 0) cir(g, a * 168, lerp(-420, b * 160 + 4, q), 23, '#ff4d6d', 8); }); }); }, items: [sayT('లోపలే హార్ట్‌లా పేరుస్తారు', 0, 5.5, 1.33, '#8338ec')] });
}
