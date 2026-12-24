// vanta ayindani cheppadaaniki kaadu: Amma thinks "FOOD READY!", a red cross slams on it.
import { BASE, Wd, actor, bubble, clamp01, cooker, cross, kitchen, popIn, run, stove } from './kitchen.js';
export async function build({ dur = 1.9 } = {}) {
  const stage = Wd.makeStage({ night: false }); const { scene } = stage;
  kitchen(stage); const fl = stove(scene, .75); const c = cooker({ face: 'calm' }); c.position.set(.75, BASE, 0); scene.add(c); const b = bubble('FOOD\nREADY!', 2.3, 1.35, { px: 230, bg: '#eaffdf' }); b.position.set(-.1, 3.55, 1.2); scene.add(b); const x = cross(1.9); x.position.set(-.1, 3.55, 1.3); scene.add(x);
  const a = await actor(stage, 'lady', { a: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'point' }, b: { eyes: 'wide', brow: 'worried', mouth: 'open', pose: 'shrug' } }, [-.95, 0, 1.4], 2.45);
  return run(stage, dur, [{ t: 0, pos: [0, 2.4, 9], look: [0, 2.1, 0], fov: 46 }, { t: dur, pos: [0, 2.3, 8.3], look: [0, 2.15, 0], fov: 46 }], t => { fl(t, 1); b.scale.setScalar(popIn(t, .08)); const k = clamp01((t - 1.28) / .12); x.visible = k > 0; x.scale.setScalar(2.2 - 1.2 * k); a.set(k > 0 ? 'b' : 'a'); a.bob(t, .05); }, { shake: t => t > 1.38 && t < 1.60 ? .05 : 0 });
}
