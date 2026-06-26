import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { scroll, mouse } from '../scroll.js'

const COUNT = 16000
const PI2 = Math.PI * 2

// ---- shape generators: each fills a Float32Array(COUNT*3) ----
function galaxy() {
  const a = new Float32Array(COUNT * 3)
  const R = 4.4, branches = 4, spin = 1.1
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3
    const r = Math.random() * R
    const branch = ((i % branches) / branches) * PI2
    const sp = r * spin
    const rp = () => Math.pow(Math.random(), 3) * (Math.random() < 0.5 ? 1 : -1) * 0.55
    a[i3] = Math.cos(branch + sp) * r + rp()
    a[i3 + 1] = rp() * 0.7
    a[i3 + 2] = Math.sin(branch + sp) * r + rp()
  }
  return a
}

function sphere() {
  const a = new Float32Array(COUNT * 3)
  const r = 2.9, golden = Math.PI * (1 + Math.sqrt(5))
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3
    const phi = Math.acos(1 - (2 * (i + 0.5)) / COUNT)
    const theta = golden * i
    a[i3] = r * Math.sin(phi) * Math.cos(theta)
    a[i3 + 1] = r * Math.cos(phi)
    a[i3 + 2] = r * Math.sin(phi) * Math.sin(theta)
  }
  return a
}

function wave() {
  const a = new Float32Array(COUNT * 3)
  const side = Math.ceil(Math.sqrt(COUNT))
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3
    const gx = i % side
    const gz = Math.floor(i / side)
    const x = (gx / side - 0.5) * 10
    const z = (gz / side - 0.5) * 10
    a[i3] = x
    a[i3 + 1] = Math.sin(x * 1.1) * Math.cos(z * 1.1) * 1.1
    a[i3 + 2] = z
  }
  return a
}

function helix() {
  const a = new Float32Array(COUNT * 3)
  const turns = 6, r = 1.8
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3
    const t = i / COUNT
    const ang = t * turns * PI2
    const strand = i % 2 ? Math.PI : 0
    // 30% of points form the "rungs" between strands
    if (i % 7 === 0) {
      const k = (i % 2) ? 1 : -1
      a[i3] = Math.cos(ang) * r * (Math.random() * k)
      a[i3 + 1] = (t - 0.5) * 9
      a[i3 + 2] = Math.sin(ang) * r * (Math.random() * k)
    } else {
      a[i3] = Math.cos(ang + strand) * r
      a[i3 + 1] = (t - 0.5) * 9
      a[i3 + 2] = Math.sin(ang + strand) * r
    }
  }
  return a
}

function torus() {
  const a = new Float32Array(COUNT * 3)
  const R = 2.7, r = 1.0
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3
    const u = Math.random() * PI2
    const v = Math.random() * PI2
    a[i3] = (R + r * Math.cos(v)) * Math.cos(u)
    a[i3 + 1] = r * Math.sin(v)
    a[i3 + 2] = (R + r * Math.cos(v)) * Math.sin(u)
  }
  return a
}

function supernova() {
  const a = new Float32Array(COUNT * 3)
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3
    // random point on sphere, varied radius -> bursting shell
    const u = Math.random() * 2 - 1
    const t = Math.random() * PI2
    const s = Math.sqrt(1 - u * u)
    const rad = 2.2 + Math.pow(Math.random(), 2) * 3.8
    a[i3] = Math.cos(t) * s * rad
    a[i3 + 1] = u * rad
    a[i3 + 2] = Math.sin(t) * s * rad
  }
  return a
}

function colorFill(cA, cB) {
  const a = new Float32Array(COUNT * 3)
  const A = new THREE.Color(cA)
  const B = new THREE.Color(cB)
  const tmp = new THREE.Color()
  for (let i = 0; i < COUNT; i++) {
    const i3 = i * 3
    tmp.copy(A).lerp(B, i / COUNT)
    a[i3] = tmp.r
    a[i3 + 1] = tmp.g
    a[i3 + 2] = tmp.b
  }
  return a
}

const smooth = (x) => x * x * (3 - 2 * x)

export default function ShapeField() {
  const ref = useRef()
  const geoRef = useRef()

  const { shapes, colorSets, positions, colors } = useMemo(() => {
    const shapes = [galaxy(), sphere(), wave(), helix(), torus(), supernova()]
    const colorSets = [
      colorFill('#ff5ca8', '#34e3ff'), // galaxy
      colorFill('#7b5cff', '#34e3ff'), // sphere
      colorFill('#34e3ff', '#9d7bff'), // wave
      colorFill('#ff5ca8', '#7b5cff'), // helix
      colorFill('#ffd166', '#ff5ca8'), // torus
      colorFill('#34e3ff', '#ff5ca8'), // supernova
    ]
    return {
      shapes,
      colorSets,
      positions: Float32Array.from(shapes[0]),
      colors: Float32Array.from(colorSets[0]),
    }
  }, [])

  const sizes = useMemo(() => {
    const s = new Float32Array(COUNT)
    for (let i = 0; i < COUNT; i++) s[i] = Math.random() * 1.3 + 0.4
    return s
  }, [])

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 22 * (Math.min(window.devicePixelRatio, 2) || 1) } }),
    []
  )

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime
    if (ref.current) {
      ref.current.material.uniforms.uTime.value = t
      ref.current.rotation.y = t * 0.05 + scroll.value * Math.PI * 0.35
      ref.current.rotation.x = 0.3 + Math.sin(t * 0.2) * 0.05
    }

    const segCount = shapes.length - 1
    let f = scroll.value * segCount
    let idx = Math.floor(f)
    if (idx > segCount - 1) idx = segCount - 1
    if (idx < 0) idx = 0
    const lf = smooth(Math.min(1, Math.max(0, f - idx)))

    const a = shapes[idx], b = shapes[idx + 1]
    const ca = colorSets[idx], cb = colorSets[idx + 1]

    // cursor position in field-local space (approx, ignoring rotation for a soft effect)
    const mx = mouse.x * 5
    const my = mouse.y * 5
    const RAD = 1.6, RAD2 = RAD * RAD

    const pos = positions
    const col = colors
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      let px = a[i3] + (b[i3] - a[i3]) * lf
      let py = a[i3 + 1] + (b[i3 + 1] - a[i3 + 1]) * lf
      const pz = a[i3 + 2] + (b[i3 + 2] - a[i3 + 2]) * lf

      // cursor repulsion in screen-ish plane
      const dx = px - mx
      const dy = py - my
      const d2 = dx * dx + dy * dy
      if (d2 < RAD2) {
        const d = Math.sqrt(d2) || 0.0001
        const force = ((RAD - d) / RAD) * 1.4
        px += (dx / d) * force
        py += (dy / d) * force
      }

      pos[i3] = px
      pos[i3 + 1] = py
      pos[i3 + 2] = pz

      col[i3] = ca[i3] + (cb[i3] - ca[i3]) * lf
      col[i3 + 1] = ca[i3 + 1] + (cb[i3 + 1] - ca[i3 + 1]) * lf
      col[i3 + 2] = ca[i3 + 2] + (cb[i3 + 2] - ca[i3 + 2]) * lf
    }
    if (geoRef.current) {
      geoRef.current.attributes.position.needsUpdate = true
      geoRef.current.attributes.aColor.needsUpdate = true
    }
  })

  return (
    <points ref={ref} rotation={[0.3, 0, 0]}>
      <bufferGeometry ref={geoRef}>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[sizes, 1]} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        transparent
        vertexShader={/* glsl */ `
          uniform float uTime;
          uniform float uSize;
          attribute float aScale;
          attribute vec3 aColor;
          varying vec3 vColor;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            float tw = 0.7 + 0.3 * sin(uTime * 2.0 + position.x * 4.0 + position.y * 2.0);
            gl_PointSize = uSize * aScale * tw * (1.0 / -mv.z);
            vColor = aColor;
          }
        `}
        fragmentShader={/* glsl */ `
          varying vec3 vColor;
          void main() {
            float d = distance(gl_PointCoord, vec2(0.5));
            float strength = 0.05 / d - 0.1;
            strength = clamp(strength, 0.0, 1.0);
            gl_FragColor = vec4(vColor * strength, strength);
          }
        `}
      />
    </points>
  )
}
