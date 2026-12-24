// Ante manam, nadiche wirelu: Baabai, Pinni and Taatayya walk by with plugs for tails.
import { Wd, actor, bubble, eyes, plug, popIn, run, tube, yard, zoomIn } from './touch.js';
export async function build({ dur = 2.6667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const who = [['babai', -1.45, { mouth: 'tache' }], ['pinni', -.15, { mouth: 'grin' }], ['tata', 1.1, {}]]; const A = []; const P = []; for (const [k, x, o] of who) { const a = await actor(stage, k, { a: { eyes: 'happy', brow: 'up', pose: 'wave', ...o }, b: { eyes: 'happy', brow: 'up', pose: 'hips', ...o } }, [x, 0, 1.2], 2.4); A.push(a); const p = plug(.75); scene.add(p); P.push([p, x]); } const b = bubble('WALKING WIRES', 3.7, .85, { px: 150, bg: '#ffd23c' }); b.position.set(0, 4.5, .8); scene.add(b); const W = who.map(([, x], i) => { const m = tube([[x, .95, 1.05], [x + .25, .35, 1.0], [x + .45, .5, 1.1], [x + .48, .85, 1.2]], .045, ['#e63946', '#2f7fd0', '#1f9d4d'][i], { metalness: 0 }); scene.add(m); return m; });
  return run(stage, dur, zoomIn(dur, 2.9, 10.4, 9.6), t => { A.forEach((a, i) => { a.set(Math.floor(t * 4 + i) % 2 ? 'a' : 'b'); a.bob(t + i * .2, .12, 9); }); P.forEach(([p, x], i) => { p.position.set(x + .48, 1.0 + .06 * Math.sin(t * 9 + i), 1.4); p.rotation.z = 1.2 + .25 * Math.sin(t * 9 + i); }); b.scale.setScalar(popIn(t, 1.18)); });
}
