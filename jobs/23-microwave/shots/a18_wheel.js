// Samosaaki free giant wheel: a free giant wheel ride for the samosa.
import { Wd, giantW, samosa, say, show, yard } from './micro.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [3.0, 9.8, 8.7], items: [{ o: giantW(3.9), at: [0, 2.95, .2] }, ...[0, 1, 2, 3].map(i => ({ o: samosa(.85, 'happy'), at: [0, 3.1, .6] })), say('FREE GIANT WHEEL!', 0, 5.75, 0.92, '#e01b1b')], f: (t, { I }) => [0, 1, 2, 3].forEach(i => { const a = -t * 1.5 + i * Math.PI / 2; I[1 + i].g.position.set(Math.cos(a) * 1.42, 3.08 + Math.sin(a) * 1.42, .6); }) });
}
