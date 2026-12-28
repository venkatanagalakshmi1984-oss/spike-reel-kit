// Gaali veellaki pedda satruvu: wind is their big enemy.
import { Wd, gust, say, show, skyS, swingP, windP } from './burjw.js';
export async function build({ dur = 2.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => skyS(st, '#6d8fb0', '#c9d8e6'), cam: [3.0, 9.6, 8.5], items: [{ o: windP(2.2, 'angry'), at: [-.75, 4.05, .7], jit: .015 }, { o: gust(1.8), at: [-.5, 2.9, 1.1], bob: [.06, 9] }, { o: swingP(1.7), at: [.75, 2.15, .9], sway: [.2, 6] }, say('WIND IS THE ENEMY!', 0, 5.75, 0.96, '#e01b1b')], shake: [1.50, 2.00] });
}
