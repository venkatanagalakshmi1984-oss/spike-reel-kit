// They work there, eat there, sleep there.
import { Wd, art, at, bedT, flatT, pk, plateT, rr, sayT, txtT, workT } from './seaoil.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.15 pop 1.05 pop 1.95
  return art(stage, dur, { bg: g => flatT(g, '#cfe6ff', '#4b87c0'), fg: (g, t) => { at(g, 290, 590, pk(t, 0.10), () => { rr(g, -230, -240, 460, 480, 40, '#fff', INK, 16); workT(g, 0, 150, 330, 'h', 'hold'); txtT(g, 'పని', 0, 196, 62, INK); }); at(g, 790, 590, pk(t, 1.00), () => { rr(g, -230, -240, 460, 480, 40, '#fff', INK, 16); plateT(g, 0, 10, 1.15); txtT(g, 'భోజనం', 0, 180, 62, INK); }); at(g, 540, 1060, pk(t, 1.90), () => { rr(g, -310, -190, 620, 350, 40, '#fff', INK, 16); bedT(g, 0, 56, 1.2); txtT(g, 'నిద్ర', 180, -130, 62, INK); txtT(g, 'z', -40, -130 - Math.sin(t * 4) * 8, 60, '#2f7fd0'); }); }, items: [sayT('అన్నీ అక్కడే!', 0, 5.5, 0.20, '#8338ec')] });
}
