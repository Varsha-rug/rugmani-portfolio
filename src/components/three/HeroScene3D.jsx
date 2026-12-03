import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, OrbitControls, Sparkles, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

function HolographicCore() {
  const groupRef = useRef();
  const outerRingRef = useRef();
  const innerRingRef = useRef();

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.28;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        state.pointer.y * 0.25,
        0.05
      );
      groupRef.current.rotation.z = THREE.MathUtils.lerp(
        groupRef.current.rotation.z,
        -state.pointer.x * 0.2,
        0.05
      );
    }
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.35;
      outerRingRef.current.rotation.x = Math.PI / 3 + Math.sin(t * 0.5) * 0.15;
    }
    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = -t * 0.45;
      innerRingRef.current.rotation.x = -Math.PI / 4;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Central Glassy Geometric Core */}
      <Float speed={2} rotationIntensity={0.45} floatIntensity={0.65}>
        <mesh>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshPhysicalMaterial
            color="#8b5cf6"
            emissive="#4c1d95"
            emissiveIntensity={0.45}
            roughness={0.14}
            metalness={0.2}
            transmission={0.55}
            thickness={1.2}
            ior={1.45}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
        </mesh>

        {/* Precision Wireframe Shell */}
        <mesh scale={1.18}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshBasicMaterial color="#38bdf8" wireframe transparent opacity={0.32} />
        </mesh>
      </Float>

      {/* Orbital Electric-Blue & Violet Rings */}
      <mesh ref={outerRingRef}>
        <torusGeometry args={[1.75, 0.025, 16, 100]} />
        <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={0.9} />
      </mesh>

      <mesh ref={innerRingRef}>
        <torusGeometry args={[1.45, 0.02, 16, 90]} />
        <meshStandardMaterial color="#c084fc" emissive="#a855f7" emissiveIntensity={0.85} />
      </mesh>

      {/* Floating Stylized Mini Laptop / Dev Slate */}
      <Float speed={2.4} rotationIntensity={0.5} floatIntensity={0.8}>
        <group position={[1.75, -0.55, 0.55]} rotation={[0.25, -0.55, 0.1]}>
          {/* Base */}
          <RoundedBox args={[0.78, 0.05, 0.52]} radius={0.015} position={[0, 0, 0]}>
            <meshStandardMaterial color="#1e293b" metalness={0.75} roughness={0.25} />
          </RoundedBox>
          {/* Screen */}
          <RoundedBox args={[0.76, 0.48, 0.04]} radius={0.015} position={[0, 0.24, -0.24]} rotation={[-0.22, 0, 0]}>
            <meshStandardMaterial color="#0f172a" metalness={0.6} roughness={0.3} />
          </RoundedBox>
          {/* Glowing Screen Content */}
          <mesh position={[0, 0.24, -0.215]} rotation={[-0.22, 0, 0]}>
            <planeGeometry args={[0.66, 0.38]} />
            <meshStandardMaterial color="#38bdf8" emissive="#6366f1" emissiveIntensity={0.9} />
          </mesh>
        </group>
      </Float>

      {/* Floating Abstract Glass Octahedron */}
      <Float speed={2.8} rotationIntensity={0.8} floatIntensity={0.9}>
        <mesh position={[-1.75, 0.72, 0.35]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#0284c7"
            emissiveIntensity={0.55}
            metalness={0.4}
            roughness={0.18}
          />
        </mesh>
      </Float>

      {/* Floating Violet Cube Accent */}
      <Float speed={2.1} rotationIntensity={0.65} floatIntensity={0.7}>
        <mesh position={[-1.45, -0.85, -0.35]} rotation={[0.4, 0.7, 0.2]}>
          <boxGeometry args={[0.34, 0.34, 0.34]} />
          <meshStandardMaterial
            color="#a855f7"
            emissive="#7e22ce"
            emissiveIntensity={0.5}
            metalness={0.45}
            roughness={0.2}
          />
        </mesh>
      </Float>
    </group>
  );
}

export function HeroScene3D() {
  return (
    <div className="hero-canvas-card" aria-label="Interactive 3D geometric developer artwork">
      <Canvas camera={{ position: [0, 0.2, 5.2], fov: 44 }} dpr={[1, 1.8]}>
        <ambientLight intensity={0.75} />
        <directionalLight position={[4, 5, 4]} intensity={1.8} color="#e0e7ff" />
        <pointLight position={[-4, -2, 3]} intensity={2.2} color="#a855f7" />
        <pointLight position={[3, 2, -2]} intensity={2.0} color="#38bdf8" />

        <HolographicCore />

        <Sparkles count={45} scale={6.2} size={2.2} speed={0.35} opacity={0.65} color="#7dd3fc" />

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          autoRotate
          autoRotateSpeed={0.55}
          maxPolarAngle={Math.PI / 1.65}
          minPolarAngle={Math.PI / 3}
        />
      </Canvas>
      <div className="hero-canvas-hint">Drag to rotate 3D scene</div>
    </div>
  );
}
