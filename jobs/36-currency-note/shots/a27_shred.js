// Notu paatabadite machine lo chinna mukkalu chesi: old notes are cut into tiny pieces in a machine.
import { Wd, bitP, facS, h1, noteC, say, show, shredP } from './note.js';
export async function build({ dur = 3.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => facS(st), cam: [2.9, 9.6, 8.5], items: [{ o: noteC(1.8, 'worry', { c: '#cfc79a' }), at: [0, 4.6, .7], mv: [[1.37, 2.17, [0, 3.7, .7], 'in']], hide: 2.17 }, { o: shredP(2.8, 'smug'), at: [0, 3.25, .9], jit: .02 }, ...Array.from({ length: 16 }, (_, i) => ({ o: bitP(.28, i), at: [-.8 + h1(i) * 1.6, 2.5, 1.0], pop: 1.97 + i * .05, spin: 3, mv: [[1.97 + i * .05, 2.57 + i * .05, [-1.1 + h1(i) * 2.2, .9 + h1(i + 5) * .4, 1.0], 'in']] })), say('OLD NOTE?', 0, 5.7, 0.27, '#2f7fd0', { hide: 1.87 }), say('TINY PIECES!', 0, 5.7, 1.91, '#e01b1b')], shake: [2.07] });
}
