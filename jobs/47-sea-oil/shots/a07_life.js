// Crores of years ago, tiny sea creatures...
import { Wd, art, germT, h1, line, pk, sayT, skyT, soilT } from './seaoil.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.23 pop 1.83 pop 2.23
  return art(stage, dur, { bg: g => { skyT(g, 1920, '#6fd0f0', '#1c6fa6'); soilT(g, 0, 1230, 1080, 1920, '#d8b06a', '#9a6b3a', 3); line(g, [[0, 1230], [1080, 1230]], INK, 12); }, fg: (g, t) => { for (let i = 0; i < 17; i++) germT(g, 130 + (i % 4) * 270 + Math.sin(t * 1.4 + i) * 34, 400 + Math.floor(i / 4) * 170 + Math.cos(t * 1.7 + i * 2) * 30, (.75 + h1(i) * .5) * (i < 6 ? 1 : pk(t, 1.63 + i * .05)), i, t); }, items: [sayT('కోట్ల ఏళ్ళ క్రితం...', 0, 5.5, 0.19, '#8338ec', { hide: 1.73 }), sayT('చిన్న సముద్ర జీవులు', 0, 5.5, 1.77, '#1f9d4d')] });
}
