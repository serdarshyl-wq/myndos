import { CustomToneMapping, ShaderChunk, type WebGLRenderer } from "three";
import manifest from "@/lib/tourManifest.json";

// Blender's AgX view transform (look: None, display: sRGB) as three.js'
// custom tone mapping. three's own AgXToneMapping is an approximation that
// comes out visibly brighter in shadows and mid-tones, so a Cycles render and
// the scene would not match. The LUT and its log2 range are the pipeline's
// (web/preview/agx_blender.js), carried over by scripts/copy-assets.mjs.
export function installBlenderAgX(renderer: WebGLRenderer) {
  const { lut, min, max } = manifest.agx;
  const last = lut.length - 1;
  const glsl = `
    const float BAGX_LUT[${lut.length}] = float[${lut.length}]( ${lut.map((v) => v.toFixed(6)).join(", ")} );
    float bagxCurve( float v ) {
      float f = clamp( v, 0.0, 1.0 ) * ${last.toFixed(1)};
      int i = int( min( floor( f ), ${(last - 1).toFixed(1)} ) );
      return mix( BAGX_LUT[ i ], BAGX_LUT[ i + 1 ], f - float( i ) );
    }
    vec3 CustomToneMapping( vec3 color ) {
      const mat3 inset = mat3(
        vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
        vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
        vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 ) );
      const mat3 outset = mat3(
        vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
        vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
        vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 ) );
      color *= toneMappingExposure;
      color = inset * ( LINEAR_SRGB_TO_LINEAR_REC2020 * color );
      color = ( log2( max( color, 1e-10 ) ) - ( ${min} ) ) / ( ${max} - ( ${min} ) );
      color = vec3( bagxCurve( color.r ), bagxCurve( color.g ), bagxCurve( color.b ) );
      color = LINEAR_REC2020_TO_LINEAR_SRGB * ( outset * color );
      return clamp( color, 0.0, 1.0 );
    }`;
  // Once installed the placeholder is gone, so a second call changes nothing.
  ShaderChunk.tonemapping_pars_fragment = ShaderChunk.tonemapping_pars_fragment.replace(
    "vec3 CustomToneMapping( vec3 color ) { return color; }",
    glsl,
  );
  renderer.toneMapping = CustomToneMapping;
}
