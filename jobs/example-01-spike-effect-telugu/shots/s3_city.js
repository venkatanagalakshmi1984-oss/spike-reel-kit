// S3 "Choodandi, ee city lo deshamlone worst drivers unnaru": big aerial over the city, crane down toward the
// main street full of traffic (a car swerving across lanes sells "worst drivers").
import * as THREE from 'three';
import * as Wd from '/lib/world.js';
import { downtown } from '/lib/sets.js';

export async function build({ dur = 3.75 } = {}) {
  const stage = Wd.makeStage(); const { scene, camera } = stage;
  const set = downtown(stage, { traffic: true });
  // swerving car: weaves between lanes as it drives
  const swerve = Wd.car({ color: '#7d3cc8' }); scene.add(swerve);
  const cross = Wd.car({ taxi: true }); cross.rotation.y = Math.PI / 2; scene.add(cross);
  const cam = Wd.camPath([
    { t: 0.0, pos: [-70, 95, 70], look: [10, 0, -4], fov: 50 },
    { t: dur, pos: [-22, 24, 16], look: [14, 1, -4], fov: 46 },
  ]);
  return {
    stage, duration: dur,
    update(t) {
      set.tick(t + 2);
      const x = -40 + 12 * t; swerve.position.set(x, 0, 1.6 + Math.sin(t * 2.6) * 1.9); swerve.rotation.y = -Math.cos(t * 2.6) * .35;
      cross.position.set(-0.4, 0, 60 - 13 * t);
      const look = cam(camera, t);
      Wd.followShadow(stage, look);
    }
  };
}
