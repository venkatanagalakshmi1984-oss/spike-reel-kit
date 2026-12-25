// Pelli bhojanam tinna maa maavayya potta laagaa: Maavayya's belly grows after the wedding feast.
import { REACH, Wd, cir, cir2, line, pic, poly, room, say, show } from './sprink.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const lf = pic(800, 460, 2.2, g => { poly(g, [[20, 230], [120, 40, 400, 40], [680, 40, 780, 230], [680, 420, 400, 420], [120, 420, 20, 230]], '#4f9a45', 18); line(g, [[40, 230], [760, 230]], '#2f7a2f', 14); for (const [x, y, c] of [[250, 150, '#fff'], [400, 140, '#ffb703'], [540, 160, '#e07b30'], [300, 310, '#ffd23c'], [470, 310, '#8a4a22']]) cir(g, x, y, 56, c, 12); });
  return show(stage, dur, { set: 'room', cam: [2.9, 9.6, 8.8], who: [['mama', -.3, 3.1, [[0, 'happy up open REACH'], [1.40, 'half worried wavy BELLY +sweat']], { bob: .05 }]], items: [{ o: lf, at: [.85, 2.9, 1.6], hide: 1.40 }, { o: cir2('#1f9a92', 1.1), at: [-.3, 1.75, 1.45], grow: [0.60, 1.70, .3, 1.35], pulse: [.03, 8] }, say('SO FULL!', 0, 5.4, 1.45, '#ffd23c')] });
}
