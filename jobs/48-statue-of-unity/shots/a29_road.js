// The road in front of our house is still not finished!
import { Wd, art, at, boom, cir, cloudT, ell, h1, line, personD, poly, rr, sayT, skyT, txtT } from './statue.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.33 pop 1.73
  return art(stage, dur, { bg: g => { skyT(g, 1000); cloudT(g, 850, 420, 1.1); g.fillStyle = '#b98a4e'; g.fillRect(0, 1000, 1080, 920); line(g, [[0, 1000], [1080, 1000]], INK, 12); rr(g, 60, 640, 420, 360, 10, '#ffe3b8', INK, 16); poly(g, [[10, 650], [270, 450], [530, 650]], '#e0592a', 17); rr(g, 220, 790, 100, 210, 8, '#8a4a22', INK, 13); for (const X of [100, 360]) rr(g, X, 740, 86, 86, 8, '#bfe6fa', INK, 12); for (const [x, y, a, b] of [[300, 1130, 170, 44], [760, 1180, 210, 52], [560, 1080, 90, 24]]) { ell(g, x, y, a, b, '#5f4020', 13); } for (let i = 0; i < 16; i++) cir(g, 60 + i * 66, 1060 + h1(i) * 190, 12 + h1(i + 2) * 12, '#98a0a7', 7); }, fg: (g, t) => { at(g, 860, 1010, 1, () => { line(g, [[-90, 0], [-90, -130]], INK, 26); line(g, [[90, 0], [90, -130]], INK, 26); rr(g, -180, -290, 360, 170, 16, '#ffd23c', INK, 15); txtT(g, 'పని', 0, -236, 62, INK); txtT(g, 'జరుగుతోంది', 0, -166, 50, INK); }); personD(g, 600, 1040, 420, 'babai', 'a', 'open'); }, items: [sayT('మా రోడ్డు ఇంకా అవ్వలేదు!', 0, 5.5, 0.83, '#e01b1b')] });
}
