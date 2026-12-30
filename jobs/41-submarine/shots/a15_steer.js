// Avi vanchite neellalone paiki kindaki tirugutundi: bend them and it turns up and down in the water.
import { Wd, deepS, say, show, subP } from './sub.js';
export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const F = subP(3.4, 'happy');
  return show(stage, dur, { set: st => deepS(st), cam: [3.0, 9.6, 8.3], items: [{ o: F, at: [0, 3.4, .5] }, say('BEND THEM:', 0, 5.75, 0.07, '#2f7fd0', { hide: 1.69 }), say('UP!', 0, 5.75, 1.73, '#1f9d4d', { hide: 2.11 }), say('AND DOWN!', 0, 5.75, 2.15, '#e01b1b')], f: t => { const k = t < 0.93 ? 0 : Math.sin((t - 0.93) * 2.9); F.userData.set(k); F.rotation.z = k * .28; F.position.y = t < 0.93 ? 0 : (1 - Math.cos((t - 0.93) * 2.9)) * .25 - .1; } });
}
