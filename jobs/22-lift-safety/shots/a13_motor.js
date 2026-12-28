// Anduke motor mottam baruvu moyadu: so the motor does not lift the whole weight.
import { Wd, flat, line, motorP, pic, poly, rr, say, show, txt } from './lift.js';
export async function build({ dur = 2.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#d9ffe6', '#4fc07a'], cam: [3.0, 9.6, 8.6], items: [{ o: motorP(2.8, 'happy'), at: [0, 2.55, .5], hop: [.05, 14] }, { o: pic(700, 380, 1.7, g => { poly(g, [[60, 350], [150, 90], [550, 90], [640, 350]], '#4a4f57', 24); rr(g, 270, 20, 160, 80, 20, '#8b939b', '#1c1612', 20); txt(g, 'ALL WEIGHT', 350, 230, 90, '#fff', 440); }), at: [0, 4.3, .6], pop: 1.33 }, { o: pic(400, 400, 1.2, g => { for (const [k, c] of [[100, '#fff'], [62, '#e01b1b']]) for (const p of [[[70, 70], [330, 330]], [[330, 70], [70, 330]]]) line(g, p, c, k); }), at: [0, 4.3, .9], pop: 1.93 }, say('NOT ALL OF IT', 0, 5.9, 1.93, '#e01b1b')], shake: [1.98] });
}
