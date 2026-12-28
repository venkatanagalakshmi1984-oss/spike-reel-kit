// Maa baabai ayite phone charger: uncle saves only the phone charger.
import { REACH, Wd, chargerP, say, show, yard } from './holmes.js';
export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: 'yard', cam: [2.9, 9.6, 8.5], who: [['babai', -.95, 3.1, [[0, 'dot smug - hips'], [1.21, 'happy up - REACH']], { z: 1.0, bob: .1 }]], items: [{ o: chargerP(1.9), at: [.85, 3.35, .9], pop: 1.21, sway: [.08, 7], pulse: [.04, 9] }, say('MY BABAI...', 0, 5.6, 0.23, '#ffd23c', { hide: 1.19 }), say('PHONE CHARGER!', 0, 5.6, 1.21, '#1f9d4d')], shake: [1.25] });
}
