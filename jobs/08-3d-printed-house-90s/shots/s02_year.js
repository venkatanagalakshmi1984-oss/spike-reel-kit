// Mestri annaadu, oka samvatsaram padutundi: the mason shrugs at ONE YEAR; Baabai grows a long white beard on the spot.
import { M, Wd, actor, box, calendar, popIn, run, yard } from './ninety.js';
export async function build({ dur = 2.5667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const c = calendar('ONLY', '1 YR'); c.position.set(0, 4.55, .2); scene.add(c); for (let i = 0; i < 14; i++) scene.add(box(.55, .24, .4, i % 2 ? '#c2532d' : '#a8442f', -.5 + (i % 3) * .58 - (Math.floor(i / 3) % 2) * .2, .14 + Math.floor(i / 3) * .26, -.4)); const bd = `<path d="M-60 36 Q-70 210 -10 330 Q0 350 12 328 Q72 210 60 36 Q30 70 0 62 Q-30 70 -60 36Z" fill="#ffffff" stroke="#1c1612" stroke-width="8"/>`;
  const m = await actor(stage, 'worker', { a: { eyes: 'half', brow: 'smug', mouth: 'smirk', pose: 'shrug' }, b: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'point' } }, [-1.1, 0, .9], 2.2); const a = await actor(stage, 'babai', { a: { eyes: 'dot', brow: 'up', mouth: 'tache' }, b: { eyes: 'shock', brow: 'worried', mouth: 'open', pose: 'shrug' }, c: { eyes: 'half', brow: 'worried', mouth: 'flat', pose: 'hips', extra: bd } }, [1.1, 0, .9], 2.2);
  return run(stage, dur, [{ t: 0, pos: [0, 2.9, 10.2], look: [0, 2.8, 0], fov: 46 }, { t: dur, pos: [0, 2.8, 9.2], look: [0, 2.8, 0], fov: 46 }], t => { c.scale.setScalar(popIn(t, 0.91)); c.rotation.z = Math.sin(t * 8) * .06; m.set(t > 0.91 ? 'b' : 'a'); m.bob(t, .05); a.set(t > 1.85 ? 'c' : t > 1.37 ? 'b' : 'a'); });
}
