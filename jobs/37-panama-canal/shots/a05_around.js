// Lekapote dakshina america mottam chutti raavaali: otherwise you go around all of South America.
import { Wd, clamp01, dotP, mapS, say, shipS, show } from './canal.js';
export async function build({ dur = 3.2333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = [[-.6, 3.55], [-.75, 2.6], [-.55, 1.25], [.1, .1], [1.05, .95], [1.8, 2.6], [1.3, 4.45], [.35, 4.3]];
  return show(stage, dur, { set: st => mapS(st), cam: [2.75, 10.2, 9.0], items: [{ o: shipS(1.0, 'worry'), at: [-.6, 3.55, .9] }, ...P.slice(1).map(([x, y], i) => ({ o: dotP(.2), at: [x, y, .6], pop: 0.53 + i * .3 })), say('WITHOUT IT...', 0, 5.7, 0.13, '#2f7fd0', { hide: 0.91 }), say('ALL THE WAY AROUND!', 0, 5.7, 0.95, '#e01b1b')], f: (t, { I }) => { const u = clamp01((t - 0.43) / 2.4) * 6.99, k = Math.floor(u), q = u - k; I[0].g.position.x = P[k][0] + (P[k + 1][0] - P[k][0]) * q; I[0].g.position.y = P[k][1] + (P[k + 1][1] - P[k][1]) * q; } });
}
