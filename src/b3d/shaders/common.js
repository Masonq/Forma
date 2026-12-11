// Общие GLSL-куски для врагов и эффектов.
export const NOISE = /* glsl */`
float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x), mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p){ float a = .5, s = 0.; for (int k = 0; k < 4; k++) { s += a * vnoise(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
`

// Выход ShaderMaterial: тонмаппинг + цветовое пространство + туман (как у встроенных материалов).
export const OUT = /* glsl */`
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
`

// Простой вершинный шейдер с туманом
export const FOG_VERT = /* glsl */`
varying vec2 vUv;
#include <fog_pars_vertex>
void main(){
  vUv = uv;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`

// То же, что OUT, но туман слабее (враг должен читаться силуэтом сквозь дымку склепа)
export const OUT_SOFTFOG = /* glsl */`
#include <tonemapping_fragment>
#include <colorspace_fragment>
#ifdef USE_FOG
  #ifdef FOG_EXP2
    float fogF = 1.0 - exp(-fogDensity * fogDensity * vFogDepth * vFogDepth);
  #else
    float fogF = smoothstep(fogNear, fogFar, vFogDepth);
  #endif
  gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor, fogF * .55);
#endif
`
