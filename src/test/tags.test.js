import { describe, expect, it } from "vitest";
import { addTag, splitTags, tagSuggestions } from "../lib/tags";

describe("tags", () => {
  it("splits on commas, semicolons and dots, without duplicates", () => {
    expect(splitTags("React, laravel ; MySQL · react,, ")).toEqual(["React", "laravel", "MySQL"]);
    expect(splitTags("")).toEqual([]);
  });
  it("suggests what matches the word being typed and is not already there", () => {
    const all = ["React", "React Native", "Laravel", "Redis"];
    expect(tagSuggestions("Laravel, re", all)).toEqual(["React", "React Native", "Redis"]);
    expect(tagSuggestions("React, ", all)).toEqual(["React Native", "Laravel", "Redis"]);
  });
  it("replaces the word being typed with the chosen tag", () => {
    expect(addTag("Laravel, re", "React")).toBe("Laravel, React");
    expect(addTag("Laravel", "React")).toBe("Laravel, React");
    expect(addTag("", "React")).toBe("React");
  });
});
