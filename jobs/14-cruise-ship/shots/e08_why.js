// Mari enduku padipodu: then why does it not fall?
import { Wd, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 1.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.6);
  return show(stage, dur, { set: 'none', cam: [3.3, 9.6, 8.8], items: [{ o: front(2.2, 'smug'), at: [0, 3.0, 0], sway: [.16, 5] }, say('WHY NO FALL?', 0, 6.05, 0.05, '#ffd23c')], f: t => w(t) });
}
