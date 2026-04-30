'use client'

import * as THREE from 'three'
import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Trail, Float, Sphere, Stars } from '@react-three/drei'
import { EffectComposer, Bloom } from '@react-three/postprocessing'

export default function AtomScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 10], fov: 50 }}
      gl={{ 
        antialias: true,
        alpha: true,
        powerPreference: "high-performance"
      }}
      style={{
        width: '100vw',
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 0
      }}
    >
      <color attach="background" args={['#0a0a1a']} />
      <Float speed={4} rotationIntensity={1} floatIntensity={2}>
        <Atom />
      </Float>
      <Stars 
        saturation={0} 
        count={400} 
        speed={0.5} 
        radius={100}
        depth={50}
        factor={4}
      />
      <EffectComposer>
        <Bloom 
          mipmapBlur 
          luminanceThreshold={1} 
          radius={0.7}
          intensity={1.5}
        />
      </EffectComposer>
    </Canvas>
  )
}

function Atom() {
  const points = useMemo(
    () => new THREE.EllipseCurve(0, 0, 3, 1.15, 0, 2 * Math.PI, false, 0).getPoints(100),
    []
  )
  
  return (
    <group>
      <Electron position={[0, 0, 0.5]} speed={6} />
      <Electron position={[0, 0, 0.5]} rotation={[0, 0, Math.PI / 3]} speed={6.5} />
      <Electron position={[0, 0, 0.5]} rotation={[0, 0, -Math.PI / 3]} speed={7} />
      <Sphere args={[0.35, 64, 64]}>
        <meshBasicMaterial color={[6, 0.5, 2]} toneMapped={false} />
      </Sphere>
    </group>
  )
}

// ✅ PERBAIKAN: Interface yang benar dengan GroupProps
interface ElectronProps {
  radius?: number
  speed?: number
  position?: [number, number, number]
  rotation?: [number, number, number]
}

function Electron({ radius = 2.75, speed = 6, position = [0, 0, 0], rotation = [0, 0, 0] }: ElectronProps) {
  const ref = useRef<THREE.Mesh>(null)
  
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * speed
    if (ref.current) {
      ref.current.position.set(
        Math.sin(t) * radius,
        (Math.cos(t) * radius * Math.atan(t)) / Math.PI / 1.25,
        0
      )
    }
  })
  
  return (
    <group position={position} rotation={rotation}>
      <Trail 
        width={5} 
        length={10} 
        color={new THREE.Color(2, 1, 10)} 
        attenuation={(t) => t * t}
      >
        <mesh ref={ref}>
          <sphereGeometry args={[0.25]} />
          <meshBasicMaterial color={[10, 1, 10]} toneMapped={false} />
        </mesh>
      </Trail>
    </group>
  )
}