// The same air blows the powder up.
import { Wd, arrT, art, boreW, ez, look, pk, sayT, tagT } from './bore.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  // fx rush 0.13 pop 0.83 pop 1.93
  return art(stage, dur, { fg: (g, t) => look(g, 540, 780, 1.35, () => { boreW(g, t, { hole: 1030, tool: 1024, hit: 1, air: 1, up: t > 1.13 ? '#d7dce0' : 0 }); tagT(g, 'గాలి కిందకి', 320, 560, 520, 600, '#2f7fd0', pk(t, 0.53), 48); tagT(g, 'పొడి పైకి', 770, 640, 578, 680, '#e01b1b', pk(t, 1.73), 48); arrT(g, 660, 960, 660, 760, '#e01b1b', 22, ez((t - 1.83) / .4)); arrT(g, 420, 640, 420, 850, '#2f7fd0', 22, ez((t - 0.63) / .4)); }), items: [sayT('గాలే పైకి ఊదేస్తుంది!', 0, 5.5, 1.83, '#1f9d4d')] });
}
