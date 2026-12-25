// Vaanalo neellani bayatiki pampadaaniki: in the rain the lines of the tyre throw the water out to both sides.
import { Wd, drop, drops, flow, mug, road, say, show, treadBlock } from './tyre.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = drops(scene, 150), L = flow(scene, 60, '#58b9f5', .09, .3), R = flow(scene, 60, '#58b9f5', .09, .3);
  return show(stage, dur, { set: ['road', false], cam: [2.9, 9.8, 9], items: [{ o: treadBlock(2.4, 'lines'), at: [0, 3.2, .8], rot: 1.57 }, { o: mug('happy', 1.2), at: [0, 4.6, 1.3] }, { o: drop(.8, 'shout'), at: [-.6, 1.6, 1.6], mv: [[1.23, 1.83, [-1.7, 2.7, 1.6], 'out']] }, { o: drop(.8, 'shout'), at: [.6, 1.6, 1.6], mv: [[1.43, 2.03, [1.7, 2.7, 1.6], 'out']] }, say('WATER OUT!', 0, 6.0, 1.28, '#2f7fd0')], f: t => { r(t); L(t, 1, [-.4, 1.5, 1.2], [-2.6, 1.3, 1.2], 1.0); R(t, 1, [.4, 1.5, 1.2], [2.6, 1.3, 1.2], 1.0); } });
}
