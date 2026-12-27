// Daaniki adi disco: the sensor dances under a disco ball.
import { Wd, discoBall, discoS, say, sensor, show } from './barcode.js';
export async function build({ dur = 1.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => discoS(st), cam: [2.9, 9.4, 8.6], items: [{ o: discoBall(1.4), at: [-1.0, 5.0, .2], sway: [.05, 6] }, { o: sensor(2.0, 'happy'), at: [0, 2.75, .7], hop: [.25, 11], sway: [.18, 11] }, say('DISCO!', .75, 5.4, 0.43, '#ffd23c', { w: 1.9 })], shake: .02 });
}
