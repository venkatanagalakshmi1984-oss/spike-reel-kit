// Kaani factory lo pedda vedi drum: a huge hot drum waits in the factory.
import { Wd, bean, drumP, factory, flames, say, show, steam } from './choco.js';
export async function build({ dur = 2.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = drumP(3.5); const s = steam(scene, 26, '#ffb37a', .5);
  return show(stage, dur, { set: 'factory', cam: [3.1, 10, 9], items: [{ o: d, at: [0, 3.7, .2], pop: 0.43 }, { o: flames(2.8), at: [0, 1.9, .7], pop: 1.63, jit: .02 }, { o: bean(.8, 'worry'), at: [-1.5, 2.0, 1.2], jit: .015 }, say('VERY HOT DRUM', 0, 5.95, 1.68, '#e01b1b')], shake: [1.68], f: t => { d.userData.turn(t * 1.5); s(t, .7, 0, 4.9, .6, 1, 1.2); } });
}
