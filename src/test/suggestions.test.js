import { describe, expect, it } from "vitest";
import { SUGGESTIONS, suggestionsFor } from "../data/suggestions";
import {
  CERT_ISSUERS_EN,
  DEGREES_EN,
  JOB_TITLES_EN,
  LANGUAGES_EN,
  SCHOOLS_EN,
  SKILLS_EN,
} from "../data/suggestions.en";

describe("suggestion lists by language", () => {
  it("only translates entries that exist in the French lists", () => {
    const pairs = [
      ["skills", SKILLS_EN],
      ["languages", LANGUAGES_EN],
      ["school", SCHOOLS_EN],
      ["degree", DEGREES_EN],
      ["jobTitle", JOB_TITLES_EN],
      ["issuer", CERT_ISSUERS_EN],
    ];
    for (const [field, words] of pairs) {
      for (const french of Object.keys(words)) {
        expect(SUGGESTIONS[field], `${field}: ${french}`).toContain(french);
      }
    }
  });

  it("gives English entries without duplicates", () => {
    for (const field of ["skills", "languages", "school", "degree", "jobTitle", "issuer"]) {
      const list = suggestionsFor(field, "en");
      expect(new Set(list).size, field).toBe(list.length);
    }
  });

  it("falls back to French when no language is given", () => {
    expect(suggestionsFor("languages")).toContain("Français");
    expect(suggestionsFor("languages", "en")).toContain("French");
    expect(suggestionsFor("languages", "en")).not.toContain("Français");
  });

  it("returns null for a field without a list", () => {
    expect(suggestionsFor("nope", "en")).toBeNull();
  });
});
