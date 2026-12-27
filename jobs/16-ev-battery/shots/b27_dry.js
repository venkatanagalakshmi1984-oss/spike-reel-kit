// Anduke aa gadini chaalaa podigaa unchutaaru: a fan blows the moisture out of the dry room.
import { Wd, cell, factory, moist, say, show, steam } from './ev.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const p = steam(scene, 30, '#ffffff', .5);
  return show(stage, dur, { set: ['factory', '#f4ead2'], cam: [3.0, 10, 9.1], who: [['engineer', -1.2, 2.7, 'happy smug smirk hips', { z: 1.6 }]], items: [{ o: moist(1.5, 'worry'), at: [.6, 3.1, .9], mv: [[1.20, 1.90, [4.6, 4.6, .9], 'in']], sway: [.15, 12], mood: [[1.20, 'shout']] }, { o: cell(1.0, 'happy'), at: [.6, 3.1, 1.0], pop: 1.95, hop: [.1, 9] }, say('VERY DRY ROOM', 0, 5.7, 0.60, '#e07b30')], f: t => { for (let i = 0; i < 1; i++) p(t, t > 1.10 && t < 2.10 ? .7 : 0, .4, 2.6, 1.1, 1.6, 1.5); } });
}
