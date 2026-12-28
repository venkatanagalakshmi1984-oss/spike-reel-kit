// Maa tammudu railu kitikee lonchi choosi adigaadu: my brother looks out of the train window.
import { Wd, coachW, say, show, sideS } from './rail.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => sideS(st), cam: [3.0, 9.8, 9.0], who: [['guy', 0, 3.0, [[0, 'happy up smile hips'], [1.60, 'wide up open THINK']], { z: .6, y: 1.35, bob: .05 }]], items: [{ o: coachW(4.6), at: [0, 3.0, 1.1], hop: [.04, 14] }, say('LOOKING OUTSIDE...', 0, 5.85, 1.00, '#2f7fd0', { z: 1.6 })] });
}
