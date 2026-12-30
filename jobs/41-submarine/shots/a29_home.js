// Adi aipote enta pedda submarine ainaa intike: when it is over even the biggest submarine goes home.
import { Wd, houseP, plateE, say, show, subP, topS, watG } from './sub.js';
export async function build({ dur = 3.7 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => topS(st), cam: [2.9, 9.6, 8.4], items: [{ o: houseP(1.6), at: [1.0, 4.35, .3], pop: 2.97 }, { o: subP(2.9, 'sad'), at: [-.5, 3.7, .6], mv: [[2.77, 3.77, [.1, 3.7, .6]]], bob: [.05, 5] }, { o: watG(5.4, 7), at: [0, .2, 1.0] }, { o: plateE(1.5), at: [-.9, 4.6, .8], pop: 0.17, hide: 2.87 }, say('FOOD IS OVER?', 0, 5.75, 0.11, '#8338ec', { hide: 1.55 }), say('EVEN THE BIGGEST ONE', 0, 5.75, 1.59, '#2f7fd0', { hide: 2.99 }), say('GOES HOME!', 0, 5.75, 3.03, '#e01b1b')] });
}
