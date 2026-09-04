# Portfolio — Raphaël Legros

Site vitrine bilingue (français / anglais) de Raphaël Legros, consultant ERP SAP,
spécialisation SD & MM. Objectif immédiat : décrocher le stage conventionné du
7 décembre 2026 au 21 avril 2027.

HTML, CSS et JavaScript écrits à la main. Pas de framework, pas d'étape de build,
pas de dépendance à installer. Le site s'ouvre aussi bien en double-cliquant sur
`index.html` qu'une fois déployé.

**Direction visuelle** — un quai la nuit : fond bleu-vert profond, halos ambrés de
lampadaires, texte crème, images volontairement tamisées qui reprennent leur
éclat au survol. L'idée est qu'on entre quelque part plutôt qu'on ouvre une
brochure. Les couleurs sont regroupées en haut de `assets/css/style.css`, dans le
bloc `:root` : changer une valeur là suffit à faire basculer tout le site.

---

## Arborescence

```
index.html                 structure de la page (rarement à modifier)
assets/css/style.css       styles et palette
assets/js/content.js       ← TOUS LES TEXTES, en FR et EN
assets/js/app.js           logique : rendu, langue, navigation
assets/img/portrait.png    photo de profil
assets/img/plats/          photos de dressage (galerie cuisine)
assets/img/scene/          photos de scène
assets/img/lieux/          photos des villes — vide pour l'instant, voir plus bas
cv/                        le CV en PDF
```

---

## Modifier un texte

Tout le contenu rédactionnel est dans **`assets/js/content.js`**, et nulle part
ailleurs. Le fichier est découpé en deux blocs, `fr:` et `en:`, avec exactement
les mêmes clés.

Règle unique : on modifie ce qui est **entre guillemets**, jamais ce qui est à
gauche des deux-points.

```js
role: "Consultant ERP SAP",     // ✅ on change "Consultant ERP SAP"
role: "SAP ERP Consultant",     // ❌ on ne change jamais le mot role
```

Quand tu modifies un texte français, pense à modifier son équivalent anglais dans
le bloc `en`. Si les deux blocs se désynchronisent, le site continue de
fonctionner, mais une section peut rester en français pour un visiteur anglophone.

Après modification : enregistrer, puis recharger la page avec `Ctrl + Maj + R`
pour ignorer le cache.

---

## Les images

| Dossier | Contenu | Statut |
|---|---|---|
| `assets/img/lieux/` | `reims.jpg`, `nancy.jpg`, `la-reunion.jpg`, `lyon.jpg` | en place |
| `assets/img/plats/` | six dressages | photos personnelles |
| `assets/img/scene/` | deux photos de bœuf musical | libres de droit |
| `assets/img/portrait.png` | photo de profil | en place |
| `cv/` | un seul CV, le plus récent | en place |

Pour remplacer une photo de ville, dépose un fichier au même nom. Format
conseillé : horizontal, 1200 × 900 px, moins de 300 Ko. Si un fichier venait à
manquer, le site affiche le nom de la ville à la place — jamais d'image cassée.

Les crédits s'écrivent dans `content.js` : `cuisine.credit` pour la galerie de
plats, `horsTravail.scene.note` pour les photos de scène.

---

## Le CV

Un seul fichier : `cv/CV-Raphael-Legros-SAP-SD-MM.pdf`. Il est proposé à deux
endroits, le bouton du haut de page et le bloc contact, mais c'est le même
fichier. Pour le mettre à jour, écrase-le en gardant exactement ce nom : aucun
autre fichier n'est à toucher.

---

## Passer le relais à GitHub Copilot

Le dossier est prêt à être publié tel quel. Il contient déjà un fichier
`.nojekyll` — GitHub Pages sert alors les fichiers bruts sans passer par Jekyll,
ce qui évite des surprises de traitement.

Instruction à donner à Copilot, une fois le dossier ouvert dans VS Code :

> Ce dossier est un site statique. Initialise un dépôt Git, pousse-le sur un
> nouveau dépôt public GitHub nommé `portfolio`, puis active GitHub Pages sur la
> branche `main`, dossier racine. Ne modifie aucun fichier : `index.html` doit
> rester à la racine du dépôt, ainsi que le dossier `assets/`, le dossier `cv/`
> et le fichier `.nojekyll`.

Deux points de vigilance à lui signaler :

- Le fichier `.nojekyll` commence par un point. Certains outils l'ignorent par
  défaut lors d'une copie ou d'un `git add` — vérifie qu'il est bien poussé.
- Ne pas ajouter de `.gitignore` qui exclurait les images ou les PDF : ce sont
  des fichiers du site, pas des artefacts de build.

Une fois en ligne, teste les deux adresses : `…/` et `…/?lang=en`.

---

## Mettre en ligne sur GitHub Pages, à la main

1. Créer un dépôt public sur GitHub, par exemple `portfolio`.
2. Déposer tout le contenu de ce dossier à la racine du dépôt — `index.html` doit
   être à la racine, pas dans un sous-dossier.
3. Dans le dépôt : **Settings → Pages**.
4. Source : *Deploy from a branch*. Branche : `main`, dossier : `/ (root)`.
5. Enregistrer. Le site est en ligne deux à trois minutes plus tard sur
   `https://ohaimgee.github.io/portfolio/`.

Pour une adresse plus courte, nomme le dépôt `OhAimGee.github.io` : le site est
alors servi directement sur `https://ohaimgee.github.io/`.

---

## Langue

- Par défaut, le site s'affiche en français pour un navigateur configuré en
  français, en anglais sinon.
- Le bouton en haut à droite bascule d'une langue à l'autre sans recharger la page.
- Le choix est mémorisé pour les visites suivantes.
- Les adresses `…/?lang=fr` et `…/?lang=en` forcent une langue : pratique pour
  envoyer directement la version anglaise à un recruteur international.

---

## Vérifications faites

- Rendu contrôlé en 1440 px et en 390 px de large.
- Navigation au clavier avec indicateur de focus visible.
- Textes alternatifs sur toutes les images.
- Animation d'entrée désactivée si le système demande de réduire les animations.
- Feuille de style d'impression : la page s'imprime sans le menu ni les galeries.

## Ce qui reste à faire

- [ ] Confirmer l'URL du dépôt PersonaliTest, aujourd'hui pointée vers le profil
      GitHub général
- [ ] Republier les CV PDF si le contenu du site évolue, pour rester cohérent
- [ ] Ajouter le lien du site sur le profil LinkedIn et dans la signature de mail
