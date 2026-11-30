import {
  Group,
  MathUtils,
  Mesh,
  PlaneGeometry,
  Raycaster,
  ShaderMaterial,
  SRGBColorSpace,
  TextureLoader,
  Vector2,
  Vector3,
  type Object3D,
  type PerspectiveCamera,
  type Texture,
} from "three";
import { imageAt } from "@/lib/imageLoader";
import type { TourStopPose } from "@/lib/three/tourPath";
import { ROOM_FRAGMENT, ROOM_VERTEX } from "@/lib/three/tourShaders";
import { TOUR_PATH, TOUR_ROOM } from "@/lib/tour";
import type { TourView } from "@/lib/tourView";

// The villa has no interior. At a stop that faces a window squarely, a
// photograph of the room is shown in the window opening: on a plane standing
// AHEAD of the glass (all window panes are one mesh, GLASS), so the frame and
// its mullions are behind it, yet still inside the wall's reveal, so the
// masonry masks its edge and anything on the terrace in front still covers it.
const GLASS = "villa_glass";
const AHEAD = 0.08; // m
const OVERSIZE = 1.02;
// Share of the opening that fills the screen at the end of the dive.
const FILL = 0.98;
// By day the glass is dark from afar: the room comes up over this part of the dive.
const APPEAR = [0.05, 0.55];
// A photograph without a window: the camera moves WALK metres ahead while the
// photograph comes up over the whole view, on a plane VEIL metres ahead of the
// stop that is drawn over everything and is large enough to fill the view.
const WALK = 2;
const VEIL = 4;
const VEIL_SIZE = 60;

// The photographs at the stops (the rooms in the windows, and the pool view,
// which has no window). The picture is not fixed to the wall: it is drawn
// where it will be once it fills the screen, and the opening only shows the
// part of it that it covers. So nothing jumps when the opening has grown to
// the whole screen, whatever its proportions.
// apply(view, camera) moves the camera towards the window (view.dive) and
// pushes into the picture with parallax from its depth map (view.dive, then
// view.room). Nothing shows until load() has fetched the pictures, each
// pictureWidth px wide (a copy, lib/imageLoader.ts; Infinity: the original);
// it returns them, for the scene to send to the graphics card ahead of time.
export function createTourRooms(villa: Object3D, stops: TourStopPose[], pictureWidth: number) {
  const portals = new Group();
  const ray = new Raycaster();
  const glass = villa.getObjectByName(GLASS)!;
  const resolution = new Vector2(1, 1); // of the drawing buffer; set by the scene
  const range = new Vector2(TOUR_ROOM.far, TOUR_ROOM.near);

  const rooms = TOUR_PATH.map(({ room }, i) => {
    if (!room) return null;
    const { position, quaternion, height } = stops[i];
    const forward = new Vector3(0, 0, -1).applyQuaternion(quaternion);
    const { window } = room;
    let centre: Vector3;
    if (window) {
      ray.set(position, forward);
      const toGlass = ray.intersectObject(glass, false)[0].distance;
      // The opening's centre: straight ahead of the camera, at its mid height.
      centre = position.clone().addScaledVector(forward, toGlass - AHEAD);
      centre.y += window.centre - height;
    } else {
      centre = position.clone().addScaledVector(forward, VEIL);
    }

    const uniforms = {
      uMap: { value: null as Texture | null },
      uDepth: { value: null as Texture | null },
      uOpacity: { value: 0 },
      uPush: { value: 0 },
      uRange: { value: range },
      uCover: { value: new Vector2(1, 1) },
      uResolution: { value: resolution },
    };
    const portal = new Mesh(
      window
        ? new PlaneGeometry(window.width * OVERSIZE, window.height * OVERSIZE)
        : new PlaneGeometry(VEIL_SIZE, VEIL_SIZE),
      new ShaderMaterial({
        uniforms,
        vertexShader: ROOM_VERTEX,
        fragmentShader: ROOM_FRAGMENT,
        transparent: true,
        depthWrite: false,
        // Without a window nothing in front may cut into the photograph.
        depthTest: Boolean(window),
        toneMapped: false, // a photograph: already display colours
      }),
    );
    portal.position.copy(centre);
    portal.quaternion.copy(quaternion);
    portal.renderOrder = window ? 1 : 1000; // after the glass behind it / after everything
    portal.visible = false;
    portals.add(portal);
    // Where the camera ends its dive, when that does not depend on the lens.
    const walk = position.clone().addScaledVector(forward, WALK);
    return { ...room, centre, forward, walk, portal, uniforms, aspect: 0 };
  });

  const load = async () => {
    const loader = new TextureLoader();
    const loaded = await Promise.all(
      rooms.map(async (room) => {
        if (!room) return [];
        const [map, depth] = await Promise.all([
          loader.loadAsync(imageAt(room.image, pictureWidth)),
          loader.loadAsync(room.depth),
        ]);
        map.colorSpace = SRGBColorSpace;
        room.uniforms.uMap.value = map;
        room.uniforms.uDepth.value = depth;
        room.aspect = map.image.width / map.image.height;
        return [map, depth];
      }),
    );
    return loaded.flat();
  };

  const fill = new Vector3();
  // Returns true when a room covers the whole screen: nothing else needs drawing.
  const apply = (view: TourView, camera: PerspectiveCamera) => {
    for (const room of rooms) if (room) room.portal.visible = false;
    const room = rooms[Math.round(view.travel)];
    if (!room || view.dive === 0) return false;

    const { window } = room;
    if (window) {
      // Straight at the opening's centre, until the opening fills the screen.
      const tan = Math.tan(MathUtils.degToRad(camera.fov / 2));
      const distance = FILL * Math.min(window.height / (2 * tan), window.width / (2 * tan * camera.aspect));
      fill.copy(room.centre).addScaledVector(room.forward, -distance);
    } else {
      fill.copy(room.walk);
    }
    camera.position.lerp(fill, view.dive);
    if (!room.aspect) return false;

    const { uOpacity, uPush, uCover } = room.uniforms;
    uOpacity.value = MathUtils.smoothstep(view.dive, APPEAR[0], APPEAR[1]);
    // The push starts with the camera's flight and goes on inside the room.
    uPush.value = TOUR_ROOM.onDive * view.dive + (1 - TOUR_ROOM.onDive) * view.room;
    // On the screen the picture is cropped like object-fit: cover.
    const shape = camera.aspect / room.aspect;
    uCover.value.set(Math.min(shape, 1), Math.min(1 / shape, 1));
    room.portal.visible = uOpacity.value > 0;
    return view.dive === 1;
  };

  const dispose = () => {
    for (const room of rooms) {
      room?.uniforms.uMap.value?.dispose();
      room?.uniforms.uDepth.value?.dispose();
    }
  };

  return { portals, resolution, load, apply, dispose };
}
