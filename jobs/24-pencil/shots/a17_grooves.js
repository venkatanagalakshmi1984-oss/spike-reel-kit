// Palchati chekka palaka meeda sannani gaadulu: thin grooves on a thin wooden slat.
import { Wd, flat, say, show, slat } from './pencil.js';
export async function build({ dur = 1.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.6, 8.5], items: [{ o: slat(3.5, 0), at: [0, 3.1, .4], hide: 0.72 }, { o: slat(3.5, 8), at: [0, 3.1, .42], pop: 0.57 }, say('GROOVES', 0, 5.6, 0.82, '#e01b1b')], shake: [0.77], f: (t, { I }) => { I[0].g.visible = t < 0.67; I[1].g.visible = t >= 0.67; I[1].g.scale.setScalar(1); } });
}
