// Горящее кольцо намерения над головой врага. Смешивание premultiplied:
// rgb — свечение (складывается), a — затемнение подложки (тёмный диск под цифрой).
import { NOISE } from './common.js'

export const RING_VERT = /* glsl */`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }`

export const RING_FRAG = /* glsl */`
uniform float uTime, uInt, uFlare, uAlpha, uSpeed, uFlame, uSeed, uRunes;
uniform vec3 uCore, uMid, uDeep;
varying vec2 vUv;
${NOISE}
void main(){
  vec2 p = (vUv - .5) * 2.;           // квадрат 2×2, радиус кольца .5
  float r = length(p);
  float ang = atan(p.y, p.x);
  float R = .5;
  float d = r - R;
  float t = uTime * uSpeed;
  float up = clamp(sin(ang) * .5 + .5, 0., 1.);           // верх кольца горит сильнее
  float topW = mix(.35, 1., up * up);
  // обод
  float band = smoothstep(.026, .0, abs(d));
  float bandGlow = exp(-abs(d) * 26.);
  // руны-насечки на ободе
  float seg = fract(ang * 16. / 6.2831853 + uSeed);
  float rune = step(.25, seg) * step(seg, .62) * smoothstep(.022, .006, abs(d - .0)) * step(.5, hash12(vec2(floor(ang * 16. / 6.2831853 + uSeed), 3.)));
  // языки пламени наружу (и немного внутрь)
  vec2 q = vec2(ang * 2.6 + uSeed * 10., d * 5.5 - t * 1.9);
  float n = fbm(q) * .7 + fbm(q * 2.1 + vec2(0., -t * 1.3)) * .45;
  float hOut = (.06 + .26 * topW) * uFlame;
  float fo = smoothstep(hOut, 0., d) * step(0., d);
  float fi = smoothstep(-.07 * uFlame, 0., d) * step(d, 0.);
  float fl = max(fo, fi) * smoothstep(.32, .78, n + (1. - abs(d) / max(hOut, .01)) * .35);
  float heat = clamp(fl * (n + .25), 0., 1.5);
  vec3 fire = mix(uDeep, uMid, smoothstep(.15, .6, heat));
  fire = mix(fire, uCore, smoothstep(.7, 1.15, heat));
  float intensity = uInt * (1. + uFlare * 1.4);
  vec3 col = fire * fl * 1.7 + uCore * band * 1.25 + uMid * bandGlow * .55 + uCore * rune * uRunes * .9;
  col *= intensity;
  // тёмный диск под цифрой
  float disk = smoothstep(.47, .40, r) * .7 * uAlpha;
  gl_FragColor = vec4(col * uAlpha, disk);
}`

// Искры-угольки, летящие с кольца (полностью на GPU)
export const EMBER_VERT = /* glsl */`
uniform float uTime, uSize, uInt;
attribute float aSeed;
varying float vA;
void main(){
  float life = 1.4 + fract(aSeed * 7.3) * 1.2;
  float tt = fract(uTime / life + aSeed);
  float ang = aSeed * 6.2831853 * 3.;
  vec3 p = vec3(cos(ang) * .5, sin(ang) * .5, 0.);
  p.y += tt * (.5 + fract(aSeed * 13.1) * .6);
  p.x += sin(tt * 6. + aSeed * 20.) * .06;
  vA = sin(tt * 3.14159) * (.5 + .5 * sin(uTime * 11. + aSeed * 40.)) * uInt;
  vec4 mv = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = uSize * (1. - tt * .5) / -mv.z;
}`

export const EMBER_FRAG = /* glsl */`
uniform vec3 uCol;
varying float vA;
void main(){
  float r = length(gl_PointCoord - .5) * 2.;
  float a = smoothstep(1., 0., r);
  gl_FragColor = vec4(uCol * a * a * vA * 1.6, 0.);
}`
