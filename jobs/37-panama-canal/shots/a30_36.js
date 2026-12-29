// Ticket muppai aaru centlu: ticket, 36 cents.
import { Wd, flat, say, show, tickP } from './canal.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.4, 8.2], items: [{ o: tickP('36 CENTS', 3.1), at: [0, 3.1, .5], pop: 0.13, sway: [.05, 6] }, say('HIS TICKET?', 0, 5.65, 0.17, '#2f7fd0', { hide: 0.77 }), say('ONLY 36 CENTS!', 0, 5.65, 0.81, '#e01b1b')], shake: [0.87] });
}
