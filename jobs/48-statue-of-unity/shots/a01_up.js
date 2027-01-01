// The world's tallest statue is in our own country.
import { Wd, art, ez, flagT, landT, lerp, look, pk, sayT, statT } from './statue.js';
export async function build({ dur = 3.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx whoosh 0.30 pop 2.30
  return art(stage, dur, { fg: (g, t) => { const k = ez((t - 0.30) / 2); look(g, 540, lerp(1020, 690, k), lerp(1.9, 1, k), () => { landT(g); statT(g, 540, 1190, .88); }, lerp(760, 760, k)); flagT(g, 860, 640, pk(t, 2.30), t); }, items: [sayT('ప్రపంచంలోనే ఎత్తైనది!', 0, 5.5, 0.98, '#e01b1b', { hide: 2.30 }), sayT('మన దేశంలోనే!', 0, 5.5, 2.34, '#1f9d4d')] });
}
