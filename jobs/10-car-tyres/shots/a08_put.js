// Andulo rubber, chemicals, nallati podi vestaaru: rubber, coloured flasks and a sack of black powder drop into the mixer.
import { Wd, burst, factory, flask, hopper, rubber, sackPic, show } from './tyre.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const D = burst(scene, 60, '#22252b', .09);
  return show(stage, dur, { set: 'factory', cam: [3.4, 10.4, 9.8], items: [{ o: hopper(3.7), at: [0, 2.5, -.2], sway: [.02, 24] }, { o: rubber(1.4), at: [-.9, 7.6, .3], mv: [[0.20, 0.80, [-.1, 4.4, .3], 'in']], hide: 0.85 }, { o: flask('#3ddc84', 1), at: [1.2, 7.8, .3], mv: [[1.16, 1.60, [.2, 4.4, .3], 'in']], spin: 2, hide: 1.62 }, { o: flask('#ff5d8f', 1), at: [-1.2, 7.8, .3], mv: [[1.30, 1.80, [-.2, 4.4, .3], 'in']], spin: -2, hide: 1.82 }, { o: sackPic('BLACK\nPOWDER', 1.6, '#4a4f57', '#fff'), at: [.2, 8, .4], mv: [[2.00, 2.60, [0, 4.6, .4], 'in']], sway: [.2, 9], hide: 2.65 }], shake: [0.85, 1.62, [2.65, .09]], f: (t, { I }) => { I[0].u.spin(t * 1.5); D(t, 2.62, [0, 4.4, 1], 2.6, .8); } });
}
