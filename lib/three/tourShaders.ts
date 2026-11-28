import manifest from "@/lib/tourManifest.json";

// GLSL for the tour scene, the day half of the pipeline's reference page
// (web/preview/index.html). Numbers come from the manifest.

const { fog, skyGain, skyScale } = manifest;
// sin(elevation): the sky image is never looked up below this.
const HORIZON = fog.horizon.toFixed(4);
const SKY_GAIN = skyGain.toFixed(4);
const SKY_SCALE = skyScale.toFixed(4);

export const SKY_VERTEX = `
  varying vec3 vDir;
  void main() {
    vDir = position;
    vec4 mv = viewMatrix * vec4( position, 0.0 );
    gl_Position = projectionMatrix * vec4( mv.xyz, 1.0 );
    gl_Position.z = gl_Position.w;
  }`;

// The 8-bit sky image clips at its scale; where it does (the sun) the small
// HDR has the real value.
export const SKY_FRAGMENT = `
  #include <common>
  uniform sampler2D uSky;
  uniform sampler2D uEnv;
  varying vec3 vDir;
  void main() {
    vec3 d = normalize( vDir );
    d = normalize( vec3( d.x, max( d.y, ${HORIZON} ), d.z ) );
    vec2 uv = equirectUv( d );
    vec3 a = texture2D( uSky, uv ).rgb * ${SKY_SCALE};
    vec3 sky = mix( a, max( a, texture2D( uEnv, uv ).rgb ), step( 0.9 * ${SKY_SCALE}, max( a.r, max( a.g, a.b ) ) ) );
    gl_FragColor = vec4( sky * ${SKY_GAIN}, 1.0 );
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }`;

// Height haze, in scene-linear light before tone mapping; the same formula as
// the Cycles compositor group. Density is zero up to h0 above the sea and
// rises smoothly to sigma at h1, so sea and horizon stay crisp while the
// hillside softens. A fragment fades toward the sky colour in its own viewing
// direction. uFog = sigma, h0, h1, sea level.
export const FOG_VERTEX_PARS = "varying vec3 vFogView;";
export const FOG_VERTEX = "vFogView = mvPosition.xyz;";
export const FOG_FRAGMENT_PARS = `
  uniform sampler2D uEnv;
  uniform vec4 uFog;
  varying vec3 vFogView;
  float fogU( float h ) { return clamp( ( h - uFog.y ) / ( uFog.z - uFog.y ), 0.0, 1.0 ); }
  float fogS( float h ) {
    float u = fogU( h );
    return ( uFog.z - uFog.y ) * ( u * u * u - 0.5 * u * u * u * u ) + max( h - uFog.z, 0.0 );
  }`;
export const FOG_FRAGMENT = `
  {
    vec3 wv = ( vec4( vFogView, 0.0 ) * viewMatrix ).xyz;
    float fd = length( wv );
    float hc = cameraPosition.y - uFog.w, hp = hc + wv.y;
    float um = fogU( 0.5 * ( hp + hc ) );
    float meanS = abs( hp - hc ) < 0.5 ? um * um * ( 3.0 - 2.0 * um ) : ( fogS( hp ) - fogS( hc ) ) / ( hp - hc );
    float ff = 1.0 - exp( - uFog.x * fd * meanS );
    vec3 wd = wv / max( fd, 1e-6 );
    wd = normalize( vec3( wd.x, max( wd.y, ${HORIZON} ), wd.z ) );
    gl_FragColor.rgb = mix( gl_FragColor.rgb, texture2D( uEnv, equirectUv( wd ) ).rgb * ${SKY_GAIN}, ff );
  }
  #include <tonemapping_fragment>`;

// Lightmap UVs: the terrain derives them from UV0 (uLmAff), and every plant
// instance has its own tile in the atlas (_LMRECT).
export const LIGHTMAP_VERTEX_PARS = `
  uniform vec4 uLmAff;
  #ifdef USE_INSTANCING
    attribute vec4 _LMRECT;
  #endif`;
export const lightmapVertex = (fromUv0: boolean) => `
  ${fromUv0 ? "vLightMapUv = uv * uLmAff.xy + uLmAff.zw;" : ""}
  #ifdef USE_INSTANCING
    vLightMapUv = vLightMapUv * _LMRECT.zw + _LMRECT.xy;
  #endif`;

// The lightmap already holds all diffuse light (sun, sky, bounces): it is the
// only irradiance, and the environment's diffuse term is dropped. The
// environment stays for reflections, dimmed where the baked light is low
// (under the pergola, in reveals) so nothing leaks.
export const LIGHTMAP_FRAGMENT_PARS = "uniform float uLmScale; uniform float uSpecRef;";
export const LIGHTMAP_FRAGMENT = `
  #if defined( RE_IndirectDiffuse )
    vec3 lmRad = texture2D( lightMap, vLightMapUv ).rgb * uLmScale;
    irradiance += lmRad * PI;
  #endif
  #if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
    float specOcc = clamp( dot( lmRad, vec3( 0.2126, 0.7152, 0.0722 ) ) / uSpecRef, 0.0, 1.0 );
    radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness ) * specOcc;
  #endif`;

// A room picture seen through a window opening. The picture is laid out on
// the screen, not on the plane that shows it: every fragment samples it by its
// own screen position (uResolution: the drawing buffer), cropped like
// object-fit: cover (uCover). uPush (0 -> 1) moves into the picture: every
// point grows away from the centre, by uRange.x where the depth map is black
// (far) and by uRange.y where it is white (near), which reads as parallax. The
// depth has to be read where the point comes from, hence the second pass.
export const ROOM_VERTEX = `
  void main() {
    gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
  }`;
export const ROOM_FRAGMENT = `
  uniform sampler2D uMap;
  uniform sampler2D uDepth;
  uniform float uOpacity;
  uniform float uPush;
  uniform vec2 uRange;
  uniform vec2 uCover;
  uniform vec2 uResolution;
  void main() {
    vec2 p = ( gl_FragCoord.xy / uResolution - 0.5 ) * uCover;
    float zoom = 1.0 + uPush * mix( uRange.x, uRange.y, texture2D( uDepth, p + 0.5 ).r );
    zoom = 1.0 + uPush * mix( uRange.x, uRange.y, texture2D( uDepth, p / zoom + 0.5 ).r );
    gl_FragColor = vec4( texture2D( uMap, p / zoom + 0.5 ).rgb, uOpacity );
    #include <colorspace_fragment>
  }`;
