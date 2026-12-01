const FR_WORDS = [
  "le",
  "la",
  "les",
  "des",
  "du",
  "de",
  "un",
  "une",
  "et",
  "en",
  "pour",
  "avec",
  "dans",
  "sur",
  "je",
  "mon",
  "ma",
  "mes",
  "au",
  "aux",
  "par",
  "est",
  "suis",
  "ai",
  "qui",
  "que",
  "chez",
  "stage",
];
const EN_WORDS = [
  "the",
  "and",
  "of",
  "to",
  "in",
  "for",
  "with",
  "on",
  "my",
  "an",
  "is",
  "am",
  "at",
  "by",
  "as",
  "from",
  "that",
  "which",
  "i",
  "built",
  "led",
  "managed",
  "developed",
  "intern",
];

function collectText(value, out) {
  if (typeof value === "string") {
    if (value.trim().length >= 25) out.push(value);
  } else if (Array.isArray(value)) {
    value.forEach((v) => collectText(v, out));
  } else if (value && typeof value === "object") {
    Object.values(value).forEach((v) => collectText(v, out));
  }
}

// Renvoie "fr", "en" ou null quand il n'y a pas assez de texte pour décider.
export function guessLang(data) {
  const texts = [];
  collectText(data, texts);
  const words = texts
    .join(" ")
    .toLowerCase()
    .split(/[^a-zàâçéèêëîïôûùüÿœ']+/)
    .filter(Boolean);
  if (words.length < 12) return null;
  let fr = 0;
  let en = 0;
  for (const w of words) {
    if (FR_WORDS.includes(w)) fr += 1;
    if (EN_WORDS.includes(w)) en += 1;
    if (/[àâçéèêëîïôûùüÿœ]/.test(w)) fr += 1;
  }
  if (fr >= en * 1.5 && fr >= 3) return "fr";
  if (en >= fr * 1.5 && en >= 3) return "en";
  return null;
}
