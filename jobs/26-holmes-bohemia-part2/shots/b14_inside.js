// Irene jaalipadi intloki teesukellindi: Irene feels sorry and takes him inside.
import { REACH, Wd, heart, london, say, show } from './holmes.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => london(st, 'villa'), cam: [2.9, 9.8, 8.8], who: [['irene', .35, 3.1, [[0, 'dot worried frown'], [1.43, 'dot worried smile REACH']], { z: .6, mv: [[1.13, 2.53, .85]], bob: .08 }], ['fatherr', -.95, 3.1, [[0, 'half worried wavy BELLY'], [1.73, 'half smug smirk BELLY']], { z: 1.1, tilt: .1, mv: [[1.13, 2.53, -.4]], bob: .08 }]], items: [{ o: heart(.6), at: [.45, 4.4, 1.0], pop: 0.63, pulse: [.12, 9] }, say('POOR MAN!', 0, 5.6, 0.59, '#8338ec')] });
}
