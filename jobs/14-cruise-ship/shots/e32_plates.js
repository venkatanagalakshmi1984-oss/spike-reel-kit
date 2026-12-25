// Rendu platelu pettukunnaadu: he sways like a scale with two piled plates, perfectly balanced.
import { Wd, plate, room, say, show } from './cruise.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'room', cam: [2.9, 9.4, 8.5], who: [['tata', 0, 3.0, 'happy up - OPEN', { z: 1.4, bob: .03 }]], items: [...[-1, 1].flatMap(s => [0, 1, 2].map(i => ({ o: plate(1.15 - i * .12), at: [s * 1.15, 2.7 + i * .52, 1.7 + i * .03], pop: 0.02 + i * .15 }))), say('2 PLATES, 0 PROBLEM', 0, 5.6, 0.57, '#ffd23c')], f: (t, { A, I }) => { const a = .1 * Math.sin(t * 5); A[0].a.tilt = a; for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1; I[i].g.position.y = 2.7 + (i % 3) * .52 + s * a * 1.3; } } });
}
