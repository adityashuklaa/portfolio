import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { scroll, mouse } from '../scroll.js'

const COUNT = 11000
const CAM_Z = 9 // approx camera distance reference
const Z_NEAR = 8 // wrap point just in front of origin
const Z_FAR = -40
const DEPTH = Z_NEAR - Z_FAR
const HALF_TAN = Math.tan((62 * Math.PI) / 180 / 2) // matches camera fov 62
const MARGIN = 1.25 // overfill the screen edges

// Full-screen "warp through space" dust. Each particle is placed to fill the
// camera frustum at its current depth, so coverage is uniform across the whole
// viewport. Particles stream toward the camera and wrap back to the far plane.
export default function Dust() {
  const ref = useRef()
  const geoRef = useRef()
  const { size } = useThree()

  const { positions, colors, sizes } = useMemo(() => {
    const positions = new Float32Array(COUNT * 3)
    const colors = new Float32Array(COUNT * 3)
    const sizes = new Float32Array(COUNT)
    const aspect = (size.width || window.innerWidth) / (size.height || window.innerHeight)
    const palette = [
      new THREE.Color('#ffffff'),
      new THREE.Color('#9ad8ff'),
      new THREE.Color('#c9a9ff'),
      new THREE.Color('#ff9ad1'),
    ]
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      const z = Z_FAR + Math.random() * DEPTH
      const hH = HALF_TAN * (CAM_Z - z) * MARGIN
      const hW = hH * aspect
      positions[i3] = (Math.random() - 0.5) * 2 * hW
      positions[i3 + 1] = (Math.random() - 0.5) * 2 * hH
      positions[i3 + 2] = z
      const c = palette[Math.random() < 0.72 ? 0 : 1 + Math.floor(Math.random() * 3)]
      colors[i3] = c.r
      colors[i3 + 1] = c.g
      colors[i3 + 2] = c.b
      sizes[i] = Math.random() * 1.7 + 0.3
    }
    return { positions, colors, sizes }
  }, [size.width, size.height])

  const uniforms = useMemo(
    () => ({ uSize: { value: 16 * (Math.min(window.devicePixelRatio, 2) || 1) } }),
    []
  )

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05)
    const speed = 2.4 + scroll.value * 6 // faster as you scroll
    const aspect = state.size.width / state.size.height
    const pos = positions
    for (let i = 0; i < COUNT; i++) {
      const i3 = i * 3
      pos[i3 + 2] += speed * d
      if (pos[i3 + 2] > Z_NEAR) {
        // respawn at the far plane, spread to fill the frustum there
        const z = Z_FAR + (pos[i3 + 2] - Z_NEAR)
        const hH = HALF_TAN * (CAM_Z - z) * MARGIN
        const hW = hH * aspect
        pos[i3] = (Math.random() - 0.5) * 2 * hW
        pos[i3 + 1] = (Math.random() - 0.5) * 2 * hH
        pos[i3 + 2] = z
      }
    }
    if (geoRef.current) geoRef.current.attributes.position.needsUpdate = true
    if (ref.current) {
      ref.current.position.x += (mouse.x * 1.2 - ref.current.position.x) * 0.04
      ref.current.position.y += (mouse.y * 0.8 - ref.current.position.y) * 0.04
    }
  })

  return (
    <points ref={ref}>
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
          uniform float uSize;
          attribute float aScale;
          attribute vec3 aColor;
          varying vec3 vColor;
          varying float vFade;
          void main() {
            vec4 mv = modelViewMatrix * vec4(position, 1.0);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = uSize * aScale * (1.0 / -mv.z);
            // fade in from the far plane, fade out as it passes the camera
            vFade = smoothstep(-40.0, -24.0, position.z) * (1.0 - smoothstep(1.0, 8.0, position.z));
            vColor = aColor;
          }
        `}
        fragmentShader={/* glsl */ `
          varying vec3 vColor;
          varying float vFade;
          void main() {
            float dd = distance(gl_PointCoord, vec2(0.5));
            float strength = 0.05 / dd - 0.1;
            strength = clamp(strength, 0.0, 1.0) * vFade;
            gl_FragColor = vec4(vColor * strength, strength);
          }
        `}
      />
    </points>
  )
}
