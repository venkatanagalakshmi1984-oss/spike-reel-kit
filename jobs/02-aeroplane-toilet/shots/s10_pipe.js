// toilet-ki oka podavati pipe biginchi: engineer bolts a long shiny pipe onto the plane toilet.
import { THREE, Wd, T, V, M, mesh, box, cyl, clamp01, popIn, canvasTex, rr, txt, sign, decal, actor, crowd, airliner, toilet, waterTank, tube, puffs, dots, h1, lav, airport, blueSky, clouds, board, cutaway, truck, umbrella, run } from './props.js';
export async function build({ dur = 2.35 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage; airport(stage, { night: true }); stage.hemi.intensity = 1.1;
  const l = Wd.streetLamp({ night: true }); l.position.set(-2.6, 0, -1); scene.add(l); const k = new THREE.PointLight('#ffd9a0', 22, 14, 2); k.position.set(.5, 3.4, 3.2); scene.add(k);
  const tl = toilet('plane'); tl.position.set(-.1, 0, 0); tl.scale.setScalar(1.15); scene.add(tl);
  const p = new THREE.Group(); p.add(tube([[0, .3, .1], [.8, .3, .1], [1.3, .5, -.2], [1.5, 1.4, -1], [1.5, 3, -2.5], [1.6, 7, -6]], .17, '#dfe6ec', { metalness: .85, roughness: .18, emissive: '#5b7088', emissiveIntensity: .35 })); const fl = cyl(.27, .1, '#ffb703', .1, .3, .1); fl.rotation.z = Math.PI / 2; p.add(fl); scene.add(p);
  const sp = dots(scene, 26, { r: .022, color: '#ffc24a', glow: 5 });
  const w = r => ({ eyes: 'dot', brow: 'angry', mouth: r ? 'smirk' : 'grin', arms: [[-60, 150, 0, 240, 95, 262], [60, 150, 120, 190, 120, r ? 270 : 240]] });
  const a = await actor(stage, 'engineer', { a: w(0), b: w(1), ok: { eyes: 'happy', brow: 'up', mouth: 'grin', pose: 'wave' } }, [-.92, 0, .3]);
  return run(stage, dur, [{ t: 0, pos: [.7, 1.6, 6.0], look: [-.1, 1.3, 0], fov: 46 }, { t: dur, pos: [.4, 1.7, 7.0], look: [.1, 1.7, -.5], fov: 48 }], t => { p.position.x = .42 + Math.max(0, .5 - t * 1.6); a.set(t > 1.8 ? 'ok' : Math.floor(t * 8) % 2 ? 'a' : 'b'); a.bob(t, .02);
    for (let i = 0; i < 26; i++) { const q = (t * 2.4 + h1(i)) % 1, an = h1(i + 50) * 6.28; d(i, q, an); } function d(i, q, an) { sp.put(i, .5 + Math.cos(an) * q * .8, .35 + Math.sin(an) * q * .7 + .3 * q - q * q * .5, .3, t > .35 && t < 1.8 ? 1 - q : .0001); } });
}
