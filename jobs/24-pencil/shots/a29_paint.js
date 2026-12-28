// Chivara rangu vesi rabbaru pedataaru: at the end, paint and an eraser.
import { Wd, flat, pencil, say, show, starP } from './pencil.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.5], items: [{ o: pencil(1.0, 3.8, '#e3b06a', 'happy', { rub: 0 }), at: [0, 3.05, .5], hide: 0.68 }, { o: pencil(1.0, 3.8, '#e63946', 'happy', { rub: 0 }), at: [0, 3.05, .52], pop: 0.53 }, { o: pencil(1.0, 3.8, '#e63946', 'happy'), at: [0, 3.05, .54], pop: 1.73 }, ...[-1.3, 1.3].map((x, i) => ({ o: starP(.6), at: [x, 4.0, .8], pop: 1.83 + i * .08, spin: 1.5 })), say('PAINT IT', 0, 5.8, 0.63, '#e01b1b', { hide: 1.73 }), say('ADD AN ERASER', 0, 5.8, 1.79, '#8338ec')], shake: [0.68, 1.79], f: (t, { I }) => { I[0].g.visible = t < 0.65; I[1].g.visible = t >= 0.65 && t < 1.77; I[2].g.visible = t >= 1.77; I[1].g.scale.setScalar(1); I[2].g.scale.setScalar(1); } });
}
