import { describe, expect, it } from "vitest";
import { getOrunForm, orunForms } from "./orunInteraction";

describe("Òrun interactive form records", () => {
  it("keeps the three approved contextual entries available for the information panel", () => {
    expect(orunForms.map((form) => form.praiseName)).toEqual(["Àjàgùnmàlè", "Àríké", "Àjàlá"]);
    expect(getOrunForm("gold")?.proverb).toBe("Bí agbadò bá gbóná, àgbàdo ò leè ta");
    expect(getOrunForm("teal")?.meaning).toContain("family background");
    expect(getOrunForm("violet")?.translation).toContain("king's palace");
  });

  it("gives every form its own close-up camera target", () => {
    const closeUps = orunForms.map((form) => form.closeUpPosition.join(","));
    expect(new Set(closeUps).size).toBe(orunForms.length);
    expect(getOrunForm(null)).toBeNull();
  });
});
