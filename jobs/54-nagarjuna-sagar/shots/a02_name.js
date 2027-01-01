// Nagarjuna Sagar dam!
import { Wd, art, at, boom, frontT, pk, rr, sayT, txtT } from './sagar.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.27 ding 1.27
  return art(stage, dur, { fg: (g, t) => { frontT(g, t, { gt: 1 }); at(g, 540, 480, pk(t, 0.21), () => { rr(g, -400, -92, 800, 184, 50, '#1c1612', '#fff', 12); txtT(g, 'నాగార్జున సాగర్', 0, 8, 104, '#ffd23c', 720); }); }, items: [sayT('ఇది ఏ డ్యామ్?', 0, 5.5, 0.07, '#2f7fd0')] });
}
