// It has three jobs.
import { Wd, art, at, boom, cir, ell, faceT, flatT, pk, sayT, txtT } from './seaoil.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 0.48 pop 0.83
  return art(stage, dur, { bg: g => flatT(g, '#ffe9c2', '#c98a4e'), fg: (g, t) => { at(g, 340, 860, 1 + .02 * Math.sin(t * 9), () => { ell(g, 0, 150, 270, 90, '#8a5a2e', 18); g.beginPath(); g.ellipse(0, 30, 210, 190, 0, 0, 7); g.fillStyle = '#a8733f'; g.fill(); g.lineWidth = 18; g.strokeStyle = INK; g.stroke(); faceT(g, 0, 20, 130, 'h'); for (const [x, y] of [[-130, -60], [120, -80], [150, 90]]) cir(g, x, y, 22, '#c89058', 0); }); at(g, 800, 760, pk(t, 0.43), () => { cir(g, 0, 0, 190, '#e01b1b', 20); txtT(g, '3', 0, 20, 280, '#fff'); }); txtT(g, 'పనులు', 815, 1040, 92 * Math.max(.01, pk(t, 0.73)), INK); }, items: [sayT('బురదకి 3 పనులు!', 0, 5.5, 0.13, '#8338ec')], shake: [0.48] });
}
