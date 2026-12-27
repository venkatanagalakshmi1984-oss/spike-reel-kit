// Pagalu ee infrared valla rangulu tedaagaa vastaayi: by day the green tree looks pink to the camera.
import { Wd, camFront, say, show, street, treeP } from './cctv.js';
export async function build({ dur = 3.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => street(st, true), cam: [3.0, 10, 9.1], items: [{ o: treeP(2.9, '#4f9a45'), at: [-.75, 2.9, .3], hide: 2.30 }, { o: treeP(2.9, '#ff8fb8'), at: [-.75, 2.9, .3], pop: 2.30 }, { o: camFront(1.4, 'happy'), at: [1.2, 3.4, .9], mood: [[0, 'happy'], [2.30, 'worry']] }, say('PINK TREE?!', 0, 5.8, 2.40, '#e01b1b')], shake: [2.35] });
}
