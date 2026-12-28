// Okkasaarigaa enimidi pencillu daakaa andaroo kavalalu: up to eight pencils at once, all twins.
import { Wd, flat, pencil, say, show } from './pencil.js';
export async function build({ dur = 3.8 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.8, 8.7], items: [...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ o: pencil(.46, 2.9, '#e3b06a', 'happy', { rub: 0 }), at: [-1.6 + i * .457, 3.2, .5], pop: 0.40 + i * .1, hop: [.07, 9 + i * .3] })), say('UP TO 8 AT ONCE', 0, 5.7, 1.33, '#2f7fd0', { hide: 3.10 }), say('ALL TWINS!', 0, 5.7, 3.16, '#e01b1b')] });
}
