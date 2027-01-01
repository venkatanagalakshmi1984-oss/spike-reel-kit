// They tied it from behind to the rock with steel ropes!
import { AX, AY, Wd, archT, art, boom, ez, gorgeT, lerp, line, pk, rr, sayT, tagT } from './chenab.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx zap 0.73 zap 1.13 boom 2.83 ding 3.53
  return art(stage, dur, { bg: g => gorgeT(g), fg: (g, t) => { archT(g, .74, .74); for (let i = 0; i < 4; i++) { const k = ez((t - 0.43 - i * .18) / .35); if (k > 0) for (const s of [0, 1]) { const u = .1 + i * .085, U = s ? 1 - u : u, x0 = s ? 1030 : 50, y0 = 520 + i * 22; line(g, [[x0, y0], [lerp(x0, AX(U), k), lerp(y0, AY(U) - 20, k)]], INK, 15); line(g, [[x0, y0], [lerp(x0, AX(U), k), lerp(y0, AY(U) - 20, k)]], '#ffe14a', 7); } } for (const s of [0, 1]) rr(g, s ? 985 : 25, 490, 70, 130, 10, '#59636b', INK, 13); tagT(g, 'ఉక్కు తాళ్ళు', 540, 480, 330, 620, '#ffd23c', pk(t, 1.03), 62); tagT(g, 'కొండ రాయి', 250, 780, 80, 640, '#fff', pk(t, 2.03), 56); }, items: [sayT('వెనక నుంచి కట్టేశారు!', 0, 5.5, 0.53, '#1f9d4d')] });
}
