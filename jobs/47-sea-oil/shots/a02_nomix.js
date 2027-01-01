// And without sea water mixing in!
import { Wd, art, boom, crossT, dropT, h1, pk, rr, sayT, skyT, tagT } from './seaoil.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.93 boom 1.83
  return art(stage, dur, { bg: g => skyT(g, 1920, '#2f95d2', '#0e4f86'), fg: (g, t) => { rr(g, 400, -40, 280, 2000, 0, '#eef3f6', INK, 20); g.fillStyle = '#2a1d14'; g.fillRect(452, -40, 176, 2000); for (let i = 0; i < 16; i++) { const y = 1900 - ((h1(i) + t * .5) % 1) * 1900; g.fillStyle = 'rgba(255,255,255,.2)'; g.beginPath(); g.ellipse(480 + h1(i + 3) * 120, y, 11, 30, 0, 0, 7); g.fill(); } tagT(g, 'ఆయిల్', 540, 1130, null, null, '#fff', pk(t, 0.18), 50); for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, hit = Math.abs(Math.sin(t * 5 + i)) * 46; dropT(g, 540 + s * (240 + hit + 40), 420 + i * 130, 62, '#5cc4ff', i % 3 ? 'a' : 'o', 10); } crossT(g, 190, 1010, 74, pk(t, 1.83)); crossT(g, 890, 1010, 74, pk(t, 1.83)); }, items: [sayT('సముద్రపు నీళ్ళు కలవకుండా!', 0, 5.5, 0.93, '#2f7fd0')] });
}
