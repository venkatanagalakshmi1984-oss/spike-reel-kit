// Daari maatram pattaalade, etu teesukelte ate: the way belongs to the rails, wherever they lead.
import { Wd, bendP, flat, say, show } from './trn.js';
export async function build({ dur = 3.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const B = bendP(4.2);
  return show(stage, dur, { set: ['flat', '#bfe8a8', '#6dbb58', false], cam: [3.0, 9.9, 8.6], items: [{ o: B, at: [-.15, 3.2, .4] }, say('THE RAILS DECIDE!', 0, 5.85, 0.93, '#e01b1b', { hide: 1.93 }), say('THEY LEAD, IT FOLLOWS', 0, 5.85, 1.97, '#1f9d4d')], f: t => B.userData.set((t - 0.13) / 4.4) });
}
