// Ship oka pakkaki vangite aa pakka ekkuva neellaloki veltundi: the ship leans right; that side goes deeper.
import { Wd, arrow2, clamp01, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 4.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.7);
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 8.9], items: [{ o: front(2.9, 'worry'), at: [0, 3.0, 0] }, { o: arrow2(1.1, '#ff7a6b'), top: 1, at: [1.35, 3.9, 1.4], rot: -1.3, pop: 1.92, bob: [.15, 9] }, say('THIS SIDE DEEPER', 0, 6.15, 2.87, '#e01b1b')], f: (t, { I }) => { w(t); I[0].g.rotation.z = -.34 * Wd.ease(clamp01((t - 0.97) / 1.2)); I[0].g.position.y = 3.0 - .12 * clamp01((t - 0.97) / 1.2); } });
}
