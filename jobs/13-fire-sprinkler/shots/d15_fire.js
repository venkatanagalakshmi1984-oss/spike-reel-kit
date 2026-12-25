// Kinda manta puttindi anukondi: a wastebasket fire starts under the sprinkler.
import { ROOF, Wd, flame, flat, head, office, say, show, steam } from './sprink.js';
export async function build({ dur = 1.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage); const s = steam(scene, 20, '#8b939b', .45);
  return show(stage, dur, { set: 'none', cam: [3.2, 10, 9.2], who: [['boss', -1.25, 2.5, [[0, 'dot flat flat hips'], [0.63, 'shock worried shout UP +sweat']], { z: 1.4 }]], items: [{ o: head(.95, { mood: 'calm' }), at: [.6, ROOF, .4] }, { o: flame(1.7, 'smug'), at: [.7, 1.9, .8], grow: [0.23, 1.13, .05, 1], hop: [.06, 14] }, say('FIRE!', -.7, 4.4, 0.68, '#ff7a1a', { w: 2 })], f: t => s(t, t > 0.63 ? .5 : 0, .7, 2.8, .8, 1.6, .4) });
}
