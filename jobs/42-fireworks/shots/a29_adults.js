// Children: only when grown ups are there.
import { Wd, art, nightT, personD, pk, sayT, sparT, tickT } from './fire.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx pop 0.47 ding 1.67
  return art(stage, dur, { bg: g => nightT(g), fg: (g, t) => { personD(g, 260, 1240, 640, 'nani', 'h', 'down'); personD(g, 810, 1240, 620, 'babai', 'h', 'down'); personD(g, 540, 1240, 400, 'kid', 'h', 'hold'); sparT(g, 640, 890, .6, t); tickT(g, 540, 560, 100, pk(t, 1.57)); }, items: [sayT('పెద్దవాళ్ళు ఉన్నప్పుడే!', 0, 5.5, 0.47, '#1f9d4d')] });
}
