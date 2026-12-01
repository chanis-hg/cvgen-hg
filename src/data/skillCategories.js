// Classement des compétences sans IA ni réseau : un dictionnaire de noms
// connus, puis un repli sur les mots du nom (« Laravel 12 » → backend).
// Ce qui n'est pas reconnu va dans « other », que la personne peut changer
// d'un clic.
export const CATEGORY_IDS = [
  "backend",
  "frontend",
  "design",
  "tools",
  "office",
  "management",
  "communication",
  "other",
];

const WORDS = {
  backend: [
    "php",
    "laravel",
    "symfony",
    "python",
    "django",
    "flask",
    "fastapi",
    "java",
    "spring boot",
    "spring",
    "c",
    "c++",
    "c#",
    ".net",
    "node.js",
    "node",
    "nodejs",
    "express",
    "nestjs",
    "go",
    "golang",
    "ruby",
    "rails",
    "rust",
    "filament",
    "pest",
    "phpunit",
    "sql",
    "mysql",
    "postgresql",
    "postgres",
    "mongodb",
    "redis",
    "sqlite",
    "firebase",
    "supabase",
    "api",
    "api rest",
    "rest",
    "graphql",
    "tests unitaires",
    "unit testing",
    "backend",
    "back-end",
  ],
  frontend: [
    "html",
    "css",
    "javascript",
    "typescript",
    "react",
    "react native",
    "vue",
    "vue.js",
    "angular",
    "svelte",
    "next.js",
    "nextjs",
    "nuxt",
    "vite",
    "sass",
    "tailwind",
    "tailwind css",
    "bootstrap",
    "flutter",
    "dart",
    "swift",
    "kotlin",
    "wordpress",
    "webflow",
    "accessibilite web",
    "web accessibility",
    "referencement (seo)",
    "seo",
    "frontend",
    "front-end",
  ],
  design: [
    "figma",
    "adobe photoshop",
    "photoshop",
    "adobe illustrator",
    "illustrator",
    "adobe indesign",
    "indesign",
    "adobe premiere pro",
    "premiere pro",
    "after effects",
    "lightroom",
    "canva",
    "blender",
    "ui design",
    "ux design",
    "ui",
    "ux",
    "montage video",
    "video editing",
    "photographie",
    "photography",
    "identite visuelle",
    "visual identity",
    "maquettage",
    "prototypage",
    "wireframing",
    "design graphique",
    "graphic design",
    "motion design",
    "typographie",
  ],
  tools: [
    "git",
    "github",
    "gitlab",
    "docker",
    "linux",
    "vs code",
    "vscode",
    "postman",
    "jira",
    "trello",
    "notion",
    "slack",
    "npm",
    "vercel",
    "netlify",
    "ci/cd",
    "terminal",
  ],
  office: [
    "excel",
    "word",
    "powerpoint",
    "outlook",
    "google sheets",
    "google workspace",
    "microsoft word",
    "microsoft excel",
    "microsoft powerpoint",
    "microsoft office",
    "bureautique",
    "saisie de donnees",
    "data entry",
    "redaction administrative",
    "classement et archivage",
    "accueil et standard",
  ],
  management: [
    "gestion de projet",
    "project management",
    "methode agile",
    "agile",
    "scrum",
    "kanban",
    "controle de gestion",
    "gestion des stocks",
    "gestion de la paie",
    "comptabilite generale",
    "comptabilite",
    "audit interne",
    "syscohada",
    "sage comptabilite",
    "sage paie",
    "declarations fiscales",
    "rapprochement bancaire",
    "microfinance",
    "encadrement de groupe",
    "leadership",
    "organisation d'evenements",
    "gestion du temps",
  ],
  communication: [
    "community management",
    "redaction web",
    "creation de contenu",
    "relations presse",
    "marketing digital",
    "publicite en ligne",
    "negociation",
    "service client",
    "prospection commerciale",
    "merchandising",
    "communication",
    "prise de parole en public",
    "travail en equipe",
    "copywriting",
    "social media",
  ],
};

const fold = (text) =>
  String(text)
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLocaleLowerCase()
    .replace(/[’]/g, "'")
    .replace(/\s+/g, " ")
    .trim();

const EXACT = new Map();
const TOKENS = new Map();
for (const id of Object.keys(WORDS)) {
  for (const word of WORDS[id]) {
    if (!EXACT.has(word)) EXACT.set(word, id);
    if (!/[\s/]/.test(word) && !TOKENS.has(word)) TOKENS.set(word, id);
  }
}

// Les mots très courts ne servent qu'en nom entier : « c » ou « go » dans une
// phrase ne désignent pas un langage.
const MIN_TOKEN = 3;

export function categorize(name) {
  const key = fold(name);
  if (EXACT.has(key)) return EXACT.get(key);
  for (const token of key.split(/[\s/,\-()]+/)) {
    if (token.length >= MIN_TOKEN && TOKENS.has(token)) return TOKENS.get(token);
  }
  return "other";
}

export function categoryOf(skill) {
  return CATEGORY_IDS.includes(skill.category) ? skill.category : categorize(skill.name);
}

export function hasRecognizedCategory(skills) {
  return skills.some((skill) => categoryOf(skill) !== "other");
}

// Les catégories sortent dans un ordre fixe, seules celles qui servent sont
// gardées, et chaque compétence garde l'ordre où la personne l'a saisie.
export function groupSkills(skills) {
  return CATEGORY_IDS.map((id) => ({ id, items: skills.filter((skill) => categoryOf(skill) === id) })).filter(
    (group) => group.items.length > 0,
  );
}
