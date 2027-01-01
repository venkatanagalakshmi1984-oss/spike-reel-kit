// Big machines make those rocks as soft as wheat flour.
import { Wd, art, at, boulT, cir, clamp01, h1, millT, pk, poly, powT, roomT, sayT, tagT } from './mine.js';
export async function build({ dur = 4.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.67 pop 2.47 ding 3.57
  return art(stage, dur, { bg: g => roomT(g, '#cfd8e0', 1180, '#8b98a5'), fg: (g, t) => { millT(g, 540, 720 + Math.sin(t * 40) * 3, 1, t); poly(g, [[120, 420], [330, 420], [270, 560], [200, 560]], '#59636b', 15); for (let i = 0; i < 5; i++) { const q = (h1(i) + t * 1.3) % 1; at(g, 225 + (h1(i + 3) - .5) * 60, 290 + q * 150, .12 * (1 - q * .2), () => boulT(g, 0, 0, 1, null, 8), i); } const k = clamp01((t - 0.87) / 2.4); for (let i = 0; i < 26; i++) { const q = (h1(i) + t * 1.4) % 1; if (k > 0) cir(g, 880 + (h1(i + 2) - .5) * 46, 800 + q * 340, 7, i % 6 ? '#aab2b8' : '#ffc928', 0); } powT(g, 880, 1180, 330 * k + 1, 150 * k + 1, '#c3c9ce', 12); tagT(g, 'గోధుమ పిండి లాగా', 340, 1110, null, null, '#fff', pk(t, 2.37), 50); }, items: [sayT('పెద్ద మెషిన్లు', 0, 5.5, 0.17, '#2f7fd0', { hide: 3.37 }), sayT('చాలా మెత్తగా!', 0, 5.5, 3.41, '#1f9d4d')], shake: [[0.77, .03], [1.77, .03]] });
}
