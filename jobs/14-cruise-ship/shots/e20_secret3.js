// Moodo secret ballast tankulu: secret three; the name board drops with a splash.
import { Wd, burst, drop, flat, say, show } from './cruise.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 60, '#58b9f5', .1);
  return show(stage, dur, { set: ['flat', '#cdeeff', '#4a9be0'], cam: [3.0, 9.6, 8.9], items: [say('SECRET 3', 0, 5.5, 0.15, '#e01b1b'), { o: drop(1.7, 'happy'), at: [0, 2.6, .3], hop: [.2, 8] }, say('BALLAST TANKS', 0, 4.4, 1.15, '#ffd23c')], f: t => b(t, 1.15, [0, 3.6, 1], 3) });
}
