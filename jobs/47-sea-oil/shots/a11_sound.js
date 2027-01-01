// From a ship they send a big sound down.
import { Wd, art, boom, boomT, ez, lerp, look, pk, sayT, seaW, shipT } from './seaoil.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.87 boom 1.67
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(480, 1150, ez((t - 1.27) / 1.2)), .62, () => { seaW(g, t); shipT(g, 540, 10 + Math.sin(t * 3) * 8, 1, '#e63946'); if (t > 0.77) for (let i = 0; i < 6; i++) { const r = (t - 0.77 - i * .26) * 1100; if (r > 0 && r < 2100) { g.beginPath(); g.arc(540, 60, r + 60, .9, Math.PI - .9); g.lineWidth = 34; g.strokeStyle = '#1c1612'; g.stroke(); g.lineWidth = 20; g.strokeStyle = '#ffd23c'; g.stroke(); } } boomT(g, 'ధమ్!', 900, 230, 130, pk(t, 0.87, 2.67)); }, 760), items: [sayT('పెద్ద శబ్దం కిందకి', 0, 5.5, 0.77, '#2f7fd0')], shake: [0.87] });
}
