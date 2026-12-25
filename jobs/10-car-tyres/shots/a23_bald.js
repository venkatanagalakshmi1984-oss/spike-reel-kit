// Gundu kottinchukunna maa baabai laagaa, nunnagaa untundi: a razor passes and Baabai's bald head shines like a bulb.
import { Wd, burst, razor, room, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const b = burst(scene, 40, '#ffffff', .08);
  return show(stage, dur, { set: 'room', cam: [2.9, 9.4, 8.6], who: [['babai', -.75, 3.3, [[0, 'dot worried tache hips hair:none'], [1.00, 'happy up grin ONE hair:none']]]], items: [{ o: razor(1.4), at: [-1.6, 3.9, 1.8], mv: [[0, 0.95, [.3, 4.0, 1.8]]], bob: [.1, 14], hide: 1.00 }, { o: tyreGuy(1.8, 'smooth', 'happy'), at: [.95, 2.6, 1], pop: 1.40, hop: [.12, 9] }, say('SMOOTH!', .1, 5.6, 2.00, '#ffd23c')], f: t => { b(t, 1.05, [-.75, 3.3, 1.9], 1.4); b(t > 2.00 ? t : 0, 2.05, [-.75, 3.3, 1.9], 1.4); } });
}
