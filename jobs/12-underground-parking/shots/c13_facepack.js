// Maa pinni face pack laagaa: Pinni relaxes with a brown mud pack and cucumber eyes.
import { Wd, facePack, jar, room, say, show } from './park.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const fp = facePack(1.05);
  return show(stage, dur, { set: 'room', cam: [2.9, 9.4, 8.6], who: [['pinni', -.4, 3.3, 'happy up smile hips', { bob: 0 }]], items: [{ o: fp, at: [-.4, 2.78, 1.42], pop: 0.38 }, { o: jar(1.2, 'MUD PACK'), at: [1.15, 3.1, 1.2], pop: 0.53, sway: [.07, 6] }, say('FACE PACK', 0, 5.5, 0.86, '#ff8fb8')] });
}
