// Steel ginnelu gudlu koodaa pettakandi: no steel bowls and no eggs either.
import { Wd, flat, noSign, poly, pop, say, show } from './micro.js';
export async function build({ dur = 2.1333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.6, 8.5], items: [{ o: noSign(1.9, g => { poly(g, [[130, 250], [470, 250], [420, 420], [180, 420]], '#cfd6dc', 18); }), at: [-.92, 3.75, .5], pop: 0.13 }, { o: noSign(1.9, g => { poly(g, [[300, 130], [420, 210, 420, 330], [410, 460, 300, 460], [190, 460, 180, 330], [180, 210, 300, 130]], '#fff4e0', 18); }), at: [.92, 3.75, .5], pop: 0.88 }, say('NO STEEL', -.86, 2.4, 0.13, '#1c1612', { w: 1.55 }), say('NO EGGS', .86, 2.4, 0.91, '#1c1612', { w: 1.55 }), say('NEVER PUT THESE!', 0, 5.75, 1.23, '#e01b1b')], shake: [0.18, 0.93] });
}
