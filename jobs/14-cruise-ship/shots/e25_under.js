// Avunu neella kinda rendu pakkalaa: under the water one fin opens on each side.
import { Wd, clamp01, cutSea, fish, front, say, show } from './cruise.js';
export async function build({ dur = 2.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 3.5); const s = front(2.3, 'smug', { fins: true });
  return show(stage, dur, { set: 'none', cam: [3.1, 10, 8.8], items: [{ o: s, at: [0, 3.7, 0], bob: [.04, 3] }, { o: fish(), at: [-1.4, 1.2, .4], bob: [.15, 4], s: .8 }, say('BOTH SIDES', 0, 6.05, 1.77, '#ffd23c')], f: t => { w(t); s.userData.fins(Wd.ease(clamp01((t - 0.97) / .6)), .06 * Math.sin(t * 5)); } });
}
