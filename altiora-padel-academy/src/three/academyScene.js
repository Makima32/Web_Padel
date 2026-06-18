/**
 * Academy hero animation — a tennis/padel ball drops & bounces, then bursts
 * into particles that form the clean word "Academy".
 *
 * Built with Three.js WebGPU + TSL. Phase 1 is a real textured sphere mesh
 * (so it reads as a ball). Phase 2 swaps to a dense PointsNodeMaterial cloud
 * whose positionNode interpolates each particle to its sampled text target.
 * WebGPURenderer auto-falls back to WebGL2 when WebGPU is unavailable.
 */

import * as THREE from 'three/webgpu'
import {
  attribute, uniform, float, vec3, color, mix, smoothstep, sin, time, texture,
} from 'three/tsl'

const WORLD_H = 2.0 // world-units height of the wordmark
const R_BALL = 0.34 // tennis-ball radius (world units) — a bit bigger
const MAX_PARTICLES = 16000

function easeOutBounce(x) {
  const n1 = 7.5625
  const d1 = 2.75
  if (x < 1 / d1) return n1 * x * x
  if (x < 2 / d1) return n1 * (x -= 1.5 / d1) * x + 0.75
  if (x < 2.5 / d1) return n1 * (x -= 2.25 / d1) * x + 0.9375
  return n1 * (x -= 2.625 / d1) * x + 0.984375
}

// Procedural tennis-ball texture: neon-yellow felt + white curved seam.
function makeTennisTexture() {
  const w = 512
  const h = 256
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  const ctx = c.getContext('2d')

  // felt
  const grad = ctx.createLinearGradient(0, 0, 0, h)
  grad.addColorStop(0, '#d6f23f')
  grad.addColorStop(1, '#bfe21f')
  ctx.fillStyle = grad
  ctx.fillRect(0, 0, w, h)

  // two interlocking seam curves
  ctx.strokeStyle = '#ffffff'
  ctx.lineWidth = h * 0.05
  ctx.lineCap = 'round'
  const amp = h * 0.26
  for (const phase of [0, Math.PI]) {
    ctx.beginPath()
    for (let x = 0; x <= w; x += 4) {
      const y = h / 2 + Math.sin((x / w) * Math.PI * 2 + phase) * amp
      x === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)
    }
    ctx.stroke()
  }

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = 4
  return tex
}

async function sampleWord(text) {
  if (document.fonts && document.fonts.load) {
    try {
      await document.fonts.load('700 180px Poppins')
      await document.fonts.ready
    } catch {
      /* font may already be available */
    }
  }

  const FS = 180
  const pad = 24
  const c = document.createElement('canvas')
  const ctx = c.getContext('2d')
  const font = `700 ${FS}px Poppins, system-ui, sans-serif`

  ctx.font = font
  const metrics = ctx.measureText(text)
  const w = Math.ceil(metrics.width) + pad * 2
  const h = Math.ceil(FS * 1.4)
  c.width = w
  c.height = h

  ctx.font = font
  ctx.fillStyle = '#fff'
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.fillText(text, pad, h / 2)

  const data = ctx.getImageData(0, 0, w, h).data
  const pts = []
  const step = 2 // denser sampling -> cleaner letters
  for (let py = 0; py < h; py += step) {
    for (let px = 0; px < w; px += step) {
      if (data[(py * w + px) * 4 + 3] > 128) pts.push(px, py)
    }
  }

  let count = pts.length / 2
  let stride = 1
  if (count > MAX_PARTICLES) stride = count / MAX_PARTICLES

  const scale = WORLD_H / h
  const worldWidth = w * scale

  const chosen = []
  for (let i = 0; i < count; i += stride) {
    const idx = Math.floor(i) * 2
    chosen.push(pts[idx], pts[idx + 1])
  }
  const N = chosen.length / 2

  const target = new Float32Array(N * 3)
  for (let i = 0; i < N; i++) {
    const px = chosen[i * 2]
    const py = chosen[i * 2 + 1]
    target[i * 3] = (px - w / 2) * scale + (Math.random() - 0.5) * 0.003
    target[i * 3 + 1] = -(py - h / 2) * scale + (Math.random() - 0.5) * 0.003
    target[i * 3 + 2] = (Math.random() - 0.5) * 0.02
  }

  return { target, N, worldWidth, worldHeight: WORLD_H }
}

export async function createAcademyScene(container, { text = 'Academy' } = {}) {
  const { target, N, worldWidth, worldHeight } = await sampleWord(text)

  // particle start positions: inside the ball's volume (burst origin)
  const sphere = new Float32Array(N * 3)
  const rand = new Float32Array(N)
  for (let i = 0; i < N; i++) {
    const theta = Math.random() * Math.PI * 2
    const phi = Math.acos(2 * Math.random() - 1)
    const r = R_BALL * 0.9 * Math.cbrt(Math.random())
    sphere[i * 3] = r * Math.sin(phi) * Math.cos(theta)
    sphere[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
    sphere[i * 3 + 2] = r * Math.cos(phi)
    rand[i] = Math.random()
  }

  // scene / camera
  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  camera.position.set(0, 0, 5)
  camera.lookAt(0, 0, 0)

  // --- the tennis ball (phase 1) ---
  const ballTex = makeTennisTexture()
  const ballMat = new THREE.MeshBasicNodeMaterial()
  ballMat.colorNode = texture(ballTex)
  const ball = new THREE.Mesh(new THREE.SphereGeometry(R_BALL, 48, 32), ballMat)
  scene.add(ball)

  // --- the particle word (phase 2) ---
  const geometry = new THREE.BufferGeometry()
  geometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3))
  geometry.setAttribute('aSphere', new THREE.BufferAttribute(sphere, 3))
  geometry.setAttribute('aTarget', new THREE.BufferAttribute(target, 3))
  geometry.setAttribute('aRand', new THREE.BufferAttribute(rand, 1))

  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const uMorph = uniform(0)
  const uOpacity = uniform(0)
  const uSize = uniform(2.6 * dpr)

  const aSphere = attribute('aSphere', 'vec3')
  const aTarget = attribute('aTarget', 'vec3')
  const aRand = attribute('aRand', 'float')

  const localMorph = smoothstep(
    0.0,
    1.0,
    uMorph.sub(aRand.mul(0.3)).div(0.7).clamp(0.0, 1.0),
  )
  const morphed = mix(aSphere, aTarget, localMorph)
  const bob = sin(time.mul(1.4).add(aRand.mul(6.2832))).mul(0.005).mul(uMorph)
  const finalPos = vec3(morphed.x, morphed.y.add(bob), morphed.z)

  const material = new THREE.PointsNodeMaterial()
  material.positionNode = finalPos
  material.colorNode = color(0xccff00) // flat, clean neon green
  material.opacityNode = uOpacity
  material.sizeNode = uSize
  material.transparent = true
  material.depthWrite = false
  material.depthTest = false

  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)

  // renderer (WebGPU w/ automatic WebGL2 fallback)
  const renderer = new THREE.WebGPURenderer({ antialias: true, alpha: true })
  renderer.setClearColor(0x000000, 0)

  const canvas = renderer.domElement
  canvas.style.position = 'absolute'
  canvas.style.inset = '0'
  canvas.style.width = '100%'
  canvas.style.height = '100%'
  canvas.style.pointerEvents = 'none'

  let dropHeight = 1
  function resize() {
    const w = container.clientWidth || 600
    const h = container.clientHeight || 140
    renderer.setPixelRatio(dpr)
    renderer.setSize(w, h, false)
    const margin = 1.16
    let viewW = worldWidth * margin
    let viewH = worldHeight * margin
    const aspect = w / h
    if (viewW / viewH < aspect) viewW = viewH * aspect
    else viewH = viewW / aspect
    camera.left = -viewW / 2
    camera.right = viewW / 2
    camera.top = viewH / 2
    camera.bottom = -viewH / 2
    camera.updateProjectionMatrix()
    dropHeight = viewH * 0.42
  }
  resize()

  await renderer.init()
  container.appendChild(canvas)

  const clock = new THREE.Clock()
  const BOUNCE_END = 1.5
  const MORPH_START = 1.62
  const MORPH_DUR = 1.6

  function animate() {
    const t = clock.getElapsedTime()

    if (t < BOUNCE_END) {
      // phase 1: bouncing ball
      ball.visible = true
      const p = Math.min(1, t / 1.3)
      ball.position.y = dropHeight * (1 - easeOutBounce(p))
      ball.rotation.z -= 0.05
      ball.rotation.x += 0.015
      const pop = t > 1.32 ? 1 + ((t - 1.32) / 0.18) * 0.3 : 1
      ball.scale.setScalar(pop)
      uOpacity.value = 0
    } else {
      // phase 2: burst -> form word
      ball.visible = false
      uOpacity.value = Math.min(1, (t - BOUNCE_END) / 0.18)
      if (t >= MORPH_START) {
        const p = Math.min(1, (t - MORPH_START) / MORPH_DUR)
        uMorph.value = 0.5 - 0.5 * Math.cos(Math.PI * p) // easeInOut
      }
    }
    renderer.render(scene, camera)
  }
  renderer.setAnimationLoop(animate)

  const ro = new ResizeObserver(resize)
  ro.observe(container)

  return () => {
    ro.disconnect()
    renderer.setAnimationLoop(null)
    geometry.dispose()
    material.dispose()
    ball.geometry.dispose()
    ballMat.dispose()
    ballTex.dispose()
    renderer.dispose()
    if (canvas.parentNode) canvas.parentNode.removeChild(canvas)
  }
}
