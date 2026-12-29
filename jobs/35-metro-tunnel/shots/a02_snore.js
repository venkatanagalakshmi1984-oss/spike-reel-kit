// Maa baabai guraka: my Baabai is snoring.
import { Wd, homeS, say, show, sleepB, zzz } from './metro.js';
export async function build({ dur = 1.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st), cam: [2.9, 9.5, 8.4], items: [{ o: sleepB(3.4), at: [0, 2.6, .6], pulse: [.025, 5] }, { o: zzz(1.3), at: [.9, 4.4, .9], pop: 0.27, bob: [.1, 5] }, say('BABAI SNORES...', 0, 5.65, 0.57, '#8338ec')] });
}
