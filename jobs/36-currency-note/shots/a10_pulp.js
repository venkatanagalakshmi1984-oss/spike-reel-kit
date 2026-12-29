// Mundu pattini neellato kalipi mettati gujju chestaaru: first cotton is mixed with water into soft pulp.
import { Wd, drop, homeS, paddleP, puffB, say, show, vatP } from './note.js';
export async function build({ dur = 3.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const P = paddleP(.6, 2.3);
  return show(stage, dur, { set: st => homeS(st, '#dfe9f0'), cam: [3.0, 9.7, 8.5], items: [{ o: P, at: [.5, 3.65, .4] }, { o: vatP(3.3, 'happy'), at: [0, 2.65, .6] }, { o: puffB(.8), at: [-1.0, 5.6, .8], pop: 0.20, mv: [[0.60, 1.10, [-.6, 3.6, .8], 'in']], hide: 1.15 }, { o: puffB(.8), at: [.2, 5.8, .8], pop: 0.30, mv: [[0.80, 1.30, [.1, 3.6, .8], 'in']], hide: 1.35 }, { o: drop(.6), at: [1.0, 5.6, .8], pop: 1.10, mv: [[1.20, 1.70, [.6, 3.6, .8], 'in']], hide: 1.75 }, say('COTTON + WATER', 0, 5.8, 0.66, '#2f7fd0', { hide: 2.10 }), say('SOFT PULP!', 0, 5.8, 2.14, '#e01b1b')], f: t => { P.position.x = .3 * Math.sin(t * 6); P.rotation.z = .25 * Math.sin(t * 6); } });
}
