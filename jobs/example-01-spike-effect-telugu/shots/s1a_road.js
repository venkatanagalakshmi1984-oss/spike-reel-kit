// S1 "Prati car steering madhyalo": high tracking shot of two cars side by side on the main street, slow push toward the red car.
import * as THREE from 'three';
import * as Wd from '/lib/world.js';
import { downtown, step12 } from '/lib/sets.js';

export async function build({ dur = 2.06 } = {}) {
  const stage = Wd.makeStage(); const { scene, camera } = stage;
  downtown(stage, { traffic: false });
  const red = Wd.cabinCar({ color: '#b0122c', glass: .6 }); scene.add(red);
  const teal = Wd.cabinCar({ color: '#16a395', glass: .6, spike: true }); scene.add(teal);
  const drv = { hair: 'side', mouth: 'tache', sweat: true, shirt: '#bcd6f2', tie: true, pose: 'wheel', seated: true, eyes: 'wide', brow: 'worried' };
  const driver = Wd.stickCard(await Wd.stickTexture(drv), { height: Wd.SEAT_H }); scene.add(driver);
  const tealDrv = Wd.stickCard(await Wd.stickTexture({ hair: 'side', hairColor: '#3a2a1a', eyes: 'shock', brow: 'worried', mouth: 'wavy', shirt: '#e2e2e2', pose: 'wheel', seated: true }), { height: Wd.SEAT_H }); scene.add(tealDrv);
  const seat = Wd.seatLocal(-1);
  const v = 9, x0 = -14;
  return {
    stage, duration: dur,
    update(t) {
      const u = Wd.ease(t / dur);
      red.position.set(x0 + v * t, 0, 1.75); teal.position.set(x0 + 2.6 + v * t, 0, 5.15);
      red.updateMatrixWorld(); teal.updateMatrixWorld();
      driver.position.copy(red.localToWorld(seat.clone())); tealDrv.position.copy(teal.localToWorld(seat.clone()));
      driver.position.y += (Math.floor(t * 12) % 2) * .005;
      const c = red.position;
      // camera ahead-left of the cars, high, looking back at them (like the reference's opening)
      const from = new THREE.Vector3(c.x + 9.5, 8.5, c.z - 6.5), to = new THREE.Vector3(c.x + 6.2, 5.2, c.z - 4.6);
      camera.position.lerpVectors(from, to, u);
      camera.lookAt(c.x + .6, .6, c.z + 1.4); camera.fov = 50; camera.updateProjectionMatrix();
      Wd.followShadow(stage, c);
      Wd.faceCamera(driver, camera); Wd.faceCamera(tealDrv, camera);
    }
  };
}
