"use client";

import { Canvas } from "@react-three/fiber";
import { Float, OrbitControls } from "@react-three/drei";
import { useMemo } from "react";

function Coin({ position }: any) {
  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh position={position}>
        <sphereGeometry args={[0.5, 16, 16]} />
        <meshStandardMaterial color="#00c2ff" emissive="#003344" />
      </mesh>
    </Float>
  );
}

export default function CryptoGalaxy() {
  const coins = useMemo(() => {
    return Array.from({ length: 40 }).map(() => ([
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 12,
      (Math.random() - 0.5) * 12,
    ]));
  }, []);

  return (
    <div className="absolute inset-0">
      <Canvas camera={{ position: [0, 0, 10] }}>
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 10]} />

        {coins.map((pos, i) => (
          <Coin key={i} position={pos} />
        ))}

        <OrbitControls enableZoom={false} autoRotate />
      </Canvas>
    </div>
  );
}