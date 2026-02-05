'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';

function GlobeMesh() {
  const mesh = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!mesh.current) return;
    mesh.current.rotation.y += delta * 0.45;
    mesh.current.rotation.x = Math.sin(performance.now() * 0.0002) * 0.15;
  });

  return (
    <Sphere ref={mesh} args={[0.9, 96, 96]}>
      <meshStandardMaterial color="#002b18" metalness={0.75} roughness={0.25} emissive="#c5a059" emissiveIntensity={0.12} wireframe />
    </Sphere>
  );
}

export function SpinningGlobe() {
  return (
    <Canvas camera={{ position: [0, 0, 2.8], fov: 45 }}>
      <ambientLight intensity={0.5} />
      <pointLight position={[2, 2, 2]} intensity={1.2} color="#c5a059" />
      <GlobeMesh />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
    </Canvas>
  );
}
