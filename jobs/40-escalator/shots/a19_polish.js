// Maa baabai rojoo daanito bootlu tuduchukuntaadu: Baabai cleans his shoes with it every day.
import { Wd, brushP, mallS, say, shoeS, show, starZ } from './esc.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => mallS(st), cam: [2.9, 9.4, 8.2], who: [['babai', -.95, 2.9, 'happy up grin hips', { z: 1.0 }]], items: [{ o: brushP(1.9), at: [.85, 3.55, .9] }, { o: shoeS(1.35, '#8a4a22'), at: [.75, 2.75, 1.0], swim: [.22, 11] }, { o: starZ(.4), at: [1.45, 3.1, 1.2], pop: 1.50, pulse: [.2, 9] }, say('FREE SHOE POLISH!', 0, 5.65, 0.80, '#1f9d4d')] });
}
