/**
 * Ilé-Ayé scene study: a static, human-scale earth realm made from warm rolling terrain and rising dust.
 * Do not add scroll behavior here; this component exists only to validate the realm's foundational atmosphere.
 */
import { Sparkles } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useLayoutEffect, useMemo, useRef } from "react";
import * as THREE from "three";

function CameraFraming() {
  const { camera } = useThree();

  useLayoutEffect(() => {
    camera.lookAt(0, 1.48, -2.3);
  }, [camera]);

  return null;
}

function RollingGround() {
  const geometry = useMemo(() => {
    const plane = new THREE.PlaneGeometry(18, 16, 132, 132);
    const positions = plane.attributes.position;
    for (let index = 0; index < positions.count; index += 1) {
      const x = positions.getX(index);
      const z = positions.getY(index);
      const lowRoll = Math.sin(x * 0.42 + z * 0.18) * 0.18;
      const longRoll = Math.cos(z * 0.62 - x * 0.11) * 0.26;
      const fineTexture = Math.sin(x * 1.45 + z * 1.1) * 0.035;
      positions.setZ(index, lowRoll + longRoll + fineTexture);
    }
    plane.computeVertexNormals();
    return plane;
  }, []);

  return (
    <mesh geometry={geometry} rotation-x={-Math.PI / 2} position={[0, -1.18, -3.6]} receiveShadow>
      <meshStandardMaterial color="#8a5a34" roughness={0.92} metalness={0.02} />
    </mesh>
  );
}

function RisingDust() {
  const dust = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    dust.current.position.y = ((clock.elapsedTime * 0.085) % 1.7) - 0.55;
    dust.current.rotation.y = Math.sin(clock.elapsedTime * 0.06) * 0.12;
  });

  return (
    <group ref={dust} position={[0, -0.55, -2.4]}>
      <Sparkles
        count={800}
        size={2}
        speed={0.2}
        color="#edb36a"
        opacity={0.72}
        scale={[11, 4.8, 9]}
      />
    </group>
  );
}

function IleAyeScene() {
  return (
    <>
      <CameraFraming />
      <color attach="background" args={["#120b07"]} />
      <fog attach="fog" args={["#120b07", 4.5, 17]} />
      <hemisphereLight args={["#f0b56d", "#241208", 0.62]} />
      <pointLight color="#e8a25c" position={[1.8, 3.6, 1.8]} intensity={34} distance={13} decay={2} castShadow />
      <pointLight color="#a84b20" position={[-4, 0.4, -4]} intensity={4.5} distance={9} decay={2} />
      <RollingGround />
      <RisingDust />
    </>
  );
}

export default function Home() {
  return (
    <main className="render-check" aria-label="Ilé-Ayé static realm scene">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 1.2, 4], fov: 48, near: 0.1, far: 40 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
        shadows
      >
        <IleAyeScene />
      </Canvas>
    </main>
  );
}
