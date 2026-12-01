import { describe, expect, it } from "vitest";
import { applyFormula, buildSummaries, suggestFormulas } from "../lib/phrases";

describe("suggestFormulas", () => {
  it("suggests a more formal wording in French", () => {
    const found = suggestFormulas("Je suis bon en React et j'ai fait un site.", "fr");
    expect(found.map((f) => f.to)).toEqual(expect.arrayContaining(["je maîtrise", "j'ai réalisé"]));
  });
  it("returns nothing for already formal text", () => {
    expect(suggestFormulas("Je maîtrise React.", "fr")).toEqual([]);
  });
  it("matches words containing accents", () => {
    expect(suggestFormulas("ça marche", "fr")[0].to).toBe("cela");
  });
  it("works in English", () => {
    expect(suggestFormulas("I did a lot of things", "en").length).toBeGreaterThan(0);
  });
  it("never replaces without the explicit apply step", () => {
    const text = "j'aime coder";
    const [s] = suggestFormulas(text, "fr");
    expect(text).toBe("j'aime coder");
    expect(applyFormula(text, s)).toBe("je suis passionné(e) par coder");
  });
});

describe("buildSummaries", () => {
  const input = {
    level: "l3",
    field: "Informatique",
    goal: "internship",
    domain: "développement web",
    strength: "rigueur",
  };
  it("returns three distinct variants in French", () => {
    const v = buildSummaries(input, "fr");
    expect(v).toHaveLength(3);
    expect(new Set(v).size).toBe(3);
    expect(v[0]).toContain("Licence 3");
    expect(v[0]).toContain("développement web");
  });
  it("returns English variants", () => {
    expect(buildSummaries(input, "en")[0]).toContain("internship");
  });
  it("handles empty optional fields without double spaces", () => {
    const v = buildSummaries({ ...input, field: "", domain: "", strength: "" }, "fr");
    v.forEach((text) => expect(text).not.toMatch(/\s{2,}| ,| \./));
  });
  it("writes correct French without gendered forms for a student", () => {
    const v = buildSummaries(input, "fr");
    v.forEach((text) => {
      expect(text).not.toMatch(/\(e\)|de un |de une /);
    });
    expect(v[0]).toContain("je recherche un stage en développement web");
  });
  it("lowers the first letter of the target field and cleans the strength", () => {
    const v = buildSummaries(
      { ...input, domain: "Développement Full-Stack", strength: "Facilité d'apprentissage." },
      "fr",
    );
    expect(v[0]).toContain("en développement Full-Stack");
    expect(v[0]).toContain("Mes atouts : facilité d'apprentissage.");
    expect(v[0]).not.toContain("..");
  });
  it("names the field after the level so the sentence reads naturally", () => {
    const v = buildSummaries({ ...input, field: "Génie logiciel" }, "fr");
    expect(v[0]).toContain("Actuellement en Licence 3, filière génie logiciel, je recherche");
    expect(buildSummaries({ ...input, field: "Génie logiciel" }, "en")[0]).toContain(
      "student in Génie logiciel",
    );
  });
  it("keeps an acronym as typed", () => {
    expect(buildSummaries({ ...input, domain: "IA" }, "fr")[0]).toContain("en IA");
  });
  it("writes the whole sentence in English when the CV is in English", () => {
    buildSummaries(input, "en").forEach((text) => {
      expect(text).not.toMatch(/Actuellement|je |stage|Mes atouts/);
      expect(text).toContain("My strengths: rigueur.");
    });
  });
});
