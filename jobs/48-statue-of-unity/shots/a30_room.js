// At 153 metres there is a room where people stand and look.
import { Wd, art, at, ez, headD, landT, lerp, line, look, pk, rr, sayT, statT, tagT } from './statue.js';
export async function build({ dur = 4.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 1.17 pop 2.57 pop 3.57
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 1.67) / .9); look(g, 540, lerp(690, 560, k), lerp(1, 2.3, k), () => { landT(g); statT(g, 540, 1190, .88, { in: () => { if (t > 0.97) { rr(g, -112, -760, 224, 112, 10, '#8fd6fb', INK, 10); for (let i = 0; i < 4; i++) { const q = pk(t, 2.37 + i * .12); if (q > 0) at(g, -75 + i * 50, -650, q, () => { rr(g, -15, -46, 30, 44, 9, ['#e01b1b', '#ffd23c', '#1f9d4d', '#8338ec'][i], INK, 5); headD(g, 0, -64, 20, ['guy', 'pinni', 'babai', 'kid'][i], 'h'); }); } line(g, [[-108, -682], [108, -682]], '#fff', 7); } } }); if (k < .3) { line(g, [[780, 1190], [780, 530]], INK, 20); line(g, [[780, 1190], [780, 530]], '#ffd23c', 9); line(g, [[690, 530], [820, 530]], INK, 12); tagT(g, '153 మీ', 900, 640, null, null, '#e01b1b', pk(t, 0.67), 54); } }); }, items: [sayT('153 మీటర్ల ఎత్తులో...', 0, 5.5, 0.67, '#2f7fd0', { hide: 2.41 }), sayT('జనం చూసే గది!', 0, 5.5, 2.45, '#1f9d4d')] });
}
