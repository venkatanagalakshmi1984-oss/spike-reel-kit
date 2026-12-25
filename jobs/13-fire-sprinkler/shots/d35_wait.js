// Inkaa eduru choostunnaadu vaana kosam: he lies on the cot with an open umbrella, waiting; the sprinkler sleeps.
import { ROOF, Wd, cot, head, office, say, show } from './sprink.js';
export async function build({ dur = 2.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage);
  return show(stage, dur, { set: 'none', cam: [3.3, 10, 9], who: [['tata', .85, 2.0, 'happy up - THINK', { z: 1.3, y: 2.25, tilt: 1.35, bob: .02 }]], items: [{ o: head(1.2, { mood: 'sleepy' }), at: [0, ROOF, .4] }, { o: cot(3.2), at: [0, 1.85, 1] }, say('DAY 12...', .9, 3.7, 0.63, '#ffffff', { w: 2.2 }), say('WAITING FOR RAIN', 0, 6.4, 1.33, '#2f7fd0', { z: 1.6 })] });
}
