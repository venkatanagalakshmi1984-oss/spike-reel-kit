// Golusu teginaa bandi venakki jaarakundaa pattukune: even if the chain breaks, it holds the car from sliding back.
import { Wd, boom, clamp01, climbG, say, show, skyS, tick } from './coaster.js';
export async function build({ dur = 3.0667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const G = climbG([['babai', 'o', 0], ['guy', 'o', 0]]);
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.8, 8.6], items: [{ o: G, at: [0, 3.2, .3] }, { o: boom('SNAP!', 1.5), at: [-.95, 4.65, 1.0], pop: 0.57, hide: 1.67 }, { o: tick(1.3), at: [-1.0, 4.55, 1.0], pop: 2.57 }, say('CHAIN BREAKS?', 0, 5.85, 0.27, '#e01b1b', { hide: 1.69 }), say('NO SLIDING BACK!', 0, 5.85, 1.73, '#1f9d4d')], f: t => G.userData.set(Math.min(t, 0.57) * .5, clamp01((t - 0.57) / .35)), shake: [0.62] });
}
