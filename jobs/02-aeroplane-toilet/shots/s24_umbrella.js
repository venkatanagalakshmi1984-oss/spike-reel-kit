// Kangaru padakandi, adi mana nettina padadu: man under an umbrella scans the sky, then lowers it, relieved.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
import { downtown } from '/lib/sets.js';
export async function build({ dur = 2.95 } = {}) {
  const stage = Wd.makeStage(); const { scene } = stage; const set = downtown(stage, { traffic: true }); blueSky(stage); stage.scene.children.forEach(o => { if (o.isSprite) o.userData.billboard = true; }); const p = airliner({ gear: false }); scene.add(p); const hold = [[-60, 150, -90, 230, -92, 300], [60, 150, 100, 170, 96, 90]];
  const a = await actor(stage, 'guy', { fear: { eyes: 'wide', brow: 'worried', mouth: 'wavy', arms: hold, sweat: true }, fear2: { eyes: 'shock', brow: 'worried', mouth: 'open', arms: hold, sweat: true }, ok: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'shrug' } }, [13.1, .18, -8.3], 2.15);
  const u = umbrella(); scene.add(u);
  return run(stage, dur, [{ t: 0, pos: [17.6, .55, -6.6], look: [11.5, 2.3, -8], fov: 54 }, { t: dur, pos: [17.2, .8, -6.9], look: [11.5, 2.3, -8.1], fov: 54 }], t => { set.tick(t + 3); p.position.set(-78 + 17 * t, 34, -7); p.rotation.y = 0; const k = Wd.ease(clamp01((t - 1.45) / .45)); a.set(k > .5 ? 'ok' : Math.floor(t * 3) % 2 ? 'fear' : 'fear2'); a.bob(t, .02); u.position.set(13.22, 2.25 + k * 2.2, -8.58 - k * 2.6); u.rotation.x = -k * 1.6; });
}
