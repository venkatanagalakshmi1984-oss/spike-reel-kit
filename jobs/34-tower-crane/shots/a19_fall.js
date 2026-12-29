// Mari padipodaa: won't it fall.
import { T, Wd, craneG, say, show, skyS } from './crane.js';
export async function build({ dur = 1.3333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(6, 3.0, 'worry', .55);
  return show(stage, dur, { set: st => skyS(st, '#ff9f6b', '#ffe6c9'), cam: [3.0, 9.7, 8.6], items: [{ o: C, at: [0, .7, .5], sway: [.09, 6] }, say('WON\'T IT FALL?', 0, 5.85, 0.57, '#e01b1b')], shake: [0.67] });
}
