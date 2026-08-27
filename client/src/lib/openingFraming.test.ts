import { describe, expect, it } from "vitest";
import { ileAyeDustField, ileAyeOpeningCamera } from "./openingFraming";

describe("Ilé-Ayé opening framing", () => {
  it("positions the viewer substantially lower and closer than the former distant opening", () => {
    expect(ileAyeOpeningCamera.position[1]).toBeLessThan(1.2);
    expect(ileAyeOpeningCamera.position[2]).toBeLessThan(4);
    expect(ileAyeOpeningCamera.lookAt[1]).toBeLessThan(ileAyeOpeningCamera.position[1]);
  });

  it("keeps opening particles in a low, near-ground dust volume", () => {
    expect(ileAyeDustField.position[1]).toBeLessThan(-0.55);
    expect(ileAyeDustField.scale[1]).toBeLessThan(4.8);
    expect(ileAyeDustField.riseDistance).toBeLessThan(1);
  });
});
