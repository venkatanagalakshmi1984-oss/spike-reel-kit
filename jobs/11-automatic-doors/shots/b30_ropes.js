// Taallu talupulani laagutaayi: the heavy bucket goes down, the ropes pull and the temple doors open.
import { Wd, clamp01, desert, pail, roll, rope, say, show, temple } from './doors.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = temple(3.9), R = [rope(), rope(), rope()]; R.forEach(r => scene.add(r)); const W1 = roll(.6);
  return show(stage, dur, { set: 'desert', cam: [3.1, 10, 9], items: [{ o: T, at: [-.35, 3.3, 0] }, { o: W1, at: [1.35, 5.0, .7], spin: -6 }, { o: pail(1.1, .75), at: [1.35, 3.8, .8], mv: [[0.60, 1.60, [1.35, 2.2, .8]]] }, say('PULL!', -.4, 5.9, 1.09, '#ffd23c')], f: (t, { I }) => { const u = Wd.ease(clamp01((t - 0.60) / 1)); T.userData.open(u); const y = I[2].g.position.y; R[0].userData.set([1.35, 5.0], [1.35, y + .4], .75); R[1].userData.set([1.3, 5.2], [-.05 + .25 * u, 2.95], .6); R[2].userData.set([1.3, 5.1], [-.65 - .25 * u, 2.95], .6); } });
}
