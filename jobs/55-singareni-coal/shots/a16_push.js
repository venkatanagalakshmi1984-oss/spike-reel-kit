// They send good air down and push the gas out.
import { Wd, art, clamp01, pk, sayT, tagT, ventT } from './coal.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.27 rush 1.97 ding 2.87
  return art(stage, dur, { fg: (g, t) => { const u = clamp01((t - 1.67) / 1.5); ventT(g, t, { go: u > 0 ? u : undefined, m: t > 2.67 ? 'h' : 's' }); tagT(g, 'మంచి గాలి', 520, 640, 250, 700, '#2f7fd0', pk(t, 0.67), 62); tagT(g, 'గ్యాస్ బయటికి', 540, 790, 830, 720, '#1f9d4d', pk(t, 2.07), 58); }, items: [sayT('పైనుంచి మంచి గాలి', 0, 5.5, 0.17, '#2f7fd0', { hide: 1.87 }), sayT('గ్యాస్ బయటికి!', 0, 5.5, 1.91, '#1f9d4d')] });
}
