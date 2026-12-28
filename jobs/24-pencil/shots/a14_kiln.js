// Tarvaata daadaapu veyyi degreela batteelo kaalustaaru: then baked in a kiln at almost 1000 degrees.
import { Wd, flat, kiln, rodP, say, show } from './pencil.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.8, 8.7], items: [{ o: kiln(3.6), at: [0, 2.85, .3], jit: .008 }, ...[-.5, 0, .5].map(x => ({ o: rodP(.26, 1.5, 'none'), at: [x, 1.9, .6], jit: .012 })), say('INTO THE KILN', 0, 5.75, 0.27, '#1c1612', { hide: 2.17 }), say('ALMOST 1000°C', 0, 5.75, 2.21, '#ffd23c')], shake: [2.27] });
}
