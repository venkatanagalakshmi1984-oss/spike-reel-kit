// Vala ventane arustundi: the whole net turns red, a siren blinks and the net starts to scream.
import { Wd, face, grid, inside, run, siren, zoomIn } from './touch.js';
export async function build({ dur = 1.6 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  inside(stage, true); const gr = grid(5, 6, 3.6, 4.0); gr.position.set(0, 3.9, -.2); scene.add(gr); const f = face('shout', 2.7); f.position.set(0, 3.9, .4); scene.add(f); const s = siren(); s.scale.setScalar(1.8); s.position.set(0, 6.15, .4); scene.add(s);
  return run(stage, dur, zoomIn(dur, 3.6, 10, 9.0), t => { gr.userData.all(Math.floor(t * 9) % 2 ? '#ff3b30' : '#ffd23c'); s.userData.blink(t); const k = 1 + .08 * Math.sin(t * 30); f.scale.set(k, 2 - k, 1); gr.position.x = .05 * Math.sin(t * 60); }, { shake: () => .03 });
}
