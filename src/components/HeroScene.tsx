"use client";

/* eslint-disable react/no-unknown-property -- react-three-fiber uses three.js props */

import { Canvas } from "@react-three/fiber";
import { Float, Icosahedron, MeshDistortMaterial } from "@react-three/drei";

function Blob() {
  return (
    <Float speed={1.4} rotationIntensity={1.1} floatIntensity={1.4}>
      <Icosahedron args={[1.5, 16]}>
        <MeshDistortMaterial
          color="#3b82f6"
          emissive="#1e3a8a"
          emissiveIntensity={0.35}
          roughness={0.35}
          metalness={0.2}
          distort={0.45}
          speed={1.6}
        />
      </Icosahedron>
    </Float>
  );
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 2]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[3, 3, 3]} intensity={1.6} color="#60a5fa" />
      <pointLight position={[-4, -2, -2]} intensity={2.2} color="#818cf8" />
      <pointLight position={[0, 2, 3]} intensity={1.2} color="#3b82f6" />
      <Blob />
    </Canvas>
  );
}
