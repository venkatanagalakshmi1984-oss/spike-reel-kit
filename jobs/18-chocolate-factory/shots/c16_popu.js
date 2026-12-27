// Ammo, idi yaatra kaadu, popu: the bean finds out it sits in a frying pan.
import { Wd, bean, flames, flat, pan2, say, show, steam } from './choco.js';
export async function build({ dur = 2.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 26, '#ffffff', .45);
  return show(stage, dur, { set: ['flat', '#ffb37a', '#d9402a'], cam: [3.0, 9.4, 8.6], items: [{ o: bean(1.35, 'shout'), at: [-.35, 3.7, .5], jit: .025, hop: [.2, 11] }, { o: pan2(3.7), at: [.25, 2.75, .9] }, { o: flames(2.4), at: [-.3, 1.75, .6], jit: .02 }, say('NOT A TRIP!', 0, 5.6, 0.55, '#8a6a44', { hide: 1.50 }), say('A FRY-UP!', 0, 5.6, 1.58, '#ffd23c')], shake: [[1.58, .09]], f: t => s(t, .8, -.3, 4.2, 0, 1.4, 1.4) });
}
