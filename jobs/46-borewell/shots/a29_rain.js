// Send rain water into the ground and the cracks fill again.
import { Wd, art, boreW, clamp01, crackW, dropT, ez, h1, lerp, look, pk, poly, rainT, sayT, tagT } from './bore.js';
export async function build({ dur = 3.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.23 pop 1.93 ding 2.73
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(60, 1000, ez((t - 1.33) / 1.5)), lerp(1, .78, ez((t - 1.33) / 1.5)), () => { boreW(g, t, { wet: 0 }); rainT(g, t, -700, 0, 90, -300, 1400); poly(g, [[380, 0], [700, 0], [650, 200], [430, 200]], '#2f8fd6', 13); for (let i = 0; i < 40; i++) { const q = (h1(i) + t * .6) % 1, x = 540 + (h1(i + 3) - .5) * 300; dropT(g, x + Math.sin(q * 9 + i) * 30, lerp(220, 1700, q), 17, '#5cc4ff', null, 4); } const k = clamp01((t - 1.93) / 1.2); if (k > 0) { g.globalAlpha = k; crackW(g, 1); g.globalAlpha = 1; } tagT(g, 'ఇంకుడు గుంత', 830, 120, 668, 90, '#fff', pk(t, 0.83), 54); }), items: [sayT('వాన నీళ్ళు భూమిలోకి', 0, 5.5, 0.23, '#2f7fd0', { hide: 1.83 }), sayT('పగుళ్ళు మళ్ళీ నిండుతాయి', 0, 5.5, 1.87, '#1f9d4d')] });
}
