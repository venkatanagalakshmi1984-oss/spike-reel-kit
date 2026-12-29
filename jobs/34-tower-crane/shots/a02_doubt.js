// Maa baabai doubt, daanni paiki ettina crane edi: Baabai's doubt, which crane lifted this crane.
import { WHO, Wd, craneG, flat, say, show, siteS } from './crane.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const C = craneG(5, 2.6, 'smug', .5);
  return show(stage, dur, { set: st => siteS(st), cam: [3.0, 9.8, 8.7], who: [['babai', -1.05, 2.9, [[0, 'dot up flat hips'], [1.37, 'dot worried flat THINK']], { z: 1.2 }]], items: [{ o: C, at: [.75, 1.3, .4] }, say('MY DOUBT IS...', 0, 5.75, 0.67, '#2f7fd0', { hide: 1.57 }), say('WHO LIFTED THIS CRANE?', 0, 5.75, 1.61, '#e01b1b')] });
}
