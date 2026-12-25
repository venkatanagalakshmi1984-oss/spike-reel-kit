// Aa vediki rubber gattipadutundi: a soft wobbling tyre turns hard; a hammer bounces off it.
import { Wd, factory, pic, rr, say, show, tyreGuy } from './tyre.js';
export async function build({ dur = 2.1667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  const h = pic(500, 420, 1.7, g => { rr(g, 180, 170, 300, 56, 24, '#b9763a', '#1c1612', 15); rr(g, 60, 60, 140, 280, 26, '#7b858e', '#1c1612', 16); });
  return show(stage, dur, { set: ['factory', '#d9b9a5'], cam: [3.0, 9.8, 9], items: [{ o: tyreGuy(2.9, 'smooth', 'sleepy'), at: [-.1, 2.6, .3], mood: [[1.22, 'smug']] }, { o: h, at: [.95, 4.5, 1.2], sway: [.4, 8] }, say('NOW HARD', 0, 5.7, 1.22, '#1f9d4d')], shake: [1.27, 1.67], f: (t, { I }) => { const k = t < 1.22 ? .12 * Math.sin(t * 16) : 0; I[0].g.scale.set(1 + k, 1 - k, 1); } });
}
