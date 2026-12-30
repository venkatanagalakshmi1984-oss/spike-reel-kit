// Kaani ee oda munigite chappatlu: but when this ship sinks there is clapping.
import { Wd, clapP, say, show, subP, topS, watG } from './sub.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => topS(st), cam: [3.0, 9.6, 8.4], items: [{ o: subP(3.4, 'happy'), at: [0, 4.1, .5], mv: [[0.53, 1.93, [0, 2.95, .5]]] }, { o: watG(5.4, 7), at: [0, .4, 1.0] }, { o: clapP(1.1), at: [-1.2, 4.25, 1.3], pop: 1.83, pulse: [.12, 16] }, { o: clapP(1.1), at: [1.2, 4.25, 1.3], pop: 1.93, pulse: [.12, 16] }, say('THIS SHIP SINKS...', 0, 5.8, 0.13, '#2f7fd0', { hide: 1.79 }), say('CLAPPING!', 0, 5.8, 1.83, '#1f9d4d')], shake: [1.93] });
}
