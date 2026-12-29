// Peru tunnel boring machine: its name is the tunnel boring machine.
import { Wd, say, show, tbmS, tubeS } from './metro.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = tbmS(3.5, 'happy');
  return show(stage, dur, { set: st => tubeS(st), cam: [3.0, 9.7, 8.5], items: [{ o: M, at: [0, 2.8, .5], jit: .012 }, say('TUNNEL BORING MACHINE', 0, 5.75, 0.61, '#1f9d4d')], f: t => M.userData.turn(t * 4), shake: [0.63] });
}
