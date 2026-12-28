// Maa naayanamma modatisaari ATM ki vellindi: Grandma visits an ATM for the first time.
import { REACH, Wd, atmP, atmS, say, show } from './cash.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => atmS(st), cam: [2.9, 9.9, 9.1], who: [['amma', -.95, 3.0, 'wide up smile REACH hairc:#c9ccd1 shirt:#8f5bd6', { z: 1.3 }]], items: [{ o: atmP(2.1, 'HELLO', 'happy'), at: [.95, 2.45, .5] }, say('FIRST TIME AT ATM', 0, 5.75, 0.86, '#e01b1b')] });
}
