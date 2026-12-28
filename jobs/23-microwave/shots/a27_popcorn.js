// Mundu popcorn chesaaru super: first they made popcorn, super.
import { Wd, cir, flat, pic, pop, say, show } from './micro.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6e6', '#e8506a'], cam: [3.0, 9.6, 8.6], items: [{ o: pop(2.2, 'happy'), at: [0, 2.95, .5], pop: 0.50, hop: [.08, 10] }, ...[0, 1, 2, 3, 4, 5].map(i => ({ o: pic(200, 200, .42, g => { for (const [x, y] of [[70, 80], [130, 80], [100, 130]]) cir(g, x, y, 44, '#fff6d6', 12); for (const [x, y] of [[70, 80], [130, 80], [100, 130]]) cir(g, x, y, 38, '#fff6d6', 0); }), at: [-1.5 + i * .6, 4.4, .9], pop: 1.10 + i * .06, hop: [.4, 7 + i] })), say('POPCORN', 0, 5.75, 0.62, '#2f7fd0', { hide: 1.65 }), say('SUPER!', 0, 5.75, 1.72, '#1f9d4d')] });
}
