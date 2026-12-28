// Andulo notla dabbaalu untaayi okko dabbaalo oke rakam notlu: boxes of notes, one kind in each.
import { Wd, cass, flat, say, show } from './cash.js';
export async function build({ dur = 4.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#fff0c2', '#ffb35c'], cam: [3.0, 9.8, 8.8], items: [...[['100', '#c9b8e8'], ['200', '#ffcf8a'], ['500', '#b8d8a0']].map(([v, c], i) => ({ o: cass(1.15, v, c, 'happy'), at: [-1.2 + i * 1.2, 3.0, .5], pop: 0.43 + i * .18, hop: [.05, 9] })), say('NOTE BOXES', 0, 5.6, 0.73, '#2f7fd0', { hide: 2.63 }), say('ONE KIND IN EACH', 0, 5.6, 2.67, '#1f9d4d')] });
}
