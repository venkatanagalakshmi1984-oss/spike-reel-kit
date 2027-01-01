// With charcoal! Special charcoal grains.
import { Wd, art, at, boom, coalT, ez, flatT, pk, sayT } from './mine.js';
export async function build({ dur = 1.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.20 pop 1.60
  return art(stage, dur, { bg: g => flatT(g, '#fff3d6', '#d9a35c'), fg: (g, t) => { const k = pk(t, 0.08); if (t < 1.40) at(g, 540, 780, k, () => coalT(g, 0, 0, 250, 'h')); else for (let i = 15; i >= 0; i--) { const a = i * 2.4, r = 48 * Math.sqrt(i) * 1.7 * ez((t - 1.40) / .35); coalT(g, 540 + Math.cos(a) * r * 1.2, 780 + Math.sin(a) * r, i ? 62 : 84, i < 1 ? 'h' : null); } }, items: [sayT('బొగ్గుతో!', 0, 5.5, 0.12, '#e01b1b', { hide: 1.40 }), sayT('ప్రత్యేకమైన గింజలు', 0, 5.5, 1.44, '#4a4f57')], shake: [0.20] });
}
