// Oka valalaa untaayi: just like a fishing net; Taatayya holds one up with a surprised fish in it.
import { Wd, actor, eyes, fish, grid, isle, run, sea, zoomIn } from './touch.js';
export async function build({ dur = 1.4667 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  sea(stage); const gr = grid(7, 7, 2.6, 2.6); gr.userData.all('#fff3c4'); gr.position.set(.1, 3.75, .3); scene.add(gr); const F = [fish(1.0, '#ff8a3c'), fish(.8, '#ffd23c')]; scene.add(...F); const st = isle(2.6, .5); st.position.set(0, 0, .6); scene.add(st); const a = await actor(stage, 'tata', { a: { eyes: 'happy', brow: 'up', arms: [[-60, 150, -130, 100, -120, 0], [60, 150, 130, 100, 130, 0]] } }, [-1.2, .5, 1.4], 2.4);
  return run(stage, dur, zoomIn(dur, 2.95, 10, 9.4), t => { gr.rotation.z = .06 * Math.sin(t * 8); gr.rotation.y = .2 * Math.sin(t * 3); F[0].position.set(-.15, 4.1 + .1 * Math.sin(t * 20), .5); F[1].position.set(.75, 3.3 + .1 * Math.sin(t * 22 + 1), .5); F[0].rotation.z = .3 * Math.sin(t * 16); F[1].rotation.z = -.3 * Math.sin(t * 18); a.bob(t, .06, 9); });
}
