import { readFileSync, existsSync } from "node:fs";
import { describe, expect, it } from "vitest";

const read = (path) => readFileSync(path, "utf8");
const GUIDES = ["cv-stage-benin", "cv-benin-photo-etat-civil", "resume-english"];

describe("search engine basics", () => {
  it("lists every page in the sitemap and points robots.txt at it", () => {
    const sitemap = read("public/sitemap.xml");
    expect(sitemap).toContain("https://wura-cv.vercel.app/</loc>");
    for (const slug of GUIDES) {
      expect(sitemap).toContain(`/guides/${slug}</loc>`);
      expect(existsSync(`public/guides/${slug}.html`)).toBe(true);
    }
    expect(read("public/robots.txt")).toContain("Sitemap: https://wura-cv.vercel.app/sitemap.xml");
  });

  it("gives each guide its own title, description and canonical address", () => {
    const titles = new Set();
    for (const slug of [...GUIDES, "index"]) {
      const page = read(`public/guides/${slug}.html`);
      const title = page.match(/<title>(.*?)<\/title>/)[1];
      titles.add(title);
      expect(page).toMatch(/<meta name="description" content="[^"]{60,}/);
      expect(page).toContain('rel="canonical"');
      expect(page).toMatch(/<h1>.+<\/h1>/);
    }
    expect(titles.size).toBe(GUIDES.length + 1);
  });

  it("serves guides on clean addresses without redirecting .html files and describes the app to crawlers", () => {
    const config = JSON.parse(read("vercel.json"));
    expect(config.cleanUrls).toBeUndefined();
    expect(config.rewrites).toContainEqual({ source: "/guides/:slug", destination: "/guides/:slug.html" });
    expect(read("index.html")).toContain("application/ld+json");
    expect(read("index.html")).toContain("<noscript>");
  });

  it("opens the privacy page from a direct address and sends security headers", () => {
    const config = JSON.parse(read("vercel.json"));
    expect(config.rewrites).toContainEqual({ source: "/privacy", destination: "/index.html" });
    const all = config.headers.find((h) => h.source === "/(.*)").headers;
    const names = all.map((h) => h.key);
    for (const key of ["Content-Security-Policy", "X-Content-Type-Options", "Referrer-Policy"])
      expect(names).toContain(key);
    expect(read("index.html")).not.toMatch(/<script>/);
  });

  it("keeps the text pages, the 404 page and the license in place", () => {
    const config = JSON.parse(read("vercel.json"));
    for (const source of ["/mentions-legales", "/conditions", "/a-propos"])
      expect(config.rewrites).toContainEqual({ source, destination: "/index.html" });
    expect(read("public/404.html")).toContain("noindex");
    expect(read("LICENSE")).toContain("Tous droits réservés");
  });
});
