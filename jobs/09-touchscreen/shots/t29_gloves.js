// Maamoolu gloves vesukunte: winter; Baabai in a woollen glove pokes the phone.
import { M, Wd, actor, dots, eyes, finger, h1, phone, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 1.5333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const p = phone(); p.position.set(1.0, 3.52, .1); p.userData.screen('off'); scene.add(p); const f = finger('glove', .95); scene.add(f); const D = dots(scene, 70, { r: .06, color: '#ffffff', glow: .2 }); const a = await actor(stage, 'babai', { a: { eyes: 'half', brow: 'worried', mouth: 'wavy', pose: 'hips', hat: 'flat', hatColor: '#e8453c', extra: '<path d="M-66 112 Q0 150 66 112 L74 146 Q0 184 -74 146Z" fill="#e8453c" stroke="#1c1612" stroke-width="8"/><path d="M34 150 l14 92 l36 -8 l-14 -96z" fill="#e8453c" stroke="#1c1612" stroke-width="8"/>' } }, [-1.3, 0, 1.3], 2.7);
  return run(stage, dur, zoomIn(dur, 3.1, 10, 9.3), t => { const k = Math.abs(Math.sin(t * 7)); f.position.set(.95, 3.1 + .55 * k, 1.0); f.rotation.z = -.1; a.card.position.x = -1.3 + .03 * Math.sin(t * 50); for (let i = 0; i < 70; i++) { const u = (h1(i) + t * .3) % 1; D.put(i, (h1(i + 3) - .5) * 5.4 + .2 * Math.sin(t * 3 + i), 7.4 - u * 7.4, 1.8 + h1(i + 7), 1); } });
}
