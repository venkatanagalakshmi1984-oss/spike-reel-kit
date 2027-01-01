// At last it comes to the plant that cleans water.
import { MUD, Wd, art, at, ell, pk, plantB, poly, rr, sayT, tankT, txtT, wpipeT } from './drain.js';
export async function build({ dur = 3.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 1.07 ding 2.17
  return art(stage, dur, { bg: g => { plantB(g); rr(g, 300, 480, 480, 226, 8, '#e9eef2', INK, 16); poly(g, [[270, 484], [810, 484], [770, 420], [310, 420]], '#2f7fd0', 15); for (let i = 0; i < 4; i++) rr(g, 340 + i * 108, 560, 74, 70, 6, '#8fd6fb', INK, 10); for (const X of [140, 940]) { rr(g, X - 80, 560, 160, 146, 10, '#b9c2ca', INK, 15); ell(g, X, 560, 80, 24, '#3aa0ea', 13); } }, fg: (g, t) => { wpipeT(g, [[-60, 920], [380, 980], [540, 960], [540, 800]], 90, MUD, t, 1); tankT(g, 760, 1130, 420, 240, .7, '#3aa0ea', t); at(g, 540, 660, pk(t, 1.47), () => { rr(g, -300, -62, 600, 124, 40, '#fff', INK, 13); txtT(g, 'నీళ్ళు శుభ్రం', 0, 6, 76, '#1f9d4d'); }); }, items: [sayT('ప్లాంట్‌కి వస్తాయి', 0, 5.5, 1.97, '#2f7fd0')] });
}
