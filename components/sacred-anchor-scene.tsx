'use client';

import { useMemo, useRef } from 'react';
import { Canvas, extend, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, shaderMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';

const SacredAnchorMaterial = shaderMaterial(
  {
    uTime: 0,
    uMouse: new THREE.Vector2(0, 0),
    uScrollDepth: 0,
    uBase: new THREE.Color('#002b18'),
    uAccent: new THREE.Color('#c5a059')
  },
  `
    varying vec3 vNormal;
    varying vec3 vWorld;
    varying vec2 vUv;
    uniform float uTime;
    uniform vec2 uMouse;
    uniform float uScrollDepth;

    float hash(vec3 p) {
      p = fract(p * 0.3183099 + vec3(.1,.1,.1));
      p *= 17.0;
      return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
    }

    float noise(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      return mix(
        mix(mix(hash(i + vec3(0,0,0)), hash(i + vec3(1,0,0)), f.x),
            mix(hash(i + vec3(0,1,0)), hash(i + vec3(1,1,0)), f.x), f.y),
        mix(mix(hash(i + vec3(0,0,1)), hash(i + vec3(1,0,1)), f.x),
            mix(hash(i + vec3(0,1,1)), hash(i + vec3(1,1,1)), f.x), f.y), f.z);
    }

    void main() {
      vNormal = normal;
      vUv = uv;
      vec3 pos = position;
      float n = noise(normal * 4.5 + uTime * 0.28);
      float mouseInfluence = 1.0 - smoothstep(0.0, 1.2, distance(uv, uMouse));
      pos += normal * (0.22 * n + mouseInfluence * 0.18 + uScrollDepth * 0.2);
      vec4 world = modelMatrix * vec4(pos, 1.0);
      vWorld = world.xyz;
      gl_Position = projectionMatrix * viewMatrix * world;
    }
  `,
  `
    varying vec3 vNormal;
    varying vec3 vWorld;
    varying vec2 vUv;
    uniform vec3 uBase;
    uniform vec3 uAccent;
    uniform float uTime;
    uniform float uScrollDepth;

    void main() {
      float fresnel = pow(1.0 - abs(dot(normalize(vNormal), normalize(vec3(0.0, 0.0, 1.0)))), 2.5);
      float pulse = 0.4 + 0.6 * sin(uTime * 1.2 + vUv.y * 10.0);
      vec3 color = mix(uBase, uAccent, fresnel * (0.7 + uScrollDepth * 0.5));
      color += vec3(0.03, 0.06, 0.04) * pulse;
      gl_FragColor = vec4(color, 0.95);
    }
  `
);

extend({ SacredAnchorMaterial });

declare global {
  namespace JSX {
    interface IntrinsicElements {
      sacredAnchorMaterial: React.JSX.IntrinsicElements['shaderMaterial'] & {
        uTime?: number;
        uMouse?: THREE.Vector2;
        uScrollDepth?: number;
      };
    }
  }
}

function AnchorMesh({ scrollDepth }: { scrollDepth: number }) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { pointer } = useThree();

  useFrame(({ clock }) => {
    if (!materialRef.current) return;
    materialRef.current.uniforms.uTime.value = clock.getElapsedTime();
    materialRef.current.uniforms.uMouse.value = new THREE.Vector2((pointer.x + 1) / 2, (pointer.y + 1) / 2);
    materialRef.current.uniforms.uScrollDepth.value = scrollDepth;
  });

  const sphereArgs = useMemo(() => [1.25, 192, 192] as const, []);

  return (
    <Float speed={1.3} rotationIntensity={0.45} floatIntensity={0.65}>
      <Sphere args={sphereArgs}>
        <sacredAnchorMaterial ref={materialRef} />
      </Sphere>
    </Float>
  );
}

export function SacredAnchorScene({ scrollDepth }: { scrollDepth: number }) {
  return (
    <Canvas camera={{ position: [0, 0, 3.4], fov: 42 }}>
      <color attach="background" args={['#010504']} />
      <fog attach="fog" args={['#010504', 2.5, 7.5]} />
      <ambientLight intensity={0.3} color="#c5a059" />
      <directionalLight position={[3, 4, 2]} intensity={1.2} color="#f6d398" />
      <pointLight position={[-2, -1, 3]} intensity={0.6} color="#00a86b" />
      <AnchorMesh scrollDepth={scrollDepth} />
      <Environment preset="night" />
    </Canvas>
  );
}
