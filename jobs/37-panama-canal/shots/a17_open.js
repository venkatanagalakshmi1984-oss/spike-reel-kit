// Neellu samaanam avvagaane mundu talupulu terustaaru: when the water is level the front gates open.
import { Wd, clamp01, lockG, ring, say, show, skyS, tick } from './canal.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = lockG({ mood: 'happy' });
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.6, 8.4], items: [{ o: G, at: [0, 2.0, .3] }, { o: tick(1.0), at: [1.2, 3.0, 1.0], pop: 0.73, hide: 1.63 }, { o: ring(1.4, '#1f9d4d'), at: [1.2, 3.1, .9], pop: 1.78, pulse: [.08, 9] }, say('SAME LEVEL', 0, 5.8, 0.65, '#2f7fd0', { hide: 1.68 }), say('FRONT GATES OPEN', 0, 5.8, 1.73, '#1f9d4d')], f: t => G.userData.set(1, 0, clamp01((t - 2.13) / .7), 0, t) });
}
