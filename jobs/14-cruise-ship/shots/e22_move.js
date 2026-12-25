// Oka pakka baruvu ekkuvaite neellani inko pakkaki pamputaaru: heavy right side; water is pumped to the left tank and the ship is level.
import { Wd, arrow2, clamp01, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 4.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.9); const s = front(3.2, 'worry', { cut: true, tanks: true }); s.userData.parts.forEach(p => { p.visible = false; });
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 8.8], items: [{ o: s, at: [0, 3.2, 0], mood: [[0, 'worry'], [3.07, 'happy']] }, { o: arrow2(1.2), top: 1, at: [0, 2.5, 1.5], rot: Math.PI, pop: 1.97, bob: [.05, 9], pulse: [.1, 10] }, say('TOO HEAVY', .7, 6.1, 0.57, '#e01b1b', { w: 2.3, hide: 3.17 }), say('LEVEL!', 0, 6.1, 3.22, '#1f9d4d')], f: (t, { I }) => { w(t); const u = Wd.ease(clamp01((t - 1.97) / 1.4)); s.userData.tanks(.2 + .3 * u, .85 - .35 * u); I[0].g.rotation.z = -.2 * clamp01((t - .1) / .5) * (1 - u); } });
}
