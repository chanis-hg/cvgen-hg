import { describe, expect, it } from "vitest";
import { SKILLS } from "../data/suggestions";
import { categorize, categoryOf, groupSkills, hasRecognizedCategory } from "../data/skillCategories";

describe("categorize", () => {
  it("recognises common skills, ignoring case and accents", () => {
    expect(categorize("laravel")).toBe("backend");
    expect(categorize("MySQL")).toBe("backend");
    expect(categorize("React")).toBe("frontend");
    expect(categorize("Accessibilité web")).toBe("frontend");
    expect(categorize("Figma")).toBe("design");
    expect(categorize("Git")).toBe("tools");
    expect(categorize("Microsoft Word")).toBe("office");
    expect(categorize("Gestion de projet")).toBe("management");
    expect(categorize("Community management")).toBe("communication");
  });
  it("falls back on the words of the name", () => {
    expect(categorize("Laravel 12")).toBe("backend");
    expect(categorize("Intégration HTML/CSS")).toBe("frontend");
  });
  it("does not take a short letter for a language", () => {
    expect(categorize("Sens du c")).toBe("other");
    expect(categorize("Cuisine")).toBe("other");
  });
  it("puts something unknown in other, and the person's choice wins", () => {
    expect(categorize("Soudure TIG")).toBe("other");
    expect(categoryOf({ name: "Soudure TIG", category: "tools" })).toBe("tools");
    expect(categoryOf({ name: "Figma", category: "nope" })).toBe("design");
  });
  it("covers most of the built-in tech and design suggestions", () => {
    const known = SKILLS.slice(0, 80).filter((s) => categorize(s) !== "other");
    expect(known.length).toBeGreaterThan(55);
  });
});

describe("groupSkills", () => {
  const skill = (name, category = "") => ({ id: name, name, category });
  it("orders categories, keeps entry order and hides empty ones", () => {
    const groups = groupSkills([skill("Figma"), skill("PHP"), skill("Cuisine"), skill("Laravel")]);
    expect(groups.map((g) => [g.id, g.items.map((i) => i.name)])).toEqual([
      ["backend", ["PHP", "Laravel"]],
      ["design", ["Figma"]],
      ["other", ["Cuisine"]],
    ]);
  });
  it("is active as soon as one skill has a category", () => {
    expect(hasRecognizedCategory([skill("Cuisine")])).toBe(false);
    expect(hasRecognizedCategory([skill("Cuisine"), skill("Git")])).toBe(true);
  });
});
