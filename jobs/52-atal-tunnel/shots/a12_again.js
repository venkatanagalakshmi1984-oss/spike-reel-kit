// Again holes, again rocks!
import { Wd, art, at, flatT, pk, poly, rr, sayT, txtT } from './atal.js';
export async function build({ dur = 2.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.10 pop 1.20
  return art(stage, dur, { bg: g => flatT(g, '#ffe9c2', '#c98a4e'), fg: (g, t) => { const a = t * 2.2; for (let i = 0; i < 2; i++) { g.save(); g.translate(540, 800); g.rotate(a + i * Math.PI); g.beginPath(); g.arc(0, 0, 350, .55, 2.5); g.lineWidth = 70; g.strokeStyle = INK; g.stroke(); g.lineWidth = 44; g.strokeStyle = '#e01b1b'; g.stroke(); g.translate(Math.cos(2.5) * 350, Math.sin(2.5) * 350); g.rotate(2.5); poly(g, [[-86, 0], [0, 110], [86, 0]], '#e01b1b', 15); g.restore(); } at(g, 540, 690, pk(t, 0.10), () => { rr(g, -210, -74, 420, 148, 40, '#fff', INK, 13); txtT(g, 'రంధ్రాలు', 0, 4, 84, INK); }); at(g, 540, 900, pk(t, 1.20), () => { rr(g, -210, -74, 420, 148, 40, '#fff', INK, 13); txtT(g, 'రాళ్ళు', 0, 4, 84, INK); }); }, items: [sayT('మళ్ళీ మళ్ళీ!', 0, 5.5, 0.10, '#8338ec')] });
}
