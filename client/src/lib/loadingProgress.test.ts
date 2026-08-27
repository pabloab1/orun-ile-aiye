import { describe, expect, it } from "vitest";
import { advanceLoadingProgress } from "./loadingProgress";

describe("advanceLoadingProgress", () => {
  it("moves monotonically toward a higher readiness target", () => {
    const first = advanceLoadingProgress(12, 96, 1 / 60);
    const second = advanceLoadingProgress(first, 96, 1 / 60);

    expect(first).toBeGreaterThan(12);
    expect(second).toBeGreaterThan(first);
    expect(second).toBeLessThan(96);
  });

  it("settles precisely at completion without overshooting", () => {
    expect(advanceLoadingProgress(99.95, 100, 1 / 60)).toBe(100);
    expect(advanceLoadingProgress(100, 96, 1 / 60)).toBeLessThan(100);
  });
});
