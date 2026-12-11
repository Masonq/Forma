// Post-processing: bloom on fire, runes and sparks; vignette and film grain; ACES + sRGB in the output pass.
// Low quality renders straight to the screen (the stage adds a CSS vignette instead).
import * as THREE from 'three'
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js'
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js'
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js'
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js'
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js'

const VignetteGrain = {
  uniforms: { tDiffuse: { value: null }, uOffset: { value: .95 }, uDark: { value: 1.25 }, uColor: { value: new THREE.Color('#07050a') }, uGrain: { value: .035 }, uT: { value: 0 }, uAspect: { value: 16 / 9 }, uHurt: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float uOffset, uDark, uGrain, uT, uAspect, uHurt; uniform vec3 uColor; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = (vUv - .5) * vec2(uOffset);
      float v = clamp(dot(d, d) * uDark * 1.6, 0.0, 1.0);
      c.rgb = mix(c.rgb, uColor, v * v * (3.0 - 2.0 * v));
      c.rgb = mix(c.rgb, vec3(.78, .19, .23) * .5, uHurt * smoothstep(.15, .55, length((vUv - .5) * vec2(uAspect, 1.0)) / uAspect * 1.4));
      float g = h(vUv * vec2(1931.0, 1171.0) + fract(uT * 13.7)) - .5;
      c.rgb += g * uGrain * (.35 + c.rgb);
      gl_FragColor = c;
    }`,
}

export function createPost(renderer, scene, camera, { quality = 'high' } = {}) {
  let q = quality, composer = null, bloom = null, vig = null, out = null, w = 1, h = 1
  let pulse = 0
  function build() {
    composer?.dispose(); composer = null
    if (q === 'low') return
    const rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: q === 'high' ? 4 : 0 })
    composer = new EffectComposer(renderer, rt)
    composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h)
    composer.addPass(new RenderPass(scene, camera))
    bloom = new UnrealBloomPass(new THREE.Vector2(w / 2, h / 2), .55, .45, .82)
    composer.addPass(bloom)
    vig = new ShaderPass(VignetteGrain); vig.uniforms.uGrain.value = q === 'high' ? .035 : .025
    composer.addPass(vig)
    out = new OutputPass(); composer.addPass(out)
  }
  build()
  return {
    get enabled() { return !!composer },
    setSize(W, H) {
      w = Math.max(1, W); h = Math.max(1, H)
      if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); bloom.resolution.set(w / 2, h / 2); vig.uniforms.uAspect.value = w / h }
    },
    setQuality(nq) { if (nq === q) return; q = nq; build(); if (composer) this.setSize(w, h) },
    hurt(k = 1) { pulse = Math.max(pulse, k) },
    render(dt, t) {
      pulse = Math.max(0, pulse - dt / .45)
      if (composer) { vig.uniforms.uT.value = t; vig.uniforms.uHurt.value = pulse * .7; composer.render(dt) }
      else renderer.render(scene, camera)
    },
    dispose() { composer?.dispose(); composer = null },
  }
}
