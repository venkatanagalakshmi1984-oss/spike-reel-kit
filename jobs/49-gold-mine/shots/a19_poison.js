// That liquid is called cyanide: a very dangerous poison.
import { Wd, art, boom, dangT, flatT, pk, sayT, tagT } from './mine.js';
export async function build({ dur = 3.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.03 boom 2.23
  return art(stage, dur, { bg: g => flatT(g, '#ffd0c4', '#9a1710'), fg: (g, t) => { dangT(g, 540, 800, 1.35 * pk(t, 0.33) * (1 + .03 * Math.sin(t * 12))); tagT(g, 'దగ్గరికి వెళ్ళకూడదు', 540, 1170, null, null, '#1c1612', pk(t, 2.23), 62); }, items: [sayT('పేరు సైనైడ్', 0, 5.5, 0.73, '#4a4f57', { hide: 1.73 }), sayT('ప్రమాదకరమైన విషం!', 0, 5.5, 1.77, '#e01b1b')], shake: [2.23] });
}
