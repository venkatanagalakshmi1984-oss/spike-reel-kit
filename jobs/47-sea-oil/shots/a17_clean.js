// That is why the sea water does not mix.
import { Wd, art, dropT, line, pk, rr, sayT, skyT, tagT, tickT } from './seaoil.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.77 ding 1.37
  return art(stage, dur, { bg: g => skyT(g, 1920, '#2f95d2', '#0e4f86'), fg: (g, t) => { rr(g, 400, -40, 280, 2000, 0, '#eef3f6', INK, 20); g.fillStyle = '#17120e'; g.fillRect(450, -40, 180, 2000); line(g, [[540, -40], [540, 2000]], INK, 84); line(g, [[540, -40], [540, 2000]], '#c9d2da', 58); for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1; dropT(g, 540 + s * (270 + Math.abs(Math.sin(t * 3 + i)) * 50), 440 + Math.floor(i / 2) * 230, 76, '#5cc4ff', 's', 10); } tickT(g, 540, 720, 130, pk(t, 1.37)); tagT(g, 'నీళ్ళు బయటే', 540, 1120, null, null, '#2f7fd0', pk(t, 1.11), 62); }, items: [sayT('నీళ్ళు కలవవు!', 0, 5.5, 0.77, '#1f9d4d')] });
}
