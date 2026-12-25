// Anduke maa pinni dosa maadchi poga pettinaa sprinkler kadaladu: Pinni burns a dosa, smoke everywhere; the sprinkler sleeps.
import { HOLD, REACH, Wd, head, kitchen, pan, say, show, steam } from './sprink.js';
export async function build({ dur = 3.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage); const s = steam(scene, 50, '#59636b', .7);
  return show(stage, dur, { set: 'none', cam: [3.2, 9.9, 9], who: [['pinni', -1.2, 2.7, [[0, 'dot up smile REACH'], [1.13, 'shock worried shout HOLD +sweat']], { z: 1.7 }]], items: [{ o: pan(2.0), at: [.7, 2.3, 1.7] }, { o: head(1.1, { mood: 'happy' }), at: [.5, 6.2, .8], mood: [[0, 'happy'], [2.73, 'sleepy']] }, say('BLACK DOSA', -.2, 3.6, 1.23, '#1c1612', { hide: 2.73, w: 2.5 }), say('Zzz...', -.8, 5.0, 3.28, '#ffffff', { w: 1.5 })], f: t => s(t, t > 1.13 ? .8 : .15, .7, 2.5, 1.5, 2.4, 1) });
}
