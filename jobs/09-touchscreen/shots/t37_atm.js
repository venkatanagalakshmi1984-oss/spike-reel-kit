// Konni paata ATM screenlu vere rakam: an old blue ATM with a sleepy face; Maavayya looks at it.
import { REACH, Wd, actor, atm, bubble, eyes, popIn, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 1.7667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const m = atm(); m.scale.setScalar(1.05); m.position.set(.85, 0, -.3); scene.add(m); const b = bubble('OLD TYPE', 2.5, .8, { px: 200, bg: '#ffbe0b' }); b.position.set(.7, 5.7, .8); scene.add(b); const a = await actor(stage, 'mama', { a: { eyes: 'dot', brow: 'up', mouth: 'tache', arms: REACH } }, [-1.35, 0, 1.3], 2.6);
  return run(stage, dur, zoomIn(dur, 2.9, 10.2, 9.4), t => { b.scale.setScalar(popIn(t, 1.29)); a.bob(t, .05); m.userData.mood(t > 1.29 ? 'relief' : 'calm'); });
}
