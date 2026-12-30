// Naayanamma andi, mundu snaanam cheyyi: Grandma says first take a bath.
import { REACH, Wd, homeS, say, show, soapP } from './sub.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => homeS(st, '#d8f0fa'), cam: [2.9, 9.3, 8.1], who: [['amma', -.85, 2.9, 'wide angry open REACH hairc:#cfcfcf', { z: 1.0 }]], items: [{ o: soapP(1.4), at: [.9, 3.6, .9], pop: 1.07, sway: [.12, 7] }, say('GRANDMA SAID:', 0, 5.6, 0.09, '#2f7fd0', { hide: 1.05 }), say('"FIRST TAKE A BATH!"', 0, 5.6, 1.09, '#e01b1b')], shake: [1.67] });
}
