// Nelaakharulo maa baabai ki rojoo ide paata: at the month end Baabai hears this every day.
import { Wd, atmP, atmS, pic, rr, say, show, txt } from './cash.js';
export async function build({ dur = 2.7333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: st => atmS(st), cam: [2.9, 9.7, 8.8], who: [['babai', -.95, 3.0, 'dot worried wavy PRAY +sweat', { z: 1.3 }]], items: [{ o: atmP(2.0, 'SORRY', 'sleepy'), at: [1.0, 2.4, .5] }, { o: pic(500, 560, 1.15, g => { rr(g, 24, 40, 452, 490, 30, '#fff', '#1c1612', 22); g.fillStyle = '#e01b1b'; g.fillRect(36, 52, 428, 120); txt(g, 'DAY', 250, 116, 90, '#fff'); txt(g, '30', 250, 350, 230, '#1c1612'); }), at: [-.95, 4.45, .8], pop: 0.13 }, say('MONTH END', 0, 5.8, 0.13, '#ffd23c', { hide: 1.58 }), say('SAME SONG DAILY', 0, 5.8, 1.63, '#e01b1b')] });
}
