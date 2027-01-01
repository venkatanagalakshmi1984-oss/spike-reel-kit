// They got buried under the soil.
import { Wd, art, boom, cir, clamp01, ez, germT, h1, lerp, rr, sayT, skyT, soilT } from './seaoil.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.10 boom 1.10
  return art(stage, dur, { bg: g => skyT(g, 1920, '#4fb4dc', '#1c6fa6'), fg: (g, t) => { soilT(g, 0, 1060, 1080, 1920, '#8a5a2e', '#5a3a1c', 2); const k = ez((t - 0.10) / 1.1), L = ['#d8b06a', '#b98a4e', '#a5713d']; for (let i = 2; i >= 0; i--) { const q = clamp01(k * 3 - (2 - i)), y = lerp(-400, 610 + i * 150, q); if (q > 0) { rr(g, -40, y, 1160, 150, 0, L[i], INK, 11); for (let j = 0; j < 12; j++) cir(g, 50 + j * 95, y + 50 + h1(j + i * 9) * 50, 12, 'rgba(90,58,28,.4)', 0); } } for (let i = 0; i < 12; i++) germT(g, 90 + (i % 6) * 180 + h1(i) * 30, 1000 + Math.floor(i / 6) * 90, .72, i, 0); }, items: [sayT('మట్టి కింద కూరుకుపోయాయి', 0, 5.5, 0.10, '#8a6a44')], shake: [1.10] });
}
