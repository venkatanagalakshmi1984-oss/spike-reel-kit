// Anduke camera lopala oka chinna filter addam untundi: inside, a small glass stands guard in front of the chip.
import { Wd, chipS, flat, glassF, radio, say, show } from './cctv.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio(scene, 4, '#ff3b6b');
  return show(stage, dur, { set: ['flat', '#cfe8ff', '#7fb2e6'], cam: [3.0, 9.8, 8.9], items: [{ o: chipS(1.7, 'happy'), at: [1.15, 3.0, .4] }, { o: glassF(1.3), at: [.0, 7.6, .9], mv: [[1.50, 2.00, [-.25, 3.0, .9], 'in']], mood: [[0, 'smug']] }, say('SMALL FILTER', 0, 5.6, 2.10, '#1f9d4d')], shake: [2.00], f: t => r(t, 1, [-2.4, 3.0, .7], [t > 2.00 ? -.7 : .6, 3.0, .7], .5, .9, 1.1) });
}
