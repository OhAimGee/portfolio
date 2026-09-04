/* =========================================================================
   app.js — rendu du site à partir de content.js.
   Aucune dépendance, aucun build. Le site fonctionne aussi en ouvrant
   index.html directement depuis le disque.
   ========================================================================= */
(function () {
  "use strict";

  var LANGS = ["fr", "en"];
  var STORE_KEY = "rl-lang";

  /* --------------------------------------------------------- utilitaires */

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function fill(id, text) {
    var n = document.getElementById(id);
    if (n) n.textContent = text;
  }

  function clear(id) {
    var n = document.getElementById(id);
    if (n) n.innerHTML = "";
    return n;
  }

  function readStoredLang() {
    try { return window.localStorage.getItem(STORE_KEY); } catch (e) { return null; }
  }

  function storeLang(lang) {
    try { window.localStorage.setItem(STORE_KEY, lang); } catch (e) { /* mode privé */ }
  }

  /* Langue retenue, par ordre de priorité : ?lang= dans l'URL, choix
     précédent, langue du navigateur, français par défaut. */
  function pickLang() {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (LANGS.indexOf(q) > -1) return q;

    var saved = readStoredLang();
    if (LANGS.indexOf(saved) > -1) return saved;

    var nav = (navigator.language || "fr").slice(0, 2).toLowerCase();
    return nav === "fr" ? "fr" : "en";
  }

  /* ------------------------------------------------------------- rendus */

  function renderNav(c) {
    var nav = clear("nav");
    if (!nav) return;
    c.nav.forEach(function (item) {
      var a = el("a", null, item.label);
      a.href = "#" + item.id;
      nav.appendChild(a);
    });
  }

  function renderHero(c) {
    fill("hero-kicker", c.hero.kicker);
    fill("hero-name", c.hero.name);
    fill("hero-role", c.hero.role);
    fill("hero-spec", c.hero.spec);
    fill("hero-lede", c.hero.lede);

    var portrait = document.getElementById("portrait");
    if (portrait) portrait.alt = c.hero.portraitAlt;

    var cta = clear("hero-cta");
    var mail = el("a", "btn btn--solid", c.hero.actions.mail);
    mail.href = "#contact";
    var cv = el("a", "btn btn--ghost", c.hero.actions.cv);
    cv.href = c.contact.cvs[0].href;
    cv.setAttribute("download", "");
    cta.appendChild(mail);
    cta.appendChild(cv);

    var t = clear("dispo");
    t.appendChild(el("p", "ticket__label", c.hero.availability.label));
    t.appendChild(el("p", "ticket__dates", c.hero.availability.dates));
    t.appendChild(el("p", "ticket__detail", c.hero.availability.detail));
  }

  function renderProfil(c) {
    fill("profil-t", c.profil.title);
    fill("profil-i", c.profil.intro);

    var box = clear("facts");
    c.profil.facts.forEach(function (f) {
      var d = el("div", "fact");
      d.appendChild(el("dt", "fact__k", f.k));
      var dd = el("dd", null);
      dd.style.margin = "0";
      dd.appendChild(el("p", "fact__v", f.v));
      dd.appendChild(el("p", "fact__d", f.d));
      d.appendChild(dd);
      box.appendChild(d);
    });
  }

  function renderProjets(c) {
    fill("projets-t", c.projets.title);
    fill("projets-i", c.projets.intro);

    var box = clear("projects");
    var labels = c.htmlLang === "fr"
      ? { context: "Le besoin", action: "Ce que j'ai fait", result: "Le résultat" }
      : { context: "The need", action: "What I did", result: "The outcome" };

    c.projets.items.forEach(function (p) {
      var det = el("details", "proj");
      det.id = "proj-" + p.id;

      var sum = el("summary", "proj__sum");
      var top = el("div", "proj__top");
      var h = el("h3", "proj__title", p.title);
      var toggle = el("span", "proj__toggle", c.ui.readMore);
      top.appendChild(h);
      top.appendChild(toggle);
      sum.appendChild(top);
      sum.appendChild(el("p", "proj__sub", p.subtitle));

      var tags = el("div", "tags");
      p.tags.forEach(function (t) { tags.appendChild(el("span", "tag", t)); });
      sum.appendChild(tags);
      det.appendChild(sum);

      var body = el("div", "proj__body");
      ["context", "action", "result"].forEach(function (k) {
        var row = el("div", "proj__row");
        row.appendChild(el("div", "proj__lab", labels[k]));
        row.appendChild(el("p", "proj__txt", p[k]));
        body.appendChild(row);
      });
      det.appendChild(body);

      det.addEventListener("toggle", function () {
        toggle.textContent = det.open ? c.ui.readLess : c.ui.readMore;
      });

      box.appendChild(det);
    });
  }

  function renderTransmission(c) {
    fill("trans-t", c.transmission.title);
    fill("trans-i", c.transmission.intro);

    var box = clear("trans");
    c.transmission.items.forEach(function (i) {
      var art = el("article", "tr");
      art.appendChild(el("h3", "tr__t", i.title));
      art.appendChild(el("p", "tr__m", i.meta));
      art.appendChild(el("p", "tr__b", i.body));
      if (i.link) {
        var a = el("a", "tr__l", i.link.label);
        a.href = i.link.href;
        a.rel = "noopener";
        a.target = "_blank";
        art.appendChild(a);
      }
      box.appendChild(art);
    });
  }

  function renderCompetences(c) {
    fill("comp-t", c.competences.title);

    var box = clear("skills");
    c.competences.groups.forEach(function (g) {
      var d = el("div", "sk");
      d.appendChild(el("h3", "sk__t", g.title));
      var ul = el("ul", "sk__l");
      g.items.forEach(function (it) { ul.appendChild(el("li", "sk__li", it)); });
      d.appendChild(ul);
      box.appendChild(d);
    });

    var tx = clear("tx");
    tx.appendChild(el("h3", "tx__t", c.competences.transactions.title));
    var list = el("div", "tx__list");
    c.competences.transactions.items.forEach(function (t) {
      list.appendChild(el("span", "tx__i", t));
    });
    tx.appendChild(list);

    var lg = clear("langs");
    lg.appendChild(el("h3", "lg__t", c.competences.langues.title));
    var ul = el("ul", "lg__l");
    c.competences.langues.items.forEach(function (l) {
      var li = el("li", "lg__i");
      li.appendChild(el("span", null, l.l));
      li.appendChild(el("span", null, l.v));
      ul.appendChild(li);
    });
    lg.appendChild(ul);
  }

  function renderParcours(c) {
    fill("parc-t", c.parcours.title);
    fill("parc-i", c.parcours.intro);

    var box = clear("tl");
    c.parcours.items.forEach(function (i) {
      var li = el("li", "tl__i" + (i.current ? " tl__i--now" : ""));
      li.appendChild(el("p", "tl__p", i.period));
      li.appendChild(el("h3", "tl__t", i.title));
      li.appendChild(el("p", "tl__o", i.org));
      li.appendChild(el("p", "tl__b", i.body));
      box.appendChild(li);
    });
  }

  /* Les visuels de villes sont optionnels : tant qu'un fichier n'a pas été
     déposé dans assets/img/lieux/, on affiche le nom de la ville en grand
     plutôt qu'une image cassée. */
  function renderItineraire(c) {
    fill("itin-t", c.itineraire.title);
    fill("itin-i", c.itineraire.intro);

    var box = clear("stops");
    c.itineraire.stops.forEach(function (s) {
      var art = el("article", "stop");

      var fig = el("figure", "stop__fig");
      fig.appendChild(el("span", "stop__ph", s.city));
      art.appendChild(fig);

      if (s.img) {
        var probe = new Image();
        probe.onload = function () {
          fig.innerHTML = "";
          probe.alt = s.city + " — " + s.place;
          fig.appendChild(probe);
        };
        probe.src = s.img;
      }

      art.appendChild(el("h3", "stop__c", s.city));
      art.appendChild(el("p", "stop__r", s.region));
      art.appendChild(el("p", "stop__p", s.place));
      art.appendChild(el("p", "stop__n", s.note));
      box.appendChild(art);
    });
  }

  function renderCuisine(c) {
    fill("cuis-t", c.cuisine.title);
    fill("cuis-b", c.cuisine.body);
    fill("cuis-c", c.cuisine.credit || "");

    var box = clear("plates");
    c.cuisine.gallery.forEach(function (g) {
      var img = new Image();
      img.src = g.src;
      img.alt = g.alt;
      img.loading = "lazy";
      img.decoding = "async";
      box.appendChild(img);
    });
  }

  function renderHorsTravail(c) {
    fill("ht-t", c.horsTravail.title);
    fill("ht-i", c.horsTravail.intro);

    var stage = clear("stage");
    var left = el("div", "stage__txt");
    left.appendChild(el("h3", "stage__t", c.horsTravail.scene.title));
    left.appendChild(el("p", "stage__b", c.horsTravail.scene.body));
    left.appendChild(el("p", "stage__n", c.horsTravail.scene.note));
    stage.appendChild(left);

    var gal = el("div", "stage__g");
    c.horsTravail.scene.gallery.forEach(function (g) {
      var img = new Image();
      img.src = g.src;
      img.alt = g.alt;
      img.loading = "lazy";
      gal.appendChild(img);
    });
    stage.appendChild(gal);

    var hoops = clear("hoops");
    var hl = el("div", "hoops__txt");
    hl.appendChild(el("h3", "stage__t", c.horsTravail.hoops.title));
    hl.appendChild(el("p", "stage__b", c.horsTravail.hoops.body));
    hoops.appendChild(hl);
    var quote = el("blockquote", "hoops__q");
    quote.appendChild(el("p", null, c.horsTravail.hoops.aside));
    hoops.appendChild(quote);

    var code = clear("side-code");
    var cl = el("div", "side-code__txt");
    cl.appendChild(el("h3", "stage__t", c.horsTravail.code.title));
    cl.appendChild(el("p", "side-code__b", c.horsTravail.code.body));
    code.appendChild(cl);

    var repos = el("div", "repos");
    c.horsTravail.code.repos.forEach(function (r) {
      var a = el("a", "repo");
      a.href = r.href;
      a.rel = "noopener";
      a.target = "_blank";
      a.appendChild(el("span", "repo__n", r.name));
      a.appendChild(el("p", "repo__d", r.desc));
      repos.appendChild(a);
    });
    code.appendChild(repos);
  }

  function renderContact(c) {
    fill("ct-t", c.contact.title);
    fill("ct-l", c.contact.lede);

    var list = clear("ct-list");
    c.contact.items.forEach(function (i) {
      var li = el("li", "ct__i");
      li.appendChild(el("span", "ct__l", i.label));
      var a = el("a", "ct__v", i.value);
      a.href = i.href;
      if (i.href.indexOf("http") === 0) { a.rel = "noopener"; a.target = "_blank"; }
      li.appendChild(a);
      list.appendChild(li);
    });

    var prac = clear("ct-prac");
    c.contact.practical.forEach(function (p) { prac.appendChild(el("li", null, p)); });

    var cvs = clear("ct-cvs");
    cvs.appendChild(el("p", "cvs__t", c.contact.cvTitle));
    c.contact.cvs.forEach(function (cv) {
      var a = el("a", "cv", cv.label);
      a.href = cv.href;
      a.setAttribute("download", "");
      cvs.appendChild(a);
    });
  }

  function renderFooter(c) {
    fill("ft-line", c.footer.line);
    fill("ft-built", c.footer.built);
    fill("ft-top", c.ui.backToTop);
  }

  /* --------------------------------------------------------- application */

  function apply(lang) {
    var c = window.CONTENT[lang];
    if (!c) return;

    document.documentElement.lang = c.htmlLang;
    document.title = c.meta.title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", c.meta.description);

    var skip = document.querySelector(".skip");
    if (skip) skip.textContent = c.ui.skip;

    var jobLine = document.querySelector(".head__job");
    if (jobLine) jobLine.textContent = c.hero.role;

    var btn = document.getElementById("lang");
    if (btn) {
      btn.textContent = c.ui.langSwitch;
      btn.setAttribute("aria-label", c.ui.langSwitchLabel);
    }

    renderNav(c);
    renderHero(c);
    renderProfil(c);
    renderProjets(c);
    renderTransmission(c);
    renderCompetences(c);
    renderParcours(c);
    renderItineraire(c);
    renderCuisine(c);
    renderHorsTravail(c);
    renderContact(c);
    renderFooter(c);

    storeLang(lang);
    document.body.dataset.lang = lang;
  }

  /* ---------------------------------------------------------- interactions */

  function setupLangSwitch() {
    var btn = document.getElementById("lang");
    if (!btn) return;
    btn.addEventListener("click", function () {
      var next = document.body.dataset.lang === "fr" ? "en" : "fr";
      apply(next);
      /* On garde l'URL propre et partageable, sans recharger la page. */
      var url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
    });
  }

  function setupBurger() {
    var burger = document.getElementById("burger");
    var nav = document.getElementById("nav");
    if (!burger || !nav) return;

    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", String(open));
    });

    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* Barre de progression + section active dans le menu. */
  function setupScroll() {
    var bar = document.getElementById("progress");
    var sections = ["profil", "projets", "competences", "parcours", "hors-travail", "contact"];
    var ticking = false;

    function update() {
      ticking = false;

      if (bar) {
        var h = document.documentElement.scrollHeight - window.innerHeight;
        var pct = h > 0 ? (window.scrollY / h) * 100 : 0;
        bar.style.width = Math.min(100, Math.max(0, pct)) + "%";
      }

      var current = null;
      var line = window.scrollY + window.innerHeight * 0.32;
      sections.forEach(function (id) {
        var s = document.getElementById(id);
        if (s && s.offsetTop <= line) current = id;
      });

      document.querySelectorAll("#nav a").forEach(function (a) {
        if (current && a.getAttribute("href") === "#" + current) {
          a.setAttribute("aria-current", "true");
        } else {
          a.removeAttribute("aria-current");
        }
      });
    }

    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });

    window.addEventListener("resize", update, { passive: true });
    update();
  }

  /* Une seule séquence d'entrée, sur le bloc d'ouverture. */
  function setupIntro() {
    var text = document.querySelector(".hero__text");
    if (text) text.classList.add("reveal");
  }

  document.addEventListener("DOMContentLoaded", function () {
    apply(pickLang());
    setupLangSwitch();
    setupBurger();
    setupScroll();
    setupIntro();
  });
})();
