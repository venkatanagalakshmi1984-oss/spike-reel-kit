// Samudram kante iravai aaru meeterla ettulo: 26 metres above the sea.
import { Wd, arrow2, doorB, lakeS, say, show, tallR } from './canal.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => lakeS(st), cam: [3.0, 9.5, 8.3], items: [{ o: tallR(.45, 1.8), at: [-.55, 2.95, .7], pop: 0.63 }, { o: doorB('26 m', 1.15), at: [-1.02, 4.3, .8], pop: 1.21 }, { o: arrow2(.8, '#1f9d4d'), at: [-1.15, 3.2, .8], rot: Math.PI / 2, pop: 2.23, bob: [.12, 8] }, say('ABOVE THE SEA BY...', 0, 5.7, 0.13, '#2f7fd0', { hide: 1.18 }), say('26 METRES!', 0, 5.7, 1.21, '#e01b1b')], shake: [1.28] });
}
