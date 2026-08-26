import { describe, expect, it } from "vitest";
import { isIntroScrollKey } from "./introState";

describe("isIntroScrollKey", () => {
  it("recognizes keyboard scroll keys", () => {
    expect(isIntroScrollKey("ArrowDown")).toBe(true);
    expect(isIntroScrollKey("ArrowUp")).toBe(true);
    expect(isIntroScrollKey("PageDown")).toBe(true);
    expect(isIntroScrollKey("PageUp")).toBe(true);
    expect(isIntroScrollKey("Home")).toBe(true);
    expect(isIntroScrollKey("End")).toBe(true);
    expect(isIntroScrollKey(" ")).toBe(true);
  });

  it("does not dismiss on unrelated keys", () => {
    expect(isIntroScrollKey("Escape")).toBe(false);
    expect(isIntroScrollKey("Enter")).toBe(false);
    expect(isIntroScrollKey("a")).toBe(false);
  });
});
