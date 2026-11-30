/**
 * One filled CV per template, for the gallery.
 *
 * These are shown at a glance and read at full size, so they do double duty:
 * they let someone see the shape of a finished CV before typing anything, and
 * they are a worked example of how to write one. The wording is deliberately
 * plain and concrete — a student copying the tone of these entries ends up
 * with a better CV than one copying a job board's boilerplate.
 *
 * Every address is on example.com and every number is in the +229 01 97 00 00
 * range reserved here for documentation, so nothing resolves to a real person.
 */

export const SAMPLES = {
  stage: {
    firstName: "Aïcha",
    lastName: "DOSSOU",
    jobTitle: "Étudiante en informatique",
    location: "Abomey-Calavi, Bénin",
    phone: "+229 01 97 00 14 22",
    email: "aicha.dossou@example.com",
    linkedin: "linkedin.com/in/exemple-aicha-dossou",
    github: "github.com/exemple-aichadossou",
    website: "",
    photo: null,
    summary:
      "Étudiante en deuxième année d'informatique à l'IFRI. Je cherche un stage de trois mois en développement web pour mettre en pratique ce que j'apprends et découvrir le travail en équipe.",
    education: [
      {
        school: "IFRI — Université d'Abomey-Calavi",
        degree: "Licence en informatique",
        startDate: "10/2024",
        endDate: "",
        current: true,
        detail: "Algorithmique, bases de données, développement web.",
      },
      {
        school: "CEG Le Nokoué, Cotonou",
        degree: "Baccalauréat série D",
        startDate: "09/2021",
        endDate: "07/2024",
        current: false,
        detail: "Mention bien.",
      },
    ],
    certifications: [
      { name: "Python Developer", issuer: "Sololearn", year: "2025", link: "" },
      { name: "Les fondamentaux de React", issuer: "LinkedIn Learning", year: "2026", link: "" },
    ],
    experiences: [],
    projects: [
      {
        name: "Kandi",
        stack: "React, Vite",
        link: "github.com/exemple-aichadossou/kandi",
        description:
          "Site vitrine pour une couturière du quartier : catalogue de modèles et prise de contact par WhatsApp. Utilisé depuis six mois.",
      },
      {
        name: "Suivi de dépenses",
        stack: "JavaScript, LocalStorage",
        link: "",
        description:
          "Petite application de budget qui fonctionne sans connexion, écrite pour m'exercer aux formulaires et au stockage local.",
      },
    ],
    skills: [
      { name: "HTML" },
      { name: "CSS" },
      { name: "JavaScript" },
      { name: "React" },
      { name: "Python" },
      { name: "Git" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Fon", level: 3 },
      { name: "Anglais", level: 1 },
    ],
    interests: [{ name: "Football" }, { name: "Échecs" }, { name: "Bénévolat" }],
    qualities: [{ name: "Curiosité" }, { name: "Esprit d'équipe" }, { name: "Autonomie" }],
  },

  chrono: {
    firstName: "Raymond",
    lastName: "AGOSSOU",
    jobTitle: "Comptable",
    location: "Cotonou, Bénin",
    phone: "+229 01 97 00 38 07",
    email: "raymond.agossou@example.com",
    linkedin: "linkedin.com/in/exemple-raymond-agossou",
    github: "",
    website: "",
    photo: null,
    summary:
      "Huit ans de comptabilité en PME et en cabinet. Je tiens une comptabilité complète du justificatif au bilan, en normes SYSCOHADA, et je forme les équipes aux outils.",
    education: [
      {
        school: "ENEAM — Université d'Abomey-Calavi",
        degree: "Licence en comptabilité et gestion",
        startDate: "10/2014",
        endDate: "07/2017",
        current: false,
        detail: "",
      },
    ],
    certifications: [{ name: "Sage 100 Comptabilité", issuer: "Sage", year: "2021", link: "" }],
    experiences: [
      {
        company: "Cabinet Tchibozo & Associés",
        position: "Comptable principal",
        startDate: "03/2021",
        endDate: "",
        current: true,
        description:
          "Tenue de la comptabilité de onze clients, de la saisie au bilan. Préparation des déclarations fiscales mensuelles. Formation de deux assistants à Sage.",
      },
      {
        company: "Établissements Hounkpatin",
        position: "Comptable",
        startDate: "01/2018",
        endDate: "02/2021",
        current: false,
        description:
          "Comptabilité générale et paie d'une entreprise de trente salariés. Mise en place du suivi des stocks, qui a réduit les écarts d'inventaire.",
      },
      {
        company: "Cabinet Tchibozo & Associés",
        position: "Assistant comptable",
        startDate: "08/2017",
        endDate: "12/2017",
        current: false,
        description: "Saisie des pièces et rapprochements bancaires.",
      },
    ],
    projects: [],
    skills: [
      { name: "SYSCOHADA" },
      { name: "Sage 100" },
      { name: "Excel avancé" },
      { name: "Paie" },
      { name: "Déclarations fiscales" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Anglais", level: 1 },
    ],
    interests: [{ name: "Lecture" }, { name: "Natation" }, { name: "Vie associative" }],
  },

  hybride: {
    firstName: "Nadège",
    lastName: "HOUNKPATIN",
    jobTitle: "Chargée de communication digitale",
    location: "Porto-Novo, Bénin",
    phone: "+229 01 97 00 52 61",
    email: "nadege.hounkpatin@example.com",
    linkedin: "linkedin.com/in/exemple-nadege-hounkpatin",
    github: "",
    website: "nadegeh.example.com",
    photo: null,
    summary:
      "Six ans en communication institutionnelle, en reconversion vers le marketing digital. Je rédige, je gère des pages et j'analyse ce que les publications rapportent réellement.",
    education: [
      {
        school: "FLLAC — Université d'Abomey-Calavi",
        degree: "Licence en lettres modernes",
        startDate: "10/2015",
        endDate: "07/2018",
        current: false,
        detail: "",
      },
    ],
    certifications: [
      { name: "Fondamentaux du marketing digital", issuer: "Google", year: "2025", link: "" },
      { name: "Meta Certified Digital Marketing Associate", issuer: "Meta", year: "2026", link: "" },
    ],
    experiences: [
      {
        company: "ONG Sɔ Ayidego",
        position: "Chargée de communication",
        startDate: "09/2019",
        endDate: "",
        current: true,
        description:
          "Rédaction des supports et animation des réseaux. La page Facebook est passée de 2 000 à 18 000 abonnés en trois ans.",
      },
      {
        company: "Mairie de Porto-Novo",
        position: "Assistante de communication",
        startDate: "10/2018",
        endDate: "08/2019",
        current: false,
        description: "Couverture des événements municipaux, rédaction du bulletin trimestriel.",
      },
    ],
    projects: [],
    skills: [
      { name: "Rédaction web" },
      { name: "Meta Business Suite" },
      { name: "Canva" },
      { name: "Google Analytics" },
      { name: "Photographie" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Anglais", level: 2 },
      { name: "Gun", level: 3 },
    ],
    interests: [{ name: "Cuisine" }, { name: "Voyages" }, { name: "Bénévolat" }],
    qualities: [{ name: "Sens de l'écoute" }, { name: "Rigueur" }],
  },

  dev: {
    firstName: "Serge",
    lastName: "ADJOVI",
    jobTitle: "Développeur web",
    location: "Cotonou, Bénin",
    phone: "+229 01 97 00 71 45",
    email: "serge.adjovi@example.com",
    linkedin: "linkedin.com/in/exemple-serge-adjovi",
    github: "github.com/exemple-sergeadjovi",
    website: "sergeadjovi.example.com",
    photo: null,
    summary:
      "Développeur web, deux ans d'expérience. Je conçois des interfaces légères, pensées pour des connexions lentes et des téléphones d'entrée de gamme.",
    education: [
      {
        school: "IFRI — Université d'Abomey-Calavi",
        degree: "Licence en génie logiciel",
        startDate: "10/2020",
        endDate: "07/2023",
        current: false,
        detail: "",
      },
    ],
    certifications: [{ name: "Responsive Web Design", issuer: "freeCodeCamp", year: "2023", link: "" }],
    experiences: [
      {
        company: "Agence Lumen, Cotonou",
        position: "Développeur front-end",
        startDate: "09/2024",
        endDate: "",
        current: true,
        description:
          "Développement de sites clients en React. J'ai divisé par trois le poids de la page d'accueil du plus gros client, qui se charge maintenant en moins de deux secondes en 3G.",
      },
      {
        company: "Freelance",
        position: "Développeur web",
        startDate: "08/2023",
        endDate: "08/2024",
        current: false,
        description: "Sites vitrines et boutiques pour des commerçants de Cotonou et de Calavi.",
      },
    ],
    projects: [
      {
        name: "Tchiwi",
        stack: "React, Vite, IndexedDB",
        link: "github.com/exemple-sergeadjovi/tchiwi",
        description:
          "Carnet de commandes hors connexion pour les petits commerces. Se synchronise quand le réseau revient.",
      },
      {
        name: "Zem",
        stack: "JavaScript, Leaflet",
        link: "github.com/exemple-sergeadjovi/zem",
        description: "Calculateur de tarif de zémidjan à partir de la distance réelle du trajet.",
      },
    ],
    skills: [
      { name: "JavaScript" },
      { name: "React" },
      { name: "TypeScript" },
      { name: "Node.js" },
      { name: "PostgreSQL" },
      { name: "Git" },
      { name: "Figma" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Anglais", level: 2 },
    ],
    interests: [{ name: "Échecs" }, { name: "Veille technologique" }, { name: "Basketball" }],
  },

  vitrine: {
    firstName: "Mélanie",
    lastName: "SOGLO",
    jobTitle: "Designer graphique",
    location: "Cotonou, Bénin",
    phone: "+229 01 97 00 90 13",
    email: "melanie.soglo@example.com",
    linkedin: "linkedin.com/in/exemple-melanie-soglo",
    github: "",
    website: "melaniesoglo.example.com",
    photo: null,
    summary:
      "Designer graphique, quatre ans en identité visuelle et édition. Je travaille surtout pour des marques locales qui veulent se tenir debout face aux grandes enseignes.",
    education: [
      {
        school: "IMA — Institut de Multimédia Appliqué",
        degree: "Licence en design graphique",
        startDate: "10/2018",
        endDate: "07/2021",
        current: false,
        detail: "",
      },
    ],
    certifications: [
      { name: "Adobe Certified Professional — Illustrator", issuer: "Adobe", year: "2024", link: "" },
    ],
    experiences: [
      {
        company: "Studio Agbo",
        position: "Designer graphique",
        startDate: "02/2022",
        endDate: "",
        current: true,
        description:
          "Identités visuelles et packagings pour des marques agroalimentaires béninoises. Une quinzaine de chartes livrées.",
      },
      {
        company: "Imprimerie Tundé",
        position: "Infographiste",
        startDate: "09/2021",
        endDate: "01/2022",
        current: false,
        description: "Mise en page et préparation des fichiers pour l'impression offset.",
      },
    ],
    projects: [
      {
        name: "Collection Adjagbo",
        stack: "Illustrator, InDesign",
        link: "",
        description: "Série d'affiches sur les marchés de Cotonou, exposée au Centre culturel en 2025.",
      },
    ],
    skills: [
      { name: "Illustrator" },
      { name: "InDesign" },
      { name: "Photoshop" },
      { name: "Figma" },
      { name: "Typographie" },
      { name: "Identité visuelle" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Anglais", level: 1 },
      { name: "Fon", level: 2 },
    ],
    interests: [{ name: "Dessin" }, { name: "Photographie" }, { name: "Cinéma" }],
    qualities: [{ name: "Créativité" }, { name: "Adaptabilité" }],
  },
  sobre: {
    firstName: "Pélagie",
    lastName: "TOSSOU",
    jobTitle: "Gestionnaire comptable",
    location: "Porto-Novo, Bénin",
    phone: "+229 01 95 44 20 71",
    email: "pelagie.tossou@example.com",
    linkedin: "linkedin.com/in/exemple-pelagie-tossou",
    github: "",
    website: "",
    photo: null,
    summary:
      "Neuf ans de comptabilité en PME, du journal d'achats à la liasse fiscale. Je cherche un poste de responsable administratif et financier dans une structure en croissance.",
    education: [
      {
        school: "ENEAM — Université d'Abomey-Calavi",
        degree: "Master en gestion financière et comptable",
        startDate: "10/2014",
        endDate: "09/2016",
        current: false,
        detail: "",
      },
      {
        school: "ENEAM — Université d'Abomey-Calavi",
        degree: "Licence en comptabilité et gestion",
        startDate: "10/2011",
        endDate: "07/2014",
        current: false,
        detail: "",
      },
    ],
    certifications: [
      { name: "SYSCOHADA révisé", issuer: "Ordre des experts-comptables", year: "2019", link: "" },
      { name: "Excel avancé", issuer: "LinkedIn Learning", year: "2023", link: "" },
    ],
    experiences: [
      {
        position: "Chef comptable",
        company: "Groupe Sèmè Distribution",
        startDate: "03/2021",
        endDate: "",
        current: true,
        description:
          "Tenue complète de la comptabilité de trois entités.\nClôture mensuelle ramenée de trois semaines à huit jours.\nEncadrement de deux comptables et d'un stagiaire.",
      },
      {
        position: "Comptable",
        company: "Bénin Agro Services",
        startDate: "01/2017",
        endDate: "02/2021",
        current: false,
        description:
          "Déclarations fiscales et sociales mensuelles.\nRapprochements bancaires et suivi des créances clients.",
      },
      {
        position: "Assistante comptable",
        company: "Cabinet Adjakpa & Associés",
        startDate: "10/2016",
        endDate: "12/2016",
        current: false,
        description: "Saisie des pièces et préparation des dossiers de révision.",
      },
    ],
    projects: [],
    skills: [
      { name: "SYSCOHADA" },
      { name: "Sage Comptabilité" },
      { name: "Excel" },
      { name: "Déclarations fiscales" },
      { name: "Paie" },
      { name: "Contrôle interne" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Anglais", level: 1 },
      { name: "Goun", level: 3 },
    ],
    interests: [{ name: "Lecture" }, { name: "Course à pied" }, { name: "Jardinage" }],
  },
  atelier: {
    firstName: "Kévin",
    lastName: "AHOUANDJINOU",
    jobTitle: "Designer & développeur front-end",
    location: "Cotonou, Bénin",
    phone: "+229 01 96 31 88 05",
    email: "kevin.ahouandjinou@example.com",
    linkedin: "linkedin.com/in/exemple-kevin-ahouandjinou",
    github: "github.com/exemple-kevinahouandjinou",
    website: "kevin-a.example.com",
    photo: null,
    summary:
      "Je dessine des interfaces et je les code. Quatre ans à travailler avec des commerçants et des associations du Bénin, surtout sur des sites qui doivent rester rapides sur un réseau lent.",
    education: [
      {
        school: "IFRI — Université d'Abomey-Calavi",
        degree: "Licence en informatique",
        startDate: "10/2019",
        endDate: "07/2022",
        current: false,
        detail: "",
      },
    ],
    certifications: [
      { name: "Responsive Web Design", issuer: "freeCodeCamp", year: "2022", link: "" },
      { name: "Figma pour les équipes produit", issuer: "Coursera", year: "2024", link: "" },
    ],
    experiences: [
      {
        position: "Développeur front-end",
        company: "Atelier Zinsou Digital",
        startDate: "06/2023",
        endDate: "",
        current: true,
        description:
          "Sites vitrines et boutiques pour une dizaine de clients locaux.\nPoids des pages divisé par trois en reprenant les images et les polices.\nMaquettes Figma remises directement en code.",
      },
      {
        position: "Designer web indépendant",
        company: "À son compte",
        startDate: "09/2021",
        endDate: "05/2023",
        current: false,
        description:
          "Identité visuelle et site pour des commerçants de Dantokpa.\nFormation des clients à la mise à jour de leur propre contenu.",
      },
    ],
    projects: [
      {
        name: "Tchiwa",
        stack: "React, Vite, Tailwind",
        link: "github.com/exemple-kevinahouandjinou/tchiwa",
        description:
          "Carte des marchés de Cotonou avec horaires et prix indicatifs. Fonctionne hors connexion après la première visite.",
      },
      {
        name: "Gbɛ̀",
        stack: "SVG, JavaScript",
        link: "github.com/exemple-kevinahouandjinou/gbe",
        description: "Petite bibliothèque de motifs inspirés des tissus béninois, libre d'usage.",
      },
    ],
    skills: [
      { name: "Figma" },
      { name: "React" },
      { name: "CSS" },
      { name: "Accessibilité" },
      { name: "Design système" },
      { name: "Typographie" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Anglais", level: 2 },
      { name: "Fon", level: 3 },
    ],
    interests: [{ name: "Cuisine" }, { name: "Mode et couture" }, { name: "Danse" }],
  },

  horizon: {
    firstName: "Fadilath",
    lastName: "ALAO",
    jobTitle: "Assistante commerciale",
    location: "Porto-Novo, Bénin",
    phone: "+229 01 97 00 61 90",
    email: "fadilath.alao@example.com",
    linkedin: "linkedin.com/in/exemple-fadilath-alao",
    github: "",
    website: "",
    photo: null,
    summary:
      "Deux ans de vente en boutique et de prise de commandes à distance. J'aime la relation client et je cherche un poste d'assistante commerciale pour structurer le suivi des clients dans une entreprise de Cotonou ou de Calavi.",
    education: [
      {
        school: "FASEG — Université d'Abomey-Calavi",
        degree: "Licence en commerce et marketing",
        startDate: "10/2021",
        endDate: "07/2024",
        current: false,
        detail: "Techniques de vente, marketing digital, relation client.",
      },
      {
        school: "Lycée Béhanzin, Porto-Novo",
        degree: "Baccalauréat série G2",
        startDate: "09/2018",
        endDate: "07/2021",
        current: false,
        detail: "Mention assez bien.",
      },
    ],
    certifications: [
      { name: "Fondamentaux du marketing digital", issuer: "Coursera", year: "2023", link: "" },
      { name: "Excel pour la gestion", issuer: "OpenClassrooms", year: "2024", link: "" },
    ],
    experiences: [
      {
        position: "Conseillère de vente",
        company: "Boutique Mode Hêvié",
        startDate: "07/2023",
        endDate: "",
        current: true,
        description:
          "Accueil et conseil d'une trentaine de clients par jour.\nTenue de la caisse et du stock en fin de journée.\nRelance des clientes par WhatsApp après chaque achat.",
      },
      {
        position: "Stagiaire assistante de vente",
        company: "Distribution Aïzo",
        startDate: "07/2022",
        endDate: "09/2022",
        current: false,
        description:
          "Saisie des commandes et suivi des livraisons.\nMise à jour du fichier clients (200 contacts).",
      },
    ],
    projects: [
      {
        name: "Catalogue WhatsApp",
        stack: "WhatsApp Business, Canva",
        link: "",
        description:
          "Catalogue de 40 produits avec photos et prix pour la boutique. Les clientes commandent directement par message.",
      },
    ],
    skills: [
      { name: "Relation client" },
      { name: "Vente conseil" },
      { name: "Excel" },
      { name: "Canva" },
      { name: "WhatsApp Business" },
      { name: "Négociation" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Fon", level: 3 },
      { name: "Anglais", level: 1 },
    ],
    interests: [{ name: "Football" }, { name: "Musique" }, { name: "Entrepreneuriat" }],
  },

  reperes: {
    firstName: "Christian",
    lastName: "TOGNIFODE",
    jobTitle: "Responsable logistique",
    location: "Cotonou, Bénin",
    phone: "+229 01 97 00 72 15",
    email: "christian.tognifode@example.com",
    linkedin: "linkedin.com/in/exemple-christian-tognifode",
    github: "",
    website: "",
    photo: null,
    summary:
      "Dix ans dans le transport de marchandises entre le port de Cotonou et les villes du nord. J'organise les flux, je réduis les retards et je forme les équipes de terrain.",
    education: [
      {
        school: "Université de Parakou",
        degree: "Licence professionnelle en logistique et transport",
        startDate: "10/2010",
        endDate: "07/2013",
        current: false,
        detail: "",
      },
      {
        school: "Lycée Technique Coulibaly, Cotonou",
        degree: "Baccalauréat série F4",
        startDate: "09/2007",
        endDate: "07/2010",
        current: false,
        detail: "",
      },
    ],
    certifications: [
      { name: "Gestion de la chaîne logistique", issuer: "Formation en ligne", year: "2022", link: "" },
    ],
    experiences: [
      {
        position: "Responsable logistique",
        company: "Transports Soglo & Fils",
        startDate: "01/2020",
        endDate: "",
        current: true,
        description:
          "Pilotage d'une flotte de 18 camions et de 25 chauffeurs.\nDélai moyen de livraison ramené de quatre à trois jours.\nSuivi des dossiers de transit avec le port de Cotonou.",
      },
      {
        position: "Chef d'équipe entrepôt",
        company: "Entrepôts Gbèdji",
        startDate: "03/2016",
        endDate: "12/2019",
        current: false,
        description:
          "Organisation des réceptions et des expéditions de deux entrepôts.\nInventaire mensuel avec moins de 1 % d'écart.",
      },
      {
        position: "Magasinier",
        company: "Dossa Import-Export",
        startDate: "09/2013",
        endDate: "02/2016",
        current: false,
        description: "Réception, rangement et préparation des commandes.\nTenue des fiches de stock.",
      },
    ],
    projects: [],
    skills: [
      { name: "Planification des transports" },
      { name: "Gestion de stock" },
      { name: "Transit douanier" },
      { name: "Excel" },
      { name: "Gestion d'équipe" },
      { name: "Négociation fournisseurs" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Fon", level: 3 },
      { name: "Anglais", level: 2 },
    ],
    interests: [{ name: "Théâtre" }, { name: "Écriture" }, { name: "Bénévolat" }],
  },

  aube: {
    firstName: "Ornella",
    lastName: "KPOMASSE",
    jobTitle: "Développeuse full-stack junior",
    location: "Abomey-Calavi, Bénin",
    phone: "+229 01 97 00 83 46",
    email: "ornella.kpomasse@example.com",
    linkedin: "linkedin.com/in/exemple-ornella-kpomasse",
    github: "github.com/exemple-ornellakpomasse",
    website: "",
    photo: null,
    summary:
      "Étudiante en première année de master en génie logiciel, je développe des applications web avec Laravel et React. Je cherche une alternance de douze mois pour travailler sur un produit en équipe et progresser auprès de développeurs expérimentés.",
    education: [
      {
        school: "IFRI — Université d'Abomey-Calavi",
        degree: "Master en génie logiciel",
        startDate: "10/2025",
        endDate: "",
        current: true,
        detail: "Architecture logicielle, tests, méthodes agiles.",
      },
      {
        school: "IFRI — Université d'Abomey-Calavi",
        degree: "Licence en informatique",
        startDate: "10/2022",
        endDate: "07/2025",
        current: false,
        detail: "",
      },
    ],
    certifications: [],
    experiences: [
      {
        position: "Stagiaire développeuse back-end",
        company: "Agence Wéma Digital",
        startDate: "06/2025",
        endDate: "09/2025",
        current: false,
        description:
          "Création de trois points d'accès API en Laravel pour une application de réservation.\nTests automatisés avec Pest sur les règles de calcul des prix.",
      },
      {
        position: "Développeuse bénévole",
        company: "Association Jeunes en Action",
        startDate: "01/2024",
        endDate: "06/2025",
        current: false,
        description:
          "Site de l'association : agenda des événements et formulaire d'inscription.\nFormation de deux membres à la mise à jour du contenu.",
      },
    ],
    projects: [
      {
        name: "Zèmidjan",
        stack: "Laravel, MySQL",
        link: "github.com/exemple-ornellakpomasse/zemidjan",
        description:
          "Réservation de courses en moto-taxi avec prix estimé à l'avance. Projet de fin de licence.",
      },
      {
        name: "Agenda campus",
        stack: "React, Vite",
        link: "github.com/exemple-ornellakpomasse/agenda-campus",
        description: "Calendrier des cours et des événements, utilisable hors connexion.",
      },
    ],
    skills: [
      { name: "PHP" },
      { name: "Laravel" },
      { name: "React" },
      { name: "MySQL" },
      { name: "Git" },
      { name: "Pest" },
      { name: "API REST" },
      { name: "Figma" },
    ],
    languages: [
      { name: "Français", level: 3 },
      { name: "Fon", level: 3 },
      { name: "Anglais", level: 2 },
    ],
    interests: [{ name: "Basketball" }, { name: "Cinéma" }, { name: "Échecs" }],
  },
};

function withText(base, text) {
  const out = { ...base, ...text };
  for (const key of [
    "education",
    "certifications",
    "experiences",
    "projects",
    "skills",
    "languages",
    "interests",
    "qualities",
  ]) {
    if (text[key] && base[key]) out[key] = base[key].map((item, i) => ({ ...item, ...text[key][i] }));
  }
  return out;
}

export const SAMPLES_EN = {
  stage: withText(SAMPLES.stage, {
    jobTitle: "Computer science student",
    location: "Abomey-Calavi, Benin",
    summary:
      "Second-year computer science student at IFRI. I am looking for a three-month web development internship to put what I am learning into practice and discover teamwork.",
    education: [
      {
        school: "IFRI — University of Abomey-Calavi",
        degree: "Bachelor's in Computer Science",
        detail: "Algorithms, databases, web development.",
      },
      { degree: "Baccalauréat (Series D)", detail: "Passed with honours." },
    ],
    certifications: [{}, { name: "React Fundamentals" }],
    projects: [
      {
        description:
          "Showcase site for a local seamstress: catalogue of designs and contact through WhatsApp. In use for six months.",
      },
      {
        name: "Expense Tracker",
        description:
          "Small budgeting app that works without a connection, written to practise forms and local storage.",
      },
    ],
    languages: [{ name: "French" }, {}, { name: "English" }],
    interests: [{ name: "Football" }, { name: "Chess" }, { name: "Volunteering" }],
    qualities: [{ name: "Curiosity" }, { name: "Team spirit" }, { name: "Autonomy" }],
  }),

  chrono: withText(SAMPLES.chrono, {
    jobTitle: "Accountant",
    location: "Cotonou, Benin",
    summary:
      "Eight years of accounting in SMEs and in a firm. I keep complete books from supporting documents to the balance sheet, under SYSCOHADA standards, and I train teams on the tools.",
    education: [
      { school: "ENEAM — University of Abomey-Calavi", degree: "Bachelor's in Accounting and Management" },
    ],
    certifications: [{ name: "Sage 100 Accounting" }],
    experiences: [
      {
        company: "Tchibozo & Associates",
        position: "Senior accountant",
        description:
          "Keep the complete books of eleven clients, from data entry to the balance sheet. Prepare the monthly tax returns. Trained two assistants on Sage.",
      },
      {
        company: "Ets. Hounkpatin",
        position: "Accountant",
        description:
          "General accounting and payroll for a company of thirty employees. Set up stock tracking, which reduced inventory discrepancies.",
      },
      {
        company: "Tchibozo & Associates",
        position: "Accounting assistant",
        description: "Data entry of supporting documents and bank reconciliations.",
      },
    ],
    skills: [{}, {}, { name: "Advanced Excel" }, { name: "Payroll" }, { name: "Tax filings" }],
    languages: [{ name: "French" }, { name: "English" }],
    interests: [{ name: "Reading" }, { name: "Swimming" }, { name: "Student associations" }],
  }),

  hybride: withText(SAMPLES.hybride, {
    jobTitle: "Digital communications officer",
    location: "Porto-Novo, Benin",
    summary:
      "Six years in institutional communications, now moving into digital marketing. I write, manage pages and analyse what posts actually deliver.",
    education: [
      {
        school: "FLLAC — University of Abomey-Calavi",
        degree: "Bachelor's in Modern Languages and Literature",
      },
    ],
    certifications: [{ name: "Fundamentals of Digital Marketing" }, {}],
    experiences: [
      {
        position: "Communications officer",
        description:
          "Writing materials and running social media. The Facebook page grew from 2,000 to 18,000 followers in three years.",
      },
      {
        company: "Porto-Novo City Hall",
        position: "Communications assistant",
        description: "Covered municipal events and wrote the quarterly newsletter.",
      },
    ],
    skills: [{ name: "Web writing" }, {}, {}, {}, { name: "Photography" }],
    languages: [{ name: "French" }, { name: "English" }, { name: "Goun" }],
    interests: [{ name: "Cooking" }, { name: "Travel" }, { name: "Volunteering" }],
    qualities: [{ name: "Good listener" }, { name: "Rigour" }],
  }),

  dev: withText(SAMPLES.dev, {
    jobTitle: "Web developer",
    location: "Cotonou, Benin",
    summary:
      "Web developer with two years of experience. I build lightweight interfaces designed for slow connections and entry-level phones.",
    education: [
      { school: "IFRI — University of Abomey-Calavi", degree: "Bachelor's in Software Engineering" },
    ],
    experiences: [
      {
        company: "Lumen Agency, Cotonou",
        position: "Front-end developer",
        description:
          "Build client websites in React. Cut the home page weight of the largest client to a third: it now loads in under two seconds on 3G.",
      },
      {
        position: "Web developer",
        description: "Showcase sites and online shops for shopkeepers in Cotonou and Calavi.",
      },
    ],
    projects: [
      { description: "Offline order book for small businesses. Syncs when the network comes back." },
      { description: "Moto-taxi (zémidjan) fare calculator based on the real distance of the trip." },
    ],
    languages: [{ name: "French" }, { name: "English" }],
    interests: [{ name: "Chess" }, { name: "Following tech news" }, { name: "Basketball" }],
  }),

  vitrine: withText(SAMPLES.vitrine, {
    jobTitle: "Graphic designer",
    location: "Cotonou, Benin",
    summary:
      "Graphic designer with four years in brand identity and publishing. I mostly work for local brands that want to stand tall against the big names.",
    education: [{ school: "IMA — Applied Multimedia Institute", degree: "Bachelor's in Graphic Design" }],
    experiences: [
      {
        position: "Graphic designer",
        description:
          "Brand identities and packaging for Beninese food and agriculture brands. About fifteen brand guidelines delivered.",
      },
      {
        company: "Tundé Printing",
        position: "Layout artist",
        description: "Page layout and file preparation for offset printing.",
      },
    ],
    projects: [
      {
        name: "Adjagbo Collection",
        description:
          "Series of posters about the markets of Cotonou, exhibited at the Cultural Centre in 2025.",
      },
    ],
    skills: [{}, {}, {}, {}, { name: "Typography" }, { name: "Brand identity" }],
    languages: [{ name: "French" }, { name: "English" }, {}],
    interests: [{ name: "Drawing" }, { name: "Photography" }, { name: "Cinema" }],
    qualities: [{ name: "Creativity" }, { name: "Adaptability" }],
  }),

  sobre: withText(SAMPLES.sobre, {
    jobTitle: "Accounting manager",
    location: "Porto-Novo, Benin",
    summary:
      "Nine years of accounting in SMEs, from the purchase journal to the tax return package. I am looking for an administrative and financial manager position in a growing organisation.",
    education: [
      {
        school: "ENEAM — University of Abomey-Calavi",
        degree: "Master's in Financial and Accounting Management",
      },
      { school: "ENEAM — University of Abomey-Calavi", degree: "Bachelor's in Accounting and Management" },
    ],
    certifications: [
      { name: "Revised SYSCOHADA", issuer: "Order of Chartered Accountants" },
      { name: "Advanced Excel" },
    ],
    experiences: [
      {
        position: "Head accountant",
        company: "Sèmè Distribution Group",
        description:
          "Complete accounting for three entities.\nMonthly close reduced from three weeks to eight days.\nSupervision of two accountants and an intern.",
      },
      {
        position: "Accountant",
        company: "Benin Agro Services",
        description:
          "Monthly tax and social security filings.\nBank reconciliations and follow-up of customer receivables.",
      },
      {
        position: "Accounting assistant",
        company: "Adjakpa & Associates",
        description: "Data entry of supporting documents and preparation of audit files.",
      },
    ],
    skills: [
      {},
      { name: "Sage Accounting" },
      {},
      { name: "Tax filings" },
      { name: "Payroll" },
      { name: "Internal control" },
    ],
    languages: [{ name: "French" }, { name: "English" }, {}],
    interests: [{ name: "Reading" }, { name: "Running" }, { name: "Gardening" }],
  }),

  atelier: withText(SAMPLES.atelier, {
    jobTitle: "Designer & front-end developer",
    location: "Cotonou, Benin",
    summary:
      "I design interfaces and I code them. Four years working with shopkeepers and associations in Benin, mostly on sites that have to stay fast on a slow network.",
    education: [{ school: "IFRI — University of Abomey-Calavi", degree: "Bachelor's in Computer Science" }],
    certifications: [{}, { name: "Figma for Product Teams" }],
    experiences: [
      {
        position: "Front-end developer",
        description:
          "Showcase sites and online shops for about ten local clients.\nPage weight cut to a third by reworking images and fonts.\nFigma mockups handed straight over as code.",
      },
      {
        position: "Freelance web designer",
        company: "Self-employed",
        description:
          "Brand identity and website for traders at Dantokpa.\nTraining clients to update their own content.",
      },
    ],
    projects: [
      {
        description:
          "Map of the markets of Cotonou with opening hours and indicative prices. Works offline after the first visit.",
      },
      { description: "Small library of patterns inspired by Beninese fabrics, free to use." },
    ],
    skills: [{}, {}, {}, { name: "Accessibility" }, { name: "Design systems" }, {}],
    languages: [{ name: "French" }, { name: "English" }, {}],
    interests: [{ name: "Cooking" }, { name: "Fashion and sewing" }, { name: "Dance" }],
  }),

  horizon: withText(SAMPLES.horizon, {
    jobTitle: "Sales assistant",
    location: "Porto-Novo, Benin",
    summary:
      "Two years of in-store selling and remote order taking. I enjoy customer relations and I am looking for a sales assistant role to organise customer follow-up in a company in Cotonou or Calavi.",
    education: [
      {
        school: "FASEG — University of Abomey-Calavi",
        degree: "Bachelor's in Business and Marketing",
        detail: "Sales techniques, digital marketing, customer relations.",
      },
      { degree: "Baccalauréat (Series G2)", detail: "Passed with merit." },
    ],
    certifications: [{ name: "Digital Marketing Fundamentals" }, { name: "Excel for Management" }],
    experiences: [
      {
        position: "Sales advisor",
        company: "Mode Hêvié boutique",
        description:
          "Welcoming and advising about thirty customers a day.\nRunning the till and the stock at the end of the day.\nFollowing up with customers on WhatsApp after each purchase.",
      },
      {
        position: "Sales assistant intern",
        company: "Aïzo Distribution",
        description: "Order entry and delivery follow-up.\nUpdating the customer file (200 contacts).",
      },
    ],
    projects: [
      {
        name: "WhatsApp catalogue",
        description:
          "Catalogue of 40 products with photos and prices for the shop. Customers order directly by message.",
      },
    ],
    skills: [
      { name: "Customer relations" },
      { name: "Consultative selling" },
      {},
      {},
      {},
      { name: "Negotiation" },
    ],
    languages: [{ name: "French" }, { name: "Fon" }, { name: "English" }],
    interests: [{ name: "Football" }, { name: "Music" }, { name: "Entrepreneurship" }],
  }),

  reperes: withText(SAMPLES.reperes, {
    jobTitle: "Logistics manager",
    summary:
      "Ten years in freight transport between the port of Cotonou and the northern cities. I organise flows, cut delays and train the field teams.",
    education: [
      { school: "University of Parakou", degree: "Professional Bachelor's in Logistics and Transport" },
      { school: "Coulibaly Technical High School, Cotonou", degree: "Baccalauréat (Series F4)" },
    ],
    certifications: [{ name: "Supply Chain Management", issuer: "Online course" }],
    experiences: [
      {
        position: "Logistics manager",
        company: "Soglo & Sons Transport",
        description:
          "Running a fleet of 18 trucks and 25 drivers.\nAverage delivery time brought down from four days to three.\nFollowing transit files with the port of Cotonou.",
      },
      {
        position: "Warehouse team leader",
        company: "Gbèdji Warehouses",
        description:
          "Organising receipts and dispatches for two warehouses.\nMonthly stocktake with less than 1% variance.",
      },
      {
        position: "Storekeeper",
        company: "Dossa Import-Export",
        description: "Receiving, shelving and preparing orders.\nKeeping the stock cards.",
      },
    ],
    skills: [
      { name: "Transport planning" },
      { name: "Stock management" },
      { name: "Customs transit" },
      {},
      { name: "Team management" },
      { name: "Supplier negotiation" },
    ],
    languages: [{ name: "French" }, { name: "Fon" }, { name: "English" }],
    interests: [{ name: "Theatre" }, { name: "Writing" }, { name: "Volunteering" }],
  }),

  aube: withText(SAMPLES.aube, {
    jobTitle: "Junior full-stack developer",
    location: "Abomey-Calavi, Benin",
    summary:
      "First-year master's student in software engineering, I build web applications with Laravel and React. I am looking for a twelve-month work-study placement to work on a product in a team and learn from experienced developers.",
    education: [
      {
        school: "IFRI — University of Abomey-Calavi",
        degree: "Master's in Software Engineering",
        detail: "Software architecture, testing, agile methods.",
      },
      { school: "IFRI — University of Abomey-Calavi", degree: "Bachelor's in Computer Science" },
    ],
    experiences: [
      {
        position: "Back-end developer intern",
        company: "Wéma Digital agency",
        description:
          "Built three API endpoints in Laravel for a booking application.\nAutomated tests with Pest on the price calculation rules.",
      },
      {
        position: "Volunteer developer",
        company: "Jeunes en Action association",
        description:
          "Association website: events calendar and sign-up form.\nTrained two members to update the content.",
      },
    ],
    projects: [
      {
        description:
          "Moto-taxi ride booking with a price estimated in advance. Final-year bachelor's project.",
      },
      { name: "Campus agenda", description: "Calendar of classes and campus events, usable offline." },
    ],
    skills: [{}, {}, {}, {}, {}, {}, { name: "REST API" }, {}],
    languages: [{ name: "French" }, { name: "Fon" }, { name: "English" }],
    interests: [{ name: "Basketball" }, { name: "Cinema" }, { name: "Chess" }],
  }),
};

/**
 * A different accent per sample, so the gallery shows the colour choice
 * existing rather than describing it. These are only the examples' colours;
 * the person picks their own in the editor.
 */
// Chaque exemple de la galerie arrive dans sa propre disposition, pour que
// le défilement montre de vraies géométries différentes et non le même CV
// repeint sept fois.
export const SAMPLE_LAYOUTS = {
  stage: "colonneGauche",
  chrono: "classique",
  hybride: "bandeau",
  dev: "chronologie",
  vitrine: "colonneSombre",
  sobre: "centre",
  atelier: "colonneDroite",
  horizon: "ronde",
  reperes: "datesGauche",
  aube: "pastel",
};

export const SAMPLE_TITLE_STYLES = {
  stage: "filet",
  chrono: "nu",
  hybride: "pastille",
  dev: "barre",
  vitrine: "pastille",
  sobre: "filet",
  atelier: "barre",
  horizon: "icone",
  reperes: "icone",
  aube: "ruban",
};

export const SAMPLE_SKILL_STYLES = {
  stage: "pastilles",
  chrono: "ligne",
  hybride: "pastilles",
  dev: "pastilles",
  vitrine: "puces",
  sobre: "ligne",
  atelier: "pastilles",
  horizon: "puces",
  reperes: "pastilles",
  aube: "pastilles",
};

export const SAMPLE_ACCENTS = {
  stage: "navy",
  chrono: "slate",
  hybride: "plum",
  dev: "blue",
  vitrine: "clay",
  sobre: "ink",
  atelier: "copper",
  horizon: "wine",
  reperes: "navy",
  aube: "plum",
};

/** The sample written for a template, or the student one as a fallback. */
export function sampleFor(templateId, lang = "fr") {
  const samples = lang === "en" ? SAMPLES_EN : SAMPLES;
  return samples[templateId] || samples.stage;
}
