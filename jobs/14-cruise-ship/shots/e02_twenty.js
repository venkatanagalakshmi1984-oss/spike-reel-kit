// Iravai antastulu: floor numbers count up to 20.
import { Wd, flat, say, show, tower } from './cruise.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#cdeeff', '#6db9ec'], cam: [3.3, 10, 9], items: [{ o: tower(5.4, '#fbfaf4', 2.4), at: [0, .4, -.4], grow: [0, 0.97, .25, 1] }, ...[5, 10, 15, 20].map((n, i) => Object.assign(say(n + '', 0, 3.4 + i * .5, 0.07 + i * .28, '#ffd23c', { w: 1.3 + i * .2 }), { hide: 0.35 + i * .28 + (i === 3 ? 9 : 0) })), say('FLOORS!', 0, 6.2, 1.02, '#e01b1b')], shake: [0.97] });
}
