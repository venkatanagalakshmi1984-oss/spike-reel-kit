// First enemy: gas!
import { Wd, art, boom, flatT, gasT, pk, sayT } from './coal.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx boom 1.12
  return art(stage, dur, { bg: g => flatT(g, '#eaf7c4', '#5d8f3a'), fg: (g, t) => { for (let i = 0; i < 5; i++) gasT(g, 540 + Math.cos(i * 1.26 + .5 + t * .5) * 410, 800 + Math.sin(i * 1.26 + .5 + t * .5) * 420, .46 * pk(t, 1.07 + i * .05)); gasT(g, 540, 800, 2.1 * pk(t, 0.27) * (1 + .03 * Math.sin(t * 8)), 'a'); }, items: [sayT('శత్రువు 1: గ్యాస్!', 0, 5.5, 0.33, '#e01b1b')], shake: [1.12] });
}
