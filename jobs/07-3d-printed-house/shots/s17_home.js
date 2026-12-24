// Idi vini maa taatayya, intlo: Taatayya looks at his small home printer with a very bad idea.
import { Wd, actor, canvasTex, decal, officePrinter, popIn, room, rr, run } from './printer.js';
export async function build({ dur = 1.6333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = officePrinter(); p.position.set(.75, 1.83, 0); scene.add(p); const lb = decal(canvasTex(400, 400, g => { g.lineWidth = 16; g.strokeStyle = '#1c1612'; g.beginPath(); g.arc(200, 160, 120, 0, 7); g.fillStyle = '#ffe14a'; g.fill(); g.stroke(); rr(g, 150, 272, 100, 90, 14, '#aab2b8', '#1c1612', 14); }), 1.0, 1.0, { lit: 1 }); lb.position.set(-1.15, 3.9, 1.4); scene.add(lb); const a = await actor(stage, 'tata', { a: { eyes: 'dot', brow: 'flat', pose: 'hips' }, b: { eyes: 'happy', brow: 'smug', pose: 'point' } }, [-1.15, 0, 1.3], 2.7);
  return run(stage, dur, [{ t: 0, pos: [0, 3.0, 9.8], look: [0, 2.75, 0], fov: 46 }, { t: dur, pos: [0, 2.9, 8.8], look: [0, 2.75, 0], fov: 46 }], t => { lb.scale.setScalar(popIn(t, 1.05)); a.set(t > 1.05 ? 'b' : 'a'); a.bob(t, .05); p.userData.mood(t > 1.12 ? 'worry' : 'calm'); });
}
