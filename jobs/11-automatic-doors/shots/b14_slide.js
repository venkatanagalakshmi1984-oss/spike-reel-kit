// Door pakkaki jarugutundi: the motor runs and the doors slide apart; Taatayya is still.
import { Wd, clamp01, guard, mall, motorGuy, show } from './doors.js';
export async function build({ dur = 1.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const d = mall(stage, ''); const m = motorGuy(1.6, 'happy');
  return show(stage, dur, { set: 'none', cam: [3.1, 9.8, 9], who: [['tata', 0, 2.8, 'happy up - OPEN', { z: 1.7 }]], items: [{ o: m, at: [.95, 5.1, .8] }, { o: guard(1.2, 'happy'), at: [-.95, 5.15, .8] }], f: t => { m.userData.wheel(-t * 14); d.userData.open(Wd.ease(clamp01((t - 0.07) / .75))); } });
}
