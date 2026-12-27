// Pedda godava: the two fight in a cloud of dust.
import { Wd, flat, plateGuy, say, show, steam } from './ev.js';
export async function build({ dur = 1.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const p = steam(scene, 50, '#e9e3d6', 1.0);
  return show(stage, dur, { set: ['flat', '#ffb199', '#e0533a'], cam: [3.0, 9.4, 8.6], items: [{ o: plateGuy(1.4, '#e08a4a', 'shout', 'Cu'), at: [-.75, 3.0, .3], sway: [.35, 17] }, { o: plateGuy(1.4, '#cdd6de', 'angry', 'Al'), at: [.75, 3.0, .35], sway: [.35, 15] }, say('BIG FIGHT!', 0, 5.6, 0.05, '#ffd23c')], shake: .03, f: t => p(t, .9, 0, 1.7, 1.2, 1.4, 1.6) });
}
