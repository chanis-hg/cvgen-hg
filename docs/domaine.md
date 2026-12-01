# Passer à un nom de domaine propre

Exemple avec `https://wura.bj`. Remplace par ton adresse.

1. Achète le domaine chez un revendeur (pour un `.bj`, passe par un bureau d'enregistrement agréé au Bénin ; pour un `.com`, n'importe quel registrar connu).
2. Dans Vercel : projet → **Settings** → **Domains** → **Add**, tape le domaine. Vercel affiche les enregistrements DNS à créer chez ton revendeur (un enregistrement A pour `@`, un CNAME pour `www`). Attends que les deux lignes passent au vert. Vercel crée le HTTPS tout seul.
3. Dans ton dépôt, lance : `node scripts/set-domain.js https://wura.bj`. Le script remplace l'ancienne adresse (`wura-cv.vercel.app` par défaut ; pour un deuxième changement, donne l'ancienne adresse en second argument) dans `index.html`, le plan du site, `robots.txt`, les guides, le README, les docs et le test SEO.
4. Lance `npm test`, puis `git add -A`, `git commit`, `git push`.
5. Dans Vercel, garde l'ancienne adresse `wura-cv.vercel.app` et mets-la en redirection vers le nouveau domaine (Domains → l'ancienne adresse → **Redirect to**).
6. Google Search Console : ajoute le nouveau domaine comme nouvelle propriété et vérifie-le (méthode DNS conseillée, elle évite la balise HTML). Envoie `sitemap.xml`. Sur l'ancienne propriété, utilise « Changement d'adresse » si Google le propose.
7. Mets à jour les adresses à la main : profil LinkedIn, GitHub, portfolio, signature d'e-mail, publications.

Vérifications après coup : `/privacy`, `/mentions-legales`, `/conditions`, `/guides/` et `/sitemap.xml` doivent s'ouvrir sur le nouveau domaine.
