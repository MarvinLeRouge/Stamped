🇫🇷 Version française | [🇬🇧 English version](roadmap.md)

---

# Roadmap - Stamped

## v1 - Livré

- [x] **Phase 0** - Dépôt, outillage, CI
- [x] **Phase 1** - Squelette backend (FastAPI, SQLite, SSE, config)
- [x] **Phase 2** - Pipeline d'import (EXIF, GPX, clustering des quests, interpolation GPS, élévation, thumbnails)
- [x] **Phase 3** - Génération des thumbnails (Pillow, orientation EXIF, file prioritaire)
- [x] **Phase 4** - Carte et frontend (Leaflet, clustering, filtres, lightbox, polylines GPX)
- [x] **Phase 5** - Storyline (liste de photos par quest, renommage, export GPX)
- [x] **Phase 6** - Gestion des orphelines (placement manuel, placement en masse, suppression, liste noire des hash)
- [x] **Phase 7** - Layout desktop (CSS Grid, échelle typographique, nettoyage du boilerplate)

## v2 - Livré

- [x] Synchronisation storyline <-> carte - survol d'une photo met en évidence le marqueur, et inversement
- [x] Vue "Photos sans quest" - orphelines avec `quest_id = NULL`, avec actions de placement et suppression
- [x] Explorateur global de photos - filtre statut orphelin
- [x] Couches OSM alternatives (topo, satellite) - avec tile-cache filesystem par couche
- [x] Profil d'élévation - barre escamotable sous la carte, graphique SVG avec axe distance, synchronisé avec le survol de la storyline

## v3 - Prévu

- [ ] FEAT-001 - **Timeline macro des quests** - vue pleine largeur animée remplaçant la zone content ; quests positionnées par point médian chronologique (précision jour) ; blocs à largeur fixe empilés verticalement par densité (la plus ancienne en haut) ; blocs condensés "N quests" si capacité dépassée ; zoom molette souris ; clic retour vue normale
- [ ] FEAT-002 - Câbler la commande CLI `stamped index <path>` au pipeline d'import, ou la retirer si `POST /api/import` est jugé suffisant - actuellement un stub, voir [docs/operations.md](operations.fr.md)
- [ ] FEAT-003 - Surveillance de dossier - import automatique à la détection de nouveaux fichiers
- [ ] FEAT-004 - Support des fichiers RAW
- [ ] FEAT-005 - Export (JSON, GPX filtré)
- [ ] FEAT-006 - Tagging par type d'activité
- [x] FEAT-007 - Tokens de thème et thèmes clair/sombre
- [ ] FEAT-008 - Raccourcis clavier
- [x] DOCS-001 - Attribuer des identifiants de tâche aux éléments de la v3

## Section 4 - Maintenance

- [x] FIX-001 - Corriger les vulnérabilités npm audit critical et high du frontend
- [x] FIX-002 - Corriger l'avis critique cross-spawn (GHSA-ghv9-86vm-4v8m, injection de commande sous Windows) dans le lockfile frontend : cross-spawn 7.0.6 -> 7.1.2, lockfile seulement, la porte d'audit de la CI allait faire échouer chaque PR
- [x] CHORE-001 - Homogénéiser Python 3.14, lockfile uv et Dependabot
- [x] CHORE-002 - Grouper les mises à jour vitest et ignorer TypeScript 7 dans Dependabot
- [x] CI-001 - Lancer la CI sur la PR du bot changelog pour que son auto-merge aboutisse
- [x] CHORE-003 - Aligner le runtime Node sur la 26 LTS (CI, engines, @types/node, docs)
- [x] CHORE-004 - Monter vitest et @vitest/coverage-v8 en 5 ensemble (les PR Dependabot #87 et #88 en montaient chacune un seul et échouaient)
- [x] CHORE-005 - Étendre @tsconfig/node26 au lieu de @tsconfig/node24 (strict fixé explicitement)
- [x] CI-002 - Épingler chaque GitHub Action sur sa majeure actuelle par SHA de commit, workflow changelog sur Node 26, aligner la config Dependabot (groupe actions unique)
- [x] CI-003 - Exclure le projet lui-même de l'export pip-audit (--no-emit-project)
- [x] CI-004 - Relever le seuil de couverture de 80 % à 85 % (seuils et docs)
- [x] CI-005 - Analyser les modifications indexées avec gitleaks dans le hook pre-commit
- [x] CHORE-006 - Ignorer les majeures de leaflet.markercluster dans Dependabot jusqu'à la sortie stable de Leaflet 2 (les types de la 2.0 exigent Leaflet 2, ferme #106)
- [x] CHORE-007 - Modèle de pull request standard et règle de titre de PR dans CONTRIBUTING
- [x] CHORE-008 - Dependabot attend 7 jours avant de proposer une version tout juste publiée (`cooldown` sur chaque écosystème), contre les versions malveillantes ou instables reprises dès le premier jour ; les mises à jour de sécurité ne sont pas retardées
- [x] DOCS-002 - Aligner l'introduction du README sur les autres projets du portfolio (menu de langue, titre, accroche, badges de stack et de qualité, Concept)
- [x] FIX-003 - Conserver la couverture de la partie que la CI n'a pas lancée (flags Codecov), pour que son badge README n'affiche plus « unknown »
