const key = (text) => text.trim().toLocaleLowerCase();

// Regroupe les certificats d'un même organisme, sans tenir compte de la casse
// ni des espaces. L'ordre est celui de la première apparition, et un
// certificat sans organisme reste seul.
export function groupByIssuer(certifications) {
  const groups = [];
  const byKey = new Map();
  for (const item of certifications) {
    const issuer = (item.issuer || "").trim();
    if (!issuer) {
      groups.push({ issuer: "", items: [item] });
      continue;
    }
    const k = key(issuer);
    if (!byKey.has(k)) {
      const group = { issuer, items: [] };
      byKey.set(k, group);
      groups.push(group);
    }
    byKey.get(k).items.push(item);
  }
  return groups;
}
