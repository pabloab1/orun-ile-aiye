/**
 * Render-pipeline scaffold: this page intentionally contains only one rotating test cube on a black R3F canvas.
 * Keep it minimal until the Three.js render path has been confirmed.
 */
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function TestCube() {
  const cube = useRef<THREE.Mesh>(null!);

  useFrame((_state, delta) => {
    cube.current.rotation.x += delta * 0.65;
    cube.current.rotation.y += delta * 0.95;
  });

  return (
    <mesh ref={cube}>
      <boxGeometry args={[1.4, 1.4, 1.4]} />
      <meshStandardMaterial color="#e7e7e7" roughness={0.28} metalness={0.12} />
    </mesh>
  );
}

export default function Home() {
  return (
    <main className="render-check" aria-label="React Three Fiber render pipeline check">
      <Canvas camera={{ position: [0, 0, 4], fov: 45 }} gl={{ antialias: true, powerPreference: "high-performance" }}>
        <color attach="background" args={["#000000"]} />
        <ambientLight intensity={0.5} />
        <directionalLight position={[3, 3, 4]} intensity={2} />
        <TestCube />
      </Canvas>
    </main>
  );
}
