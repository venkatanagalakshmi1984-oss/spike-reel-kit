// Inko crane vachi deenni chinnagaa nilabetti vellipotundi: another crane comes, stands this one up small and leaves.
import { Wd, craneG, mobC, say, show, siteS } from './crane.js';
export async function build({ dur = 3.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(1, 2.3, 'happy', .55);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.6], items: [{ o: mobC(2.7, 'smug'), at: [-3.6, 2.45, .8], mv: [[0.07, 0.87, [-.75, 2.45, .8], 'out'], [2.37, 3.17, [-4.2, 2.45, .8], 'in']] }, { o: C, at: [.85, 2.0, .5], pop: 1.52 }, say('A HELPER COMES', 0, 5.75, 0.42, '#2f7fd0', { hide: 2.37 }), say('BYE BYE!', 0, 5.75, 2.41, '#e01b1b')], shake: [1.57] });
}
