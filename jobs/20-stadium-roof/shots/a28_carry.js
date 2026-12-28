// Kappu baruvu chaalaa varaku ade mostundi: it carries most of the roof weight.
import { Wd, flat, pic, poly, rr, say, show, txt, wembley } from './stadium.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffe08a', '#ff9d5c'], cam: [3.0, 9.4, 8.5], items: [{ o: wembley(3.6, 'smug'), at: [0, 2.75, .4], hop: [.05, 9] }, { o: pic(700, 300, 1.5, g => { rr(g, 180, 20, 340, 60, 20, '#8b939b', '#1c1612', 20); poly(g, [[60, 280], [150, 80], [550, 80], [640, 280]], '#4a4f57', 24); txt(g, 'WEIGHT', 350, 190, 110, '#fff', 420); }), at: [0, 5.0, .7], mv: [[0.13, 0.53, [0, 4.42, .7], 'in']], bob: [.03, 9] }, say('SO STRONG!', 0, 5.75, 1.39, '#e01b1b')], shake: [0.53] });
}
