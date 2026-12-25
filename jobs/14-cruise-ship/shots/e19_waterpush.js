// Neellu antaayi Aey Le ani malli paiki tostaayi: a water man pushes the leaning ship back up.
import { Wd, clamp01, cutSea, drop, front, say, show } from './cruise.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const w = cutSea(stage, 2.7);
  return show(stage, dur, { set: 'none', cam: [3.1, 10, 8.8], items: [{ o: front(2.7, 'shout'), at: [-.2, 3.0, 0], mood: [[0, 'worry'], [2.60, 'happy']] }, { o: drop(1.5, 'angry'), top: 1, at: [1.2, 1.3, 1.5], mv: [[0.90, 1.20, [1.2, 2.1, 1.5], 'out']], mood: [[0, 'angry'], [0.90, 'shout'], [2.60, 'happy']], jit: .015 }, say('HEY! GET UP!', 0, 6.0, 0.95, '#2f7fd0')], shake: [1.00, 2.30], f: (t, { I }) => { w(t); const b = t > 2.60 ? .1 * Math.exp(-(t - 2.60) * 3) * Math.sin((t - 2.60) * 12) : 0; I[0].g.rotation.z = -.34 * (1 - Wd.ease(clamp01((t - 2.20) / .45))) + b; } });
}
