/* =========================================================================
   content.js — toute la matière rédactionnelle du site, en français et en
   anglais. C'est le SEUL fichier à modifier pour changer un texte.
   Ne pas toucher aux clés (à gauche des deux-points), seulement aux valeurs.
   ========================================================================= */

window.CONTENT = {

  /* ---------------------------------------------------------------- FR -- */
  fr: {
    htmlLang: "fr",
    meta: {
      title: "Raphaël Legros — Consultant ERP SAP, spécialisation SD / MM",
      description:
        "Consultant ERP SAP en formation certifiante à Lyon, spécialisation SD et MM. " +
        "Recherche un stage conventionné du 7 décembre 2026 au 21 avril 2027.",
    },

    ui: {
      skip: "Aller au contenu",
      langSwitch: "English",
      langSwitchLabel: "Lire ce site en anglais",
      menu: "Menu",
      close: "Fermer",
      readMore: "Voir le détail",
      readLess: "Replier",
      backToTop: "Haut de page",
    },

    nav: [
      { id: "profil", label: "Profil" },
      { id: "projets", label: "Projets SAP" },
      { id: "competences", label: "Compétences" },
      { id: "parcours", label: "Parcours" },
      { id: "hors-travail", label: "Hors travail" },
      { id: "contact", label: "Contact" },
    ],

    hero: {
      kicker: "Lyon — mobilité France & Europe",
      name: "Raphaël Legros",
      role: "Consultant ERP SAP",
      spec: "Spécialisation SD & MM",
      lede:
        "Je traduis un besoin métier en solution SAP fiable, testée et documentée. " +
        "Développeur web de formation, quinze ans de service en cuisine : je sais lire " +
        "un système d'information et je sais tenir un délai.",
      portraitAlt: "Portrait de Raphaël Legros",
      availability: {
        label: "Disponible pour un stage conventionné",
        dates: "7 décembre 2026 → 21 avril 2027",
        detail: "630 heures · 4,5 mois · convention SproCLUB / CCI Lyon Formation Pro",
      },
      actions: {
        mail: "Me contacter",
        cv: "Télécharger le CV",
      },
    },

    profil: {
      title: "En bref",
      intro:
        "Ce qu'un recruteur a besoin de savoir en dix secondes, avant d'ouvrir le CV.",
      facts: [
        {
          k: "Formation en cours",
          v: "Consultant ERP SAP",
          d: "SproCLUB / CCI Lyon Formation Pro, 1 540 heures. Certifications visées : C_TS462 (SD) et C_TS452 (MM).",
        },
        {
          k: "Projets livrés",
          v: "4 missions SAP S/4HANA",
          d: "Migration de données, injection de masse, spécification fonctionnelle et développement ABAP, résolution d'un ticket utilisateur.",
        },
        {
          k: "Socle technique",
          v: "Développeur web",
          d: "Titre Professionnel Développeur Web & Web Mobile. ABAP en lecture et débogage, Open SQL, PHP, JavaScript, Git.",
        },
        {
          k: "Avant la reconversion",
          v: "15 ans en cuisine",
          d: "Chef de partie puis second de cuisine, en gastronomie comme en cuisine collective. Coordination d'équipe, arbitrage des priorités en temps réel, exigence de service.",
        },
      ],
    },

    projets: {
      title: "Projets SAP",
      intro:
        "Quatre missions menées en formation sur SAP S/4HANA, chacune restituée par un livrable écrit. " +
        "Le détail de chaque mission est dépliable.",
      items: [
        {
          id: "lsmw",
          title: "Migration de données par LSMW",
          subtitle: "Création d'équipements depuis un fichier Excel",
          tags: ["LSMW", "IE01", "SM35", "Batch input"],
          context:
            "Un lot d'équipements à créer en masse à partir d'un export Excel, sans saisie manuelle.",
          action:
            "Conception d'un flux recording puis batch input, exécution par sessions et analyse du journal en SM35.",
          result:
            "Diagnostic d'un fort taux d'échec, correction des causes racines et fiabilisation complète de l'exécution. Guide méthodologique rédigé et partagé à toute la promotion.",
        },
        {
          id: "bp",
          title: "Injection de masse de Business Partners",
          subtitle: "Neuf fournisseurs créés via Migrate Your Data",
          tags: ["Fiori", "LTMOM", "BP", "Migrate Your Data"],
          context:
            "Alimenter la base fournisseurs sans passer par une saisie unitaire en transaction BP.",
          action:
            "Paramétrage d'un template de l'application Migrate Your Data : champs obligatoires et champs masqués, groupe et rôle Business Partner.",
          result:
            "Neuf fournisseurs créés puis contrôlés un à un en transaction BP, écarts corrigés avant validation.",
        },
        {
          id: "spec",
          title: "Spécification fonctionnelle & développement ABAP",
          subtitle: "Transaction d'historique de fiche article",
          tags: ["Spécification", "Open SQL", "POO", "SE38"],
          context:
            "Un besoin d'audit : retrouver qui a modifié quoi sur une fiche article, et quand.",
          action:
            "Rédaction de la spécification fonctionnelle, puis développement de la transaction personnalisée : Open SQL, tables internes, programmation orientée objet, modularisation FORM / PERFORM.",
          result:
            "Transaction opérationnelle et spécification exploitable par un développeur tiers.",
        },
        {
          id: "ticket",
          title: "Résolution d'un ticket utilisateur",
          subtitle: "Projet final — support de niveau 2",
          tags: ["ABAP", "Débogage", "Support N2"],
          context:
            "Incident déclaré sur le programme de reporting de stock ZMM_GET_MAT_STOCK.",
          action:
            "Reproduction de l'anomalie, débogage ABAP, développement puis test d'un correctif.",
          result:
            "Correctif validé et restitution documentée en cinq étapes, réutilisable comme fiche d'incident.",
        },
      ],
    },

    transmission: {
      title: "Transmettre, pas seulement livrer",
      intro:
        "Ce que je construis, je le documente et je l'explique. Trois initiatives menées pendant la formation.",
      items: [
        {
          title: "Formation d'initiation à la programmation",
          meta: "2,5 jours · 11 apprenants consultants SAP",
          body:
            "Algorithmique, pseudo-code et fondamentaux Python construits comme une passerelle explicite vers ABAP : typage, tables internes, modularisation FORM / PERFORM, paramètres IMPORTING / EXPORTING. Support rédigé en deux versions, apprenant et formateur. Atelier final : un script de génération d'identifiants utilisateurs à partir du nom, de la spécialisation et de l'implantation.",
          link: null,
        },
        {
          title: "SAP Module Finder",
          meta: "Application web · HTML, CSS, JavaScript",
          body:
            "Un outil d'orientation qui aide les futurs consultants à identifier le module SAP le plus adapté à leur profil. Notice d'installation rédigée en français, en anglais et en espagnol.",
          link: {
            href: "https://github.com/OhAimGee/SAP-Module-Finder",
            label: "Voir le dépôt",
          },
        },
        {
          title: "PersonaliTest",
          meta: "Application web · même approche déclinée",
          body:
            "Second outil construit sur le même principe de questionnaire d'orientation, pour élargir la couverture des profils.",
          link: { href: "https://github.com/OhAimGee", label: "Voir le GitHub" },
        },
      ],
    },

    competences: {
      title: "Compétences",
      groups: [
        {
          title: "SAP & fonctionnel",
          items: [
            "Cycle SD complet, de la commande à la facturation",
            "Chaîne MM : achats, stocks et mouvements de marchandises",
            "Paramétrage S/4HANA et données de base",
            "Migration de données — LSMW, Migrate Your Data",
            "Rédaction de spécifications fonctionnelles",
            "Support utilisateurs et traitement de tickets",
          ],
        },
        {
          title: "Technique",
          items: [
            "SAP GUI & Fiori",
            "ABAP — lecture, débogage, POO",
            "Open SQL · SQL / MySQL",
            "Python · PHP · C#",
            "HTML, CSS, JavaScript",
            "Git · WordPress",
          ],
        },
        {
          title: "Méthode",
          items: [
            "Écoute active du besoin utilisateur",
            "Pédagogie et vulgarisation technique",
            "Documentation systématique",
            "Arbitrage des priorités sous contrainte",
            "Coordination d'équipe",
            "Veille ERP continue",
          ],
        },
      ],
      transactions: {
        title: "Transactions pratiquées",
        items: ["VA01", "VL01N", "VF01", "BP", "IE01", "SM35", "LSMW", "LTMOM", "SE38"],
      },
      langues: {
        title: "Langues",
        items: [
          { l: "Français", v: "Langue maternelle" },
          { l: "Créole réunionnais", v: "Langue maternelle" },
          { l: "Anglais", v: "C1 — CECRL" },
        ],
      },
    },

    parcours: {
      title: "Parcours",
      intro:
        "Une reconversion, mais pas une rupture : le fil conducteur est le même depuis quinze ans.",
      items: [
        {
          period: "mai 2026 — avr. 2027",
          title: "Certification Consultant ERP SAP — spécialisation SD",
          org: "SproCLUB / CCI Lyon Formation Pro",
          body:
            "Processus métier SD et MM, paramétrage S/4HANA, migration de données, audit des besoins, bases ABAP. 910 heures de formation puis 630 heures de stage.",
          current: true,
        },
        {
          period: "2011 — 2026",
          title: "Cuisinier · Chef de partie · Second de cuisine",
          org: "Hanoi Ca Phe (Lyon) · Au Bureau (Reims) · Mahé Labourdonnais (La Réunion) · Voyou (Nancy)",
          body:
            "Restaurant gastronomique, brasserie et cuisine collective : trois échelles, trois façons de gérer un flux. Commandes fournisseurs, stocks périssables, cadences de service et volumes contraints — le quotidien opérationnel d'un client SD / MM, vu de l'intérieur.",
          current: false,
        },
        {
          period: "2022",
          title: "Titre Professionnel Développeur Web & Web Mobile",
          org: "ID Formation, Reims — puis stage au Studio VingTrois",
          body:
            "HTML5, CSS3, JavaScript, PHP, MySQL. Stage de fin de formation en agence de création photo et vidéo : refonte du site vitrine, de l'arborescence au développement.",
          current: false,
        },
        {
          period: "sept. 2021",
          title: "Certification WordPress",
          org: "MB DEV",
          body: "Administration, personnalisation et mise en production de sites WordPress.",
          current: false,
        },
        {
          period: "2008 — 2011",
          title: "Bac Pro Systèmes électroniques et numériques",
          org: "Lycée Val de Murigny / Lycée Jean Perrin, Reims",
          body: "Première approche des systèmes, du signal et du dépannage méthodique.",
          current: false,
        },
      ],
    },

    itineraire: {
      title: "Là où j'ai travaillé",
      intro:
        "Quatre villes, quatre cuisines, une même exigence de service. Chaque étape a laissé une compétence.",
      stops: [
        {
          city: "Reims",
          region: "Grand Est",
          place: "Brasserie Au Bureau · ID Formation · Studio VingTrois",
          note: "Le point de départ : la cuisine de brasserie à fort volume, puis la reconversion vers le développement web.",
          img: "assets/img/lieux/reims.jpg",
        },
        {
          city: "Nancy",
          region: "Grand Est",
          place: "Voyou",
          note: "Cuisine de bistrot créative, cartes courtes et changeantes : apprendre à réapprendre vite.",
          img: "assets/img/lieux/nancy.jpg",
        },
        {
          city: "La Réunion",
          region: "Océan Indien",
          place: "Mahé Labourdonnais",
          note: "Approvisionnement contraint et produits locaux : gérer la rupture de stock comme une donnée d'entrée, pas comme un incident.",
          img: "assets/img/lieux/la-reunion.jpg",
        },
        {
          city: "Lyon",
          region: "Auvergne-Rhône-Alpes",
          place: "Hanoi Ca Phe · SproCLUB / CCI Lyon Formation Pro",
          note: "Second de cuisine, puis la bascule complète vers le conseil ERP. C'est ici que je m'installe.",
          img: "assets/img/lieux/lyon.jpg",
        },
      ],
    },

    cuisine: {
      title: "Quinze ans de dressage",
      body:
        "La gastronomie m'a appris la mise en place avant le coup de feu et le contrôle avant l'envoi. " +
        "La cuisine collective m'a appris autre chose : produire juste, à l'heure, pour un volume " +
        "qui ne se négocie pas. Les deux se rejoignent sur un point — ce qui part en salle engage " +
        "toute l'équipe. Un paramétrage livré, c'est exactement pareil.",
      credit: "Photographies personnelles.",
      gallery: [
        { src: "assets/img/plats/plat-01.jpg", alt: "Panna cotta aux fruits rouges et coulis de framboise" },
        { src: "assets/img/plats/plat-02.jpg", alt: "Pièce de viande laquée, brunoise de légumes et fleurs comestibles" },
        { src: "assets/img/plats/plat-03.jpg", alt: "Gambas en croûte de kadaïf, roquette et réduction balsamique" },
        { src: "assets/img/plats/plat-04.jpg", alt: "Sushis de saumon, tartare d'ananas et concombre" },
        { src: "assets/img/plats/plat-05.jpg", alt: "Tartare de poisson aux agrumes sur ardoise" },
        { src: "assets/img/plats/plat-06.jpg", alt: "Aumônières croustillantes et mesclun aux tomates confites" },
      ],
    },

    horsTravail: {
      title: "Hors travail",
      intro: "Trois choses qui occupent mes soirées, et qui disent le reste du personnage.",
      scene: {
        title: "Les bœufs musicaux",
        body:
          "Je n'ai jamais appartenu à un groupe. Ce que j'aime, c'est le bœuf : monter sur une " +
          "petite scène avec des musiciens qu'on ne connaît pas encore, écouter d'abord, trouver sa " +
          "place ensuite. Chaque session est un échange culturel autant que musical — j'ai eu " +
          "l'honneur de jouer avec des gens venus d'horizons très différents, et c'est toujours là " +
          "que j'ai le plus appris.",
        note: "Photographies libres de droit.",
        gallery: [
          { src: "assets/img/scene/scene-01.jpg", alt: "Sur scène, guitare à la main, sous les lumières bleues" },
          { src: "assets/img/scene/scene-02.jpg", alt: "Portrait de scène en noir et blanc, avant le morceau" },
        ],
      },
      hoops: {
        title: "Le basket",
        body:
          "J'ai un ballon dans les mains depuis que je sais marcher. C'est la passion la plus " +
          "ancienne et celle qui ne s'est jamais arrêtée. Je suis de près la génération française " +
          "qui brille à l'international — voir des joueurs formés ici s'imposer au plus haut " +
          "niveau, ça ne me lasse pas.",
        aside:
          "Un bon collectif, c'est cinq joueurs qui savent où seront les quatre autres avant même " +
          "de lever la tête. En mission, c'est exactement ce que je cherche.",
      },
      code: {
        title: "Le code, pour le plaisir",
        body:
          "Je continue à développer en dehors des cours, surtout des petits outils utiles à quelqu'un. " +
          "Ce site en fait partie : HTML, CSS et JavaScript écrits à la main, sans framework, " +
          "hébergés sur GitHub Pages.",
        repos: [
          {
            name: "SAP-Module-Finder",
            desc: "Questionnaire d'orientation vers le bon module SAP. Notice trilingue.",
            href: "https://github.com/OhAimGee/SAP-Module-Finder",
          },
          {
            name: "PersonaliTest",
            desc: "Même principe, appliqué à un profil de personnalité professionnelle.",
            href: "https://github.com/OhAimGee",
          },
          {
            name: "Ce portfolio",
            desc: "Site statique bilingue, contenu externalisé dans un seul fichier.",
            href: "https://github.com/OhAimGee",
          },
        ],
      },
    },

    contact: {
      title: "Parlons-en",
      lede:
        "Je cherche un stage de 630 heures du 7 décembre 2026 au 21 avril 2027, en région lyonnaise " +
        "ou ailleurs en France. Paramétrage, migration de données, support utilisateurs : " +
        "les trois m'intéressent.",
      items: [
        { label: "E-mail", value: "raphael.legros51@gmail.com", href: "mailto:raphael.legros51@gmail.com" },
        { label: "Téléphone", value: "07 62 55 32 42", href: "tel:+33762553242" },
        { label: "LinkedIn", value: "raphaellegros51", href: "https://www.linkedin.com/in/raphaellegros51" },
        { label: "GitHub", value: "OhAimGee", href: "https://github.com/OhAimGee" },
      ],
      practical: [
        "Basé à Lyon — mobilité France et Europe",
        "Permis B, véhiculé",
        "Convention de stage SproCLUB / CCI Lyon Formation Pro",
      ],
      cvTitle: "Curriculum vitæ",
      cvs: [
        { label: "CV consultant SAP — SD & MM", href: "cv/CV-Raphael-Legros-SAP-SD-MM.pdf" },
      ],
    },

    footer: {
      line: "Raphaël Legros — Consultant ERP SAP, Lyon",
      built: "Site écrit à la main en HTML, CSS et JavaScript.",
    },
  },

  /* ---------------------------------------------------------------- EN -- */
  en: {
    htmlLang: "en",
    meta: {
      title: "Raphaël Legros — SAP ERP Consultant, SD / MM specialisation",
      description:
        "SAP ERP consultant in certified training in Lyon, France, specialising in SD and MM. " +
        "Looking for an internship from 7 December 2026 to 21 April 2027.",
    },

    ui: {
      skip: "Skip to content",
      langSwitch: "Français",
      langSwitchLabel: "Read this site in French",
      menu: "Menu",
      close: "Close",
      readMore: "Read the detail",
      readLess: "Collapse",
      backToTop: "Back to top",
    },

    nav: [
      { id: "profil", label: "Profile" },
      { id: "projets", label: "SAP projects" },
      { id: "competences", label: "Skills" },
      { id: "parcours", label: "Background" },
      { id: "hors-travail", label: "Off the clock" },
      { id: "contact", label: "Contact" },
    ],

    hero: {
      kicker: "Lyon, France — open to travel across France & Europe",
      name: "Raphaël Legros",
      role: "SAP ERP Consultant",
      spec: "SD & MM specialisation",
      lede:
        "I turn a business need into an SAP solution that is reliable, tested and documented. " +
        "Trained as a web developer, fifteen years on the line in professional kitchens: " +
        "I can read an information system, and I can hold a deadline.",
      portraitAlt: "Portrait of Raphaël Legros",
      availability: {
        label: "Available for an internship",
        dates: "7 December 2026 → 21 April 2027",
        detail: "630 hours · 4.5 months · agreement through SproCLUB / CCI Lyon Formation Pro",
      },
      actions: {
        mail: "Get in touch",
        cv: "Download the CV",
      },
    },

    profil: {
      title: "At a glance",
      intro: "What a recruiter needs in ten seconds, before opening the CV.",
      facts: [
        {
          k: "Current training",
          v: "SAP ERP Consultant",
          d: "SproCLUB / CCI Lyon Formation Pro, 1,540 hours. Target certifications: C_TS462 (SD) and C_TS452 (MM).",
        },
        {
          k: "Delivered",
          v: "4 SAP S/4HANA assignments",
          d: "Data migration, mass creation of business partners, functional specification and ABAP development, end-to-end incident resolution.",
        },
        {
          k: "Technical base",
          v: "Web developer",
          d: "French professional qualification in web and mobile development. ABAP reading and debugging, Open SQL, PHP, JavaScript, Git.",
        },
        {
          k: "Before the switch",
          v: "15 years in kitchens",
          d: "Chef de partie, then sous-chef, in fine dining as well as institutional catering. Team coordination, real-time prioritising, service under pressure.",
        },
      ],
    },

    projets: {
      title: "SAP projects",
      intro:
        "Four assignments carried out on SAP S/4HANA during training, each closed with a written deliverable. " +
        "Expand any of them for the detail.",
      items: [
        {
          id: "lsmw",
          title: "Data migration with LSMW",
          subtitle: "Creating equipment records from an Excel file",
          tags: ["LSMW", "IE01", "SM35", "Batch input"],
          context: "A batch of equipment records to create in bulk from an Excel export, with no manual entry.",
          action:
            "Designed a recording then batch input flow, ran it by session and analysed the log in SM35.",
          result:
            "Diagnosed a high failure rate, fixed the root causes and made the run fully reliable. Wrote a method guide and shared it with the whole cohort.",
        },
        {
          id: "bp",
          title: "Mass creation of business partners",
          subtitle: "Nine suppliers loaded through Migrate Your Data",
          tags: ["Fiori", "LTMOM", "BP", "Migrate Your Data"],
          context: "Populate the supplier base without entering each record by hand in transaction BP.",
          action:
            "Configured a Migrate Your Data template: mandatory and hidden fields, business partner group and role.",
          result: "Nine suppliers created, then checked one by one in transaction BP and corrected before sign-off.",
        },
        {
          id: "spec",
          title: "Functional specification & ABAP development",
          subtitle: "Custom material master change history",
          tags: ["Specification", "Open SQL", "OOP", "SE38"],
          context: "An audit need: find who changed what on a material master record, and when.",
          action:
            "Wrote the functional specification, then built the custom transaction: Open SQL, internal tables, object-oriented programming, FORM / PERFORM modularisation.",
          result: "A working transaction, and a specification another developer could pick up.",
        },
        {
          id: "ticket",
          title: "End-to-end incident resolution",
          subtitle: "Final project — level 2 support",
          tags: ["ABAP", "Debugging", "L2 support"],
          context: "An incident raised on the stock reporting program ZMM_GET_MAT_STOCK.",
          action: "Reproduced the fault, debugged the ABAP, built and tested a fix.",
          result: "Fix validated and written up in five steps, reusable as an incident record.",
        },
      ],
    },

    transmission: {
      title: "Passing it on, not just shipping it",
      intro: "What I build, I document and explain. Three initiatives run during the programme.",
      items: [
        {
          title: "Introduction to programming — a taught course",
          meta: "2.5 days · 11 trainee SAP consultants",
          body:
            "Algorithmics, pseudo-code and Python fundamentals, built as an explicit bridge to ABAP: typing, internal tables, FORM / PERFORM modularisation, IMPORTING / EXPORTING parameters. Course material written in two versions, one for learners and one for trainers. Final workshop: a script generating user IDs from surname, specialisation and location.",
          link: null,
        },
        {
          title: "SAP Module Finder",
          meta: "Web app · HTML, CSS, JavaScript",
          body:
            "A guidance tool helping future consultants identify the SAP module that best fits their profile. Install notes written in French, English and Spanish.",
          link: { href: "https://github.com/OhAimGee/SAP-Module-Finder", label: "View the repository" },
        },
        {
          title: "PersonaliTest",
          meta: "Web app · same approach, different angle",
          body: "A second tool built on the same questionnaire principle, widening the range of profiles covered.",
          link: { href: "https://github.com/OhAimGee", label: "View the GitHub" },
        },
      ],
    },

    competences: {
      title: "Skills",
      groups: [
        {
          title: "SAP & functional",
          items: [
            "Full SD cycle, from order to invoice",
            "MM chain: purchasing, stock and goods movements",
            "S/4HANA configuration and master data",
            "Data migration — LSMW, Migrate Your Data",
            "Writing functional specifications",
            "User support and ticket handling",
          ],
        },
        {
          title: "Technical",
          items: [
            "SAP GUI & Fiori",
            "ABAP — reading, debugging, OOP",
            "Open SQL · SQL / MySQL",
            "Python · PHP · C#",
            "HTML, CSS, JavaScript",
            "Git · WordPress",
          ],
        },
        {
          title: "Method",
          items: [
            "Listening to the actual user need",
            "Teaching and plain-language explanation",
            "Documenting as a habit",
            "Prioritising under pressure",
            "Team coordination",
            "Continuous ERP watch",
          ],
        },
      ],
      transactions: {
        title: "Transactions used",
        items: ["VA01", "VL01N", "VF01", "BP", "IE01", "SM35", "LSMW", "LTMOM", "SE38"],
      },
      langues: {
        title: "Languages",
        items: [
          { l: "French", v: "Native speaker" },
          { l: "Reunion Creole", v: "Native speaker" },
          { l: "English", v: "C1 — CEFR" },
        ],
      },
    },

    parcours: {
      title: "Background",
      intro: "A career change, but not a clean break: the through-line has been the same for fifteen years.",
      items: [
        {
          period: "May 2026 — Apr. 2027",
          title: "SAP ERP Consultant certification — SD specialisation",
          org: "SproCLUB / CCI Lyon Formation Pro",
          body:
            "SD and MM business processes, S/4HANA configuration, data migration, requirements gathering, ABAP fundamentals. 910 hours of training, then a 630-hour internship.",
          current: true,
        },
        {
          period: "2011 — 2026",
          title: "Cook · Chef de partie · Sous-chef",
          org: "Hanoi Ca Phe (Lyon) · Au Bureau (Reims) · Mahé Labourdonnais (Réunion Island) · Voyou (Nancy)",
          body:
            "Fine dining, brasserie and institutional catering: three scales, three ways of running a flow. Supplier orders, perishable stock, service throughput and fixed volumes — the daily reality of an SD / MM customer, seen from the inside.",
          current: false,
        },
        {
          period: "2022",
          title: "Professional qualification — Web & Mobile Developer",
          org: "ID Formation, Reims — then an internship at Studio VingTrois",
          body:
            "HTML5, CSS3, JavaScript, PHP, MySQL. End-of-course internship in a photo and video production agency: rebuilding the company website, from site structure to development.",
          current: false,
        },
        {
          period: "Sept. 2021",
          title: "WordPress certification",
          org: "MB DEV",
          body: "Administering, customising and deploying WordPress sites.",
          current: false,
        },
        {
          period: "2008 — 2011",
          title: "Vocational baccalaureate in electronic and digital systems",
          org: "Lycée Val de Murigny / Lycée Jean Perrin, Reims",
          body: "A first grounding in systems, signal and methodical fault-finding.",
          current: false,
        },
      ],
    },

    itineraire: {
      title: "Where I have worked",
      intro: "Four cities, four kitchens, one standard of service. Each stop left a skill behind.",
      stops: [
        {
          city: "Reims",
          region: "Grand Est",
          place: "Brasserie Au Bureau · ID Formation · Studio VingTrois",
          note: "Where it started: high-volume brasserie cooking, then the move into web development.",
          img: "assets/img/lieux/reims.jpg",
        },
        {
          city: "Nancy",
          region: "Grand Est",
          place: "Voyou",
          note: "Creative bistro cooking, short menus that changed constantly: learning to relearn quickly.",
          img: "assets/img/lieux/nancy.jpg",
        },
        {
          city: "Réunion Island",
          region: "Indian Ocean",
          place: "Mahé Labourdonnais",
          note: "Constrained supply and local produce: treating a stockout as an input, not an incident.",
          img: "assets/img/lieux/la-reunion.jpg",
        },
        {
          city: "Lyon",
          region: "Auvergne-Rhône-Alpes",
          place: "Hanoi Ca Phe · SproCLUB / CCI Lyon Formation Pro",
          note: "Sous-chef, then the full move into ERP consulting. This is where I am settling.",
          img: "assets/img/lieux/lyon.jpg",
        },
      ],
    },

    cuisine: {
      title: "Fifteen years of plating up",
      body:
        "Fine dining taught me to get the mise en place done before the rush and to check the plate " +
        "before it leaves the pass. Institutional catering taught me something else: produce exactly " +
        "what is needed, on time, for a volume that is not up for negotiation. Both meet on one point " +
        "— anything sent out commits the whole team. A configuration you hand over works the same way.",
      credit: "My own photographs.",
      gallery: [
        { src: "assets/img/plats/plat-01.jpg", alt: "Panna cotta with red berries and raspberry coulis" },
        { src: "assets/img/plats/plat-02.jpg", alt: "Glazed meat, vegetable brunoise and edible flowers" },
        { src: "assets/img/plats/plat-03.jpg", alt: "Kadaif-wrapped prawns, rocket and balsamic reduction" },
        { src: "assets/img/plats/plat-04.jpg", alt: "Salmon sushi with pineapple and cucumber tartare" },
        { src: "assets/img/plats/plat-05.jpg", alt: "Fish tartare with citrus on slate" },
        { src: "assets/img/plats/plat-06.jpg", alt: "Crisp filo parcels with mixed leaves and confit tomatoes" },
      ],
    },

    horsTravail: {
      title: "Off the clock",
      intro: "Three things that fill my evenings, and say the rest of it.",
      scene: {
        title: "Jam sessions",
        body:
          "I never belonged to a band. What I love is the jam: getting on a small stage with musicians " +
          "I have not met yet, listening first, finding my place second. Every session is a cultural " +
          "exchange as much as a musical one — I have had the privilege of playing with people from " +
          "very different backgrounds, and that is always where I learned the most.",
        note: "Royalty-free photographs.",
        gallery: [
          { src: "assets/img/scene/scene-01.jpg", alt: "On stage, guitar in hand, under blue lights" },
          { src: "assets/img/scene/scene-02.jpg", alt: "Black and white stage portrait, just before the song" },
        ],
      },
      hoops: {
        title: "Basketball",
        body:
          "I have had a ball in my hands since I could walk. It is the oldest thing I do and the one " +
          "that never stopped. I follow the current French generation closely — watching players " +
          "trained here hold their own at the highest international level never gets old.",
        aside:
          "A good team is five players who know where the other four will be before they look up. " +
          "On an assignment, that is exactly what I am after.",
      },
      code: {
        title: "Code, for the fun of it",
        body:
          "I keep building outside class, mostly small tools that are useful to someone. This site is one " +
          "of them: hand-written HTML, CSS and JavaScript, no framework, hosted on GitHub Pages.",
        repos: [
          {
            name: "SAP-Module-Finder",
            desc: "A questionnaire pointing you to the right SAP module. Trilingual install notes.",
            href: "https://github.com/OhAimGee/SAP-Module-Finder",
          },
          {
            name: "PersonaliTest",
            desc: "Same principle, applied to a professional personality profile.",
            href: "https://github.com/OhAimGee",
          },
          {
            name: "This portfolio",
            desc: "A bilingual static site with all content in a single file.",
            href: "https://github.com/OhAimGee",
          },
        ],
      },
    },

    contact: {
      title: "Let's talk",
      lede:
        "I am looking for a 630-hour internship from 7 December 2026 to 21 April 2027, in the Lyon area " +
        "or anywhere in France. Configuration, data migration, user support: all three interest me.",
      items: [
        { label: "Email", value: "raphael.legros51@gmail.com", href: "mailto:raphael.legros51@gmail.com" },
        { label: "Phone", value: "+33 7 62 55 32 42", href: "tel:+33762553242" },
        { label: "LinkedIn", value: "raphaellegros51", href: "https://www.linkedin.com/in/raphaellegros51" },
        { label: "GitHub", value: "OhAimGee", href: "https://github.com/OhAimGee" },
      ],
      practical: [
        "Based in Lyon — available across France and Europe",
        "Full driving licence, own car",
        "Internship agreement via SproCLUB / CCI Lyon Formation Pro",
      ],
      cvTitle: "Curriculum vitae",
      cvs: [
        { label: "SAP consultant CV — SD & MM", href: "cv/CV-Raphael-Legros-SAP-SD-MM.pdf" },
      ],
    },

    footer: {
      line: "Raphaël Legros — SAP ERP Consultant, Lyon",
      built: "Hand-written HTML, CSS and JavaScript.",
    },
  },
};
