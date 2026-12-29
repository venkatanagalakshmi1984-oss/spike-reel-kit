// Kokkem sabdam adi: it is the sound of a safety hook.
import { Wd, flat, hookG, say, show } from './coaster.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const H = hookG();
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.4, 8.2], items: [{ o: H, at: [0, 3.1, .5] }, say('A SAFETY HOOK!', 0, 5.65, 0.12, '#1f9d4d')], f: t => H.userData.set(t * 1.5) });
}
