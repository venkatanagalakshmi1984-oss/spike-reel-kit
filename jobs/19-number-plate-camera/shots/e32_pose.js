// Camera mundu aagi meesam tippaadu: he stops in front of the camera and twirls his moustache.
import { Wd, camP, flashP, highway, say, show, tachP } from './plate.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => highway(st), cam: [2.9, 9.6, 8.7], who: [['tata', -.75, 3.1, [[0, 'happy up - hips'], [1.23, 'happy smug - THINK']], { z: 1.4 }]], items: [{ o: camP(1.6, 'happy'), at: [1.1, 4.35, .6] }, { o: tachP(.95), at: [-.75, 2.27, 1.7], pop: 1.23, sway: [.2, 9] }, { o: flashP(3.2), at: [.6, 4.3, 1.5], pop: 1.93, hide: 2.08 }, say('HERO POSE', 0, 5.65, 1.28, '#8338ec')] });
}
