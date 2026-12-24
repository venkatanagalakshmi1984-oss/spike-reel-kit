// Anduke current manalonchi koodaa veltundi: laughing sparks slide through his arms from one hand to the other.
import { Wd, actor, eyes, inside, run, spark, zoomIn } from './touch.js';
export async function build({ dur = 2.2 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage); const a = await actor(stage, 'babai', { a: { eyes: 'shock', brow: 'up', mouth: 'wavy', arms: [[-60, 150, -140, 150, -210, 150], [60, 150, 140, 150, 210, 150]] }, b: { eyes: 'happy', brow: 'up', mouth: 'open', arms: [[-60, 150, -140, 150, -210, 150], [60, 150, 140, 150, 210, 150]] } }, [0, .2, .3], 5.0, .5); const S = Array.from({ length: 6 }, () => { const s = spark('happy', .72); scene.add(s); return s; });
  return run(stage, dur, zoomIn(dur, 3.6, 10.6, 9.8), t => { a.set(Math.floor(t * 5) % 2 ? 'a' : 'b'); a.card.position.x = .025 * Math.sin(t * 40); S.forEach((s, i) => { const u = (t * .5 + i / 6) % 1; s.position.set(-2.7 + 5.4 * u, 3.05 + .22 * Math.sin(u * 18), 1); s.rotation.z = -t * 3 + i; }); });
}
