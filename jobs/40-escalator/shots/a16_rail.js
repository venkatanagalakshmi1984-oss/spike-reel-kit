// Chetito pattukune rubber pattee koodaa gundrangaa tirugutoone untundi: the rubber handrail also keeps going round.
import { Wd, flat, railP, say, show } from './esc.js';
export async function build({ dur = 3.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const R = railP(3.7, { hand: true });
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.5, 8.2], items: [{ o: R, at: [0, 3.3, .5] }, say('THE RUBBER RAIL TOO', 0, 5.7, 0.53, '#2f7fd0', { hide: 1.99 }), say('GOES ROUND AND ROUND', 0, 5.7, 2.03, '#e01b1b')], f: t => R.userData.set((t - -0.07) * .1) });
}
