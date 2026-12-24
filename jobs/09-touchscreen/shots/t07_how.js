// Phone ki elaa telisindi, adi vele ani: Baabai and Pinni scratch their heads at the grinning phone.
import { Wd, actor, bubble, eyes, phone, popIn, run, yard, zoomIn } from './touch.js';
export async function build({ dur = 2.9333 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  yard(stage); const p = phone(.86); p.userData.mood('happy'); scene.add(p); const Q = [-1.45, 0, 1.45].map((x, i) => { const d = bubble('?', .85, .85, { px: 760, bg: ['#ffd23c', '#ffffff', '#ff8a5c'][i] }); d.position.set(x, i === 1 ? 5.85 : 4.8, .8); scene.add(d); return d; }); const a = await actor(stage, 'babai', { a: { eyes: 'dot', brow: 'worried', mouth: 'tache', arms: [[-60, 150, -90, 230, -92, 300], [60, 150, 150, 70, 88, -50]] } }, [-1.35, 0, 1.5], 2.45); const c = await actor(stage, 'pinni', { a: { eyes: 'wide', brow: 'up', mouth: 'open', pose: 'shrug' } }, [1.35, 0, 1.5], 2.45);
  return run(stage, dur, zoomIn(dur, 2.75, 10.6, 9.6), t => { p.position.set(0, 3.8 + .1 * Math.sin(t * 5), -.2); p.rotation.y = .5 * Math.sin(t * 2.2); a.bob(t, .05, 8); c.bob(t + .3, .07, 8); Q.forEach((d, i) => { d.scale.setScalar(popIn(t, 0.53 + i * .43)); d.rotation.z = .15 * Math.sin(t * 6 + i); }); });
}
