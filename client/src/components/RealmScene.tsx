/**
 * Suspended Shrine visual system: a continuous elemental ascent with restrained,
 * nonliteral light forms. Keep the scene spacious, mineral at its base, and vast at its end.
 */
import { MeshDistortMaterial } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type SceneProps = { progress: number };

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smooth = (edge0: number, edge1: number, value: number) => {
  const x = clamp01((value - edge0) / (edge1 - edge0));
  return x * x * (3 - 2 * x);
};

function seededRandom(seed: number) {
  let value = seed;
  return () => {
    value = (value * 1664525 + 1013904223) % 4294967296;
    return value / 4294967296;
  };
}

function Terrain({ progress }: SceneProps) {
  const material = useRef<THREE.MeshStandardMaterial>(null!);
  const geometry = useMemo(() => {
    const surface = new THREE.PlaneGeometry(28, 38, 92, 92);
    const positions = surface.attributes.position;
    for (let index = 0; index < positions.count; index += 1) {
      const x = positions.getX(index);
      const y = positions.getY(index);
      const height =
        Math.sin(x * 0.52 + y * 0.22) * 0.28 +
        Math.cos(y * 0.65 - x * 0.2) * 0.2 +
        Math.sin(y * 1.8) * 0.05;
      positions.setZ(index, height);
    }
    surface.computeVertexNormals();
    return surface;
  }, []);

  useFrame(({ clock }) => {
    const fade = 1 - smooth(0.27, 0.58, progress);
    material.current.opacity = 0.98 * fade;
    material.current.color.set("#442313").lerp(new THREE.Color("#161522"), 1 - fade);
    material.current.emissive.set("#251106").multiplyScalar(0.28 + Math.sin(clock.elapsedTime * 0.35) * 0.03);
  });

  return (
    <mesh geometry={geometry} rotation-x={-Math.PI / 2} position={[0, -1.25, -7]} receiveShadow>
      <meshStandardMaterial
        ref={material}
        color="#442313"
        roughness={0.92}
        metalness={0.03}
        transparent
        depthWrite={false}
      />
    </mesh>
  );
}

function EarthDust({ progress }: SceneProps) {
  const points = useRef<THREE.Points>(null!);
  const material = useRef<THREE.PointsMaterial>(null!);
  const geometry = useMemo(() => {
    const random = seededRandom(2026);
    const positions = new Float32Array(520 * 3);
    const colors = new Float32Array(520 * 3);
    for (let index = 0; index < 520; index += 1) {
      const start = index * 3;
      positions[start] = (random() - 0.5) * 24;
      positions[start + 1] = random() * 7 - 0.7;
      positions[start + 2] = -11 + random() * 20;
      const warmth = 0.5 + random() * 0.5;
      colors[start] = 0.8 + warmth * 0.2;
      colors[start + 1] = 0.25 + warmth * 0.35;
      colors[start + 2] = 0.08 + warmth * 0.18;
    }
    const cloud = new THREE.BufferGeometry();
    cloud.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    cloud.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return cloud;
  }, []);

  useFrame(({ clock }) => {
    points.current.rotation.y = Math.sin(clock.elapsedTime * 0.08) * 0.08;
    points.current.position.y = Math.sin(clock.elapsedTime * 0.18) * 0.12;
    material.current.opacity = 0.7 * (1 - smooth(0.26, 0.53, progress));
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        ref={material}
        vertexColors
        size={0.055}
        sizeAttenuation
        transparent
        depthWrite={false}
        opacity={0.7}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function VeilVortex({ progress }: SceneProps) {
  const points = useRef<THREE.Points>(null!);
  const material = useRef<THREE.PointsMaterial>(null!);
  const geometry = useMemo(() => {
    const random = seededRandom(808);
    const positions = new Float32Array(1050 * 3);
    const colors = new Float32Array(1050 * 3);
    const amber = new THREE.Color("#e59954");
    const cool = new THREE.Color("#a4dcff");
    for (let index = 0; index < 1050; index += 1) {
      const start = index * 3;
      const rise = random() * 15 - 2;
      const radius = 0.22 + Math.pow(random(), 1.85) * 4.8;
      const angle = rise * 2.3 + random() * Math.PI * 2;
      positions[start] = Math.cos(angle) * radius;
      positions[start + 1] = rise;
      positions[start + 2] = -7 + Math.sin(angle) * radius;
      const color = amber.clone().lerp(cool, clamp01((rise + 1) / 13));
      colors[start] = color.r;
      colors[start + 1] = color.g;
      colors[start + 2] = color.b;
    }
    const cloud = new THREE.BufferGeometry();
    cloud.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    cloud.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return cloud;
  }, []);

  useFrame(({ clock }) => {
    const opening = smooth(0.24, 0.45, progress) * (1 - smooth(0.55, 0.77, progress));
    points.current.rotation.y = clock.elapsedTime * (0.18 + opening * 0.48);
    points.current.rotation.z = Math.sin(clock.elapsedTime * 0.21) * 0.07;
    points.current.scale.setScalar(0.82 + opening * 0.28);
    material.current.opacity = opening * 0.86;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        ref={material}
        vertexColors
        size={0.046}
        sizeAttenuation
        transparent
        depthWrite={false}
        opacity={0}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function CosmosParticles({ progress }: SceneProps) {
  const points = useRef<THREE.Points>(null!);
  const material = useRef<THREE.PointsMaterial>(null!);
  const geometry = useMemo(() => {
    const random = seededRandom(107);
    const positions = new Float32Array(390 * 3);
    const colors = new Float32Array(390 * 3);
    const palette = [new THREE.Color("#a4dcff"), new THREE.Color("#bda9ff"), new THREE.Color("#f2c66d")];
    for (let index = 0; index < 390; index += 1) {
      const start = index * 3;
      positions[start] = (random() - 0.5) * 32;
      positions[start + 1] = (random() - 0.3) * 17;
      positions[start + 2] = -18 + random() * 18;
      const color = palette[Math.floor(random() * palette.length)];
      colors[start] = color.r;
      colors[start + 1] = color.g;
      colors[start + 2] = color.b;
    }
    const cloud = new THREE.BufferGeometry();
    cloud.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    cloud.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return cloud;
  }, []);

  useFrame(({ clock }) => {
    const presence = smooth(0.5, 0.72, progress);
    points.current.rotation.y = clock.elapsedTime * 0.012;
    points.current.rotation.x = Math.sin(clock.elapsedTime * 0.03) * 0.03;
    material.current.opacity = presence * 0.72;
  });

  return (
    <points ref={points} geometry={geometry}>
      <pointsMaterial
        ref={material}
        vertexColors
        size={0.065}
        sizeAttenuation
        transparent
        depthWrite={false}
        opacity={0}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function ThresholdRing({ progress }: SceneProps) {
  const ring = useRef<THREE.Mesh>(null!);
  const glow = useRef<THREE.MeshBasicMaterial>(null!);
  useFrame(({ clock }) => {
    const appearance = smooth(0.27, 0.41, progress) * (1 - smooth(0.52, 0.7, progress));
    ring.current.rotation.z = clock.elapsedTime * 0.1;
    ring.current.rotation.x = Math.PI / 2 + Math.sin(clock.elapsedTime * 0.23) * 0.16;
    ring.current.scale.setScalar(0.7 + appearance * 0.45 + Math.sin(clock.elapsedTime * 0.6) * 0.025);
    glow.current.opacity = appearance * 0.74;
  });
  return (
    <mesh ref={ring} position={[0, 5.5, -7]}>
      <torusGeometry args={[3.3, 0.022, 10, 140]} />
      <meshBasicMaterial ref={glow} color="#f5dcc0" transparent opacity={0} blending={THREE.AdditiveBlending} />
    </mesh>
  );
}

type FormProps = {
  progress: number;
  begin: number;
  end?: number;
  position: [number, number, number];
  color: string;
  motion: "electric" | "water" | "solar";
};

function LightForm({ progress, begin, end = 1.05, position, color, motion }: FormProps) {
  const group = useRef<THREE.Group>(null!);
  const material = useRef<THREE.MeshBasicMaterial>(null!);
  const random = useMemo(() => seededRandom(begin * 1000), [begin]);
  const tube = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let index = 0; index < 12; index += 1) {
      const t = index / 11;
      const sway = motion === "electric" ? Math.sin(t * 16) * 0.8 : Math.sin(t * 5) * 1.25;
      points.push(new THREE.Vector3(sway, (t - 0.5) * 4.5, Math.cos(t * 7) * (motion === "solar" ? 0.22 : 0.75)));
    }
    const curve = new THREE.CatmullRomCurve3(points);
    return new THREE.TubeGeometry(curve, 140, motion === "electric" ? 0.032 : 0.052, 8, false);
  }, [motion]);
  const strands = useMemo(
    () => Array.from({ length: motion === "solar" ? 5 : 7 }, () => [random() * Math.PI, (random() - 0.5) * 1.2]),
    [motion, random],
  );

  useFrame(({ clock }) => {
    const visibility = smooth(begin - 0.06, begin + 0.06, progress) * (1 - smooth(end - 0.04, end, progress));
    group.current.visible = visibility > 0.01;
    group.current.scale.setScalar(0.55 + visibility * 0.45);
    group.current.rotation.y = clock.elapsedTime * (motion === "electric" ? 0.74 : motion === "water" ? 0.2 : 0.08);
    group.current.rotation.z = Math.sin(clock.elapsedTime * (motion === "electric" ? 1.8 : 0.55)) * (motion === "electric" ? 0.16 : 0.07);
    group.current.position.y = position[1] + Math.sin(clock.elapsedTime * (motion === "water" ? 0.5 : 0.75) + begin) * 0.28;
    material.current.opacity = visibility * 0.98;
  });

  return (
    <group ref={group} position={position}>
      {strands.map(([rotation, offset], index) => (
        <mesh
          key={`${motion}-${index}`}
          geometry={tube}
          rotation={[offset, rotation, index * 0.35]}
          scale={[1, 1, motion === "electric" ? 0.7 : 1]}
        >
          <meshBasicMaterial color={color} transparent opacity={0.58} blending={THREE.AdditiveBlending} depthWrite={false} />
        </mesh>
      ))}
      <mesh scale={motion === "solar" ? 0.85 : 0.48}>
        <icosahedronGeometry args={[1, 5]} />
        <MeshDistortMaterial color={color} emissive={color} emissiveIntensity={1.8} roughness={0.15} speed={motion === "electric" ? 3 : 0.8} distort={motion === "water" ? 0.58 : 0.28} transparent opacity={0.7} />
      </mesh>
      <pointLight color={color} intensity={motion === "solar" ? 8 : 4.5} distance={8} decay={2} />
      <mesh geometry={tube} rotation={[0.2, 0.6, 0]} scale={[1.28, 1.08, 1.28]}>
        <meshBasicMaterial ref={material} color="#ffffff" transparent opacity={0} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

function CameraRig({ progress }: SceneProps) {
  const { camera, scene } = useThree();
  const earth = useMemo(() => new THREE.Color("#180d07"), []);
  const veil = useMemo(() => new THREE.Color("#0a112a"), []);
  const orun = useMemo(() => new THREE.Color("#030413"), []);
  const currentColor = useMemo(() => new THREE.Color(), []);
  const frames = useMemo(
    () => [
      { at: 0, position: [0, 0.55, 8.4], look: [0, -0.35, -6] },
      { at: 0.22, position: [1.1, 1.1, 4.2], look: [0, 0, -6.5] },
      { at: 0.46, position: [0, 5.2, 1.8], look: [0, 5.2, -7] },
      { at: 0.64, position: [-0.6, 3.2, 7], look: [-4.1, 2.3, -8] },
      { at: 0.78, position: [-0.5, 2.6, 5.2], look: [0, 1.7, -8] },
      { at: 1, position: [0.6, 3.25, 6.8], look: [4.4, 2.8, -8] },
    ],
    [],
  );

  useFrame(({ clock }) => {
    const frameIndex = Math.min(frames.length - 2, Math.max(0, frames.findIndex((frame, index) => progress >= frame.at && progress <= frames[index + 1]?.at) || 0));
    const from = frames[frameIndex];
    const to = frames[frameIndex + 1];
    const segment = smooth(from.at, to.at, progress);
    const desired = new THREE.Vector3().fromArray(from.position).lerp(new THREE.Vector3().fromArray(to.position), segment);
    const target = new THREE.Vector3().fromArray(from.look).lerp(new THREE.Vector3().fromArray(to.look), segment);
    const time = clock.elapsedTime;
    desired.x += Math.sin(time * 0.21) * 0.09;
    desired.y += Math.sin(time * 0.31 + 1) * 0.055;
    target.x += Math.sin(time * 0.17) * 0.05;
    camera.position.lerp(desired, 0.035);
    camera.lookAt(target);

    const veilMix = smooth(0.23, 0.55, progress);
    const cosmosMix = smooth(0.48, 0.76, progress);
    currentColor.copy(earth).lerp(veil, veilMix).lerp(orun, cosmosMix);
    scene.background = currentColor;
    scene.fog = new THREE.FogExp2(currentColor, 0.038 - cosmosMix * 0.014);
  });
  return null;
}

function InnerScene({ progress }: SceneProps) {
  const keyLight = useRef<THREE.PointLight>(null!);
  const fillLight = useRef<THREE.PointLight>(null!);
  useFrame(() => {
    const veiling = smooth(0.27, 0.64, progress);
    keyLight.current.intensity = 25 * (1 - veiling) + 7 * veiling;
    fillLight.current.intensity = 1.2 + smooth(0.47, 0.7, progress) * 8;
  });
  return (
    <>
      <CameraRig progress={progress} />
      <ambientLight intensity={0.12} color="#c88a57" />
      <pointLight ref={keyLight} position={[-2, 3, 3]} color="#f2a35f" intensity={25} distance={18} decay={2} />
      <pointLight ref={fillLight} position={[0, 7, -5]} color="#a4dcff" intensity={1.2} distance={22} decay={2} />
      <Terrain progress={progress} />
      <EarthDust progress={progress} />
      <VeilVortex progress={progress} />
      <ThresholdRing progress={progress} />
      <CosmosParticles progress={progress} />
      <LightForm progress={progress} begin={0.61} end={0.76} position={[-4.7, 2.2, -8]} color="#8ee6ff" motion="electric" />
      <LightForm progress={progress} begin={0.72} end={0.9} position={[0, 1.7, -8.2]} color="#eb8b84" motion="water" />
      <LightForm progress={progress} begin={0.87} position={[4.5, 2.9, -8]} color="#f2c66d" motion="solar" />
      <EffectComposer multisampling={0}>
        <Bloom luminanceThreshold={0.18} mipmapBlur intensity={1.5} radius={0.7} />
        <Vignette offset={0.25} darkness={0.76} />
      </EffectComposer>
    </>
  );
}

export default function RealmScene({ progress }: SceneProps) {
  return (
    <Canvas dpr={[1, 1.75]} camera={{ position: [0, 0.55, 8.4], fov: 52, near: 0.1, far: 100 }} gl={{ antialias: true, powerPreference: "high-performance" }}>
      <InnerScene progress={progress} />
    </Canvas>
  );
}
