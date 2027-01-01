// Each pellet is one dot in the sky!
import { Wd, art, boom, cir, ez, lerp, nightT, sayT } from './fire.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.37 rush 1.37 boom 1.77
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { const k = ez((t - 1.37) / .5), C = ['#ff4d4d', '#5fe36a', '#ffe14a', '#5aa9ff']; Array.from({ length: 30 }, (_, i) => i < 18 ? [Math.cos(i * .349), Math.sin(i * .349)] : [Math.cos(i * .5236) * .55, Math.sin(i * .5236) * .55]).forEach(([a, b], i) => { const x0 = 360 + (i % 6) * 72, y0 = 620 + Math.floor(i / 6) * 72, x = lerp(x0, 540 + a * 410, k), y = lerp(y0, 740 + b * 400, k); cir(g, x, y, lerp(28, 21, k) + (k > .9 ? 4 * Math.sin(t * 15 + i) : 0), C[i % 4], k > .9 ? 0 : 8); if (k > .9) cir(g, x, y, 8, '#fff', 0); }); }, items: [sayT('ఒక్కో గోలీ = ఒక్కో చుక్క!', 0, 5.5, 0.67, '#1f9d4d')], shake: [1.67] });
}
