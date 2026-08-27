import { describe, expect, it } from "vitest";
import { ileAyeDustField, ileAyeGroundDust, ileAyeOpeningCamera } from "./openingFraming";

describe("Ilé-Ayé opening framing", () => {
  it("positions the viewer substantially lower and closer than the former distant opening", () => {
    expect(ileAyeOpeningCamera.position[1]).toBeLessThan(0.15);
    expect(ileAyeOpeningCamera.position[2]).toBeLessThan(2.6);
    expect(ileAyeOpeningCamera.lookAt[1]).toBeLessThan(ileAyeOpeningCamera.position[1]);
  });

  it("keeps opening particles in a low, near-ground dust volume", () => {
    expect(ileAyeDustField.position[1]).toBeLessThan(-0.96);
    expect(ileAyeDustField.scale[1]).toBeLessThan(2.1);
    expect(ileAyeDustField.riseDistance).toBeLessThan(1);
    expect(ileAyeGroundDust.scale[1]).toBeLessThan(0.5);
  });
});
