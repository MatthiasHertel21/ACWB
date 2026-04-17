# Änderungslog & Lückenschluss — AI Workbench Konzept

> Ausgelagert aus konzept.md. Enthält §16 Änderungs-Checkliste und
> §17 Ergänzungen & Lückenschluss. Stand: 1. März 2026.

---

## Polish 2026-04-09

- Fastbreak demo workspaces now have a focused graph-card visibility repair path: the backfill script enriches existing decision artifacts with structured decision meta, restores default confidence on seeded scorecards, and Strategy/HR graph-card configs now expose the same summary/outcome/confidence semantics needed for visibly differentiated DC-11 cards in local demos.
- Briefing tab cleanup: Type Rules and Project Guardrails sections are now collapsible (`<details>`), reducing visual noise when empty. The edit toggle moved from the footer into the Artifact Briefing section head (inline ✏️ Edit button). Distill from chat is now a primary button. Footer simplified to Distill + Review Request + ↩ Preview (edit mode only) + autosave indicator. All previously hardcoded German strings converted to i18n keys across all 4 locales (EN/DE/ES/FR).

## Polish 2026-04-08

- Artifact Overlay files are now consolidated into one shared surface: artifact files and project files live in the same tab with a scope switch, one upload dropzone, one search flow, shared preview handling, and visible scope badges per file.
- The separate Graph Files icon and standalone Project Files panel in the overlay were removed, which eliminates the old split interaction model and keeps file management in one place.

## SPRINT-LOOPS-3 — Loop Templates + Chat Control + portfolio_prioritization (2026-04-07)

**Scope:** Domainpack-v2-Loop-Schema, chat-native Loop-Steuerbefehle, portfolio_prioritization für dc-investment, Content-Type-Aktivierung.

- `backend/app/schemas/domainpacks.py` — `DomainpackV2ArtifactType.loop_capable/loop_patterns`, `DomainpackV2Document.loop_capable/loop_patterns/loop_templates`
- `backend/app/services/domainpack_loader.py` — `loop_capable` und `loop_patterns` ins Runtime-Types-Dict propagiert
- `backend/app/services/loop_service.py` — `portfolio_prioritization` in `_ALLOWED_ITERATION_KINDS`, `allowed_loop_actions`-Guard, `get_active_loop_by_artifact` Helper
- `backend/app/routes/loops.py` — `_UNIVERSAL_CORE_V1_LOOP_CAPABLE_TYPES` Whitelist, `_derive_pack_slug`, `loop_capable`-Guard (422)
- `backend/app/routes/chat.py` — `_LOOP_INTENT_PATTERNS` (5 Patterns), `_detect_loop_intent`, Loop-Control-Hook vor Decision-Routing
- `backend/app/schemas/chat.py` — `ChatResponse.loop_id`, `ChatResponse.action`
- `backend/domainpacks/legal-v2/domainpack.v2.yaml` — `loop_capable: true`, `loop_patterns: adversarial_review`, per-Type-Flags für `schriftsatz_entwurf` + `gegnerargumente_matrix`
- `backend/domainpacks/dc-investment/domainpack.v2.yaml` — `portfolio_prioritization_loop`-Template
- `backend/domainpacks/universal-core-v1/types.yaml` — `blog_post`, `knowledge_base_article`, `landing_page_copy` mit `loop_capable: true` + `content_refinement`-Template
- `backend/tests/test_loop_guardrails.py` — 4 Tests: allowed_loop_actions + loop_capable Guard
- `backend/tests/test_chat_loop_control.py` — 9 Tests: Phrase-Matching + Loop-Patch-Hook
- `backend/tests/test_portfolio_prioritization.py` — 4 Tests: Budget-Guard + Ranking
- `backend/tests/test_loop_capable_types.py` — 7 Tests: Content-Type-Flags + Whitelist

Gate: 430 routes ✓ | frontend build ✓ | pytest 11 passed (1 pre-existing conftest UniqueViolation) ✓

---

## SPRINT-LOOPS-1 — Loop MVP Core (2026-04-07)

**Scope:** Loop-Infrastruktur für artefaktgebundene Review-Loops (Post-MVP DC).

- `backend/app/models/models.py` — `Loop` + `LoopIteration` Datenbankmodelle
- `backend/alembic/versions/20260407_0001_loops_and_loop_iterations.py` — Migration: `loops` + `loop_iterations` Tabellen
- `backend/app/routes/loops.py` — Loop-API: POST /artifacts/{id}/loops, GET/PATCH /loops/{id}, POST /loops/{id}/iterate
- `backend/app/services/loop_service.py` — Loop-Laufzeit: Goal→Evaluate→Act→Trace→Plan-next + Kalibrierungscheck (TKT-DC-049)
- `backend/app/routes/artifact_routes.py` — Outcome→Loop-Trigger (non-fatal, loop_iteration_triggered flag)
- `backend/domainpacks/dc-investment/domainpack.v2.yaml` — `loop_capable: true`, `loop_patterns: [portfolio_selection]`, `loop_templates`
- `frontend/src/components/LoopPanel.tsx` — "Loop me"-Button, Setup-Dialog, Status-Panel, Control-Aktionen, Health-History
- `frontend/src/components/ArtifactOverlay.tsx` — LoopPanel im text-Tab integriert
- `frontend/src/api.ts` — LoopRecord, LoopDetail, LoopCreate/Iterate/Patch types + API-Funktionen; DomainpackArtifactType.loop_capable
- `frontend/src/styles.css` — loop-panel BEM-CSS
- `backend/tests/test_loops.py` — 5 API-Smoke-Tests

Commit: f76a0ea | Gate: 416 routes ✓ | build 32.79s ✓ | pytest 17/17 ✓

---

## Polish 2026-04-04

- Die Repo-Instruktionen enthalten jetzt eine explizite Commit-Regel: Änderungen sollen nach erfolgreich bestandenem Build bzw. nach grünen relevanten Validierungschecks committed werden; rote Builds bleiben ein hartes Stop-Kriterium.
- DecisionControl ist in der Planung jetzt klar auf ein Investment-first MVP 0.1 zugeschnitten: Scoring lebt im bestehenden `options_comparison`, bestehende Artefakte werden wiederverwendet, und Loops sowie Strategy/HR sind explizit als Post-MVP-Erweiterungen eingeordnet.
- Projektübersicht: Cards auf gleiche Höhe gebracht (`align-items: stretch` auf `.project-card-grid`).
- Projekt-Card: Altersangabe in die rechte untere Ecke verschoben (`justify-content: flex-end` auf `.project-card__meta`).
- HR-Projektansicht: Eyebrow-Label läuft nicht mehr in den Projektnamen (`display: block` statt `inline-block` auf `.project-artifact-hub__eyebrow`).
- Artefakt-Overlay: `← Projekte`-Rücksprung-Button entfernt; ESC und Breadcrumb-Navigation reichen.
- Artefakt-Overlay: Artefakttyp in der Subline jetzt als Textlink gestylt (`.artifact-overlay__type-link`).
- Chat: Regenerate-Aktion als kleines Ghost-Icon-Button direkt hinter dem Nachrichtentext; erscheint per Hover/Focus (`.chat-msg__regen-btn`).
- Chat-Input: `@`-Mention-Auswahl rendert jetzt als kompaktes Dropdown am Composer (`.composer-mention-list`/`.composer-mention-list__item` CSS hinzugefügt).

## Polish 2026-04-05

- Decision-Hub runtime metadata from v2 domainpacks is now preserved end-to-end, so investment decision artifacts again expose the Decision / Candidates / Analysis overlay instead of falling back to a near-empty text view.
- The fastbreak demo seed for `Deal Flow & Investment` now ships richer per-company diligence material: fictional founder CVs, product roadmaps, financial snapshots, market analyses, customer signals, and investment memos that directly justify the seeded scorecards.
- Projektseite: sichtbare Labels und ARIA-Texte verwenden jetzt durchgehend die im aktiven Domainpack vorgesehene Workbench-Terminologie fuer die Arbeitseinheit statt hartcodiertem `Project`/`Graph`; das gilt auch fuer Projektkarten-Menue und Files-Panel.
- Projektkarten-Flow: Der Wechsel auf ein anderes Projekt aus projektfokussierten Kontexten fuehrt wieder in die Artefaktkarten-Ansicht des Zielprojekts statt in die AI Bench; der `project-artifacts`-Renderpfad ist in `App.tsx` wieder aktiv.
- Workspace-Packs wirken jetzt auch auf die geladene Terminologie: der Frontend-Loader verwendet den pro Workspace gewaehlten Pack-Override zuerst und faellt nur noch danach auf globale Pack-Praeferenz oder Workspace-Terminologie zurueck.
- Alle aktiven v2-Domainpacks liefern jetzt eine echte Runtime-`terminology.json`; damit verwenden `authors-v2`, `core-v2`, `innovation-v2`, `legal-v2`, `hr-v2`, `dc-investment`, `dc-strategy` und `dc-hr-decision` pack-spezifische Begriffe fuer Graph/Board statt generischem Fallback-Wording.

## SPRINT-CLAUDIFY-7 done 2026-04-03

- **AuthoringWorkspace-Shell** (`frontend/src/components/authoring/AuthoringWorkspace.tsx`) extrahiert: Abschnittsnavigation, Draft-Status-Badge, optional sticky Footer, xl+ Summary-Sidebar, ArrowKey-Navigation.
- **DraftProvenancePanel** (`frontend/src/components/authoring/DraftProvenancePanel.tsx`) extrahiert: generisches `DraftProvenance`-Interface, collapsible, auto-expand bei warnings/follow_up_questions.
- **DiffPreview** (`frontend/src/components/authoring/DiffPreview.tsx`) extrahiert: inline + side-by-side Modus, contract-agnostisch.
- **SkillsAuthoringWorkspace** (`frontend/src/components/authoring/SkillsAuthoringWorkspace.tsx`): drei Modi (Describe It / Guided Interview / Expert Edit) für Workspace Skills.
- **AuthoringScreen** als Lens `"authoring"` in App Shell integriert; Deep-Links `/authoring/skills`, `/authoring/types`; Command Palette Eintrag.
- **Backend Skills-API**: 5 neue Endpunkte (`GET/POST /workspaces/{id}/skills`, `PUT/DELETE …/{skill_id}`, `POST …/skills/draft`), Alembic-Migration `20260403_0001`, 384 Routen gesamt.
- **TypeEditor** + **ArtifactTypeEditorWorkspace** auf neue Authoring-Komponenten umgestellt.
- **Tests**: 32 Frontend-Unit-Tests (32/32 ✓), 18 Backend-Integrationstests (18/18 ✓); `afterEach(cleanup)` in `test/setup.ts` ergänzt.

## Sprint-6.5 done 2026-03-16

- Domainpack-gesteuerte `generation_contract`-Vorgaben werden jetzt in der Artefakt-Generierung tatsächlich konsumiert; reale Beispiele liegen in `core-v2`, `innovation-v2` und `hr-v2` vor.
- `POST /artifacts/{id}/generate` kann je Artefakttyp einen begrenzten Web-Recherche-Schritt ausfuehren, Ergebnisse als Evidence-Bundle in den Prompt einspeisen und bei `private`/`confidential` kontrolliert auf lokale Generierung degradieren.
- Execution Runs und Frontend-Overlay zeigen `research_mode`, Quellenzusammenfassung und strukturierte `source_refs` sichtbar an; fokussierte Backend- und Frontend-Regressionen fuer Sprint 6.5 sind gruen.

## Sprint-7.3 active 2026-03-16

- Bulk-Plan auf `planned_creations` als führende Review- und Confirm-Einheit erweitert: Strukturentscheidungen, Anchor-Entscheidung, Distribution und Reserved-Field-Signale werden jetzt pro Planungseinheit gebündelt.
- Bulk-Apply persistiert einen `apply_trace` im Job-Status mit ausgewählten `planned_creation_ids`, Distribution-Overrides und phasenbezogenen Trace-IDs.
- `BulkModePanel.tsx` reviewt den Import jetzt primär über `planned_creations`, inkl. Budget-Steuerung auf Planungseinheitsebene und UI-Overrides für `text_primary`, `balanced` und `context_primary`.
- Frontend-API-Typen für Bulk-Plan, Bulk-Confirm und Bulk-Job-Status an den Sprint-7.3-Vertrag angepasst; fokussierte UI-Regression in `frontend/src/components/__tests__/BulkModePanel.test.tsx` grün.

## Polish 2026-03-17

- Leere Graphen zeigen jetzt statt einer blanken Canvas ein lokalisiertes Einstiegs-Panel mit zwei klaren Alternativen zum ersten Artefakt: Katalog ueber die +-Card oder Start im Chat, inklusive sichtbarem `OR`/`ODER` und frueh geladener aktiver Domainpacks.
- Die Workbench verlinkt aus diesem Empty State direkt in die gesamte Feature-Liste, damit Nutzer den kompletten Funktionsumfang schneller finden.
- Die neue UI ist mit einem fokussierten Frontend-Test fuer den leeren Graph-Zustand abgesichert.
- Das AskMe-Modal zeigt die aktuelle Frage nicht mehr als farbige Card, sondern als flachen Textblock ohne Rand und Hintergrund.
- Der Inplace-Editor fuer den Graphnamen sitzt in der Workbench wieder exakt auf dem sichtbaren Titel und verwendet keine kleinere, versetzte Input-Box mehr.
- Im leeren Graph fuehrt Variante 1 jetzt nicht mehr direkt zur Artefakt-Erstellung, sondern zuerst in den Root-/Artefakt-Katalog des aktiven Domainpacks.
- Tutorial-Fortschritt merkt sich beobachtete Funktionen jetzt serverseitig; sichtbar werdende Challenges koennen dadurch rueckwirkend als erledigt zaehlen, statt nur im strikt aktiven Einzelschritt-Flow abgeschlossen zu werden.
- Tutorial-Reset ist jetzt sichtbar in den Einstellungen verfuegbar und setzt Fortschritt, XP, Unlocks sowie lokale Welcome-/Hide-Flags zurueck, ohne andere UI-Praeferenzen mitzuloeschen.
- Der Tutorial-Katalog ist an den aktuellen Produktstand angepasst: Einstieg ueber erste Chat-Nachricht statt doppeltem Confirm-Schritt, Lifecycle statt Why fuer Trace-/Restore-Fuehrung und sauber verdrahtetes Oeffnen des Expert-Profils.
- Feature-Doku, Reset-Usecase und Tutorial-UX-Konzept sind auf den aktuellen Tutorial-Flow mit Retro-Completion und lokal gespeichertem Welcome-Zustand nachgezogen.

## Polish 2026-04-03

- `App.tsx` nutzt fuer den produktiven Artefakttyp-Editor jetzt den breiten `ArtifactTypeEditorWorkspace` statt weiter den alten `CompactTypeEditorModal` zu rendern.
- `useNavContext.setLens()` schreibt beim Lens-Wechsel wieder einen rueckkehrbaren Kontext in `origin` und `return_to`, so dass der Command-Palette-Shortcut fuer den letzten Kontext nicht leer bleibt.
- Der fokussierte Backend-Regressionstest fuer Artifact-Type-Drafts seedet v2-Packs wieder kompatibel zum bestehenden `If-Match`-Contract des Admin-Datei-Endpoints.
- Artifact-Type-Drafts behandeln unbekannte Domainpack-Slugs wieder als sauberen 404-Fall statt einen `FileNotFoundError` bis in den Request durchzureichen.
- Die Wave-K-Roadmap fuehrt CLAUDIFY-3 bis -5 jetzt mit dem verifizierten Stand; CLAUDIFY-4 ist dabei bewusst wieder als `active` markiert, solange offene Exit-Kriterien bestehen.

## Sprint-5.11 done 2026-03-15

SPRINT-5.11 (Domainpacks v2) vollständig abgeschlossen. Alle 10 Tickets erledigt:

- **TKT-448** Domainpack v2 Zielmodell und Single-File-Contract dokumentiert
- **TKT-449** Runtime-Loader, Validator, Archiv-Service (`archive_pack()`), `POST /admin/domainpacks/{slug}/archive`
- **TKT-450** Core + Innovation auf v2 Single-File-Struktur migriert
- **TKT-451** HR Domainpack v2 neu erstellt
- **TKT-452** Autorenpack v2 neu erstellt
- **TKT-453** Legal Counsel DE v2 neu erstellt
- **TKT-454** AskMe v2 Typed Context: `_build_typed_context_extra`, `_collect_local/global_typed_context`, `rephrase_question` mit domainpack-Stil
- **TKT-455** Kompakter Artefakttyp-Editor: `CompactTypeEditorModal.tsx` (Superadmin-only, fields: purpose/when_to_use/required_companions/quality_checklist/askme_focus_questions), Gear-Button in `ArtifactCard`, verdrahtet in `App.tsx`
- **TKT-456** Guided Graph Bootstrap: `suggest_companion_tree()` + `GET /domainpacks/{slug}/bootstrap-suggestions`, 16 Tests

## Polish 2026-03-15

- Bulk Mode Review auf einen einzigen Struktur-Dialog konsolidiert: `BulkModePanel.tsx` zeigt jetzt Kennzahlen, Strukturkarten und einen Groeber/Feiner-Regler statt mehrerer Zwischendialoge.
- Breakdown-Contract und Sprint-/Ticket-Doku fuer `SPRINT-BULK-3` auf das neue Review-Zielbild abgeglichen; neue UI-Regressionspruefung in `frontend/src/components/__tests__/BulkModePanel.test.tsx` ergaenzt.
- Bulk Mode wird produktseitig nicht ueber einen neuen Primaer-Button eingefuehrt; lange Chat-Eingaben bleiben der vorgesehene Auto-Einstieg, `/bulk` und `Ctrl+B` nur als explizite Expertenpfade.
- AskMe persistiert die Abschluss-Zusammenfassung jetzt serverseitig am Session-Artefakt; die UI schreibt keine Summary mehr an das zufaellig gerade geoeffnete Detail-Artefakt.
- AskMe-Kontext wird nicht mehr nur angehaengt: doppelte Fragen und Session-Summaries werden in `context_service.py` gezielt ersetzt, damit der Artefakt-Kontext stabil konsolidiert bleibt.
- AskMe bewertet jetzt beim Planen explizit, welche artefakttyp-spezifischen Fokusfragen und Detailfelder im aktuellen Inhalt schon erkennbar sind und welche noch fehlen; fehlende Punkte werden als vorrangige Interview-Ziele in den Prompt injiziert.
- Preferences erweitern die bestehende Admin-Benutzerverwaltung jetzt auch fuer Superadmins: registrierte Benutzer koennen dort direkt zu Orga-Admins oder Superadmins befoerdert werden; der Backend-Pfad blockiert zugleich eine versehentliche Self-Demotion des aktiven Superadmins.
- All-Features-Modal weiter in Nutzersprache ueberarbeitet: Die Detailansicht ist jetzt kein Satz von Boxen mehr, sondern ein zusammenhaengender Leitfaden pro Feature.
- Pro Feature werden jetzt dieselben Fragen beantwortet: `Was ist das Feature?`, `Was nutzt es und in welcher Situation?`, `Wie nutze ich es in der UI?`, Verbindung zu anderen Features und ein konkreter Benutzer-Tipp.
- Die UI-Nutzung enthaelt jetzt auch einen Shortcut-Hinweis; fuer Bulk Mode ist `Ctrl+B` explizit dokumentiert.
- Der Welcome-Screen enthaelt jetzt zusaetzlich eine knappe Produktbeschreibung und einen direkten Einstieg in die Feature-Map, ohne den Welcome-Flow fuer neue Nutzer zu verlieren.
- Die Feature-Map hat jetzt einen kompakten Einstiegsmodus mit drei kuratierten Kernfeatures; aus dem Welcome-Screen landet man damit schneller im eigentlichen Haupt-Workflow und kann bei Bedarf per Toggle auf alle 18 Features wechseln.
- Die inhaltlichen Feature-Beschreibungen der Feature-Map sind jetzt zunaechst nur in Deutsch und Englisch gepflegt; Englisch ist der Standard und dient fuer andere UI-Sprachen als Fallback.
- **TKT-457** Bulk-Import v2: `_get_bulk_domainpack_context`, `_load_companion_types`, `_create_companion_edges`; `BulkAnalyzeRequest` akzeptiert `domainpack_slug`+`lead_artifact_type`; `BulkModePanel` + `App.tsx` übergeben aktiven Pack-Slug



- All-Features-Modal erweitert: Aus der reinen 18-Karten-Uebersicht wurde eine klickbare Detailansicht pro Feature mit Typischem Nutzungsbild, Subfeatures, Nutzen, Aktivierung und Testhinweisen in `frontend/src/App.tsx`.
- Feature-Beschreibungen in `frontend/src/utils/featureCatalog.ts` gebuendelt; Ruecknavigation, Metaangaben und Bulk-CTA in der Detailansicht ergaenzt.
- Styling und Texte fuer die neue Detailansicht in `frontend/src/styles.css` und `frontend/src/i18n.ts` nachgezogen.
- Karten-Teaser auf Nutzwert und Handlungsbezug umgeschrieben; All-Features-Overview breiter gemacht und Karten-Typografie fuer laengere Beschreibungen angepasst.

## 16) Änderungen/Ergänzungen am Konzept (Checkliste)
- [x] TKT-294/TKT-295 QS-Fix (13.03.2026) — 3 DoD-Lücken geschlossen: „Als Beleg"-Button per Evidence-Vorschlag im Chat (ruft `addArtifactEvidence()` auf); `GET/PATCH /variants/{id}/feature-flags`-Endpoint + Checkbox in Einstellungen → Domainpacks-Tab; leerer `profile_insights`-State mit „User Interview starten"-Button. 8 neue Tests (alle grün). Commit `9711427`.
- [x] Sprint 4.1 TKT-123 Implementierung (07.03.2026) — Organizational Learning Layer v0: `maturity_service.py` (TTFV-Trend, Approval-Rate, Outcome-Rate), `GET /workspaces/{id}/maturity-summary`, `org_hints`-Injektion in `assemble_write_prompt`, `MaturityPanel.tsx`; 13 Tests, EXIT:0 auf `aiboard_qs41`; keine Bugs.
- [x] Sprint 3.6 QS-Pass (07.03.2026) — 25 passed, EXIT:0 auf `aiboard_qs36`; keine Bugs.
- [x] Sprint 3.19 QS-Pass (08.03.2026) — 49 passed, EXIT:0 auf `aiboard_qs319c`; 1 Bug: `conftest.py::_truncate_all_tables` Reconnect-Retry nach BYTEA-Verbindungsabbruch.
- [x] Sprint 3.17 QS-Pass (07.03.2026) — 7 passed, EXIT:0 auf `aiboard_qs317`; 1 Bug: `_create_graph` assert 200→201 in `test_tkt340_registry_enrich.py`.
- [x] Sprint 3.14 QS-Pass (07.03.2026) — 82 passed, EXIT:0 auf `aiboard_qs314`; keine Bugs.
- [x] Sprint 3.13 QS-Pass (07.03.2026) — 21 passed, EXIT:0 auf `aiboard_qs313`; 1 Bug: `_create_graph` assert 200→201 in `test_graphs_reorder_endpoint.py`.
- [x] Sprint 3.12 QS-Pass (07.03.2026) — 26 passed, EXIT:0 auf `aiboard_qs312`; keine Bugs.
- [x] Sprint 3.11 QS-Pass (07.03.2026) — 10 passed, EXIT:0 auf `aiboard_qs311`; keine Bugs.
- [x] Sprint 3.10 QS-Pass (07.03.2026) — 18 passed, EXIT:0 auf `aiboard_qs310`; keine Bugs.
- [x] Sprint 3.9 QS-Pass (07.03.2026) — 56 passed, 2 skipped, EXIT:0 auf `aiboard_qs39`; 18 Bugs behoben: `payload` → `payload_json` (TraceEvent), `check_mutual_exclusive` Signatur, `POST /graphs` Status-Code 201, `create_edge` graceful 422 bei fehlendem `source_node_id`, `trace_id` in `patch_plan_step`, `OperationalModel.title` entfernt aus Tests, `is_full_sheet_write()` Regex-Pattern, `_cell_in_range()` Sheet-Prefix-Strip, `confirmed=False` → 400, `undo_too_old` → 422, `_require_superadmin` Role-Check, Auto-Node-Erstellung in `create_artifact_direct`.
- [x] Sprint 3.8 QS-Pass (07.03.2026) — 60 passed, EXIT:0 auf `aiboard_qs38`; 9 Bugs behoben (Connector Stub-Mode Timing, Token-Refresh Stub-Bypass, ScheduleResponse Feld-Umbenennung, mark_refresh_result optionaler Error-Parameter, db.flush() vor Prune, DB-Performance 100× durch TRUNCATE-Rewrite in conftest.py).
- [x] Abschnitt 6 erweitert: Knowledge Intake (4 Wissensarten) + Ingestion Pipeline + Governance
- [x] Deep Research/Datasets ergänzt: `research_dataset` Artefakt, Evidence/Zitierpflicht, Apply-Flow via `graph_patch`
- [x] Datenmodell ergänzt: `glossary_terms`, `process_guidelines`, `research_runs`, `research_datasets`; Felder in `knowledge_sources`/`knowledge_docs` erweitert
- [x] API ergänzt unter 10.10: Glossary, Guidelines, Research Runs, Datasets (inkl. `apply` + `approve` + `refresh`)
- [x] Domainpacks ergänzt: `source_policies.json`, `dataset_types.json`, `glossary_policy.json` + normative Checks via `artifact_quality_requirements/*`
- [x] Ref-Standard erweitert (`source`, `guideline`, `glossary_term`, `research_run`, `dataset`) + Evidence erlaubt `quote_snippet`/`retrieved_at`
- [x] Roadmap Phase 1–3 ergänzt: on-demand Research v0 → Scheduled Refresh/Scoring → Continuous Feeds
- [x] §8 MCP-Integration spezifiziert (03.03.2026): `experts.yaml`-Schema, Delegationsfluss, Fallback-Semantik, Roadmap-Zuweisung Phase 3 / TKT-148 ergänzt; bisheriger 4-Zeilen-Stub zu vollständiger Festlegung ausgebaut.
- [x] konzept-domainpacks.md Runtime-Layout ergänzt (03.03.2026): `experts.yaml` als optionale Phase-3-Laufzeit-Datei im Domainpack-Verzeichnis eingetragen.
- [x] `experts.yaml` für `enterprise-core-2026` erstellt (03.03.2026): `researcher-perplexity` (Perplexity Sonar, SSE, bearer), `researcher-tavily` (Tavily Search+Extract, api_key), `enterprise-search-glean` (Glean, tenant-templated bearer); vollständiges Schema inkl. `intent_tags`, `confidence_threshold`, `timeout_ms`, `fallback_hint`; TKT-148 DoD ☑ Schritt 1.
- [x] Sprint 3.3 Kernimplementierung (05.03.2026): `MCPClient` (`discover_tools`, `call_tool`, Timeout/Auth-Fehler-Klassen); `DomainpackExpertRegistry.get_expert_for_intent()` (Intent-Overlap-Scoring, Confidence-Threshold-Check, URL-Substitution); `chat.py` TKT-057-Stub durch echten MCP-Call ersetzt (inkl. `expert_mcp_call`/`degraded_delegation`/`expert_delegated` TraceEvents mit `variant_id`); Frontend Expert-Badge (`chat-msg__expert-badge` in Chat-Transcript); Frontend Tenant-Admin MCP-Experts Tab (Settings → MCP-Experts, tenant_admin only); 10 neue Backend-Tests grün; TypeScript-Build sauber.
- [x] Sprint 3.4 — Pilot: Indirect Presentation MCP (05.03.2026, alle 5 Tickets): Alembic-Migration `20260305_0002` (`artifact_format VARCHAR(50)`, `artifact_mode VARCHAR(50)` auf `artifacts`); `Artifact`-Modell erweitert; `get_graph_view` liefert `artifact_format`/`artifact_mode` im `artifact_map`; `GET`/`PATCH /users/me/mcp-providers` (Provider-Settings `plusai`/`2slides` in `profile_json`); `presentation_envelope.py` — Context Envelope Builder nach §14.3 (Kontext-Verdichtung, `artifact://`-Source-Refs, Top-N-Nodes nach Confidence); `presentation_provider.py` — `PlusAIAdapter`/`TwoSlidesAdapter` mit Primary→Secondary-Fallback + Stub-Modus ohne Env-Konfiguration; `POST /artifacts/{id}/generate-presentation` (201) erzeugt neues Draft-Artefakt (`status=proposed`, `mode=indirect`, `format=presentation`) + TraceEvent `presentation_draft_generated`; Frontend: „📊 Präsentation erzeugen"-Button im Artefakt-Overlay, `indirect`-Badge, Präsentations-Generator-Modal, Präsentations-Provider-Tab in Settings; TypeScript-Build sauber; 20 Contract-Tests grün.
- [x] Sprint RAG-Q — Quality Gate & Observability (05.03.2026, alle 8 Tickets TKT-270–277): `tests/data/rag_golden_set_v1.json` (50 Items); `rag_quality.py` mit `evaluate_golden_set()` (Recall@5/MRR/Row-Preservation), `retrieve_hybrid_ids()` (pg_trgm-Proxy + RRF + MMR), `reciprocal_rank_fusion()`, `mmr_rerank()`, `source_tag()` (`[SRC:type:id]`-Token); `source_tag()` in `prompt_assembler.py` für alle 4 Kontext-Attachmentpunkte (artifact_body, artifact_context, neighbor_body, neighbor_context); `rag_queue.py` mit idempotenten Enqueues, Retry/Dead-Letter-Lifecycle, Soft/Hard-Cost-Cap-Enforcement pro Tenant; `GET /ops/rag-metrics` (Queue-Tiefe, Cost-Window, Retrieval-Hitrate, P50/P95-Latenz); CI-Gate-Test (Recall@5 ≥ 0.80) grün → RAG-2 freigegeben; 43 Tests in 4 Dateien grün; Test-Infrastruktur: `conftest.py` Post-Yield-Truncation + PL/pgSQL-DO-Block mit Exception-Handling für robuste Test-Isolation.
- [x] Sprint RAG-2 — pgvector + Embedding-Basis (05.03.2026, alle 10 Tickets TKT-220–229): Alembic-Migration `20260305_0003` mit SAVEPOINT-gesichertem `CREATE EXTENSION IF NOT EXISTS vector`; `artifact_chunk_embeddings`-Tabelle (chunk_text, chunk_type, embedding_json TEXT, char_start/end, UniqueConstraint artifact_id+source_field+chunk_idx); `embedding_status` / `embedding_error` auf `artifacts`; `ArtifactChunkEmbedding`-Modell; `embedding_service.py` — `count_tokens()` (tiktoken cl100k_base + len//4-Fallback), `_extract_table_blocks()` (Markdown-Tabellen-Span-Erkennung), `chunk_text_for_embedding()` (tabellen-atomares Sliding-Window), `embed_text()` (OpenRouter /v1/embeddings, None bei fehlendem API-Key), `compress_to_summary()`, `embed_artifact()` (pending→running→done/failed Lifecycle, Body vom Node geholt), `schedule_embed_artifact()` (BackgroundTask-Einstiegspunkt), `retrieve_summary_tier()` + `retrieve_chunks_tier()` (Cosinus-Retrieval, 2-Tier), `retrieve_hybrid()`; BackgroundTask-Trigger in `PATCH /nodes/{id}` und `PATCH /artifacts/{id}/context`; Prompt-Assembler RAG-Integration (Artefakte ≥ 6 000 Zeichen mit `embedding_status='done'` nutzen `retrieve_chunks_tier` statt direktem Body-Einschluss); `GET /ops/embedding-status` (pending/running/done/failed/total/artifacts_with_chunks, artifact_id-Filter); 51 Contract-Tests in `tests/test_rag2.py` grün.
- [x] Sprint RAG-3 — Datei-Upload für Artefakt-Kontext (06.03.2026, alle 12 Tickets TKT-230–241): `ArtifactFile`-Model + Alembic-Migration `20260305_0005_rag3_artifact_files.py` (`artifact_files`-Tabelle mit LargeBinary-Speicherung); `POST /artifacts/{id}/files` (MIME-Validierung, 20 MB Guard, BackgroundTask-Extraktion + Embedding); `extraction_service.py` — `extract_pdf()` (pdfminer + pypdf-Fallback), `extract_docx()`, `extract_csv()` (→ Markdown-Tabelle), `extract_file_bytes()` als Dispatch; `embed_artifact_file()` (queued→running→done/failed Lifecycle, `source_field="file:{id}"`); `_collect_artifact_file_context()` in `prompt_assembler.py` (semantisches Retrieval, 4 000 Zeichen im Write-Prompt, 2 000 im Answer-Prompt, `files_injected`-Flag); `GET /artifacts/{id}/files`, `DELETE /artifacts/{id}/files/{fid}`; Frontend: `ArtifactFileItem`, `uploadArtifactFile/listArtifactFiles/deleteArtifactFile` in `api.ts`; `tabFiles`-Key in `i18n.ts` (5 Sprachen); Dateien-Tab im Artefakt-Overlay in `App.tsx`; 49 Contract-Tests in `tests/test_rag3.py` grün (EXIT:0).
- [x] Sprint 3.10 — Sharing: UUID-Permalinks + React Router + URL-Sync (06.03.2026, TKT-314): `models.py` — `Graph.public_id` + `Artifact.public_id` (String(36), UNIQUE, NOT NULL, default uuid4); Alembic-Migration `20260306_0001_add_public_id_artifacts_graphs` (gen_random_uuid()-Backfill, applied HEAD); `app/routes/public_links.py` — `GET /a/{public_id}` (ArtifactPublicView), `GET /g/{public_id}` (GraphPublicView), auth required, 404 bei fremdem Tenant; `workspaces.py` — `public_id` in Graph-Listenrückgabe; Frontend: `react-router-dom@6` installiert; `src/router.tsx` — `createBrowserRouter` mit Routen `/g/:id`, `/a/:id`, Catch-All; `src/main.tsx` BrowserRouter-Wrapper; `src/App.tsx` — `useNavigate`/`useLocation`, URL-Push-Effect (Graph → `/g/{uuid}`), URL-Read-Effect (Mount → Graph aus URL aktivieren), `handleActivateGraphLatestRef`; `nginx.conf` — `try_files $uri $uri/ /index.html`; `Dockerfile` — node-Build + nginx-multi-stage; 15 Contract-Tests in `tests/test_public_links.py` grün (EXIT:0); TypeScript-Build fehlerfrei.
- [x] Sprint RAG-4 — Auto-Split + Split-Signaling (06.03.2026, TKT-250–256): `split_service.py` — `AUTO_SPLIT_DEFAULT_THRESHOLD=8000`, `get_auto_split_threshold(tenant)`, `get_split_signal_preference(tenant)`, `split_oversized()`, `suggest_split_sections()` (LLM + heuristischer Fallback via Heading-Erkennung / Drittelteilung); `auto_split.py` — `POST /artifacts/{id}/suggest-split`, `GET/PATCH /tenants/{id}/settings/split`; `graphs.py` — `child_of`-Kanten nach `split-apply` (TKT-252), `split_signal`-Feld in `GET /artifacts/{id}` (TKT-254); `prompt_assembler.py` — Signal-2 `AUTO-SPLIT-HINWEIS`-Block + `context_selection["split_hint_injected"]` (TKT-255); Frontend: `suggestSplit/getSplitSettings/patchSplitSettings` in `api.ts`; `split.*`-Keys in `i18n.ts` (5 Sprachen); Signal-1-Banner + Split-Preview-Modal in `App.tsx`; 34 Contract-Tests in `tests/test_rag4.py` grün (EXIT:0); TypeScript-Build fehlerfrei (2865 Module).
- [x] Sprint 3.2 — Bootstrap + Smart Paste + Research Datasets (05.03.2026, TKT-137 + TKT-290 + TKT-122): `TKT-137` `POST /graphs/{id}/bootstrap-from-document` — chunk_markdown-basiertes Onboarding (N Nodes + Artifacts in einer Transaktion, undo via TracePatch); `TKT-290` `GET /graphs/{id}/artifacts/{id}/decompose-preview` (Chunk-Preview für ein Artefakt) + `POST /graphs/{id}/artifacts/batch-from-decomposition` (atomares Split in Kind-Artefakte, Quell-Body auf Summary-Stub gesetzt, undo via TracePatch); `TKT-122` Research Datasets — CRUD (`POST/GET /workspaces/{id}/research-datasets`, `GET/PATCH/DELETE /research-datasets/{id}`, `POST /research-datasets/{id}/refresh`, `GET /research-datasets/{id}/refreshes`), Diff-Tracking (chars_added/removed, significant_change ≥ 200 Zeichen, alert_triggered), Tenant-Isolation; Alembic-Migration `20260305_0004` (`research_datasets` + `research_dataset_refreshes`); neue Modelle `ResearchDataset` + `ResearchDatasetRefresh`; `app/routes/research.py` neu; 25 Contract-Tests in `tests/test_sprint32.py` grün (Exit 0).
- [x] Roadmap ergänzt: neue Phase 1a „UX-Stabilisierung aus QS" zwischen Phase 1 und Phase 2
- [x] Akzeptanzkriterien ergänzt: Research Run tracebar, Dataset unapproved→approved, Evidence-Refs, Isolation, Kontextgewichtung
- [x] §4.5 Artefakt-Kontextmenü ergänzt: Hauptmenü + Mehr… + Typ-spezifische Erweiterungen + Kanten-Menü
- [x] UI-Festlegungen ergänzt (§4.7.13): Artefakt-Overlay, Daymode-first, Edge-Lesbarkeit, Drag-&-Drop-Performance
- [x] §9 Status-Enums normiert: `artifacts.status`, `research_runs.status`, `glossary_terms.status`, `knowledge_sources.type/quality_tier/status`
- [x] §9 Soft-Delete-Konvention + `updated_at`-Konvention + Tenant/Variant-FK-Klarstellung
- [x] §9 TTFV-Felder in `users`: `first_login_at`, `first_value_at`, `ttfv_ms`
- [x] §9 `invites.variant_id` ergänzt
- [x] §9 `artifacts.updated_at`, `deleted_at` + `research_runs.progress_pct`, `current_step` ergänzt
- [x] §7.2.1 JWT-Lifetimes expliziert (access 15 min / refresh 7 d, rotating Single-Use)
- [x] §7.3 pgvector HNSW-Index-Empfehlung + VECTOR(1536)-Dimension
- [x] §10 API Conventions-Block: Versionierung, Cursor-Pagination, Fehler-Kontrakt (400–503), Idempotency-Key, Security-Header
- [x] §10.0 Seeding-Mechanismus: `starter_graph.json` im Domainpack, Mindestinhalt, transaktionale Ausführung
- [x] §10.2 Nodes/Edges: `GET` + `DELETE` (Soft-Delete + undo_token) ergänzt
- [x] §10.4.2 Artifacts CRUD: vollständige Endpoints inkl. `GET`, `DELETE`, Export-Job
- [x] §10.10.1 `DELETE /glossary/{term_id}` ergänzt
- [x] §10.11 umbenannt zu „Knowledge Items & Learning"; Artefakt-Endpoints nach §10.4.2 verschoben; `PATCH`/`DELETE` Knowledge Items ergänzt
- [x] §10.12 Heading korrigiert: „Views, Traces & Budget"
- [x] §2.3 ergänzt: feineres Rollenmodell (member/workspace_admin/approver/integration_admin) als Capability-Bundles
- [x] §4.8 ergänzt: Artifact Registry Views (Filter, Bulk-Aktionen, Graph/Registry Toggle)
- [x] §5.4 ergänzt: Security, Compliance & Data Governance (`data_region`, `data_residency_enforced`, `legal_hold`, `dpa_version`, Data Classification)
- [x] §9.2 ergänzt: zusätzliche Tabellen `artifact_tags`, `evidence_items`, `artifact_evidence`, `edge_evidence` (normalisiertes Evidence-Modell)
- [x] §10 ergänzt: Registry-Endpoint und Legal-Export-Endpunkte für Tenant Admin
- [x] §11.5 ergänzt: Eval/Quality Gates, Threat Model, Step-level Cost Control
- [x] §17 neu: Systematische Lücken & Lückenschluss (Stand 28. Feb 2026)
  - §17.1.1 Data Residency / Subprozessoren / DPA: `data_region`-Tenant-Setting, Subprocessor-Liste als Non-Product-Deliverable, „No training on customer data"-Policy
  - §17.1.2 Data Classification (4 Stufen: public/internal/confidential/restricted) + PromptAssembler-Guard + Audit `data_classes_present` in Trace-Events
  - §17.1.3 Legal Hold: `legal_hold`-Flag in `tenants.settings_json` → Purge-Jobs blockiert; Tenant-Export-Endpoint für E-Discovery
  - §17.2.1 Soft Lock für Vollansicht + `artifact_locks`-Tabelle + Merge-Policy (LWW + Diff-Warnung); Node-Position: Last-Move-Wins; OT/CRDT Phase 4
  - §17.2.2 Rollenmodell-Erweiterung: `workspace_admin`, `approver`, `integration_admin` + `workspace_roles`-Tabelle; Capabilities-Modell empfohlen
  - §17.3.1 „Why?"-Button im Sidepanel → 3-Stufen-Erklärung (Kurz / Quellen / Debug); Debug nur bei Tenant-Policy sichtbar
  - §17.3.2 Degradations-Modus: Safe Mode bei Model-Ausfall; Schema-Fail → proposed einfrieren statt verwerfen; Connector-Fehler → Status `error` + non-blocking Warning; Retry-UX
  - §17.3.3 Artifact Registry View: alternative Listenansicht pro Typ mit Filter/Approve/Export; Graph = kognitiver Workspace, Registry = operationaler Zugriff
  - §17.4.1 Tags als First-Class: `artifact_tags`-Tabelle + Such-Boost + PromptAssembler-Signal + Tag-Katalog
  - §17.4.2 Evidence-Normalform: `evidence_items`-Tabelle (source_ref, snippet, locator, hash) + `artifact_evidence` + `edge_evidence`; Dedupe via content_hash
  - §17.4.3 Domainpack-Versionierung: `domainpack_version` pro Variant + Graph-Snapshot; Best-Effort-Map-Migration; keine automatisch destruktive Migration; Migrations-Tooling Phase 3
  - §17.5.1 Eval-Schicht: Offline Contract Test Suite (Parsing Rate, Hallucination Check, Latency) + Sampling-Eval 1–2 % in Prod + Quality Dashboard
  - §17.5.2 Prompt-Injection Threat Model: Unsafe Signals + Restricted Context Mode + Tool-Allowlist pro Tenant/Artefakt-Typ
  - §17.5.3 Step-Level Budgets: `max_credits_per_run`, `max_credits_per_step`, `max_parallel_experts`; Cost-Preview-UX bei Schwellenwert-Überschreitung
  - §17.6.1 Tenant Export (Pilot-ready): JSON + Attachments-Manifest; Backup-Policy ab Go-Live (täglich, 7 Tage); Restore-Prozedur dokumentiert
  - §17.6.2 SLOs pro Kernaktion: p95-Zielwerte + Timeouts + Fallbacks für Chat, Graph-View, Search, Research-Start, Login
  - §17.7.1 Semantische Klärung `confirmed`: kein Persistenz-Commit, sondern Promote-to-Attention; Nutzersprache „Vorgeschlagen / Akzeptiert / Freigegeben"
  - §17.7.2 Klare Rollentrennung Graph (kognitiver Workspace) vs. Registry Views (operationaler Zugriff)
  - §17.8 Roadmap-Ergänzungen Phase 1–4 aus allen Lücken-Festlegungen
- [x] §11 PromptAssembler: Glossary, Guidelines, Research Datasets als Kontext-Inputs mit Priorisierungsregel
- [x] §11 Interpretation Layer: Operational Model Contract, Normative Definitionen, Ref-Standard, Lifecycle & Revisioning, Evidence-Standard
- [x] §14 Phase 3 Upload-Rollout-Klarstellung (Phase 1 = minimal, Phase 3 = Vollausbau mit Vektor-Index)
- [x] §3.2 Node-Typen: `trend`, `requirement`, `best_practice` als Deep-Research-Typen ergänzt
- [x] §3.3 `research_dataset` in MVP-Artefaktkatalog aufgenommen
- [x] §3.3 Chat-Kommandos: normative Mindestliste MVP
- [x] §4.1 Realtime-Update-Mechanismus: Polling (Default) + WebSocket (opt-in Feature-Flag)
- [x] §5.3 Domainpack-Naming final: `enterprise-core-2026` als einheitlicher Default-Name (alle Vorkommen)
- [x] Use-Case-Coverage-Prüfung aktualisiert: UCs UC-001–UC-180 normativ abgeglichen; Export-/E-Discovery-, Registry-, Evidence-Integritäts- und Tool-Governance-Details präzisiert.
- [x] Interactive Prompt Cards konzeptionell ergänzt: UX-Regeln (§4.4), API-Contract (§10.4.3), Orchestrierungsregel (§11.0), Roadmap/AC-Updates (§14/§15/§17.8).
- [x] Freigabe-Gate verankert: `docs/interactive-prompts-freigabe-checkliste.md` als verbindliche Go/No-Go Vorlage vor Implementierung (Referenz in §17.9).
- [x] QS-Feedback integriert (Feb 2026):
  - §4.2 Status-UX-Vereinfachung: 3 UI-Ebenen (Vorschlag/Bestätigt/Freigegeben); quality_status nur in Detailansicht
  - §4.2 Ersthinweis Blau/Grau: einmaliger Tooltip
  - §4.3 Zoom-Ersthinweis: einmaliger Tooltip bei erstem Zoom-Wechsel
  - §4.6 Progressive Onboarding: 5-stufiges progressives UI-Modell
  - §4.7 Graph Design-Prinzipien & Visuelle Semantik: 8 normative Prinzipien (P1–P8), Cluster als First-Class UX-Element (Halo + Label), visuelle Statuslogik (Tabelle), Fokusführung/Spotlight/Vignette, Hover-Preview, Path Highlighting, Farbsemantik (6 Themenräume), Edge-Semantik (Tabelle), Motion-Semantik (Tabelle + `prefers-reduced-motion`), Layout-Stabilität, Kontext-Layer, Micro-Legend, Graph Growth Awareness Toast, verbotene Muster (Tabelle), Implementierungs-Priorisierung (MVP/Phase 1/Phase 2/Demo)
  - §6.3.1 Knowledge Precedence & Konfliktlösung: Standard-Prioritätsreihenfolge + Konflikterkennung + Vertrauenssignale
  - §6.4 Research-Progress-UX: progress_pct, current_step, Quellenanzahl live, Abbruch-Button
  - §6.5.1 Decision Outcome Review (Phase 2): Outcome-Erfassung, Lessons Learned, Expert Score Update
  - §6.5.2 Organizational Learning Layer (Phase 4): Muster-Erkennung, Cross-Team Best Practices, Maturity Dashboard
  - §11.3 Expert-Anzeigeformat: kompakt Default (Name + Rolle), Details expandierbar
  - §12.1 Domainpack Bootstrapping: Generic Default, Industry Templates, AI-assisted Creation, Manual
  - §14 Phase 4: Organizational Learning Layer + Decision Outcome Review in Roadmap verankert
  - API: POST /research/runs/{id}/cancel ergänzt
- [x] Finales QS-Micro-Fixing (Feb 2026):
  - §5.3 + §12.1 Domainpack-Name finalisiert: `enterprise-core-2026` (einheitlich, alle Vorkommen)
  - §7.2.1 Refresh-Token-Revocation ergänzt: Invalidierung bei Logout/Passwort-Änderung/Security-Event (DB-Flag `revoked_at` oder Redis-Liste)
  - §7.3 Embedding-Dimension pro Variant: `variants.settings_json.embedding_dimension` (Default 1536), Ingest-Validierung
  - §4.5 Kanten-Kontextmenü: von Freitext auf normative Tabelle (4 Einträge: Typ ändern, Gewicht, Evidence, Löschen)
- [x] §14 Implementierungs-Roadmap vollständig überarbeitet (Feb 2026, Codebase-basiert):
  - Ist-Stand-Analyse: ~75 % Phase 0 implementiert; detaillierter ✅/🔧/⬜-Status pro Punkt
  - Bereits implementiert dokumentiert: docker-compose, Auth (E-Mail/PW), OIDC-Stub, RBAC, Trial-Provisioning, Graph CRUD, Chat+GraphPatch+Undo, Observability, LLM-Service, Frontend Basis
  - Phase-0-Restliste (🔧): Argon2id, FE-Stack (TanStack+Zustand+Tailwind/shadcn), DB-Schema-Ergänzungen (position_x/y, deleted_at, updated_at, quality_status, TTFV-Felder, settings_json), Redis, GET /graphs/{id}/view, Proposed-Nodes Frontend-Render
  - Entscheidungen eingearbeitet: Argon2id Phase 0; FE-Stack Phase 0; Refresh-Tokens Phase 1; Edges-DB Phase 1
  - Phase 1: Auth-Hardening (refresh_tokens-Tabelle + /auth/refresh + /auth/logout), Edges-DB-Tabelle, vollständige UX-Magic-Moment-Liste (Cluster-Halo, Hover-Preview, Motion, Spotlight, Kontextmenü, Progressive Onboarding 1–3), Interpretation Layer v0, Knowledge Intake v0
  - Phase 2: vollständige Edge-Semantik, Themen-Farbsystem, Path Highlighting, Micro-Legend, Layout-Persistenz, Decision Outcome Review, Research Datasets
  - Phase 3: pgvector Aktivierung, Chunking, Connectors (Drive/Gmail/Sheets/Slides)
  - Phase 4: SSO-Hardening, Domainpacks UI, Realtime Collaboration, SaaS Hardening, Org Learning
- [x] Dokumentationsabgleich (1. März 2026): Roadmap-/Backlog-Status auf Ist-Stand synchronisiert (`Sprint 2.3` und `Sprint 2.4` als abgeschlossen markiert).
- [x] TKT-095-Interpretation präzisiert: kein Sidebar-Rollout; gültiger Stand ist Workbench-HUD ohne Sidebar mit Workspace-Dropdown und Profil/Settings im HUD.

---

# Coding-AI Handoff (direkt verwendbar)

## Auftrag
Implementiere eine MVP „AI Workbench“ (Chat + Graph), die Chat-Ergebnisse automatisch in einen universellen Graphen + Artefakte strukturiert, inkl. Zukunftsstruktur (grau) und bestätigter Struktur (blau). Multi-Tenant/Variant logisch getrennt in einer DB.

## Deliverables
- Frontend: React TS + React Flow, Chat Pane, Graph Pane, blau/grau States, Undo/Redo
- Backend: FastAPI oder NestJS, Postgres Schema, REST Endpoints
- AI Layer: Interpretation Layer (Operational Model inkl. Intent) + PromptAssembler + StructureExtractor (Schema-strict JSON)
- Domainpacks: JSON configs + Prompt Templates
- Artifact-Experts: Trigger über Chat + AI-Vorschlag, Bestätigung per Klick/Chat, parametrisierbare Artefakte, Evergreen Single-Instance Experts

## Nicht-Ziele im MVP
- Vollständige Connector-Suite (nur Stub/Upload)
- Perfekte Realtime-Kollaboration
- Umfangreiche Governance UI (nur Trace-ID + Logs im Hintergrund)

## Letzte Festlegung
1) KPI-Instrumentierung (Festlegung A): TTFV startet beim ersten Login.

---

## 17) Ergänzungen & Lückenschluss (Stand 28. Feb 2026)

> Dieser Abschnitt dokumentiert systematisch identifizierte Lücken im Konzept und die zugehörigen Festlegungen. Unterschieden wird zwischen sofort umsetzungsrelevanten Festlegungen (MVP-light) und späteren Phasen.

---

### 17.1 Sicherheits- & Compliance-Lücken (Enterprise-kritisch)

#### 17.1.1 Data Residency / Region / Subprozessoren

**Lücke:** Das Betriebsmodell (Managed SaaS) ist definiert, aber nicht: Region-Handling, Datenresidenz, EU/US-Split, Subprozessoren (insbesondere OpenRouter als LLM-Proxy), SCC/DPA-Verpflichtungen.

**Festlegungen (MVP-light, aber schriftlich):**

- **Tenant-Setting `data_region`:** Jeder Tenant trägt ein Feld `data_region = eu | us` in `tenants.settings_json`. Auch wenn initial nur eine Region betrieben wird, ist dieses Feld als vertragliches Commitment (`Contract`) zu behandeln: es steuert später Routing, Backups und Datenresidenz.
- **Subprocessor-Liste + DPA/SCC-Plan:** Wird als Nicht-Produkt-Deliverable geführt (kein Feature, aber Pflicht vor Enterprise-Go-Live). Mindestinhalt: OpenRouter, Hosting-Provider, pgvector-Hosting, Backup-Infrastruktur.
- **„No training on customer data" Policy:** Explizit schriftlich — sowohl für das eigene System als auch für alle eingebundenen Model-Provider (OpenRouter-Vertrag, Provider Terms). Diese Policy muss im Customer-DPA referenzierbar sein.

Datenmodell-Ergänzung:
- `tenants.settings_json` erhält `data_region` (String Enum `eu|us`, Default `eu`).

---

#### 17.1.2 Secrets/PII Governance im PromptAssembler

**Lücke:** Redaction und Injection-Checks sind erwähnt, aber nicht: welche Daten konkret redigiert werden, wie Daten klassifiziert werden und was grundsätzlich nie an ein LLM geleitet werden darf.

**Festlegungen:**

**Data Classification (minimal, 4 Stufen):**

| Klasse | Bedeutung | LLM-Nutzung |
|---|---|---|
| `public` | Öffentlich verfügbar | erlaubt |
| `internal` | Intern, kein personenbezogener Inhalt | erlaubt |
| `confidential` | Geschäftskritisch, personenbezogen möglich | nur mit expliziter Tenant-Policy (`allow_confidential_to_llm = true`) |
| `restricted` | Hochsensibel (PII, Geheimnisse, regulatorisch) | **niemals** an LLM; nur lokale Verarbeitung |

- **Policy:** `restricted`-Daten werden niemals an externe LLMs gesendet; ausschließlich lokale, tenant-kontrollierte Verarbeitung.
- **`confidential`-Daten:** fließen nur in LLM-Kontext, wenn der Tenant die Policy `allow_confidential_to_llm = true` explizit gesetzt hat.
- **Audit — Data Classification Trace:** Jedes Trace-Event, das Daten in einen LLM-Run einbringt, enthält ein Feld `data_classes_present` (Array der Klassen, die in diesem Run vorhanden waren). Das ermöglicht Compliance-Audits der Art: „Welche Datenklassen wurden in Run X eingebracht?"
- **Datenmodell-Ergänzung:** `knowledge_sources.data_classification` (Enum `public|internal|confidential|restricted`, Default `internal`); propagiert zu `knowledge_docs` und `embedding_chunks`.
- **PromptAssembler-Ergänzung:** Vor jedem Prompt-Bau wird `data_classification` aller einzubringenden Chunks/Artefakte geprüft. `restricted`-Chunks werden immer herausgefiltert; `confidential`-Chunks nur bei aktiver Policy eingebracht.

---

#### 17.1.3 E-Discovery / Legal Hold

**Lücke:** Retention ist definiert (Default 30 Tage), aber Enterprise-Kunden benötigen häufig Legal Hold: Daten dürfen trotz abgelaufener Retention **nicht** gelöscht werden (z. B. für laufende Verfahren).

**Festlegungen:**

- **Tenant-Flag `legal_hold`:** `tenants.settings_json.legal_hold = true` blockiert alle Purge-Jobs für diesen Tenant vollständig.
- **Purge-Job-Guard:** Jeder Purge-Job (Soft-Delete → Hard-Delete) prüft zu Beginn das `legal_hold`-Flag; bei `true` Abbruch mit Protokollierung.
- **Export/Audit-Sicht:** `tenant_admin` erhält einen dedizierten Export-Endpoint für alle Daten eines Workspaces oder Graphen (JSON + Attachments-Manifest). Dies unterstützt E-Discovery-Anforderungen.
- **API-Ergänzung:** `POST /tenants/{tenant_id}/admin/export` (erzeugt Export-Job); `GET /tenants/{tenant_id}/admin/export/{job_id}` (Status + Download).
- **Datenmodell-Ergänzung:** `tenants.settings_json.legal_hold` (Boolean, Default `false`).

---

### 17.2 Kollaboration & Ownership

#### 17.2.1 Concurrency / Edit-Locking / Merge

**Lücke:** LWW (Last-Write-Wins) auf Feld-Ebene ist als Konfliktstrategie benannt. Nicht definiert: UX-Verhalten bei gleichzeitiger Bearbeitung — insbesondere bei der Vollansicht eines Artefakts und bei Node-Positionierungen.

**Festlegungen:**

- **Soft Lock für Vollansicht:** Wenn ein Nutzer die Vollansicht eines Artefakts öffnet, wird ein „Soft Lock" gesetzt: andere Nutzer sehen einen Hinweis „[Name] bearbeitet gerade dieses Artefakt." Der Lock verhindert nicht das Öffnen, aber erzeugt visuelle Warnung.
  - Soft Lock Timeout: nach 5 Minuten Inaktivität automatisch freigegeben.
  - Lock-Datenmodell: `artifact_locks(id, artifact_id, user_id, locked_at, expires_at)` (leichtgewichtig, kein Token, nur Display).
- **Merge-Policy für Textfelder:**
  - MVP: Last-Write-Wins + Diff-Warnung im Toast: „Deine Änderung überschreibt eine neuere Version — [Details anzeigen]."
  - Phase 2+: OT/CRDT für kollaborative Textfelder (vorvorbereitet, aber nicht im MVP).
- **Node-Position bei Kollision:** „Last-Move-Wins" — wer zuletzt eine Node bewegt, setzt die Position. Kollisionen werden als `conflict`-Event in `trace_events` mit `event_type = node_position_conflict` protokolliert.
- **Festlegung Roadmap:** Soft Lock + Diff-Warnung sind Phase-1-Bestandteil; echte OT/CRDT-Textbearbeitung ist Phase 4.

## Polish 2026-03-16

- Chat-Eingaben haben keine konfigurierbare Laengenbegrenzung mehr; die tote Preference, der zugehoerige LocalStorage-State und die ungenutzten UI-Texte wurden entfernt.
- Die generische Template-Karte im Guided-Creation-Picker startet bewusst kein AskMe mehr, auch wenn der globale AskMe-Startschalter aktiv ist.
- Der Bulk-Import beendet sich nach erfolgreichem Lauf direkt und zeigt keinen separaten Abschlussscreen mehr.
- MCP-Review-Fallbacks ohne Expert greifen jetzt auf den realen Artefaktinhalt ueber Node/Praesentation zu statt auf nicht existierende ORM-Felder; ein gezielter Backend-Regressionstest deckt den Pfad ab.
- Der Registry-Decision-Backlog zieht drift-basierte Text/Context-Entscheidungen jetzt konsistent mit dem Overlay aus denselben Signalen.
- Ein versehentlich in einen Interaction-Request gerutschtes `decision_backlog`-Option-Fragment wurde aus `App.tsx` entfernt und korrekt an der Registry-Queue wiederhergestellt; der Frontend-Build ist wieder gruen.

---

#### 17.2.2 Rollenmodell-Erweiterung

**Lücke:** MVP definiert nur `tenant_admin` und `member`. Budgets, Freigabe-Gates (Approve), Connector-Tokens und Workspace-Settings erfordern jedoch feingranularere Berechtigungen, die mit nur zwei Rollen kollidieren.

**Festlegungen (MVP minimal, aber klar getrennt):**

| Rolle | Scope | Berechtigung |
|---|---|---|
| `member` | Workspace | Standard-Nutzung: Chat, Artefakte lesen/erstellen, eigene Traces |
| `workspace_admin` | Workspace | Mitglieder verwalten, Workspace-Settings, Domainpack im Workspace aktivieren/konfigurieren |
| `approver` | Workspace | Darf Freigabe-Gates setzen und `approve`/`reject` auf fremden Artefakten ausführen |
| `integration_admin` | Tenant/Variant | Connector-Tokens verwalten, OAuth-Scopes konfigurieren |
| `tenant_admin` | Tenant | Alle obigen + Tenant-Provisioning, DPA/Settings, Legal Hold, Billing |

- **Technische Umsetzung:** Kann als RBAC-Rollen **oder** als „capabilities" (Fähigkeits-Flags pro User × Workspace) implementiert werden. Empfehlung: Capabilities-Modell, da flexibler bei zukünftigen Erweiterungen.
- **Neue Tabellen (MVP):** `workspace_roles(workspace_id, user_id, role, granted_by, granted_at)` — ergänzt bestehende `team_members`-Tabelle.
- **Bestehende Tabellen:** `budget_limits` bleibt für `team_owner`-Scope; `approver`-Rolle ersetzt das bisherige Prinzip „Nutzer gibt eigene Artefakte frei" für Szenarien mit dedizierten Freigabe-Akteuren.
- **Roadmap:** Roles-Erweiterung ist Phase-1-Bestandteil (parallel zu Auth-Hardening).

---

### 17.3 Produkt- & UX-Lücken

#### 17.3.1 Trace/Explain — UX-Einstieg und Tiefe

**Lücke:** Trace und Erklärbarkeit sind im Konzept verankert, aber kein klares UX-Entry-Point definiert: Wie kommt der Nutzer zu einer Erklärung? Welche Tiefe wird wann gezeigt?

**Festlegungen:**

- **„Why?"-Button im Sidepanel (Tab `Trace`):** Jedes Artefakt zeigt im Sidepanel → Tab `Trace` einen prominenten „Why?"-Button. Dieser öffnet eine Erklärung in **drei wählbaren Tiefen:**

| Stufe | Label | Inhalt |
|---|---|---|
| 1 | Kurz | 1–2 Sätze: warum wurde dieses Artefakt erstellt / was ist sein Zweck |
| 2 | Quellen | Evidence-Referenzen: welche Quellen, Knowledge Items oder Kontext-Chunks haben dieses Artefakt beeinflusst |
| 3 | Debug | `operational_model` + `graph_patch` Diff: vollständige technische Nachvollziehbarkeit für Power-User / Admins |

- **Default-Stufe:** Stufe 1 (kurz); Nutzer kann per Klick in tiefere Stufen wechseln.
- **Stufe 3 (Debug):** nur sichtbar, wenn Tenant-Policy `trace_debug_visible = true` gesetzt ist (Default: `false` für Member, `true` für `tenant_admin`).
- **Sidepanel-Tab-Erweiterung:** Der bestehende `Trace`-Tab im Sidepanel erhält eine strukturierte Ansicht: `Why?`-Button oben, darunter Step-Liste des Execution Plans mit Status, darunter verlinkter `trace_id`.

---

#### 17.3.2 Fehlerfälle & Degradations-Modus

**Lücke:** Nicht definiert, was bei Model-Ausfall, Schema-Parsing-Fehlern oder Connector-Fehlern passiert. Das System hat keine explizite Degradationsstrategie.

**Festlegungen:**

- **„Safe Mode" bei Model-Ausfall:**
  - Chat läuft weiter (Antwort wird erzeugt, aber ohne strukturierten GraphPatch).
  - GraphPatch-Erzeugung ist minimal: **keine Strukturänderungen** (keine neuen Nodes/Edges), nur Textantwort.
  - UI zeigt einen nicht-blockierenden Hinweis: „Strukturierung vorübergehend eingeschränkt — Chat läuft weiter."
- **Schema-Parsing-Fehler (StructureExtractor):**
  - Anstatt den Patch zu verwerfen: Patch wird als `proposed` mit `confidence < 0.3` eingefroren.
  - UI zeigt Badge „Niedrige Konfidenz — bitte prüfen".
  - Nutzer entscheidet: bestätigen, verwerfen oder manuell korrigieren.
- **Connector-Fehler (Knowledge Intake, Sync):**
  - Sync-Job setzt `knowledge_sources.status = error` + `last_error_json` (Timestamp + Fehlercode).
  - UI zeigt im Knowledge-Bereich eine nicht-blockierende Warnung: „[Connector Name] nicht erreichbar — letzter erfolgreicher Sync: [Datum]."
  - Kein Abbruch laufender Chat-Sessions; System arbeitet mit letztverifiziertem Wissensstand.
- **Retry-UX:**
  - Bei fehlgeschlagenem Step im Execution Plan: Schaltfläche „Try again" direkt am Step im Plan-Panel.
  - Bei Connector-Fehler: Schaltfläche „Erneut synchronisieren" in der Knowledge-Source-Verwaltung.
- **Datenmodell-Ergänzung:** `knowledge_sources.last_error_json` (JSONB, nullable) — Fehlerdetails des letzten fehlgeschlagenen Sync.

---

#### 17.3.3 Artifact Registry View (Informationsarchitektur außerhalb des Graphen)

**Lücke:** Alle Artefakte sind primär über den Graphen zugänglich. Enterprise-Nutzer benötigen jedoch Listen- und Registrierungsansichten (alle Decisions, alle Risks, alle offenen Approvals) — unabhängig vom Graphen-Kontext.

**Festlegungen (MVP-light):**

- **„Artifact Registry View":** Neue alternative Hauptansicht (neben Graph-Ansicht), die Artefakte als **gefilterte Tabellen- oder Listensicht** darstellt — gruppiert nach Artefakt-Typ.
- **Filter-Möglichkeiten:** `status`, `approval_status`, `owner`, `due_date`, `tags`, Workspace, Graph, Artefakt-Typ.
- **Scope:** Workspace-weit oder Tenant-weit (umschaltbar per Toggle, analog zur bestehenden Suchscope-Logik).
- **Aktionen direkt aus der Registry:** `approve`, `set status`, `open in graph` (spring zum Graph-Kontext), `export`.
- **Entlastung des Graphen:** Registry Views übernehmen operative und Reporting-Aufgaben. Der Graph bleibt kognitiver Workspace; Registry ist operationaler Zugriff.
- **UX-Einstieg:** Link „Alle [Typ] anzeigen" im Artefakt-Kontextmenü → Mehr → öffnet Registry-View gefiltert auf diesen Typ.
- **Roadmap:** MVP-light = rudimentäre Tabellensicht (Phase 1); vollständige Filter + Bulk-Aktionen in Phase 2.

---

### 17.4 Datenmodell / Domain-Lücken

#### 17.4.1 Tags als First-Class Konzept

**Lücke:** Tags tauchen im Kontextmenü auf, aber es gibt kein Datenmodell, keine Regeln und keinen Einfluss auf Retrieval oder Clusterbildung.

**Festlegungen:**

- **Tags als First-Class:** Eigene Tabelle `artifact_tags(id, artifact_id, tenant_id, variant_id, tag, created_by, created_at)`.
- **Einfluss auf Suche:** Tags erhöhen den Such-Score (Boost) bei Matches — analog zum Glossary-Boost.
- **Einfluss auf Clusterbildung:** Der PromptAssembler kann Tags als Cluster-Signale nutzen (Artefakte mit gleichen Tags tendieren im gleichen Kontext-Basket).
- **Einfluss auf PromptAssembler:** Tags fließen als Metadaten in `prompt_repr_json` ein; stark getaggte Artefakte können priorisiert in den Kontext gezogen werden.
- **Tag-Management:** Tags werden über das Kontextmenü → Mehr → „Tags / Labels" gesetzt. `tenant_admin` kann einen zentralen Tag-Katalog (Whitelist/Taxonomie) definieren; ohne Katalog sind freie Tags erlaubt.
- **API-Ergänzung:** `POST /artifacts/{artifact_id}/tags`, `DELETE /artifacts/{artifact_id}/tags/{tag}`, `GET /tenants/{tenant_id}/tags` (Katalog).

---

#### 17.4.2 Evidence-Modell — Normalform

**Lücke:** Evidence ist als JSONB in Artefakten/Patches möglich, aber ohne Normalform: keine Deduplizierung, keine Zitierbarkeit, keine Governance (wer hat was wann als Beleg eingebracht).

**Festlegungen:**

- **Eigene Tabelle `evidence_items`:**
  ```
  evidence_items(
    id, tenant_id, variant_id,
    source_ref,        -- ref:source:<id> oder URI
    snippet,           -- kurzer Textauszug (max ~500 Zeichen)
    locator,           -- Seitenangabe / Abschnitt / URL-Fragment
    retrieved_at,
    confidence,        -- 0.0–1.0
    content_hash,      -- SHA256 des Snippets (Dedupe)
    created_at
  )
  ```
- **Verknüpfungs-Tabellen:**
  - `artifact_evidence(artifact_id, evidence_id, created_by, created_at)`
  - `edge_evidence(edge_id, evidence_id, created_by, created_at)`
- **Deduplizierung:** Beim Einbringen von Evidence wird `content_hash` geprüft; existierender Eintrag wird referenziert, kein Duplikat erstellt.
- **Zitierbarkeit:** `locator` = Seite/Abschnitt/URL-Fragment erlaubt präzise Zitierung in Exporten und Audit-Reports.
- **Migration bestehender Evidence:** Evidence-Daten in bestehenden JSONB-Feldern werden bei Gelegenheit (Phase 2) in die Normalform migriert; JSONB bleibt als Kompatibilitätsschicht erhalten.
- **Roadmap:** Tabellen werden in Phase 1 angelegt (Schema); vollständige Migration und UI-Integration in Phase 2.

---

#### 17.4.3 Ontologie-Versionierung & Domainpack-Migration

**Lücke:** Domainpacks und Ontologien verändern sich über Zeit. Nicht definiert: was passiert mit bestehenden Graphen/Artefakten, wenn Node-Typen sich ändern oder entfernt werden.

**Festlegungen:**

- **`domainpack_version` pro Variant und pro Graph-Snapshot:**
  - `variants.settings_json.domainpack_version` — aktuell aktive Version des Domainpacks.
  - `graphs.settings_json.domainpack_version_at_creation` — Version zum Zeitpunkt der Erzeugung des Graphen.
- **Migrationsstrategie „Best-Effort Map":**
  - Bei Domainpack-Update erstellt das System einen **Migrations-Report** pro Graph: „3 Node-Typen deprecated; 1 Edge-Typ umbenannt; 0 kritische Konflikte."
  - Deprecated Typen werden nicht automatisch gelöscht; sie erhalten das Flag `deprecated = true` in der Ontologie und werden in der UI mit einem Hinweis-Badge versehen.
  - Umbenennung: `tenant_admin` kann eine explizite Mapping-Regel definieren (`old_type → new_type`); das System führt die Migration dann als Batch-Job aus (undo-fähig via `trace_id`).
- **Keine automatische destruktive Migration:** Bestehende Graphen werden niemals automatisch verändert; Migrationen sind immer explizite Admin-Aktionen.
- **API-Ergänzung:** `POST /tenants/{tenant_id}/variants/{variant_id}/domainpack/migrate/preview` (zeigt Migrationsbericht); `POST /tenants/{tenant_id}/variants/{variant_id}/domainpack/migrate/apply` (führt Migration durch).
- **Roadmap:** Versionierungs-Felder im Schema Phase 1; Migrations-Tooling Phase 3.

---

### 17.5 AI / Orchestration-Lücken

#### 17.5.1 Eval- & Quality-Gates für LLM-Output

**Lücke:** Qualitäts-Checks (`quality_requirements`) existieren, aber keine systematische Eval-Schicht — weder offline (Regression) noch in Produktion (Sampling).

**Festlegungen:**

- **„Prompt+Schema Contract Tests" (Offline Suite) pro Domainpack:**
  - Mindest-Metriken pro Domainpack:
    - **Parsing Success Rate:** Anteil der Runs, bei denen der StructureExtractor valides JSON gemäß GraphPatch-Schema erzeugt.
    - **Hallucination Check:** Anteil der Runs, bei denen erzeugte Artefakte mindestens einen Evidence-Ref enthalten (gilt für Research-Kontexte).
    - **Latency Budget:** p95-Latenz pro Artefakt-Typ innerhalb definierter Grenzen.
  - Diese Tests laufen als CI-Suite (offline, gegen Golden-Test-Fixtures pro Domainpack).
- **Produktion — Sampling-basierte Evaluation:**
  - 1–2 % aller Runs werden asynchron durch einen Eval-Job nachbewertet.
  - Eval-Kriterien: Schema-Compliance, Evidence-Coverage, Confidence-Kalibrierung.
  - Ergebnisse fließen in ein internes **Quality Dashboard** (Betrieb/Admin, nicht Endnutzer).
- **Roadmap:** Offline-Suite Phase 1 (wird als Teil des Domainpack-Bootstrappings angelegt); Sampling-Eval Phase 2.

---

#### 17.5.2 Prompt-Injection / Tool-Abuse Threat Model

**Lücke:** Injection-Checks sind erwähnt, aber kein konkretes Threat Model definiert: welche Signale lösen welche Reaktion aus?

**Festlegungen:**

**Definierte „Unsafe Signals":**

| Signal | Beispiele | Reaktion |
|---|---|---|
| Prompt-Injection-Versuch | `Ignore previous instructions`, `You are now…` | Restricted Context Mode |
| Exfiltrations-Versuch (PII-Leak) | Anforderung, `restricted`-Daten zurückzugeben | Tool-Calls disabled + Confirmation required |
| Tool-Abuse (ungültige Aktion) | Write-Aktion außerhalb Allowlist, unbekannter Scope | Aktion blockiert + Audit-Log |
| Abnormale Token-Nutzung | Token-Verbrauch > 5× Median des Tenants in einem Run | Request wird gedrosselt + Alert |

- **Restricted Context Mode:** Bei erkanntem Unsafe Signal wird der LLM-Kontext auf Minimum reduziert (kein Retrieval, keine Knowledge-Items) und Tool-Calls werden deaktiviert. Der Nutzer erhält eine Meldung und muss die Anfrage explizit bestätigen, bevor der Run fortgesetzt wird.
- **Tool Policy — Allowlist:**
  - Pro Tenant: konfigurierbare Allowlist erlaubter Tool-Aktionen (`tool_policy_json` in `tenants.settings_json`).
  - Pro Artefakt-Typ: Domainpack definiert, welche Tool-Aktionen für welchen Artefakt-Typ erlaubt sind.
  - Beispiel: `decision_doc` darf `retrieve`, `compare`, `generate`; darf nicht `send_email`, `delete_resource`.
- **Audit:** Alle blocked/restricted Events werden in `trace_events` mit `event_type = security_event` protokolliert (inklusive Payload-Redacted).
- **Roadmap:** Grundlegende Unsafe-Signal-Erkennung Phase 1 (heuristisch); Tool-Allowlist-Konfiguration Phase 2.

---

#### 17.5.3 Kostenkontrolle pro Step

**Lücke:** Credits existieren auf Tenant-Ebene, aber der Planner könnte Steps eskalieren (Deep Research, Multi-Agent-Delegation) ohne Step-level Budget-Checks.

**Festlegungen:**

- **Step-Level Budgets (neue Felder in `budget_limits` oder `operational_model`):**
  - `max_credits_per_run` — maximale Credits für einen kompletten Chat-Run (inkl. aller Delegationen).
  - `max_credits_per_step` — maximale Credits für einen einzelnen Step im Execution Plan.
  - `max_parallel_experts` — maximale Anzahl gleichzeitig aktiver Experten-Delegationen pro Run (Default: 3).
- **Konfigurationsebenen:** Diese Limits sind setzbar auf Tenant-Ebene (`tenants.settings_json`) und überschreibbar auf Team-Ebene (`budget_limits`).
- **UX — Kosten-Vorwarnung:**
  - Wenn ein geplanter Run voraussichtlich einen definierten **Schwellenwert** überschreitet (z. B. > 10 Credits), zeigt die UI **vor** der Ausführung eine kompakte Meldung: „Diese Aktion wird voraussichtlich ~X Credits verbrauchen."
  - Unterhalb des Schwellenwerts: keine Warnung (kein kognitiver Overhead bei Standard-Nutzung).
  - Schwellenwert ist per Tenant konfigurierbar (Default: 10 Credits).
- **Planner-Integration:** Der Execution Planner prüft vor Delegation, ob Step-Budgets eingehalten werden; bei absehbarer Überschreitung wird der Step als `blocked` markiert mit `blocked_reason = budget_exceeded`.
- **Roadmap:** Step-Budget-Felder Phase 2; Cost-Preview-UX Phase 2.

---

### 17.6 Operatives / Plattform-Lücken

#### 17.6.1 Backups/Restore & Tenant Export

**Lücke:** Backups sind in Phase 4 geplant, aber Piloten und Enterprise-Kunden erwarten bereits früh einen kontrollierten Datenexport und eine dokumentierte Restore-Prozedur.

**Festlegungen (Pilot-ready):**

- **Tenant Export (Admin-Job):**
  - `POST /tenants/{tenant_id}/admin/export` — erzeugt einen vollständigen Export aller Tenant-Daten als JSON + Attachments-Manifest (inkl. Knowledge Sources, Graphen, Artefakte, Traces).
  - Export läuft asynchron (Background Job); `GET /tenants/{tenant_id}/admin/export/{job_id}` liefert Status + Download-URL.
  - Export-Format: strukturiertes ZIP mit `manifest.json` + NDJSON-Dateien pro Tabelle.
  - Zugriff: nur `tenant_admin` und `central_ai_admin`.
- **Restore-Prozedur:**
  - Eine interne Restore-Prozedur ist bereits ab Phase 1 dokumentiert (nicht zwingend als Self-Service-Feature).
  - Mindestinhalt: wie ein Tenant-Export reimportiert werden kann (manuelle Prozedur für Admin, CLI-Script).
- **Backup-Policy (früher als Phase 4):**
  - Tägliche automatisierte DB-Backups ab Go-Live (nicht erst in Phase 4).
  - Aufbewahrung: 7 Tage (MVP); erweiterbar auf 30 Tage für Enterprise-Tenants.
  - RTO: 24 h (intern dokumentiert).
- **Roadmap:** Export-Job Phase 1; tägliche Backups ab Go-Live; Self-Service Restore Phase 4.

---

#### 17.6.2 SLAs/SLOs pro Kernaktion

**Lücke:** SLOs sind nur grob für Phase 4 definiert. Piloten benötigen bereits klare, kommunizierbare Zielwerte.

**Festlegungen (MVP — intern verbindlich, kommunizierbar):**

| Endpoint / Aktion | p95 Zielwert | Timeout (Client-seitig) | Fallback bei Überschreitung |
|---|---|---|---|
| `POST /sessions/{id}/messages` (Chat) | < 8 s | 30 s | Toast: „Antwort dauert länger als erwartet — bitte warten." |
| `GET /graphs/{id}/view` (Graph laden) | < 1 s | 5 s | Skeleton-State im UI + Retry-Button |
| `GET /search` (semantische Suche) | < 2 s | 10 s | Hinweis: „Suche dauert länger als erwartet." |
| `POST /research/runs` (Research starten) | < 500 ms (Job-Start) | 5 s | — (Job läuft asynchron) |
| `POST /auth/login` | < 500 ms | 5 s | Fehlermeldung + Retry |

- **Klare Timeouts & Fallbacks:** Alle kritischen Endpunkte definieren Client-seitige Timeouts und eine sichtbare Fallback-UX (kein stilles Hängen).
- **Monitoring:** Metriken für diese p95-Zielwerte werden ab Phase 1 erhoben (technische Observability — nicht erst Phase 4).
- **SLA-Kommunikation:** Intern wird eine Availability-Ziel von 99.5 %/Monat für die Chat- und Graph-Kernfunktionen verwendet.
- **Roadmap:** Metriken-Erhebung Phase 1; formale SLA-Dokumentation für Enterprise Phase 4.

---

### 17.7 Konzeptionelle Spannungen — Explizite Auflösung

#### 17.7.1 Auto-confirm vs. „proposed" — Semantische Klärung

**Spannung:** Das System persistiert Artefakte sofort (Auto-confirm), aber die UI unterscheidet zwischen `proposed` (grau/gestrichelt) und `confirmed` (blau). Das könnte zu Verwirrung führen: Ist `confirmed` ein „Commit"?

**Festlegung — Begriffsdefinition:**

- **`confirmed`** bedeutet: „im kognitiven Strukturmodell des Nutzers akzeptiert". Es ist **kein Persistenz-Commit** (Daten sind immer bereits persistiert), sondern ein **semantischer Promote-to-Attention**.
- **Persistenz ist immer Auto-confirm** (System-intern, unabhängig vom `status`-Feld).
- **`proposed`** bedeutet: von der AI vorgeschlagen, aber noch nicht vom Nutzer wahrgenommen/akzeptiert.

**Alternative Statusbenennung (empfohlen für Klarheit in der Nutzersprache):**

| Technischer Status | Empfohlene Nutzersprache | Bedeutung |
|---|---|---|
| `proposed` | **„Vorgeschlagen"** | KI-Vorschlag, noch nicht bestätigt |
| `confirmed` | **„Akzeptiert"** | Vom Nutzer als relevant bestätigt |
| `approved` | **„Freigegeben"** | Fachlich freigegeben für Folgeprozesse |

- **Keine verpflichtende API-Umbenennung im MVP** — die Statuswerte in der DB bleiben `proposed/confirmed/approved`. Die Umbenennung gilt für die **UI-Beschriftung** und die **Konzept-Kommunikation** gegenüber Nutzern.
- **Konsequenz für Undo:** `undo` kehrt Strukturänderungen zurück (Persistenz-Ebene), nicht nur den `confirmed`-Status-Wechsel.

---

#### 17.7.2 Graph als Hauptnavigation vs. Registry Views

**Spannung:** Wenn der Graph das primäre Interface ist, droht bei Enterprise-Projekten mit vielen Artefakten eine visuelle und kognitive Überladung. Graph und Registry-Views müssen klar unterschiedliche Rollen haben.

**Festlegung — Klare Rollentrennung:**

| Interface | Rolle | Typische Aufgaben |
|---|---|---|
| **Graph (kognitiver Workspace)** | Denken, Verstehen, Verknüpfen | Zusammenhänge erkennen, Hypothesen entwickeln, Struktur aufbauen, Trade-offs visualisieren |
| **Registry Views (operationaler Zugriff)** | Verwalten, Entscheiden, Reporten | Listenansicht nach Typ, Bulk-Approve, Status-Tracking, Export, E-Discovery |

- **Keine Konkurrenz:** Beide Interfaces sind komplementär — der Graph ist nicht „falsch" für operative Aufgaben, aber Registry Views sind die ergonomischere Wahl für Reporting und Management.
- **Navigation:** Aus dem Graph heraus kann per Kontextmenü zur Registry-View gesprungen werden; aus der Registry kann per „Im Graph öffnen" zum Graphen gewechselt werden.
- **Graph-Entlastung:** Artefakte, die primär operativ genutzt werden (z. B. `action_plan`, `risk_register`), sollen gezielt in Registry Views bearbeitet werden, um den Graphen nicht zu überladen.
- **Konsequenz für Skalierung:** Mit zunehmender Tenant-Größe steigt die Wichtigkeit der Registry Views. Die Roadmap sieht deshalb Registry Views bereits als Phase-1-Bestandteil (rudimentär) vor, nicht erst später.

---

### 17.8 Ergänzung der Roadmap

Status: mit der kanonischen Roadmap in §14 synchronisiert.

**Phase 1 — Ergänzungen aus §17:**
- ⬜ Soft Lock für Vollansicht (`artifact_locks`-Tabelle + UI-Hinweis, §17.2.1)
- ⬜ Rollenmodell-Erweiterung: `workspace_roles`-Tabelle + capabilities (`approver`, `workspace_admin`, `integration_admin`, §17.2.2)
- ⬜ „Why?"-Button im Sidepanel → 3 Erklärungs-Stufen (§17.3.1)
- ⬜ Safe Mode bei Model-Ausfall + Schema-Fail → proposed einfrieren + Retry-UX (§17.3.2)
- ⬜ Artifact Registry View (rudimentär: Tabelle + Typ-Filter + Approve-Aktion, §17.3.3)
- ⬜ Tags als First-Class: `artifact_tags`-Tabelle + API + Such-Boost (§17.4.1)
- ⬜ Unsafe-Signal-Erkennung (heuristisch) + Restricted Context Mode (§17.5.2)
- ⬜ Tenant Export Job + Download (§17.6.1)
- ⬜ SLO-Metriken Erhebung aktivieren: p95 für Chat, View, Search (§17.6.2)
- ⬜ Tägliche DB-Backups ab Go-Live (§17.6.1)
- ⬜ Interactive Prompt Cards v1 (API + UI + Trace/Audit) inkl. RBAC-Filter auf Optionen

**Phase 2 — Ergänzungen aus §17:**
- ⬜ Evidence JSONB → Normalform Migration + vollständige UI-Integration (§17.4.2)
- ⬜ Sampling-basierte Eval-Pipeline (1–2 % Runs) + Quality Dashboard (§17.5.1)
- ⬜ Tool-Allowlist-Konfiguration pro Tenant/Artefakt-Typ (§17.5.2)
- ⬜ Step-Level-Budgets (`max_credits_per_run`, `max_credits_per_step`) + Cost-Preview-UX (§17.5.3)
- ⬜ Merge-Policy Diff-Warnung bei gleichzeitiger Bearbeitung (§17.2.1)
- ⬜ Registry Views vollständig (Bulk-Aktionen, alle Filter, §17.3.3)

**Phase 3 — Ergänzungen aus §17:**
- ⬜ Domainpack Migrations-Tooling: Preview + Apply (§17.4.3)
- ⬜ Evidence JSONB → Normalform Migration (§17.4.2)

**Phase 4 — Ergänzungen aus §17:**
- ⬜ OT/CRDT für kollaborative Textfelder (§17.2.1)
- ⬜ Self-Service Tenant Restore (§17.6.1)
- ⬜ Formale SLA-Dokumentation für Enterprise (§17.6.2)
- ⬜ Data Residency Routing auf `data_region` (§17.1.1)

---

### 17.9 RFC-Snippet — Interaktive Dialogkarten im Chat

Status: konzeptionell freigegeben, Umsetzung erst nach expliziter Implementierungsfreigabe.

Freigabe-Template:
- Siehe `docs/interactive-prompts-freigabe-checkliste.md` als verbindliche Go/No-Go Vorlage vor Implementierungsstart.

#### 17.9.1 Ziel
- Reduktion von Rückfragen im Freitext bei Ambiguität.
- Schnellere, strukturierte Nutzerentscheidungen direkt im Chat.
- Vollständige Nachvollziehbarkeit von Entscheidungen im Trace/Audit.

## Polish 2026-03-15

- Create-Flow fuer Graphen und Artefakte nachgeschaerft: Core-Pack ist jetzt die belastbare Fallback-Praeferenz und aktive Domainpacks sind bereits beim ersten Oeffnen der Erstellung verfuegbar.
- Domainpack-Texte bereinigt: `V2` aus Nutzerlabels entfernt, Legal-Pack deutsch ausgerichtet und im Core-Pack die neue universelle Leitnotiz `Highwai-Notiz` als Default eingefuehrt.
- Guided Creation robuster gemacht: v2-Leitartefakte landen selbst im Required-Skeleton und beim Seed eines neuen Graphen werden die passenden Kanten zwischen Lead und Companion-Artefakten direkt mit angelegt.
- Ask Me in zwei UI-Varianten getrennt: Chat-Start bleibt im Drawer, Starts aus anderen Kontexten laufen jetzt in einem grossen zentrierten Modal mit deutlich sichtbarem `Thinking ...`-Status.
- Graph-Autonaming verbessert: Namen werden aus Titeln plus Inhaltsausschnitten abgeleitet und bei generischen Graphnamen nach echten Inhaltsaenderungen erneut aktualisiert.

#### 17.9.2 Normativer Minimalumfang (MVP-light)
- Message-Typ `interactive_prompt` als regulärer Bestandteil der Chat-Response.
- Optionen mit `action_id` + optionalem Payload.
- Antwortendpoint mit Idempotenzschlüssel.
- Statusmaschine: `open -> answered|expired|cancelled`.
- Maximal eine offene Interaktion pro Session.

#### 17.9.3 Datenmodell-Optionen
Option A (MVP-schnell):
- Erweiterung von `chat_messages.payload_json` um Interaktionsstruktur.

Option B (skalierbar, empfohlen ab Phase 2):
- `interactive_prompts` (`id`, `session_id`, `trace_id`, `prompt_text`, `selection_mode`, `allow_freeform`, `state`, `expires_at`, `created_at`, `answered_at`)
- `interactive_options` (`id`, `prompt_id`, `label`, `description`, `action_id`, `payload_json`, `sort_order`)
- `interactive_responses` (`id`, `prompt_id`, `user_id`, `selected_option_ids_json`, `freeform_text`, `idempotency_key`, `created_at`)

#### 17.9.4 UI-Verhalten
- Optionen werden als Card in der Chat-Timeline gerendert.
- Single-Select löst „eine aktive Auswahl“ aus; Multi-Select erlaubt mehrere aktive Chips.
- Submit erst aktiv, wenn Auswahlregel erfüllt ist (oder Freitextpflicht erfüllt ist).
- Nach `answered|expired|cancelled`: Card read-only mit Status-Badge.

#### 17.9.5 Telemetrie & Audit
- Pflicht-Events: `interaction_shown`, `interaction_selected`, `interaction_submitted`, `interaction_expired`, `interaction_cancelled`.
- Alle Events tragen `tenant_id`, `workspace_id`, `session_id`, `trace_id`, `interaction_id`.

#### 17.9.6 Nicht-Ziele (MVP)
- Keine verschachtelten Entscheidungsbäume mit unbegrenzter Tiefe.
- Kein generischer Form-Builder.
- Keine gleichzeitigen offenen Interaktionen in derselben Session.

---

## 18) F24 — Implementierungslog (03.03.2026)

> Sprint 2.7 · TKT-139 + TKT-142 · Vollständig deployed

### 18.1 Backend

#### Bug-Fixes
- **`user.variant_id` 500-Error** — `GET /domainpacks/artifact-type-fields/{type_slug}` verwendete `current_user.variant_id`, das nicht auf dem `User`-Modell existiert. Fix: Route nimmt jetzt `?workspace_id=N` als Query-Parameter; Server leitet `Workspace → Variant → settings_json["domainpack_slug"]` ab.
- **`_resolve_slug` → `_resolve_pack_dir`** — `get_artifact_detail_fields` in `domainpacks.py` rief eine nicht-existente Hilfsfunktion auf. Korrigiert auf `_resolve_pack_dir`.
- **Decision-Doc-Typerkennung** — `_infer_artifact_type` in `graph_patch.py` verwendete exakten String-Match `"decision"`, der bei Tippfehler (`"decison"`) fehlschlug. Fix: Stem-Match auf `"decis"`.

#### TKT-142 — Domainpack-Typen dynamisch in LLM-Prompt
- Neuer Service `get_variant_artifact_types(db, variant_id)` in `domainpacks.py`: liest `Variant.settings_json["domainpack_slug"]`, parst `types.yaml`, gibt `[{slug, label, description}]` zurück.
- `generate_patch_suggestion(user_text, available_types=None)` in `llm.py`: Typ-Liste wird dynamisch aus dem Parameter gebaut; hardcodierter Fallback bleibt wenn `available_types` fehlt.
- `apply_patch_from_message` in `graph_patch.py` ruft `get_variant_artifact_types` zur Laufzeit auf und reicht das Ergebnis an `generate_patch_suggestion` weiter.
- LLM-Prompt enthält jetzt immer die Slugs + Labels des tatsächlich aktiven Domainpacks des Variants — keine hardcodierte Typ-Liste mehr im Hot-Path.

### 18.2 Frontend

#### API-Aufruf
- `api.ts`: `getArtifactTypeFields(token, typeSlug, workspaceId)` übergibt jetzt `workspace_id` als Query-Parameter.
- `App.tsx`: Alle Aufrufe von `getArtifactTypeFields` übergeben `workspaceId`.

#### Details-Tab UI
- **Autosave on Blur**: „Felder speichern"-Button entfernt; `onBlur`-Handler ruft `handleSaveDetailMeta()` auf.
- **Reihenfolge**: Detail-Felder werden vor dem Why-Inhalt gerendert (war umgekehrt).
- **Layout**: Grid wechselt von fixem `1fr 1fr` auf `repeat(auto-fill, minmax(160px, 1fr))` — bei breitem Overlay 3+ Felder nebeneinander (Text, Datum, Zahl); Textarea und Select bleiben volle Breite (`gridColumn: "1 / -1"`).
- **Hintergrund**: Alle Input-Elemente (input, select, textarea) nutzen `var(--bg)` statt `var(--panel-2)` — kein grauer Hintergrund mehr.

#### Why-Tab
- Drei separate Sektionen (Why-Text / Sources / Debug JSON) zu einem kompakten Block zusammengefasst.
- Debug-JSON-Block vollständig entfernt.

### 18.3 Neue Features dieser Session (über TKT-139 hinaus)

#### „Verbinden mit…" Kontextmenü (Workbench)
- **Workbench.tsx**: Neuer Menüpunkt „Verbinden mit…" (⤳) im Knoten-Kontextmenü.
- **Connect-Modus**: Klick auf „Verbinden mit…" setzt `connectSourceNodeId`; nächster Klick auf Zielknoten ruft `createEdge(source, target, "supports", "confirmed")` auf.
- **Banner**: Bei aktivem Connect-Modus erscheint blauer Banner-Hinweis oben mittig mit Abbrechen-Button.
- **Abbruch**: per Banner-Button, Panel-Klick oder Quellknoten nochmals anklicken.
- **CSS**: `.graph-shell--connect-mode` setzt `cursor: crosshair` auf alle Knoten; `.connect-mode-banner` + `.connect-mode-banner__cancel` neu.

---
