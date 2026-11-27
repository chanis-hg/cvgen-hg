export const PRIVACY = {
  fr: {
    title: "Confidentialité",
    updated: "Dernière mise à jour : 27 novembre 2026",
    intro:
      "Wura fonctionne dans votre navigateur et n'a ni compte, ni base de données. Cette page dit ce qui reste sur votre appareil, ce qui en sort, et comment tout effacer.",
    sections: [
      {
        title: "Ce qui reste sur votre appareil",
        items: [
          "Votre CV (identité, coordonnées, parcours, photo, réglages) est enregistré dans le stockage local de votre navigateur. Wura n'a pas de serveur qui le reçoive.",
          "Le PDF est créé par la fenêtre d'impression de votre navigateur. Il n'est téléversé nulle part.",
          "Le code de Wura ne dépose aucun cookie et n'appelle aucun service externe, à l'exception du correcteur facultatif décrit plus bas : ni publicité, ni police de caractères externe. Les statistiques de visite sont décrites plus bas.",
          "Pour fonctionner sans connexion, le site garde ses propres fichiers en cache dans votre navigateur. Ce cache ne contient pas votre CV.",
        ],
      },
      {
        title: "Ce qui sort de votre appareil",
        items: [
          "Le correcteur de grammaire est facultatif. Seulement si vous cliquez sur « Vérifier », le texte de votre accroche (le résumé de votre profil) et sa langue sont envoyés à LanguageTool (api.languagetool.org), un service externe gratuit exploité par Learneo, Inc. (États-Unis). Rien n'est envoyé sans ce clic.",
          "La politique de LanguageTool ne donne pas de durée de conservation pour ce service, et Wura ne peut pas la contrôler. N'envoyez pas d'informations sensibles.",
          "Wura compte les visites avec Vercel Web Analytics : pages vues, pays, type d'appareil, navigateur, site d'origine, et quelques actions (PDF téléchargé, modèle choisi, bouton Partager). Ces statistiques sont anonymes et sans cookie. Elles ne contiennent jamais le contenu de votre CV. Elles sont désactivées si votre navigateur envoie le signal « Do Not Track ».",
          "Comme tout site, l'hébergeur de Wura (Vercel) reçoit les informations techniques d'une connexion (adresse IP, navigateur, page demandée) quand vous ouvrez le site, et peut les journaliser selon sa propre politique. Votre CV n'en fait pas partie.",
        ],
        links: [
          {
            label: "Politique de confidentialité de LanguageTool",
            href: "https://www.languagetool.org/privacy",
          },
          {
            label: "Politique de confidentialité de Vercel",
            href: "https://vercel.com/legal/privacy-notice",
          },
          {
            label: "Vercel Web Analytics : confidentialité",
            href: "https://vercel.com/docs/analytics/privacy-policy",
          },
        ],
      },
      {
        title: "Garder ou effacer votre CV",
        items: [
          "« Enregistrer une copie » crée un fichier qui contient toutes vos données en clair. Rangez-le comme un document personnel.",
          "« Effacer mon CV » (dernière étape de l'éditeur) supprime vos données de cet appareil. Vider les données du navigateur a le même effet, et la navigation privée les supprime à la fermeture.",
          "Sur un appareil partagé, effacez votre CV quand vous avez fini.",
          "L'effacement ne supprime pas un texte déjà envoyé au correcteur de grammaire.",
        ],
      },
    ],
    contact: "Une question ? Contactez l'auteur depuis son portfolio :",
  },
  en: {
    title: "Privacy",
    updated: "Last updated: 27 November 2026",
    intro:
      "Wura runs in your browser and has no account and no database. This page says what stays on your device, what leaves it, and how to erase everything.",
    sections: [
      {
        title: "What stays on your device",
        items: [
          "Your resume (identity, contact details, background, photo, settings) is saved in your browser's local storage. Wura has no server that receives it.",
          "The PDF is created by your browser's print window. It is not uploaded anywhere.",
          "Wura's code sets no cookies and calls no external service, except for the optional grammar check described below: no advertising, no external fonts. Visit statistics are described below.",
          "To work offline, the site keeps its own files in your browser's cache. That cache does not contain your resume.",
        ],
      },
      {
        title: "What leaves your device",
        items: [
          'The grammar check is optional. Only if you click "Check", the text of your summary (the profile opening line) and its language are sent to LanguageTool (api.languagetool.org), a free external service run by Learneo, Inc. (United States). Nothing is sent without that click.',
          "LanguageTool's policy gives no retention period for this service, and Wura cannot control it. Do not send sensitive information.",
          "Wura counts visits with Vercel Web Analytics: page views, country, device type, browser, referring site, and a few actions (PDF downloaded, template chosen, Share button). These statistics are anonymous and cookie-free. They never contain the content of your resume. They are switched off if your browser sends the Do Not Track signal.",
          "Like any website, Wura's host (Vercel) receives the technical details of a connection (IP address, browser, requested page) when you open the site, and may log them under its own policy. Your resume is not part of that.",
        ],
        links: [
          { label: "LanguageTool privacy policy", href: "https://www.languagetool.org/privacy" },
          { label: "Vercel privacy notice", href: "https://vercel.com/legal/privacy-notice" },
          { label: "Vercel Web Analytics privacy", href: "https://vercel.com/docs/analytics/privacy-policy" },
        ],
      },
      {
        title: "Keeping or erasing your resume",
        items: [
          '"Save a backup copy" creates a file that holds all your data in clear text. Store it like a personal document.',
          '"Erase my resume" (last step of the editor) removes your data from this device. Clearing the browser data has the same effect, and private browsing deletes it when you close the window.',
          "On a shared device, erase your resume when you are done.",
          "Erasing does not delete a text already sent to the grammar check.",
        ],
      },
    ],
    contact: "A question? Contact the author from his portfolio:",
  },
};
