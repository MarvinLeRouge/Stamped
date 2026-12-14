🇫🇷 Version française | [🇬🇧 English version](design-system.md)

---

# Design System - Stamped

**Type :** Référence de design - conventions visuelles observées dans le code.
**Périmètre :** Frontend (Vue 3, CSS scoped simple par composant, aucun framework CSS, tokens de couleur dans `theme.css`).

> Il n'y a pas d'audit de design formel derrière ce document. Les couleurs sont centralisées en variables CSS dans `frontend/src/assets/theme.css` (thèmes clair et sombre) ; les espacements restent choisis par composant. Ce document consigne les conventions réellement suivies, comme base de cohérence pour les travaux futurs.

## Vue d'ensemble

Stamped est une SPA centrée sur la carte, avec un thème sombre et un thème clair. La carte est la surface principale ; les panneaux latéraux (liste des quests, storyline, tableau de bord de statut) sont secondaires et denses, privilégiant la densité d'information à la décoration.

## Couleurs

Toutes les couleurs sont dans `frontend/src/assets/theme.css`. Les composants n'utilisent que `var(--token)` ; un test (`src/assets/__tests__/theme-tokens.spec.ts`) échoue si un fichier `.vue` contient une couleur littérale. Seule exception : la couleur de la polyline GPX Leaflet dans `MapView.vue`, une option JavaScript qui ne peut pas lire les variables CSS : elle reprend la valeur de `--accent` et porte un commentaire `theme-exempt`.

Les valeurs sombres sont sur `:root` ; les valeurs claires les remplacent sous `[data-theme='light']`. `main.ts` pose `data-theme` sur `<html>` avant le montage de l'app : le choix enregistré (clé `localStorage` `stamped-theme`) l'emporte, sinon la préférence système `prefers-color-scheme`, sinon le sombre. Le bouton de la barre d'outils bascule le thème et enregistre le choix. Chaque thème fixe `color-scheme`, et `:focus-visible` trace un anneau `--accent` de 2px dans les deux.

| Token | Sombre | Clair | Usage |
|---|---|---|---|
| `--bg` | `#1a1a2e` | `#eceef4` | Barre d'outils, liste des quests |
| `--bg-panel` | `#111128` | `#f6f7fa` | Panneaux storyline et sans quest |
| `--bg-deep` | `#0e0e22` | `#ffffff` | Panneaux toutes les photos et élévation |
| `--surface` | `#2a2a4e` | `#e0e3ec` | Survol, ligne mise en évidence, vignette en attente |
| `--surface-active` | `#3b3b6e` | `#ccd1e2` | Élément sélectionné, filtre actif |
| `--surface-input` | `#1e1e38` | `#ffffff` | Champs de saisie |
| `--border` | `#2a2a4e` | `#d3d7e2` | Bordures de panneaux, grille du graphique |
| `--border-subtle` | `#1e1e38` | `#e6e8ef` | Séparateurs de lignes storyline et sans quest |
| `--border-strong` | `#4a4a8e` | `#7c8199` | Bordure des champs de saisie |
| `--border-row` | `#232340` | `#e6e8ef` | Séparateurs de lignes de la liste des quests |
| `--border-row-deep` | `#1a1a30` | `#eceef4` | Séparateurs de lignes de toutes les photos |
| `--border-control` | `#3a3a5e` | `#868b9f` | Bordure des boutons de filtre |
| `--border-control-hover` | `#5a5a8e` | `#5c6280` | Bordure des boutons de filtre au survol |
| `--border-control-active` | `#6a6aae` | `#3d4054` | Bordure du filtre actif |
| `--text` | `#ffffff` | `#1a1a2e` | Texte principal |
| `--text-soft` | `#cccccc` | `#33364a` | Titres de panneaux |
| `--text-muted` | `#888888` | `#555866` | Texte secondaire, métadonnées |
| `--text-faint` | `#666666` | `#5c5f6e` | Index, libellés du graphique |
| `--text-label` | `#aaaaaa` | `#3d4054` | Titre de la liste des quests, survol du bouton d'édition |
| `--text-dim` | `#999999` | `#555866` | Dates des photos |
| `--chart-cursor` | `#e2e8f0` | `#33364a` | Curseur et infobulle d'élévation |
| `--warning` | `#f59e0b` | `#92400e` | Marques et étiquettes d'orphelines |
| `--warning-text` | `#fbbf24` | `#92400e` | Compteur d'orphelines de la barre d'outils |
| `--warning-bg` | `#f59e0b22` | `#92400e22` | Fond de l'étiquette orpheline |
| `--info` | `#818cf8` | `#4338ca` | Texte de l'étiquette "sans quest" |
| `--info-bg` | `#6366f122` | `#4338ca22` | Fond de l'étiquette "sans quest" |
| `--success` | `#4ade80` | `#15803d` | Fond du badge GPX |
| `--on-success` | `#000000` | `#ffffff` | Texte du badge GPX |
| `--error` | `#f87171` | `#b91c1c` | Messages d'erreur |
| `--error-hover` | `#ff6b6b` | `#991b1b` | Bouton de suppression au survol |
| `--danger-bg` | `#2a1a1e` | `#fdecea` | Fond de survol des actions destructives |
| `--danger-bg-active` | `#3b1a22` | `#f9d0cb` | Bouton de placement actif |
| `--danger-text` | `#e06c75` | `#b42318` | Bouton de suppression |
| `--accent` | `#e85d04` | `#e85d04` | État actif, trace GPX, courbe d'élévation, anneau de focus |
| `--accent-fill` | `#e85d0422` | `#e85d0422` | Remplissage de la zone d'élévation |
| `--danger` | `#c0392b` | `#c0392b` | Bordures des actions destructives |

`--accent`, `--accent-fill` et `--danger` gardent une seule valeur dans les deux thèmes. Les autres tokens indépendants du thème (`--on-dark`, `--control-*`, `--shadow`, `--overlay`, `--backdrop`) couvrent les contrôles de la carte, les popups Leaflet et le fond de la lightbox. Ils gardent l'habillage clair de Leaflet dans les deux thèmes, la carte se lit donc de la même façon.

Les tokens de texte clairs respectent le WCAG AA (4.5:1) sur toutes les surfaces claires. `--accent` n'est jamais utilisé comme texte : il ne colore que des bordures, traits et remplissages (3.3:1 sur les panneaux clairs, suffisant pour une UI non textuelle ; l'anneau de focus fait 3.5:1 sur blanc). Un test vérifie que chaque token hors de la liste indépendante du thème a une valeur claire. Les valeurs sombres sont la palette d'origine, inchangée : `--text-faint` (#666) et `--text-muted` (#888) restent sous 4.5:1 sur certains panneaux sombres.

## Typographie

La police du corps est définie une seule fois dans `frontend/src/assets/base.css` : `Inter` avec une pile de polices système en secours, `font-size: 15px`, `line-height: 1.6`. Le monospace (`font-family: monospace`) apparaît localement pour un petit nombre de valeurs techniques (hash, coordonnées).

## Layout

`App.vue` utilise une grille CSS racine : `grid-template-columns: minmax(180px, max-content) 1fr` (deux colonnes - sidebar et contenu), étendue à trois colonnes (`minmax(180px, max-content) minmax(180px, max-content) 1fr`) quand un second panneau latéral est ouvert. La carte occupe l'espace restant.

## Espacement

Aucune échelle d'espacement n'est définie ; les valeurs `gap` et `padding` sont choisies au cas par cas par composant, typiquement entre `0.2rem` et `1.5rem`. Le `border-radius` est petit et cohérent : `2px`-`4px` sur les boutons, tuiles et panneaux - aucun élément totalement arrondi (`border-radius: 50%`) ou anguleux (`0`) observé en dehors des contrôles de formulaire standards.

## Convention de nommage

Les noms de classes des composants suivent globalement BEM (`block__element--modifier`), ex. `.storyline__action-btn--pin`, `.unquested__action-btn--danger`. Ce n'est imposé par aucune règle de lint ; c'est une convention à suivre pour les nouveaux styles de composant.

## À faire / à éviter

### À faire
- Utiliser un token de thème existant pour le rôle (fond, accent, danger, texte atténué) ; n'ajouter un token, dans les deux thèmes, que si aucun rôle ne convient.
- Suivre le motif `block__element--modifier` pour les nouvelles classes de composant.
- Garder le `border-radius` dans la plage `2px`-`4px` pour rester cohérent avec les composants existants.

### À éviter
- Introduire un framework CSS ou une nouvelle approche de style sans accord préalable - le projet n'en a volontairement aucun aujourd'hui.
- Écrire une couleur littérale dans un composant : ajouter ou réutiliser un token dans `theme.css`.
