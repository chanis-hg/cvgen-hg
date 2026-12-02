const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const URL_LIKE = /^(https?:\/\/)?([a-z0-9-]+\.)+[a-z]{2,}(\/\S*)?$/i;

export const isEmail = (v) => EMAIL.test(v.trim());

export function isPhone(v) {
  const digits = v.replace(/[\s().-]/g, "");
  return /^\+?\d{8,15}$/.test(digits);
}

export function isUrl(v) {
  return URL_LIKE.test(v.trim());
}

export function toHref(v) {
  const value = v.trim();
  return /^https?:\/\//i.test(value) ? value : `https://${value}`;
}

export function displayUrl(v) {
  return v
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/$/, "");
}

// Un lien très long (prototype Figma, par exemple) casserait la mise en page :
// on en montre le début, le lien lui-même reste complet.
export function shortUrl(v, max = 44) {
  const text = displayUrl(v).replace(/^www\./i, "");
  return text.length > max ? `${text.slice(0, max - 1)}…` : text;
}

// A recruiter reading the PDF on screen should be able to tap the address or
// the number. Both return null on anything that doesn't look like one, so a
// half-typed field is printed as plain text rather than as a broken link.
export function mailHref(v) {
  const value = v.trim();
  return isEmail(value) ? `mailto:${value}` : null;
}

export function telHref(v) {
  if (!isPhone(v)) return null;
  const cleaned = v.trim().replace(/[^\d+]/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}

// wa.me veut le numéro en format international, sans « + » ni zéros de tête.
// Sans indicatif saisi, on suppose le Bénin (229) quand le CV est en mode Bénin ;
// ailleurs on ne devine pas et le numéro reste du texte simple.
export function waHref(v, region) {
  if (!isPhone(v)) return null;
  const value = v.trim();
  const digits = value.replace(/\D/g, "");
  if (!digits) return null;
  if (value.startsWith("+")) return `https://wa.me/${digits}`;
  if (value.startsWith("00")) return `https://wa.me/${digits.slice(2)}`;
  return region === "benin" ? `https://wa.me/229${digits}` : null;
}

export function validateIdentity(data) {
  const errors = {};
  if (!data.firstName.trim()) errors.firstName = "required";
  if (!data.lastName.trim()) errors.lastName = "required";
  if (!data.jobTitle.trim()) errors.jobTitle = "required";
  if (!data.email.trim()) errors.email = "required";
  else if (!isEmail(data.email)) errors.email = "invalid";
  if (data.phone.trim() && !isPhone(data.phone)) errors.phone = "invalid";
  for (const key of ["linkedin", "github", "website"]) {
    if (data[key].trim() && !isUrl(data[key])) errors[key] = "invalid";
  }
  return errors;
}

/**
 * Recruiters and tracking systems both reward a result over a task description
 * ("corrigé 20 anomalies" beats "correction d'anomalies"), and a beginner
 * rarely thinks of it on their own. Any digit counts: a quantity, a duration,
 * a number of people.
 */
export function hasFigures(data) {
  return [...data.experiences, ...data.projects].some((item) => /\d/.test(item.description || ""));
}

// Deux natures de contrôle, et elles ne se valent pas.
//
// « fix » : un défaut que l'outil constate objectivement. Un e-mail mal
// formé est mal formé, point. Ceux-là portent un triangle.
//
// « tip » : un conseil. Soit le seuil relève du jugement (pourquoi trois
// compétences et pas deux ?), soit l'outil est tout simplement incapable
// de vérifier ce qu'il demande — aucune expression régulière ne distingue
// un résultat mesuré d'un numéro de version. Leur donner le même triangle
// qu'à un défaut ferait porter au panneau une autorité qu'il n'a pas.
const KIND = {
  name: "fix",
  title: "fix",
  email: "fix",
  phone: "fix",
  education: "fix",
  experience: "fix",
  photo: "fix",
  summary: "tip",
  skills: "tip",
  figures: "tip",
};

export function kindOf(id) {
  return KIND[id] ?? "tip";
}

export function runChecks(data, { region = "benin" } = {}) {
  const summaryLength = data.summary.trim().length;
  const described = [...data.experiences, ...data.projects].some((item) => (item.description || "").trim());
  const checks = [
    { id: "name", ok: Boolean(data.firstName.trim() && data.lastName.trim()) },
    { id: "title", ok: Boolean(data.jobTitle.trim()) },
    { id: "email", ok: isEmail(data.email) },
    { id: "phone", ok: isPhone(data.phone) },
    { id: "summary", ok: summaryLength >= 60 && summaryLength <= 400 },
    { id: "education", ok: data.education.length > 0 },
    { id: "experience", ok: data.experiences.length + data.projects.length > 0 },
    { id: "skills", ok: data.skills.length >= 3 },
  ];
  // only worth raising once something is actually described
  if (described) checks.push({ id: "figures", ok: hasFigures(data) });
  if (region === "benin") checks.push({ id: "photo", ok: Boolean(data.photo) });
  return checks.map((c) => ({ ...c, kind: kindOf(c.id) }));
}

export function hasCvContent(data) {
  const hasName = Boolean(data.firstName.trim() || data.lastName.trim());
  const hasText = Boolean(data.jobTitle.trim() || data.summary.trim());
  const hasItems =
    data.education.length +
      data.certifications.length +
      data.experiences.length +
      data.projects.length +
      data.skills.length >
    0;
  return hasName && (hasText || hasItems);
}

// Tout ce qu'un contrôle signale n'a pas le même poids. Ces six-là
// empêchent le CV de faire son travail : sans nom on ne sait pas qui
// postule, sans contact on ne peut pas rappeler, sans parcours il n'y a
// rien à lire. Le reste — l'accroche, les chiffres, la photo — améliore un
// CV sans le rendre inutilisable, et ne mérite donc pas d'arrêter
// quelqu'un au moment du téléchargement.
const IMPORTANT = new Set(["name", "title", "email", "phone", "education", "experience"]);

// À quelle étape se trouve ce qui manque, pour pouvoir y emmener la
// personne directement plutôt que de la laisser chercher.
const CHECK_STEP = {
  name: 0,
  title: 0,
  email: 0,
  phone: 0,
  summary: 0,
  education: 1,
  experience: 1,
  skills: 2,
};

export function missingImportant(checks) {
  return checks.filter((c) => !c.ok && IMPORTANT.has(c.id));
}

export function stepForCheck(id) {
  return CHECK_STEP[id] ?? 0;
}
