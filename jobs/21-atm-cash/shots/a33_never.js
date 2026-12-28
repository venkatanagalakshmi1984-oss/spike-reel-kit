// Meeru pin ekkadaa raayakandi: never write your PIN anywhere.
import { Wd, flat, noSign, poly, say, show, txt } from './cash.js';
export async function build({ dur = 2.0 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  return show(stage, dur, { set: ['flat', '#ffd6c2', '#d9534a'], cam: [3.0, 9.4, 8.5], items: [{ o: noSign(3.0, g => { g.save(); g.translate(130, 190); g.scale(.62, .62); poly(g, [[60, 440], [90, 330], [170, 410]], '#f3efe6', 18); poly(g, [[90, 330], [350, 70], [430, 150], [170, 410]], '#2f7fd0', 22); g.restore(); txt(g, '****', 330, 240, 150, '#1c1612', 300); }), at: [0, 3.2, .5], pop: 0.10 }, say('NEVER WRITE YOUR PIN', 0, 5.6, 0.44, '#1c1612')], shake: [0.20] });
}
