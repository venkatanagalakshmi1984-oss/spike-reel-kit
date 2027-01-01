// How much water? Over a hundred and twenty litres in one second!
import { Wd, arrT, art, at, boom, cir, dropT, ez, flatT, line, pk, rr, sayT, txtT } from './atal.js';
export async function build({ dur = 4.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.33 rush 1.63 boom 3.43
  return art(stage, dur, { bg: g => flatT(g, '#d8f3ff', '#4b9fd8'), fg: (g, t) => { at(g, 290, 700, pk(t, 0.93), () => { cir(g, 0, 0, 170, '#fff', 22); rr(g, -34, -230, 68, 50, 10, '#e01b1b', INK, 13); for (let i = 0; i < 12; i++) { const a = i * .5236; line(g, [[Math.sin(a) * 130, -Math.cos(a) * 130], [Math.sin(a) * 148, -Math.cos(a) * 148]], INK, 9); } const a = (t - 0.93) * 2; line(g, [[0, 0], [Math.sin(a) * 110, -Math.cos(a) * 110]], '#e01b1b', 16); cir(g, 0, 0, 16, INK, 0); txtT(g, '1 సెకను', 0, 250, 74, INK); }); arrT(g, 480, 700, 610, 700, '#ffd23c', 40, ez((t - 2.23) / .3)); at(g, 800, 700, pk(t, 2.33), () => { dropT(g, 0, 0, 180, '#3aa0ea', null); txtT(g, '120+', 0, 30, 130, INK); txtT(g, 'లీటర్లు', 0, 300, 82, INK); }); }, items: [sayT('ఎంత నీళ్ళు?', 0, 5.5, 0.27, '#8338ec')], shake: [3.48] });
}
