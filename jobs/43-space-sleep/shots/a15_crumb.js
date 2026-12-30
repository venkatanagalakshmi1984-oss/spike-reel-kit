// Bread mukkalu raalite gaallo teli machine lalloki dooripotaayi: crumbs float in the air and get into the machines.
import { Wd, breadP, crumP, h1, isS, machP, say, show } from './spc.js';
export async function build({ dur = 4.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => isS(st), cam: [2.9, 9.6, 8.3], items: [{ o: breadP(1.7, 'happy'), at: [-.95, 3.9, .7], hop: [.05, 8] }, { o: machP(1.8, 'worry'), at: [.95, 3.1, .8], pop: 2.57 }, ...Array.from({ length: 9 }, (_, i) => ({ o: crumP(.26, i), at: [-.9 + h1(i) * .5, 3.5 + h1(i + 9) * .8, 1.1], pop: 0.67 + i * .08, spin: 1 + i * .3, mv: [[0.77 + i * .08, 2.47, [-.4 + h1(i + 3) * 1.6, 2.6 + h1(i + 5) * 2.1, 1.1]], [2.97, 3.87, [.95, 3.45, 1.1], 'in']] })), say('BREAD CRUMBS FLOAT', 0, 5.75, 0.47, '#2f7fd0', { hide: 2.67 }), say('INTO THE MACHINES!', 0, 5.75, 2.75, '#e01b1b')] });
}
