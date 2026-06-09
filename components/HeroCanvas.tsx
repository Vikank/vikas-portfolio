'use client'

import { useRef, useEffect } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Suspense } from 'react'
import * as THREE from 'three'

interface ShapeProps {
  geometry: 'icosahedron' | 'torus' | 'dodecahedron' | 'octahedron' | 'sphere'
  position: [number, number, number]
  color: string
  wireframe?: boolean
  scale?: number
  rotationSpeed?: [number, number, number]
  phaseOffset?: number
}

function FloatingShape({
  geometry,
  position,
  color,
  wireframe = false,
  scale = 1,
  rotationSpeed = [0.4, 0.6, 0.2],
  phaseOffset = 0,
}: ShapeProps) {
  const meshRef = useRef<THREE.Mesh>(null)

  useFrame(({ clock }) => {
    if (!meshRef.current) return
    const t = clock.elapsedTime
    meshRef.current.rotation.x += rotationSpeed[0] * 0.008
    meshRef.current.rotation.y += rotationSpeed[1] * 0.008
    meshRef.current.rotation.z += rotationSpeed[2] * 0.005
    meshRef.current.position.y = position[1] + Math.sin(t * 0.7 + phaseOffset) * 0.3
  })

  const material = (
    <meshStandardMaterial
      color={color}
      wireframe={wireframe}
      roughness={wireframe ? 1 : 0.4}
      metalness={wireframe ? 0 : 0.1}
      transparent={wireframe}
      opacity={wireframe ? 0.8 : 1}
    />
  )

  const getGeometry = () => {
    switch (geometry) {
      case 'icosahedron': return <icosahedronGeometry args={[1.1, 0]} />
      case 'torus': return <torusGeometry args={[0.75, 0.28, 16, 60]} />
      case 'dodecahedron': return <dodecahedronGeometry args={[0.65, 0]} />
      case 'octahedron': return <octahedronGeometry args={[0.8, 0]} />
      case 'sphere': return <sphereGeometry args={[0.38, 32, 32]} />
      default: return <icosahedronGeometry args={[1, 0]} />
    }
  }

  return (
    <mesh ref={meshRef} position={position} scale={scale}>
      {getGeometry()}
      {material}
    </mesh>
  )
}

function SceneGroup() {
  const groupRef = useRef<THREE.Group>(null)
  const mouse = useRef({ x: 0, y: 0 })
  const targetRotation = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouse = (e: MouseEvent) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 2
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 2
    }
    window.addEventListener('mousemove', handleMouse, { passive: true })
    return () => window.removeEventListener('mousemove', handleMouse)
  }, [])

  useFrame(() => {
    if (!groupRef.current) return
    const maxRot = (10 * Math.PI) / 180
    targetRotation.current.x = -mouse.current.y * 0.08 * maxRot * 10
    targetRotation.current.y = mouse.current.x * 0.08 * maxRot * 10
    groupRef.current.rotation.x += (targetRotation.current.x - groupRef.current.rotation.x) * 0.05
    groupRef.current.rotation.y += (targetRotation.current.y - groupRef.current.rotation.y) * 0.05
  })

  return (
    <group ref={groupRef}>
      {/* Icosahedron — large, left */}
      <FloatingShape
        geometry="icosahedron"
        position={[-1.8, 0.4, 0]}
        color="#B5622A"
        wireframe={false}
        scale={1.1}
        rotationSpeed={[0.3, 0.5, 0.2]}
        phaseOffset={0}
      />
      {/* Torus — medium, right-center */}
      <FloatingShape
        geometry="torus"
        position={[1.4, -0.3, -0.5]}
        color="#C8922A"
        wireframe={true}
        scale={1}
        rotationSpeed={[0.6, 0.3, 0.4]}
        phaseOffset={1.2}
      />
      {/* Dodecahedron — small, top-right */}
      <FloatingShape
        geometry="dodecahedron"
        position={[1.8, 1.6, -1]}
        color="#7A8C68"
        wireframe={false}
        scale={0.85}
        rotationSpeed={[0.5, 0.7, 0.3]}
        phaseOffset={2.4}
      />
      {/* Octahedron — medium, bottom */}
      <FloatingShape
        geometry="octahedron"
        position={[0.2, -1.8, 0.3]}
        color="#EDE7DC"
        wireframe={true}
        scale={1.05}
        rotationSpeed={[0.4, 0.4, 0.6]}
        phaseOffset={0.8}
      />
      {/* Sphere — tiny, scattered */}
      <FloatingShape
        geometry="sphere"
        position={[-0.6, 1.8, -0.8]}
        color="#D4956A"
        wireframe={false}
        scale={0.7}
        rotationSpeed={[0.7, 0.5, 0.3]}
        phaseOffset={3.6}
      />
    </group>
  )
}

export default function HeroCanvas() {
  return (
    <Canvas
      camera={{ fov: 45, position: [0, 0, 8] }}
      style={{ background: 'transparent' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight color="#FFF3E0" intensity={0.5} />
      <directionalLight
        color="#FFD6A5"
        intensity={1.0}
        position={[-5, 5, 3]}
      />
      <directionalLight
        color="#F7EDD8"
        intensity={0.3}
        position={[3, -3, 5]}
      />
      <Suspense fallback={null}>
        <SceneGroup />
      </Suspense>
    </Canvas>
  )
}
