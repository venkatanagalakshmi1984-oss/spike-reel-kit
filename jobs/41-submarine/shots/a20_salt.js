// Taage neellu koodaa samudram neella nunche, uppu teesesi taagutaaru: drinking water too comes from the sea, with the salt taken out.
import { Wd, clamp01, flat, saltM, say, show } from './sub.js';
export async function build({ dur = 4.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const M = saltM(3.7);
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.6, 8.2], items: [{ o: M, at: [0, 3.5, .5] }, say('DRINKING WATER TOO', 0, 5.75, 0.20, '#2f7fd0', { hide: 2.60 }), say('SALT IS TAKEN OUT', 0, 5.75, 2.66, '#1f9d4d')], f: t => M.userData.set(clamp01((t - 0.80) / 3)) });
}
