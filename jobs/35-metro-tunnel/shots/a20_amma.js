// Maa amma gaajulu anta unte cheyyi lechede kaadu: if Amma's bangles were that heavy she could not lift her hand.
import { REACH, T, Wd, bangP, homeS, say, show } from './metro.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], who: [['amma', -.2, 3.1, [[0, 'happy up smile REACH'], [1.52, 'shock worried wavy hips +sweat']], { z: .9, jit: .01 }]], items: [{ o: bangP(1.5), at: [1.05, 4.2, 1.2], mv: [[0.77, 1.52, [1.05, 1.6, 1.2], 'in']] }, { o: bangP(1.5, '#c9d2da'), at: [1.1, 4.9, 1.1], mv: [[0.97, 1.67, [1.15, 2.05, 1.1], 'in']] }, say('MOM\'S BANGLES?', 0, 5.65, 0.31, '#8338ec', { hide: 1.57 }), say('HAND WON\'T LIFT!', 0, 5.65, 1.63, '#e01b1b')], shake: [1.53, 1.69] });
}
