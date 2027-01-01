// As tall as a building of about sixty floors.
import { Wd, art, boom, ez, landT, line, pk, sayT, statT, tagT, towT } from './statue.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.73 boom 1.83
  return art(stage, dur, { bg: g => landT(g), fg: (g, t) => { const k = ez((t - 0.63) / 1.2); g.save(); g.beginPath(); g.rect(0, 0, 1080, 1196); g.clip(); towT(g, 790, 1190 + 900 * (1 - k), 300, 880); g.restore(); statT(g, 330, 1190, .88); line(g, [[200, 308], [960, 308]], '#e01b1b', 10 * pk(t, 1.93) + .01); tagT(g, '60 అంతస్తులు', 790, 1120, null, null, '#e01b1b', pk(t, 1.18), 58); }, items: [sayT('60 అంతస్తుల ఎత్తు!', 0, 5.5, 0.83, '#e01b1b')], shake: [1.83] });
}
