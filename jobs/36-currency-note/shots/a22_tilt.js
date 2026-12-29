// Aidu vandala notu konchem vanchi choodandi: tilt a 500 note a little.
import { Wd, clamp01, flat, noteC, say, show } from './note.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const N = noteC(3.1, 'happy', { thread: '#1f9d4d' });
  return show(stage, dur, { set: ['flat', '#cfe6ff', '#6fa6e0'], cam: [3.0, 9.5, 8.3], items: [{ o: N, at: [0, 3.1, .6] }, say('TAKE A 500 NOTE', 0, 5.7, 0.33, '#2f7fd0', { hide: 1.93 }), say('TILT IT!', 0, 5.7, 2.03, '#e01b1b')], f: t => { const u = clamp01((t - 1.93) / .5); N.rotation.z = -.3 * u * Math.cos((t - 1.93) * 5); } });
}
