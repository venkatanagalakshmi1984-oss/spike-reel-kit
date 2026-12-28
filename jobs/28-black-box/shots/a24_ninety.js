// Kottavi tombhai rojula varaku nenu ikkade unnaa: new ones for up to 90 days, I am here.
import { Wd, bbP, clamp01, counter, say, seaS, show } from './bbox.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = counter(2.6, 1.1, '#14181c', '#8dff6a');
  return show(stage, dur, { set: st => seaS(st), cam: [3.0, 9.6, 8.4], items: [{ o: C, at: [0, 4.35, .7] }, { o: bbP(2.7, 'happy'), at: [0, 2.4, .5], mood: [[0, 'calm'], [2.07, 'shout']] }, say('UP TO 90 DAYS', 0, 5.75, 0.69, '#2f7fd0', { hide: 2.02 }), say('I AM HERE!', 0, 5.75, 2.07, '#e01b1b')], shake: [2.12], f: t => C.userData.set(Math.round(90 * clamp01((t - 0.17) / 1.0)) + ' DAYS') });
}
