// Below: darkness!
import { FY, Wd, art, cir, ez, galT, lamp, sayT, workT } from './coal.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.87
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 0.27) / .5), A = .03 * Math.sin(t * 3); galT(g, t, { lamp: k > .5 ? 0 : 1 }); const X = 300, Y = 695; g.save(); g.beginPath(); g.rect(0, 0, 1080, 1920); g.moveTo(X + 20, Y); g.lineTo(1120, 640 + A * 900); g.lineTo(1120, 1130 + A * 900); g.closePath(); g.fillStyle = `rgba(4,4,8,${.25 + .68 * k})`; g.fill('evenodd'); g.restore(); if (k > .1) { g.fillStyle = 'rgba(255,240,170,.2)'; g.beginPath(); g.moveTo(X + 20, Y); g.lineTo(1120, 640 + A * 900); g.lineTo(1120, 1130 + A * 900); g.fill(); } workT(g, 290, FY - 4, 480, 's', 'down'); cir(g, 290, 690, 24, '#fff6c8', 8); }, items: [sayT('కింద... చీకటి!', 0, 5.5, 0.79, '#4a4f57')] });
}
