import { describe, expect, it } from "vitest";
import { footerCss } from "../lib/footer";

describe("footerCss", () => {
  it("puts the name and the page count in the middle", () => {
    const css = footerCss({ name: "Aïcha DOSSOU" });
    expect(css).toContain('"Aïcha DOSSOU · CV · " counter(page) "/" counter(pages)');
  });
  it("shows only the page count when there is no name", () => {
    expect(footerCss({ name: "" })).toContain("content: counter(page)");
  });
  it("adds the Wura mention unless it is turned off", () => {
    expect(footerCss({ name: "A", mark: true })).toContain('"Créé avec Wura"');
    expect(footerCss({ name: "A", mark: false })).not.toContain("bottom-right");
  });
  it("cannot be broken out of by a quote or a backslash in the name", () => {
    const css = footerCss({ name: 'A" } body { display:none } "\\' });
    expect(css).not.toMatch(/[^\\]" \}/);
    expect(css.match(/@page/g)).toHaveLength(1);
  });
});
