// Kaani neella kinda ship chaalaa takkuve untundi: underwater view: only a small red part is below.
import { Wd, arrow2, cutSea, liner, say, show } from './cruise.js';
export async function build({ dur = 3.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 3.45);
  return show(stage, dur, { set: 'none', cam: [3.4, 10, 9.2], items: [{ o: liner(4.3, 'happy'), at: [0, 3.75, 0], bob: [.05, 3] }, { o: arrow2(1.0), top: 1, at: [0, 1.95, 1.3], rot: 1.57, pop: 1.23, bob: [.15, 9] }, say('ONLY THIS MUCH!', 0, 6.4, 1.88, '#e01b1b')], f: t => w(t) });
}
