// Ship adugunaa unde pedda neella tankulu: two big water tanks fill at the bottom of the ship.
import { Wd, clamp01, cutSea, front, say, show } from './cruise.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.9); const s = front(3.4, 'happy', { cut: true, tanks: true }); s.userData.parts.forEach(p => { p.visible = false; });
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 8.8], items: [{ o: s, at: [0, 3.2, 0], bob: [.04, 3] }, say('WATER TANKS', 0, 6.1, 1.77, '#2f7fd0')], f: t => { w(t); const u = .08 + .5 * Wd.ease(clamp01((t - 0.67) / 1.4)); s.userData.tanks(u, u); } });
}
