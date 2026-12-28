// Vaana neellu pakkaki povadaaniki: for rain water to go aside.
import { Wd, drop, flat, grooP, rainD, say, show } from './ptyre.js';
export async function build({ dur = 1.8667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8aa6c4', '#4a6a8f'], cam: [3.0, 9.6, 8.5], items: [{ o: grooP(2.0), at: [0, 2.9, .5] }, ...Array.from({ length: 12 }, (_, i) => ({ o: rainD(.13), at: [-1.8 + (i * .73) % 3.6, 6, .4] })), ...[-1, 1].flatMap(s => [0, 1, 2].map(i => ({ o: drop(.42), at: [s * .8, 1.9 + i * .8, 1.0] }))), say('WATER GOES ASIDE', 0, 5.75, 0.47, '#2f7fd0', { z: 1.6 })], f: (t, { I }) => { for (let i = 0; i < 12; i++) I[1 + i].g.position.y = 6.2 - ((t * 5.5 + i * 1.37) % 5.2); for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, u = (t * 1.7 + (i % 3) * .33) % 1; I[13 + i].g.position.x = s * (.9 + u * .9); I[13 + i].g.position.y = 1.9 + (i % 3) * .8 + .35 * Math.sin(u * 3.1); } } });
}
