// Aa khaaleelo pettukuntundi: and puts it in the gap.
import { Wd, clamp01, climbG, say, show, skyS } from './crane.js';
export async function build({ dur = 1.5 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = climbG(4.0, 'happy', 1.15); C.userData.set(1, .01);
  return show(stage, dur, { set: st => skyS(st, '#ffb86b', '#fff0d0'), cam: [3.0, 9.3, 8.1], items: [{ o: C, at: [0, 1.7, .4] }, say('INTO THE GAP!', 0, 5.75, 0.25, '#e01b1b')], f: t => C.userData.set(1, Math.max(.01, clamp01((t - 0.13) / .65))), shake: [0.79] });
}
