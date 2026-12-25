// Rekkalu ventane tirigi eduru tostaayi: the fins tilt and push the other way; the ship is straight.
import { Wd, arrow2, clamp01, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 2.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 3.5); const s = front(2.4, 'worry', { fins: true });
  return show(stage, dur, { set: 'none', cam: [3.1, 10, 8.8], items: [{ o: s, at: [0, 3.7, 0], mood: [[0, 'worry'], [1.97, 'happy']] }, { o: arrow2(.9, '#3ddc84'), top: 1, at: [1.5, 2.2, 1.4], rot: 1.57, pop: 1.67, bob: [.15, 10] }, { o: arrow2(.9, '#3ddc84'), top: 1, at: [-1.5, 3.3, 1.4], rot: -1.57, pop: 1.67, bob: [.15, 10] }, say('PUSH BACK!', 0, 6.05, 1.77, '#1f9d4d')], shake: [1.17], f: (t, { I }) => { w(t); const u = Wd.ease(clamp01((t - 1.07) / .5)); s.userData.fins(1, .5 * Math.sin(u * 3.14) + .1 * Math.sin(t * 6)); I[0].g.rotation.z = -.26 * (1 - Wd.ease(clamp01((t - 1.47) / .7))); } });
}
