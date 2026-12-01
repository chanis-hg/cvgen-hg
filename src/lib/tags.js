const SEPARATORS = /[,;·]/;

const fold = (text) => text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLocaleLowerCase();

// « React, Laravel ; MySQL » devient ["React", "Laravel", "MySQL"], sans
// doublons (casse ignorée) ni éléments vides.
export function splitTags(text) {
  const seen = new Set();
  const tags = [];
  for (const part of String(text || "").split(SEPARATORS)) {
    const tag = part.trim();
    const key = fold(tag);
    if (!tag || seen.has(key)) continue;
    seen.add(key);
    tags.push(tag);
  }
  return tags;
}

// Propositions pour le mot en cours de saisie : celles qui le contiennent et
// qui ne sont pas déjà dans le champ.
export function tagSuggestions(text, candidates, max = 6) {
  const value = String(text || "");
  const used = new Set(splitTags(value).map(fold));
  const current = fold(value.split(SEPARATORS).pop().trim());
  const out = [];
  for (const name of candidates) {
    const key = fold(name);
    if (used.has(key) || (current && !key.includes(current))) continue;
    out.push(name);
    if (out.length === max) break;
  }
  return out;
}

export function addTag(text, tag) {
  const parts = String(text || "").split(SEPARATORS);
  const typing = parts.pop().trim();
  const kept = parts.map((p) => p.trim()).filter(Boolean);
  const replaced = typing && fold(tag).includes(fold(typing)) ? kept : [...kept, ...(typing ? [typing] : [])];
  return [...replaced, tag].join(", ");
}
