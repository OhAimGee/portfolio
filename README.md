# Portfolio — Raphaël Legros, Consultant ERP SAP

Site statique développé avec l'assistance de l'IA. Aucune dépendance, aucun build.

Outils utilisés : **Claude Design** pour la direction graphique et les
maquettes, **Claude Code** pour l'intégration, les correctifs et le déploiement.
Le code produit est du HTML, CSS et JavaScript standard, relu et validé avant
publication.

## Contenu

```
index.html              français écrit en dur — s'affiche sans JavaScript
assets/css/style.css
assets/js/content.js    la traduction anglaise, et rien d'autre
assets/js/app.js        bascule FR/EN + surlignage du menu
assets/img/             portrait.jpg (affiché), portrait.png (original),
                        icon-*.png (icône « RL. »), anciens logos dorés
cv/                     CV-Raphael-Legros-SAP-SD-MM.pdf (CV téléchargeable)
cv/source/              cv.html + portrait-cv.jpg (source du CV PDF)
```

## Bilingue

Le français est la version de référence : il est écrit directement dans
`index.html`, donc indexé par Google et lisible même si le JS ne charge pas.
Chaque texte traduisible porte un attribut `data-i18n="clé"` ; `content.js`
associe la même clé à sa version anglaise.

- Modifier un texte **français** → `index.html`
- Modifier un texte **anglais** → `content.js`
- Ajouter un texte traduisible → poser un `data-i18n="ma.cle"` dans le HTML,
  ajouter `"ma.cle": "..."` dans `content.js`. Une clé absente laisse
  simplement le français en place, rien ne casse.

La langue retenue suit cet ordre : `?lang=en` dans l'URL, puis le dernier
choix mémorisé, puis la langue du navigateur. Le bouton EN / FR met l'URL à
jour sans recharger la page — `…/?lang=en` est partageable tel quel.

## Mise en place

1. Remplacer les fichiers existants du dépôt par ceux-ci.
2. Mettre à jour le CV : modifier `cv/source/cv.html`, l'ouvrir dans Chrome ou Edge, puis Ctrl/Cmd + P → « Enregistrer au format PDF », format A4, marges « Aucune », « Graphiques d'arrière-plan » coché. Le CV doit tenir sur une page. Enregistrer le résultat sous `cv/CV-Raphael-Legros-SAP-SD-MM.pdf`, puis, pour éviter une ancienne version en cache, modifier le paramètre `v` des deux liens dans `index.html`.
3. Vérifier l'URL canonique dans `<head>` si le site n'est pas servi depuis `ohaimgee.github.io/portfolio/`.

## Personnaliser

Toutes les couleurs et les ombres sont dans `:root` en haut de `style.css`.
L'accent bleu :

```css
--accent: #1F5FD6;
```

Les ombres (`--shadow-sm`, `--shadow-md`, `--shadow-lg`, `--shadow-accent`)
donnent du relief aux cartes, à la photo et aux boutons ; il suffit de les
alléger ici pour un rendu plus plat.

## Notes

- Feuille d'impression incluse : `Ctrl/Cmd + P` produit une fiche lisible sur fond blanc.
- Responsive à 900 px (menu masqué, grilles réduites) et 640 px (une seule colonne).
