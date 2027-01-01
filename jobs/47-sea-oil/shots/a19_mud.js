// While it turns, they pump in a special mud.
import { Wd, art, at, curvT, ez, lerp, look, pk, rig, rr, sayT, seaW, tagT, txtT } from './seaoil.js';
export async function build({ dur = 4.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.43 pop 2.43 pop 3.33
  return art(stage, dur, { fg: (g, t) => look(g, 540, lerp(-60, 1100, ez((t - 2.03) / 1.9)), lerp(.8, 1.2, ez((t - 2.03) / 1.9)), () => { seaW(g, t, { rig: 1, riser: 905, hole: 1440, rod: 1430, mud: t > 1.33 ? 1 : 0, mudbg: t > 1.83 ? 1 : 0 }); at(g, 250, -290, pk(t, 1.33), () => { rr(g, -130, -150, 230, 150, 16, '#8a5a2e', INK, 13); txtT(g, 'బురద', -15, -74, 68, '#fff'); }); curvT(g, [[350, -360], [440, -380, 470, -560], [500, -660, 536, -640]], '#8a5a2e', 18, 12); tagT(g, 'బురద కిందకి', 750, 1120, 548, 1160, '#8a6a44', pk(t, 3.23), 50); }), items: [sayT('ప్రత్యేకమైన బురద', 0, 5.5, 2.33, '#8a6a44')] });
}
