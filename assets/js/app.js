/* =========================================================================
   app.js — deux choses seulement :
     1. le basculement FR / EN,
     2. le surlignage de la section courante dans l'index latéral.

   Le français est dans le HTML, l'anglais dans content.js. Sans JavaScript
   la page reste entièrement lisible, en français.
   ========================================================================= */
(function () {
  "use strict";

  var STORE_KEY = "rl-lang";
  var dict = window.EN || {};
  var fr = {};                    /* français d'origine, capturé au chargement */
  var current = "fr";

  /* ------------------------------------------------------------ langue -- */

  var nodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n]"));

  nodes.forEach(function (node) {
    fr[node.getAttribute("data-i18n")] = node.innerHTML;
  });

  /* Mêmes clés, mais posées sur title + aria-label (index latéral). */
  var attrNodes = Array.prototype.slice.call(document.querySelectorAll("[data-i18n-attr]"));

  attrNodes.forEach(function (node) {
    fr["@" + node.getAttribute("data-i18n-attr")] = node.getAttribute("title") || "";
  });

  var frMeta = {
    title: document.title,
    desc: (document.querySelector('meta[name="description"]') || {}).content || "",
    alt: (document.getElementById("portrait") || {}).alt || "",
    ctx: "CONTEXTE",
    act: "ACTION",
    res: "RÉSULTAT",
  };

  function setLang(lang) {
    var en = lang === "en";
    current = en ? "en" : "fr";

    nodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n");
      var value = en ? dict[key] : fr[key];
      if (value != null) node.innerHTML = value;
    });

    attrNodes.forEach(function (node) {
      var key = node.getAttribute("data-i18n-attr");
      var value = en ? dict[key] : fr["@" + key];
      if (value == null) return;
      node.setAttribute("title", value);
      node.setAttribute("aria-label", value);
    });

    var root = document.documentElement;
    root.lang = current;

    document.title = en ? dict["meta.title"] || frMeta.title : frMeta.title;

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.content = en ? dict["meta.desc"] || frMeta.desc : frMeta.desc;

    var portrait = document.getElementById("portrait");
    if (portrait) portrait.alt = en ? dict["hero.alt"] || frMeta.alt : frMeta.alt;

    /* Libellés du tableau des projets en vue mobile (injectés par CSS). */
    root.style.setProperty("--l-ctx", '"' + (en ? dict["css.ctx"] : frMeta.ctx) + '"');
    root.style.setProperty("--l-act", '"' + (en ? dict["css.act"] : frMeta.act) + '"');
    root.style.setProperty("--l-res", '"' + (en ? dict["css.res"] : frMeta.res) + '"');

    var btn = document.getElementById("lang");
    if (btn) {
      btn.textContent = en ? "FR" : "EN";
      btn.setAttribute("aria-label", en ? dict["ui.langLabel"] : "Read this site in English");
    }

    document.body.dataset.lang = current;

    try { window.localStorage.setItem(STORE_KEY, current); } catch (e) { /* navigation privée */ }
  }

  /* ?lang= dans l'URL, puis choix précédent, puis langue du navigateur. */
  function pickLang() {
    var q = new URLSearchParams(window.location.search).get("lang");
    if (q === "fr" || q === "en") return q;

    var saved = null;
    try { saved = window.localStorage.getItem(STORE_KEY); } catch (e) { /* idem */ }
    if (saved === "fr" || saved === "en") return saved;

    return (navigator.language || "fr").slice(0, 2).toLowerCase() === "fr" ? "fr" : "en";
  }

  var btn = document.getElementById("lang");
  if (btn) {
    btn.addEventListener("click", function () {
      var next = current === "fr" ? "en" : "fr";
      setLang(next);
      var url = new URL(window.location.href);
      url.searchParams.set("lang", next);
      history.replaceState(null, "", url);
    });
  }

  var initial = pickLang();
  if (initial === "en") setLang("en"); else setLang("fr");

  /* ------------------------------------------------------------- index -- */

  var links = Array.prototype.slice.call(document.querySelectorAll('.index a[href^="#"]'));

  if (links.length && "IntersectionObserver" in window) {
    var byId = {};
    var targets = [];

    links.forEach(function (link) {
      var id = link.getAttribute("href").slice(1);
      var section = document.getElementById(id);
      if (!section) return;
      byId[id] = link;
      targets.push(section);
    });

    var observer = new IntersectionObserver(
      function (entries) {
        var visible = entries
          .filter(function (e) { return e.isIntersecting; })
          .sort(function (a, b) { return b.intersectionRatio - a.intersectionRatio; });
        if (!visible.length) return;
        var id = visible[0].target.id;
        links.forEach(function (link) { link.removeAttribute("aria-current"); });
        if (byId[id]) byId[id].setAttribute("aria-current", "true");
      },
      { rootMargin: "-58px 0px -55% 0px", threshold: [0.05, 0.3, 0.6] }
    );

    targets.forEach(function (section) { observer.observe(section); });
  }
})();
