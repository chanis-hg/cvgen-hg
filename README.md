# Wura

Wura est un créateur de CV en ligne pour les étudiants et jeunes diplômés du Bénin. Gratuit, sans compte : les données restent dans le navigateur, et le CV sort en PDF A4 propre, au texte réel et sélectionnable.

Démo : https://wura-cv.vercel.app

![L'éditeur de Wura : formulaire à gauche, CV en direct à droite](docs/images/editeur.png)

## À qui il s'adresse et pourquoi

Un étudiant qui prépare son premier stage n'a souvent ni modèle propre, ni abonnement, ni forfait de données pour travailler longtemps en ligne. Wura vise ce cas : rien à créer comme compte, une première visite suffit pour fonctionner ensuite hors connexion, des étapes courtes et des exemples remplis pour ne pas partir d'une page blanche.

Les usages locaux (photo, état civil, références) viennent d'un guide, pas d'un sondage de recruteurs béninois : c'est une hypothèse à vérifier, pas un fait établi.

## Ce que fait le site

- Éditeur en 4 étapes (identité, parcours, compétences, finalisation), formulaire à gauche et CV en direct à droite. Sur téléphone : onglets Formulaire et Aperçu.
- 10 modèles et plusieurs mises en page, avec le même rendu à l'aperçu et dans le PDF.
- En-tête avec libellés (E-mail, Tél., WhatsApp, Portfolio, GitHub, LinkedIn), lien WhatsApp si le numéro y est.
- Certifications regroupées par organisme (Sololearn, LinkedIn Learning, Udemy…).
- Technologies utilisées par expérience et par projet, en pastilles.
- Projets phares (2 au maximum) puis autres projets, ou une seule section si aucun n'est mis en avant.
- Compétences classées automatiquement par catégorie (Backend, Frontend, Design, Outils, Bureautique, Gestion, Communication), sans IA ni réseau : un dictionnaire local, modifiable d'un clic.
- Photo recadrable (déplacement et zoom), cadrage par défaut sur le haut du corps.
- Pied de page imprimé : nom, numéro de page, et mention « Créé avec Wura » que l'on peut retirer.
- Mode Bénin (photo, état civil, références) ou International (sobre).
- Dates en mois + année, sorties en MM/AAAA, la seule écriture que les logiciels de tri lisent de façon fiable.
- Assistant d'écriture local : constructeur d'accroche, formules plus soutenues, correcteur du navigateur. LanguageTool est optionnel et ne s'exécute que sur clic.
- Vérification du CV avant téléchargement (contact, accroche, formation, longueur, chiffres dans les missions).
- Sauvegarde automatique dans le navigateur, export et import JSON, français et anglais, hors connexion (PWA).

![Quatre des dix modèles](docs/images/modeles.png)

Sur téléphone :

<img src="docs/images/mobile.png" alt="L'éditeur sur un écran de 390 px" width="260">

## Choix techniques

- **Aucun serveur, aucune base de données.** Tout est dans `localStorage` (clé `cvgen:v2`). Moins de coût, rien à protéger côté serveur, et l'utilisateur garde ses données.
- **PDF par l'impression du navigateur.** Le texte reste réel et sélectionnable, ce qui compte pour les logiciels de tri, et il n'y a aucune dépendance de génération de PDF à charger sur une connexion lente.
- **Modèle = configuration.** Un modèle est un ordre de sections et une mise en page dans `src/data/templates.js` et `src/data/layouts.js` : en ajouter un ne demande pas de nouveau composant.
- **CSS Modules et jetons.** Un jeu de variables pour l'interface, un autre pour le document imprimé.
- **Anciennes sauvegardes préservées.** Les champs ajoutés au fil du temps sont tous facultatifs et normalisés au chargement.

## Stack

React 18, Vite 5, CSS Modules, Vitest et Testing Library, ESLint, Prettier. Polices : Wúrà mi by GemmaS (titres) et Google Sans Flex (texte), toutes deux sous licence SIL OFL et auto-hébergées.

## Lancer en local

```bash
npm install
npm run dev
```

Commandes utiles : `npm test`, `npm run lint`, `npm run format`, `npm run build`.

## Structure

```
src/
  components/   Landing, choix du modèle, feuille de CV, composants communs
  editor/       Éditeur, étapes, recadrage photo, assistant d'écriture, vérifications
  data/         Modèle de données, modèles, mises en page, catégories de compétences
  lib/          Validation, dates, image, groupes, étiquettes, pied de page, LanguageTool
  styles/       Jetons de couleur, jetons de mouvement, base, polices
  i18n/         Textes français et anglais, libellés du CV
  test/         Tests unitaires et de composants
docs/           Domaine, licences, monétisation, lancement, test utilisateurs, étude de cas
```

## Variables d'environnement (facultatives)

- `VITE_PORTFOLIO_URL` : lien du pied de page (par défaut gaiuschanis.vercel.app)
- `VITE_CONTACT_EMAIL` : adresse affichée sur la page de confidentialité (rien n'est affiché si elle est vide)
- `VITE_WHATSAPP_URL` : active le lien de retour d'avis par WhatsApp

## Couleur

Trois rôles, et un seul usage par rôle.

| Rôle                 | Jetons                    | Usage                                                      |
| -------------------- | ------------------------- | ---------------------------------------------------------- |
| Action               | `--accent`                | Ce sur quoi on clique, et l'anneau de focus. Rien d'autre. |
| Avancer dans le flux | `--ink`                   | Le seul bouton « Continuer ».                              |
| Alerte               | `--attention`, `--danger` | Ce qui reste à faire, puis ce qui est irréversible.        |
| Document             | `--doc-*`                 | Le CV : jeu plus sobre, pensé pour l'impression.           |

L'accent servait auparavant de marque, d'action, de lien, de titre de section du CV, de
libellé d'intertitre, d'anneau de focus et de puce. Une couleur qui veut dire sept choses
n'en dit plus aucune. Les intertitres sont passés en gris et les titres de section du CV en
quasi-noir : le filet les sépare déjà, et le document tient mieux à l'impression en noir et
blanc. Pas de vert : « fait » est discret, seul « à faire » ressort.

## Vérifications

Contrôlées en décembre 2026, sur la version courante.

| Vérification               | Résultat                                                                                 |
| -------------------------- | ---------------------------------------------------------------------------------------- |
| `npm test`                 | 278 tests                                                                                |
| `npm run lint`             | propre                                                                                   |
| Accessibilité (axe, A/AA)  | 0 violation sur 10 pages, thèmes clair et sombre, en 1280 px et en 390 px                |
| PDF                        | 10 modèles en vrai Chromium : 1 ou 2 pages A4 selon le contenu, texte réel, pied de page |
| Défilement des suggestions | reproduit puis corrigé en émulation tactile (pas encore testé sur un vrai téléphone)     |

## Limites connues

- Le pied de page imprimé (nom, numéro de page, mention Wura) passe par les marges de page du navigateur : il s'affiche avec Chrome et Edge, et peut être absent ailleurs.
- Le lien WhatsApp suppose l'indicatif 229 quand le numéro n'en a pas et que le mode est Bénin ; à vérifier avec un vrai numéro.
- Le classement des compétences repose sur un dictionnaire local : ce qu'il ne connaît pas va dans « Autres ».
- Les mises en page à deux colonnes ne sont pas garanties pour les logiciels de tri automatique ; les mises en page à une colonne sont plus sûres.
- Les intitulés de section ressortent intacts de `pdftotext`, mais aucun envoi test dans un vrai logiciel de tri n'a été fait.
- L'interlettrage des titres du CV est volontairement limité à 0,06 em : au-delà, la couche texte du PDF découpe les mots.
- Les tests tactiles sont faits en émulation, pas sur un parc de téléphones réels.
- La vérification de grammaire envoie le texte à LanguageTool (service tiers) seulement quand l'utilisateur le demande.

## Licences

Code, textes et modèles : tous droits réservés (voir `LICENSE`). Polices : SIL OFL 1.1 (textes dans `src/assets/fonts` et dans le paquet @fontsource). Détail des licences : `docs/licences.md`.

Changer de nom de domaine : `docs/domaine.md`. Pistes de revenus : `docs/monetisation.md`.

Fait par [Gaïus Chanis HONTONWAKOU](https://gaiuschanis.vercel.app)
