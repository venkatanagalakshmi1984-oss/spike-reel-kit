// The drill goes inside that pipe.
import { Wd, art, bitT, ez, fishT, lerp, line, pk, rr, sayT, skyT, tagT } from './seaoil.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.27 pop 1.47
  return art(stage, dur, { bg: g => skyT(g, 1920, '#2f95d2', '#0e4f86'), fg: (g, t) => { fishT(g, 170 + t * 20, 620, 1.4, '#ff8a1a'); fishT(g, 930 - t * 20, 980, 1.3, '#ffd23c', -1); rr(g, 370, -40, 340, 2000, 0, '#eef3f6', INK, 20); g.fillStyle = '#17120e'; g.fillRect(420, -40, 240, 2000); const y = lerp(420, 1120, ez((t - 0.47) / 1.8)); line(g, [[540, -40], [540, y - 300]], INK, 90); line(g, [[540, -40], [540, y - 300]], '#c9d2da', 62); bitT(g, 540, y, 1.7, t * 1.4, 'h'); tagT(g, 'డ్రిల్', 860, 560, 575, 560, '#fff', pk(t, 1.32), 62); tagT(g, 'పైపు', 200, 800, 392, 800, '#e01b1b', pk(t, 0.77), 62); }, items: [sayT('పైపు లోపలే డ్రిల్', 0, 5.5, 0.87, '#8338ec')] });
}
