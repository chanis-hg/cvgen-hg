// Pied de page imprimé : « Prénom NOM · CV · 1/2 » au centre, et la mention
// discrète de Wura à droite. Il passe par les marges de page du navigateur
// (@page), seule façon d'obtenir un numéro de page. Chrome et Edge les
// gèrent ; ailleurs le pied de page est simplement absent, sans rien casser.
const escapeCss = (text) =>
  text
    .replace(/[\\"]/g, "\\$&")
    .replace(/[\r\n]+/g, " ")
    .trim();

export function footerCss({ name = "", mark = true, markText = "Créé avec Wura" }) {
  const who = escapeCss(name);
  const center = who
    ? `"${who} · CV · " counter(page) "/" counter(pages)`
    : `counter(page) "/" counter(pages)`;
  const box =
    "font: 7.5pt/1 'Google Sans Flex Variable', ui-sans-serif, system-ui, sans-serif; color: #6b6558;";
  const right = mark ? `@bottom-right { content: "${escapeCss(markText)}"; ${box} }` : "";
  return `@page { @bottom-center { content: ${center}; ${box} } ${right} }`;
}
