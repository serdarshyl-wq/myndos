import {
  BackSide,
  Color,
  Mesh,
  MeshBasicMaterial,
  ShaderMaterial,
  SphereGeometry,
  Vector4,
  type BufferGeometry,
  type Material,
  type MeshStandardMaterial,
  type Object3D,
  type Texture,
  type WebGLProgramParametersWithUniforms,
} from "three";
import manifest from "@/lib/tourManifest.json";
import * as glsl from "@/lib/three/tourShaders";

type Maps = { env: Texture; sky: Texture; villaLightmap: Texture; contextLightmap: Texture };
type BakedMesh = Mesh<BufferGeometry, MeshStandardMaterial>;
type Emission = Record<string, { color: number[]; strength: number } | undefined>;

// Not lit by the lightmap: glass, water, the sea and the emitters.
const UNLIT = new Set([
  "M_glass",
  "M_pool_water",
  "M_sea",
  "M_interior_dark",
  "M_fire_flame_emissive",
  "M_lantern_candle_emissive",
  "M_sconce_lens_emissive",
  "M_pool_light_emissive",
]);
// Rooms behind the glass by day (scene-linear), as in the reference page.
const DARK_ROOM = [0.012, 0.012, 0.011] as const;
// Baked luminance at which reflections reach full strength.
const SPEC_REF = 0.45;

// The visible sky: a sphere that follows the camera's rotation only.
export function createSky({ sky, env }: Pick<Maps, "sky" | "env">) {
  const mesh = new Mesh(
    new SphereGeometry(1, 48, 24),
    new ShaderMaterial({
      uniforms: { uSky: { value: sky }, uEnv: { value: env } },
      vertexShader: glsl.SKY_VERTEX,
      fragmentShader: glsl.SKY_FRAGMENT,
      side: BackSide,
      depthTest: false,
      depthWrite: false,
    }),
  );
  mesh.renderOrder = -1000;
  mesh.frustumCulled = false;
  return mesh;
}

// Turns the loaded files into the baked look: the lightmap is the only diffuse
// light, the environment gives reflections, and everything gets the haze.
export function applyTourMaterials(villa: Object3D, context: Object3D, maps: Maps) {
  const { fog } = manifest;
  const emission: Emission = manifest.emission;
  const fogUniforms = {
    uEnv: { value: maps.env },
    uFog: { value: new Vector4(fog.sigma_per_m, fog.h0_m, fog.h1_m, fog.sea_y) },
  };
  const uSpecRef = { value: SPEC_REF * manifest.skyGain };

  const addFog = (shader: WebGLProgramParametersWithUniforms) => {
    Object.assign(shader.uniforms, fogUniforms);
    shader.vertexShader = shader.vertexShader
      .replace("#include <common>", `#include <common>\n${glsl.FOG_VERTEX_PARS}`)
      .replace("#include <project_vertex>", `#include <project_vertex>\n${glsl.FOG_VERTEX}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\n${glsl.FOG_FRAGMENT_PARS}`)
      .replace("#include <tonemapping_fragment>", glsl.FOG_FRAGMENT);
  };

  const fogOnly = (material: Material) => {
    material.onBeforeCompile = addFog;
    material.customProgramCacheKey = () => "fog";
  };

  const lightmapped = (material: MeshStandardMaterial, lightMap: Texture, scale: number, atlas: string) => {
    // Terrain: no second UV set; lightmap UV = UV0 * scale + offset.
    const affine: [number, number, number, number] | undefined = material.userData.lmFromUv0;
    const uniforms = {
      uLmScale: { value: scale },
      uSpecRef,
      uLmAff: { value: new Vector4(...(affine ?? [1, 1, 0, 0])) },
    };
    material.lightMap = lightMap;
    material.onBeforeCompile = (shader) => {
      Object.assign(shader.uniforms, uniforms);
      shader.vertexShader = shader.vertexShader
        .replace("#include <common>", `#include <common>\n${glsl.LIGHTMAP_VERTEX_PARS}`)
        .replace("#include <uv_vertex>", `#include <uv_vertex>\n${glsl.lightmapVertex(Boolean(affine))}`);
      shader.fragmentShader = shader.fragmentShader
        .replace(
          "#include <lightmap_pars_fragment>",
          `#include <lightmap_pars_fragment>\n${glsl.LIGHTMAP_FRAGMENT_PARS}`,
        )
        .replace("#include <lights_fragment_maps>", glsl.LIGHTMAP_FRAGMENT);
      addFog(shader);
    };
    material.customProgramCacheKey = () => `lightmap-${atlas}${affine ? "-affine" : ""}`;
    // Leaf cards and the reed mat: smooth cut-out edges; minified leaves thin
    // out instead of filling in.
    if (material.alphaTest > 0) material.alphaToCoverage = true;
    if (material.name === "M_foliage_cards") material.alphaTest = 0.5;
  };

  const villaMaterials = new Map<string, MeshStandardMaterial>();
  const seen = new Set<Material>();
  const darkRoom = new MeshBasicMaterial({ color: new Color(...DARK_ROOM) });

  villa.traverse((object) => {
    const mesh = object as BakedMesh;
    if (!mesh.isMesh) return;
    const material = mesh.material;
    if (!villaMaterials.has(material.name)) villaMaterials.set(material.name, material);
    if (material.name === "M_interior_dark") {
      darkRoom.side = material.side;
      mesh.material = darkRoom as Material as MeshStandardMaterial;
      return;
    }
    if (seen.has(material)) return;
    seen.add(material);
    const glow = emission[material.name];
    if (glow) {
      const [r, g, b] = glow.color;
      material.emissive.setRGB(r, g, b);
      material.emissiveIntensity = glow.strength;
      return fogOnly(material);
    }
    if (UNLIT.has(material.name) || !mesh.geometry.attributes.uv1) return fogOnly(material);
    lightmapped(material, maps.villaLightmap, manifest.villaLightmapScale, "villa");
  });

  context.traverse((object) => {
    const mesh = object as BakedMesh;
    if (!mesh.isMesh) return;
    const material = mesh.material;
    if (seen.has(material)) return;
    seen.add(material);
    // Stone and travertine images live in the villa file only.
    const shared = villaMaterials.get(material.userData.sharedMap)?.map;
    if (shared) material.map = shared;
    const baked = mesh.geometry.attributes.uv1 || material.userData.lmFromUv0;
    if (UNLIT.has(material.name) || !baked) return fogOnly(material);
    lightmapped(material, maps.contextLightmap, manifest.contextLightmapScale, "context");
  });
}
