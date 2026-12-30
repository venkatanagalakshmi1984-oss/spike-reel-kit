// Cheekatlo sabdam vine daari telusukuntaaru: in the dark they find the way by listening to sound.
import { Wd, deepS, say, show, sonarP } from './sub.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const N = sonarP(3.9);
  return show(stage, dur, { set: st => deepS(st, true), cam: [3.0, 9.6, 8.3], items: [{ o: N, at: [0, 3.4, .5] }, say('IN THE DARK...', 0, 5.75, 0.10, '#4a4f57', { hide: 0.80 }), say('THEY LISTEN TO SOUND', 0, 5.75, 0.86, '#1f9d4d')], f: t => N.userData.set(((t - 0.20) / 1.4) % 1) });
}
