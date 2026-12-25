// Naalugo secret ship ki rekkalu untaayi: secret four; the ship has bird wings in the sky.
import { Wd, flat, front, pic, poly, say, show } from './cruise.js';
export async function build({ dur = 3.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const wg = s => pic(500, 340, 1.9, g => poly(g, s > 0 ? [[10, 250], [120, 20, 480, 30], [440, 110, 380, 130], [400, 190, 320, 200], [300, 270, 200, 260], [100, 300, 10, 250]] : [[490, 250], [380, 20, 20, 30], [60, 110, 120, 130], [100, 190, 180, 200], [200, 270, 300, 260], [400, 300, 490, 250]], '#ffffff', 18));
  return show(stage, dur, { set: ['flat', '#8fd3ff', '#dff4ff', false], cam: [3.2, 9.8, 9], items: [say('SECRET 4', 0, 5.8, 0.17, '#e01b1b'), { o: wg(-1), at: [-1.25, 3.3, -.2], pop: 1.77, sway: [.3, 9] }, { o: wg(1), at: [1.25, 3.3, -.2], pop: 1.77, sway: [-.3, 9] }, { o: front(1.9, 'happy'), at: [0, 3.2, .1], bob: [.15, 7] }, say('WINGS!', 0, 4.85, 2.37, '#ffd23c', { w: 2.2 })] });
}
