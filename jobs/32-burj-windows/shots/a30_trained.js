// Idi sikshana unnavaalla pani: this is work for trained people.
import { Wd, badgeP, flat, say, show } from './burjw.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.5, 8.5], items: [{ o: badgeP(2.3), at: [0, 2.85, .5], sway: [.06, 5] }, say('TRAINED PEOPLE ONLY', 0, 5.7, 0.57, '#1f9d4d')] });
}
