// Maa amma koodaa nannu innisaarlu check cheyadu: the boy tries to study while Amma peeks in from every side.
import { Wd, actor, clamp01, eyes, room, run, zoomIn } from './touch.js';
export async function build({ dur = 2.4 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const a = await actor(stage, 'guy', { a: { eyes: 'dot', brow: 'worried', mouth: 'wavy', pose: 'hips', sweat: true }, b: { eyes: 'shock', brow: 'up', mouth: 'open', pose: 'shrug' } }, [0, 0, 1.9], 3.2); const A = []; for (const [x, y, r, at] of [[-1.75, 1.2, -.35, .05], [1.75, 1.2, .35, .5], [-1.5, 3.3, -.5, .95], [1.5, 3.3, .5, 1.3]]) { const m = await actor(stage, 'amma', { a: { eyes: 'wide', brow: 'angry', mouth: 'flat', pose: 'hips' } }, [x, y, 1.0], 2.3); m.tilt = r; A.push([m, x, y, at]); }
  return run(stage, dur, zoomIn(dur, 3.1, 10.2, 9.6), t => { a.set(t > 0.97 ? 'b' : 'a'); a.bob(t, .05, 10); A.forEach(([m, x, y, at]) => { const u = clamp01((t - at) / .2); m.card.position.set(x + (x > 0 ? 1 : -1) * 2.6 * (1 - u), y + .05 * Math.sin(t * 9 + x), 1.0); }); });
}
