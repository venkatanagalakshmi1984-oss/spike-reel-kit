// The lower water jumps farther!
import { Wd, art, boom, bottT, ez, jetW, pk, roomT, rr, sayT, tagT } from './sagar.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.20 rush 0.50 boom 1.30
  return art(stage, dur, { bg: g => roomT(g, '#d9f2dc', 1180), fg: (g, t) => { bottT(g, 210, 1090, .95, t); rr(g, 60, 1090, 300, 90, 8, '#b5793f', INK, 15); const k = ez((t - 0.15) / .35); jetW(g, 336, 672, 190, 490, k, t); jetW(g, 336, 986, 560, 176, k, t); tagT(g, 'దగ్గర', 620, 740, 500, 850, '#fff', pk(t, 0.70), 62); tagT(g, 'దూరం!', 810, 920, 800, 1060, '#e01b1b', pk(t, 1.20), 74); }, items: [sayT('కింద నీళ్ళే దూరం!', 0, 5.5, 0.40, '#e01b1b')] });
}
