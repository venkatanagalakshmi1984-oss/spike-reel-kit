// The crack is found: a festival for the whole family.
import { Wd, art, boom, cloudT, h1, houseT, line, personD, rr, sayT, skyT, spoutT } from './bore.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.47 pop 1.37 boom 2.07
  return art(stage, dur, { bg: g => { skyT(g, 1100); cloudT(g, 200, 400); cloudT(g, 880, 360, 1.1); g.fillStyle = '#6fb75f'; g.fillRect(0, 1060, 1080, 900); line(g, [[0, 1060], [1080, 1060]], INK, 12); houseT(g, 540, 1062, 1.7); }, fg: (g, t) => { spoutT(g, t, 940, 1080, 560, '#4aa3dd', .7, 44); for (const [i, x, k, h] of [[0, 130, 'babai', 470], [1, 330, 'pinni', 440], [2, 540, 'kid', 320], [3, 740, 'tata', 460]]) personD(g, x, 1190 - Math.abs(Math.sin(t * 8 + i)) * 46, h, k, 'h', 'up'); for (let i = 0; i < 30; i++) { const q = (h1(i) + t * .5) % 1; rr(g, h1(i + 5) * 1080, 280 + q * 800, 18, 26, 4, ['#e01b1b', '#ffd23c', '#1f9d4d', '#8338ec'][i % 4], INK, 4); } }, items: [sayT('పగులు దొరికింది!', 0, 5.5, 0.07, '#1f9d4d', { hide: 1.31 }), sayT('ఇంట్లో పండగే!', 0, 5.5, 1.35, '#e01b1b')] });
}
