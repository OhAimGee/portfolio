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
  "meta.title": "Raphaël Legros — Developer, SAP Consultant, Business Analyst",
  "meta.desc":
    "Developer, SAP consultant and business analyst, certified in SAP S/4HANA Sales (C_TS462). SAP SD techno-functional consultant intern at Maped until 7 June 2027, then open to IT opportunities.",

  /* ------------------------------------------------------------- UI ---- */
  "ui.skip": "Skip to content",
  "ui.downloadCv": "Download my CV",
  "ui.langLabel": "Lire ce site en français",

  "nav.profil": "Profile",
  "nav.projets": "Projects",
  "nav.competences": "Skills",
  "nav.parcours": "Background",
  "nav.formations": "Training",
  "nav.cta": "Get in touch",

  /* ------------------------------------------------------------- hero -- */
  "hero.badge": "Certified in SAP S/4HANA Sales — 100% score",
  "hero.title": "Developer · SAP Consultant · Business Analyst",
  "hero.lede":
    "I turn a business need into an SAP solution that is reliable, tested and documented. Trained as a web developer, fifteen years on the line in professional kitchens: I can read an information system, and I can hold a deadline.",
  "hero.alt": "Portrait of Raphaël Legros",

  /* ------------------------------------------------------------ facts -- */
  "facts.title": "At a glance",
  "facts.k1": "Right now",
  "facts.v1": "Internship at Maped",
  "facts.d1": "SAP SD techno-functional consultant, until 7 June 2027.",
  "facts.k2": "Certification",
  "facts.d2":
    "SAP ERP consultant training, master's-level equivalent (French Bac +5). Joule, SAP's AI: certification in progress.",
  "facts.k3": "Availability",
  "facts.v3": "June 2027",
  "facts.d3": "Open to any IT opportunity. Based in Lyon, available across France and Europe.",

  /* ---------------------------------------------------------- projets -- */
  "proj.title": "SAP S/4HANA projects",
  "proj.sub": "Six assignments, from configuration to user support.",
  "proj.lCtx": "Context",
  "proj.lAct": "Action",
  "proj.lRes": "Outcome",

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

  "proj.n5": "Configuring an Order to Cash flow",
  "proj.c5": "Set up a complete sales flow in S/4HANA, from customer order to invoice.",
  "proj.a5": "End-to-end configuration of the SD flow: order, delivery, billing.",
  "proj.r5": "Order to Cash flow fully configured and working.",

  "proj.n6": "Test plan for an Order to Cash flow",
  "proj.c6": "Check that an SD sales flow works before handing it over to users.",
  "proj.a6": "Wrote the test plan, then ran the scenarios against the flow.",
  "proj.r6": "Test plan written and executed, results recorded.",

  "proj.tx3": "OPEN SQL · OOP · SE38",
  "proj.tx4": "ABAP · DEBUGGING · L2",
  "proj.tx6": "SD · O2C · TESTING",

  "proj.tx": "Transactions used",

  /* ------------------------------------------------------ compétences -- */
  "comp.title": "Skills",
  "comp.g1": "SAP & functional",
  "comp.g1a": "Full SD cycle (Order to Cash): configuration and testing",
  "comp.g1b": "MM chain: purchasing, stock and goods movements",
  "comp.g1c": "S/4HANA configuration and master data",
  "comp.g1d": "Data migration — LSMW, Migrate Your Data",
  "comp.g1e": "Writing functional specifications",
  "comp.g1f": "User support and ticket handling",

  "comp.g2": "Technical",
  "comp.g2b": "ABAP — reading, debugging, OOP",
  "comp.g2c": "Joule, SAP's AI — certification in progress",
  "comp.g2d": "Generative AI applied to professional workflows",

  "comp.g3": "Method",
  "comp.g3a": "Listening to the actual user need",
  "comp.g3b": "Teaching and plain-language explanation",
  "comp.g3c": "Documenting as a habit",
  "comp.g3d": "Prioritising under pressure",
  "comp.g3e": "Team coordination",
  "comp.g3f": "Continuous ERP watch",

  "comp.g4": "Languages",
  "comp.l1": "French",
  "comp.l1v": "Native speaker",
  "comp.l2": "Reunion Creole",
  "comp.l2v": "Fluent",
  "comp.l3": "English",
  "comp.l3v": "C1 — CEFR",

  /* ---------------------------------------------------------- parcours -- */
  "parc.title": "Background",
  "parc.aside": "A career change, but not a clean break: the through-line has been the same for fifteen years.",
  "parc.certified": "Certified",

  "parc.internStatus": "Current",
  "parc.internRole": "SAP SD techno-functional consultant",
  "parc.internBody": "Six-month internship, from 7 December 2026 to 7 June 2027. Assignments covered by a non-disclosure agreement.",

  "parc.r1": "SAP ERP Consultant certification — SD specialisation · master's-level equivalent",
  "parc.b1":
    "SD and MM business processes, S/4HANA configuration, data migration, requirements gathering, ABAP fundamentals. 910 hours of training; C_TS462 certification (S/4HANA Sales) passed with 100%.",
  "parc.r2": "Commis · Cook · Chef de partie · Sous-chef · Head chef",
  "parc.o2": "Hanoi Ca Phe (Lyon) · Au Bureau (Reims) · Mahé Labourdonnais (Réunion Island) · Voyou (Nancy)",
  "parc.b2":
    "Fine dining, brasserie and institutional catering: three scales, three ways of running a flow. Supplier orders, perishable stock, service throughput and fixed volumes — the daily reality of an SD / MM customer, seen from the inside.",
  "parc.r3": "Professional qualification — Web & Mobile Developer",
  "parc.o3": "ID Formation, Reims — then an internship at studio Vingtrois",
  "parc.b3":
    "HTML5, CSS3, JavaScript, PHP, MySQL. End-of-course internship in a photo and video production agency: rebuilding the company website, from site structure to development.",
  "parc.r4": "WordPress certification",
  "parc.b4": "Administering, customising and deploying WordPress sites.",
  "parc.r5": "Vocational baccalaureate in electronic and digital systems",
  "parc.o5": "Lycée Val de Murigny (Reims) / Lycée Jean Perrin (Saint-André, Réunion Island)",
  "parc.b5": "A first grounding in systems, signal and methodical fault-finding.",

  /* ------------------------------------------- projet professionnel -- */
  "pp.title": "Career plan",
  "pp.aside": "Learn, understand, experiment, then build something of my own.",

  "pp.h1": "Short term · 2026 → 2027",
  "pp.t1": "Getting into the SAP consultant role",
  "pp.b1":
    "SD certification passed, internship at Maped as an SAP SD techno-functional consultant under way until June 2027. The aim is still simple: to understand business processes in depth, what digital transformation really involves, and how an information system actually shapes a company.",

  "pp.h2": "First five years",
  "pp.t2": "Building broad, credible experience",
  "pp.b2":
    "Take on rollout, optimisation, migration and change-management assignments across deliberately varied organisations: small and mid-sized companies, large groups, consultancies and public bodies. A wide grounding rather than premature specialisation.",

  "pp.h3": "Medium term",
  "pp.t3": "Founding my own IT services company",
  "pp.b3":
    "A company built on three realities: process automation and optimisation, the impact of AI on information systems, and France's drive for digital sovereignty — solutions that are well understood, secure and built to last.",

  /* ------------------------------------------------------- formations -- */
  "trans.title": "I also teach",
  "trans.aside": "I design and deliver IT training, from a first program to AI workflows in the workplace.",

  "trans.h1": "Beginners",
  "trans.t1": "Introduction to programming",
  "trans.m1": "Already delivered · 2.5 days · 11 learners",
  "trans.b1":
    "Algorithmics, pseudo-code and first steps in Python: the fundamentals needed to read and write code with confidence. Content adapts to the audience, and can serve as a bridge to a business language such as ABAP. Material written in two versions, one for learners and one for trainers.",

  "trans.h2": "Individuals",
  "trans.t2": "AI tools in everyday life",
  "trans.b2":
    "Getting to grips with AI assistants at home: asking the right question, checking an answer, saving time on everyday tasks, while keeping a critical eye and control over your own data.",

  "trans.h3": "Professionals",
  "trans.t3": "AI workflows in the workplace",
  "trans.b3":
    "Training teams to bring AI into their own work: spotting the tasks that lend themselves to it, designing workflows suited to their field, then putting them in place. In IT, and in any sector where AI brings a real gain.",

  /* ---------------------------------------------------------- contact -- */
  "ct.title": "Let's work together",
  "ct.lede":
    "I am an SAP SD techno-functional consultant intern at Maped until 7 June 2027. After that, I am open to any IT opportunity where my skills fit: SAP consulting, business analysis, development, training.",
  "ct.mail": "Email",
  "ct.practical": "Practical",
  "ct.p1": "Based in Lyon — available across France and Europe",
  "ct.p2": "Full driving licence, own car",
  "ct.p3": "Available from June 2027",

  /* ----------------------------------------------------------- footer -- */
  "ft.line": "Raphaël Legros — Developer · SAP Consultant · Business Analyst, Lyon, France",
  "ft.built": "Built with AI assistance: Claude Design (art direction), Claude Code (integration), Microsoft Copilot (logo).",
  "ft.top": "Back to top ↑",
};
