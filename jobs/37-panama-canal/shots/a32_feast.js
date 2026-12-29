// Maa baabai pelli bhojanam chesi velte: if Baabai went after a wedding feast.
import { Wd, homeS, leafP, say, show } from './canal.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#ffe0b0'), cam: [2.9, 9.6, 8.4], who: [['babai', -.95, 3.0, 'happy up grin BELLY', { z: 1.0 }]], items: [{ o: leafP(2.0), at: [.75, 2.8, .9], pop: 0.93 }, say('BABAI AFTER A WEDDING', 0, 5.7, 0.53, '#8338ec')] });
}
