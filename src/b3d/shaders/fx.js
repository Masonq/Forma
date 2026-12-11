// Шейдеры эффектов: частицы-штрихи, разрезы, щит-гексагон, экранная виньетка, надписи в сцене.
import { NOISE } from './common.js'

// Частицы: инстансы-квады, вытянутые по экранной скорости (искры) или круглые (дым, пепел)
export const PART_VERT = /* glsl */`
attribute vec3 iPos, iVel;
attribute vec4 iCol, iMisc;          // misc: size, stretch, seed, rotation
varying vec2 vQ; varying vec4 vCol; varying float vSeed;
void main(){
  vec4 mv = modelViewMatrix * vec4(iPos, 1.);
  vec3 vv = (modelViewMatrix * vec4(iVel, 0.)).xyz;
  float sp = length(vv.xy) * iMisc.y;
  vec2 ax = sp > 1e-4 ? normalize(vv.xy) : vec2(cos(iMisc.w), sin(iMisc.w));
  vec2 ay = vec2(-ax.y, ax.x);
  float s = iMisc.x;
  vec2 q = position.xy * 2.;
  float L = s * .5 + sp * .5;
  mv.xy += ax * (q.x * L - sp * .5) + ay * q.y * s * .5;
  vQ = q; vCol = iCol; vSeed = iMisc.z;
  gl_Position = projectionMatrix * mv;
}`

export const PART_ADD_FRAG = /* glsl */`
varying vec2 vQ; varying vec4 vCol; varying float vSeed;
void main(){
  float r = length(vQ);
  float a = smoothstep(1., 0., r);
  float core = pow(a, 6.);
  vec3 col = vCol.rgb * a * a + vec3(1., .95, .85) * core * .6;
  gl_FragColor = vec4(col * vCol.a, 0.);
}`

export const PART_ALPHA_FRAG = /* glsl */`
uniform float uTime;
varying vec2 vQ; varying vec4 vCol; varying float vSeed;
${NOISE}
void main(){
  float r = length(vQ);
  float a;
  if (vSeed > .5) {                   // дымные клубы
    float n = fbm(vQ * 1.7 + vec2(vSeed * 31., uTime * .25));
    a = smoothstep(1., .15, r) * smoothstep(.2, .7, n + (1. - r) * .45);
  } else {                            // капли/хлопья
    a = smoothstep(1., .55, r);
  }
  gl_FragColor = vec4(vCol.rgb * (.85 + .3 * (1. - r)), a * vCol.a);
}`

// Разрез: лента с горячим ядром, проходит за 140 мс и тает
export const SLASH_FRAG = /* glsl */`
uniform float uP, uFade, uSeed;
uniform vec3 uCore, uGlow;
varying vec2 vUv;
${NOISE}
void main(){
  float x = vUv.x, y = (vUv.y - .5) * 2.;
  float head = uP * 1.25;
  float trail = smoothstep(head - .9, head - .1, x) * smoothstep(head + .02, head - .03, x);
  float scar = step(x, head) * (1. - smoothstep(.0, 1., uP - 1.)) ;
  float taper = pow(clamp(sin(3.14159 * x), 0., 1.), .8);
  float w = taper * (1. - .25 * vnoise(vec2(x * 20., uSeed)));
  float core = smoothstep(.2 * w + .01, 0., abs(y));
  float glow = exp(-abs(y) / (.5 * w + .02) * 2.);
  float k = max(trail, scar * .55) * (1. - uFade);
  vec3 col = uCore * core * 2.4 + uGlow * glow * 1.3;
  gl_FragColor = vec4(col * k, 0.);
}`

// Щит: фальш-сфера из гексагонов
export const SHIELD_FRAG = /* glsl */`
uniform float uA, uRev, uTime;
uniform vec3 uCol, uCore;
varying vec2 vUv;
${NOISE}
float hexDist(vec2 p){ p = abs(p); return max(dot(p, normalize(vec2(1., 1.73))), p.x); }
void main(){
  vec2 p = (vUv - .5) * 2.;
  float r = length(p);
  if (r > 1.) discard;
  float z = sqrt(1. - r * r);
  float fres = pow(1. - z, 2.2);
  vec2 h = p / (.55 + z * .45) * 3.2;
  vec2 rr = vec2(1., 1.73), hh = rr * .5;
  vec2 a = mod(h, rr) - hh, b = mod(h - hh, rr) - hh;
  vec2 gv = dot(a, a) < dot(b, b) ? a : b;
  vec2 id = h - gv;
  float edge = smoothstep(.07, .0, .5 - hexDist(gv));
  float cell = hash12(floor(id * 10.));
  float flick = .35 + .65 * step(.5, fract(cell * 7. + uTime * 1.3));
  float front = smoothstep(.0, .08, uRev - r) ;
  float wave = smoothstep(.12, .0, abs(uRev - r)) * step(uRev, 1.05);
  vec3 col = uCol * (edge * .9 * flick + fres * 1.3 + .06) + uCore * (wave * 1.4 + fres * fres * .6);
  float rim = smoothstep(1., .96, r);
  gl_FragColor = vec4(col * front * uA * rim, 0.);
}`

// Экранная плоскость перед камерой: красная виньетка (удар по игроку), белая вспышка (крит), «перемотка»
export const OVER_FRAG = /* glsl */`
uniform float uRed, uWhite, uGhost, uTime, uAspect;
varying vec2 vUv;
${NOISE}
void main(){
  vec2 p = (vUv - .5) * 2.;
  vec2 pa = p * vec2(1., 1. / max(uAspect, .5) * 1.6);
  float e = length(p * vec2(.82, 1.));
  float edge = smoothstep(.55, 1.35, e);
  float veins = fbm(p * 3. + uTime * .3);
  float red = edge * (.75 + .5 * veins) * uRed;
  vec3 rc = vec3(.78, .19, .23);
  // перемотка: фиолетово-призрачные кольца, бегущие к центру
  float ang = atan(p.y, p.x);
  float rings = .5 + .5 * sin(e * 22. + uTime * 14. + sin(ang * 3. + uTime) * 1.5);
  float gh = uGhost * (smoothstep(.25, 1.3, e) * (.55 + .45 * rings));
  vec3 gc = vec3(.55, .45, .95);
  vec3 add = vec3(1., .94, .8) * uWhite * .22 + gc * gh * .35;
  float a = clamp(red * .5 + gh * .3, 0., .8);
  vec3 col = rc * red * .5 * 1.4 + add;
  gl_FragColor = vec4(col, a);
}`

// Надпись в сцене: canvas-текстура с проявлением слева направо
export const TEXT_FRAG = /* glsl */`
uniform sampler2D uMap;
uniform float uRev, uA;
varying vec2 vUv;
void main(){
  vec4 t = texture2D(uMap, vUv);
  float rev = smoothstep(uRev, uRev - .06, vUv.x);
  float a = t.a * rev * uA;
  gl_FragColor = vec4(t.rgb * a, a);
}`
