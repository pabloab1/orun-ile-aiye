import { describe, expect, it } from "vitest";
import { ileAyeTerrainTreatment } from "./terrainTreatment";

describe("Ilé-Ayé terrain treatment", () => {
  it("uses multi-scale but low-amplitude relief for a natural earth surface", () => {
    expect(ileAyeTerrainTreatment.broadAmplitude).toBeGreaterThan(ileAyeTerrainTreatment.midAmplitude);
    expect(ileAyeTerrainTreatment.midAmplitude).toBeGreaterThan(ileAyeTerrainTreatment.fineAmplitude);
    expect(ileAyeTerrainTreatment.broadAmplitude + ileAyeTerrainTreatment.midAmplitude + ileAyeTerrainTreatment.fineAmplitude).toBeLessThan(0.6);
  });

  it("keeps earth matte and non-metallic so directional light reveals the relief", () => {
    expect(ileAyeTerrainTreatment.roughness).toBeGreaterThanOrEqual(0.95);
    expect(ileAyeTerrainTreatment.metalness).toBe(0);
    expect(ileAyeTerrainTreatment.keyLightIntensity).toBeGreaterThan(ileAyeTerrainTreatment.hemisphereIntensity);
    expect(ileAyeTerrainTreatment.shadowColor).not.toBe(ileAyeTerrainTreatment.lightColor);
  });
});
