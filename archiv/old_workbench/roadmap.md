# Roadmap — Steuerdokument (kanonisch)

Stand: 5. April 2026
Status: aktiv

## Zweck
Dieses Dokument ist die **einzige kanonische Quelle** für die operative Sprint-Reihenfolge.

## Geltung
- Steuerung: `docs/roadmap.md` (dieses Dokument)
- Sprint-Details: `docs/sprints/*.md`
- Ticket-Details: `docs/tickets/*.md`
- Historie (archiviert):
  - `docs/archive/roadmap-phasen-sprints-status-archiv-2026-03-06.md`
  - `docs/archive/roadmap-steuerung-alt-2026-03-06.md`
  - `docs/archive/backlog-phase0-phase1-archiv-2026-03-06.md`

## Steuerregel
1. Reihenfolge wird nur hier geändert.
2. Sprintstatus (`planned|done`) wird in den jeweiligen Sprintdateien gepflegt.
3. `done` nur mit Code-/Test-Evidenz im Repository.
4. Alte Quellen (Roadmap/Backlog historisch) sind **nicht** mehr führend.

---

## Historische Wellen — Tatsächlicher Implementierungsstand

### Wave A — Foundation & Core Knowledge ✅ done
**Scope:** Core-Plattform, Knowledge Engine, Semantisches Netz, RAG-Stack, Tutorial, Sharing
**Sprints:** SPRINT-N-FOUNDATION · SPRINT-2.0–2.11 · SPRINT-3.0–3.20 · SPRINT-RAG-0–RAG-4 · SPRINT-RAG-Q

| Sprint-Gruppe | Kernlieferung |
|--------------|--------------|
| SPRINT-N-FOUNDATION | Projektgründung, TKT-001–037, Infrastruktur-Basis |
| SPRINT-2.0–2.11 | Kern-UI, Graph-Workbench, Tutorial (Spotlight + Floating Chip + Welcome Panel) |
| SPRINT-3.0–3.20 | Knowledge Engine v1: Ingestion, Retrieval, Connectors, Sharing, Workspace, Semantisches Netz |
| SPRINT-RAG-0–RAG-4 | Vollständiger RAG-Stack: Prompt-Optimierung, Auto-Split, Long-Context, Cluster Summaries |

---

### Wave B — Platform Expansion & Formate ✅ done
**Scope:** Multi-Format-Rollout, Hybrid Search, Connector-Ökosystem, Bulk-Mode-Backend, Domainpack-Grundlagen
**Sprints:** SPRINT-4.0–4.16 · SPRINT-BULK-1 · SPRINT-BULK-3

| Sprint-Gruppe | Kernlieferung |
|--------------|--------------|
| SPRINT-4.0 | Multi-Format CI, Golden-Set, KPI-Gate |
| SPRINT-4.1–4.5 | Hybrid Search (RAG + Web parallel), IMAP Mail, Domainpack-Grundlagen, Knowledge IFTT Grundlage |
| SPRINT-4.6 | Source-agnostische Knowledge Graph Ingestion (Drive/Files/SharePoint Adapter Contract) |
| SPRINT-4.8–4.16 | Domainpack Designer MVP (Raw Editor, Safety, Structured Editors, Guided Creation, Wizard, Preview), MCP Artifact Roles MVP |
| SPRINT-BULK-1 | Bulk Mode Backend-Pipeline (43 Tests grün) |
| SPRINT-BULK-3 | Bulk Breakdown & strukturierte Review-Entscheidung |

---

### Wave C — Domainpacks v2 & LLM-Providerisierung ✅ done
**Scope:** Domainpack-Designer Ausbau, MCP Artifact Roles, Single-File v2, LLM-Providerisierung, Registry 2.0
**Sprints:** SPRINT-5.1–5.12

| Sprint | Kernlieferung |
|--------|--------------|
| SPRINT-5.1–5.4 | Domainpack Designer MVP: Kern-Backend, API, Raw-Editor-UI, Safety & Interchange |
| SPRINT-5.5–5.7 | Designer-Ausbau: Strukturierte Editoren, Guided Creation & Graph, Wizard/Preview/Assistenz |
| SPRINT-5.8–5.9 | MCP Artifact Roles: Schema/Resolver/Review-Contract, Quality-Review-Flow |
| SPRINT-5.10 | LLM-Providerisierung v1: Runtime-Resolver, dedizierte Ops-Contracts, Policy-Fähigkeiten |
| SPRINT-5.11 | Domainpacks v2: Single-File-Contract, Portfolio-Refresh (Core, Innovation, HR, Autoren, Legal) |
| SPRINT-5.12 | Registry 2.0: Priorisierung, Zeitachsen, Review-Queues, Delta-Sicht |

---

### Wave D — Artifact Lifecycle & Research Generation ✅ done
**Scope:** Unified Rewrite, Text/Context Two-Pillar, Human Checkpoints, Execution Runs v1, Research Generation, Candidate Lifecycle
**Sprints:** SPRINT-6.1–6.7

| Sprint | Kernlieferung |
|--------|--------------|
| SPRINT-6.1 | Unified Überarbeiten: Direkt-Write, gemischte Vorschläge, Arbeitsversionen |
| SPRINT-6.2 | Text/Context Phase 1: Context-first Drafts, Text-Ableitung, Drift-Signale |
| SPRINT-6.3 | Human Checkpoints, Apply-Flows, Execution Runs v1 |
| SPRINT-6.4 | Text/Context Phase 2: Context-aware Creation, Lifecycle Read Model |
| SPRINT-6.5 | Research-assisted Generation v1: Domainpack-gesteuerte Inhaltsgenerierung, Web-Evidence |
| SPRINT-6.6 | Graphweite Context-Rebalancierung, Research Dataset, Multi-Artefakt-Folgeläufe |
| SPRINT-6.7 | Candidate Lifecycle, Pflicht-Preview vor Apply, candidate-scoped Execution-Anker |

---

### Wave E — Graph Intelligence & Collaboration ✅ done
**Scope:** Readability, Bulk Optimization, Presence/Collaboration, Lifecycle Dashboard, Text/Context Gap Closure, Graph-Scoped Domainpack Migration
**Sprints:** SPRINT-7.2–7.9

| Sprint | Kernlieferung |
|--------|--------------|
| SPRINT-7.2 | Graph Readability Analyzer & Safety Foundations: strukturelle Metriken, Content-Balance |
| SPRINT-7.3 | Bulk Readability Optimization & Content/Context Rebalancing |
| SPRINT-7.4 | Graph Optimization Review, Preview & Mental-Map-Safe UX |
| SPRINT-7.5 | Presence, Follow & kontextuelles Feedback im Graph — Collaboration MVP |
| SPRINT-7.6 | Collaboration Attention, Workspace-Attention-Queue, Catch-up MVP |
| SPRINT-7.7 | Artifact Lifecycle Dashboard MVP-1: Lifecycle-Tab, Dashboard-Read-Model, Compare/Restore-Anker |
| SPRINT-7.8 | Text/Context Productization Gap: explizite `generate`/`refresh`/`rebalance`-Semantik |
| SPRINT-7.9 | Graph-Scoped Domainpack Migration v1: Pack-Snapshot pro Graph, packfremder-Typ-Guard |

---

### Wave F — Executable Artifacts Phase 1 & Google Drive ✅ done (Stand 21. März 2026)
**Scope:** Action Contract Foundation, Contract-guided Execute Runtime, Plan-then-Execute, Multi-Source, Google Drive Full Stack, Advanced Actions
**Sprints:** SPRINT-8.1–8.4 · SPRINT-8.6 · SPRINT-8.8

| Sprint | Kernlieferung |
|--------|--------------|
| SPRINT-8.1 | Action Contract Foundation v0.1: Domainpack `action_contract`-Schema, Loader, Tests |
| SPRINT-8.2 | Contract-Guided Execute Runtime v1 + Type Editor v1 |
| SPRINT-8.3 | Plan-then-Execute + HR Reference Flow v1 (`stellenausschreibung` Gold-Path) |
| SPRINT-8.4 | Execute Contract Compiler, Multi-Source Foundations (`mail`, `cloud_docs`), Source-Registry |
| SPRINT-8.6 | Google Drive Productization: OAuth-Connector, Sync-Pipeline, Folder-zu-Graph-Import, Admin-UI, E2E-Hardening |
| SPRINT-8.8 | Advanced Actions: `derive` (Folgeartefakte), `compare`, `outcome_check` (pilotiert) |

---

## Offene Sprint-Queue (Stand 1. April 2026)

| Sprint | Status | Titel | Tickets |
|--------|--------|-------|--------|
| `SPRINT-7.1` | done | LLM Routing v1: tenantfähiges Policy-Routing | TKT-486–489 |
| `SPRINT-8.5` | done | Execute Rollout über alle Artefakttypen und Pack Coverage | TKT-534–536 |
| `SPRINT-8.7` | done | Executable Artifacts Foundation v1: Run-Registry, Refresh, Validate | TKT-542–547 |
| `SPRINT-BULK-2` | done | Bulk Mode Review-UI: Einstiegspunkt, Deep-Link und Trigger-Panel | TKT-441–442 |

**Nächster offener Sprint:** `SPRINT-DC-2`

---

## Nächste Waves — High-Level-Planung

### Wave G — Execute Rollout & LLM Governance *(abgeschlossen — SPRINT-7.1, SPRINT-8.5 und SPRINT-8.7 done)*
**Ziel:** Execute-Funktionen in die Breite des gesamten Produktportfolios bringen; LLM-Routing als Governance-Layer einziehen; Bulk-Mode-UI fertigstellen.

| Sprint | Status | Kerninhalt |
|--------|--------|-----------|
| ~~SPRINT-7.1~~ | ~~done~~ | Modellkatalog, 6 Task-Profile, Tenant-LLM-Policies, Routing-Resolver (filter→choose→fallback→explain), Admin-Simulation |
| ~~SPRINT-8.5~~ | ~~done~~ | Pack-Coverage-Matrix für alle Domainpacks × Artefakttypen; v2-Packs auf neue Execute-Funktionen hochziehen; explizite Upgrade-/Defer-/Migrations-Entscheide für Legacy-Packs |
| ~~SPRINT-8.7~~ | ~~done~~ | Generischer Artifact-Action-Execute-Kern (`generate`, `refresh`, `validate`); Execution Run Registry (historisiert); Domainpack-driven Visible Actions; Multi-Action-Authoring im Designer |
| ~~SPRINT-BULK-2~~ | ~~done~~ | Bulk-Mode-Review-UI: Einstiegspunkt, Deep-Link aus Registry, globales Trigger-Panel |

---

### Wave DC — DecisionControl MVP-first *(laufend; MVP 0.1 zuerst, Loops ausdruecklich nachgelagert)*
**Ziel:** aiboard zuerst ueber einen einzigen shipbaren Durchstich als strukturierte Entscheidungsplattform validieren. MVP 0.1 umfasst Investment als Primär-Use-Case, generisches Scoring auf `options_comparison`, Research-Evidenz, `investment_memo`, formale Entscheidung und einen einfachen Outcome-Reminder. Strategy, HR und Loops bleiben Teil der Produktlinie, folgen aber erst nach MVP-Validierung. Quellen: `konzept-decision-control.md`, `konzept-add-loops.md`, `konzept-add-graph-card-semantics.md`, `konzept-add-graph-card-affordances.md`.

**Steuerregel für diese Wave:**
- `SPRINT-DC-1`, `SPRINT-DC-2` und `SPRINT-DC-5` bilden den MVP-0.1-Pfad und sind operativ vor `SPRINT-DC-3`, `SPRINT-DC-4` und `SPRINT-LOOPS-1` zu priorisieren.
- Strategy- und HR-Sprints bleiben geplant, sind aber ausdruecklich Post-MVP-Expansion.
- `SPRINT-LOOPS-1` wurde nach dem MVP-/Pilot-Nachweis umgesetzt; nachgelagerte Loop-Ausbaustufen bleiben ausdruecklich Post-MVP.
- Produktive Aktivierung von DC-Arbeit erfolgt auf Basis des bereits abgeschlossenen Pack-Coverage-Gates aus `SPRINT-8.5`.

| Sprint | Status | Kerninhalt |
|--------|--------|-----------|
| SPRINT-DC-1 | done | Plattformweites Scoring-Modul als Erweiterung von `options_comparison`; investment-first, ohne Multi-Reviewer- oder Loop-Zwang |
| SPRINT-DC-2 | done | `dc-investment` + UC-1 Gold-Path auf Basis bestehender Artefakte (`solution_space`, `research_dataset`, `options_comparison`, `investment_memo`, `decision_doc`) |
| SPRINT-DC-5 | done | MVP-Closeout: Investment-Export, Outcome-Reminder, Onboarding, Pilot-Readiness und TTFV |
| SPRINT-DC-3 | done | Post-MVP: `dc-strategy` + UC-2 Gold-Path |
| SPRINT-DC-4 | done | Post-MVP: `dc-hr-decision` + UC-3 Gold-Path |
| SPRINT-LOOPS-1 | done | Post-MVP: Loop Foundations, Outcome→Loop-Hooks, Kalibrierung; kein Parallelpfad zum MVP |
| SPRINT-DC-6 | done | Outcome Review Phase 2: strukturierter Outcome-Panel, Kalibrierungs-Akzeptanz-UI, Portfolio-Outcome-Muster |
| SPRINT-DC-7 | done | Decision Hub: neuer `graph_role=decisions_hub`, Cross-Projekt-Entscheidungsartefakte, 5 Grafik-Typen, What-if-Gewichtungsslider |
| SPRINT-DC-8 | done | QS-Closeout fuer DC-6/DC-7: source_artifacts-Persistenz, Analysis-Hydration, `min_options=1`-Semantik, Outcome-Review-UI und Demo-Rebuild |
| SPRINT-DC-9 | done | LLM Scoring Intelligence: `suggest_scores`, Scorecard-Chat mit `SCORING MATRIX`, Criteria-Extraction aus Stellenprofilen, konflikt-sichere Persistierung, Domainpack/Seed-Hardening, fastbreak Supply-Chain-Demo |
| SPRINT-DC-10 | done | Confidence-Integration: `confidence`/`confidence_source` in Score-Eintraegen, Criterion-Confidence-Aggregation, Uncertainty-Band + Ranking-Stability in Decision-Artefakten, UI-Indikatoren |
| SPRINT-DC-11 | done | Graph Card Semantics: domainpack-gesteuerte Kartenvarianten, semantische Badges aus reservierten Feldwerten, Workbench-/Project-Card-Rendering und DC-Pack-Rollout |
| SPRINT-DC-12 | planned | Graph Card Affordances: feste Icon-/Chrome-Signale, Compact-Zoom-Hints und demo-feste Sichtbarkeit fuer Decision- und Scorecard-Knoten |
| SPRINT-LOOPS-2 | done | Multi-Artifact-Loops Phase 2: Rollenzuweisung, counterposition_and_judge, Judge-Persistierung |
| SPRINT-LOOPS-3 | done | Loop Templates + Chat Control: Chat-native Commands, erweiterte YAML-Schema, portfolio_prioritization, Content-Loop-Templates |
| SPRINT-LOOPS-4 | done | Workspace Loop Overview + Institutionelles Lernen: Überblicks-API/-UI, Cross-Loop-Outcome-Muster, DC-Insights |
| SPRINT-LOOPS-5 | done | Legal Loop Demo: Wahlprüfungsverfahren Sachsen 2024 — adversarial_review-Loop mit seed_demo_fastbreak |

---

### Wave H — Knowledge Automation & Advanced Rules *(konzeptuell geplant)*
**Ziel:** Regelbasierte Automatisierung (Knowledge IFTT), Mikroplanung als vollständige Runtime, erweiterte Kollaboration (Co-Editing). Quellen: `konzept-knowledge-graph.md` Teil D, `konzept-domainpacks.md` Teil B, `konzept-graph-ux.md` Teil A.

| Feature-Cluster | Kerninhalt |
|----------------|-----------|
| Knowledge IFTT / Rulebase v1 | Graphbasierte IF-THEN-Regeln (IFTT-DSL v1), automatische Trigger auf Artefaktänderungen, Regeleditor, `RuleExecution`-Log |
| Mikroplanung Phase C+D | `clarify`-Steps, `step_skip`, Replan-Trigger (Phase C); sequenzielle Step-Ausführung mit Retry-/Timeout-Regeln nach KPI-Freigabe (Phase D) |
| Co-Editing & Moderation im Graph | Gleichzeitige Bearbeitung (Conflict-Free Edit Sessions), Moderationsqueue, erweiterte Review-Flows jenseits des heutigen Catch-up MVPs |
| LLM Routing Phase 2 | Providerübergreifendes Modell-Failover, fine-grained per-Tenant/per-Graph Overrides, Cost-Tracking-Dashboard |
| Bulk Adaptive Learning | Entscheidungsmuster aus bestätigten/abgelehnten Bulk-Jobs persistent machen; Folge-Jobs durch akkumulierte Nutzerentscheidungen besser vorqualifizieren |

---

### Wave I — Connector Platform & Datenquellen-Ökosystem *(konzeptuell geplant)*
**Ziel:** Google Drive v2 (Schreibzugriff, erweiterte Governance), SharePoint full productization, Mail/Calendar als vollständige, produktive Quellen, Connector-Admin-Erweiterung. Quellen: `konzept-google-drive.md`, `konzept-knowledge-graph.md` Teil C.

| Feature-Cluster | Kerninhalt |
|----------------|-----------|
| Google Drive v2 | Schreibzugriff (Artefakt → Drive push), erweiterte Whitelist-Governance, Drive-seitige Benachrichtigungen |
| SharePoint Productization | Equivalence zu Google Drive: OAuth, Whitelist, Crawl, Sync, Graph-Import, Admin-UI |
| Mail & Calendar als Produktquellen | Vollständige Mail-Ingestion (IMAP/Exchange) mit Attachment-Parsing, Calendar-Event-zu-Artefakt-Mapping, Sync-Status im Product-UI |
| Connector-Admin-Erweiterung | Gemeinsames Connector-Dashboard (alle Quellen), Quota-Monitoring, Fehlerhistorie, Reconnect-Workflows |

---

### Wave K — Claudify: Chat-zentrisches UX-Paradigma *(laufend; Nachtrags-Sprint fuer Test Center im Analyse-Bereich)*
**Ziel:** Sprache, Navigation und Kerninteraktion auf ein klares, chat-zentrisches Paradigma umstellen — analog zu Claude AI. Projektkarten als Einstieg, Artefakt-Picker, Feedback im Chat, User Memory, Briefing-Panel und weitere UX-Verbesserungen. Dieselbe natuerliche, preview-first Interaktionslogik wird auf administrative Qualitaetsflaechen ausgedehnt: Der Analyse-Bereich soll einen produktnahen Teststatus, kuratierte Testausloesung und sichtbare Coverage-Gaps erhalten. Ebenso wird sie auf den Superadmin-Authoring-Flow des Artefakttyp-Editors uebertragen. Quellen: `konzept-claudify.md`, `konzept-add-artefakttyp-editor.md`, `konzept-add-test-center.md`.

**Voraussetzungen:**
- ~~`SPRINT-REFACTOR-APP`~~ — ~~done~~ (1. April 2026); App.tsx-Modularisierung abgeschlossen: sechs Komponenten extrahiert, App.tsx auf 6.999 Zeilen reduziert, 301/301 Tests grün
- `SPRINT-REFACTOR-BACKEND` — chat.py-Split in Sub-Router (TKT-BMOD-1–5)

| Sprint | Status | Kerninhalt |
|--------|--------|----------|
| ~~SPRINT-CLAUDIFY-0~~ | ~~done~~ | Display-Rename Graph→Projekt (i18n), Projekt-Karten-Übersicht, User-Memory Stufe 1a |
| ~~SPRINT-CLAUDIFY-1~~ | ~~done~~ | Artefakt-Picker im Overlay, Versionsnavigation, Retry-Button, RAG-Indikator, User-Memory 1b, Briefing-Panel, History+Actions-Queue Chat-native, @-Mention, Projekt-Anweisungen |
| ~~SPRINT-REFACTOR-FRONTEND-SHELLS~~ | ~~done~~ | SettingsDialog- und Workbench-Entflechtung ausserhalb der Claudify-1-Overlay-/Chat-Dateien |
| ~~SPRINT-CLAUDIFY-2~~ | ~~done~~ | Feedback in Chat verlagern, Layout sidebar–chat–overlay–bench, Nachricht editieren, Projekt-Wissensbasis (graph_files), User-Memory Stufe 2 |
| ~~SPRINT-CLAUDIFY-3~~ | ~~done~~ | Artefakttyp-Editor als breiter Authoring-Workspace, generalisierte Type Drafts, semantische Picker, Impact-Preview, Validate-/Diff-Review |
| ~~SPRINT-CLAUDIFY-4~~ | ~~done~~ | Navigation Contract, Global Context Bar, Command Palette Phase 1, Shell-Seams |
| ~~SPRINT-CLAUDIFY-5~~ | ~~done~~ | Project Hub und Projektkarten mit Attention-, Briefing- und Next-Action-Signalen |
| ~~SPRINT-CLAUDIFY-6~~ | ~~done~~ | Registry as Operations Center: Default Queue View, Expert Layer, Workbench Bridge, English UI Audit |
| ~~SPRINT-CLAUDIFY-7~~ | ~~done~~ | AI-native Authoring Workspaces: AuthoringWorkspace-Shell, DraftProvenancePanel, DiffPreview, Workspace Skills Authoring, AuthoringScreen Integration |
| ~~SPRINT-CLAUDIFY-8~~ | ~~done~~ | Outcome Surfaces und strukturierte Ergebnisse: OutcomeCard, Summary-first Rendering, Command Palette Phase 2 |
| ~~SPRINT-CLAUDIFY-9~~ | ~~done~~ | Team Memory, Skills und Governance: Skills Execution, Team Pulse, Governance Review Flows, Output Standards |
| ~~SPRINT-CLAUDIFY-10~~ | ~~done~~ | Project Knowledge Parity: Projektdateien erhalten Preview, Suche und Prompt-Kontext analog zu Artefaktdateien |
| SPRINT-CLAUDIFY-11 | done | Test Center im Analyse-Bereich: Teststatus, kuratierte Suite-Ausfuehrung, Coverage Growth und regelmaessige Pruefpfade |

---

### Wave J — Analytics, Governance & API-Plattform *(Planungshorizont)*
**Ziel:** Nutzungsanalytics für Graph/Artefakt/User, Multi-Tenant-Governance (SCIM, Audit Trail), externalisierte API für Drittintegrationen. Quellen: `konzept.md` §12, `konzept-artefakt-system.md`.

| Feature-Cluster | Kerninhalt |
|----------------|-----------|
| Usage Analytics v1 | Graph-/Artefakt-/User-Aktivitätsdashboard (Admin), LLM-Cost-Tracking, Execution-Run-Statistiken |
| Multi-Tenant Governance | SCIM-Provisioning, Audit Trail (alle Admin- und Execute-Aktionen), Role-based Access Refinements |
| Externe API / Webhook-Plattform | Public API auf Basis des internen MCP-Contracts, Webhook-Subscriptions auf Artefakt-Events, API-Key-Management |
| AskMe v3 / Personalisierung | Persistentes Lernmodell auf Basis akzeptierter/abgelehnter Artefakte, nutzerspezifische Outcome-Lernschleife (Basis: `outcome_check` aus Sprint 8.8) |

---

## Sprint-Reihenfolge — kanonische Gesamtübersicht

### Wave A — Foundation & Core Knowledge — alle done
1. `SPRINT-N-FOUNDATION`
2. `SPRINT-2.0` – `SPRINT-2.11` (alle done)
3. `SPRINT-3.0` – `SPRINT-3.20` (alle done)
4. `SPRINT-RAG-0` – `SPRINT-RAG-4` + `SPRINT-RAG-Q` (alle done)

### Wave B — Platform Expansion & Formate — alle done
5. `SPRINT-4.0` – `SPRINT-4.16` (alle done)
6. `SPRINT-BULK-1` — done
7. `SPRINT-BULK-3` — done

### Wave C — Domainpacks v2 & LLM-Providerisierung — alle done
8. `SPRINT-5.1` – `SPRINT-5.12` (alle done)

### Wave D — Artifact Lifecycle & Research Generation — alle done
9. `SPRINT-6.1` – `SPRINT-6.7` (alle done)

### Wave E — Graph Intelligence & Collaboration — alle done
10. `SPRINT-7.2` – `SPRINT-7.9` (alle done)

### Wave F — Executable Artifacts Phase 1 & Google Drive — alle done
11. `SPRINT-8.1` — done (Action Contract Foundation)
12. `SPRINT-8.2` — done (Execute Runtime + Type Editor)
13. `SPRINT-8.3` — done (Plan-then-Execute + HR Flow)
14. `SPRINT-8.4` — done (Contract Compiler + Multi-Source)
15. `SPRINT-8.6` — done (Google Drive Productization)
16. `SPRINT-8.8` — done (Advanced Actions: derive, compare, outcome_check)

### Wave G — Execute Rollout & LLM Governance — laufend
17. `SPRINT-7.1` — done (LLM Routing v1)
18. `SPRINT-8.5` — done (Execute Rollout über alle Packs)
19. `SPRINT-8.7` — done (Executable Artifacts Foundation v1)
20. `SPRINT-BULK-2` — done (Bulk Review-UI: Einstiegspunkt & Trigger-Panel)

### Wave K — Claudify — abgeschlossen
21. `SPRINT-REFACTOR-APP` — done (App.tsx modularisieren, TKT-MOD-1–6; 1. April 2026)
22. `SPRINT-REFACTOR-BACKEND` — planned (chat.py Split, TKT-BMOD-1–5; separater Refactor, kein offener Claudify-Wave-Sprint)
23. `SPRINT-CLAUDIFY-0` — done (Display-Rename, Projektkarten, Memory 1a, TKT-CLF-1/2/6)
24. `SPRINT-CLAUDIFY-1` — done (Artefakt-Picker + 8 Backlog-Items, TKT-CLF-3/7–14)
25. `SPRINT-REFACTOR-FRONTEND-SHELLS` — done (SettingsDialog/Workbench entflechten)
26. `SPRINT-CLAUDIFY-2` — done (Chat-Layout-Kern + Wissensbasis, TKT-CLF-4/5/15–17; 3. April 2026)
27. `SPRINT-CLAUDIFY-3` — done (Artefakttyp-Editor Workspace, Type Drafts, Semantic Inputs, Save Review, TKT-CLF-18–21)
28. `SPRINT-CLAUDIFY-4` — done (Navigation Contract, Context Bar, Command Palette Phase 1, Shell-Seams, TKT-CLF-23–27)
29. `SPRINT-CLAUDIFY-5` — done (Project Hub / Projektkarten, Attention + Briefing + Next Action, TKT-CLF-28–30)
30a. `SPRINT-CLAUDIFY-6` — done (Registry as Operations Center, TKT-CLF-31–34; 3. April 2026)
30b. `SPRINT-CLAUDIFY-7` — done (AI-native Authoring Workspaces, TKT-CLF-35–38; 3. April 2026)
30c. `SPRINT-CLAUDIFY-8` — done (Outcome Surfaces, TKT-CLF-39–42; 4. April 2026)
30d. `SPRINT-CLAUDIFY-9` — done (Team Memory, Skills und Governance, TKT-CLF-43–46; 4. April 2026)
30e. `SPRINT-CLAUDIFY-10` — done (Project Knowledge Parity, TKT-CLF-47–49; 5. April 2026)
30f. `SPRINT-CLAUDIFY-11` — done (Test Center im Analyse-Bereich, TKT-CLF-50–52)

### Wave DC — DecisionControl MVP-first — laufend
30. `SPRINT-DC-1` — done (Scoring Engine & Kern-UI auf `options_comparison`)
31. `SPRINT-DC-2` — done (`dc-investment` + UC-1 Gold-Path)
32. `SPRINT-DC-5` — done (MVP-Closeout: Export, Outcome-Reminder, Pilot-Readiness)
33. `SPRINT-DC-3` — done (Post-MVP: `dc-strategy` + UC-2 Gold-Path)
34. `SPRINT-DC-4` — done (Post-MVP: `dc-hr-decision` + UC-3 Gold-Path)
35. `SPRINT-LOOPS-1` — done (Post-MVP: Loop Foundations, Outcome→Loop-Hooks, Kalibrierung)
36. `SPRINT-DC-6` — done (Outcome Review Phase 2 + Calibration Acceptance + Portfolio Outcome Patterns)
37. `SPRINT-DC-7` — done (Decision Hub: graph_role, Cross-Projekt-Decision-Artefakte, 5 Grafik-Typen, What-if-Sliders)
38. `SPRINT-DC-8` — done (QS-Closeout fuer DC-6/DC-7: source_artifacts-Persistenz, Analysis-Hydration, `min_options=1`-Semantik, Outcome-Review-UI und Demo-Rebuild)
39. `SPRINT-DC-9` — done (LLM Scoring Intelligence: suggest_scores, Scorecard-Chat, Criteria-Extraction, Domainpack-Hardening, Supply-Chain-Demo; TKT-DC-071–075)
40. `SPRINT-DC-10` — done (Confidence-Integration: `confidence`/`confidence_source`, Criterion-Confidence-Aggregation, Uncertainty-Band + Ranking-Stability)
41. `SPRINT-DC-11` — done (Graph Card Semantics: domainpack-gesteuerte Kartenvarianten, semantische Badges, Workbench-/Project-Card-Rendering)
42. `SPRINT-DC-12` — planned (Graph Card Affordances: feste Icon-/Chrome-Signale, Compact-Zoom-Hints, demo-feste Sichtbarkeit; TKT-DC-092–096)
43. `SPRINT-LOOPS-2` — done (Multi-Artifact-Loops: Rollenzuweisung, counterposition_and_judge, Judge-Persistierung)
44. `SPRINT-LOOPS-3` — done (Loop Templates + Chat Control + portfolio_prioritization + Content-Loop-Templates)
45. `SPRINT-LOOPS-4` — done (Workspace Loop Overview + Institutionelles Lernen + DC-Insights Panel)
46. `SPRINT-LOOPS-5` — done (Legal Loop Demo: Wahlprüfungsverfahren Sachsen 2024 — adversarial_review-Loop mit seed_demo_fastbreak)

---

## Offene Sprints (Stand 9. April 2026)

- `SPRINT-DC-12` — planned (Graph Card Affordances: feste Icon-/Chrome-Signale, Compact-Zoom-Hints und demo-feste Sichtbarkeit fuer DecisionControl-Karten)

`SPRINT-REFACTOR-BACKEND` bleibt als vorgelagerter Planungsblock in der Roadmap, hat aber noch kein operatives Sprint-Dokument nach `docs/templates/sprint-template.md`.

## Steuerentscheidungen (Stand 1. April 2026)

- `SPRINT-7.1` ist done (22. März 2026); Modellkatalog, 6 Task-Profile, Tenant-LLM-Policies, Routing-Resolver und Admin-UI sind abgeschlossen.
- `SPRINT-8.7` ist done (21. März 2026); generischer Artifact-Action-Execute-Kern, Execution Run Registry und `refresh`/`validate` als neue Actions sind abgeschlossen.
- `SPRINT-CLAUDIFY-0` ist done (1. April 2026); Display-Rename Graph→Projekt, `ProjectCardGrid.tsx`, Workspace-Karten-Startansicht und User-Memory Stufe 1a sind abgeschlossen.
- Wave G ist vollstaendig abgeschlossen: `SPRINT-8.5` done (Execute Rollout), `SPRINT-8.7` done (Executable Artifacts Foundation), `SPRINT-7.1` done (LLM Routing v1).
- `SPRINT-REFACTOR-APP` ist done (1. April 2026); sechs Komponenten extrahiert (`ArtifactOverlay`, `ChatDrawer`, `RegistryPanel`, `SettingsDialog`, `AuthModal`, `HomeModal`), Dead-Code bereinigt, `App.tsx` von 7.885 auf 6.999 Zeilen reduziert, TypeScript und 301/301 Tests grün.
- `SPRINT-CLAUDIFY-1` und `SPRINT-REFACTOR-FRONTEND-SHELLS` sind done (3. April 2026); `SPRINT-CLAUDIFY-8` ist done (4. April 2026); `SPRINT-CLAUDIFY-9` ist done (Team Memory, Skills und Governance, TKT-CLF-43–46; 4. April 2026); `SPRINT-CLAUDIFY-10` ist done (Project Knowledge Parity, TKT-CLF-47–49; 5. April 2026). Wave K ist vollständig abgeschlossen.
- Für Wave K werden Abhängigkeiten nach der ersten Refactoring-Welle ticketweise bewertet: Frontend-Tickets mit reiner `ArtifactOverlay`-/`ChatDrawer`-Abhängigkeit werden nicht mehr pauschal durch den gesamten `SPRINT-REFACTOR-APP` blockiert; Backend-nahe Chat-Änderungen bleiben separat gegen `SPRINT-REFACTOR-BACKEND` zu planen.
- Für den Backend-Zweig von Wave K gilt ab laufendem TKT-CLF-12 sowie den `chat.py`-Touchpoints von TKT-CLF-14 und TKT-CLF-11 eine strengere Sequenzregel: `SPRINT-REFACTOR-BACKEND` bleibt der richtige Entflechtungssprint, ist aber nicht als freier Same-File-Parallelstart in `chat.py` zu lesen. Kleine additive Änderungen können vorgezogen werden; größere Extraktionen in Feedback-/Generation-Blöcken sollen erst nach Stabilisierung der laufenden Claudify-Änderungen oder nach vorgeschaltetem BMOD-1 bis BMOD-3 starten.
- Empfohlene Reihenfolge in Wave K: `SPRINT-REFACTOR-FRONTEND-SHELLS` parallel zu laufendem TKT-BMOD-1 bis TKT-BMOD-3 und zu den stabilen Claudify-1-Frontend-Pfaden bearbeiten; Overlay-/Chat-nahe Folgearbeiten und `SPRINT-CLAUDIFY-2` bleiben danach sequenziert.
- Konkret bedeutet das: Frontend-Refactor und Backend-Refactor koennen weiterhin parallel laufen, aber innerhalb des Backend-Strangs sind TKT-CLF-12 und die grossen `chat.py`-Extraktionen aus `SPRINT-REFACTOR-BACKEND` jetzt sequenziert statt frei parallel.
- `SPRINT-CLAUDIFY-2` darf erst starten, wenn TKT-CLF-12 und TKT-CLF-14 aus CLAUDIFY-1 Track B entweder abgeschlossen oder auf dedizierte neue Module (post-BMOD-Split) umgelegt sind; CLF-17 berührt `chat.py` direkt und ist kein guter Parallelkandidat zu noch offenen TKT-CLF-12-Änderungen an denselben Stellen.
- Für Wave DC gilt dieselbe Regel: `ArtifactOverlay`-/`HomeModal`-nahe Tickets sind unabhängig planbar; Eingriffe in `App.tsx` oder backend-nahe Chat-Orchestrierung müssen explizit gegen `SPRINT-REFACTOR-APP` bzw. `SPRINT-REFACTOR-BACKEND` sequenziert oder auf bestehende Spezialrouten umgelegt werden.
- Fuer DecisionControl gilt zusaetzlich: MVP-Arbeit bleibt auf bestehende Artefakt- und Overlay-Pfade fokussiert. Loops sind kein Parallelpfad zum MVP, sondern ein nachgelagerter Ausbau nach dem ersten Produkt-/Pilotnachweis.
- `SPRINT-DC-1` soll den generischen Scoring-Kern bevorzugt ueber bestehende Artefakt-, Generate-, Compare- und Validate-Pfade verdrahten; freie Chat-Orchestrierung ist fuer den MVP kein Primärpfad.
- `SPRINT-6.6` ist done; graphweite Context-Rebalancierung, Research-Dataset-Pfad und kontrollierte Multi-Artefakt-Folgeläufe mit engem Zielmusterschnitt sind abgeschlossen.
- `SPRINT-5.10` ist done; LLM-Providerisierung v1 mit Runtime-Resolver, dedizierten Ops-Contracts und Policy-Fähigkeiten ist abgeschlossen.
- `SPRINT-5.11` ist done; Domainpacks v2 als Single-File-Contract, Portfolio-Refresh für Core, Innovation, HR, Autoren und Legal sind abgeschlossen.
- `SPRINT-5.12` ist done; Registry 2.0 mit Priorisierung, Zeitachsen und Review-Queues ist abgeschlossen.
- `SPRINT-7.2` und `SPRINT-7.3` sind done; Readability Analyzer, Safety Foundations und Bulk Readability Optimization sind abgeschlossen.
- `SPRINT-7.4` bis `SPRINT-7.6` sind done; Optimize-Review, selektives Apply, Collaboration-Presence MVP und Attention-Queue sind abgeschlossen.
- `SPRINT-7.7` ist done; Lifecycle-Tab, Dashboard-Read-Model und Compare-/Restore-Anker sind abgeschlossen.
- `SPRINT-7.8` ist done; explizite `generate`/`refresh`/`rebalance`-Operationssemantik und Text/Context-Checkpoints sind abgeschlossen.
- `SPRINT-7.9` ist done; graphgebundener Pack-Snapshot, packfremder-Typ-Guard und Runtime-Migration für AskMe/Generate/Execute sind abgeschlossen.
- `SPRINT-8.1` bis `SPRINT-8.4` sind done; Action Contract Foundation, Execute Runtime, Plan-then-Execute und Multi-Source Foundations sind abgeschlossen.
- `SPRINT-8.6` ist done (20. März 2026); Google Drive Tenant-Connector (OAuth), Sync-Pipeline, Folder-zu-Graph-Import, Admin-UI und E2E-Hardening sind abgeschlossen.
- `SPRINT-8.8` ist done (21. März 2026); `derive` als kanonische Artifact Action, `compare` und pilot `outcome_check` sind abgeschlossen.
- `SPRINT-BULK-1`, `SPRINT-BULK-2` und `SPRINT-BULK-3` sind done; Bulk Mode ist vollständig produktiv erreichbar.
- Empfohlene offene Reihenfolge Wave G: `SPRINT-8.5` (LLM-Routing-Guardrails durch SPRINT-7.1 bereits erfüllt).
- DecisionControl ist bis Ticketebene geplant, wird operativ aber nun MVP-first gefahren: `SPRINT-DC-1`, `SPRINT-DC-2` und `SPRINT-DC-5` bilden den ersten Lieferpfad; Strategy, HR und Loops folgen ausdruecklich danach.

---

## Konzept-Planungsstand (Stand 1. April 2026)

Legende: ✅ vollständig umgesetzt · 🔵 geplant, Tickets angelegt · 📦 archiviert

| Konzept | Status | Sprint-Lage |
|---|---|---|
| [konzept.md](konzept.md) | ✅ Master-Referenz | Querschnitt alle Wellen |
| [konzept-ux.md](konzept-ux.md) | ✅ done (inkl. Tutorial UX) | Wave A (SPRINT-2.11) + Wave B–E implizit |
| [konzept-sharing.md](konzept-sharing.md) | ✅ done | SPRINT-3.10–3.12 |
| [konzept-knowledge-graph.md](konzept-knowledge-graph.md) | ✅ Basis done (Semantisches Netz, Knowledge Fabric, RAG); IFTT geplant | Wave A (RAG-Track); Wave B (SPRINT-4.5 Grundlage); IFTT → Wave H |
| [konzept-graph-ux.md](konzept-graph-ux.md) | ✅ Readability + Collaboration MVP done; Co-Editing geplant | Wave E (SPRINT-7.2–7.6); Co-Editing → Wave H |
| [konzept-text-context.md](konzept-text-context.md) | ✅ done (Two-Pillar, Lifecycle, Operationssemantik) | Wave D (SPRINT-6.2–6.4); Wave E (SPRINT-7.8) |
| [konzept-domainpacks.md](konzept-domainpacks.md) | ✅ Basis + v2 done; Mikroplanung Phase C+D geplant | Wave B–C (SPRINT-3.x–5.12); Mikroplanung Phase C+D → Wave H |
| [konzept-artefakt-system.md](konzept-artefakt-system.md) | ✅ Foundation + Advanced Actions done; vollständige Run-Registry geplant | Wave D–F; Run-Registry → SPRINT-8.7 |
| [konzept-lifecycle-dashboard.md](konzept-lifecycle-dashboard.md) | ✅ done | Wave E (SPRINT-7.7) |
| [konzept-llm-routing.md](konzept-llm-routing.md) | ✅ Phase 1 done | SPRINT-7.1 done (Wave G) |
| [konzept-google-drive.md](konzept-google-drive.md) | ✅ v1 done; v2 (Schreibzugriff, erweiterte Governance) → Wave I | SPRINT-8.6 done |
| [konzept-claudify.md](konzept-claudify.md) | ✅ vollständig umgesetzt — Claudify-0 bis -11 abgeschlossen (inkl. Test Center, TKT-CLF-50–52 done, 9. April 2026) | Wave K |
| [konzept-decision-control.md](konzept-decision-control.md) | 🟡 laufende Produktlinie — MVP, Outcome Review, Decision Hub, LLM Score-Assist, Confidence und Graph Cards umgesetzt; weitere Ausbaupfade geplant | Wave DC: SPRINT-DC-1–12, SPRINT-LOOPS-4 |
| [konzept-add-graph-card-affordances.md](konzept-add-graph-card-affordances.md) | 🟡 geplant — staerkere visuelle Semantik fuer DC-Graph-Karten mit festen Affordance-Tokens | SPRINT-DC-12 |
| [konzept-add-loops.md](konzept-add-loops.md) | ✅ Phasen 1–5 umgesetzt — Artifact Loop MVP, Multi-Artifact, Templates/Chat, Workspace-Übersicht und Legal Demo abgeschlossen | SPRINT-LOOPS-1–5 |
