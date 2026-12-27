// Super market lo modata scan ayindi: the first scan; what will it be.
import { REACH, Wd, pic, rr, say, shop, show, till, txt } from './barcode.js';
export async function build({ dur = 2.4333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => shop(st), cam: [2.9, 9.8, 8.9], who: [['lady', -1.05, 2.9, 'wide up open REACH', { z: 1.2 }]], items: [{ o: till(2.1, '???', 'happy'), at: [1.05, 2.45, .4] }, { o: pic(500, 460, 1.3, g => { rr(g, 30, 60, 440, 370, 30, '#8338ec', '#1c1612', 24); txt(g, '?', 250, 250, 260, '#ffd23c'); }), at: [-.35, 4.0, 1.4], pop: 0.60, hop: [.08, 8] }, say('FIRST SCAN EVER', 0, 5.75, 1.15, '#1f9d4d')], shake: [1.15] });
}
