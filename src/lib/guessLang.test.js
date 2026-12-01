import { describe, expect, it } from "vitest";
import { guessLang } from "./guessLang";

describe("guessLang", () => {
  it("reconnait un texte français", () => {
    const data = {
      summary:
        "Je suis étudiante en informatique et je cherche un stage dans une équipe de développement web.",
    };
    expect(guessLang(data)).toBe("fr");
  });

  it("reconnait un texte anglais", () => {
    const data = {
      experience: [
        { description: "Built a website for the local shop and managed the orders with my team." },
      ],
    };
    expect(guessLang(data)).toBe("en");
  });

  it("ne décide pas quand il y a trop peu de texte", () => {
    expect(guessLang({ summary: "Développeuse web" })).toBe(null);
    expect(guessLang({})).toBe(null);
  });
});
