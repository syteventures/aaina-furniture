/**
 * The home hero in 3D: a showroom hall at night. The owner's photos stand in frames down
 * both sides on a glossy floor (each with its reflection and a pool of warm light), with
 * strip lights overhead. Scrolling walks you down the hall; the pointer turns your head a
 * little; pointing at a photo swings it towards you, and clicking opens its collection.
 * Loaded only after the page is up; the still photo underneath is what shows until then.
 */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Fog, Color, PlaneGeometry, MeshBasicMaterial, Mesh,
  TextureLoader, SRGBColorSpace, Group, Raycaster, Vector2, CanvasTexture, AdditiveBlending, DoubleSide,
} from 'three'

const FLOOR = -1.25
const CEIL = 2.5

function lightPool() {
  const c = document.createElement('canvas')
  c.width = c.height = 128
  const g = c.getContext('2d')
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64)
  r.addColorStop(0, 'rgba(232,196,130,0.5)')
  r.addColorStop(1, 'rgba(232,196,130,0)')
  g.fillStyle = r
  g.fillRect(0, 0, 128, 128)
  return new CanvasTexture(c)
}

export function createShowroom(canvas, items, { onFocus, onPick } = {}) {
  const small = window.matchMedia('(max-width: 767px)').matches
  const renderer = new WebGLRenderer({ canvas, antialias: !small, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.75))
  const bg = new Color('#121110')
  const scene = new Scene()
  scene.background = bg
  scene.fog = new Fog(bg, 3, small ? 15 : 21)
  const camera = new PerspectiveCamera(small ? 62 : 46, 1, 0.1, 60)

  const SP = small ? 3.4 : 3 // distance between photos along the hall
  const X = small ? 0.95 : 2.05 // how far from the middle they stand
  const TURN = small ? 0.32 : 0.5 // how much they face you
  const plane = new PlaneGeometry(1, 1)
  const loader = new TextureLoader()
  const pool = lightPool()
  const panels = []
  let resolveReady
  const ready = new Promise((r) => { resolveReady = r })

  items.forEach((it, i) => {
    const side = i % 2 ? 1 : -1
    let h = small ? 1.9 : 2.2
    let w = h * it.ar
    const maxW = small ? 1.9 : 3.1
    if (w > maxW) { w = maxW; h = w / it.ar }
    const y = FLOOR + 0.12 + h / 2
    const z = -i * SP - 2
    const g = new Group()
    g.position.set(side * X, 0, z)
    g.rotation.y = -side * TURN

    const frame = new Mesh(plane, new MeshBasicMaterial({ color: '#2d2925' }))
    frame.scale.set(w + 0.1, h + 0.1, 1)
    frame.position.set(0, y, -0.02)
    const mat = new MeshBasicMaterial({ color: '#2d2925' })
    const photo = new Mesh(plane, mat)
    photo.scale.set(w, h, 1)
    photo.position.y = y
    photo.userData.i = i
    const rmat = new MeshBasicMaterial({ color: '#2d2925', transparent: true, opacity: 0.15, side: DoubleSide, depthWrite: false })
    const refl = new Mesh(plane, rmat)
    refl.scale.set(w, -h, 1)
    refl.position.y = 2 * FLOOR - y
    const light = new Mesh(plane, new MeshBasicMaterial({ map: pool, transparent: true, blending: AdditiveBlending, depthWrite: false }))
    light.rotation.x = -Math.PI / 2
    light.scale.set(w * 1.7, 2, 1)
    light.position.set(0, FLOOR + 0.005, 0.7)
    g.add(frame, photo, refl, light)
    scene.add(g)

    loader.load(it.src, (t) => {
      t.colorSpace = SRGBColorSpace
      t.anisotropy = 4
      mat.map = rmat.map = t
      mat.color.set('#ffffff')
      rmat.color.set('#ffffff')
      mat.needsUpdate = rmat.needsUpdate = true
      if (i === 0) resolveReady()
    })
    panels.push({ g, photo, x: side * X, r: -side * TURN, z, k: 0 })
  })

  // Strip lights overhead, and their reflections in the floor.
  const strip = new MeshBasicMaterial({ color: '#f1dfbd' })
  const stripRefl = new MeshBasicMaterial({ color: '#f1dfbd', transparent: true, opacity: 0.1, depthWrite: false })
  for (let i = 0; i < items.length + 3; i++) {
    const z = -i * SP - 0.5
    const a = new Mesh(plane, strip)
    a.rotation.x = Math.PI / 2
    a.scale.set(small ? 1.1 : 2.2, 0.05, 1)
    a.position.set(0, CEIL, z)
    const b = new Mesh(plane, stripRefl)
    b.rotation.x = -Math.PI / 2
    b.scale.copy(a.scale)
    b.position.set(0, 2 * FLOOR - CEIL, z)
    scene.add(a, b)
  }

  const FIRST = 3.2
  const END = -(items.length - 1) * SP + 0.6
  let progress = 0
  let zCam = FIRST + 7 // starts further back and glides in
  let mx = 0, my = 0, sx = 0, sy = 0
  let hover = -1, focus = -1, aim = false

  const ray = new Raycaster()
  const ndc = new Vector2()
  const photos = panels.map((p) => p.photo)
  const pick = () => {
    ray.setFromCamera(ndc, camera)
    const hit = ray.intersectObjects(photos)[0]
    return hit ? hit.object.userData.i : -1
  }
  const move = (e) => {
    const b = canvas.getBoundingClientRect()
    mx = ((e.clientX - b.left) / b.width) * 2 - 1
    my = -(((e.clientY - b.top) / b.height) * 2 - 1)
    ndc.set(mx, my)
    aim = true
  }
  const click = (e) => {
    move(e)
    const i = pick()
    if (i >= 0) onPick?.(i)
  }
  window.addEventListener('pointermove', move, { passive: true })
  canvas.addEventListener('click', click)

  let W = 1, H = 1
  const resize = () => {
    W = canvas.clientWidth || 1
    H = canvas.clientHeight || 1
    renderer.setSize(W, H, false)
    camera.aspect = W / H
    camera.updateProjectionMatrix()
  }
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  resize()

  let visible = true
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
  io.observe(canvas)

  let last = performance.now()
  const frame = (now) => {
    const dt = Math.min((now - last) / 1000, 0.05)
    last = now
    if (!visible || document.hidden) return
    const ease = 1 - Math.pow(0.02, dt) // the same glide at any frame rate
    const target = FIRST + (END - FIRST) * progress
    zCam += (target - zCam) * ease
    sx += (mx - sx) * ease
    sy += (my - sy) * ease
    camera.position.set(sx * 0.35, 0.15 + sy * 0.12 + Math.sin(now / 1600) * 0.02, zCam)
    camera.rotation.set(sy * 0.04, -sx * 0.1, 0)

    if (aim && !small) {
      const h = pick()
      if (h !== hover) { hover = h; canvas.style.cursor = h >= 0 ? 'pointer' : '' }
      aim = false
    }
    let best = -1, bestD = 1e9
    panels.forEach((p, i) => {
      p.k += ((i === hover ? 1 : 0) - p.k) * ease * 1.4
      p.g.position.x = p.x * (1 - 0.22 * p.k)
      p.g.position.z = p.z + 0.5 * p.k
      p.g.rotation.y = p.r * (1 - 0.75 * p.k)
      const d = Math.abs(p.z - (zCam - (small ? 3 : 3.6)))
      if (d < bestD) { bestD = d; best = i }
    })
    if (best !== focus) { focus = best; onFocus?.(best) }
    renderer.render(scene, camera)
  }
  renderer.setAnimationLoop(frame)

  return {
    ready,
    setProgress(v) { progress = Math.min(Math.max(v, 0), 1) },
    destroy() {
      renderer.setAnimationLoop(null)
      ro.disconnect()
      io.disconnect()
      window.removeEventListener('pointermove', move)
      canvas.removeEventListener('click', click)
      scene.traverse((o) => { o.material?.map?.dispose(); o.material?.dispose() })
      plane.dispose()
      pool.dispose()
      renderer.dispose()
    },
  }
}
