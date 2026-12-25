// Chooddaaniki maa pinni chesina halwa laage untundi: Pinni's black halwa looks just the same; Maavayya is not sure.
import { HOLD, REACH, Wd, bowl, room, say, show, steam } from './tyre.js';
export async function build({ dur = 3.2667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 20, '#ffffff', .45);
  return show(stage, dur, { set: 'room', cam: [2.9, 9.8, 9.2], who: [['pinni', -1.25, 2.7, 'happy up grin REACH'], ['mama', 1.35, 2.5, [[0, 'dot up tache hips'], [1.47, 'shock worried wavy HOLD +sweat']]]], items: [{ o: bowl(2.1), at: [.05, 2.95, 1.6], sway: [.04, 7] }, say("PINNI'S HALWA", 0, 5.3, 0.97, '#ffd23c')], f: t => s(t, .8, 0, 3.5, 1.5, 1.4, .5) });
}
