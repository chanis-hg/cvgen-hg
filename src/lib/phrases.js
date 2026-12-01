const FR_RULES = [
  [/\bje suis bon(?:ne)? en\b/gi, "je maîtrise"],
  [/\bj'ai fait\b/gi, "j'ai réalisé"],
  [/\bj'ai fais\b/gi, "j'ai réalisé"],
  [/\bj'aime bien\b/gi, "je suis attiré(e) par"],
  [/\bj'aime\b/gi, "je suis passionné(e) par"],
  [/\bje veux\b/gi, "je souhaite"],
  [/\bje cherche\b/gi, "je recherche"],
  [/\bje voudrais\b/gi, "je souhaiterais"],
  [/\btravailler en équipe\b/gi, "collaborer au sein d'une équipe"],
  [/\bbeaucoup de\b/gi, "de nombreux"],
  [/\bplein de\b/gi, "de nombreux"],
  [/\bchoses\b/gi, "éléments"],
  [/\bme débrouiller\b/gi, "faire preuve d'autonomie"],
  [/\bapprendre vite\b/gi, "m'adapter rapidement"],
  [/\bje sais faire\b/gi, "je sais réaliser"],
  [/\baider\b/gi, "contribuer à"],
  [/\bs'occuper de\b/gi, "assurer"],
  [/\bs'est occupé de\b/gi, "a assuré"],
  [/\bm'occuper de\b/gi, "assurer"],
  [/\bm'occupais de\b/gi, "assurais"],
  [/(?<![\p{L}])ça(?![\p{L}])/giu, "cela"],
  [/\bboulot\b/gi, "emploi"],
  [/\bfaire des sites\b/gi, "concevoir des sites web"],
];

const EN_RULES = [
  [/\bi am good at\b/gi, "I am skilled in"],
  [/\bi did\b/gi, "I carried out"],
  [/\bi like\b/gi, "I am passionate about"],
  [/\bi want\b/gi, "I am seeking"],
  [/\bwork in a team\b/gi, "collaborate within a team"],
  [/\ba lot of\b/gi, "numerous"],
  [/\bthings\b/gi, "tasks"],
  [/\blearn fast\b/gi, "adapt quickly"],
  [/\bhelped\b/gi, "contributed to"],
];

const RULES = { fr: FR_RULES, en: EN_RULES };

export function suggestFormulas(text, lang = "fr") {
  const rules = RULES[lang] || FR_RULES;
  const found = [];
  for (const [pattern, replacement] of rules) {
    pattern.lastIndex = 0;
    const match = pattern.exec(text);
    if (match && match[0].toLowerCase() !== replacement.toLowerCase()) {
      found.push({ from: match[0], to: replacement });
    }
  }
  return found;
}

export function applyFormula(text, suggestion) {
  return text.replace(suggestion.from, suggestion.to);
}

const FR_LEVELS = {
  l3: { who: "Actuellement en Licence 3", join: ", filière " },
  l2: { who: "Actuellement en Licence 2", join: ", filière " },
  l1: { who: "Actuellement en Licence 1", join: ", filière " },
  master: { who: "Actuellement en Master", join: ", filière " },
  graduate: { who: "Récemment diplômé(e)", join: " en " },
  worker: { who: "Professionnel(le)", join: " en " },
};

const EN_LEVELS = {
  l3: { who: "Third-year undergraduate student", join: " in " },
  l2: { who: "Second-year undergraduate student", join: " in " },
  l1: { who: "First-year undergraduate student", join: " in " },
  master: { who: "Master's student", join: " in " },
  graduate: { who: "Recent graduate", join: " in " },
  worker: { who: "Professional", join: " in " },
};

const FR_GOALS = {
  internship: { a: "un stage", of: "d'effectuer un stage" },
  job: { a: "un premier emploi", of: "de débuter ma carrière" },
  alternance: { a: "une alternance", of: "d'effectuer une alternance" },
  freelance: { a: "des missions en freelance", of: "de réaliser des missions en freelance" },
};

const EN_GOALS = {
  internship: { a: "an internship", of: "complete an internship" },
  job: { a: "an entry-level position", of: "start my career" },
  alternance: { a: "a work-study placement", of: "complete a work-study placement" },
  freelance: { a: "freelance assignments", of: "deliver freelance assignments" },
};

export const LEVEL_KEYS = Object.keys(FR_LEVELS);
export const GOAL_KEYS = Object.keys(FR_GOALS);

function clean(text) {
  return text
    .replace(/\s+/g, " ")
    .replace(/[\s.,;:]+$/, "")
    .trim();
}

// "Développement Full-Stack" -> "développement Full-Stack", but "IA" stays "IA"
function lowerFirst(text) {
  return /^\p{Lu}\p{Ll}/u.test(text) ? text[0].toLowerCase() + text.slice(1) : text;
}

export function buildSummaries({ level, field, goal, domain, strength }, lang = "fr") {
  const fr = lang !== "en";
  const levels = fr ? FR_LEVELS : EN_LEVELS;
  const goals = fr ? FR_GOALS : EN_GOALS;
  const lv = levels[level] || levels.l3;
  const wants = goals[goal] || goals.internship;
  const adapt = fr ? lowerFirst : (text) => text;
  const f = adapt(clean(field));
  const d = adapt(clean(domain));
  const s = adapt(clean(strength));
  const who = f ? `${lv.who}${lv.join}${f}` : lv.who;

  if (fr) {
    const inD = d ? ` en ${d}` : "";
    const asset = s ? ` Mes atouts : ${s}.` : "";
    return [
      `${who}, je recherche ${wants.a}${inD} afin de mettre en pratique mes connaissances dans un cadre professionnel.${asset}`,
      `${who}, je souhaite mettre mes compétences${inD} au service d'une équipe afin ${wants.of} et de contribuer concrètement à ses projets.${asset}`,
      `${who}, avec l'envie d'apprendre et de progresser au contact de professionnels, je recherche ${wants.a}${inD}.${asset}`,
    ].map(tidy);
  }
  const inD = d ? ` in ${d}` : "";
  const asset = s ? ` My strengths: ${s}.` : "";
  return [
    `${who}, seeking ${wants.a}${inD} to apply my knowledge in a professional setting.${asset}`,
    `${who}, eager to join a team${inD} in order to ${wants.of} and contribute meaningfully to its projects.${asset}`,
    `${who}. Eager to learn and grow alongside experienced professionals, I am looking for ${wants.a}${inD}.${asset}`,
  ].map(tidy);
}

function tidy(text) {
  return text
    .replace(/\s+/g, " ")
    .replace(/\s+([.,])/g, "$1")
    .trim();
}
