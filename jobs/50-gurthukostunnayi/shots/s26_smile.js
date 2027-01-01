// He wipes his eyes and smiles at the photo; the camera leaves through the window to the first picture
import { Wd, clamp01, flats, photo, photoCard, photoTex, show } from './nst.js';
export async function build({ dur = 2.0333 } = {}) {
  const stage = Wd.makeStage({ night: true }); const { scene } = stage;
    // night: true
    const f = flats(stage); const pt = photoCard(await photoTex(false), .42); pt.rotation.z = -.06; scene.add(pt);
    return show(stage, dur, { set: () => f, keys: [{ t: -.6, pos: [.1, 11.8, 5.0], look: [.02, 11.45, 0], fov: 44 }, { t: .85, pos: [.1, 11.7, 4.2], look: [.02, 11.45, 0], fov: 44 }, { t: dur + .25, pos: [2.4, 12.8, 20], look: [0, 12, 0], fov: 44 }], who: [['hero', .05, 2.5, [[0, 'half worried smile f:wipe m:tear'], [0.63, 'happy up smile f:photo']], { y: 9.66, z: -.9, bob: .012, f: 3 }]], f: (t, { A }) => { A[0].card.material.emissiveIntensity = .75; f.haze(clamp01((t - .8) / .9)); pt.position.set(.05, 10.74, -.84); } });
}
