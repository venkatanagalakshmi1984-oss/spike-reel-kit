// Pareeksha raastunna maa tammudu pencil ni choosi: my brother stares at his pencil in the exam.
import { Wd, classS, desk, pencil, say, show } from './pencil.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => classS(st, 'EXAM'), cam: [2.9, 9.8, 9.0], who: [['guy', -.6, 3.0, 'wide up smile THINK shirt:#ffb703', { z: .7 }]], items: [{ o: desk(3.0), at: [-.2, 1.15, 1.2] }, { o: pencil(.62, 2.6), at: [1.15, 3.6, 1.2], pop: 0.30, sway: [.08, 6] }, say('IN THE EXAM', 0, 5.75, 0.30, '#2f7fd0')] });
}
