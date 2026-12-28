// Aa tarangaalu tagalagaane neeti kanaalu atoo itoo tirugutaayi: the waves make water molecules turn back and forth.
import { Wd, flat, h2o, say, show, waveP } from './micro.js';
export async function build({ dur = 3.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cfeeff', '#4f9fd8'], cam: [3.0, 9.8, 8.7], items: [...[[-.95, 4.35], [.95, 4.1], [-.8, 2.6], [.95, 2.45]].map(([x, y], i) => ({ o: h2o(1.4, 'worry'), at: [x, y, .5], mood: [[0, 'happy'], [0.73, 'worry'], [2.53, 'shout']] })), { o: waveP(1.7, 'smug'), at: [-3.4, 3.4, 1.0], mv: [[0.08, 1.63, [3.6, 3.4, 1.0], 'lin']] }, say('WATER MOLECULES', 0, 5.75, 1.63, '#2f7fd0', { hide: 2.48 }), say('TURN, TURN!', 0, 5.75, 2.51, '#e01b1b')], f: (t, { I }) => { [0, 1, 2, 3].forEach(i => { I[i].g.rotation.z = t > 0.63 ? .75 * Math.sin(t * 13 + i) : 0; }); } });
}
