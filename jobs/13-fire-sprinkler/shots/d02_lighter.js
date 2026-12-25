// Hero cigarette lighter veligistaadu: the hero lifts his lighter; a small flame.
import { REACH, Wd, burst, cinema, lighter, show } from './sprink.js';
export async function build({ dur = 2.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  cinema(stage); const b = burst(scene, 30, '#ffb31a', .06);
  return show(stage, dur, { set: 'none', cam: [3.0, 7.6, 7.0], who: [['guy', -.35, 2.8, 'shades smug smirk REACH', { z: -1.6, y: .5 }]], items: [{ o: lighter(.7), at: [.62, 2.75, -1.4], pop: 0.87, bob: [.03, 9] }], f: t => b(t, 1.12, [.62, 3.1, -1.3], 1) });
}
