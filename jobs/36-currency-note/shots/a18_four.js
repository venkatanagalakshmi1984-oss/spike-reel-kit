// Desam mottamlo naaluge chotla, Nashik Dewas Mysuru Salboni: only four places in the whole country.
import { Wd, counter, say, show, signP, skyS } from './note.js';
export async function build({ dur = 5.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const X = [[-.92, 3.9], [.92, 3.9], [-.92, 2.45], [.92, 2.45]], T = [2.29, 3.01, 3.69, 4.41], N = ['NASHIK', 'DEWAS', 'MYSURU', 'SALBONI'], K = ['#1f9d4d', '#2f7fd0', '#8338ec', '#e01b1b'], C = counter(1.5, 1.2, '#14181c', '#ffd23c');
  C.userData.set('4');
  return show(stage, dur, { set: st => skyS(st), cam: [3.0, 9.7, 8.5], items: [{ o: C, at: [0, 3.4, .5], pop: 1.15, hide: 2.23 }, ...N.map((s, i) => ({ o: signP(s, 1.7, K[i]), at: [...X[i], .5], pop: T[i] })), say('IN THE WHOLE COUNTRY', 0, 5.85, 0.13, '#2f7fd0', { hide: 1.11 }), say('ONLY 4 PLACES!', 0, 5.85, 1.15, '#e01b1b')], shake: T });
}
