// Adi neellani godugu aakaaramlo chimmutundi: water hits the plate and spreads like an umbrella.
import { ROOF, Wd, flame, head, office, say, show, spray2, umb } from './sprink.js';
export async function build({ dur = 2.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  office(stage, '#cfe0ea', false); const s = spray2(scene, 260);
  return show(stage, dur, { set: 'none', cam: [3.3, 10, 9.2], items: [{ o: head(1.4, { broken: true }), at: [0, ROOF + .2, .3] }, { o: umb(3.4), at: [0, 2.9, -.4], pop: 0.96 }, say('LIKE UMBRELLA', 0, 1.0, 1.08, '#ffd23c', { hide: 1.09 }), { o: flame(1.0, 'sad'), at: [0, .6, .9], grow: [0.23, 2.43, 1, .25] }], f: t => s(t, 1, 0, ROOF - 1.95, .5, 2.7, 4.4) });
}
