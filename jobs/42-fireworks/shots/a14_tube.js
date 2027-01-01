// They put it in a tube and send it to the sky, whoosh!
import { Wd, art, ballT, cir, ez, h1, lerp, nightT, pk, sayT, tagT, tubT2 } from './fire.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.63 whoosh 1.23 rush 2.83
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { const up = ez((t - 2.73) / .8), dn = ez((t - 0.53) / .6); if (t < 2.73) { g.save(); g.beginPath(); g.rect(0, 0, 1080, 830); g.clip(); ballT(g, 540, lerp(560, 1000, dn), .68); g.restore(); } tubT2(g, 540, 1190, 1); if (up > 0) { const Y = lerp(780, 330, up); for (let i = 0; i < 16; i++) cir(g, 540 + (h1(i) - .5) * 60, lerp(Y + 90, 830, i / 16), 30 * (1 - i / 22), 'rgba(255,200,110,.75)', 0); ballT(g, 540, Y, .68, 'o'); } tagT(g, 'గొట్టం', 250, 1000, 440, 1000, '#fff', pk(t, 0.43), 70); }, items: [sayT('గొట్టంలో పెట్టి పైకి!', 0, 5.5, 0.43, '#e01b1b', { hide: 2.73 }), sayT('జుయ్య్!', 0, 5.5, 2.77, '#1f9d4d')], shake: [[2.83, .05]] });
}
