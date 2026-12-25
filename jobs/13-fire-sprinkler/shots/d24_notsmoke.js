// Idi poga ni choosi kaadu vedini choosi pani chestundi: smoke is crossed out, heat gets the tick.
import { Wd, cloudy, cross, faced, flame, flat, say, show, steam, tick } from './sprink.js';
export async function build({ dur = 3.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const s = steam(scene, 26, '#8b939b', .5);
  return show(stage, dur, { set: ['flat', '#fff3c4', '#ffc45c'], cam: [3.1, 9.8, 9], items: [{ o: faced(cloudy('', 1.9), 'smug', .9, 0, .15), at: [-.95, 3.3, .4], sway: [.05, 7] }, { o: cross(1.1), at: [-.55, 2.7, .9], pop: 0.93 }, { o: flame(1.5, 'happy'), at: [.95, 3.3, .4], pop: 1.83, hop: [.08, 11] }, { o: tick(1.1), at: [1.35, 2.5, .9], pop: 2.18 }, say('SMOKE', -.95, 4.9, 0.23, '#ffffff', { w: 1.7 }), say('HEAT', .95, 4.9, 1.88, '#e01b1b', { w: 1.6 })], shake: [0.93, 2.23] });
}
