// Bandikee manchidi kaadu jebukee manchidi kaadu: bad for the bike and bad for the pocket.
import { Wd, flat, mbike, pocket, rupee, say, show } from './pump.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.7, 8.6], items: [{ o: mbike(2.6, 'sad'), at: [-.35, 4.0, .5], pop: 0.07 }, { o: pocket(1.7), at: [.6, 1.7, .6], pop: 1.32 }, ...[0, 1, 2].map(i => ({ o: rupee(.26), at: [.3 + i * .35, 2.2, .9], mv: [[1.57 + i * .2, 2.57 + i * .2, [-.8 + i * .9, 6.8, .9], 'out']], pop: 1.47 })), say('BAD FOR BIKE', 0, 5.75, 0.12, '#e01b1b', { hide: 1.27 }), say('BAD FOR POCKET!', 0, 5.75, 1.34, '#e01b1b')], shake: [1.42] });
}
