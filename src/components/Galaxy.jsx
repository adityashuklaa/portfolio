import { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const params = {
  count: 60000,
  radius: 9,
  branches: 4,
  spin: 1.15,
  randomness: 0.55,
  randomnessPower: 3.2,
  inside: new THREE.Color('#ff5ca8'),
  mid: new THREE.Color('#7b5cff'),
  outside: new THREE.Color('#34e3ff'),
}

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  attribute float aScale;
  attribute vec3 aColor;
  varying vec3 vColor;

  void main() {
    vec4 modelPosition = modelMatrix * vec4(position, 1.0);

    // spin: rotate each point around the center, faster toward the core
    float angle = atan(modelPosition.x, modelPosition.z);
    float distanceToCenter = length(modelPosition.xz);
    float angleOffset = (1.0 / distanceToCenter) * uTime * 0.18;
    angle += angleOffset;
    modelPosition.x = sin(angle) * distanceToCenter;
    modelPosition.z = cos(angle) * distanceToCenter;

    // gentle vertical breathing
    modelPosition.y += sin(uTime * 0.6 + distanceToCenter * 2.0) * 0.06;

    vec4 viewPosition = viewMatrix * modelPosition;
    gl_Position = projectionMatrix * viewPosition;

    gl_PointSize = uSize * aScale;
    gl_PointSize *= (1.0 / -viewPosition.z);

    vColor = aColor;
  }
`

const fragmentShader = /* glsl */ `
  varying vec3 vColor;
  void main() {
    // soft round glow
    float d = distance(gl_PointCoord, vec2(0.5));
    float strength = 0.05 / d - 0.1;
    strength = clamp(strength, 0.0, 1.0);
    vec3 color = mix(vec3(0.0), vColor, strength);
    gl_FragColor = vec4(color, strength);
  }
`

export default function Galaxy() {
  const ref = useRef()
  const matRef = useRef()

  const { positions, colors, scales } = useMemo(() => {
    const positions = new Float32Array(params.count * 3)
    const colors = new Float32Array(params.count * 3)
    const scales = new Float32Array(params.count)

    for (let i = 0; i < params.count; i++) {
      const i3 = i * 3
      const radius = Math.random() * params.radius
      const branchAngle = ((i % params.branches) / params.branches) * Math.PI * 2
      const spinAngle = radius * params.spin

      const rand = () =>
        Math.pow(Math.random(), params.randomnessPower) *
        (Math.random() < 0.5 ? 1 : -1) *
        params.randomness *
        radius

      positions[i3] = Math.cos(branchAngle + spinAngle) * radius + rand()
      positions[i3 + 1] = rand() * 0.5
      positions[i3 + 2] = Math.sin(branchAngle + spinAngle) * radius + rand()

      const mixed = params.inside.clone()
      const t = radius / params.radius
      if (t < 0.5) mixed.lerp(params.mid, t * 2)
      else mixed.copy(params.mid).lerp(params.outside, (t - 0.5) * 2)

      colors[i3] = mixed.r
      colors[i3 + 1] = mixed.g
      colors[i3 + 2] = mixed.b

      scales[i] = Math.random() * 1.4 + 0.2
    }
    return { positions, colors, scales }
  }, [])

  useFrame((state) => {
    if (matRef.current) matRef.current.uniforms.uTime.value = state.clock.elapsedTime
    if (ref.current) ref.current.rotation.y += 0.0004
  })

  const uniforms = useMemo(
    () => ({ uTime: { value: 0 }, uSize: { value: 26 * (window.devicePixelRatio || 1) } }),
    []
  )

  return (
    <points ref={ref} rotation={[0.35, 0, 0.1]}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} />
        <bufferAttribute attach="attributes-aScale" args={[scales, 1]} />
      </bufferGeometry>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        transparent
      />
    </points>
  )
}
