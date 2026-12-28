// Rahasyam cycle chakram: the secret is a bicycle wheel.
import { Wd, flat, mark, say, show, wheelP } from './stadium.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#8a4fd0', '#2a0f4a'], cam: [3.0, 9.4, 8.5], items: [{ o: mark('?', 2.2, '#ffd23c'), at: [0, 3.3, .5], pop: 0.27, hide: 1.07, pulse: [.06, 9] }, { o: wheelP(3.1, 'happy'), at: [0, 3.2, .5], pop: 1.07, spin: -.5 }, say('THE SECRET', 0, 5.65, 0.27, '#8338ec', { hide: 1.07 }), say('CYCLE WHEEL!', 0, 5.65, 1.53, '#e01b1b')], shake: [[1.17, .09]], f: (t, { I }) => { I[1].o.children[0].rotation.z = .5 * t; } });
}
