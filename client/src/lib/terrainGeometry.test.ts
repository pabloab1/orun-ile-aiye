import { describe, expect, it } from "vitest";
import { buildIleAyeTerrainGeometry, getTerrainHeightRange } from "./terrainGeometry";

describe("Ilé-Ayé terrain geometry", () => {
  it("writes a meaningful simplex displacement range into the rendered position buffer", () => {
    const geometry = buildIleAyeTerrainGeometry();
    const heights = getTerrainHeightRange(geometry);

    expect(heights.min).toBeLessThan(-0.35);
    expect(heights.max).toBeGreaterThan(0.35);
    expect(heights.range).toBeGreaterThan(0.9);
  });

  it("provides vertex colors and recalculated normals for light-responsive terrain", () => {
    const geometry = buildIleAyeTerrainGeometry();

    expect(geometry.getAttribute("color").count).toBe(geometry.getAttribute("position").count);
    expect(geometry.getAttribute("normal").count).toBe(geometry.getAttribute("position").count);
  });
});
