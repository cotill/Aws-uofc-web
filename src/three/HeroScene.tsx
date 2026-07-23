import { useMemo, useRef } from 'react'
import { Canvas, useFrame, type ThreeElements } from '@react-three/fiber'
import { Float, Icosahedron, Points, PointMaterial } from '@react-three/drei'
import * as THREE from 'three'

/** A drifting field of points that gives the "cloud" a sense of depth. */
function StarField() {
  const ref = useRef<THREE.Points>(null)

  const positions = useMemo(() => {
    const count = 1400
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 6 + Math.random() * 10
      const theta = Math.random() * Math.PI * 2
      const phi = Math.acos(2 * Math.random() - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame((_, delta) => {
    if (!ref.current) return
    ref.current.rotation.y += delta * 0.03
    ref.current.rotation.x += delta * 0.005
  })

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#4dabf7"
        size={0.045}
        sizeAttenuation
        depthWrite={false}
        opacity={0.7}
      />
    </Points>
  )
}

/** A glowing wireframe node — think of it as a cloud "region". */
function CloudNode({
  position,
  scale = 1,
  color = '#ff9900',
  speed = 1,
}: {
  position: [number, number, number]
  scale?: number
  color?: string
  speed?: number
}) {
  return (
    <Float speed={speed} rotationIntensity={1.2} floatIntensity={1.6}>
      <group position={position} scale={scale}>
        <Icosahedron args={[1, 0]}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.35}
            metalness={0.6}
            roughness={0.25}
            flatShading
          />
        </Icosahedron>
        <Icosahedron args={[1.25, 0]}>
          <meshBasicMaterial color={color} wireframe transparent opacity={0.25} />
        </Icosahedron>
      </group>
    </Float>
  )
}

/** Rounded "server" cube built from a box geometry. */
function ServerCube(props: ThreeElements['mesh'] & { color?: string }) {
  const { color = '#ff9900', ...rest } = props
  return (
    <Float speed={1.4} rotationIntensity={0.8} floatIntensity={1.2}>
      <mesh {...rest}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={color}
          metalness={0.7}
          roughness={0.2}
          emissive={color}
          emissiveIntensity={0.15}
        />
      </mesh>
    </Float>
  )
}

/** Root group that gently follows the pointer for a parallax feel. */
function Rig({ children }: { children: React.ReactNode }) {
  const group = useRef<THREE.Group>(null)
  useFrame((state) => {
    if (!group.current) return
    const { x, y } = state.pointer
    group.current.rotation.y = THREE.MathUtils.lerp(
      group.current.rotation.y,
      x * 0.35,
      0.05,
    )
    group.current.rotation.x = THREE.MathUtils.lerp(
      group.current.rotation.x,
      -y * 0.25,
      0.05,
    )
  })
  return <group ref={group}>{children}</group>
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 9], fov: 55 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.6} />
      <directionalLight position={[5, 5, 5]} intensity={1.4} color="#ffd8a1" />
      <pointLight position={[-6, -3, -4]} intensity={40} color="#4dabf7" />

      <Rig>
        <StarField />
        <CloudNode position={[-3.2, 1.1, 0]} scale={1.1} speed={1} />
        <CloudNode position={[3.4, -0.6, -1]} scale={0.8} color="#4dabf7" speed={1.3} />
        <CloudNode position={[0.4, 2.3, -2]} scale={0.55} color="#ffc46b" speed={1.6} />
        <ServerCube position={[2.4, 1.6, 0.5]} scale={0.55} />
        <ServerCube position={[-2.6, -1.6, 0.2]} scale={0.7} color="#4dabf7" />
        <ServerCube position={[0, -1.9, 1]} scale={0.4} color="#ffc46b" />
      </Rig>
    </Canvas>
  )
}
