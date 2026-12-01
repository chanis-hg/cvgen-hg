import { describe, expect, it } from "vitest";
import { ABOUT, LEGAL, TERMS } from "../data/legal";
import { PRIVACY } from "../data/privacy";

describe("text pages", () => {
  for (const [name, doc] of Object.entries({ privacy: PRIVACY, legal: LEGAL, terms: TERMS, about: ABOUT })) {
    it(`${name} has the same structure in French and English`, () => {
      expect(doc.en.sections.length).toBe(doc.fr.sections.length);
      doc.fr.sections.forEach((section, i) => {
        expect(doc.en.sections[i].items.length, section.title).toBe(section.items.length);
        expect(Boolean(doc.en.sections[i].links)).toBe(Boolean(section.links));
      });
    });
  }

  it("names the publisher and the host in the legal notice", () => {
    const text = JSON.stringify(LEGAL.fr);
    expect(text).toContain("HONTONWAKOU");
    expect(text).toContain("Vercel Inc.");
  });

  it("promises no payment without a clear notice", () => {
    expect(JSON.stringify(TERMS.fr)).toContain("avant tout paiement");
    expect(JSON.stringify(TERMS.en)).toContain("before any payment");
  });
});
