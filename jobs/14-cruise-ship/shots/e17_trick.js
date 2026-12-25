// Ade trick: the ship winks: same trick.
import { Wd, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 1.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.4);
  return show(stage, dur, { set: 'none', cam: [3.2, 9.4, 8.8], items: [{ o: front(2.8, 'smug'), at: [0, 2.7, 0], hop: [.1, 9] }, say('SAME TRICK!', 0, 6.0, 0.05, '#1f9d4d')], f: t => w(t), shake: [0.10] });
}
