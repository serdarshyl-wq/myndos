import {
  EquirectangularReflectionMapping,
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
import manifest from "@/lib/tourManifest.json";

const ASSETS = "/assets/tour/";
const BASIS = "/assets/basis/";
// The camera the tour_start render was shot from.
const START_CAMERA = "cam_tour_start";
const RENDER_ASPECT = 16 / 9;
const NEAR = 0.3;
const FAR = 70000; // the sea plane reaches the horizon
const MAX_PIXEL_RATIO: Record<TourTier, number> = { desktop: 1.5, mobile: 1.25 };

export type TourScene = Awaited<ReturnType<typeof createTourScene>>;

// Loads the day package of the given tier and draws the tour's first frame on
// the canvas, from the same camera and with the same crop as the render that
// sits under it. Rendering is on demand: nothing runs between render() calls.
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

  const scene = new Scene();
  scene.add(createSky({ sky, env }), villa.scene, context.scene);
  applyTourMaterials(villa.scene, context.scene, { env, sky, villaLightmap, contextLightmap });

  const pmrem = new PMREMGenerator(renderer);
  const reflections = pmrem.fromEquirectangular(env);
  pmrem.dispose();
  scene.environment = reflections.texture;
  scene.environmentIntensity = manifest.skyGain;

  scene.updateMatrixWorld(true);
  const start = villa.scene.getObjectByName(START_CAMERA) as PerspectiveCamera;
  const camera = new PerspectiveCamera(start.fov, RENDER_ASPECT, NEAR, FAR);
  start.matrixWorld.decompose(camera.position, camera.quaternion, camera.scale);

  const render = () => renderer.render(scene, camera);

  // The render under the canvas is object-fit: cover, so the camera crops the
  // same way: a wider screen keeps the render's width, a narrower one its height.
  const resize = () => {
    const { clientWidth: width, clientHeight: height } = canvas;
    const aspect = width / height;
    const half = MathUtils.degToRad(start.fov / 2);
    renderer.setPixelRatio(Math.min(devicePixelRatio, MAX_PIXEL_RATIO[tier]));
    renderer.setSize(width, height, false);
    camera.aspect = aspect;
    camera.fov =
      aspect > RENDER_ASPECT
        ? MathUtils.radToDeg(2 * Math.atan((Math.tan(half) * RENDER_ASPECT) / aspect))
        : start.fov;
    camera.updateProjectionMatrix();
    render();
  };

  const dispose = () => {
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

  return { render, resize, dispose };
}
