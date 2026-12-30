// Meeru maatram pattaala daggara aadakandi: but you, do not play near the tracks.
import { REACH, T, Wd, alongS, cir, line, noSign, say, show } from './trn.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => alongS(st), cam: [2.9, 9.5, 8.4], who: [['amma', -.95, 2.9, 'wide angry open REACH', { z: 1.0 }]], items: [{ o: noSign(1.9, g => { cir(g, 300, 170, 56, '#1c1612', 0); line(g, [[300, 230], [300, 360]], '#1c1612', 50); line(g, [[300, 360], [220, 470]], '#1c1612', 40); line(g, [[300, 360], [380, 470]], '#1c1612', 40); line(g, [[300, 260], [200, 200]], '#1c1612', 34); line(g, [[300, 260], [400, 200]], '#1c1612', 34); }), at: [.85, 3.5, .8], pop: 1.07 }, say('BUT YOU...', 0, 5.7, 0.23, '#2f7fd0', { hide: 1.05 }), say('DON\'T PLAY ON TRACKS!', 0, 5.7, 1.09, '#e01b1b')], shake: [1.77] });
}
