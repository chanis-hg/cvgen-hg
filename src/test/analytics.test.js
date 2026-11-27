import { afterEach, describe, expect, it, vi } from "vitest";
import { startAnalytics, track } from "../lib/analytics";

afterEach(() => {
  delete window.va;
  delete window.vaq;
});

describe("analytics", () => {
  it("does nothing when no statistics script is loaded", () => {
    expect(() => track("pdf_download", { lang: "fr" })).not.toThrow();
  });
  it("sends the event name and its data to the script", () => {
    window.va = vi.fn();
    track("pdf_download", { lang: "en" });
    expect(window.va).toHaveBeenCalledWith("event", { name: "pdf_download", data: { lang: "en" } });
  });
  it("never throws even if the script fails", () => {
    window.va = () => {
      throw new Error("boom");
    };
    expect(() => track("x")).not.toThrow();
  });
  it("does not load the script outside production", () => {
    startAnalytics();
    expect(document.querySelector('script[src*="_vercel"]')).toBeNull();
  });
});
