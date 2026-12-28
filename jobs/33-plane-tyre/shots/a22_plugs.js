// Appudu chakramlo unna chinna biradaalu karigi gaalini vadilestaayi: then small plugs in the wheel melt and let the air out.
import { Wd, flat, plugW, puffC, say, show } from './ptyre.js';
export async function build({ dur = 4.1 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const W = plugW(3.2);
  return show(stage, dur, { set: ['flat', '#ffe0c2', '#ff9a5a'], cam: [3.0, 9.7, 8.4], items: [{ o: W, at: [0, 2.95, .5] }, ...[[-1.3, 4.3], [1.3, 4.3], [1.45, 1.9], [-1.45, 1.9]].map(([x, y], i) => ({ o: puffC(.9), at: [x * .6, 2.95 + (y - 2.95) * .6, .9], pop: 3.02 + i * .1, mv: [[3.07 + i * .1, 3.97 + i * .1, [x, y, .9]]] })), say('SMALL PLUGS', 0, 5.75, 1.33, '#1f9d4d', { hide: 2.22 }), say('THEY MELT!', 0, 5.75, 2.29, '#ff7a1a', { hide: 3.32 }), say('AIR GOES OUT', 0, 5.75, 3.37, '#2f7fd0')], f: t => W.userData.melt((t - 2.07) / 1.0) });
}
