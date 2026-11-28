import {
  CatmullRomCurve3,
  MathUtils,
  Quaternion,
  Vector3,
  type Object3D,
  type PerspectiveCamera,
} from "three";
import { TOUR_PATH } from "@/lib/tour";

export type TourStopPose = ReturnType<typeof readTourStops>[number];

// The tour's stops as stored in the villa file: each camera's pose in the
// world, its lens, its height in the frame the cameras are stored in, and the
// helper points on the way to it.
export function readTourStops(villa: Object3D) {
  return TOUR_PATH.map(({ camera, via = [] }) => {
    const source = villa.getObjectByName(camera) as PerspectiveCamera;
    const position = new Vector3();
    const quaternion = new Quaternion();
    source.matrixWorld.decompose(position, quaternion, new Vector3());
    // Helper points are given in the frame the cameras are stored in.
    const frame = source.parent!.matrixWorld;
    const points = via.map(([x, y, z]) => new Vector3(x, y, z).applyMatrix4(frame));
    return { position, quaternion, fov: source.fov, height: source.position.y, points };
  });
}

// The camera path through the stops. Between two stops the position follows a
// Catmull-Rom curve through the helper points of the stop it is heading to (a
// straight run where there are none), the direction turns by quaternion slerp
// and the lens changes with them.
// Returns place(travel, camera): travel 0 is the first stop, 1 the second, and
// so on. It poses the camera and returns that pose's vertical field of view,
// as authored for a 16:9 frame.
export function createTourPath(stops: TourStopPose[]) {
  const legs = stops
    .slice(1)
    .map(
      (stop, i) =>
        new CatmullRomCurve3([stops[i].position, ...stop.points, stop.position], false, "centripetal"),
    );

  return (travel: number, camera: PerspectiveCamera) => {
    const leg = Math.min(Math.floor(travel), legs.length - 1);
    const t = travel - leg;
    legs[leg].getPointAt(t, camera.position);
    camera.quaternion.slerpQuaternions(stops[leg].quaternion, stops[leg + 1].quaternion, t);
    return MathUtils.lerp(stops[leg].fov, stops[leg + 1].fov, t);
  };
}
