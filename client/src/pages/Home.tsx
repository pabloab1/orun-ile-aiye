/**
 * Ilé-Ayé → Òrun scroll study: a simplex-shaped earth rises into a violet threshold, then a deep cosmic realm with three nonliteral light-presences.
 * Camera damping remains continuous; light forms are staged along the established final camera drift rather than introducing free-roam controls.
 */
import { Html, Scroll, ScrollControls, Sparkles, useProgress, useScroll } from "@react-three/drei";
import { Canvas, useFrame, useThree, type ThreeEvent } from "@react-three/fiber";
import { Bloom, EffectComposer, Vignette } from "@react-three/postprocessing";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { isIntroScrollKey } from "@/lib/introState";
import { isLandingParallaxActive, pointerLandingParallax, tiltLandingParallax, type LandingParallax } from "@/lib/landingParallax";
import { advanceLoadingProgress } from "@/lib/loadingProgress";
import { ileAyeDustField, ileAyeGroundDust, ileAyeOpeningCamera } from "@/lib/openingFraming";
import { getOrunForm, orunForms, type OrunFormDefinition, type OrunFormId } from "@/lib/orunInteraction";
import { getResponsiveCameraFov } from "@/lib/responsiveCamera";
import { buildIleAyeTerrainGeometry } from "@/lib/terrainGeometry";
import { ileAyeTerrainTreatment } from "@/lib/terrainTreatment";
import * as THREE from "three";

type CameraFrame = {
  offset: number;
  position: [number, number, number];
  lookAt: [number, number, number];
};

type SparklePoints = THREE.Points<THREE.BufferGeometry, THREE.ShaderMaterial>;
type Motion = "sharp" | "flowing" | "pulsing";

type LoadingProgressSnapshot = {
  active: boolean;
  loaded: number;
  progress: number;
  total: number;
};

const realmAudioSources = [
  "/manus-storage/orun-ile-aye-drone_82cf810c.mp3",
  "/manus-storage/orun-veil-shimmer_a8a79df4.mp3",
  "/manus-storage/orun-orun-air_caf12b41.mp3",
] as const;

const deterministicNoise = (index: number, channel: number) => {
  const value = Math.sin((index + 1.37) * (12.9898 + channel * 17.719)) * 43758.5453;
  return value - Math.floor(value);
};

type OrunLabelSlot = {
  id: "gold" | "teal" | "violet";
  trigger: number;
  text: string;
};

/**
 * Content slots for the user-supplied Yoruba praise-names or proverb lines.
 * Leave blank until approved copy is ready; no placeholder text is intentionally rendered.
 */
const orunLabelSlots: OrunLabelSlot[] = [
  { id: "gold", trigger: 0.8, text: "" },
  { id: "teal", trigger: 0.88, text: "" },
  { id: "violet", trigger: 0.96, text: "" },
];

const cameraFrames: CameraFrame[] = [
  { offset: 0, position: ileAyeOpeningCamera.position, lookAt: ileAyeOpeningCamera.lookAt },
  { offset: 0.4, position: [0, 4, 2], lookAt: [0, 4.3, -2.5] },
  { offset: 0.8, position: [0, 8, 0], lookAt: [-2.05, 8.2, -3.4] },
  { offset: 1, position: [0, 8.5, -1], lookAt: [2.05, 8.9, -4.7] },
];

/** The final section reframes the established violet form upward without altering the mandated scroll keyframes. */
const terminalCameraFrame: Pick<CameraFrame, "position" | "lookAt"> = {
  position: [0, 7.45, -0.8],
  lookAt: [2.1, 7.85, -4.7],
};

const smoothRange = (offset: number, start: number, end: number) => THREE.MathUtils.smoothstep(offset, start, end);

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

function ScrollInteractionLock({ locked }: { locked: boolean }) {
  const scroll = useScroll();
  const lockedScrollTop = useRef(0);

  useEffect(() => {
    if (!locked) return;
    const scrollElement = scroll.el;
    lockedScrollTop.current = scrollElement.scrollTop;
    const preserveScrollPosition = () => {
      if (Math.abs(scrollElement.scrollTop - lockedScrollTop.current) > 0.5) {
        scrollElement.scrollTop = lockedScrollTop.current;
      }
    };
    const preventScrollInput = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };

    scrollElement.addEventListener("wheel", preventScrollInput, { passive: false });
    scrollElement.addEventListener("touchmove", preventScrollInput, { passive: false });
    scrollElement.addEventListener("scroll", preserveScrollPosition, { passive: true });
    return () => {
      scrollElement.removeEventListener("wheel", preventScrollInput);
      scrollElement.removeEventListener("touchmove", preventScrollInput);
      scrollElement.removeEventListener("scroll", preserveScrollPosition);
      scrollElement.scrollTop = lockedScrollTop.current;
    };
  }, [locked, scroll]);

  return null;
}

function ScrollCameraRig({ selectedFormId, onFocusReady }: { selectedFormId: OrunFormId | null; onFocusReady: (id: OrunFormId) => void }) {
  const scroll = useScroll();
  const { camera, size } = useThree();
  const targetPosition = useMemo(() => new THREE.Vector3(), []);
  const targetLookAt = useMemo(() => new THREE.Vector3(), []);
  const terminalPosition = useMemo(() => new THREE.Vector3().fromArray(terminalCameraFrame.position), []);
  const terminalLookAt = useMemo(() => new THREE.Vector3().fromArray(terminalCameraFrame.lookAt), []);
  const smoothedLookAt = useRef(new THREE.Vector3().fromArray(ileAyeOpeningCamera.lookAt));
  const focusAnnounced = useRef<OrunFormId | null>(null);
  const selectedForm = getOrunForm(selectedFormId);

  useEffect(() => {
    if (!(camera instanceof THREE.PerspectiveCamera)) return;
    const nextFov = getResponsiveCameraFov(size.width, size.height);
    if (camera.fov === nextFov) return;
    camera.fov = nextFov;
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);

  useFrame((_state, delta) => {
    if (selectedForm) {
      targetPosition.fromArray(selectedForm.closeUpPosition);
      targetLookAt.fromArray(selectedForm.closeUpLookAt);
    } else {
      sampledFrame(scroll.offset, targetPosition, "position");
      sampledFrame(scroll.offset, targetLookAt, "lookAt");
      const terminalMix = smoothRange(scroll.offset, 0.94, 0.995);
      targetPosition.lerp(terminalPosition, terminalMix);
      targetLookAt.lerp(terminalLookAt, terminalMix);
    }
    camera.position.x = THREE.MathUtils.damp(camera.position.x, targetPosition.x, 3.1, delta);
    camera.position.y = THREE.MathUtils.damp(camera.position.y, targetPosition.y, 3.1, delta);
    camera.position.z = THREE.MathUtils.damp(camera.position.z, targetPosition.z, 3.1, delta);
    smoothedLookAt.current.x = THREE.MathUtils.damp(smoothedLookAt.current.x, targetLookAt.x, 3.6, delta);
    smoothedLookAt.current.y = THREE.MathUtils.damp(smoothedLookAt.current.y, targetLookAt.y, 3.6, delta);
    smoothedLookAt.current.z = THREE.MathUtils.damp(smoothedLookAt.current.z, targetLookAt.z, 3.6, delta);
    camera.lookAt(smoothedLookAt.current);

    if (selectedForm && focusAnnounced.current !== selectedForm.id && camera.position.distanceTo(targetPosition) < 0.09 && smoothedLookAt.current.distanceTo(targetLookAt) < 0.09) {
      focusAnnounced.current = selectedForm.id;
      onFocusReady(selectedForm.id);
    }
    if (!selectedForm) focusAnnounced.current = null;
  });

  return null;
}

function LandingParallax() {
  const scroll = useScroll();
  const input = useRef<LandingParallax>({ yaw: 0, pitch: 0 });
  const applied = useRef<LandingParallax>({ yaw: 0, pitch: 0 });
  const enabled = useRef(true);
  const orientationBaseline = useRef<{ beta: number; gamma: number } | null>(null);

  useEffect(() => {
    const supportsFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const disable = () => {
      enabled.current = false;
      input.current = { yaw: 0, pitch: 0 };
    };
    const onPointerMove = (event: PointerEvent) => {
      if (!enabled.current || !supportsFinePointer) return;
      input.current = pointerLandingParallax(event.clientX, event.clientY, window.innerWidth, window.innerHeight);
    };
    const onOrientation = (event: DeviceOrientationEvent) => {
      if (!enabled.current || supportsFinePointer || event.beta === null || event.gamma === null) return;
      const current = { beta: event.beta, gamma: event.gamma };
      if (!orientationBaseline.current) {
        orientationBaseline.current = current;
        return;
      }
      input.current = tiltLandingParallax(current.beta - orientationBaseline.current.beta, current.gamma - orientationBaseline.current.gamma);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (isIntroScrollKey(event.key)) disable();
    };
    const onScroll = () => {
      if (scroll.el.scrollTop > 2) disable();
    };

    scroll.el.addEventListener("wheel", disable, { passive: true });
    scroll.el.addEventListener("touchmove", disable, { passive: true });
    scroll.el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("deviceorientation", onOrientation, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    return () => {
      scroll.el.removeEventListener("wheel", disable);
      scroll.el.removeEventListener("touchmove", disable);
      scroll.el.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("deviceorientation", onOrientation);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [scroll]);

  useFrame(({ camera }, delta) => {
    const target = isLandingParallaxActive(!enabled.current, scroll.offset) ? input.current : { yaw: 0, pitch: 0 };
    applied.current.yaw = THREE.MathUtils.damp(applied.current.yaw, target.yaw, 6.2, delta);
    applied.current.pitch = THREE.MathUtils.damp(applied.current.pitch, target.pitch, 6.2, delta);
    camera.rotation.y += applied.current.yaw;
    camera.rotation.x += applied.current.pitch;
  });

  return null;
}

function RealmAtmosphere() {
  const scroll = useScroll();
  const { scene } = useThree();
  const earth = useMemo(() => new THREE.Color("#120b07"), []);
  const veil = useMemo(() => new THREE.Color("#170d2d"), []);
  const orun = useMemo(() => new THREE.Color("#0a0a1f"), []);
  const earthFog = useMemo(() => new THREE.Color("#120b07"), []);
  const veilFog = useMemo(() => new THREE.Color("#241442"), []);
  const orunFog = useMemo(() => new THREE.Color("#0a0a1f"), []);
  const baseBackground = useMemo(() => new THREE.Color(), []);
  const baseFog = useMemo(() => new THREE.Color(), []);
  const nextBackground = useMemo(() => new THREE.Color(), []);
  const nextFog = useMemo(() => new THREE.Color(), []);

  useFrame(() => {
    const veilMix = smoothRange(scroll.offset, 0.25, 0.55);
    const orunMix = smoothRange(scroll.offset, 0.7, 0.82);
    baseBackground.lerpColors(earth, veil, veilMix);
    baseFog.lerpColors(earthFog, veilFog, veilMix);
    nextBackground.lerpColors(baseBackground, orun, orunMix);
    nextFog.lerpColors(baseFog, orunFog, orunMix);
    scene.background = nextBackground;
    if (scene.fog instanceof THREE.Fog) {
      scene.fog.color.copy(nextFog);
      scene.fog.near = 4.5 - veilMix * 0.7 + orunMix * 1.2;
      scene.fog.far = 17 + veilMix * 2.4 + orunMix * 8;
    }
  });

  return null;
}

function createAbstractResistMotifGeometry(vertical = false) {
  const points: number[] = [];
  const motifSeeds: Array<[number, number, number]> = vertical
    ? [[-1.8, 0.9, 0.65], [-0.55, -0.2, 0.46], [0.75, 0.5, 0.55], [1.85, -0.72, 0.38]]
    : [[-5.8, -2.1, 0.58], [-3.2, 0.85, 0.42], [-0.6, -1.05, 0.68], [2.4, 0.95, 0.46], [5.1, -1.65, 0.55]];

  motifSeeds.forEach(([centerX, centerY, radius]) => {
    const vertices = [[centerX - radius, centerY], [centerX, centerY + radius], [centerX + radius, centerY], [centerX, centerY - radius]];
    for (let index = 0; index < vertices.length; index += 1) {
      const current = vertices[index];
      const next = vertices[(index + 1) % vertices.length];
      if (index === 2) continue;
      points.push(current[0], current[1], 0, next[0], next[1], 0);
    }
    points.push(centerX - radius * 0.45, centerY - radius * 0.1, 0, centerX + radius * 0.26, centerY + radius * 0.1, 0);
  });

  return new THREE.BufferGeometry().setAttribute("position", new THREE.Float32BufferAttribute(points, 3));
}

function RollingGround() {
  const geometry = useMemo(() => buildIleAyeTerrainGeometry(), []);

  return (
    <mesh geometry={geometry} rotation-x={-Math.PI / 2} position={[0, -1.18, -3.6]} receiveShadow>
      <meshStandardMaterial vertexColors roughness={ileAyeTerrainTreatment.roughness} metalness={ileAyeTerrainTreatment.metalness} />
    </mesh>
  );
}

function GroundPatternSignature() {
  const geometry = useMemo(() => createAbstractResistMotifGeometry(), []);
  return (
    <lineSegments geometry={geometry} position={[0, -1.08, -3.58]} rotation-x={-Math.PI / 2}>
      <lineBasicMaterial color="#d59a5b" transparent opacity={0.14} depthWrite={false} />
    </lineSegments>
  );
}

function HorizonSilhouettes() {
  const silhouetteMaterial = <meshStandardMaterial color="#170d0a" roughness={0.98} metalness={0} />;
  return (
    <group position={[0, -0.88, -9.15]}>
      <pointLight color="#e8a25c" position={[0.8, 2.6, -1.4]} intensity={12} distance={10} decay={2} />
      <mesh position={[-5.8, 0.1, 0.3]} scale={[2.9, 0.58, 1.12]} rotation={[0.08, -0.2, 0]}>{silhouetteMaterial}<dodecahedronGeometry args={[1, 0]} /></mesh>
      <mesh position={[-2.45, 0.15, 0.55]} scale={[2.15, 0.52, 0.94]} rotation={[0.04, 0.14, 0]}>{silhouetteMaterial}<dodecahedronGeometry args={[1, 0]} /></mesh>
      <mesh position={[4.15, 0.18, 0.5]} scale={[3.25, 0.72, 1.14]} rotation={[0.04, -0.13, 0]}>{silhouetteMaterial}<dodecahedronGeometry args={[1, 0]} /></mesh>
      <mesh position={[0.72, -0.02, 0.68]} scale={[1.2, 0.3, 0.75]} rotation={[0.1, 0.33, 0]}>{silhouetteMaterial}<dodecahedronGeometry args={[1, 0]} /></mesh>
    </group>
  );
}

type StandingStoneProps = {
  position: [number, number, number];
  height: number;
  radius: number;
  rotation?: [number, number, number];
  color?: string;
};

function StandingStone({ position, height, radius, rotation = [0, 0, 0], color = "#171416" }: StandingStoneProps) {
  const geometry = useMemo(() => {
    const profile = [
      new THREE.Vector2(0, 0),
      new THREE.Vector2(radius * 0.9, height * 0.025),
      new THREE.Vector2(radius, height * 0.18),
      new THREE.Vector2(radius * 0.74, height * 0.54),
      new THREE.Vector2(radius * 0.58, height * 0.86),
      new THREE.Vector2(radius * 0.28, height * 0.975),
      new THREE.Vector2(0, height),
    ];
    return new THREE.LatheGeometry(profile, 7);
  }, [height, radius]);

  return (
    <group position={position} rotation={rotation}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshStandardMaterial color={color} roughness={0.9} metalness={0.08} flatShading />
      </mesh>
      <mesh position={[0, height * 0.99, 0]} rotation={[0.18, 0.42, 0]} scale={[radius * 0.62, height * 0.09, radius * 0.62]}>
        <dodecahedronGeometry args={[1, 0]} />
        <meshStandardMaterial color="#211c20" roughness={0.84} metalness={0.1} flatShading />
      </mesh>
    </group>
  );
}

function ShrineStoneCircle() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);

  useFrame(() => {
    const visibility = 1 - smoothRange(scroll.offset, 0.34, 0.56);
    group.current.visible = visibility > 0.02;
  });

  return (
    <group ref={group}>
      <StandingStone position={[-2.15, -1.14, 0.18]} height={2.85} radius={0.48} rotation={[0.08, -0.16, 0.11]} />
      <StandingStone position={[2.16, -1.15, -0.34]} height={3.3} radius={0.52} rotation={[-0.05, 0.3, -0.08]} color="#161215" />
      <StandingStone position={[-1.1, -1.13, -2.72]} height={2.18} radius={0.38} rotation={[0.1, 0.62, 0.05]} />
      <StandingStone position={[1.14, -1.12, -3.18]} height={2.42} radius={0.4} rotation={[-0.09, -0.42, 0.1]} color="#151216" />
      <StandingStone position={[0.08, -1.14, -4.45]} height={1.62} radius={0.34} rotation={[0.06, 0.08, -0.06]} />
    </group>
  );
}

function VeilThresholdGate() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    const reveal = smoothRange(scroll.offset, 0.22, 0.38) * (1 - smoothRange(scroll.offset, 0.58, 0.72));
    group.current.visible = reveal > 0.02;
    group.current.position.y = Math.sin(clock.elapsedTime * 0.14) * 0.025;
  });

  return (
    <group ref={group} position={[0, 0, -3.05]}>
      <StandingStone position={[-2.12, -1.18, 0]} height={5.34} radius={0.46} rotation={[0.035, 0.16, 0.025]} color="#181326" />
      <StandingStone position={[2.12, -1.18, 0]} height={5.34} radius={0.46} rotation={[-0.035, -0.16, -0.025]} color="#181326" />
      <mesh position={[0, 3.82, 0]} rotation={[0, 0.035, 0]} scale={[1, 1, 1]}>
        <boxGeometry args={[3.82, 0.16, 0.38]} />
        <meshStandardMaterial color="#201a31" roughness={0.72} metalness={0.16} emissive="#1a1330" emissiveIntensity={0.42} />
      </mesh>
      <mesh position={[0, -1.07, 0]} scale={[2.45, 0.14, 0.72]}>
        <cylinderGeometry args={[1, 1, 1, 8]} />
        <meshStandardMaterial color="#161221" roughness={0.82} metalness={0.12} />
      </mesh>
    </group>
  );
}

function VeilPatternSignature() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const material = useRef<THREE.LineBasicMaterial>(null!);
  const geometry = useMemo(() => createAbstractResistMotifGeometry(true), []);

  useFrame(({ clock }) => {
    const reveal = smoothRange(scroll.offset, 0.25, 0.55) * (1 - smoothRange(scroll.offset, 0.68, 0.8));
    group.current.scale.setScalar(0.84 + reveal * 0.2);
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.12) * 0.05;
    material.current.opacity = reveal * 0.14;
  });

  return (
    <group ref={group} position={[0, 3.5, -2.65]}>
      <lineSegments geometry={geometry}>
        <lineBasicMaterial ref={material} color="#b58ed6" transparent opacity={0} depthWrite={false} />
      </lineSegments>
    </group>
  );
}

function VeilRing() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const primary = useRef<THREE.MeshBasicMaterial>(null!);
  const echo = useRef<THREE.MeshBasicMaterial>(null!);

  useFrame(({ clock }) => {
    const threshold = smoothRange(scroll.offset, 0.25, 0.55);
    const dissolve = 1 - smoothRange(scroll.offset, 0.68, 0.8);
    const reveal = threshold * dissolve;
    group.current.visible = reveal > 0.002;
    group.current.rotation.z = clock.elapsedTime * 0.1;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.13) * 0.08;
    group.current.scale.setScalar(0.82 + reveal * 0.24 + Math.sin(clock.elapsedTime * 0.75) * 0.018);
    primary.current.opacity = reveal * 0.58;
    echo.current.opacity = reveal * 0.16;
  });

  return (
    <group ref={group} position={[0, 4.2, -3.15]} rotation={[0.18, 0, 0]}>
      <mesh>
        <torusGeometry args={[1.72, 0.024, 10, 96]} />
        <meshBasicMaterial ref={primary} color="#c8b3ef" transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh rotation={[0.18, 0.42, 0.18]} scale={[1.28, 0.74, 1]}>
        <torusGeometry args={[1.72, 0.012, 8, 84]} />
        <meshBasicMaterial ref={echo} color="#d6bf83" transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

function updateSparkleAttributes(points: SparklePoints, color: THREE.Color, opacity: number) {
  const colorAttribute = points.geometry.getAttribute("color") as THREE.BufferAttribute | undefined;
  const opacityAttribute = points.geometry.getAttribute("opacity") as THREE.BufferAttribute | undefined;
  if (colorAttribute) {
    for (let index = 0; index < colorAttribute.count; index += 1) colorAttribute.setXYZ(index, color.r, color.g, color.b);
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
  const lastMix = useRef({ threshold: -1, cosmic: -1 });

  useFrame(({ clock }) => {
    const threshold = smoothRange(scroll.offset, 0.25, 0.55);
    const cosmic = smoothRange(scroll.offset, 0.7, 0.82);
    const dustRise = (clock.elapsedTime * ileAyeDustField.riseSpeed) % ileAyeDustField.riseDistance;
    const veilDrift = (clock.elapsedTime * (0.085 + threshold * 0.19)) % 1.8;
    earthGroup.current.position.y = ileAyeDustField.position[1] + dustRise;
    veilGroup.current.position.y = (veilDrift * 1.55) - 0.55;
    earthGroup.current.rotation.y = Math.sin(clock.elapsedTime * 0.06) * 0.12;
    veilGroup.current.rotation.y = -clock.elapsedTime * 0.028;
    if (Math.abs(lastMix.current.threshold - threshold) > 0.002 || Math.abs(lastMix.current.cosmic - cosmic) > 0.002) {
      updateSparkleAttributes(earthParticles.current, warmColor, 0.72 * (1 - threshold * 0.9) * (1 - cosmic));
      particleColor.lerpColors(warmColor, violetColor, threshold);
      updateSparkleAttributes(veilParticles.current, particleColor, 0.84 * threshold * (1 - cosmic));
      lastMix.current = { threshold, cosmic };
    }
  });

  return (
    <>
      <group ref={earthGroup} position={ileAyeDustField.position}>
        <Sparkles ref={earthParticles} count={ileAyeDustField.count} size={ileAyeDustField.size} speed={0.2} color="#e8a25c" opacity={0.72} scale={ileAyeDustField.scale} />
      </group>
      <group ref={veilGroup} position={[0, -0.55, -2.4]}>
        <Sparkles ref={veilParticles} count={1400} size={2} speed={1.2} color="#e8a25c" opacity={0} scale={[11.8, 5.5, 9.8]} />
      </group>
    </>
  );
}

function GroundDustLayer() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);

  useFrame(({ clock }) => {
    const earthVisibility = 1 - smoothRange(scroll.offset, 0.26, 0.5);
    group.current.visible = earthVisibility > 0.02;
    group.current.position.y = ileAyeGroundDust.position[1] + Math.sin(clock.elapsedTime * 0.22) * 0.025;
  });

  return (
    <group ref={group} position={ileAyeGroundDust.position}>
      <Sparkles count={ileAyeGroundDust.count} size={ileAyeGroundDust.size} speed={0.12} color="#e8a25c" opacity={0.62} scale={ileAyeGroundDust.scale} />
    </group>
  );
}

function OrunParticles() {
  const scroll = useScroll();
  const particles = useRef<SparklePoints>(null!);
  const group = useRef<THREE.Group>(null!);
  const color = useMemo(() => new THREE.Color("#b6b8ee"), []);
  const lastReveal = useRef(-1);

  useFrame(({ clock }) => {
    const reveal = smoothRange(scroll.offset, 0.7, 0.82);
    group.current.rotation.y = clock.elapsedTime * 0.008;
    group.current.rotation.x = Math.sin(clock.elapsedTime * 0.03) * 0.05;
    if (Math.abs(lastReveal.current - reveal) > 0.002) {
      updateSparkleAttributes(particles.current, color, 0.72 * reveal);
      lastReveal.current = reveal;
    }
  });

  return (
    <group ref={group} position={[0, 8, -4.8]}>
      <Sparkles ref={particles} count={300} size={4} speed={0.1} color="#b6b8ee" opacity={0} scale={[15, 9, 10]} />
    </group>
  );
}

type ConstellationDefinition = {
  id: string;
  position: [number, number, number];
  scale: number;
  color: string;
  points: Array<[number, number, number]>;
  links: Array<[number, number]>;
};

const constellationDefinitions: ConstellationDefinition[] = [
  {
    id: "threshold-diamond",
    position: [-2.7, 1.05, 0.12],
    scale: 1.18,
    color: "#f4d35e",
    points: [[-1.05, 0.02, 0], [-0.24, 0.82, 0.04], [0.84, 0.48, -0.02], [0.4, -0.56, 0.02], [-0.72, -0.48, -0.01]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [4, 0], [0, 3]],
  },
  {
    id: "ascending-thread",
    position: [0.15, 1.5, -0.12],
    scale: 0.92,
    color: "#4fd1c5",
    points: [[-0.98, -0.55, 0.01], [-0.32, 0.12, 0], [0.4, 0.87, -0.03], [1.02, 0.32, 0.02], [0.62, -0.6, 0]],
    links: [[0, 1], [1, 2], [2, 3], [3, 4], [1, 4]],
  },
  {
    id: "quiet-orbit",
    position: [2.65, 1.62, 0.18],
    scale: 0.88,
    color: "#c65ce3",
    points: [[-0.86, 0.05, 0], [-0.18, 0.72, -0.04], [0.77, 0.2, 0.02], [0.12, -0.72, 0], [-0.28, 0.08, 0.05]],
    links: [[0, 1], [1, 2], [2, 3], [3, 0], [0, 4], [2, 4]],
  },
];

function createConstellationGeometries(definition: ConstellationDefinition) {
  const pointGeometry = new THREE.BufferGeometry().setAttribute(
    "position",
    new THREE.Float32BufferAttribute(definition.points.flat(), 3),
  );
  const linePositions: number[] = [];
  definition.links.forEach(([fromIndex, toIndex]) => {
    const from = definition.points[fromIndex];
    const to = definition.points[toIndex];
    if (!from || !to) return;
    linePositions.push(...from, ...to);
  });
  const lineGeometry = new THREE.BufferGeometry().setAttribute(
    "position",
    new THREE.Float32BufferAttribute(linePositions, 3),
  );
  return { pointGeometry, lineGeometry };
}

function ConstellationField() {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const points = useRef<THREE.Object3D[]>([]);
  const lines = useRef<THREE.Object3D[]>([]);
  const geometries = useMemo(() => constellationDefinitions.map(createConstellationGeometries), []);
  const materials = useMemo(() => constellationDefinitions.map((definition) => ({
    points: new THREE.PointsMaterial({ color: definition.color, size: 0.11, sizeAttenuation: true, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
    lines: new THREE.LineBasicMaterial({ color: definition.color, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }),
  })), []);

  useEffect(() => () => {
    geometries.forEach(({ pointGeometry, lineGeometry }) => {
      pointGeometry.dispose();
      lineGeometry.dispose();
    });
    materials.forEach(({ points: pointMaterial, lines: lineMaterial }) => {
      pointMaterial.dispose();
      lineMaterial.dispose();
    });
  }, [geometries, materials]);

  useFrame(({ clock }) => {
    const reveal = smoothRange(scroll.offset, 0.7, 0.82);
    group.current.visible = reveal > 0.002;
    group.current.position.y = 8.34 + Math.sin(clock.elapsedTime * 0.13) * 0.06;
    group.current.rotation.y = clock.elapsedTime * 0.012;
    group.current.rotation.z = Math.sin(clock.elapsedTime * 0.07) * 0.008;
    constellationDefinitions.forEach((definition, index) => {
      const pointCloud = points.current[index];
      const lineMesh = lines.current[index];
      if (!(pointCloud instanceof THREE.Points) || !(lineMesh instanceof THREE.LineSegments)) return;
      const pulse = 0.86 + Math.sin(clock.elapsedTime * 0.42 + index * 1.7) * 0.14;
      if (pointCloud.material instanceof THREE.PointsMaterial) pointCloud.material.opacity = reveal * 0.72 * pulse;
      if (lineMesh.material instanceof THREE.LineBasicMaterial) lineMesh.material.opacity = reveal * 0.28;
    });
  });

  return (
    <group ref={group} position={[0, 8.34, -7.05]} renderOrder={2}>
      {constellationDefinitions.map((definition, index) => (
        <group key={definition.id} position={definition.position} scale={definition.scale}>
          <points ref={(node) => { if (node) points.current[index] = node; }} geometry={geometries[index]?.pointGeometry} frustumCulled={false}>
            <primitive object={materials[index]?.points} attach="material" />
          </points>
          <lineSegments ref={(node) => { if (node) lines.current[index] = node; }} geometry={geometries[index]?.lineGeometry} frustumCulled={false}>
            <primitive object={materials[index]?.lines} attach="material" />
          </lineSegments>
        </group>
      ))}
    </group>
  );
}

function LightForm({
  color,
  id,
  position,
  revealAt,
  motion,
  selectedFormId,
  onSelect,
}: {
  color: string;
  id: OrunFormId;
  position: [number, number, number];
  revealAt: number;
  motion: Motion;
  selectedFormId: OrunFormId | null;
  onSelect: (id: OrunFormId) => void;
}) {
  const scroll = useScroll();
  const group = useRef<THREE.Group>(null!);
  const light = useRef<THREE.PointLight>(null!);
  const coreMaterial = useRef<THREE.MeshStandardMaterial>(null!);
  const lightningState = useRef({ jumpIndex: -1, nextJumpAt: 0, flashUntil: 0, offset: new THREE.Vector3() });
  const selectable = useRef(false);
  const hovered = useRef(false);

  useEffect(() => () => {
    if (document.body.style.cursor === "pointer") document.body.style.cursor = "";
  }, []);

  useFrame(({ clock }) => {
    const reveal = smoothRange(scroll.offset, revealAt, Math.min(1, revealAt + 0.11));
    const time = clock.elapsedTime;
    const baseScale = 0.1 + reveal * 0.7;
    const interactionScale = hovered.current ? 1.1 : 1;
    selectable.current = reveal > 0.7 && selectedFormId === null;
    group.current.visible = reveal > 0.002;
    group.current.position.set(position[0], position[1], position[2]);

    if (motion === "sharp") {
      const state = lightningState.current;
      if (time >= state.nextJumpAt) {
        state.jumpIndex += 1;
        const x = (deterministicNoise(state.jumpIndex, 0) - 0.5) * 0.85;
        const y = (deterministicNoise(state.jumpIndex, 1) - 0.5) * 0.58;
        const z = (deterministicNoise(state.jumpIndex, 2) - 0.5) * 0.34;
        state.offset.set(x, y, z);
        state.flashUntil = time + 0.055 + deterministicNoise(state.jumpIndex, 3) * 0.05;
        state.nextJumpAt = time + 0.28 + deterministicNoise(state.jumpIndex, 4) * 0.62;
      }
      const flashing = time < state.flashUntil;
      group.current.position.add(state.offset);
      group.current.scale.setScalar(baseScale * (flashing ? 1.16 : 0.96) * interactionScale);
      group.current.rotation.set(deterministicNoise(state.jumpIndex, 5) * 0.65 - 0.32, deterministicNoise(state.jumpIndex, 6) * Math.PI * 2, deterministicNoise(state.jumpIndex, 7) * 0.65 - 0.32);
      light.current.intensity = flashing ? 13.5 : 3.8;
      coreMaterial.current.emissiveIntensity = flashing ? 6.4 : 2.2;
    } else if (motion === "flowing") {
      const flow = time * 0.34;
      group.current.position.x += Math.sin(flow) * 0.56 + Math.sin(flow * 0.43 + 1.4) * 0.22;
      group.current.position.y += Math.cos(flow * 0.88) * 0.25;
      group.current.position.z += Math.sin(flow * 0.57) * 0.16;
      group.current.scale.setScalar(baseScale * (0.96 + Math.sin(flow * 0.74) * 0.04) * interactionScale);
      group.current.rotation.set(0.16 + Math.sin(flow) * 0.1, flow * 0.92, Math.sin(flow * 0.78) * 0.24);
      light.current.intensity = 5.4 + Math.sin(flow * 0.86) * 0.8;
      coreMaterial.current.emissiveIntensity = 2.75 + Math.sin(flow * 0.86) * 0.24;
    } else {
      const breath = 0.5 + 0.5 * Math.sin(time * 0.56);
      group.current.position.y += Math.sin(time * 0.28) * 0.018;
      group.current.position.x += Math.cos(time * 0.22) * 0.012;
      group.current.scale.setScalar(baseScale * (0.93 + breath * 0.15) * interactionScale);
      group.current.rotation.y = time * 0.045;
      light.current.intensity = 5.7 + breath * 3.1;
      coreMaterial.current.emissiveIntensity = 3.1 + breath * 2.7;
    }
  });

  const selectForm = () => {
    if (!selectable.current) return;
    onSelect(id);
  };
  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    if (!selectable.current) return;
    hovered.current = true;
    document.body.style.cursor = "pointer";
  };
  const handlePointerOut = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation();
    hovered.current = false;
    if (document.body.style.cursor === "pointer") document.body.style.cursor = "";
  };
  const handlePointerClick = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation();
    selectForm();
  };

  return (
    <group
      ref={group}
      position={position}
      onPointerDown={(event) => event.stopPropagation()}
      onClick={handlePointerClick}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      {motion === "sharp" && (
        <>
          <mesh rotation={[0.45, 0.2, 0.7]} scale={[1.15, 0.3, 0.3]}><tetrahedronGeometry args={[0.72, 1]} /><meshStandardMaterial ref={coreMaterial} color={color} emissive={color} emissiveIntensity={3} roughness={0.25} /></mesh>
          <mesh rotation={[-0.3, 1.2, -0.4]} scale={[0.95, 0.2, 0.2]}><tetrahedronGeometry args={[0.86, 1]} /><meshBasicMaterial color={color} transparent opacity={0.74} /></mesh>
        </>
      )}
      {motion === "flowing" && (
        <>
          <mesh rotation={[Math.PI / 2, 0.1, 0]}><torusGeometry args={[0.78, 0.055, 10, 80]} /><meshStandardMaterial ref={coreMaterial} color={color} emissive={color} emissiveIntensity={2.8} roughness={0.2} /></mesh>
          <mesh rotation={[Math.PI / 2, 1.35, 0.4]} scale={[0.67, 1.3, 0.67]}><torusGeometry args={[0.78, 0.035, 10, 80]} /><meshBasicMaterial color={color} transparent opacity={0.68} /></mesh>
          <mesh scale={0.24}><sphereGeometry args={[1, 28, 28]} /><meshBasicMaterial color="#d8ffff" transparent opacity={0.82} /></mesh>
        </>
      )}
      {motion === "pulsing" && (
        <>
          <mesh><icosahedronGeometry args={[0.72, 3]} /><meshStandardMaterial ref={coreMaterial} color={color} emissive={color} emissiveIntensity={3.7} roughness={0.16} metalness={0.08} /></mesh>
          <mesh rotation={[Math.PI / 2, 0, 0]} scale={1.35}><torusGeometry args={[0.68, 0.022, 8, 96]} /><meshBasicMaterial color={color} transparent opacity={0.72} /></mesh>
        </>
      )}
      <pointLight ref={light} color={color} intensity={0} distance={7} decay={2} />
      <mesh onClick={handlePointerClick} onPointerOver={handlePointerOver} onPointerOut={handlePointerOut}>
        <sphereGeometry args={[1.25, 20, 20]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
    </group>
  );
}

function OrunLightForms({ selectedFormId, onSelect }: { selectedFormId: OrunFormId | null; onSelect: (id: OrunFormId) => void }) {
  return (
    <>
      {orunForms.map((form) => (
        <LightForm
          key={form.id}
          color={form.color}
          id={form.id}
          motion={form.motion}
          position={form.position}
          revealAt={form.revealAt}
          selectedFormId={selectedFormId}
          onSelect={onSelect}
        />
      ))}
    </>
  );
}

function OrunSelectionAvailability({ selectedFormId, onAvailabilityChange }: { selectedFormId: OrunFormId | null; onAvailabilityChange: (available: boolean) => void }) {
  const scroll = useScroll();
  const priorAvailability = useRef<boolean | null>(null);

  useFrame(() => {
    const available = scroll.offset >= 0.81 && selectedFormId === null;
    if (priorAvailability.current === available) return;
    priorAvailability.current = available;
    onAvailabilityChange(available);
  });

  return null;
}

function OrunSelectionControls({ available, onSelect }: { available: boolean; onSelect: (id: OrunFormId) => void }) {
  return (
    <aside className={`orun-selection-controls ${available ? "is-available" : ""}`} aria-label="Select an Òrun light-form" aria-hidden={!available}>
      <span className="orun-selection-controls__hint">Select a presence</span>
      <div className="orun-selection-controls__buttons">
        {orunForms.map((form, index) => (
          <button
            key={form.id}
            className={`orun-selection-control orun-selection-control--${form.id}`}
            type="button"
            aria-label={`View ${form.praiseName}`}
            disabled={!available}
            onClick={() => onSelect(form.id)}
          >
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
          </button>
        ))}
      </div>
    </aside>
  );
}

const orunAltarLayouts = [
  { id: "gold-altar", position: [-2.25, 7.39, -3.45] as [number, number, number], revealAt: 0.73, color: "#493b28", rotation: 0.2 },
  { id: "teal-altar", position: [0, 7.87, -4.15] as [number, number, number], revealAt: 0.82, color: "#1e4649", rotation: -0.14 },
  { id: "violet-altar", position: [2.25, 8.28, -4.85] as [number, number, number], revealAt: 0.91, color: "#412044", rotation: 0.36 },
];

function OrunAltars() {
  const scroll = useScroll();
  const altars = useRef<Array<THREE.Group | null>>([]);

  useFrame(({ clock }) => {
    orunAltarLayouts.forEach((altar, index) => {
      const group = altars.current[index];
      if (!group) return;
      const reveal = smoothRange(scroll.offset, altar.revealAt, Math.min(1, altar.revealAt + 0.11));
      group.visible = reveal > 0.002;
      const scale = 0.72 + reveal * 0.28;
      group.scale.setScalar(scale);
      group.rotation.y = altar.rotation + Math.sin(clock.elapsedTime * 0.16 + index) * 0.035;
    });
  });

  return (
    <>
      {orunAltarLayouts.map((altar, index) => (
        <group key={altar.id} ref={(node) => { altars.current[index] = node; }} position={altar.position}>
          <mesh receiveShadow>
            <cylinderGeometry args={[1.02, 1.22, 0.18, 6]} />
            <meshStandardMaterial color="#101020" roughness={0.76} metalness={0.16} />
          </mesh>
          <mesh position={[0, 0.15, 0]} rotation={[0, Math.PI / 6, 0]}>
            <cylinderGeometry args={[0.74, 0.84, 0.12, 6]} />
            <meshStandardMaterial color={altar.color} roughness={0.58} metalness={0.28} emissive={altar.color} emissiveIntensity={0.28} />
          </mesh>
          <mesh position={[0, 0.245, 0]}>
            <cylinderGeometry args={[0.42, 0.52, 0.06, 6]} />
            <meshStandardMaterial color="#171427" roughness={0.52} metalness={0.34} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function lightLabelOpacity(offset: number, trigger: number) {
  const proximity = THREE.MathUtils.clamp(1 - Math.abs(offset - trigger) / 0.15, 0, 1);
  return THREE.MathUtils.smootherstep(proximity, 0, 1);
}

function OrunLabelOverlay() {
  const scroll = useScroll();
  const labels = useRef<Array<HTMLParagraphElement | null>>([]);

  useFrame(() => {
    orunLabelSlots.forEach((slot, index) => {
      const label = labels.current[index];
      if (!label) return;
      const opacity = lightLabelOpacity(scroll.offset, slot.trigger);
      label.style.opacity = opacity.toFixed(3);
      label.style.setProperty("--label-y", `${(1 - opacity) * 12}px`);
      label.style.visibility = opacity > 0.002 ? "visible" : "hidden";
    });
  });

  return (
    <Html fullscreen style={{ pointerEvents: "none" }}>
      <aside className="light-form-labels" aria-label="Òrun praise-name text slots">
        {orunLabelSlots.map((slot, index) => (
          <p
            key={slot.id}
            ref={(node) => { labels.current[index] = node; }}
            className={`light-form-label light-form-label--${slot.id}`}
          >
            {slot.text}
          </p>
        ))}
      </aside>
    </Html>
  );
}

const editorialBeats = [
  { realm: "Ilé-Ayé", caption: "The earth remembers the shape of light.", index: "01" },
  { realm: "The Veil", caption: "Ascend slowly. The veil is listening.", index: "02" },
  { realm: "Òrun", caption: "A horizon made of breath and stars.", index: "03" },
] as const;

function EditorialOverlay() {
  const scroll = useScroll();
  const realm = useRef<HTMLSpanElement>(null!);
  const caption = useRef<HTMLParagraphElement>(null!);
  const index = useRef<HTMLSpanElement>(null!);
  const progress = useRef<HTMLSpanElement>(null!);
  const markers = useRef<Array<HTMLSpanElement | null>>([]);
  const previousBeat = useRef(-1);

  useFrame(() => {
    const beat = scroll.offset < 0.32 ? 0 : scroll.offset < 0.72 ? 1 : 2;
    if (previousBeat.current !== beat) {
      realm.current.textContent = editorialBeats[beat].realm;
      caption.current.textContent = editorialBeats[beat].caption;
      index.current.textContent = editorialBeats[beat].index;
      markers.current.forEach((marker, markerIndex) => {
        if (marker) marker.dataset.active = String(markerIndex === beat);
      });
      previousBeat.current = beat;
    }
    progress.current.style.transform = `scaleY(${THREE.MathUtils.clamp(scroll.offset, 0.018, 1).toFixed(3)})`;
  });

  return (
    <Html fullscreen style={{ pointerEvents: "none" }}>
      <section className="editorial-overlay" aria-label="Òrun / Ilé-Ayé journey context">
        <header className="editorial-masthead">
          <span className="solar-glyph" aria-hidden="true"><i /><i /><i /><i /><b /></span>
          <div>
            <p className="editorial-kicker">A LIGHT INSTALLATION</p>
            <h1>Òrun <em>/</em> Ilé-Ayé</h1>
          </div>
        </header>
        <aside className="editorial-caption" aria-live="polite">
          <span ref={realm} className="editorial-realm">Ilé-Ayé</span>
          <p ref={caption}>The earth remembers the shape of light.</p>
        </aside>
        <aside className="journey-index" aria-label="Journey position">
          <span ref={index} className="journey-index__number">01</span>
          <span className="journey-index__rule" aria-hidden="true"><i ref={progress} /></span>
          <span className="journey-index__markers" aria-hidden="true">
            {[0, 1, 2].map((marker) => <i key={marker} ref={(node) => { markers.current[marker] = node; }} data-active={marker === 0} />)}
          </span>
          <span className="journey-index__total">03</span>
        </aside>
      </section>
    </Html>
  );
}

function EditorialScrollDriver() {
  const scroll = useScroll();
  const previousBeat = useRef(-1);
  const progress = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    progress.current = document.querySelector<HTMLSpanElement>("[data-editorial-progress]");
  }, []);

  useFrame(() => {
    const beat = scroll.offset < 0.32 ? 0 : scroll.offset < 0.72 ? 1 : 2;
    if (previousBeat.current !== beat) {
      const chrome = document.querySelector<HTMLElement>("[data-editorial-chrome]");
      if (chrome) {
        const realm = chrome.querySelector<HTMLElement>("[data-editorial-realm]");
        const caption = chrome.querySelector<HTMLElement>("[data-editorial-caption]");
        const index = chrome.querySelector<HTMLElement>("[data-editorial-index]");
        if (realm) realm.textContent = editorialBeats[beat].realm;
        if (caption) caption.textContent = editorialBeats[beat].caption;
        if (index) index.textContent = editorialBeats[beat].index;
        chrome.querySelectorAll<HTMLElement>("[data-editorial-marker]").forEach((marker, markerIndex) => {
          marker.dataset.active = String(markerIndex === beat);
        });
      }
      previousBeat.current = beat;
    }
    const progressNode = progress.current ?? document.querySelector<HTMLSpanElement>("[data-editorial-progress]");
    if (progressNode) progressNode.style.transform = `scaleY(${THREE.MathUtils.clamp(scroll.offset, 0.018, 1).toFixed(3)})`;
  });

  return null;
}

function EditorialChrome() {
  return (
    <section className="editorial-overlay" data-editorial-chrome aria-label="Òrun / Ilé-Ayé journey context">
      <header className="editorial-masthead">
        <span className="solar-glyph" aria-hidden="true"><i /><i /><i /><i /><b /></span>
        <div>
          <p className="editorial-kicker">A LIGHT INSTALLATION</p>
          <h1>Òrun <em>/</em> Ilé-Ayé</h1>
        </div>
      </header>
      <aside className="editorial-caption" aria-live="polite">
        <span data-editorial-realm className="editorial-realm">Ilé-Ayé</span>
        <p data-editorial-caption>The earth remembers the shape of light.</p>
      </aside>
      <aside className="journey-index" aria-label="Journey position">
        <span data-editorial-index className="journey-index__number">01</span>
        <span className="journey-index__rule" aria-hidden="true"><i data-editorial-progress /></span>
        <span className="journey-index__markers" aria-hidden="true">
          {[0, 1, 2].map((marker) => <i key={marker} data-editorial-marker data-active={marker === 0} />)}
        </span>
        <span className="journey-index__total">03</span>
      </aside>
    </section>
  );
}

const backdropVertexShader = `
  varying vec3 vDirection;
  void main() {
    vDirection = normalize(position);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

function createBackdropMaterial(fragmentShader: string) {
  return new THREE.ShaderMaterial({
    vertexShader: backdropVertexShader,
    fragmentShader,
    uniforms: { uTime: { value: 0 }, uOpacity: { value: 0 } },
    transparent: true,
    side: THREE.BackSide,
    depthWrite: false,
  });
}

const earthSkyFragment = `
  varying vec3 vDirection;
  uniform float uTime;
  uniform float uOpacity;
  void main() {
    float horizon = smoothstep(-0.32, 0.68, vDirection.y);
    vec3 low = vec3(0.22, 0.075, 0.022);
    vec3 high = vec3(0.035, 0.020, 0.015);
    float breathing = 0.025 * sin(uTime * 0.055 + vDirection.x * 2.3);
    vec3 color = mix(low, high, horizon + breathing);
    gl_FragColor = vec4(color, uOpacity);
  }
`;

const veilSkyFragment = `
  varying vec3 vDirection;
  uniform float uTime;
  uniform float uOpacity;
  void main() {
    float ribbon = 0.5 + 0.5 * sin(vDirection.x * 5.0 + vDirection.y * 4.0 + uTime * 0.075);
    float horizon = smoothstep(-0.5, 0.7, vDirection.y);
    vec3 indigo = vec3(0.10, 0.055, 0.22);
    vec3 olive = vec3(0.14, 0.145, 0.09);
    vec3 color = mix(indigo, olive, ribbon * 0.42 + horizon * 0.16);
    gl_FragColor = vec4(color, uOpacity * 0.84);
  }
`;

const orunSkyFragment = `
  varying vec3 vDirection;
  uniform float uTime;
  uniform float uOpacity;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
  void main() {
    vec2 coordinate = vDirection.xy * 92.0 + vec2(vDirection.z * 37.0, vDirection.z * 63.0);
    vec2 cell = floor(coordinate);
    float star = step(0.992, hash(cell));
    float flicker = 0.72 + 0.28 * sin(uTime * 0.55 + hash(cell) * 14.0);
    float nebula = 0.5 + 0.5 * sin(vDirection.x * 4.0 - vDirection.z * 3.0 + uTime * 0.025);
    vec3 deep = vec3(0.012, 0.012, 0.075);
    vec3 cloud = vec3(0.055, 0.026, 0.105) * nebula * 0.52;
    vec3 starColor = mix(vec3(0.24, 0.72, 0.78), vec3(0.95, 0.68, 0.38), hash(cell + 4.7));
    gl_FragColor = vec4(deep + cloud + starColor * star * flicker, uOpacity);
  }
`;

function RealmBackdrops() {
  const scroll = useScroll();
  const earthShell = useRef<THREE.Group>(null!);
  const veilShell = useRef<THREE.Group>(null!);
  const orunShell = useRef<THREE.Group>(null!);
  const earthMaterial = useMemo(() => createBackdropMaterial(earthSkyFragment), []);
  const veilMaterial = useMemo(() => createBackdropMaterial(veilSkyFragment), []);
  const orunMaterial = useMemo(() => createBackdropMaterial(orunSkyFragment), []);

  useFrame(({ camera, clock }) => {
    const veilMix = smoothRange(scroll.offset, 0.25, 0.55);
    const orunMix = smoothRange(scroll.offset, 0.7, 0.82);
    earthMaterial.uniforms.uTime.value = clock.elapsedTime;
    veilMaterial.uniforms.uTime.value = clock.elapsedTime;
    orunMaterial.uniforms.uTime.value = clock.elapsedTime;
    earthMaterial.uniforms.uOpacity.value = 0.92 * (1 - veilMix);
    veilMaterial.uniforms.uOpacity.value = 0.9 * veilMix * (1 - orunMix);
    orunMaterial.uniforms.uOpacity.value = 0.94 * orunMix;

    earthShell.current.position.set(camera.position.x * 0.055, camera.position.y * 0.03, camera.position.z * 0.055);
    veilShell.current.position.set(camera.position.x * 0.075, camera.position.y * 0.05, camera.position.z * 0.075);
    orunShell.current.position.set(camera.position.x * 0.1, camera.position.y * 0.07, camera.position.z * 0.1);
    earthShell.current.rotation.y = clock.elapsedTime * 0.004;
    veilShell.current.rotation.y = -clock.elapsedTime * 0.006;
    orunShell.current.rotation.y = clock.elapsedTime * 0.003;
  });

  return (
    <>
      <group ref={earthShell} renderOrder={-10}><mesh><sphereGeometry args={[27, 32, 20]} /><primitive object={earthMaterial} attach="material" /></mesh></group>
      <group ref={veilShell} renderOrder={-9}><mesh><sphereGeometry args={[28, 32, 20]} /><primitive object={veilMaterial} attach="material" /></mesh></group>
      <group ref={orunShell} renderOrder={-8}><mesh><sphereGeometry args={[29, 36, 24]} /><primitive object={orunMaterial} attach="material" /></mesh></group>
    </>
  );
}

function RealmAmbientAudio({ enabled, onReady, startRef }: { enabled: boolean; onReady: () => void; startRef: { current: (() => Promise<boolean>) | null } }) {
  const scroll = useScroll();
  const tracks = useRef<HTMLAudioElement[]>([]);

  useEffect(() => {
    tracks.current = realmAudioSources.map((source) => {
      const audio = new Audio(source);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      audio.hidden = true;
      audio.setAttribute("aria-hidden", "true");
      audio.dataset.realmAmbient = source;
      document.body.append(audio);
      return audio;
    });
    let cancelled = false;
    const readiness = tracks.current.map((track) => new Promise<void>((resolve) => {
      if (track.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        resolve();
        return;
      }
      const resolveOnce = () => resolve();
      track.addEventListener("canplay", resolveOnce, { once: true });
      track.addEventListener("error", resolveOnce, { once: true });
    }));
    void Promise.all(readiness).then(() => {
      if (!cancelled) onReady();
    });
    startRef.current = async () => {
      const results = await Promise.all(tracks.current.map(async (track) => {
        if (!track.paused) return true;
        try {
          await track.play();
          return true;
        } catch {
          return false;
        }
      }));
      return results.some(Boolean);
    };
    return () => {
      cancelled = true;
      startRef.current = null;
      tracks.current.forEach((track) => {
        track.pause();
        track.src = "";
        track.remove();
      });
      tracks.current = [];
    };
  }, [onReady, startRef]);

  useEffect(() => {
    if (enabled) startRef.current?.();
  }, [enabled, startRef]);

  useFrame((_state, delta) => {
    if (tracks.current.length === 0) return;

    const veilMix = smoothRange(scroll.offset, 0.24, 0.55);
    const orunMix = smoothRange(scroll.offset, 0.68, 0.82);
    const targets = enabled
      ? [1 - veilMix, veilMix * (1 - orunMix), orunMix]
      : [0, 0, 0];

    tracks.current.forEach((track, index) => {
      const fadeSpeed = enabled ? 1.45 : 4.2;
      track.volume = THREE.MathUtils.damp(track.volume, targets[index] * 0.19, fadeSpeed, delta);
      if (!enabled && track.volume < 0.01) {
        track.volume = 0;
        if (!track.paused) track.pause();
      }
    });
  });

  return null;
}

function DreiLoadingBridge({ onAssetsReady, onProgress }: { onAssetsReady: () => void; onProgress: (snapshot: LoadingProgressSnapshot) => void }) {
  const { active, loaded, progress, total } = useProgress();

  useEffect(() => {
    onProgress({ active, loaded, progress, total });
    if (!active) onAssetsReady();
  }, [active, loaded, onAssetsReady, onProgress, progress, total]);

  return null;
}

function JourneyEndMarker({ onEndChange }: { onEndChange: (atEnd: boolean) => void }) {
  const scroll = useScroll();
  const lastAtEnd = useRef(false);

  useFrame(() => {
    const atEnd = scroll.offset >= 0.985;
    if (atEnd === lastAtEnd.current) return;
    lastAtEnd.current = atEnd;
    onEndChange(atEnd);
  });

  return null;
}

function IleAyeScene({
  ambientEnabled,
  audioStartRef,
  onAssetsReady,
  onAudioReady,
  onAssetProgress,
  isAtJourneyEnd,
  onEndChange,
  selectedFormId,
  onSelectForm,
  onFocusReady,
  onSelectionAvailabilityChange,
}: {
  ambientEnabled: boolean;
  audioStartRef: { current: (() => Promise<boolean>) | null };
  onAssetsReady: () => void;
  onAudioReady: () => void;
  onAssetProgress: (snapshot: LoadingProgressSnapshot) => void;
  isAtJourneyEnd: boolean;
  onEndChange: (atEnd: boolean) => void;
  selectedFormId: OrunFormId | null;
  onSelectForm: (id: OrunFormId) => void;
  onFocusReady: (id: OrunFormId) => void;
  onSelectionAvailabilityChange: (available: boolean) => void;
}) {
  return (
    <>
      <fog attach="fog" args={["#120b07", 4.5, 17]} />
      <ScrollInteractionLock locked={selectedFormId !== null} />
      <DreiLoadingBridge onAssetsReady={onAssetsReady} onProgress={onAssetProgress} />
      <JourneyEndMarker onEndChange={onEndChange} />
      <ScrollCameraRig selectedFormId={selectedFormId} onFocusReady={onFocusReady} />
      <LandingParallax />
      <RealmAtmosphere />
      <RealmBackdrops />
      <RealmAmbientAudio enabled={ambientEnabled} onReady={onAudioReady} startRef={audioStartRef} />
      <hemisphereLight args={["#8f4822", "#100704", ileAyeTerrainTreatment.hemisphereIntensity]} />
      <directionalLight color="#e8a25c" position={[-4.5, 6.5, 2.4]} intensity={ileAyeTerrainTreatment.keyLightIntensity} castShadow />
      <pointLight color="#be642c" position={[1.8, 2.4, 0.8]} intensity={9} distance={9} decay={2} castShadow />
      <pointLight color="#6d2812" position={[-4, 0.4, -4]} intensity={2.4} distance={8} decay={2} />
      <RollingGround />
      <GroundPatternSignature />
      <HorizonSilhouettes />
      <ShrineStoneCircle />
      <ThresholdParticles />
      <GroundDustLayer />
      <VeilThresholdGate />
      <VeilPatternSignature />
      <OrunParticles />
      <ConstellationField />
      <OrunAltars />
      <OrunLightForms selectedFormId={selectedFormId} onSelect={onSelectForm} />
      <VeilRing />
      <OrunLabelOverlay />
      <OrunSelectionAvailability selectedFormId={selectedFormId} onAvailabilityChange={onSelectionAvailabilityChange} />
      <Scroll html>
        <ClosingState visible={isAtJourneyEnd && selectedFormId === null} />
      </Scroll>
      <EditorialScrollDriver />
    </>
  );
}

function PageTurnReveal({ active }: { active: boolean }) {
  return (
    <div className={`page-turn-reveal ${active ? "is-turning" : ""}`} aria-hidden="true">
      <div className="page-turn-reveal__sheet" />
    </div>
  );
}

function useSmoothedLoadingProgress(targetProgress: number, isReady: boolean) {
  const [displayedProgress, setDisplayedProgress] = useState(0);
  const displayedRef = useRef(0);

  useEffect(() => {
    let frame = 0;
    let previousTime = performance.now();
    const target = isReady ? 100 : Math.min(96, Math.max(0, targetProgress));

    const advance = (time: number) => {
      const delta = Math.min((time - previousTime) / 1000, 0.08);
      previousTime = time;
      const current = displayedRef.current;
      const next = advanceLoadingProgress(current, target, delta);
      const settled = next === target;
      displayedRef.current = next;
      setDisplayedProgress(displayedRef.current);
      if (!settled) frame = window.requestAnimationFrame(advance);
    };

    frame = window.requestAnimationFrame(advance);
    return () => window.cancelAnimationFrame(frame);
  }, [isReady, targetProgress]);

  return displayedProgress;
}

function AssetLoadingScreen({ complete, progress }: { complete: boolean; progress: number }) {
  const displayProgress = complete ? 100 : Math.max(0, Math.min(99, progress));

  return (
    <section className={`asset-loader ${complete ? "is-complete" : ""}`} aria-hidden={complete} aria-label="Loading the installation">
      <div className="asset-loader__content">
        <p className="asset-loader__eyebrow">Òrun / Ilé-Ayé</p>
        <p className="asset-loader__label">Preparing the passage</p>
        <div className="asset-loader__track" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={displayProgress} aria-valuetext={`${displayProgress}% loaded`}>
          <span className="asset-loader__fill" style={{ transform: `scaleX(${displayProgress / 100})` }} />
        </div>
        <p className="asset-loader__value">{String(displayProgress).padStart(2, "0")}%</p>
      </div>
    </section>
  );
}

function IntroOverlay({ dismissed, onDismiss }: { dismissed: boolean; onDismiss: () => void }) {
  useEffect(() => {
    const automaticHandoff = window.setTimeout(onDismiss, 4200);
    const dismiss = () => onDismiss();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (isIntroScrollKey(event.key)) onDismiss();
    };

    window.addEventListener("wheel", dismiss, { passive: true });
    window.addEventListener("touchmove", dismiss, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.clearTimeout(automaticHandoff);
      window.removeEventListener("wheel", dismiss);
      window.removeEventListener("touchmove", dismiss);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onDismiss]);

  return (
    <div
      className={`intro-overlay ${dismissed ? "is-dismissed" : ""}`}
      aria-hidden={dismissed}
      aria-labelledby="intro-title"
      aria-describedby="intro-subtitle intro-prompt"
    >
      <div className="intro-overlay__content">
        <p className="intro-overlay__eyebrow">A light installation</p>
        <h1 id="intro-title" className="intro-overlay__title">
          <span>Òrun</span>
          <em>/</em>
          <span>Ilé-Ayé</span>
        </h1>
        <p id="intro-subtitle" className="intro-overlay__subtitle">The earth remembers the shape of light.</p>
        <p id="intro-prompt" className="intro-overlay__line">begin the passage</p>
      </div>
    </div>
  );
}

function ClosingState({ visible }: { visible: boolean }) {
  return (
    <section className={`closing-state ${visible ? "is-visible" : ""}`} aria-hidden={!visible}>
      <div className="closing-state__content">
        <p className="closing-state__eyebrow">The passage continues</p>
        <h2 className="closing-state__title">What is carried forward remains.</h2>
        <p className="closing-state__line">Thank you for crossing from Ilé-Ayé to Òrun.</p>
        <p className="closing-state__credit">Òrun / Ilé-Ayé — an abstract light installation by Manus.</p>
        <nav className="closing-state__links" aria-label="Project links">
          <a href="https://github.com/ManusAI" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://manus.im" target="_blank" rel="noreferrer">Manus ↗</a>
        </nav>
        <p className="closing-state__hint"><span aria-hidden="true">↑</span> Scroll back up to revisit</p>
      </div>
    </section>
  );
}

function OrunInfoPanel({ form, onClose }: { form: OrunFormDefinition | null; onClose: () => void }) {
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!form) return;
    const focusFrame = window.requestAnimationFrame(() => closeButton.current?.focus());
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.cancelAnimationFrame(focusFrame);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [form, onClose]);

  if (!form) return null;

  return (
    <section className="orun-info-layer" role="dialog" aria-modal="true" aria-labelledby={`orun-panel-title-${form.id}`}>
      <button className="orun-info-scrim" type="button" aria-label="Close light-form context" onClick={onClose} />
      <article className={`orun-info-panel orun-info-panel--${form.id}`}>
        <header className="orun-info-panel__header">
          <div>
            <p className="orun-info-panel__eyebrow">Òrun presence</p>
            <h2 id={`orun-panel-title-${form.id}`}>{form.praiseName}</h2>
          </div>
          <button ref={closeButton} className="orun-info-panel__close" type="button" onClick={onClose}>
            <span aria-hidden="true">×</span>
            <span>Return</span>
          </button>
        </header>
        <p className="orun-info-panel__praise-context">{form.praiseContext}</p>
        <div className="orun-info-panel__rule" aria-hidden="true" />
        <blockquote className="orun-info-panel__proverb">{form.proverb}</blockquote>
        <p className="orun-info-panel__translation">“{form.translation}”</p>
        <p className="orun-info-panel__meaning">{form.meaning}</p>
        <button className="orun-info-panel__return" type="button" onClick={onClose}>Return to the passage <span aria-hidden="true">↗</span></button>
      </article>
    </section>
  );
}

export default function Home() {
  const [ambientEnabled, setAmbientEnabled] = useState(false);
  const [introDismissed, setIntroDismissed] = useState(false);
  const [assetProgress, setAssetProgress] = useState<LoadingProgressSnapshot>({ active: true, loaded: 0, progress: 0, total: 0 });
  const [assetsReady, setAssetsReady] = useState(false);
  const [audioReady, setAudioReady] = useState(false);
  const [canvasReady, setCanvasReady] = useState(false);
  const [fontsReady, setFontsReady] = useState(false);
  const [loaderDismissed, setLoaderDismissed] = useState(false);
  const [isAtJourneyEnd, setIsAtJourneyEnd] = useState(false);
  const [selectedFormId, setSelectedFormId] = useState<OrunFormId | null>(null);
  const [isOrunSelectionAvailable, setIsOrunSelectionAvailable] = useState(false);
  const [isFocusPanelReady, setIsFocusPanelReady] = useState(false);
  const audioStartRef = useRef<(() => Promise<boolean>) | null>(null);
  const bootCanvasCreated = useCallback(() => setCanvasReady(true), []);
  const markAssetsReady = useCallback(() => setAssetsReady(true), []);
  const markAudioReady = useCallback(() => setAudioReady(true), []);
  const loadingComplete = canvasReady && fontsReady && assetsReady && audioReady;
  const overallProgress = Math.round(
    (canvasReady ? 10 : 0)
      + (fontsReady ? 25 : 0)
      + (audioReady ? 30 : 0)
      + ((assetsReady ? 100 : assetProgress.progress) * 0.35),
  );
  const displayedProgress = useSmoothedLoadingProgress(overallProgress, loadingComplete);
  const loaderComplete = loadingComplete && displayedProgress >= 99.88;

  useEffect(() => {
    const fontReady = document.fonts?.ready ?? Promise.resolve();
    fontReady.then(() => {
      setFontsReady(true);
    }, () => {
      setFontsReady(true);
    });
  }, []);

  useEffect(() => {
    if (!canvasReady) return;
    const loader = document.getElementById("boot-loader");
    const handoffFrame = window.requestAnimationFrame(() => loader?.classList.add("is-ready"));
    return () => window.cancelAnimationFrame(handoffFrame);
  }, [canvasReady]);

  useEffect(() => {
    if (!loaderComplete) return;
    const startAudio = audioStartRef.current;
    if (startAudio) void startAudio().then((started) => setAmbientEnabled(started));
    const titleTimer = window.setTimeout(() => setLoaderDismissed(true), 760);
    return () => window.clearTimeout(titleTimer);
  }, [loaderComplete]);

  const toggleAmbientAudio = () => {
    if (ambientEnabled) {
      setAmbientEnabled(false);
      return;
    }
    const startAudio = audioStartRef.current;
    if (!startAudio) return;
    void startAudio().then((started) => setAmbientEnabled(started));
  };
  const dismissIntro = useCallback(() => setIntroDismissed(true), []);
  const selectForm = useCallback((id: OrunFormId) => {
    setIntroDismissed(true);
    setIsFocusPanelReady(false);
    setSelectedFormId(id);
  }, []);
  const returnToJourney = useCallback(() => {
    setIsFocusPanelReady(false);
    setSelectedFormId(null);
  }, []);
  const revealFocusedPanel = useCallback((id: OrunFormId) => {
    if (id === selectedFormId) setIsFocusPanelReady(true);
  }, [selectedFormId]);
  const selectedForm = getOrunForm(selectedFormId);

  return (
    <main className="render-check" aria-label="Ilé-Ayé to Òrun scroll realm study">
      <AssetLoadingScreen complete={loaderComplete} progress={displayedProgress} />
      <button
        className={`ambient-toggle ${ambientEnabled ? "is-active" : ""}`}
        type="button"
        aria-pressed={ambientEnabled}
        aria-label={ambientEnabled ? "Mute ambient sound" : "Play ambient sound"}
        onClick={toggleAmbientAudio}
      >
        <span className="ambient-toggle__waves" aria-hidden="true"><i /><i /><i /></span>
        <span>{ambientEnabled ? "Sound on" : "Sound off"}</span>
      </button>
      <Canvas onCreated={bootCanvasCreated} dpr={[1, 1.75]} camera={{ position: ileAyeOpeningCamera.position, fov: 48, near: 0.1, far: 40 }} gl={{ antialias: true, powerPreference: "high-performance" }} shadows>
        <ScrollControls pages={3.55} damping={0.25}>
          <IleAyeScene
            ambientEnabled={ambientEnabled}
            audioStartRef={audioStartRef}
            onAssetsReady={markAssetsReady}
            onAudioReady={markAudioReady}
            onAssetProgress={setAssetProgress}
            isAtJourneyEnd={isAtJourneyEnd}
            onEndChange={setIsAtJourneyEnd}
            selectedFormId={selectedFormId}
            onSelectForm={selectForm}
            onFocusReady={revealFocusedPanel}
            onSelectionAvailabilityChange={setIsOrunSelectionAvailable}
          />
          <EffectComposer key="orun-postprocessing" multisampling={0} frameBufferType={THREE.UnsignedByteType} enableNormalPass={false} autoClear autoRenderToScreen renderPriority={1}>
            <Bloom intensity={1.2} luminanceThreshold={0.15} luminanceSmoothing={0.9} />
            <Vignette offset={0.25} darkness={0.34} />
          </EffectComposer>
        </ScrollControls>
      </Canvas>
      <OrunSelectionControls available={isOrunSelectionAvailable} onSelect={selectForm} />
      <PageTurnReveal active={loaderDismissed && introDismissed} />
      <EditorialChrome />
      <OrunInfoPanel form={isFocusPanelReady ? selectedForm : null} onClose={returnToJourney} />
      {loaderDismissed && <IntroOverlay dismissed={introDismissed} onDismiss={dismissIntro} />}
    </main>
  );
}
