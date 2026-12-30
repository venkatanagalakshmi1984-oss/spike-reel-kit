// Idi vinna taatayya paina nilabadi aragantagaa choostunnaadu: Grandpa has stood at the top watching for half an hour.
import { TOP, Wd, clockH, endP, flat, mallS, say, show } from './esc.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = endP(3.6);
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.5, 8.3], who: [['tata', -.75, 2.9, 'dot up flat THINK', { z: 1.1 }]], items: [{ o: clockH(1.4), at: [.95, 4.1, .9], pop: 1.87, sway: [.08, 6] }, say('GRANDPA AT THE TOP', 0, 5.7, 0.37, '#2f7fd0', { hide: 1.85 }), say('WAITS HALF AN HOUR!', 0, 5.7, 1.89, '#8338ec')] });
}
