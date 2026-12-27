// Aayana geeste prapanchamlo shopping e maaripoyindi: his lines changed shopping in the whole world.
import { Wd, cart, flat, globe, say, show } from './barcode.js';
export async function build({ dur = 3.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#5a6bb8', '#1a2142'], cam: [3.1, 9.8, 8.9], items: [{ o: globe(2.7, 'happy'), at: [0, 3.2, .3], sway: [.06, 5] }, ...[0, 1, 2, 3, 4].map(i => ({ o: cart(.85, ['#e63946', '#ffd23c', '#3ddc84', '#ff8fb8', '#58d2ff'][i]), at: [0, 3.2, 1], pop: 1.15 + i * .12 })), say('HIS LINES', 0, 5.8, 0.10, '#ffd23c', { hide: 1.10 }), say('NEW SHOPPING!', 0, 5.8, 1.90, '#e01b1b')], f: (t, { I }) => [0, 1, 2, 3, 4].forEach(i => { const a = t * .9 + i * Math.PI * .4; I[1 + i].g.position.set(Math.cos(a) * 1.5, 3.2 + Math.sin(a) * 1.55, 1); }) });
}
