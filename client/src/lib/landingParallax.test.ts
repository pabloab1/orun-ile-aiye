import { describe, expect, it } from "vitest";
import { isLandingParallaxActive, landingParallaxLimits, pointerLandingParallax, tiltLandingParallax } from "./landingParallax";

describe("landing parallax", () => {
  it("maps desktop pointer position around the viewport centre and remains strictly bounded", () => {
    expect(pointerLandingParallax(500, 300, 1000, 600)).toEqual({ yaw: 0, pitch: 0 });
    const corner = pointerLandingParallax(3000, -100, 1000, 600);
    expect(corner.yaw).toBe(landingParallaxLimits.maxYaw);
    expect(corner.pitch).toBe(-landingParallaxLimits.maxPitch);
  });

  it("maps device tilt within the same atmospheric bounds", () => {
    const tilt = tiltLandingParallax(-90, 90);
    expect(tilt.yaw).toBe(landingParallaxLimits.maxYaw);
    expect(tilt.pitch).toBe(-landingParallaxLimits.maxPitch);
    expect(landingParallaxLimits.maxYaw).toBeLessThan(0.08);
    expect(landingParallaxLimits.maxPitch).toBeLessThan(0.055);
  });

  it("only permits parallax before the first scroll movement", () => {
    expect(isLandingParallaxActive(false, 0)).toBe(true);
    expect(isLandingParallaxActive(false, 0.002)).toBe(false);
    expect(isLandingParallaxActive(true, 0)).toBe(false);
  });
});
