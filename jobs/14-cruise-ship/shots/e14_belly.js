// Maa baabai potta koodaa ade technology: Baabai with a round belly rocks and never falls.
import { Wd, cir, pic, room, say, show } from './cruise.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const bl = pic(400, 400, 1.45, g => cir(g, 200, 200, 184, '#e8c84a', 20));
  return show(stage, dur, { set: 'room', cam: [2.9, 9.4, 8.7], who: [['babai', 0, 3.1, [[0, 'happy up tache hips'], [0.55, 'happy smug grin OPEN']], { z: 1.3 }]], items: [{ o: bl, at: [0, 1.62, 1.42], pulse: [.04, 8] }, say('SAME TECHNOLOGY!', 0, 5.5, 1.13, '#ffd23c')], f: (t, { A, I }) => { const a = .22 * Math.sin(t * 5); A[0].a.tilt = a; I[0].g.position.x = -Math.sin(a) * 1.62; I[0].g.position.y = Math.cos(a) * 1.62; } });
}
