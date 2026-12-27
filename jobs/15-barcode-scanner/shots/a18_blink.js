// Adee reppa veselope: done before the eye finishes a blink.
import { Wd, eyeBig, eyeShut, flat, say, show } from './barcode.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6e6', '#e88aa8'], cam: [3.1, 9.4, 8.6], items: [{ o: eyeBig(3.3), at: [0, 3.4, .5], hide: 0.68 }, { o: eyeShut(3.3), at: [0, 3.4, .5], pop: 0.48, hide: 1.18 }, { o: eyeBig(3.3), at: [0, 3.4, .5], pop: 0.98 }, say('BLINK...', 0, 5.6, 0.13, '#2f7fd0', { hide: 0.98 }), say('ALREADY DONE!', 0, 5.6, 1.03, '#1f9d4d')], f: (t, { I }) => { const c = t >= 0.58 && t < 1.03; I[0].g.visible = t < 0.58; I[1].g.visible = c; I[1].g.scale.setScalar(1); I[2].g.visible = t >= 1.03; I[2].g.scale.setScalar(1); } });
}
