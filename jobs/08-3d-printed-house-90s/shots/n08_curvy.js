// Goda gundrangaa kaavaalaa, vankaragaa kaavaalaa: a round wall prints itself, then a wavy one like a snake.
import { Wd, box, clamp01, face, pathWall, popIn, run, yard } from './ninety.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const A = pathWall(Array.from({ length: 25 }, (_, i) => [Math.cos(i / 24 * 6.283) * 1.35, Math.sin(i / 24 * 6.283) * 1.1]), 9, .2, .14); A.position.set(0, 2.9, -1.4); scene.add(A); scene.add(box(4.6, .2, 3, '#8a4a22', 0, 2.8, -1.4)); for (const x of [-2.1, 2.1]) scene.add(box(.2, 2.8, .2, '#6d3917', x, 1.4, -.4)); const Bw = pathWall(Array.from({ length: 21 }, (_, i) => [-1.7 + i * .17, Math.sin(i * .75) * .6]), 9, .2, .14); Bw.position.set(0, 2.9, -1.2); scene.add(Bw); const f = face('happy', 1.1); f.position.set(0, 3.95, .05); scene.add(f); const f2 = face('relief', 1.0); f2.position.set(.1, 3.95, -.2); scene.add(f2);
  return run(stage, dur, [{ t: 0, pos: [0, 5.4, 10], look: [0, 3.0, 0], fov: 46 }, { t: dur, pos: [0, 5.2, 9.4], look: [0, 3.0, 0], fov: 46 }], t => { A.userData.grow(clamp01((t - .02) / 1.0)); Bw.userData.grow(clamp01((t - 1.38) / .8)); const o = t > 1.38; A.visible = !o; Bw.visible = o; f.scale.setScalar(o ? .0001 : popIn(t, 0.93)); f2.scale.setScalar(popIn(t, 2.03)); });
}
