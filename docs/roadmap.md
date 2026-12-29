[🇫🇷 Version française](roadmap.fr.md) | 🇬🇧 English version

---

# Roadmap - Stamped

## v1 - Delivered

- [x] **Phase 0** - Repository, tooling, CI
- [x] **Phase 1** - Backend skeleton (FastAPI, SQLite, SSE, config)
- [x] **Phase 2** - Import pipeline (EXIF, GPX, quest clustering, GPS interpolation, elevation, thumbnails)
- [x] **Phase 3** - Thumbnail generation (Pillow, EXIF orientation, priority queue)
- [x] **Phase 4** - Map & frontend (Leaflet, clustering, filters, lightbox, GPX polylines)
- [x] **Phase 5** - Storyline (per-quest photo list, quest renaming, GPX export)
- [x] **Phase 6** - Orphan management (manual placement, bulk placement, photo deletion, deleted-hash blocklist)
- [x] **Phase 7** - Desktop layout (CSS Grid, font scale, boilerplate cleanup)

## v2 - Delivered

- [x] Synchronized storyline <-> map - hover on a photo highlights the map marker, and vice versa
- [x] "Photos without quest" view - photos with `quest_id = NULL`, with placement and deletion actions
- [x] Global photo browser - all photos with orphan status filter
- [x] Alternative OSM layers (topo, satellite) - with filesystem tile cache per layer
- [x] Elevation profile - collapsible panel below the map, SVG chart with distance axis, synced with storyline hover

## v3 - Planned

- [ ] FEAT-001 - **Quest macro timeline** - full-width animated view replacing the content area; quests positioned by chronological midpoint (day precision); fixed-width blocks stacked vertically by density (oldest on top); collapsed "N quests" blocks when capacity exceeded; mouse-wheel zoom; click returns to normal view
- [ ] FEAT-002 - Wire the `stamped index <path>` CLI command to the import pipeline, or remove it if `POST /api/import` is deemed sufficient - currently a stub, see [docs/operations.md](operations.md)
- [ ] FEAT-003 - Folder watch - automatic import on file change
- [ ] FEAT-004 - RAW image support
- [ ] FEAT-005 - Export (JSON, filtered GPX)
- [ ] FEAT-006 - Activity type tagging
- [x] FEAT-007 - Theme tokens and light/dark themes
- [ ] FEAT-008 - Keyboard shortcuts
- [x] DOCS-001 - Give the v3 roadmap items task IDs

## Section 4 - Maintenance

- [x] FIX-001 - Fix critical and high npm audit vulnerabilities in the frontend
- [x] FIX-002 - Patch the critical cross-spawn advisory (GHSA-ghv9-86vm-4v8m, command injection on Windows) in the frontend lockfile: cross-spawn 7.0.6 -> 7.1.2, lockfile only, the CI audit gate would fail every PR
- [x] CHORE-001 - Homogenize Python 3.14, uv lockfile and Dependabot
- [x] CHORE-002 - Group vitest updates and ignore TypeScript 7 in Dependabot
- [x] CI-001 - Run CI on the changelog bot PR so its auto-merge can complete
- [x] CHORE-003 - Align the Node runtime on 26 LTS (CI, engines, @types/node, docs)
- [x] CHORE-004 - Upgrade vitest and @vitest/coverage-v8 to 5 together (Dependabot PRs #87 and #88 each bumped one and failed)
- [x] CHORE-005 - Extend @tsconfig/node26 instead of @tsconfig/node24 (strict set explicitly)
- [x] CI-002 - Pin every GitHub Action to its current major by commit SHA, changelog workflow on Node 26, align the Dependabot config (single actions group)
- [x] CI-003 - Leave the project itself out of the pip-audit export (--no-emit-project)
- [x] CI-004 - Raise the coverage floor from 80% to 85% (gates and docs)
- [x] CI-005 - Scan staged changes for secrets with gitleaks in the pre-commit hook
- [x] CHORE-006 - Ignore leaflet.markercluster majors in Dependabot until Leaflet 2 is stable (2.0 types need Leaflet 2, closes #106)
- [x] CHORE-007 - Standard pull request template and PR title rule in CONTRIBUTING
- [x] CHORE-008 - Dependabot waits 7 days before proposing a newly published version (`cooldown` on every ecosystem), against malicious or unstable releases pulled in on day one; security updates are not delayed
- [x] DOCS-002 - Align the README introduction with the other portfolio projects (language menu, title, tagline, stack and quality badges, Concept)
- [x] FIX-003 - Carry forward the coverage of the part that CI did not run (Codecov flags), so its README badge no longer shows "unknown"
