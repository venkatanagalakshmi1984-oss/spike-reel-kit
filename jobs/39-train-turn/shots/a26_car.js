// Maa baabai ki steering unna car ichchinaa: even if Baabai gets a car with a steering wheel.
import { Wd, carPic, road, say, show, steerP } from './trn.js';
export async function build({ dur = 2.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['road', false], cam: [2.9, 9.8, 8.6], who: [['babai', -1.15, 2.5, 'happy up grin UP', { z: 1.6 }]], items: [{ o: carPic(2.5, '#e63946', 'happy'), at: [.5, 1.5, 1.0] }, { o: steerP(1.1), at: [.9, 3.6, 1.0], pop: 1.17, sway: [.4, 6] }, say('GIVE BABAI A CAR...', 0, 5.75, 0.47, '#2f7fd0')] });
}
