import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Stars } from '@react-three/drei'
import { EffectComposer, Bloom, Vignette, ChromaticAberration } from '@react-three/postprocessing'
import { BlendFunction } from 'postprocessing'
import { useMemo } from 'react'
import * as THREE from 'three'
import ShapeField from './ShapeField.jsx'
import Dust from './Dust.jsx'
import { scroll, mouse } from '../scroll.js'

// per-section background tints (one per shape segment boundary)
const BG = ['#04030a', '#05021a', '#021016', '#0c0418', '#140a04', '#04030a'].map(
  (c) => new THREE.Color(c)
)

const smooth = (x) => x * x * (3 - 2 * x)

function Rig() {
  const { camera, scene } = useThree()
  const bg = useMemo(() => new THREE.Color(BG[0]), [])

  useFrame(() => {
    // smooth the shared scroll value once per frame (Rig is first in the tree)
    scroll.value += (scroll.target - scroll.value) * 0.06

    const sp = scroll.value
    const seg = BG.length - 1
    let idx = Math.floor(sp * seg)
    if (idx > seg - 1) idx = seg - 1
    if (idx < 0) idx = 0
    const lf = smooth(Math.min(1, Math.max(0, sp * seg - idx)))
    bg.copy(BG[idx]).lerp(BG[idx + 1], lf)
    scene.background = bg
    if (scene.fog) scene.fog.color.copy(bg)

    // camera: mouse parallax + gentle dolly as you travel down the page
    const tx = mouse.x * 1.1
    const ty = mouse.y * 0.7
    const tz = 8.8 - Math.sin(sp * Math.PI) * 1.6
    camera.position.x += (tx - camera.position.x) * 0.05
    camera.position.y += (ty - camera.position.y) * 0.05
    camera.position.z += (tz - camera.position.z) * 0.05
    // look straight ahead (axis-aligned) so the dust fills the frustum evenly
    camera.lookAt(camera.position.x, camera.position.y, camera.position.z - 1)
  })
  return null
}

export default function Scene() {
  return (
    <div className="bg-canvas">
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 8.8], fov: 62 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
    >
      <color attach="background" args={['#04030a']} />
      <fog attach="fog" args={['#04030a', 16, 52]} />

      <Stars radius={80} depth={60} count={7000} factor={4.5} saturation={0} fade speed={0.6} />
      <Dust />
      <ShapeField />

      <Rig />

      <EffectComposer multisampling={0}>
        <Bloom mipmapBlur intensity={1.35} luminanceThreshold={0.04} luminanceSmoothing={0.5} />
        <ChromaticAberration
          blendFunction={BlendFunction.NORMAL}
          offset={[0.0006, 0.0009]}
        />
        <Vignette eskil={false} offset={0.22} darkness={0.9} />
      </EffectComposer>
    </Canvas>
    </div>
  )
}
