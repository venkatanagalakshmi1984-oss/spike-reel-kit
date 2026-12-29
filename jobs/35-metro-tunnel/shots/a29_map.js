// Maa baabai maatram map choosi koodaa tappipotaadu: but my Baabai gets lost even with a map.
import { HOLD, REACH, Wd, flat, mapP, road, say, show } from './metro.js';
export async function build({ dur = 3.3667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['road'], cam: [2.9, 9.5, 8.4], who: [['babai', -.95, 3.0, [[0, 'dot up flat REACH'], [2.27, 'shock worried wavy HOLD +sweat']], { z: 1.1 }]], items: [{ o: mapP(1.9), at: [.72, 3.0, .8], pop: 0.87, sway: [.06, 6] }, say('BUT MY BABAI...', 0, 5.65, 0.22, '#2f7fd0', { hide: 1.47 }), say('LOST WITH A MAP!', 0, 5.65, 1.52, '#e01b1b')], shake: [2.37] });
}
