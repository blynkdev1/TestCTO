'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PointMaterial, Points } from '@react-three/drei';
import * as THREE from 'three';
import { generateParticlePositions } from '../utils/particleGenerator';

// Particle system component
function ParticleField() {
  const pointsRef = useRef<THREE.Points>(null);

  // Generate particle positions - memoized to avoid recreation
  const positions = useMemo(() => {
    return generateParticlePositions(500, 10);
  }, []);

  useFrame(() => {
    if (pointsRef.current) {
      pointsRef.current.rotation.x += 0.0001;
      pointsRef.current.rotation.y += 0.0002;
    }
  });

  return (
    <Points
      ref={pointsRef}
      positions={positions}
      stride={3}
      frustumCulled={true}
    >
      <PointMaterial
        transparent
        color="#6366f1"
        size={0.05}
        sizeAttenuation
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
}

// Geometric shapes component
function GeometricShapes() {
  const mesh1Ref = useRef<THREE.Mesh>(null);
  const mesh2Ref = useRef<THREE.Mesh>(null);
  const mesh3Ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (mesh1Ref.current) {
      mesh1Ref.current.rotation.x = clock.getElapsedTime() * 0.3;
      mesh1Ref.current.rotation.y = clock.getElapsedTime() * 0.4;
      mesh1Ref.current.position.y = Math.sin(clock.getElapsedTime() * 0.5) * 0.5;
    }

    if (mesh2Ref.current) {
      mesh2Ref.current.rotation.x = clock.getElapsedTime() * 0.2;
      mesh2Ref.current.rotation.y = -clock.getElapsedTime() * 0.3;
      mesh2Ref.current.position.x = Math.sin(clock.getElapsedTime() * 0.4) * 1;
    }

    if (mesh3Ref.current) {
      mesh3Ref.current.rotation.x = -clock.getElapsedTime() * 0.25;
      mesh3Ref.current.rotation.z = clock.getElapsedTime() * 0.35;
      mesh3Ref.current.position.z = Math.cos(clock.getElapsedTime() * 0.6) * 0.7;
    }
  });

  return (
    <>
      {/* Dodecahedron */}
      <mesh ref={mesh1Ref} position={[2, 0, -2]}>
        <dodecahedronGeometry args={[0.8]} />
        <meshPhongMaterial
          color="#6366f1"
          emissive="#4f46e5"
          wireframe={true}
          opacity={0.7}
          transparent={true}
        />
      </mesh>

      {/* Octahedron */}
      <mesh ref={mesh2Ref} position={[-2, 0, 0]}>
        <octahedronGeometry args={[0.7]} />
        <meshPhongMaterial
          color="#a855f7"
          emissive="#9333ea"
          wireframe={true}
          opacity={0.7}
          transparent={true}
        />
      </mesh>

      {/* Icosahedron */}
      <mesh ref={mesh3Ref} position={[0, 0, 2]}>
        <icosahedronGeometry args={[0.6]} />
        <meshPhongMaterial
          color="#0ea5e9"
          emissive="#0284c7"
          wireframe={true}
          opacity={0.7}
          transparent={true}
        />
      </mesh>
    </>
  );
}

// Lighting component
function Lights() {
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#6366f1" />
      <pointLight position={[-10, -10, 10]} intensity={0.8} color="#a855f7" />
      <pointLight position={[0, 10, -10]} intensity={0.6} color="#0ea5e9" />
    </>
  );
}

// Main Three.js scene
export function ThreeScene() {
  return (
    <Canvas
      className="w-full h-full"
      camera={{ position: [0, 0, 5], fov: 75 }}
      gl={{
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      }}
      dpr={[1, 1.5]}
    >
      <Lights />
      <ParticleField />
      <GeometricShapes />
      <OrbitControls
        autoRotate
        autoRotateSpeed={2}
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
      />
    </Canvas>
  );
}
