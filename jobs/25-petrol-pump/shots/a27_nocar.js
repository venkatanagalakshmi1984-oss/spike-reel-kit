// Appatiki petrol carle levu: there were no petrol cars then.
import { Wd, carOld, flat, redX, say, show } from './pump.js';
export async function build({ dur = 2.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#6fb7e6'], cam: [3.0, 9.6, 8.5], items: [{ o: carOld(3.2), at: [0, 2.7, .5], hop: [.05, 9] }, { o: redX(1.7), at: [0, 2.75, 1.0], pop: 1.70 }, say('NO PETROL CARS THEN!', 0, 5.5, 0.89, '#e01b1b')], shake: [1.75] });
}
