/* =========================================================================
   content.js — la traduction anglaise du site, et rien d'autre.

   Le français est écrit en dur dans index.html : c'est la version de
   référence, elle s'affiche même sans JavaScript. Ce fichier ne contient
   que sa contrepartie anglaise.

   Chaque clé correspond à un attribut data-i18n dans index.html.
   Pour modifier un texte français : index.html.
   Pour modifier un texte anglais  : ici.
   ========================================================================= */

window.EN = {
  /* ------------------------------------------------------------- méta -- */
  "meta.title": "Raphaël Legros — SAP ERP Consultant, SD & MM specialisation",
  "meta.desc":
    "SAP ERP consultant in certified training, specialising in SD and MM. Six-month internship at Maped as an SAP SD techno-functional consultant, starting 7 December 2026.",

  /* ------------------------------------------------------------- UI ---- */
  "ui.skip": "Skip to content",
  "ui.downloadCv": "Download my CV",
  "ui.langLabel": "Lire ce site en français",
  "tb.role": "SAP-ERP-CONSULTANT",
  "tb.contact": "CONTACT",

  "idx.1": "01 Profile",
  "idx.2": "02 SAP projects",
  "idx.3": "03 Skills",
  "idx.4": "04 Background",
  "idx.5": "05 Career plan",
  "idx.6": "06 Passing it on",
  "idx.7": "07 Contact",

  /* ------------------------------------------------------------- hero -- */
  "hero.kicker": "// PROFILE SHEET — REV. 2026.11",
  "hero.lede":
    "I turn a business need into an SAP solution that is reliable, tested and documented. Trained as a web developer, fifteen years on the line in professional kitchens: I can read an information system, and I can hold a deadline.",
  "hero.alt": "Portrait of Raphaël Legros",
  "hero.mail": "CONTACT →",

  /* ------------------------------------------------------------ strip -- */
  "strip.avail": "UPCOMING INTERNSHIP",
  "strip.role": "SAP SD techno-functional consultant",
  "strip.availNote": "From",
  "strip.date": "7 December 2026",
  "strip.duration": "6 months",
  "strip.cert": "TARGET CERTIFICATIONS",
  "strip.certNote": "SD (Sales) · MM (Sourcing & Procurement)",
  "strip.base": "BASE / MOBILITY",
  "strip.baseVal": "LYON, FRANCE — FR / EU",
  "strip.baseNote": "Full driving licence, own car",

  /* ----------------------------------------------------------- profil -- */
  "profil.title": "AT A GLANCE",
  "profil.aside": "What a recruiter needs to know in ten seconds.",
  "profil.hKey": "KEY",
  "profil.hVal": "VALUE",
  "profil.hDet": "DETAIL",

  "profil.k1": "Current training",
  "profil.v1": "SAP ERP Consultant",
  "profil.d1":
    "SproCLUB / CCI Lyon Formation Pro. Target certifications: C_TS462 (SD) and C_TS452 (MM).",
  "profil.k2": "Delivered",
  "profil.v2": "4 S/4HANA assignments",
  "profil.d2":
    "Data migration, mass creation of business partners, functional specification and ABAP development, end-to-end incident resolution.",
  "profil.k3": "Technical base",
  "profil.v3": "Web developer",
  "profil.d3":
    "French professional qualification in web and mobile development. ABAP reading and debugging, Open SQL, PHP, JavaScript, Git.",
  "profil.k4": "Before the switch",
  "profil.v4": "15 years in kitchens",
  "profil.d4":
    "Chef de partie, then sous-chef, in fine dining as well as institutional catering. Team coordination, real-time prioritising, service under pressure.",

  /* ---------------------------------------------------------- projets -- */
  "proj.title": "SAP S/4HANA PROJECTS",
  "proj.count": "4 ASSIGNMENTS · 4 WRITTEN DELIVERABLES",
  "proj.hMission": "ASSIGNMENT",
  "proj.hCtx": "CONTEXT",
  "proj.hAct": "ACTION",
  "proj.hRes": "OUTCOME",

  "proj.n1": "Data migration with LSMW",
  "proj.c1": "A batch of equipment records to create in bulk from an Excel export, with no manual entry.",
  "proj.a1": "Recording then batch input flow, run by session, SM35 log analysis.",
  "proj.r1":
    "Root causes of failure fixed, run made reliable. Method guide written and shared with the whole cohort.",

  "proj.n2": "Mass creation of Business Partners",
  "proj.c2": "Populate the supplier base without entering each record by hand in transaction BP.",
  "proj.a2": "Configured a Migrate Your Data template: mandatory fields, business partner group and role.",
  "proj.r2": "Nine suppliers created, then checked one by one and corrected before sign-off.",

  "proj.n3": "Functional specification & ABAP development",
  "proj.c3": "An audit need: find who changed what on a material master record, and when.",
  "proj.a3":
    "Wrote the specification, then built the transaction: internal tables, OOP, FORM / PERFORM.",
  "proj.r3": "A working transaction, and a specification another developer could pick up.",

  "proj.n4": "End-to-end incident resolution",
  "proj.c4": "An incident raised on the stock reporting program ZMM_GET_MAT_STOCK.",
  "proj.a4": "Reproduced the fault, debugged the ABAP, built and tested a fix.",
  "proj.r4": "Fix validated, written up in five steps, reusable as an incident record.",

  "proj.tx3": "OPEN SQL · OOP · SE38",
  "proj.tx4": "ABAP · DEBUGGING · L2",

  "proj.tx": "TRANSACTIONS USED",

  /* ------------------------------------------------------ compétences -- */
  "comp.title": "SKILLS",
  "comp.g1": "SAP & FUNCTIONAL",
  "comp.g1a": "Full SD cycle, from order to invoice",
  "comp.g1b": "MM chain: purchasing, stock and goods movements",
  "comp.g1c": "S/4HANA configuration and master data",
  "comp.g1d": "Data migration — LSMW, Migrate Your Data",
  "comp.g1e": "Writing functional specifications",
  "comp.g1f": "User support and ticket handling",

  "comp.g2": "TECHNICAL",
  "comp.g2b": "ABAP — reading, debugging, OOP",

  "comp.g3": "METHOD",
  "comp.g3a": "Listening to the actual user need",
  "comp.g3b": "Teaching and plain-language explanation",
  "comp.g3c": "Documenting as a habit",
  "comp.g3d": "Prioritising under pressure",
  "comp.g3e": "Team coordination",
  "comp.g3f": "Continuous ERP watch",

  "comp.g4": "LANGUAGES",
  "comp.l1": "French",
  "comp.l1v": "Native speaker",
  "comp.l2": "Reunion Creole",
  "comp.l2v": "Fluent",
  "comp.l3": "English",
  "comp.l3v": "C1 — CEFR",

  /* ---------------------------------------------------------- parcours -- */
  "parc.title": "BACKGROUND",
  "parc.aside": "A career change, but not a clean break: the through-line has been the same for fifteen years.",
  "parc.now": "● CURRENT",
  "parc.soon": "◇ PLANNED",

  "parc.r0": "APEL — accreditation of prior experiential learning, Bachelor + 4 level in software development",
  "parc.o0": "ACCREDITATION OF PRIOR EXPERIENTIAL LEARNING",
  "parc.b0":
    "A process under way to have my development experience formally recognised at Bachelor + 4 level: professional qualification, delivered web projects, ABAP work and open-source guidance tools.",

  "parc.internStatus": "◇ UPCOMING",
  "parc.internRole": "SAP SD techno-functional consultant",
  "parc.internBody": "Six-month internship starting 7 December 2026.",

  "parc.r1": "SAP ERP Consultant certification — SD specialisation",
  "parc.b1":
    "SD and MM business processes, S/4HANA configuration, data migration, requirements gathering, ABAP fundamentals. 910 hours of training.",
  "parc.r2": "Cook · Chef de partie · Sous-chef",
  "parc.o2": "HANOI CA PHE (LYON) · AU BUREAU (REIMS) · MAHÉ LABOURDONNAIS (RÉUNION ISLAND) · VOYOU (NANCY)",
  "parc.b2":
    "Fine dining, brasserie and institutional catering: three scales, three ways of running a flow. Supplier orders, perishable stock, service throughput and fixed volumes — the daily reality of an SD / MM customer, seen from the inside.",
  "parc.r3": "Professional qualification — Web & Mobile Developer",
  "parc.o3": "ID FORMATION, REIMS — THEN AN INTERNSHIP AT STUDIO VINGTROIS",
  "parc.b3":
    "HTML5, CSS3, JavaScript, PHP, MySQL. End-of-course internship in a photo and video production agency: rebuilding the company website, from site structure to development.",
  "parc.r4": "WordPress certification",
  "parc.b4": "Administering, customising and deploying WordPress sites.",
  "parc.r5": "Vocational baccalaureate in electronic and digital systems",
  "parc.o5": "LYCÉE VAL DE MURIGNY / LYCÉE JEAN PERRIN, REIMS",
  "parc.b5": "A first grounding in systems, signal and methodical fault-finding.",

  /* ------------------------------------------- projet professionnel -- */
  "pp.title": "CAREER PLAN",
  "pp.aside": "Learn, understand, experiment, then build something of my own.",

  "pp.h1": "SHORT TERM · 2026 → 2027",
  "pp.t1": "Getting into the SAP consultant role",
  "pp.b1":
    "Complete the certification and my internship at Maped as an SAP SD techno-functional consultant, with one clear aim: to understand business processes in depth, what digital transformation really involves, and how an information system actually shapes a company.",

  "pp.h2": "FIRST FIVE YEARS",
  "pp.t2": "Building broad, credible experience",
  "pp.b2":
    "Take on rollout, optimisation, migration and change-management assignments across deliberately varied organisations: small and mid-sized companies, large groups, consultancies and public bodies. A wide grounding rather than premature specialisation.",

  "pp.h3": "MEDIUM TERM",
  "pp.t3": "Founding my own IT services company",
  "pp.b3":
    "A company built on three realities: process automation and optimisation, the impact of AI on information systems, and France's drive for digital sovereignty — solutions that are well understood, secure and built to last.",

  /* ------------------------------------------------------ transmission -- */
  "trans.title": "PASSING IT ON",
  "trans.aside": "What I build, I document and explain.",

  "trans.t1": "Introduction to programming — a taught course",
  "trans.m1": "2.5 DAYS · 11 TRAINEE SAP CONSULTANTS",
  "trans.b1":
    "Algorithmics, pseudo-code and Python fundamentals, built as an explicit bridge to ABAP: typing, internal tables, FORM / PERFORM modularisation, IMPORTING / EXPORTING parameters. Course material written in two versions, one for learners and one for trainers.",
  "trans.m2": "WEB APP · HTML, CSS, JS",
  "trans.b2":
    "A guidance tool helping future consultants identify the SAP module that best fits their profile. Install notes written in French, English and Spanish.",
  "trans.m3": "WEB APP · SAME APPROACH",
  "trans.b3":
    "A second tool built on the same questionnaire principle, widening the range of profiles covered.",
  "trans.link": "VIEW THE REPOSITORY →",
  "trans.link2": "VIEW THE REPOSITORY →",

  /* ---------------------------------------------------------- contact -- */
  "ct.title": "CONTACT",
  "ct.lede":
    "I will undertake a six-month internship at Maped as an SAP SD techno-functional consultant, starting 7 December 2026. Configuration, data migration, user support: all three interest me.",
  "ct.mail": "EMAIL",
  "ct.practical": "PRACTICAL",
  "ct.p1": "Based in Lyon — available across France and Europe",
  "ct.p2": "Full driving licence, own car",
  "ct.p3": "Internship agreement via SproCLUB / CCI Lyon Formation Pro",
  "ct.cvTitle": "CURRICULUM VITAE",

  /* ----------------------------------------------------------- footer -- */
  "ft.line": "RAPHAËL LEGROS — SAP ERP CONSULTANT, LYON, FRANCE",
  "ft.built": "BUILT WITH AI ASSISTANCE — CLAUDE (ART DIRECTION), GITHUB COPILOT CLI / CLAUDE OPUS 5 (INTEGRATION AND DEPLOYMENT), MICROSOFT COPILOT (LOGO)",
  "ft.top": "BACK TO TOP ↑",

  /* Libellés injectés par CSS dans le tableau des projets en vue mobile. */
  "css.ctx": "CONTEXT",
  "css.act": "ACTION",
  "css.res": "OUTCOME",
};
