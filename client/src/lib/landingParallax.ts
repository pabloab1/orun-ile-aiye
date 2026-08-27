export type LandingParallax = { yaw: number; pitch: number };

export const landingParallaxLimits = {
  maxYaw: 0.072,
  maxPitch: 0.048,
  tiltRangeDegrees: 18,
} as const;

export function isLandingParallaxActive(hasUserScrolled: boolean, scrollOffset: number) {
  return !hasUserScrolled && scrollOffset < 0.002;
}

const clampUnit = (value: number) => Math.max(-1, Math.min(1, value));

export function pointerLandingParallax(clientX: number, clientY: number, width: number, height: number): LandingParallax {
  if (width <= 0 || height <= 0) return { yaw: 0, pitch: 0 };
  const horizontal = clampUnit((clientX / width - 0.5) * 2);
  const vertical = clampUnit((clientY / height - 0.5) * 2);
  return {
    yaw: horizontal * landingParallaxLimits.maxYaw,
    pitch: vertical * landingParallaxLimits.maxPitch,
  };
}

export function tiltLandingParallax(betaDelta: number, gammaDelta: number): LandingParallax {
  const horizontal = clampUnit(gammaDelta / landingParallaxLimits.tiltRangeDegrees);
  const vertical = clampUnit(betaDelta / landingParallaxLimits.tiltRangeDegrees);
  return {
    yaw: horizontal * landingParallaxLimits.maxYaw,
    pitch: vertical * landingParallaxLimits.maxPitch,
  };
}
