// Usage : node scripts/set-domain.js https://nouveau-domaine.com [https://ancienne-adresse]
import { readFileSync, writeFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const OLD = (process.argv[3] || "https://wura-cv.vercel.app").replace(/\/+$/, "");
const next = (process.argv[2] || "").replace(/\/+$/, "");

if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(next)) {
  console.error("Donnez l'adresse complète, par exemple : node scripts/set-domain.js https://wura.bj");
  process.exit(1);
}

function files(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : [path];
  });
}

const targets = [
  "index.html",
  "README.md",
  "src/test/seo.test.js",
  ...files("public").filter((f) => /\.(html|xml|txt|webmanifest)$/.test(f)),
  ...files("docs").filter((f) => f.endsWith(".md") && !f.endsWith("domaine.md")),
];

let changed = 0;
for (const file of targets) {
  const before = readFileSync(file, "utf8");
  const after = before.split(OLD).join(next);
  if (after !== before) {
    writeFileSync(file, after);
    changed += 1;
    console.log("modifié :", file);
  }
}
console.log(
  changed ? `${changed} fichier(s) mis à jour.` : "Rien à changer : l'ancienne adresse est introuvable.",
);
