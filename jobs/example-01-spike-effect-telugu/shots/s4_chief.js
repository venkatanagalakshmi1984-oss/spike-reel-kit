// S4 "Traffic chief ippatike anni try chesaadu": eye-level on the sidewalk, the traffic chief among his pile of
// STOP signs in front of the Department of Traffic Safety. Slow push in; tired shrug on "anni try chesaadu".
import * as THREE from 'three';
import * as Wd from '/lib/world.js';
import { downtown, setCardTex } from '/lib/sets.js';

export async function build({ dur = 2.6 } = {}) {
  const stage = Wd.makeStage(); const { scene, camera } = stage;
  const set = downtown(stage, { traffic: true });
  const chiefBase = { hair: 'none', hat: 'police', shirt: '#c6f03a', vest: true, mouth: 'flat' };
  const tx = {
    idle: await Wd.stickTexture({ ...chiefBase, eyes: 'half', brow: 'flat', pose: 'hips' }),
    blink: await Wd.stickTexture({ ...chiefBase, eyes: 'happy', brow: 'flat', pose: 'hips' }),
    shrug: await Wd.stickTexture({ ...chiefBase, eyes: 'half', brow: 'worried', mouth: 'frown', pose: 'shrug' }),
  };
  const chief = Wd.stickCard(tx.idle, { height: 2.05 }); chief.position.set(24.6, .18, -9.0); scene.add(chief);
  const cam = Wd.camPath([
    { t: 0, pos: [24.9, 1.0, -2.4], look: [23.6, 2.2, -9.6], fov: 50 },
    { t: dur, pos: [24.7, 1.1, -4.6], look: [23.8, 2.0, -9.6], fov: 46 },
  ]);
  return {
    stage, duration: dur,
    update(t) {
      set.tick(t + 4);
      const look = cam(camera, t);
      Wd.followShadow(stage, look);
      const blink = t > .5 && t < .62;
      setCardTex(chief, t > 1.35 ? tx.shrug : blink ? tx.blink : tx.idle);
      chief.position.y = .18 + Math.abs(Math.sin(Math.floor(t * 12) / 12 * 3)) * .015;
      Wd.faceCamera(chief, camera);
    }
  };
}
