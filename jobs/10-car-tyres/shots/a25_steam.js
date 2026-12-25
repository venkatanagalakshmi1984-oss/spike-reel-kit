// Tyre arustundi, ammo aaviri snaanam: the tyre sits in the mould like a steam bath with a towel and yells.
import { Wd, flat, line, mould, pic, poly, say, show, steam, tyreGuy } from './tyre.js';
export async function build({ dur = 2.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 60, '#ffffff', .8); const m = mould(3.9); m.userData.close(1); const w = pic(500, 200, 1.5, g => { poly(g, [[30, 180], [40, 60, 160, 50], [250, 10, 360, 50], [470, 70, 470, 180], [250, 150, 30, 180]], '#fff', 15); line(g, [[60, 130], [250, 96, 440, 130]], '#2f7fd0', 14); });
  return show(stage, dur, { set: ['flat', '#ffcf9e', '#ff7a4a'], cam: [3.2, 9.6, 8.8], items: [{ o: m, at: [0, 3.0, .2] }, { o: tyreGuy(2.5, 'red', 'shout'), at: [0, 3.0, .4], pulse: [.03, 22] }, { o: w, at: [0, 4.05, .7] }, say('STEAM BATH!', 0, 5.95, 1.77, '#ffd23c')], shake: .015, f: t => s(t, .8, 0, 3.2, 1.2, 3, 2.2) });
}
