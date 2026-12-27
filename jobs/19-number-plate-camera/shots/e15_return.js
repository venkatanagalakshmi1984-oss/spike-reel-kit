// Merise number plate aa velugu ni nerugaa venakki pamputundi: the shiny plate throws the light straight back.
import { Wd, camP, flat, glowP, plateP, radio2, say, show } from './plate.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const r = radio2(scene, 4, '#ff3b6b'), q = radio2(scene, 5, '#3ddc84');
  return show(stage, dur, { set: ['flat', '#2b3a67', '#0f1630'], cam: [3.0, 9.8, 8.9], items: [{ o: camP(1.6, 'happy'), at: [1.05, 4.65, .5] }, { o: glowP(4), at: [-.2, 2.4, .6], pop: 1.33, pulse: [.06, 9] }, { o: plateP(2.7, 'smug'), at: [-.3, 2.25, .9] }, say('STRAIGHT BACK', 0, 5.95, 2.58, '#1f9d4d')], f: t => { r(t, t < 1.93 ? 1 : 0, [.6, 4.4, 1.1], [-.2, 2.9, 1.2], .3, 1.0, 1.2); q(t, t >= 1.93 ? 1 : 0, [-.2, 2.9, 1.2], [.6, 4.4, 1.1], .9, .4, 1.3); } });
}
