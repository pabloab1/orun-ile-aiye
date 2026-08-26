/**
 * Ilé-Ayé threshold study: a damped camera ascends while offset 0.25–0.55 continuously transforms warm earth into violet passage.
 * Particle intensity, color, scene background, and fog all use the same smooth threshold; no visual state is hard-switched.
 */
import { ScrollControls, Sparkles, useScroll } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

type CameraFrame = {
  offset: number;
  position: [number, number, number];
  lookAt: [number, number, number];
};

type SparklePoints = THREE.Points<THREE.BufferGeometry, THREE.PointsMaterial>;

const cameraFrames: CameraFrame[] = [
  { offset: 0, position: [0, 1.2, 4], lookAt: [0, 1.7, -1.5] },
  { offset: 0.4, position: [0, 4, 2], lookAt: [0, 4.3, -2.5] },
  { offset: 0.8, position: [0, 8, 0], lookAt: [0, 8.25, -3.4] },
  { offset: 1, position: [0, 8.5, -1], lookAt: [0, 8.6, -4.2] },
];

const thresholdProgress = (offset: number) => THREE.MathUtils.smoothstep(offset, 0.25, 0.55);

function sampledFrame(offset: number, output: THREE.Vector3, kind: "position" | "lookAt") {
  const clampedOffset = THREE.MathUtils.clamp(offset, 0, 1);
  const segment = cameraFrames.findIndex((frame, index) => clampedOffset >= frame.offset && clampedOffset <= cameraFrames[index + 1]?.offset);
  const index = segment === -1 ? cameraFrames.length - 2 : segment;
  const from = cameraFrames[index];
  const to = cameraFrames[index + 1];
  const progress = THREE.MathUtils.smootherstep(clampedOffset, from.offset, to.offset);
  const fromVector = new THREE.Vector3().fromArray(from[kind]);
  const toVector = new THREE.Vector3().fromArray(to[kind]);
  return output.copy(fromVector).multiplyScalar(1 - progress).addScaledVector(toVector, progress);
}

function ScrollCameraRig() {
  const scroll = useScroll();
  const { camera } = useThree();
  const targetPosition = useMemo(() => new THREE.Vector3(), []);
  const targetLookAt = useMemo(() => new THREE.Vector3(), []);
  const smoothedLookAt = useRef(new THREE.Vector3(0, 1.7, -1.5));

  useFrame((_state, delta) => {
    sampledFrame(scroll.offset, targetPosition, "position");
    sampledFrame(scroll.offset, targetLookAt, "lookAt");
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPosition.x, 3.1, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPosition.y, 3.1, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPosition.z, 3.1, delta);
    smoothedLookAt.current.x = THREE.MathUtils.damp(smoothedLookAt.current.x, targetLookAt.x, 3.6, delta);
    smoothedLookAt.current.y = THREE.MathUtils.damp(smoothedLookAt.current.y, targetLookAt.y, 3.6, delta);
    smoothedLookAt.current.z = THREE.MathUtils.damp(smoothedLookAt.current.z, targetLookAt.z, 3.6, delta);
    camera.lookAt(smoothedLookAt.current);
  });

  return null;
}

function ThresholdAtmosphere() {
  const scroll = useScroll();
  const { scene } = useThree();
  const warmBackground = useMemo(() => new THREE.Color("#120b07"), []);
  const violetBackground = useMemo(() => new THREE.Color("#170d2d"), []);
  const warmFog = useMemo(() => new THREE.Color("#120b07"), []);
  const violetFog = useMemo(() => new THREE.Color("#241442"), []);
  const nextBackground = useMemo(() => new THREE.Color(), []);
  const nextFog = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const threshold = thresholdProgress(scroll.offset);
    nextBackground.lerpColors(warmBackground, violetBackground, threshold);
    nextFog.lerpColors(warmFog, violetFog, threshold);
    scene.background = nextBackground;
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(nextFog);
      scene.fog.near = 4.5 - threshold * 0.7;
      scene.fog.far = 17 + threshold * 2.4;
    }
  });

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

function updateSparkleAttributes(points: SparklePoints, color: THREE.Color, opacity: number) {
  const colorAttribute = points.geometry.getAttribute("color") as THREE.BufferAttribute | undefined;
  const opacityAttribute = points.geometry.getAttribute("opacity") as THREE.BufferAttribute | undefined;
  if (colorAttribute) {
    for (let index = 0; index < colorAttribute.count; index += 1) {
      colorAttribute.setXYZ(index, color.r, color.g, color.b);
    }
    colorAttribute.needsUpdate = true;
  }
  if (opacityAttribute) {
    (opacityAttribute.array as Float32Array).fill(opacity);
    opacityAttribute.needsUpdate = true;
  }
}

function ThresholdParticles() {
  const scroll = useScroll();
  const earthParticles = useRef<SparklePoints>(null!);
  const veilParticles = useRef<SparklePoints>(null!);
  const earthGroup = useRef<THREE.Group>(null!);
  const veilGroup = useRef<THREE.Group>(null!);
  const warmColor = useMemo(() => new THREE.Color("#e8a25c"), []);
  const violetColor = useMemo(() => new THREE.Color("#5b3fa0"), []);
  const particleColor = useMemo(() => new THREE.Color(), []);

  useFrame(({ clock }) => {
    const threshold = thresholdProgress(scroll.offset);
    const upwardDrift = (clock.elapsedTime * (0.085 + threshold * 0.19)) % 1.8;
    earthGroup.current.position.y = upwardDrift - 0.55;
    veilGroup.current.position.y = (upwardDrift * 1.55) - 0.55;
    earthGroup.current.rotation.y = Math.sin(clock.elapsedTime * 0.06) * 0.12;
    veilGroup.current.rotation.y = -clock.elapsedTime * 0.028;

    updateSparkleAttributes(earthParticles.current, warmColor, 0.72 * (1 - threshold * 0.9));
    particleColor.lerpColors(warmColor, violetColor, threshold);
    updateSparkleAttributes(veilParticles.current, particleColor, 0.84 * threshold);
  });

  return (
    <>
      <group ref={earthGroup} position={[0, -0.55, -2.4]}>
        <Sparkles ref={earthParticles} count={800} size={2} speed={0.2} color="#e8a25c" opacity={0.72} scale={[11, 4.8, 9]} />
      </group>
      <group ref={veilGroup} position={[0, -0.55, -2.4]}>
        <Sparkles ref={veilParticles} count={2000} size={2} speed={1.2} color="#e8a25c" opacity={0} scale={[11.8, 5.5, 9.8]} />
      </group>
    </>
  );
}

function IleAyeScene() {
  return (
    <>
      <color attach="background" args={["#120b07"]} />
      <fog attach="fog" args={["#120b07", 4.5, 17]} />
      <ScrollCameraRig />
      <ThresholdAtmosphere />
      <hemisphereLight args={["#f0b56d", "#241208", 0.62]} />
      <pointLight color="#e8a25c" position={[1.8, 3.6, 1.8]} intensity={34} distance={13} decay={2} castShadow />
      <pointLight color="#a84b20" position={[-4, 0.4, -4]} intensity={4.5} distance={9} decay={2} />
      <RollingGround />
      <ThresholdParticles />
    </>
  );
}

export default function Home() {
  return (
    <main className="render-check" aria-label="Ilé-Ayé threshold and damped scroll camera study">
      <Canvas dpr={[1, 1.75]} camera={{ position: [0, 1.2, 4], fov: 48, near: 0.1, far: 40 }} gl={{ antialias: true, powerPreference: "high-performance" }} shadows>
        <ScrollControls pages={3} damping={0.25}>
          <IleAyeScene />
        </ScrollControls>
      </Canvas>
    </main>
  );
}
