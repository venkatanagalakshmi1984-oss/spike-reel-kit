// okati, rendu, muppai: the number jumps to 1, 2 and 30 and the animals celebrate.
import { Wd, beast, board, burst, jungle, move, show } from './sheru.js';
export async function build({ dur = 2.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = board(), bz = burst(scene, 60, '#ffd23c', .09); return show(stage, dur, { set: s => jungle(s), items: [{ o: b, at: [0, 0, -.4] }, { o: beast('rabbit', 1.4, 'shock down/down'), at: [-1.35, 0, 1.3], hop: [.12, 8], mood: [[0.90, 'happy hips/up'], [1.60, 'laugh up/up']] }, { o: beast('bear', 1.5, 'normal down/chin'), at: [1.3, 0, 1.2], hop: [.1, 9], mood: [[0.90, 'happy up/hips'], [1.60, 'laugh up/up']] }], shake: [[0.20, .03], [0.90, .04], [1.62, .1]], f: (m => t => { m(t); const k = t < 0.20 ? '0' : t < 0.90 ? '1' : t < 1.62 ? '2' : '30'; b.userData.set(k); const L = k === '0' ? -9 : k === '1' ? 0.20 : k === '2' ? 0.90 : 1.62; b.userData.num.scale.setScalar(1 + .28 * Math.max(0, 1 - (t - L) / .2)); b.userData.lights(t, k !== '0'); bz(t, 1.62, [0, 3.8, -.75], 5.2, 1.1); })(move(stage, dur, [0, 3.3, 8.3], [0, 3.1, 9.1], [0, 3.35, 0], [0, 3.0, 0])) });
}
