// Vimaanamlo black box ekkada: where is the black box in a plane.
import { Wd, jetP, say, show, skyS } from './bbox.js';
export async function build({ dur = 1.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.8, 8.8], items: [{ o: jetP(3.6, 'happy'), at: [-.6, 2.7, .5], mv: [[0.10, 1.90, [0, 3.1, .5]]], bob: [.08, 4] }, say('WHERE IS THE\nBLACK BOX?', 0, 5.5, 0.78, '#1c1612')] });
}
