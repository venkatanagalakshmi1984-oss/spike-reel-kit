// Ulakadu, palakadu: the phone does not move, does not answer; it just snores.
import { Wd, actor, canvasTex, decal, eyes, phone, room, run, zoomIn } from './touch.js';
export async function build({ dur = 1.8333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  room(stage); const p = phone(); p.position.set(.9, 3.52, .2); p.userData.screen('off'); scene.add(p); const Z = ['Z', 'Z', 'Z'].map((s, i) => { const d = decal(canvasTex(200, 200, g => { g.font = '900 170px Montserrat'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 26; g.strokeStyle = '#1c1612'; g.strokeText(s, 100, 105); g.fillStyle = '#ffd23c'; g.fillText(s, 100, 105); }), .55 + i * .18, .55 + i * .18, { lit: 1 }); scene.add(d); return d; }); const a = await actor(stage, 'babai', { a: { eyes: 'half', brow: 'worried', mouth: 'flat', pose: 'hips' }, b: { eyes: 'shock', brow: 'worried', mouth: 'open', pose: 'shrug' } }, [-1.2, 0, 1.3], 2.7);
  return run(stage, dur, zoomIn(dur, 3.0, 9.8, 9.0), t => { Z.forEach((d, i) => { const u = (t * .7 + i / 3) % 1; d.position.set(.3 - u * 1.3 + .1 * Math.sin(u * 9), 4.1 + u * 1.9, .8); d.scale.setScalar(.4 + .7 * u); d.material.opacity = Math.min(1, 4 * (1 - u)); }); p.rotation.z = .02 * Math.sin(t * 4); a.set(t > 0.95 ? 'b' : 'a'); a.bob(t, .03); });
}
