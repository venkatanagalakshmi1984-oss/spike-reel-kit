// Sleeperlu ante pattaala kinda addangaa unde dimmelu: sleepers are the blocks lying across under the rails.
import { Wd, alongS, arrow2, say, show, sleeperP } from './rail.js';
export async function build({ dur = 3.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => alongS(st), cam: [3.0, 9.8, 8.6], items: [{ o: sleeperP(3.5, 'calm'), at: [0, 2.7, .6], mv: [[0.13, 0.63, [0, 3.0, .6]]] }, { o: arrow2(.9, '#e01b1b'), at: [0, 4.35, .9], rot: -Math.PI / 2, pop: 2.33, bob: [.1, 9] }, say('SLEEPER', 0, 5.7, 0.23, '#1c1612', { hide: 2.28 }), say('LIES ACROSS', 0, 5.7, 2.37, '#2f7fd0')] });
}
