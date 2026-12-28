// Konnisaarlu tank nindakamunde tak antundi: sometimes it stops before the tank is full.
import { Wd, boom, clamp01, flat, say, show, tankC } from './pump.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const T = tankC(3.4, 'worry');
  return show(stage, dur, { set: ['flat', '#ffe0ef', '#e889b4'], cam: [3.0, 9.6, 8.5], items: [{ o: T, at: [0, 2.4, .4] }, { o: boom('TAK!', 1.8), at: [-.75, 4.55, 1.1], pop: 2.11 }, say('NOT FULL YET...', 0, 5.75, 0.95, '#2f7fd0')], shake: [[2.13, .1]], f: t => T.userData.lv(.35 + .1 * clamp01((t - 0.10) / 1.9)) });
}
