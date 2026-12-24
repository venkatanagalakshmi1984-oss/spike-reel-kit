// Vimaanaala radar kosam puttindi: a green radar screen; an officer touches the little aeroplanes.
import { REACH, Wd, actor, eyes, finger, inside, jetIcon, radar, run, zoomIn } from './touch.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const r = radar(3.9); r.position.set(0, 4.7, -.2); scene.add(r); const P = [[-.8, 5.5, .6], [.9, 5.1, -1.0], [.2, 3.7, 2.2]].map(([x, y, a], i) => { const p = jetIcon(.62, ['#ffffff', '#ffd23c', '#ffffff'][i]); p.rotation.z = a; scene.add(p); return [p, x, y, a]; }); const f = finger('happy', .75); scene.add(f); const a = await actor(stage, 'pilot', { a: { eyes: 'wide', brow: 'up', mouth: 'open', arms: REACH } }, [-1.3, 0, 1.5], 2.4);
  return run(stage, dur, zoomIn(dur, 3.0, 10.4, 9.6), t => { r.userData.sweep.rotation.z = -t * 4; P.forEach(([p, x, y, k]) => p.position.set(x - Math.sin(k) * t * .25, y + Math.cos(k) * t * .25, .2)); f.position.set(.92 + t * .2, 4.95 + .25 * Math.abs(Math.sin(t * 6)), .9); f.rotation.z = -.5; a.bob(t, .05); });
}
