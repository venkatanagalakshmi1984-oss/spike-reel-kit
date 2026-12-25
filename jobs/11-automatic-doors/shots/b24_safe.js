// Door moosukodu, Baabai safe: the doors go back; Baabai dances; safe sign.
import { HOLD, Wd, burst, clamp01, mall, say, show } from './doors.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); const b = burst(scene, 70, '#ffe14a', .09);
  return show(stage, dur, { set: 'none', cam: [2.9, 9.8, 9], who: [['babai', 0, 3.0, [[0, 'wide worried wavy HOLD +sweat'], [0.87, 'dot up smile hips'], [1.74, 'happy up grin UP']], { z: 1.3, bob: .15, f: 11 }]], items: [say('BAABAI SAFE!', 0, 5.6, 1.74, '#1f9d4d')], f: t => { d.userData.open(.45 + .55 * Wd.ease(clamp01((t - 0.07) / .6))); b(t, 1.77, [0, 4, 1.8], 3); } });
}
