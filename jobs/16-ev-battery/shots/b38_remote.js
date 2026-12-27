// Taatayya TV remote terichi: Taatayya opens the TV remote with a smart face.
import { REACH, Wd, remote, room, say, show } from './ev.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], who: [['tata', -.95, 3.1, [[0, 'dot smug - THINK'], [0.90, 'happy up - REACH']], { z: 1.3 }]], items: [{ o: remote(1.15), at: [.95, 3.2, 1.5], pop: 0.90, hide: 1.70, sway: [.08, 8] }, { o: remote(1.15, true), at: [.95, 3.2, 1.5], pop: 1.70 }, say('TV REMOTE', 0, 5.6, 0.95, '#ffd23c')] });
}
