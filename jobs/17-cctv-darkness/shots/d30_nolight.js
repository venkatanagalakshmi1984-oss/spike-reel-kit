// Daaniki ae lightoo akkarledu: it kicks away the torch and the bulb.
import { Wd, bulb2, cross, flat, say, show, torch } from './cctv.js';
export async function build({ dur = 1.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd98a', '#e0703a'], cam: [3.0, 9.6, 8.8], items: [{ o: bulb2(1.4), at: [-.95, 3.7, .5] }, { o: torch(1.8), at: [.95, 3.6, .5] }, { o: cross(1.7), at: [-.95, 3.7, 1], pop: 0.50 }, { o: cross(1.7), at: [.95, 3.6, 1], pop: 0.75 }, say('NO LIGHT NEEDED', 0, 5.6, 0.90, '#1f9d4d')], shake: [0.55, 0.80] });
}
