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
import { scrollPause } from "@/lib/scroll";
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
// The models' packed geometry is unpacked in workers, off the main thread.
// (Named apart: the React lint rules take `useWorkers` for a hook.)
const MESHOPT_WORKERS = 2;
const { useWorkers: setMeshoptWorkers } = MeshoptDecoder;
// The reflections' shaders compile on the main thread (three.js has no way to
// do it in the background): that step waits for a pause in the scroll, not
// longer than `max` ms.
const REFLECTIONS_PAUSE = { quiet: 150, max: 1000 }; // ms

export type TourScene = Awaited<ReturnType<typeof createTourScene>>;

const nextTask = () =>
  new Promise<void>((resolve) => requestAnimationFrame(() => setTimeout(resolve)));

// Loads the day package of the given tier and draws the tour's first frame on
// the canvas, from the same camera and with the same crop as the render that
// sits under it. Rendering is on demand: a frame is drawn only when the view
// changes (setView) or the canvas changes size.
// Once the files are in, each heavy step (parsing a model, building the
// materials and the reflections, compiling, sending a texture to the graphics
// card) runs in a task of its own after a drawn frame (nextTask): never two in
// one frame, and none but the reflections waits for a pause in the scroll. The shaders
// compile off the main thread (compileAsync) and the textures go to the
// graphics card before the first frame, so showing it costs no hitch.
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

  // The models come in as bytes: they are parsed one at a time below.
  const bytes = (file: string) =>
    fetch(ASSETS + file).then((response) => {
      if (!response.ok) throw new Error(`${file}: ${response.status}`);
      return response.arrayBuffer();
    });
  const fail = (error: unknown): never => {
    ktx2.dispose();
    renderer.dispose();
    throw error;
  };

  const [villaBytes, contextBytes, villaLightmap, contextLightmap, env, sky] = await Promise.all([
    bytes(files.villa),
    bytes(files.context),
    lightmap(files.villaLightmap),
    lightmap(files.contextLightmap),
    // Small HDR, already turned to the scene's sky rotation: reflections + haze colour.
    new HDRLoader().loadAsync(ASSETS + files.env),
    // 8-bit sky image: the sRGB curve of value / skyScale.
    new TextureLoader().loadAsync(ASSETS + files.sky),
  ]).catch(fail);
  await nextTask();
  setMeshoptWorkers(MESHOPT_WORKERS);
  const villa = await gltf.parseAsync(villaBytes, ASSETS).catch(fail);
  await nextTask();
  const context = await gltf.parseAsync(contextBytes, ASSETS).catch(fail);
  setMeshoptWorkers(0);
  await nextTask();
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

  await scrollPause(REFLECTIONS_PAUSE.quiet, REFLECTIONS_PAUSE.max);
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

  // A texture is sent to the graphics card on its own, decoded off the main
  // thread first, not with the frame that first shows it.
  const upload = async (texture: Texture) => {
    await nextTask();
    const { image } = texture;
    if (image instanceof HTMLImageElement) await image.decode();
    if (!disposed) renderer.initTexture(texture);
  };

  await nextTask();
  await renderer.compileAsync(scene, camera);
  for (const texture of [villaLightmap, contextLightmap, env, sky]) await upload(texture);
  await nextTask();
  resize();
  // The room pictures are not part of the first frame: fetched after it, and
  // uploaded before their stops first show them.
  void rooms.load().then(async (textures) => {
    for (const texture of textures) await upload(texture);
    if (disposed) rooms.dispose();
    else draw();
  });

  return { resize, setView, dispose };
}
