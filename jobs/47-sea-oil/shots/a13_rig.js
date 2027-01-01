// Step two: a huge iron town called a rig.
import { Wd, art, boom, cir, clamp01, ez, h1, lerp, look, rigS, sayT, seaW } from './seaoil.js';
export async function build({ dur = 4.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.27 whoosh 1.87 boom 2.97 pop 3.67
  return art(stage, dur, { fg: (g, t) => look(g, 540, 130, .68, () => { seaW(g, t); const y = lerp(-1900, 0, ez((t - 1.47) / 1.4) ** 1.5); g.save(); g.translate(0, y); rigS(g, t); g.restore(); if (t > 2.87) for (let i = 0; i < 12; i++) { const q = clamp01((t - 2.87) * 1.1); cir(g, 540 + (i - 5.5) * 90, 880 - Math.sin(q * 3) * 60 - h1(i) * 40, 50 * (1 - q) + 1, '#d8b06a', 0); } }), items: [sayT('2. రిగ్ పెట్టడం', 0, 5.5, 0.27, '#e01b1b', { hide: 3.47 }), sayT('పెద్ద ఇనుప ఊరు!', 0, 5.5, 3.51, '#8338ec')], shake: [2.97] });
}
