// Доработка PBR-материала 3D-модели врага: контровой свет, вспышка удара, тинт, растворение, «мёртвый».
import * as THREE from 'three'
import { NOISE } from './common.js'

export function patchFoeMaterial(src, U) {
  const m = src.clone()
  m.transparent = false
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U)
    sh.vertexShader = sh.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vObjP;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvObjP = position;')
    sh.fragmentShader = sh.fragmentShader
      .replace('#include <common>', `#include <common>
varying vec3 vObjP;
uniform float uFlash, uRim, uTarget, uDissolve, uDead, uTint, uHmin, uHmax, uFlick;
uniform vec3 uRimCol, uTintCol;
${NOISE}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{
  float hN = clamp((vObjP.y - uHmin) / max(uHmax - uHmin, 1e-3), 0., 1.);
  float n = fbm(vObjP.xz * 3.2 / max(uHmax - uHmin, 1e-3) * 2. + vObjP.y * 2.4 / max(uHmax - uHmin, 1e-3)) * .85 + (1. - hN) * .15;
  float th = uDissolve * 1.08 - .04;
  if (n < th) discard;
  float em = smoothstep(th + .05, th, n) * step(.001, uDissolve) * step(uDissolve, .999);
  vec3 V = normalize(vViewPosition);
  float fr = pow(1. - clamp(dot(normal, V), 0., 1.), 3.);
  float up = .55 + .45 * smoothstep(.3, .95, hN);
  vec3 rc = mix(uRimCol, vec3(1., .3, .22), uTarget * .55);
  totalEmissiveRadiance += rc * fr * up * uRim * (1. + .6 * uTarget) * (1. - uDead) * 1.4;
  totalEmissiveRadiance += vec3(1., .55, .25) * pow(1. - hN, 3.) * .06 * uFlick;     // тёплый отсвет алтаря снизу
  totalEmissiveRadiance += diffuseColor.rgb * vec3(.10, .085, .13);      // мягкая заливка, чтобы модель читалась во тьме склепа
  totalEmissiveRadiance += vec3(1., .96, .88) * uFlash * .6 + vec3(1., .48, .16) * em * 2.2;
}`)
      .replace('#include <opaque_fragment>', `outgoingLight = mix(outgoingLight, uTintCol * (dot(outgoingLight, vec3(.3,.55,.15)) * 1.6 + .03), uTint);
outgoingLight = mix(outgoingLight, vec3(dot(outgoingLight, vec3(.3, .55, .15))) * .4, uDead * .8);
diffuseColor.a *= mix(1., .35, uDead);
#include <opaque_fragment>`)
  }
  m.customProgramCacheKey = () => 'foeModel'
  return m
}
