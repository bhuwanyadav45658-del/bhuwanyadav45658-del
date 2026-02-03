import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Stars, MeshDistortMaterial, Text } from '@react-three/drei';
import * as THREE from 'three';

// Add type definitions for Three.js elements in JSX to fix missing intrinsic element errors
declare global {
  namespace JSX {
    interface IntrinsicElements {
      [elemName: string]: any;
    }
  }
}

const Geometries = () => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      const t = state.clock.getElapsedTime();
      groupRef.current.rotation.x = Math.cos(t / 4) / 8;
      groupRef.current.rotation.y = Math.sin(t / 4) / 8;
      groupRef.current.position.y = Math.sin(t / 1.5) / 10;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Main Abstract Shape */}
      <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
        <mesh position={[2, 0, 0]} scale={1.5}>
          <icosahedronGeometry args={[1, 1]} />
          <MeshDistortMaterial
            color="#3b82f6"
            attach="material"
            distort={0.4}
            speed={2}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>
      </Float>

      {/* Secondary Shape */}
      <Float speed={2} rotationIntensity={1.5} floatIntensity={1.5}>
        <mesh position={[-2, 1, -1]} scale={1}>
          <torusKnotGeometry args={[0.6, 0.2, 128, 32]} />
          <meshStandardMaterial color="#8b5cf6" roughness={0.1} metalness={0.6} wireframe />
        </mesh>
      </Float>

      {/* Cubes representing modules */}
      <Float speed={1} rotationIntensity={0.5} floatIntensity={1}>
        <mesh position={[-1, -2, 1]} scale={0.5}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#10b981" />
        </mesh>
      </Float>
       
       <Float speed={2.5} rotationIntensity={2} floatIntensity={1}>
        <mesh position={[2.5, -1.5, -0.5]} scale={0.3}>
          <octahedronGeometry />
           <meshStandardMaterial color="#f43f5e" emissive="#f43f5e" emissiveIntensity={2} toneMapped={false} />
        </mesh>
      </Float>
    </group>
  );
};

const Hero3D: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 h-full w-full pointer-events-none opacity-60 lg:opacity-100">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} />
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <pointLight position={[-10, -10, -10]} color="purple" intensity={0.5} />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        <Geometries />
      </Canvas>
    </div>
  );
};

export default Hero3D;