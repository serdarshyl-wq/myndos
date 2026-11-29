import {
  EquirectangularReflectionMapping,
  Group,
  LinearFilter,
  MathUtils,
  PerspectiveCamera,
  PMREMGenerator,
  RepeatWrapping,
  Scene,
  SRGBColorSpace,
  TextureLoader,
  WebGLRenderer,
  type InstancedMesh,
  type Material,
  type Mesh,
  type Texture,
} from "three";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { KTX2Loader } from "three/addons/loaders/KTX2Loader.js";
import type { TourTier } from "@/lib/device";
import { installBlenderAgX } from "@/lib/three/agx";
import { applyTourMaterials, createSky } from "@/lib/three/tourMaterials";
import { createTourPath, readTourStops } from "@/lib/three/tourPath";
import { createTourRooms } from "@/lib/three/tourRooms";
import manifest from "@/lib/tourManifest.json";
import type { TourView } from "@/lib/tourView";

const ASSETS = "/assets/tour/";
const BASIS = "/assets/basis/";
const RENDER_ASPECT = 16 / 9;
const NEAR = 0.3;
const FAR = 70000; // the sea plane reaches the horizon
const MAX_PIXEL_RATIO: Record<TourTier, number> = { desktop: 1.5, mobile: 1.25 };
// The stops' photographs: the originals on desktop, 1600 px copies on phones.
const ROOM_PICTURE_WIDTH: Record<TourTier, number> = { desktop: Infinity, mobile: 1600 };

export type TourScene = Awaited<ReturnType<typeof createTourScene>>;

// Loads the day package of the given tier and draws the tour's first frame on
// the canvas, from the same camera and with the same crop as the render that
// sits under it. Rendering is on demand: a frame is drawn only when the view
// changes (setView) or the canvas changes size.
export async function createTourScene(canvas: HTMLCanvasElement, tier: TourTier) {
  const files = manifest.tiers[tier];
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  installBlenderAgX(renderer);
  renderer.toneMappingExposure = 2 ** manifest.exposure;

  const ktx2 = new KTX2Loader().setTranscoderPath(BASIS).detectSupport(renderer);
  const gltf = new GLTFLoader().setKTX2Loader(ktx2).setMeshoptDecoder(MeshoptDecoder);
  const lightmap = async (file: string) => {
    const texture = await ktx2.loadAsync(ASSETS + file);
    texture.channel = 1;
    texture.anisotropy = 4;
    return texture;
  };

  const [villa, context, villaLightmap, contextLightmap, env, sky] = await Promise.all([
    gltf.loadAsync(ASSETS + files.villa),
    gltf.loadAsync(ASSETS + files.context),
    lightmap(files.villaLightmap),
    lightmap(files.contextLightmap),
    // Small HDR, already turned to the scene's sky rotation: reflections + haze colour.
    new HDRLoader().loadAsync(ASSETS + files.env),
    // 8-bit sky image: the sRGB curve of value / skyScale.
    new TextureLoader().loadAsync(ASSETS + files.sky),
  ]).catch((error) => {
    ktx2.dispose();
    renderer.dispose();
    throw error;
  });
  env.mapping = EquirectangularReflectionMapping;
  env.wrapS = RepeatWrapping;
  sky.colorSpace = SRGBColorSpace;
  sky.wrapS = RepeatWrapping;
  sky.generateMipmaps = false;
  sky.minFilter = LinearFilter;

  // world: everything a room over the whole screen hides.
  const world = new Group();
  world.add(createSky({ sky, env }), villa.scene, context.scene);
  const scene = new Scene();
  scene.add(world);
  applyTourMaterials(villa.scene, context.scene, { env, sky, villaLightmap, contextLightmap });

  const pmrem = new PMREMGenerator(renderer);
  const reflections = pmrem.fromEquirectangular(env);
  pmrem.dispose();
  scene.environment = reflections.texture;
  scene.environmentIntensity = manifest.skyGain;

  scene.updateMatrixWorld(true);
  const stops = readTourStops(villa.scene);
  const place = createTourPath(stops);
  const rooms = createTourRooms(villa.scene, stops, ROOM_PICTURE_WIDTH[tier]);
  scene.add(rooms.portals);
  const camera = new PerspectiveCamera(0, RENDER_ASPECT, NEAR, FAR);
  let view: TourView = { travel: 0, dive: 0, room: 0 };
  let disposed = false;

  const draw = () => {
    // The pose's vertical field of view, as authored for a 16:9 frame. The
    // render under the canvas is object-fit: cover, so the camera crops the
    // same way: a wider screen keeps the frame's width, a narrower one its
    // height.
    const lens = place(view.travel, camera);
    const aspect = canvas.clientWidth / canvas.clientHeight;
    const half = MathUtils.degToRad(lens / 2);
    camera.aspect = aspect;
    camera.fov =
      aspect > RENDER_ASPECT
        ? MathUtils.radToDeg(2 * Math.atan((Math.tan(half) * RENDER_ASPECT) / aspect))
        : lens;
    camera.updateProjectionMatrix();
    // A room that covers the whole screen hides everything else: skip it.
    world.visible = !rooms.apply(view, camera);
    renderer.render(scene, camera);
  };

  const resize = () => {
    renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO[tier]));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.getDrawingBufferSize(rooms.resolution);
    draw();
  };

  const setView = (next: TourView) => {
    view = next;
    draw();
  };

  const dispose = () => {
    disposed = true;
    rooms.dispose();
    scene.traverse((object) => {
      const mesh = object as Mesh;
      if (!mesh.isMesh) return;
      mesh.geometry.dispose();
      (object as InstancedMesh).dispose?.();
      for (const material of [mesh.material].flat() as Material[]) {
        for (const value of Object.values(material)) {
          if ((value as Texture | null)?.isTexture) value.dispose();
        }
        material.dispose();
      }
    });
    for (const texture of [villaLightmap, contextLightmap, env, sky]) texture.dispose();
    reflections.dispose();
    ktx2.dispose();
    renderer.dispose();
  };

  await renderer.compileAsync(scene, camera);
  resize();
  // The room pictures are not part of the first frame: fetch them after it.
  void rooms.load().then(() => (disposed ? rooms.dispose() : draw()));

  return { resize, setView, dispose };
}
