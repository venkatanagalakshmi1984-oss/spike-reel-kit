// Daanlo mattee neellu kalipi: clay and water are mixed in.
import { Wd, bowlM, clayP, drop, flat, say, show } from './pencil.js';
export async function build({ dur = 3.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.0, 9.8, 8.7], items: [{ o: clayP(1.4, 'happy'), at: [-.95, 4.6, .4], pop: 0.57, mv: [[1.17, 1.67, [-.4, 2.8, .4], 'in']], hide: 1.67 }, { o: drop(1.1, 'happy'), at: [.95, 4.6, .4], pop: 1.47, mv: [[1.92, 2.37, [.4, 2.8, .4], 'in']], hide: 2.37 }, { o: bowlM(3.1), at: [0, 2.6, .8], hop: [.05, 10] }, say('+ CLAY', 0, 5.95, 0.62, '#8a6a44', { hide: 1.47 }), say('+ WATER', 0, 5.95, 1.50, '#2f7fd0', { hide: 2.39 }), say('MIX!', 0, 5.95, 2.42, '#e01b1b')], shake: [1.67, 2.37] });
}
