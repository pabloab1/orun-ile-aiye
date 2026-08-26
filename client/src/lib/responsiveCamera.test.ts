import { describe, expect, it } from "vitest";
import { getResponsiveCameraFov } from "./responsiveCamera";

describe("getResponsiveCameraFov", () => {
  it("widens the vertical field of view for narrow portrait screens", () => {
    expect(getResponsiveCameraFov(320, 700)).toBe(58);
    expect(getResponsiveCameraFov(375, 812)).toBe(58);
  });

  it("keeps the established desktop framing elsewhere", () => {
    expect(getResponsiveCameraFov(1280, 720)).toBe(48);
    expect(getResponsiveCameraFov(768, 1024)).toBe(48);
  });
});
