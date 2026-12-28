// okati, rendu, muppai: the number jumps to 1, 2 and 30 and the villagers celebrate.
import { Wd, board, burst, man, move, orchard, show } from './people.js';
export async function build({ dur = 2.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = board(), bz = burst(scene, 60, '#ffd23c', .09); return show(stage, dur, { set: s => orchard(s), items: [{ o: b, at: [0, 0, -.4] }, { o: man('amma', 1.55, 'shock down/chin'), at: [-1.35, 0, 1.3], hop: [.09, 8], mood: [[0.89, 'happy hips/up'], [1.53, 'laugh up/up']] }, { o: man('mama', 1.55, 'normal down/chin'), at: [1.3, 0, 1.2], hop: [.09, 9], mood: [[0.89, 'happy up/hips'], [1.53, 'laugh up/up']] }], shake: [[0.17, .03], [0.89, .04], [1.53, .1]], f: (m => t => { m(t); const k = t < 0.17 ? '0' : t < 0.89 ? '1' : t < 1.53 ? '2' : '30'; b.userData.set(k); const L = k === '0' ? -9 : k === '1' ? 0.17 : k === '2' ? 0.89 : 1.53; b.userData.num.scale.setScalar(1 + .28 * Math.max(0, 1 - (t - L) / .2)); b.userData.lights(t, k !== '0'); bz(t, 1.53, [0, 3.8, -.75], 5.2, 1.1); })(move(stage, dur, [0, 3.3, 8.4], [0, 3.1, 9.2], [0, 3.3, 0], [0, 3.1, 0])) });
}
