// Maa baabai wig laagaa: Baabai's wig flies off his head.
import { Wd, road, say, show, wig } from './choco.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'road', cam: [2.9, 9.4, 8.6], who: [['babai', 0, 3.2, [[0, 'happy smug grin hips'], [0.63, 'shock worried open UP +sweat']], { z: 1.3 }]], items: [{ o: wig(1.1), at: [0, 2.88, 1.7], mv: [[0.58, 1.18, [1.15, 4.2, 1.7], 'out']] }, say("BABAI'S WIG!", 0, 5.65, 0.68, '#e01b1b')], f: (t, { I }) => { if (t > 0.58) I[0].g.rotation.z = -(t - 0.58) * 3; }, shake: [0.63] });
}
