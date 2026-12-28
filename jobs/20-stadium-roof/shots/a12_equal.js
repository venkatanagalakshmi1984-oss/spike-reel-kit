// Anni vaipulaa samaanamgaa laagite adi gaallone aagutundi: equal pull from all sides keeps it in the air.
import { Wd, arrow2, flat, roofTop, say, show } from './stadium.js';
export async function build({ dur = 3.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d8f3ff', '#58b4e6'], cam: [3.1, 9.8, 8.8], items: [{ o: roofTop(2.3, 'i', 'happy'), at: [0, 3.2, .5], bob: [.05, 5] }, ...[0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3 + Math.PI / 6; return { o: arrow2(.8, '#ffd23c'), at: [Math.cos(a) * .85, 3.2 + Math.sin(a) * .85, .8], rot: a, pop: 0.53 + i * .08, mv: [[1.03, 1.53, [Math.cos(a) * 1.35, 3.2 + Math.sin(a) * 1.35, .8]]] }; }), say('EQUAL PULL', 0, 5.75, 0.93, '#e01b1b', { hide: 2.38 }), say('IT FLOATS!', 0, 5.75, 2.43, '#1f9d4d')] });
}
