// This strong pipe stops the water and the soil.
import { Wd, art, boom, dropT, look, pk, railT, sayT, seaW, tagT } from './utrain.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.73 pop 1.53 boom 2.43
  return art(stage, dur, { fg: (g, t) => { look(g, 540, 940, 1.08, () => { seaW(g, t, { tun: 1, y: 1110 }); railT(g, 300 + t * 90, 1200, .78, { n: 3, m: 'h' }); }, 800); for (let i = 0; i < 4; i++) { const b = Math.abs(Math.sin((t + i * .2) * 5)) * 60; dropT(g, 150 + i * 130, 790 - b, 44 * pk(t, 0.63 + i * .08), '#3aa0ea', 'a'); } tagT(g, 'మట్టి', 830, 790, 830, 840, '#8a6a44', pk(t, 1.43), 62); tagT(g, 'నీళ్ళు', 250, 620, null, null, '#2f7fd0', pk(t, 0.73), 62); }, items: [sayT('ఇదే గట్టి గొట్టం!', 0, 5.5, 2.33, '#e01b1b')], shake: [2.43] });
}
