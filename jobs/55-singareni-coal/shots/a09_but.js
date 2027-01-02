// But in our Singareni...
import { Wd, art, at, cloudT, headG, line, pk, rr, sayT, skyT, txtT, workT } from './coal.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx ding 0.17 pop 0.67
  return art(stage, dur, { bg: g => { skyT(g, 1010, '#4fb0f2', '#fff3cf'); cloudT(g, 850, 420, 1); cloudT(g, 120, 520, .8); g.fillStyle = '#7cc06a'; g.fillRect(0, 1000, 1080, 200); g.fillStyle = '#b98f5e'; g.fillRect(0, 1130, 1080, 800); line(g, [[0, 1000], [1080, 1000]], INK, 12); line(g, [[0, 1130], [1080, 1130]], INK, 11); }, fg: (g, t) => { at(g, 120, 1004, .95, () => headG(g, t)); at(g, 785, 560, .9 * pk(t, 0.57), () => { for (const X of [-130, 130]) line(g, [[X, 60], [X, 210]], INK, 18); rr(g, -270, -92, 540, 174, 30, '#1f9d4d', INK, 17); txtT(g, 'సింగరేణి', 0, 2, 122, '#fff', 480); }); for (let i = 0; i < 6; i++) { const X = ((i * 220 + t * 150) % 1320) - 120; workT(g, X, 1218 + Math.abs(Math.sin(t * 8 + i)) * -14, 320, 'h', i % 2 ? 'hold' : 'down', ['#ff8a1a', '#2f7fd0', '#1f9d4d'][i % 3]); } }, items: [sayT('కానీ... ఆపగలరు!', 0, 5.5, 0.13, '#1f9d4d')] });
}
