// Nerugaa pakkinti godaloke: straight into the neighbour's wall.
import { Wd, boom, brkS, brokW, carPic, h1, road, say, show } from './trn.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['road', false], cam: [2.9, 9.7, 8.5], items: [{ o: brokW(1.7, false), at: [1.15, 2.4, .8], hide: 1.17 }, { o: brokW(1.7), at: [1.15, 2.4, .8], pop: 1.07 }, { o: carPic(2.5, '#e63946', 'shout'), at: [-3.0, 1.6, 1.2], mv: [[0.07, 1.17, [-.35, 1.6, 1.2], 'in']] }, { o: boom('DHAM!', 1.8), at: [.75, 3.0, 1.6], pop: 1.17 }, ...Array.from({ length: 7 }, (_, i) => ({ o: brkS(.36), at: [.7, 2.4, 1.5], pop: 1.19, spin: 3 + i, mv: [[1.19, 1.87, [-1.6 + i * .5, .5 + h1(i) * 3.6, 1.6], 'out']] })), say('STRAIGHT INTO...', 0, 5.7, 0.12, '#2f7fd0', { hide: 1.11 }), say('THE NEIGHBOUR\'S WALL!', 0, 5.7, 1.15, '#e01b1b')], shake: [[1.17, .12]] });
}
