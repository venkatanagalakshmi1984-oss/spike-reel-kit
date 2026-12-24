// S2 "oka padunaina spike pedithe... accidents thaggipothaayi": through the driver's window, nervous driver,
// chrome spike on the wheel pointing at his chest. Slow push in, glance down at the spike on "spike".
import * as THREE from 'three';
import * as Wd from '/lib/world.js';
import { downtown, setCardTex } from '/lib/sets.js';

export async function build({ dur = 3.3 } = {}) {
  const stage = Wd.makeStage(); const { scene, camera } = stage;
  downtown(stage, { traffic: true });
  const red = Wd.cabinCar({ color: '#b0122c', glass: 0 }); scene.add(red);
  const base = { hair: 'side', mouth: 'tache', sweat: true, shirt: '#bcd6f2', tie: true, pose: 'wheel', seated: true, brow: 'worried' };
  const tx = {
    a: await Wd.stickTexture({ ...base, eyes: 'wide' }),
    b: await Wd.stickTexture({ ...base, eyes: 'shock', mouth: 'wavy' }),
    blink: await Wd.stickTexture({ ...base, eyes: 'happy' }),
  };
  const driver = Wd.stickCard(tx.a, { height: Wd.SEAT_H, selfLit: .45 }); scene.add(driver);
  const seat = Wd.seatLocal(-1);
  const v = 6, x0 = 2;
  // camera outside the passenger door looking across the open cabin (-z) at the driver; wheel + spike on the right
  const camA = new THREE.Vector3(.2, 1.5, 2.1), camB = new THREE.Vector3(.16, 1.42, 1.55);
  const lookA = new THREE.Vector3(.06, 1.2, -.42), lookB = new THREE.Vector3(.08, 1.16, -.42);
  return {
    stage, duration: dur,
    update(t) {
      const u = Wd.ease(Math.min(1, t / dur));
      red.position.set(x0 + v * t, 0, 1.75); red.updateMatrixWorld();
      driver.position.copy(red.localToWorld(seat.clone()));
      driver.position.y += (Math.floor(t * 12) % 2) * .004;
      camera.position.copy(red.localToWorld(camA.clone().lerp(camB, u)));
      camera.lookAt(red.localToWorld(lookA.clone().lerp(lookB, u)));
      camera.fov = 46; camera.updateProjectionMatrix();
      Wd.followShadow(stage, red.position);
      const blink = t > .7 && t < .82;
      setCardTex(driver, blink ? tx.blink : (t > 1.0 ? tx.b : tx.a));
      Wd.faceCamera(driver, camera);
    }
  };
}
