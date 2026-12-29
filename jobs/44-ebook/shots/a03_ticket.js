// Jebulo unnadi bus ticket: what is in his pocket is a bus ticket.
import { Wd, flat, pocketP, say, show, ticketB } from './ebook.js';
export async function build({ dur = 2.3 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe9b8', '#ffb35c'], cam: [3.0, 9.4, 8.2], items: [{ o: ticketB(2.1), at: [0, 2.6, .5], mv: [[1.03, 1.33, [0, 4.35, .5], 'out']], rot: -.08 }, { o: pocketP(3.0), at: [0, 2.6, .8] }, say('IN HIS POCKET...', 0, 5.7, 0.08, '#2f7fd0', { hide: 1.08 }), say('A BUS TICKET!', 0, 5.7, 1.13, '#e01b1b')], shake: [1.33] });
}
