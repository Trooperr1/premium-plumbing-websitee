/**
 * HeroScene Component
 * 3D animated water pipes and flow visualization using Three.js
 * Features interactive mouse movement and particle effects
 */

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Sphere, Torus } from '@react-three/drei';
import * as THREE from 'three';

// Animated pipe particles
function PipeParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 1000;

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i += 3) {
      // Create flowing pattern
      const t = (i / 3) / count;
      const radius = 2 + Math.sin(t * Math.PI * 4) * 0.5;
      const angle = t * Math.PI * 10;

      pos[i] = Math.cos(angle) * radius;
      pos[i + 1] = (t - 0.5) * 10;
      pos[i + 2] = Math.sin(angle) * radius;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.05;

      const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
      for (let i = 1; i < positions.length; i += 3) {
        positions[i] -= 0.02;
        if (positions[i] < -5) {
          positions[i] = 5;
        }
      }
      particlesRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  const geometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [positions]);

  return (
    <points ref={particlesRef} geometry={geometry}>
      <pointsMaterial
        size={0.05}
        color="#3b82f6"
        transparent
        opacity={0.6}
        sizeAttenuation
      />
    </points>
  );
}

// Animated torus (pipe cross-section)
function AnimatedPipe({ position, color }: { position: [number, number, number]; color: string }) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.5;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.2;
    }
  });

  return (
    <Torus
      ref={meshRef}
      args={[1, 0.3, 16, 100]}
      position={position}
    >
      <meshStandardMaterial
        color={color}
        metalness={0.8}
        roughness={0.2}
        transparent
        opacity={0.8}
      />
    </Torus>
  );
}

// Water droplet spheres
function WaterDroplets() {
  const spheresRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (spheresRef.current) {
      spheresRef.current.rotation.y = state.clock.elapsedTime * 0.1;
    }
  });

  return (
    <group ref={spheresRef}>
      {[...Array(8)].map((_, i) => {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 3;
        return (
          <Sphere
            key={i}
            args={[0.15, 16, 16]}
            position={[Math.cos(angle) * radius, Math.sin(angle) * 0.5, Math.sin(angle) * radius]}
          >
            <meshStandardMaterial
              color="#60a5fa"
              metalness={0.9}
              roughness={0.1}
              transparent
              opacity={0.7}
            />
          </Sphere>
        );
      })}
    </group>
  );
}

// Main scene
function Scene() {
  return (
    <>
      {/* Lighting */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#f59e0b" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.3}
        penumbra={1}
        intensity={1}
        color="#3b82f6"
      />

      {/* 3D Elements */}
      <PipeParticles />
      <AnimatedPipe position={[0, 0, 0]} color="#3b82f6" />
      <AnimatedPipe position={[2, 0, -2]} color="#2563eb" />
      <AnimatedPipe position={[-2, 0, -2]} color="#1d4ed8" />
      <WaterDroplets />

      {/* Controls for subtle interactivity */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 2}
        autoRotate
        autoRotateSpeed={0.5}
      />
    </>
  );
}

// Main Hero Scene Component
const HeroScene = () => {
  return (
    <div className="absolute inset-0 w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
};

export default HeroScene;
