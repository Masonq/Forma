// Шейдеры врага: арт на плоскости, маска силуэта, дыхание, контровой свет, цветокор, растворение.
import { NOISE, OUT, OUT_SOFTFOG } from './common.js'

export const FOE_VERT = /* glsl */`
uniform float uTime, uPeriod, uPhase, uFeet, uScale;
varying vec2 vUv;
#include <fog_pars_vertex>
void main(){
  vUv = uv;
  vec3 p = position;
  float ph = uTime * 6.2831853 / uPeriod + uPhase;
  float s = sin(ph) * .5 + .5;
  float above = max(uv.y - uFeet, 0.);
  p.y += above * .012 * s;                                    // дыхание: масштаб по Y 1.0 → 1.012 от ног
  float up = smoothstep(uFeet + .3, 1., uv.y);
  p.x += up * (sin(ph + .7) * .004 + sin(uTime * .9 + uPhase) * .002);  // лёгкий сдвиг верха
  vec4 mvPosition = modelViewMatrix * vec4(p, 1.);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`

export const FOE_FRAG = /* glsl */`
uniform sampler2D uMap, uMask;
uniform float uTime, uRim, uTarget, uFlash, uDead, uDissolve, uAlpha, uTint, uFlick, uPlr;
uniform vec3 uTintCol, uRimCol, uFogCol;
uniform vec2 uChest;
varying vec2 vUv;
#include <fog_pars_fragment>
${NOISE}
void main(){
  vec2 uv = vUv;
  float topN = smoothstep(.62, 1., uv.y);
  uv.x += (vnoise(uv * 9. + vec2(0., uTime * .6)) - .5) * .004 * topN;   // ткань/огонь в верхней трети
  vec4 tex = texture2D(uMap, uv);
  float hull = texture2D(uMask, uv).r;
  float hullW = texture2D(uMask, uv, 3.).r;                 // размытая версия (мип) — для контрового света
  // овал запечённого фона гасим своей радиальной маской + маской силуэта
  float rad = smoothstep(.52, .40, length((uv - vec2(.5, .5)) * vec2(1., .92)));
  vec3 col = tex.rgb;
  float luma = dot(col, vec3(.3, .55, .15));
  float dark = 1. - smoothstep(.012, .06, luma);
  col = mix(col, uFogCol, dark * .75);                       // тёмный фон арта → цвет тумана
  float a = tex.a * rad * hull * mix(1., .6, dark * (1. - hull * hull));

  // цветокор: общий тон склепа, тёплый снизу (алтарь), фиолетовый сверху
  col *= .92;
  col = mix(col, col * vec3(.82, .74, 1.12), smoothstep(.45, 1., uv.y) * .45);
  col += col * vec3(1., .55, .25) * .55 * pow(1. - uv.y, 2.) * uFlick;
  float fall = exp(-dot(uv - uChest, uv - uChest) / .035);
  col *= mix(vec3(1.), vec3(1.25, 1.1, .92), fall * uFlick);   // тёплый блик огня алтаря на груди

  // контровой свет по краю силуэта
  float m1 = texture2D(uMask, uv + vec2(.012, 0.), 2.).r - texture2D(uMask, uv - vec2(.012, 0.), 2.).r;
  float m2 = texture2D(uMask, uv + vec2(0., .012), 2.).r - texture2D(uMask, uv - vec2(0., .012), 2.).r;
  vec2 g = vec2(m1, m2);
  vec2 nOut = -g / max(length(g), 1e-3);
  float edge = clamp((hull - hullW) * 2.6, 0., 1.) * hull;
  float dir = .45 + .55 * clamp(nOut.y * .8 + .5, 0., 1.);
  float rim = edge * dir * (.55 + .45 * smoothstep(.35, .9, uv.y));
  float rimK = uRim * (1. + .6 * uTarget) * (1. - uDead);
  vec3 rimCol = mix(uRimCol, vec3(1., .3, .22), uTarget * .55);
  col += rimCol * rim * rimK * (.45 + luma * 1.4) * (.9 + .1 * sin(uTime * 7.3 + uv.y * 6.));

  // яд/тинт
  col = mix(col, uTintCol * (luma * 1.6 + .05), uTint);
  // вспышка удара
  col += vec3(1., .96, .88) * uFlash * .6;
  // мёртвый: серый, тусклый
  col = mix(col, vec3(luma) * .4, uDead * .8);
  a *= mix(1., .35, uDead);

  // растворение (появление/смерть) с огненной кромкой
  float n = fbm(vUv * 7.) * .85 + (1. - vUv.y) * .15;
  float th = uDissolve * 1.08 - .04;
  if (n < th) discard;
  float em = smoothstep(th + .05, th, n) * step(.001, uDissolve) * step(uDissolve, .999);
  col += vec3(1., .48, .16) * em * 2.2;

  gl_FragColor = vec4(col, a * uAlpha);
  if (gl_FragColor.a < .004) discard;
  ${OUT_SOFTFOG}
}`

// Медальон игрока-соперника: круглый портрет в рамке старого золота.
export const MED_FRAG = /* glsl */`
uniform sampler2D uMap;
uniform float uTime, uTarget, uFlash, uDead, uAlpha, uTint, uDissolve, uFlick;
uniform vec3 uTintCol;
uniform vec2 uCover;
varying vec2 vUv;
#include <fog_pars_fragment>
${NOISE}
void main(){
  vec2 p = (vUv - .5) * 2.;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float aa = .012;
  // портрет
  vec2 tuv = (vUv - .5) * uCover + vec2(.5, .53);
  vec3 art = texture2D(uMap, tuv).rgb;
  float lum = dot(art, vec3(.3, .55, .15));
  art *= .9; art += art * vec3(1., .55, .25) * .35 * smoothstep(.2, -1., p.y) * uFlick;
  art = mix(art, art * vec3(.8, .72, 1.1), smoothstep(0., 1., p.y) * .4);
  float inner = smoothstep(.74 + aa, .74 - aa, r);
  art *= mix(.35, 1., smoothstep(.74, .45, r));                // внутренняя тень у края
  // рамка: золото с фаской
  float band = smoothstep(.73, .75, r) * smoothstep(.97, .95, r);
  float t = (r - .74) / .23;
  float bev = cos((t - .5) * 3.14159);
  vec2 nrm = normalize(p + 1e-4);
  float lightTop = dot(nrm, normalize(vec2(-.3, .9))) * (t < .5 ? -1. : 1.);
  vec3 gold = mix(vec3(.36, .22, .08), vec3(.95, .75, .4), clamp(.5 + .5 * lightTop * (1. - bev * .3) + .25 * bev, 0., 1.));
  gold *= .7 + .3 * vnoise(vec2(ang * 9., r * 30.));
  // руны-насечки на рамке
  float ticks = step(.82, fract(ang * 24. / 6.2831853)) * smoothstep(.83, .84, r) * smoothstep(.89, .88, r);
  gold = mix(gold, vec3(.2, .1, .04), ticks * .7);
  float lip = smoothstep(.955, .945, r) * smoothstep(.93, .945, r) + smoothstep(.735, .745, r) * smoothstep(.76, .75, r);
  gold += vec3(1., .85, .55) * lip * .35;
  vec3 col = art * inner + gold * band;
  float a = max(inner, band);
  // свечение цели снаружи рамки
  float halo = smoothstep(1., .96, r) * smoothstep(.9, .97, r);
  col += vec3(1., .28, .2) * halo * uTarget * (.8 + .2 * sin(uTime * 4.));
  float outer = smoothstep(1., .97, r);
  a = max(a, outer * uTarget * .0);
  col = mix(col, uTintCol * (lum * 1.6 + .05), uTint * inner);
  col += vec3(1., .96, .88) * uFlash * .6 * a;
  col = mix(col, vec3(dot(col, vec3(.3, .55, .15))) * .4, uDead * .8);
  a *= mix(1., .35, uDead);
  float n = fbm(vUv * 7.);
  float th = uDissolve * 1.08 - .04;
  if (n < th) discard;
  col += vec3(1., .48, .16) * smoothstep(th + .05, th, n) * step(.001, uDissolve) * step(uDissolve, .999) * 2.2;
  gl_FragColor = vec4(col, a * uAlpha);
  if (gl_FragColor.a < .004) discard;
  ${OUT_SOFTFOG}
}`

// Пятно-тень на полу
export const SHADOW_FRAG = /* glsl */`
uniform float uAlpha;
varying vec2 vUv;
void main(){
  float r = length((vUv - .5) * 2.);
  float a = pow(smoothstep(1., 0., r), 1.6) * uAlpha;
  gl_FragColor = vec4(0., 0., 0., a);
}`

// Дымка у ног: шумовые полосы, обычное смешивание
export const MIST_FRAG = /* glsl */`
uniform float uTime, uAlpha, uSeed;
uniform vec3 uCol;
varying vec2 vUv;
#include <fog_pars_fragment>
${NOISE}
void main(){
  vec2 uv = vUv;
  float n = fbm(vec2(uv.x * 3. + uTime * .05 + uSeed, uv.y * 2.2 - uTime * .03));
  float n2 = fbm(vec2(uv.x * 6. - uTime * .07 + uSeed * 2., uv.y * 4.));
  float edgeX = smoothstep(0., .25, uv.x) * smoothstep(1., .75, uv.x);
  float edgeY = smoothstep(0., .25, uv.y) * smoothstep(1., .35, uv.y);
  float a = edgeX * edgeY * smoothstep(.25, .75, n * .7 + n2 * .45) * uAlpha;
  gl_FragColor = vec4(uCol * (.8 + .4 * n2), a);
  ${OUT}
}`

// Кольцо рун на полу под целью
export const TARGET_FRAG = /* glsl */`
uniform float uTime, uAlpha;
varying vec2 vUv;
${NOISE}
void main(){
  vec2 p = (vUv - .5) * 2.;
  float r = length(p);
  float ang = atan(p.y, p.x) + uTime * .15;
  float w = .018;
  float ring1 = smoothstep(w, 0., abs(r - .9));
  float ring2 = smoothstep(w * .8, 0., abs(r - .72));
  float seg = fract(ang * 18. / 6.2831853);
  float glyph = step(.15, seg) * step(seg, .75) * smoothstep(.75, .77, r) * smoothstep(.87, .85, r);
  float gl2 = step(.5, hash12(vec2(floor(ang * 18. / 6.2831853), floor(r * 40.))));
  glyph *= .35 + .65 * gl2;
  float glow = smoothstep(.95, .2, r) * .22;
  vec3 gold = vec3(.89, .7, .36);
  vec3 col = gold * (ring1 + ring2 * .8 + glyph * .7) * 1.6 + vec3(1., .25, .18) * glow;
  float a = clamp(ring1 + ring2 + glyph + glow, 0., 1.);
  float pulse = .8 + .2 * sin(uTime * 2.2);
  gl_FragColor = vec4(col * pulse * uAlpha, 0.);   // аддитивно (premultiplied)
}`
