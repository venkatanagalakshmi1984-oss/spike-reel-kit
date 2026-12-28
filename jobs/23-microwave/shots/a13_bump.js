// Okadaaniki okati guddukuntaayi aa godave vedi: they bump, and that fight is the heat.
import { Wd, boom, flame, flat, h2o, pop, say, show } from './micro.js';
export async function build({ dur = 2.9667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffc9b0', '#e0523a'], cam: [3.0, 9.8, 8.6], items: [{ o: h2o(1.8, 'angry'), at: [-1.3, 3.2, .5], jit: .02 }, { o: h2o(1.8, 'angry'), at: [1.3, 3.2, .6], jit: .02 }, { o: boom('BUMP!', 1.5), at: [0, 4.5, 1.0], pop: 0.77, hide: 2.27 }, { o: flame(1.2, 'happy'), at: [0, 4.35, 1.0], pop: 2.37 }, say('BUMP! BUMP!', 0, 5.75, 0.71, '#ffd23c', { hide: 2.32 }), say('THAT IS HEAT!', 0, 5.75, 2.39, '#e01b1b')], shake: [[0.77, .07], [1.27, .05], [2.39, .07]], f: (t, { I }) => { const k = .45 * Math.abs(Math.sin((t - 0.77) * 6)); I[0].g.position.x = -.75 - k; I[1].g.position.x = .75 + k; } });
}
