// Maa baabai cricket match ki velladu: Baabai goes to the match with a ticket.
import { Wd, ball, say, show, stadS, ticket } from './stadium.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => stadS(st, true), cam: [2.9, 9.8, 9.0], who: [['babai', -.35, 3.2, 'happy up grin wave', { z: 1.2, bob: .1 }]], items: [{ o: ticket(1.5), at: [1.0, 3.5, 1.4], pop: 0.30, sway: [.12, 8] }, { o: ball(.6), at: [-1.45, 4.3, .8], hop: [.35, 6], spin: 3 }, say('CRICKET MATCH!', 0, 5.75, 0.75, '#e01b1b')] });
}
