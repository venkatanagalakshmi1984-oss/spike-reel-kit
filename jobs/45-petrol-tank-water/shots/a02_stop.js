// The water gets into your bike: the bike may stop.
import { Wd, art, boom, cir, clamp01, cloudT, dropT, ez, line, ridT, rr, sayT, skyT } from './fuel.js';
export async function build({ dur = 3.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.07 boom 1.82
  return art(stage, dur, { bg: g => { skyT(g, 1000); cloudT(g, 220, 420); cloudT(g, 840, 360, 1.2); g.fillStyle = '#7cc46a'; g.fillRect(0, 900, 1080, 300); g.fillStyle = '#59616a'; g.fillRect(0, 1020, 1080, 900); line(g, [[0, 1020], [1080, 1020]], INK, 12); }, fg: (g, t) => { const s = clamp01((t - 1.27) / .6), x = 540 - 260 * (1 - ez((t - -0.01) / 1.5)); for (let i = 0; i < 5; i++) { const X = 1200 - ((t < 1.77 ? t : 1.77) * 900 + i * 300) % 1500; rr(g, X, 1180, 150, 20, 8, '#fff'); } ridT(g, x + (s ? Math.sin(t * 50) * 4 * (1 - s) : 0), 1110, 1.28, 'babai', t > 1.67 ? 'o' : 'h', { c: '#e63946', spin: Math.min(t, 1.77) * 12 }); if (t < 1.57) for (let i = 0; i < 3; i++) dropT(g, 620 - i * 10, 360 + ((t * 1.5 + i / 3) % 1) * 360, 24, '#2f8fd6'); if (t > 1.77) for (let i = 0; i < 4; i++) { const q = (t * .8 + i / 4) % 1; cir(g, 250 - q * 120, 1030 - q * 170, 26 + q * 44, 'rgba(90,96,104,' + (.7 * (1 - q)) + ')', 0); } }, items: [sayT('బండి ఆగిపోవచ్చు!', 0, 5.5, 1.73, '#e01b1b')], shake: [1.82] });
}
