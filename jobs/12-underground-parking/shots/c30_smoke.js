// Inko samasya carla poga: the underground hall fills with grey smoke; cars cough.
import { Wd, carPic, hall, say, show, steam } from './park.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  hall(stage); const s = steam(scene, 60, '#8b939b', .9);
  return show(stage, dur, { set: 'none', cam: [2.9, 10, 9.2], items: [{ o: carPic(2.6, '#e63946', 'worry'), at: [-.6, 2.0, .6], jit: .02 }, { o: carPic(2.2, '#1f9d4d', 'worry'), at: [.8, 3.5, -1.5], jit: .02 }, say('CAR SMOKE', 0, 5.6, 1.07, '#4a4f57')], f: t => { s(t, .75, 0, 1.4, .9, 4, 3); } });
}
