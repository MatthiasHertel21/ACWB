# AI Workbench — Use Case Catalog

> **Stand:** 28. Februar 2026  
> **Gesamt:** 180 Use Cases  
> **Basis:** konzept.md  
> **Scope:** MVP + Phase 1–2  
> Alle Use Cases referenzieren Konzept-Abschnitte per `§<Nr>`.

---

## Legende

| Feld | Bedeutung |
|---|---|
| **ID** | Eindeutige Kennung (UC-NNN) |
| **Status** | `MVP` \| `Phase 1` \| `Phase 2` \| `Phase 3` |
| **Rollen** | Betroffene RBAC-Rollen |
| **Vorbedingungen** | Systemzustand vor Ausführung |
| **Schritte** | Minimale Aufrufsequenz |
| **Akzeptanzkriterien** | Prüfbare Done-Bedingungen |
| **Refs** | Konzept-Abschnitte + ref-IDs |

---

## 1) Onboarding & Zero-Click-Start

### UC-001 — Self-Signup Trial → sofort nutzbarer Workspace
**Status:** MVP  
**Rollen:** (anonym → member)  
**Beschreibung:** Ein neuer User meldet sich per E-Mail/Passwort an und landet direkt im produktiven Zustand.  
**Vorbedingungen:** Kein bestehender Account.  
**Schritte:**
1. `POST /auth/register` (email, password)

**Akzeptanzkriterien:**
- Trial-Tenant wird automatisch angelegt (`plan = trial`)
- Default-Variant + `enterprise-core-2026` Domainpack zugewiesen
- Default-Workspace + Default-Graph werden automatisch erstellt
- User wird automatisch als `member` in den Tenant eingeloggt
- Response enthält `default_workspace_id`, `default_graph_id`, `default_variant_id`
- Erster Login zeigt nicht-leeren Graph (Beispiel-Artefakte)

**Refs:** §5 Multi-Tenant, §7.2.1 Auth, §12 Domainpacks

---

### UC-002 — Zero-Click-Start: Default-Graph mit Beispiel-Artefakten
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nach Signup ist der Graph nicht leer.  
**Vorbedingungen:** Frisch angelegter Trial-Tenant.  
**Schritte:**
1. Login nach Signup

**Akzeptanzkriterien:**
- Graph enthält mindestens 4–6 Beispiel-Artefakte (u. a. `strategy_outline`, `decision_doc`, `solution_space`)
- Mindestens 2 blaue und 2 graue Elemente sind sichtbar
- Semantischer Zoom Level 2 zeigt sinnvolle Struktur
- Plan-Panel zeigt ersten Execution-Plan-Step

**Refs:** §3.3 Artefakt-Katalog, §4.2 Blau/Grau, §4.3 Semantischer Zoom

---

### UC-003 — Erster Chat-Wunsch → Operational Model + Spiegelung
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Erste Nachricht nach Onboarding wird korrekt interpretiert.  
**Vorbedingungen:** User im Default-Graph.  
**Schritte:**
1. Chat: `„Ich möchte unsere IT-Landschaft vereinfachen."`

**Akzeptanzkriterien:**
- Operational Model (Revision 1) wird persistiert
- Spiegelung erscheint im Chat (`„Du möchtest die IT-Landschaft vereinfachen…"`)
- Graph zeigt erste blaue Nodes + graue Vorschläge
- `active_operational_model_id` wird auf Graph und Session gesetzt

**Refs:** §11 Interpretation Layer, §11.1 Operational Model Contract, §4.2 Blau/Grau

---

### UC-004 — TTFV-Messung startet korrekt
**Status:** MVP  
**Rollen:** member (gemessen), `central_ai_admin` (Telemetrie-Zugriff)  
**Beschreibung:** KPI wird exakt ab Login gemessen.  
**Vorbedingungen:** Frischer Trial-User.  
**Schritte:**
1. Login → erstes `approved` Artefakt

**Akzeptanzkriterien:**
- TTFV-Start-Timestamp = Login-Zeitpunkt
- TTFV-Ende = Zeitpunkt, an dem erstes `strategy_outline` oder `decision_doc` den Status `approved` erhält
- Wert wird in Telemetrie gespeichert (tenant-spezifisch)

**Refs:** §15 Acceptance Criteria (TTFV), §9 Datenmodell

---

### UC-005 — Trial-Tenant hat korrektes Default-Domainpack
**Status:** MVP  
**Rollen:** System (automatisch)  
**Beschreibung:** Automatische Zuweisung des richtigen Packs.  
**Vorbedingungen:** Trial-Signup abgeschlossen (UC-001).  
**Schritte:** (automatisch bei Signup)

**Akzeptanzkriterien:**
- `variants.settings_json.domainpack = "enterprise-core-2026"` (Legacy-Alias)
- `variants.settings_json.domainpacks.base = "enterprise-core-2026"` (Canonical v0)
- Artefakt-Typen und Ontology sind verfügbar
- Personal Expert wird mit diesem Pack initialisiert

**Refs:** §12 Domainpacks, §5 Multi-Tenant

---

### UC-006 — Enterprise-Invite + OIDC-Mapping
**Status:** MVP  
**Rollen:** `tenant_admin`, member (Eingeladener)  
**Beschreibung:** Einladung zu bestehendem Enterprise-Tenant.  
**Vorbedingungen:** Bestehender Enterprise-Tenant, gültige Einladungs-URL.  

**Akzeptanzkriterien:**
- Invite akzeptieren → User wird `member` im angegebenen Tenant/Variant
- Bei passender E-Mail-Domain: Auto-Join ohne weiteren Klick
- Kein Zugriff auf fremde Tenants

**Refs:** §7.2.1 Auth/OIDC, §5.1 Trennungsprinzip, §10.0 Auth API

---

## 2) Wish-getriebener Chat & Operational Model

### UC-007 — Natürlicher Wunsch → korrekte Interpretation
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** `„Ich möchte prüfen, ob diese Idee Potenzial hat."`  

**Akzeptanzkriterien:**
- `goal_model.objective = evaluate_opportunity`
- `intent.label = explore` mit `confidence > 0.7`
- Spiegelung erscheint innerhalb von 2 Sekunden
- Execution Plan enthält mindestens `„solution_space generieren"`

**Refs:** §11 Interpretation Layer, §11.1 Operational Model, §15 Acceptance Criteria

---

### UC-008 — Mehrdeutiger Wunsch → adaptive Nachfrage
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** `„Mach das besser."`  

**Akzeptanzkriterien:**
- System fragt nach Kontext (`„Welches Artefakt meinst du?"`)
- Nach Antwort wird neues Operational Model (Revision +1) erzeugt
- `interpretation_confidence < 0.6` → mehr Spiegelung

**Refs:** §11 Interpretation Layer (Wish Interpreter), §11.1 Normative Definitionen

---

### UC-009 — Operational Model als Snapshot
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Jede Interpretation ist versioniert.  

**Akzeptanzkriterien:**
- Neuer `operational_models`-Eintrag mit `revision`, `status=active`, `supersedes_operational_model_id`
- `active_operational_model_id` auf Graph/Session aktualisiert
- `GET /operational-models/{id}` liefert vollständigen JSON-Contract

**Refs:** §9 Datenmodell (operational_models), §10.8 Operational Model API, §11.1

---

### UC-010 — Readiness-Gaps im Plan-Panel
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Fehlende Voraussetzungen werden angezeigt.  

**Akzeptanzkriterien:**
- Plan-Panel zeigt `„Readiness-Gap: tradeoffs_documented = false"`
- Blocked-Step mit `blocked_reason` und vorgeschlagener Aktion

**Refs:** §11.1 Operational Model (readiness_gaps), §4.5 (MVP UX Plan-Panel)

---

### UC-011 — Execution Plan Top-3-Steps live
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Immer die nächsten 3 Schritte sichtbar.  

**Akzeptanzkriterien:**
- Kompaktes Panel zeigt Step-ID, Kind, Status, `blocked_reason`
- Bei `done` verschwindet Step automatisch
- Bei `blocked` erscheint eine klickbare Folgeaktion

**Refs:** §11.1 Execution Plan, §4.5 MVP Plan-Panel UX

---

### UC-012 — Korrektur der Interpretation
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nutzer sagt `„Nein, ich meinte die Kostenstruktur."`  

**Akzeptanzkriterien:**
- Neues Operational Model (Revision +1)
- Altes Model wird `superseded`
- Graph wird entsprechend angepasst (Undo-fähig)

**Refs:** §11.1 Lifecycle, §4.2 Undo, §9 operational_models

---

## 3) Live-Strukturierung (Blau/Grau)

### UC-013 — Chat → blaue + graue Elemente gleichzeitig
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Eine Nachricht erzeugt beides.  

**Akzeptanzkriterien:**
- `graph_patch.confirmed` enthält Nodes/Edges/Artefakte
- `graph_patch.proposed` enthält Vorschläge
- UI rendert blau sofort, grau gestrichelt

**Refs:** §4.2 Blau/Grau, §11.2 GraphPatch Schema

---

### UC-014 — Graues Artefakt per Klick bestätigen
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nutzer klickt auf graues Element.  

**Akzeptanzkriterien:**
- Status wechselt von `proposed` → `confirmed`
- Neuer `trace_id` + Undo-Token
- Artefakt wird persistent

**Refs:** §4.2 Blau/Grau, §4.5 Kontextmenü (Bestätigen), §9 artifacts

---

### UC-015 — Auto-Confirm + Undo
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Jede AI-Änderung ist sofort gespeichert.  

**Akzeptanzkriterien:**
- `undo.undo_token` wird zurückgeliefert
- `POST /traces/{id}/undo` rollt exakt zurück
- Mindestens 20 Undo-Schritte pro Workspace (session-übergreifend)

**Refs:** §4.2 Undo-Policy, §10.9 Undo API, §9 trace_events

---

### UC-016 — Graue Vorahnung verdichtet sich
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Bei fortgesetztem Chat werden graue Elemente stabil.  

**Akzeptanzkriterien:**
- Nach 2–3 Folgenachrichten werden vorgeschlagene Nodes blau
- Kein Datenverlust bei Verdichtung

**Refs:** §4.2 Horizont-Verhalten

---

### UC-017 — Unapproved Artefakt im Kontext
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** `persisted_unapproved` fließt reduziert ein.  

**Akzeptanzkriterien:**
- Gewichtung = 0.5 (konfigurierbar per tenant policy)
- Im PromptAssembler als `unapproved` markiert
- Bei `context_query` wird standardmäßig zuerst `context` und danach `body` ausgegeben (klar getrennt)

**Refs:** §4.2 Default-Statusregel, §11 PromptAssembler

---

### UC-018 — Undo über mehrere Sessions
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** User schließt Browser, kommt zurück, Undo funktioniert.  

**Akzeptanzkriterien:**
- Ring-Buffer persistiert pro Workspace
- Ältere Steps bleiben Undo-fähig (mind. 12)

**Refs:** §4.2 Undo-Policy, §10.9 Undo API

---

## 4) Graph-Navigation & Semantischer Zoom

### UC-019 — Semantischer Zoom steuert Kontext
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Zoom Level 1 vs. Level 4.  

**Akzeptanzkriterien:**
- Level 1: nur grobe Cluster
- Level 4: alle Nodes/Edges + detaillierter AI-Kontext
- PromptAssembler erhält exakt den sichtbaren Slice

**Refs:** §4.3 Semantischer Zoom, §11 PromptAssembler

---

### UC-020 — Fokus-Artefakt + Fokus-Graph
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Per Klick oder Shortcut.  

**Akzeptanzkriterien:**
- Graph zentriert + highlightet
- Sidepanel zeigt Detail-Tabs (`Preview`, `Context`, `Trace`)
- Artefakt-Detail-Overlay zeigt unter dem Body eine eigene `Context`-Section mit separatem Save (ohne zusätzliche Tab-Pflicht)

**Refs:** §4.1 Fokusartefakt, §4.1 Sidepanel-Struktur, §4.5 Kontextmenü (Fokus setzen)

---

### UC-021 — Multi-Graph-View
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Mehrere Graphen gleichzeitig.  

**Akzeptanzkriterien:**
- View enthält mehrere Graphen
- Aktiver Graph visuell hervorgehoben
- Wechsel per Klick/Tastenkürzel

**Refs:** §4.1 Multi-Graph-View, §4.1 Graph-Navigation

---

### UC-022 — Semantische Graph-Suche
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Suche nach `„Kostenreduktion"`.  

**Akzeptanzkriterien:**
- Treffer mit `„Warum gefunden"`-Hinweis
- Klick → Vorschau-Sidepanel rechts
- Sprung zum Graph + Fokus-Artefakt

**Refs:** §4.1 Suche, §4.1 Vorschau-Container, §4.4 Navigation

---

### UC-023 — Rename-Propagation
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Graph umbenennen.  

**Akzeptanzkriterien:**
- Automatische Sync innerhalb des aktiven Graphen
- Option `„auch in verbundenen Graphen"` mit Bestätigung
- Change-Typ `rename_propagation` im Trace

**Refs:** §4.1 Rename-Sync, §4.1 Audit-Markierung

---

### UC-024 — Human-Scale Cluster-Split
**Status:** Phase 2  
**Rollen:** System (automatisch)  
**Beschreibung:** >40 Artefakte in einem Cluster.  

**Akzeptanzkriterien:**
- Automatisches rekursives Splitten
- Neue Sub-Graphen erhalten AI-Namen
- Cluster <8 werden nicht gesplittet

**Refs:** §3.1 Cluster-Splitting, §4.1 Naming

---

## 5) Artefakt-Erzeugung & Manipulation

### UC-025 — First-Value Artefakt (strategy_outline / decision_doc)
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Erstes bestätigtes Artefakt zählt für TTFV.  

**Akzeptanzkriterien:**
- Artefakt wird als `approved` markiert
- TTFV wird gestoppt und protokolliert

**Refs:** §15 Acceptance Criteria (TTFV), §9 artifacts

---

### UC-026 — Hybrid-Bearbeitung
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Inline + Chat gleichzeitig.  

**Akzeptanzkriterien:**
- Auto-Save nach 2–3 Sekunden Idle
- Chat-Kommando `update title "Neuer Titel"` wirkt sofort
- Default-Targeting: Wenn kein Ziel explizit genannt ist, wirkt ein Chat-Kommando auf das Fokus-Artefakt
- Wenn das Ziel-Artefakt von einem anderen User gelockt ist: keine verdeckte Änderung am Artefakt; Eingabe wird als Feedback gespeichert
- „Feedback verarbeiten“: genau ein Feedback-Item kann ausgewählt und vom System in das Artefakt integriert werden (Trace/Undo + Audit)

**Refs:** §4.4 Navigation, §3.3 Artefakt-Parameter

---

### UC-027 — Parametrische Artefakte
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Owner, Confidence, Scope ändern.  

**Akzeptanzkriterien:**
- Änderung per UI und per Chat (`set owner @max`)
- Wird als Change-Batch versioniert

**Refs:** §3.3 Artefakt-Parameter, §9 artifacts, §4.5 Kontextmenü (Bearbeiten)

---

### UC-028 — Research Dataset Artefakt
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Artefakt mit Evidence-Liste.  

**Akzeptanzkriterien:**
- Jede Einheit hat `evidence`-Array mit `ref:source:<id>` + Quote
- Klickbare Evidence öffnet Source-Vorschau

**Refs:** §3.3 Artefakt-Katalog (`research_dataset`), §6.4 Deep Research, §15 Evidence

---

### UC-029 — Automatisierter Artefakt-Entwurf
**Status:** Phase 2  
**Rollen:** `tenant_admin`  
**Beschreibung:** `„Erstelle neuen Artefakt-Typ 'Risk Matrix'."``  

**Akzeptanzkriterien:**
- AI liefert Schema, Präsentation, Prompt-Repr, Expert-Zuordnung
- Aktivierung per Domainpack-Konfiguration

**Refs:** §12 Domainpacks, §3.3 Artefakt-Katalog

---

### UC-030 — Invention-Artefakte (solution_space + Matrix)
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Trade-offs werden korrekt dargestellt.  

**Akzeptanzkriterien:**
- Matrix-View mit Vergleichsspalten
- Edges `tradeoff_with`, `satisfies`, `violates`

**Refs:** §3.2 Node/Edge-Typen, §3.3 Artefakt-Katalog (`solution_space`)

---

## 6) Artefakt-Lifecycle, Freigabe & Projektplan

### UC-031 — Freigabe-Gate
**Status:** MVP  
**Rollen:** member, `tenant_admin`  
**Beschreibung:** Nachgelagerte Schritte warten auf Approve.  

**Akzeptanzkriterien:**
- `approval_status = approved` erforderlich
- Blocked-Step zeigt `„Freigabe ausstehend"`

**Refs:** §9.1 Status-Enums (`approval_status`), §11.1 Execution Plan, §4.5 Kontextmenü (Freigeben)

---

### UC-032 — Makro- + Mikro-Pläne
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Verknüpfte Pläne.  

**Akzeptanzkriterien:**
- `project_plan` koordiniert Artefakt-Reihenfolge
- Jedes Artefakt hat eigenen `micro_plan`

**Refs:** §3.3 Artefakt-Katalog (`project_plan`), §11.1 Operational Model

---

### UC-033 — Versionsspur & Restore
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Änderungen als Batches.  

**Akzeptanzkriterien:**
- `GET /artifacts/{id}/versions` zeigt Diff
- Restore setzt exakten früheren Zustand

**Refs:** §10.5 Artifacts API, §4.2 Undo, §9 trace_events

---

### UC-034 — Manuelle Milestones
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Nutzer setzt Milestone.  

**Akzeptanzkriterien:**
- Milestone erscheint im Artefakt und im Plan-Panel
- Eintrag `„Mehr… → Milestone setzen"` aus Kontextmenü erreichbar (§4.5)

**Refs:** §4.5 Kontextmenü (Mehr…), §9 artifacts

---

### UC-035 — Feedback → Knowledge-Item
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Rating 4/5 + Kommentar.  

**Akzeptanzkriterien:**
- Neues `knowledge_item` wird sofort aktiv
- Verlinkt zu Expert + Artefakt-Typ + User

**Refs:** §9 knowledge_items, §8 Personal Expert

---

### UC-036 — Knowledge-Item deaktivieren/reaktivieren
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** `„Das war falsch."`  

**Akzeptanzkriterien:**
- Item wird `deactivated`
- Nutzer kann reaktivieren + optional Grund angeben

**Refs:** §9 knowledge_items, §8 Personal Expert

---

## 7) Knowledge Intake & Connectors

### UC-037 — File-Upload → Embeddings
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** PDF hochladen.  

**Akzeptanzkriterien:**
- Chunking + pgvector Embeddings (tenant-isoliert, HNSW-Index)
- Doc erscheint als `source`-Node

**Refs:** §6.1 Upload-Ingestion, §7.3 pgvector, §9 knowledge_docs

---

### UC-038 — Google Drive Sync (Whitelist)
**Status:** Phase 3  
**Rollen:** `tenant_admin`  
**Beschreibung:** Ordner auswählen → Sync.  

**Akzeptanzkriterien:**
- Nur whitelisted Ordner werden ingestiert
- Trace mit Quellenliste

**Refs:** §6.2 Connectors, §9 knowledge_sources (`type = google_drive`)

---

### UC-039 — Glossary beeinflusst Prompting
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Term `„OKR"` im Glossary.  

**Akzeptanzkriterien:**
- Synonym-Expansion im PromptAssembler
- Höheres Ranking bei Suche

**Refs:** §6.3 Glossary, §11 PromptAssembler, §10.11 Glossary API

---

### UC-040 — Guideline in Quality-Check
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** `„Decision Doc muss §12 einhalten."`  

**Akzeptanzkriterien:**
- Check wird in `missing_requirements` angezeigt
- Artefakt zeigt Guideline-Referenz (`ref:guideline:<id>`)

**Refs:** §6.3 Guidelines, §11 PromptAssembler, §10.11 Guidelines API

---

### UC-041 — Source-Node im Graph
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Wissen wird verlinkt.  

**Akzeptanzkriterien:**
- Edge `cites` oder `supports` vom Artefakt zur Source

**Refs:** §3.1 Dependency Model, §6.1 Governance, §9 knowledge_sources

---

### UC-042 — Retention & Purge
**Status:** Phase 4  
**Rollen:** `tenant_admin`  
**Beschreibung:** Tenant setzt Retention = 30 Tage.  

**Akzeptanzkriterien:**
- Nach 30 Tagen Soft-Delete → Purge löscht Chunks/Embeddings vollständig
- Soft-Delete via `deleted_at TIMESTAMPTZ` (§9.1 Konvention)

**Refs:** §9.1 Soft-Delete-Konvention, §14 Phase 4 Retention/Purge

---

## 8) Deep Research & Research Datasets

### UC-043 — Deep Research starten
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Chat: `deep_research Marktanalyse E-Autos 2026`  

**Akzeptanzkriterien:**
- Job wird queued (`research_runs`, `status = pending`)
- Trace + Cost wird protokolliert (`cost_credits`)

**Refs:** §6.4 Deep Research, §9 research_runs, §10.13 Research API

---

### UC-044 — Research Dataset als Artefakt
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Output wird als `research_dataset` angelegt.  

**Akzeptanzkriterien:**
- Startet als `persisted_unapproved` (grau)
- Enthält Evidence-Liste

**Refs:** §6.4, §3.3 Artefakt-Katalog, §9 research_datasets

---

### UC-045 — Apply Research → GraphPatch
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** `POST /research/runs/{id}/apply`  

**Akzeptanzkriterien:**
- Liefert `graph_patch` mit Nodes/Edges/Artefakten
- Undo-fähig (Undo-Token wird zurückgeliefert)

**Refs:** §10.13, §11.2 GraphPatch Schema, §4.2 Undo

---

### UC-046 — Approve Dataset
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Nutzer gibt frei.  

**Akzeptanzkriterien:**
- Gewichtung springt von 0.5 → 1.0
- Dataset wird in zukünftigen Prompts voll verwendet

**Refs:** §6.4, §11 PromptAssembler, §4.5 Kontextmenü (Freigeben)

---

### UC-047 — Evidence-Pflicht
**Status:** Phase 1  
**Rollen:** System (Validierung)  
**Beschreibung:** Jede Aussage hat Quelle.  

**Akzeptanzkriterien:**
- Kein Dataset ohne `evidence`-Array
- Klick auf Evidence öffnet Quote + Source-Link

**Refs:** §6.4 Evidence-Pflicht, §15 Evidence Acceptance Criteria

---

### UC-048 — Freshness & Refresh
**Status:** Phase 2  
**Rollen:** member  
**Beschreibung:** Dataset wird 7 Tage alt.  

**Akzeptanzkriterien:**
- `freshness_score` wird angezeigt
- `POST /datasets/{id}/refresh` erzeugt neue Version

**Refs:** §6.4, §9 research_datasets, §10.13 Datasets API

---

## 9) Persönlicher Expert & Orchestrierung

### UC-049 — Neuer Nutzer → Personal Expert
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Erste Interaktion.  

**Akzeptanzkriterien:**
- Expert fragt bei Unklarheit nach
- Lernt aus Antworten und hält ein **privates, editierbares Profil** pro `(User × Tenant)` als Markdown fest
- Profil ist nur für den User sichtbar/editierbar (keine anderen Workspace-User lesen es)

**Refs:** §8 Personal Expert, §9 knowledge_items

---

### UC-050 — Delegation an Spezial-Expert
**Status:** Phase 2  
**Rollen:** member  
**Beschreibung:** Personal Expert delegiert.  

**Akzeptanzkriterien:**
- Transparenz: `„Ich frage den Finance-Expert…"`
- Ergebnis wird aggregiert

**Refs:** §8 Expert-Delegation, §12 Domainpacks

---

### UC-051 — Capability-Score Update
**Status:** Phase 2  
**Rollen:** member  
**Beschreibung:** Feedback nach Artefakt.  

**Akzeptanzkriterien:**
- Score für diesen Expert × Typ wird aktualisiert
- Nächstes Ranking berücksichtigt Score

**Refs:** §8 Capability-Score, §9 expert_instances

---

### UC-052 — Trainingsmodus
**Status:** Phase 2  
**Rollen:** member  
**Beschreibung:** User erklärt Regel im Settings.  

**Akzeptanzkriterien:**
- Regel wird gespeichert (als `knowledge_item`)
- Nächster Run befolgt die Regel

**Refs:** §8 Trainingsmodus, §4.4 Settings, §9 knowledge_items

---

### UC-053 — Expert-Sharing
**Status:** Phase 3  
**Rollen:** `tenant_admin`  
**Beschreibung:** Tenant-Admin veröffentlicht Expert als `tenant`.  

**Akzeptanzkriterien:**
- Andere Nutzer können abonnieren
- Live-Referenz (keine Kopie)

**Refs:** §8 Expert-Sharing, §5 Multi-Tenant

---

### UC-054 — MCP-Expert Integration
**Status:** Phase 3  
**Rollen:** `tenant_admin`  
**Beschreibung:** Externer MCP-Expert wird aktiviert.  

**Akzeptanzkriterien:**
- Erscheint im Catalog
- Wird delegiert (Scope + Audit erhalten)

**Refs:** §8 MCP-Integration, §10 API, §7.3 Observability

---

## 10) Enterprise Governance, Undo, Trace & Edge Cases

### UC-055 — Tenant/Variant Isolation
**Status:** MVP  
**Rollen:** alle  
**Beschreibung:** User in Tenant A kann Tenant B nicht sehen.  

**Akzeptanzkriterien:**
- Alle Queries filtern strikt `tenant_id + variant_id`
- Retrieval/Embeddings/Credits bleiben isoliert

**Refs:** §5.1 Trennungsprinzip, §5.3 Isolation pgvector

---

### UC-056 — Tenant-Admin Rechte
**Status:** MVP  
**Rollen:** `tenant_admin`  
**Beschreibung:** Admin wechselt Domainpack.  

**Akzeptanzkriterien:**
- `PATCH /tenants/{id}/variants/{id}/domainpack` funktioniert
- Quotas + Audit-Ansicht funktionieren

**Refs:** §10.10 Admin API, §5 Multi-Tenant, §7.2 RBAC

---

### UC-057 — Undo über Sessions
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** 15 Schritte zurück.  

**Akzeptanzkriterien:**
- Funktioniert nach Browser-Neustart
- Ring-Buffer zeigt verbleibende Steps

**Refs:** §4.2 Undo-Policy (mind. 20 Schritte), §10.9 Undo API

---

### UC-058 — Write-Guardrails
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Gmail senden.  

**Akzeptanzkriterien:**
- Immer `confirm_before_execute`
- Idempotency-Key + redacted Log

**Refs:** §10 API Conventions (Idempotency-Key), §6.2 Connectors (write-Guardrails)

---

### UC-059 — Zyklus-Auflösung
**Status:** Phase 2  
**Rollen:** System  
**Beschreibung:** Zyklische Abhängigkeit.  

**Akzeptanzkriterien:**
- Best-Effort-Heuristik löst auf
- Notiz `„Zyklus automatisch aufgelöst"` im Trace

**Refs:** §3.1 Dependency Model, §9 trace_events

---

### UC-060 — Cluster-Splitting Edge-Case
**Status:** Phase 2  
**Rollen:** System  
**Beschreibung:** 45 Artefakte in einem Cluster.  

**Akzeptanzkriterien:**
- Automatisches rekursives Split
- Neue Cluster <40 und >7 Artefakte
- Menschliche mentale Übernahme möglich

**Refs:** §3.1 Cluster-Splitting, §4.1 Naming, UC-024

---

## 21) Progressive Onboarding & Learnability – Vertiefung

### UC-121 — Onboarding-Stufe 1 → nur Chat sichtbar
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Erststart zeigt minimalen Modus.  

**Akzeptanzkriterien:**
- Graph ist als kleine Minimap dargestellt
- Plan-Panel ist komplett ausgeblendet
- Keine Sidepanel-Tabs sichtbar
- Chat-Eingabe funktioniert sofort

**Refs:** §4.5 MVP UX Flow, §4.8 Registry Views (Navigation), §15 UX-Kriterien

---

### UC-122 — Übergang Stufe 1 → Stufe 2 bei erstem Artefakt
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Erstes Artefakt triggert Graph-Öffnung.  

**Akzeptanzkriterien:**
- Graph wechselt automatisch von Minimap zu voller Ansicht
- Blau/Grau-Ersthinweis-Tooltip erscheint genau einmal
- Tooltip wird nach Dismiss in `localStorage` gespeichert

**Refs:** §4.2 Blau/Grau, §4.3 Semantischer Zoom, §4.5 UX-Flow

---

### UC-123 — Stufe 3 → Sidepanel öffnet sich beim ersten Artefakt-Klick
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nutzer klickt erstmals auf ein Artefakt.  

**Akzeptanzkriterien:**
- Sidepanel öffnet sich automatisch (rechts)
- Kontextmenü-Hinweis `„Rechtsklick für mehr Optionen"` erscheint
- Hinweis verschwindet nach erstem Rechtsklick

**Refs:** §4.1 Sidepanel-Struktur, §4.5 Kontextmenü, §15 UX-Kriterien

---

### UC-124 — Stufe 4 → Plan-Panel erscheint bei erstem Execution Plan
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Erste AI-Response mit Plan.  

**Akzeptanzkriterien:**
- Plan-Panel wird sichtbar (oben oder unten, je Layout)
- Zeigt mindestens Top-1–3 Steps
- Blocked-Step zeigt `blocked_reason` und eine Aktion

**Refs:** §4.5 Plan-Panel, §11.1 Execution Plan

---

### UC-125 — Stufe 5 → voller Modus nach erstem approved Artefakt
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** TTFV erreicht → alle UI-Elemente frei.  

**Akzeptanzkriterien:**
- Layer-Toggles, Zoom-Steuerung, Kontextmenü vollständig sichtbar
- Zoom-Ersthinweis erscheint genau einmal beim ersten Zoom
- Onboarding-Stage wird auf 5 fixiert

**Refs:** §4.3 Semantischer Zoom, §4.5 UX-Flow, §15 TTFV

---

### UC-126 — Manueller Onboarding-Reset aus Settings
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nutzer will Onboarding neu erleben.  

**Akzeptanzkriterien:**
- Settings → `Tutorial zurücksetzen` setzt den Tutorial-Fortschritt auf den Anfangszustand zurück
- Welcome-Panel und Tutorial-Chip werden wieder sichtbar, auch wenn sie zuvor lokal ausgeblendet waren
- Bereits gesammelte Challenge-Abschlüsse, XP und Unlocks werden zurückgesetzt
- Alle anderen UI-Präferenzen bleiben erhalten

**Refs:** §4.4 Settings, §4.5 UX-Flow

---

### UC-127 — Onboarding überspringen per `Vollständige Ansicht`-Link
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nutzer möchte sofort alles sehen.  

**Akzeptanzkriterien:**
- Link setzt `onboarding_stage = 5`
- Alle UI-Elemente werden sofort sichtbar
- Kein erneuter Hinweis mehr

**Refs:** §4.5 UX-Flow

---

### UC-128 — Onboarding-Status bleibt geräteübergreifend unabhängig
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Neuer Browser / neues Gerät.  

**Akzeptanzkriterien:**
- Auf neuem Gerät startet Onboarding bei Stufe 1
- Auf altem Gerät bleibt Stufe erhalten (`localStorage`)

**Refs:** §4.4 Settings, §4.5 UX-Flow

---

### UC-129 — Ersthinweis `Why?`-Button im Sidepanel
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nutzer öffnet Sidepanel bei Artefakt.  

**Akzeptanzkriterien:**
- `Why?`-Button ist prominent sichtbar (Stufe 1)
- Klick öffnet Kurz-Erklärung (1–2 Sätze)
- Button bleibt nach Dismiss sichtbar

**Refs:** §4.1 Sidepanel, §4.5 Onboarding-Hinweise

---

### UC-130 — Progressive Onboarding respektiert prefers-reduced-motion
**Status:** MVP  
**Rollen:** member  
**Beschreibung:** Nutzer hat reduzierte Animationen aktiviert.  

**Akzeptanzkriterien:**
- Alle Onboarding-Übergänge (Fade, Slide) werden deaktiviert
- Hinweise erscheinen sofort ohne Animation

**Refs:** §4.5 UX-Flow, §15 Accessibility

---

## 22) Artifact Registry Views

### UC-131 — Öffnen der Registry-View pro Artefakt-Typ
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Aus Graph → `Alle [Typ] anzeigen`.  

**Akzeptanzkriterien:**
- Öffnet gefilterte Tabellenansicht für diesen Typ
- Filter sind voreingestellt (`Typ = aktueller Artefakt-Typ`)
- Toggle `Graph ↔ Registry` wechselt hin und her

**Refs:** §4.8 Artifact Registry Views, §10.1 Views API

---

### UC-132 — Filterung in Registry-View (Status, Owner, Due)
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Nutzer filtert nach `open decisions`.  

**Akzeptanzkriterien:**
- Filter `status = draft|in_review` + `artifact_type = decision_doc` möglich
- Filter bleiben bei Wechsel Graph ↔ Registry erhalten
- Filter sind bookmarkbar (URL-Parameter)

**Refs:** §4.8 Registry Views, §10.1 Views API

---

### UC-133 — Bulk-Approve aus Registry-View
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Mehrere Artefakte auswählen → Approve.  

**Akzeptanzkriterien:**
- Checkbox-Selektion möglich
- Bulk-Aktion `Approve selected` setzt `approval_status = approved`
- Aktion wird als Batch-Trace protokolliert

**Refs:** §4.8 Registry Views, §9 trace_events, §10.5 Artifacts API

---

### UC-134 — Registry-View zeigt TTFV-relevante Artefakte prominent
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Entscheidungsrelevante Typen oben.  

**Akzeptanzkriterien:**
- `strategy_outline` und `decision_doc` werden priorisiert sortiert
- TTFV noch nicht erreicht → Badge `First Value`

**Refs:** §4.8 Registry Views, §15 TTFV

---

### UC-135 — Export aus Registry-View
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Alle gefilterten Artefakte exportieren.  

**Akzeptanzkriterien:**
- `Export filtered view` → JSON/Markdown/PDF
- Export enthält alle sichtbaren Spalten + Filter-Info
- Job wird asynchron gestartet (Status-Endpoint)

**Refs:** §4.8 Registry Views, §10.6 Export API

---

### UC-136 — Tags-Filter in Registry-View
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Nur Artefakte mit Tag `Q1-2026`.  

**Akzeptanzkriterien:**
- Multi-Tag-Filter möglich (AND/OR)
- Tags werden aus `artifact_tags` geladen
- Tag-Cloud oder Autocomplete für Filter

**Refs:** §9.2 Zusätzliche Tabellen, §4.8 Registry Views

---

### UC-137 — Registry-View zeigt Quality-Status
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** `quality_status` als Spalte.  

**Akzeptanzkriterien:**
- Spalte zeigt `unknown | partial | min_viable | meets`
- Klick auf Zelle öffnet `missing_requirements`-Liste
- Farbcodierung: grün = meets, gelb = partial, orange = min_viable

**Refs:** §11.5 Eval & Quality Gates, §4.8 Registry Views

---

### UC-138 — `Open in Graph` aus Registry-View
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Artefakt in Registry auswählen → Graph öffnen.  

**Akzeptanzkriterien:**
- Springt zum Graph und setzt Fokus auf Artefakt
- Zoom-Level wird automatisch auf sinnvollen Wert gesetzt
- Pfad-Highlighting wird aktiviert

**Refs:** §4.1 Fokusartefakt, §4.8 Registry Views

---

### UC-139 — Registry-View Scope: Workspace vs Tenant
**Status:** Phase 1  
**Rollen:** member, `tenant_admin`  
**Beschreibung:** Toggle zwischen Workspace- und Tenant-Sicht.  

**Akzeptanzkriterien:**
- Toggle wechselt zwischen `scope=workspace` und `scope=tenant`
- Tenant-View nur für `tenant_admin` sichtbar
- Filter bleiben bei Scope-Wechsel erhalten

**Refs:** §4.8 Registry Views, §5 Multi-Tenant

---

### UC-140 — Registry-View Performance bei 500+ Artefakten
**Status:** Phase 2  
**Rollen:** member  
**Beschreibung:** Großer Workspace mit vielen Artefakten.  

**Akzeptanzkriterien:**
- Ladezeit < 2 s (Cursor-Pagination)
- Infinite Scroll oder `Load more`-Button
- Filter reduzieren Ergebnismenge sofort

**Refs:** §4.8 Registry Views, §10.1 Views API

---

### UC-181 — Graph als fortlaufendes Dokument mit persistenter Reihenfolge
**Status:** Phase 2  
**Rollen:** member  
**Beschreibung:** Nutzer sieht alle Artefakt-Bodys eines Graphen als zusammenhängendes Dokument und kann die Reihenfolge manuell steuern.  

**Akzeptanzkriterien:**
- Dokumentansicht zeigt alle Artefakte mit nicht-leerem `body` als fortlaufende Blöcke
- Jeder Block enthält Trennzeile mit `title` und `artifact_type`
- Dokumentansicht bleibt body-zentriert; `context` wird nicht inline in die fortlaufende Body-Darstellung gemischt
- Reihenfolge basiert auf persistierten Feldern (`document_rank`, `document_order`), nicht auf `updated_at`
- Reorder-Mechanismus (z. B. Drag/Move) speichert Änderungen deterministisch und stabil
- Bei gleichen Rängen ist `document_order` eindeutig und wird bei Reorder kollisionsfrei neu nummeriert

**Refs:** §4.8 Registry Views, §9 Datenmodell, §10.1 Views API

---

## 23) Evidence & Zitierbarkeit

### UC-141 — Evidence-Item wird normalisiert gespeichert
**Status:** Phase 1  
**Rollen:** System  
**Beschreibung:** Research Dataset erzeugt Evidence.  

**Akzeptanzkriterien:**
- `evidence_items` erhält Eintrag mit `source_ref`, `snippet`, `locator`, `hash`
- Kein Duplikat bei gleichem `content_hash`
- Artefakt verlinkt via `artifact_evidence`

**Refs:** §9.2 Zusätzliche Tabellen, §6.4 Deep Research

---

### UC-142 — Deduplizierung von Evidence beim Ingest
**Status:** Phase 1  
**Rollen:** System  
**Beschreibung:** Gleiches Zitat zweimal in Run.  

**Akzeptanzkriterien:**
- Zweites Zitat referenziert bestehenden `evidence_id`
- Keine doppelten Einträge in `evidence_items`

**Refs:** §9.2 Evidence-Normalisierung

---

### UC-143 — Evidence-Modal aus Kontextmenü
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Rechtsklick → `Evidence anzeigen / hinzufügen`.  

**Akzeptanzkriterien:**
- Modal zeigt alle verlinkten Evidence-Items
- `Hinzufügen` erlaubt manuelles Evidence (Quelle + Snippet + Locator)
- Neues Evidence wird sofort persistiert

**Refs:** §4.5 Kontextmenü, §9.2 Evidence-Tabellen

---

### UC-144 — Evidence-Locator wird in Export verwendet
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Artefakt-Export als PDF/JSON.  

**Akzeptanzkriterien:**
- Export enthält für jedes Evidence den `locator` (Seite/Abschnitt/URL)
- Zitierbarkeit ist erhalten (z. B. `Quelle: S. 12, Abs. 3.2`)

**Refs:** §10.6 Export API, §9.2 Evidence

---

### UC-145 — Evidence in PromptAssembler priorisiert
**Status:** Phase 1  
**Rollen:** System  
**Beschreibung:** Artefakt mit vielen Evidence-Links.  

**Akzeptanzkriterien:**
- Evidence fließt als `prompt_repr` stärker ein als reiner Text
- `confidence`-Wert beeinflusst Gewichtung

**Refs:** §11 PromptAssembler, §11.5 Quality Gates

---

### UC-146 — Evidence-Konflikt bei unterschiedlichen Quellen
**Status:** Phase 1  
**Rollen:** System, member  
**Beschreibung:** Gleiches Thema, unterschiedliche Snippets.  

**Akzeptanzkriterien:**
- PromptAssembler markiert Konflikt im Trace
- UI zeigt `Konflikt in Evidence – Quelle A vs. Quelle B`

**Refs:** §11.5 Threat Model & Quality, §9 trace_events

---

### UC-147 — Evidence aus Registry-View filtern
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** `Alle Artefakte mit Evidence von Quelle X`.  

**Akzeptanzkriterien:**
- Filter `Evidence source = ref:source:123` möglich
- Ergebnis zeigt nur verlinkte Artefakte

**Refs:** §4.8 Registry Views, §9.2 Evidence-Links

---

### UC-148 — Evidence-Hash für Integritätsprüfung
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Audit prüft, ob Evidence verändert wurde.  

**Akzeptanzkriterien:**
- `content_hash` wird bei Änderung neu berechnet
- Audit-Report zeigt `Evidence-Integrität intakt`

**Refs:** §5.4 Compliance & Governance, §9.2 Evidence

---

### UC-149 — Manuelles Evidence für normales Artefakt
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Nutzer fügt Evidence zu `decision_doc` hinzu.  

**Akzeptanzkriterien:**
- Kontextmenü → `Evidence hinzufügen` öffnet Modal
- Neues Evidence wird in `evidence_items` gespeichert
- Artefakt erhält Link in `artifact_evidence`

**Refs:** §4.5 Kontextmenü, §9.2 Evidence

---

### UC-150 — Evidence-Migration von JSONB → Normalform
**Status:** Phase 2  
**Rollen:** System, `tenant_admin`  
**Beschreibung:** Bestehende Artefakte mit JSON-Evidence.  

**Akzeptanzkriterien:**
- Migration-Job extrahiert Evidence aus `properties_json`
- Neue Einträge in `evidence_items` + Verlinkung
- Alte JSONB-Evidence bleibt als Fallback erhalten

**Refs:** §9.2 Datenmodell, §14 Roadmap (Migration)

---

## 24) Tenant Export, Legal Hold & E-Discovery

### UC-151 — Tenant-Admin startet vollständigen Export
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** `POST /tenants/{id}/admin/export`  

**Akzeptanzkriterien:**
- Job wird asynchron gestartet
- Export enthält alle Tabellen als NDJSON + Manifest
- Attachments-Manifest für Uploads/Knowledge Docs
- Download-URL mit Expiration

**Refs:** §5.4 Data Governance, §10.6 Admin Export API

---

### UC-152 — Legal Hold blockiert Purge
**Status:** Phase 1  
**Rollen:** `tenant_admin`, System  
**Beschreibung:** `legal_hold = true` gesetzt.  

**Akzeptanzkriterien:**
- Purge-Job erkennt Flag und bricht ab
- Event `purge_blocked_legal_hold` im Trace
- Purge wird erst nach `legal_hold = false` möglich

**Refs:** §5.4 Legal Hold, §14 Retention/Purge

---

### UC-153 — Legal Export für einzelnen Workspace
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Export nur eines Workspaces.  

**Akzeptanzkriterien:**
- `POST /workspaces/{id}/admin/export` möglich
- Enthält nur Daten dieses Workspaces + verlinkte Artefakte
- Audit-Log des Workspaces enthalten

**Refs:** §10.6 Export API, §5.4 Governance

---

### UC-154 — Tenant-Admin hebt Legal Hold auf
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** `PATCH /tenants/{id}` setzt `legal_hold = false`.  

**Akzeptanzkriterien:**
- Nächster Purge-Job läuft wieder
- Änderung wird als `legal_hold_change` protokolliert
- Alle blockierten Purges werden queued

**Refs:** §5.4 Legal Hold, §10.10 Admin API

---

### UC-155 — Export enthält Evidence-Normalform
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Export enthält `evidence_items` + Verlinkungen.  

**Akzeptanzkriterien:**
- Export enthält `evidence_items` NDJSON
- Verlinkungen (`artifact_evidence`, `edge_evidence`) enthalten
- Locator-Felder sind lesbar exportiert

**Refs:** §9.2 Evidence-Modell, §10.6 Export API

---

### UC-156 — E-Discovery Filter: nur Artefakte nach Datum
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Export nur nach `updated_at > 2025-01-01`.  

**Akzeptanzkriterien:**
- Export-Job akzeptiert `from_date` und `to_date` Parameter
- Nur passende Artefakte + verlinkte Evidence exportiert

**Refs:** §5.4 E-Discovery, §10.6 Export API

---

### UC-157 — Legal Hold Notification bei Purge-Versuch
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Purge-Job blockiert.  

**Akzeptanzkriterien:**
- Admin erhält Toast/E-Mail: `Purge blockiert wegen active legal_hold`
- Event wird protokolliert

**Refs:** §5.4 Legal Hold, §7.3 Observability

---

### UC-158 — Tenant Export für Pilot-Handover
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Pilot endet → vollständiger Daten-Export.  

**Akzeptanzkriterien:**
- Export enthält alle Tenant-Daten inkl. Settings
- Format ist selbst-dokumentierend (Manifest + NDJSON)
- Download-Link ist sicher (signed URL)

**Refs:** §5.4 Governance, §10.6 Export API

---

### UC-159 — Export-Job Status-Abfrage
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** `GET /tenants/{id}/admin/export/{job_id}`  

**Akzeptanzkriterien:**
- Zeigt `pending | running | done | failed`
- Bei `done` Download-URL mit Expiration
- Bei `failed` Fehlerdetails (redacted)

**Refs:** §10.6 Export API, §7.3 Monitoring

---

### UC-160 — Legal Hold + Retention-Interaktion
**Status:** Phase 1  
**Rollen:** System, `tenant_admin`  
**Beschreibung:** Retention 30 Tage, aber `legal_hold = true`.  

**Akzeptanzkriterien:**
- Daten werden trotz abgelaufener Retention nicht gepurged
- Purge-Job loggt `skipped due to legal_hold`

**Refs:** §5.4 Legal Hold, §14 Retention/Purge

---

## 25) Prompt Injection & Tool Governance

### UC-161 — Unsafe-Signal erkannt → Restricted Context Mode
**Status:** Phase 1  
**Rollen:** System, member  
**Beschreibung:** Nutzer versucht Prompt-Injection.  

**Akzeptanzkriterien:**
- PromptAssembler erkennt Signal (`Ignore previous…`)
- Kontext wird auf Minimum reduziert
- Tool-Calls werden deaktiviert
- Nutzer muss Bestätigung geben

**Refs:** §11.5 Threat Model, §5.4 Security Policy

---

### UC-162 — Tool-Aktion außerhalb Allowlist blockiert
**Status:** Phase 1  
**Rollen:** System, member  
**Beschreibung:** `send_email` nicht erlaubt.  

**Akzeptanzkriterien:**
- Aktion wird abgelehnt
- Meldung: `Diese Aktion ist für deinen Tenant nicht freigegeben`
- Event in `trace_events` (`security_event`)

**Refs:** §5.4 Tool Governance, §11.5 Guardrails

---

### UC-163 — Tenant-spezifische Tool-Allowlist
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Tenant erlaubt `retrieve` aber nicht `delete`.  

**Akzeptanzkriterien:**
- `tenants.settings_json.tool_policy` wird geprüft
- Nicht erlaubte Tools werden deaktiviert

**Refs:** §5.4 Governance Settings, §10.10 Admin API

---

### UC-164 — Artefakt-Typ-spezifische Tool-Restriktion
**Status:** Phase 1  
**Rollen:** System  
**Beschreibung:** `decision_doc` darf nicht `send_email`.  

**Akzeptanzkriterien:**
- Domainpack definiert Allowlist pro Typ
- PromptAssembler prüft Artefakt-Typ vor Tool-Call

**Refs:** §12 Domainpacks, §11.5 Threat Model

---

### UC-165 — Audit-Log bei blockiertem Tool-Call
**Status:** Phase 1  
**Rollen:** System, `tenant_admin`  
**Beschreibung:** Tool-Call wurde verhindert.  

**Akzeptanzkriterien:**
- `trace_events.event_type = security_event`
- Enthält `blocked_tool`, `reason`, `user_id`

**Refs:** §9 trace_events, §5.4 Security

---

### UC-166 — Restricted Context Mode UI-Hinweis
**Status:** Phase 1  
**Rollen:** member  
**Beschreibung:** Injection erkannt.  

**Akzeptanzkriterien:**
- Toast: `Verdächtige Anfrage erkannt – eingeschränkter Modus aktiv`
- Nutzer kann `Trotzdem fortfahren` klicken (Audit-Flag)

**Refs:** §4.5 UX-Hinweise, §11.5 Threat Model

---

### UC-167 — Prompt-Injection-Testfall im Contract-Test
**Status:** Phase 1  
**Rollen:** System (QA)  
**Beschreibung:** Offline-Test mit Injection-Versuch.  

**Akzeptanzkriterien:**
- Test schlägt fehl, wenn Injection durchkommt
- Restricted Mode wird erzwungen

**Refs:** §11.5 Threat Model, §15 Testbarkeit

---

### UC-168 — Abnormale Token-Nutzung → Drosselung
**Status:** Phase 1  
**Rollen:** System, `tenant_admin`  
**Beschreibung:** Run verbraucht >5× Median.  

**Akzeptanzkriterien:**
- Request wird gedrosselt (429 nach 50 % Überschreitung)
- Alert an `tenant_admin`

**Refs:** §5.4 Quota & Safety, §7.3 Observability

---

### UC-169 — Tool-Call Audit für approved Runs
**Status:** Phase 1  
**Rollen:** System, `tenant_admin`  
**Beschreibung:** Erfolgreicher Tool-Call.  

**Akzeptanzkriterien:**
- `write_execution_log` enthält `tool_name`, `input_hash`, `status`
- Payload redigiert gespeichert

**Refs:** §5.4 Governance, §7.3 Logging

---

### UC-170 — Tenant kann Tool-Policy selbst konfigurieren
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** `tenant_admin` setzt Allowlist.  

**Akzeptanzkriterien:**
- UI in Settings → `Tool Permissions`
- Änderung wirkt sofort für neue Runs

**Refs:** §5.4 Governance Settings, §4.4 Settings

---

## 26) Tenant Export & Backup

### UC-171 — Tenant-Admin startet Export-Job
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** `POST /tenants/{id}/admin/export`  

**Akzeptanzkriterien:**
- Job-ID wird zurückgegeben
- Export enthält alle Tabellen + Manifest
- Attachments werden als separate ZIP-Dateien referenziert

**Refs:** §10.6 Export API, §5.4 Governance

---

### UC-172 — Export-Status abfragen
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** `GET /tenants/{id}/admin/export/{job_id}`  

**Akzeptanzkriterien:**
- Status `pending | running | done | failed`
- Bei `done`: signed Download-URL (Expiration 24 h)
- Fehlerdetails bei `failed` (redacted)

**Refs:** §10.6 Export API

---

### UC-173 — Legal Hold verhindert Datenlöschung
**Status:** Phase 1  
**Rollen:** System, `tenant_admin`  
**Beschreibung:** Purge-Job bei `legal_hold = true`.  

**Akzeptanzkriterien:**
- Job bricht ab
- Log-Eintrag `purge_blocked_legal_hold`
- Admin erhält Notification

**Refs:** §5.4 Legal Hold, §14 Retention/Purge

---

### UC-174 — Export enthält Evidence-Normalform
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Export enthält `evidence_items` + Links.  

**Akzeptanzkriterien:**
- `evidence_items.ndjson` enthalten
- `artifact_evidence` und `edge_evidence` enthalten
- Locator-Felder lesbar

**Refs:** §9.2 Evidence-Modell, §10.6 Export API

---

### UC-175 — Workspace-spezifischer Export
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** `POST /workspaces/{id}/admin/export`  

**Akzeptanzkriterien:**
- Nur Daten dieses Workspaces exportiert
- Verlinkte Artefakte außerhalb werden referenziert

**Refs:** §10.6 Export API, §5.4 Governance

---

### UC-176 — Tägliche Backup wird erstellt
**Status:** Phase 2  
**Rollen:** System, `central_ai_admin`  
**Beschreibung:** Automatisierter Backup-Job.  

**Akzeptanzkriterien:**
- Täglicher Snapshot der gesamten DB
- Aufbewahrung 7 Tage
- Restore-Prozedur intern dokumentiert

**Refs:** §7.3 Operations, §14 Roadmap

---

### UC-177 — Restore-Prozedur getestet
**Status:** Phase 2  
**Rollen:** System, `central_ai_admin`  
**Beschreibung:** Quartals-Restore-Drill.  

**Akzeptanzkriterien:**
- Test-Restore in Staging-Umgebung erfolgreich
- RTO ≤ 24 h eingehalten

**Refs:** §7.3 Operations/SLO, §14 Roadmap

---

### UC-178 — Export bei Pilot-Ende
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Pilot endet → vollständiger Export.  

**Akzeptanzkriterien:**
- Export enthält alle Tenant-Daten
- Format selbst-dokumentierend
- Download-Link sicher

**Refs:** §5.4 Governance, §10.6 Export API

---

### UC-179 — Export enthält Trace-Events
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Audit-Trail muss exportiert werden.  

**Akzeptanzkriterien:**
- `trace_events.ndjson` enthalten
- `trace_patches` enthalten

**Refs:** §9 trace_events, §10.6 Export API

---

### UC-180 — Legal Hold + Export Interaktion
**Status:** Phase 1  
**Rollen:** `tenant_admin`  
**Beschreibung:** Tenant mit Legal Hold exportieren.  

**Akzeptanzkriterien:**
- Export läuft trotz Hold
- Manifest enthält Hinweis `legal hold active`

**Refs:** §5.4 Legal Hold, §10.6 Export API

---

## Übersicht: Status-Verteilung (Original-Konzept-Label)

| Status | Use Cases |
|---|---|
| **MVP** | UC-001–003, UC-007–009, UC-013–018, UC-019–023, UC-025–027, UC-030–031, UC-033, UC-035–036, UC-049, UC-055–057, UC-121–130 |
| **Phase 1** | UC-004–006, UC-028, UC-032, UC-034, UC-037, UC-039–041, UC-043–047, UC-058, UC-131–139, UC-141–149, UC-151–175, UC-178–180 |
| **Phase 2** | UC-010–012, UC-024, UC-029, UC-048, UC-050–052, UC-059–060, UC-140, UC-150, UC-176–177, UC-181 |
| **Phase 3** | UC-038, UC-053–054 |
| **Phase 4** | UC-042, UC-184 |
| **Phase 5** | UC-185 |

> **Hinweis:** UC-061–UC-120 (Sektionen 11–20) sind noch nicht ausformuliert; der Katalog enthält aktuell **123 definierte UCs**.

---

## Testbarkeitsphasen — Ab welcher Phase testbar? (Stand 28. Feb 2026)

> Basis: tatsächlicher Implementierungsstand der Codebase (QS-Analyse Feb 2026).  
> Legende: **0** = jetzt testbar · **1** = nach Phase-1-Abschluss · **2/3/4** = nach jeweiliger Phase.  
> „Grund" bezeichnet die fehlende Voraussetzung für die nächste Phase.

### Phase 0 — Jetzt testbar (11 UCs)

Diese UCs sind mit der aktuellen Backend+Frontend-Implementierung verifizierbar.

| UC | Kurztitel | Fehlende ACs (Einschränkung) |
|---|---|---|
| UC-001 | Self-Signup → sofort nutzbarer Workspace | AC „seeded Beispiel-Artefakte" noch nicht erfüllt |
| UC-004 | TTFV-Messung startet korrekt | vollständig ✅ |
| UC-006 | Enterprise-Invite + OIDC-Mapping | OIDC-Stub vorhanden; echter Token-Exchange fehlt |
| UC-013 | Chat → blaue + graue Elemente | vollständig ✅ |
| UC-014 | Graues Artefakt per Klick bestätigen | vollständig ✅ |
| UC-015 | Auto-Confirm + Undo | vollständig ✅ |
| UC-018 | Undo über mehrere Sessions | vollständig ✅ |
| UC-025 | First-Value Artefakt (TTFV) | vollständig ✅ |
| UC-055 | Tenant/Variant Isolation | vollständig ✅ |
| UC-056 | Tenant-Admin Rechte | vollständig ✅ |
| UC-057 | Undo über Sessions | vollständig ✅ |

---

### Phase 1 — Testbar nach Phase-1-Abschluss (93 UCs)

Voraussetzungen: AI-Kern (Interpretation Layer, PromptAssembler, Execution Plan), vollständige UX (Sidepanel, Plan-Panel, Kontextmenü 9 Einträge, Layer-Toggles), Knowledge Intake v0, Governance/Ops v0, Evidence-Schema.

| UC | Kurztitel | Blocker (fehlende Phase-1-Komponente) |
|---|---|---|
| UC-002 | Zero-Click-Start: Default-Graph mit Beispiel-Artefakten | Seeding-Logik + Beispiel-Artefakte |
| UC-003 | Erster Chat-Wunsch → Operational Model + Spiegelung | Interpretation Layer v0 |
| UC-005 | Trial-Tenant: korrektes Default-Domainpack | Domainpack-Zuweisung + Personal-Expert-Init |
| UC-007 | Natürlicher Wunsch → korrekte Interpretation | Interpretation Layer (Wish Interpreter) |
| UC-008 | Mehrdeutiger Wunsch → adaptive Nachfrage | Interpretation Layer (Confidence < 0.6) |
| UC-009 | Operational Model als Snapshot | `operational_models`-Tabelle + API |
| UC-010 | Readiness-Gaps im Plan-Panel | Execution Plan + Plan-Panel-UI |
| UC-011 | Execution Plan Top-3-Steps live | Execution Plan + Plan-Panel-UI |
| UC-012 | Korrektur der Interpretation | OM Revision + Supersede-Lifecycle |
| UC-016 | Graue Vorahnung verdichtet sich | Auto-Promotion-Logik in graph_patch |
| UC-017 | Unapproved Artefakt im Kontext (0.5×) | PromptAssembler Gewichtungs-Logik |
| UC-019 | Semantischer Zoom steuert Kontext | `body_preview` in NodeLabel rendern + PromptAssembler-Integration |
| UC-020 | Fokus-Artefakt + Sidepanel | Sidepanel-Komponent (Preview/Context/Trace-Tabs) |
| UC-021 | Multi-Graph-View | Multi-Graph-UI |
| UC-022 | Semantische Graph-Suche | Suchendpoint + Sidepanel-Vorschau |
| UC-023 | Rename-Propagation | Rename-API + Audit-Markierung |
| UC-026 | Hybrid-Bearbeitung (Inline + Chat) | Auto-Save + Chat-Kommando-Parser |
| UC-027 | Parametrische Artefakte (Owner, Confidence…) | Kontextmenü-Bearbeiten + Chat-Kommando |
| UC-028 | Research Dataset Artefakt | `research_dataset`-Typ + Evidence-Array |
| UC-030 | Invention-Artefakte (solution_space + Matrix) | `solution_space`-Typ + Matrix-View |
| UC-031 | Freigabe-Gate (approval blockiert Steps) | Execution Plan + `blocked_reason`-UI |
| UC-032 | Makro- + Mikro-Pläne | `project_plan`-Artefakt + Plan-Panel |
| UC-033 | Versionsspur & Restore | `GET /artifacts/{id}/versions`-Endpoint |
| UC-034 | Manuelle Milestones | Kontextmenü-Eintrag + `milestone`-API |
| UC-035 | Feedback → Knowledge-Item | `knowledge_items`-CRUD |
| UC-036 | Knowledge-Item deaktivieren/reaktivieren | `knowledge_items`-Status-API |
| UC-037 | File-Upload → Doc Store (Phase-1-minimal) | Upload-Ingestion ohne Embeddings |
| UC-039 | Glossary beeinflusst Prompting | Glossary-CRUD + PromptAssembler-Integration |
| UC-040 | Guideline in Quality-Check | Guidelines-Ingest + `missing_requirements` |
| UC-041 | Source-Node im Graph | `cites`/`supports`-Edge zu knowledge_source |
| UC-043 | Deep Research starten | `research_runs` + RQ-Background-Job |
| UC-044 | Research Dataset als Artefakt | `research_dataset` startet als `persisted_unapproved` |
| UC-045 | Apply Research → GraphPatch | `POST /research/runs/{id}/apply` |
| UC-046 | Approve Dataset | Approve→Gewichtung 0.5→1.0 |
| UC-047 | Evidence-Pflicht | Evidence-Array-Validierung |
| UC-049 | Neuer Nutzer → Personal Expert | Personal-Expert-Instanz-Logik |
| UC-058 | Write-Guardrails (confirm_before_execute) | Guardrail-Middleware + Idempotency-Key |
| UC-121 | Onboarding-Stufe 1 → nur Chat sichtbar | Graph-Minimap-Modus + Plan-Panel-Ausblendung |
| UC-122 | Übergang Stufe 1→2 bei erstem Artefakt | Auto-Graph-Öffnung + Tooltip |
| UC-123 | Stufe 3 → Sidepanel öffnet bei Artefakt-Klick | Sidepanel-Komponent |
| UC-124 | Stufe 4 → Plan-Panel erscheint | Plan-Panel-UI |
| UC-125 | Stufe 5 → voller Modus nach erstem Approve | Layer-Toggles + Zoom-Steuerung vollständig |
| UC-126 | Onboarding-Reset aus Settings | Settings-Seite/-Route |
| UC-127 | Onboarding überspringen | Skip-Link → `onboarding_stage = 5` |
| UC-128 | Onboarding geräteübergreifend unabhängig | Settings-Seite (localStorage-Logik ✅, UI fehlt) |
| UC-129 | Ersthinweis `Why?`-Button im Sidepanel | Sidepanel + Why?-Button |
| UC-130 | Onboarding respektiert prefers-reduced-motion | Onboarding-Animationen (Phase-1-UX) |
| UC-131 | Registry-View öffnen pro Artefakt-Typ | Registry-View-Komponent |
| UC-132 | Filterung in Registry-View | Filter-API + URL-Persistenz |
| UC-133 | Bulk-Approve aus Registry-View | Checkbox-Selektion + Batch-Trace |
| UC-134 | Registry zeigt TTFV-relevante Artefakte | Registry-View + Priorisierungs-Sort |
| UC-135 | Export aus Registry-View | Async-Export-Job + Status-Endpoint |
| UC-136 | Tags-Filter in Registry-View | `artifact_tags`-Tabelle + Tag-Cloud-UI |
| UC-137 | Registry zeigt Quality-Status | `quality_status`-Spalte + Farbkodierung |
| UC-138 | `Open in Graph` aus Registry | Registry → Graph-Fokus-Navigation |
| UC-139 | Registry Scope: Workspace vs. Tenant | Scope-Toggle + `tenant_admin`-Gate |
| UC-181 | Fortlaufendes Graph-Dokument mit Reorder | Persistente Sortierfelder + Reorder-Mechanismus |
| UC-141 | Evidence-Item normalisiert gespeichert | `evidence_items` + `artifact_evidence`-Tabellen |
| UC-142 | Deduplizierung von Evidence beim Ingest | `content_hash`-Dedupe-Logik |
| UC-143 | Evidence-Modal aus Kontextmenü | Kontextmenü-Eintrag + Modal |
| UC-144 | Evidence-Locator im Export | Export-API mit Locator-Feldern |
| UC-145 | Evidence in PromptAssembler priorisiert | PromptAssembler Evidence-Gewichtung |
| UC-146 | Evidence-Konflikt bei unterschiedlichen Quellen | Konflikt-Erkennung + UI-Hinweis |
| UC-147 | Evidence nach Quelle filtern (Registry) | Registry-Filter `evidence_source` |
| UC-148 | Evidence-Hash für Integritätsprüfung | Audit-Report mit `content_hash`-Prüfung |
| UC-149 | Manuelles Evidence für normales Artefakt | Kontextmenü `Evidence hinzufügen` + Modal |
| UC-151 | Tenant-Admin startet vollständigen Export | `POST /tenants/{id}/admin/export` |
| UC-152 | Legal Hold blockiert Purge | `legal_hold`-Flag + Purge-Job-Prüfung |
| UC-153 | Legal Export einzelner Workspace | `POST /workspaces/{id}/admin/export` |
| UC-154 | Tenant-Admin hebt Legal Hold auf | PATCH + `legal_hold_change`-Event |
| UC-155 | Export enthält Evidence-Normalform | `evidence_items.ndjson` im Export |
| UC-156 | E-Discovery Filter: nur Artefakte nach Datum | Export-Parameter `from_date`/`to_date` |
| UC-157 | Legal Hold Notification bei Purge-Versuch | Toast/E-Mail + `purge_blocked_legal_hold`-Event |
| UC-158 | Tenant Export für Pilot-Handover | Vollständiger Export inkl. Settings + signed URL |
| UC-159 | Export-Job Status-Abfrage | `GET /tenants/{id}/admin/export/{job_id}` |
| UC-160 | Legal Hold + Retention-Interaktion | Purge-Job respektiert `legal_hold` |
| UC-161 | Unsafe-Signal → Restricted Context Mode | Unsafe-Signal-Erkennung + Kontext-Reduktion |
| UC-162 | Tool-Aktion außerhalb Allowlist blockiert | Tool-Allowlist-Prüfung + `security_event` |
| UC-163 | Tenant-spezifische Tool-Allowlist | `tenants.settings_json.tool_policy` + API |
| UC-164 | Artefakt-Typ-spezifische Tool-Restriktion | Domainpack-Allowlist per Typ |
| UC-165 | Audit-Log bei blockiertem Tool-Call | `security_event` mit `blocked_tool`/`reason`/`user_id` |
| UC-166 | Restricted Context Mode UI-Hinweis | Toast + `Trotzdem fortfahren`-Button |
| UC-167 | Prompt-Injection-Testfall im Contract-Test | CI Contract-Test-Suite |
| UC-168 | Abnormale Token-Nutzung → Drosselung | Token-Median-Messung + 429-Drosselung + Alert |
| UC-169 | Tool-Call Audit für approved Runs | `write_execution_log` mit `input_hash` |
| UC-170 | Tenant konfiguriert Tool-Policy selbst | Settings → `Tool Permissions`-Tab |
| UC-171 | Tenant-Admin startet Export-Job | `POST /tenants/{id}/admin/export` (= UC-151) |
| UC-172 | Export-Status abfragen | `GET .../export/{job_id}` (= UC-159) |
| UC-173 | Legal Hold verhindert Datenlöschung | (= UC-152) |
| UC-174 | Export enthält Evidence-Normalform | (= UC-155) |
| UC-175 | Workspace-spezifischer Export | (= UC-153) |
| UC-178 | Export bei Pilot-Ende | (= UC-158) |
| UC-179 | Export enthält Trace-Events | `trace_events.ndjson` + `trace_patches.ndjson` |
| UC-180 | Legal Hold + Export Interaktion | Manifest-Hinweis `legal_hold active` |
| UC-182 | Konzept-Text als Kontext → Graph-Struktur | Chunked Context-Import + Chat→GraphPatch |
| UC-183 | Großes MD-Dokument → interaktiver Zergliederungsvorschlag | Smart Paste: max 2 Ebenen, max 20 Artefakte, LLM-budgetiert |

---

## 21) Zusatz-Usecases (neu)

### UC-182 — Konzept-Text als Kontext eingeben und in Graph-Struktur überführen
**Status:** Phase 2/3  
**Rollen:** member, workspace_admin  
**Beschreibung:** Ein Nutzer fügt ein längeres Konzept (z. B. Produkt-/Strategie-Konzept) als Context ein. Das System verarbeitet den Text in sicheren, nachvollziehbaren Schritten und erzeugt daraus eine initiale Graph-Struktur mit bestätigten Knoten und optionalen Vorschlägen.

**Vorbedingungen:**
- Workspace + Graph existieren.
- Artefakt mit editierbarem `context_md` ist vorhanden oder wird neu angelegt.
- Token-/Input-Limits sind im Tenant nicht restriktiver als Default.

**Schritte (MVP-sicher):**
1. Nutzer öffnet Artefakt-Overlay und hinterlegt Konzepttext als `context_md` (ggf. in Segmenten).
2. Nutzer startet mehrere Chat-Turns mit explizitem Strukturkommando (z. B. „Erzeuge aus Abschnitt 1–3 Themenknoten“).
3. Pro Turn erzeugt das System einen `GraphPatch` mit `confirmed` + optional `proposed` und speichert Trace/Undo.
4. Nutzer wiederholt den Ablauf pro Segment, bis die Zielstruktur vollständig ist.

**Akzeptanzkriterien:**
- Für jedes Segment entsteht mindestens ein nachvollziehbarer `GraphPatch` mit `trace_id` und Undo.
- Eingaben über aktivem Token-Hard-Limit werden deterministisch mit 429 gedrosselt (kein teilweiser Write).
- Kontext bleibt versioniert in `artifact_context_revisions` und wird im Write-Prompt berücksichtigt.
- Ergebnis ist reproduzierbar: gleiche Segmentfolge erzeugt semantisch gleichwertige Struktur.
- Keine Cross-Tenant-/Cross-Variant-Leaks in Kontext oder resultierenden Knoten.

**Refs:** §4.4 Navigation/Settings (Limits), §6 Knowledge Engine, §11 AI-Orchestrierung, §13 Use-Case-Sammlung

---

### UC-183 — Großes MD-Dokument in Artefakt pasten → Interaktiver Zergliederungsvorschlag
**Status:** Phase 3 (Sprint 3.2)  
**Rollen:** member, workspace_admin  
**Beschreibung:** Ein Nutzer fügt ein sehr großes Markdown-Dokument (bis zu 200.000 Zeichen) direkt in das Body- oder Context-Feld eines Artefakts ein. Das System erkennt, dass der Inhalt das LLM-Budget eines einzelnen Artefakts überschreitet, und bietet proaktiv einen hierarchischen Zergliederungsvorschlag an: max. zweistufig (Abschnitt → Unterabschnitt), max. 20 neue Artefakte — jedes in einer für das LLM handhabbaren Größe (Ziel 6k–12k Zeichen, Hard-Cap 24k). Der Nutzer prüft Titel, Größen und Zuordnungen und bestätigt oder verwirft den Vorschlag als Batch.

**Vorbedingungen:**
- Workspace + Graph existieren; Tenant hat Profil `serious` (`context_md.max_chars = 200.000`).
- Artefakt mit editierbarem `body_md` oder `context_md` ist geöffnet.
- Sprint 3.1 + 3.2 abgeschlossen (TKT-056, TKT-135, TKT-136, TKT-137, TKT-290 deployed).

**Schritte:**
1. Nutzer öffnet Artefakt-Editor und fügt ein MD-Dokument ≥ Schwellenwert (konfigurierbar, Default 20.000 Zeichen) ein.
2. System erkennt Überschreitung → zeigt Banner: „Dieses Dokument überschreitet die empfohlene Artefaktgröße. Soll es in mehrere Artefakte aufgeteilt werden?"
3. Nutzer wählt „Zergliederung vorschlagen" → System berechnet einen zweistufigen Strukturvorschlag (heading-basiertes Chunking H1/H2, max 2 Ebenen, max 20 Knoten).
4. Vorschlag wird als interaktiver Baum dargestellt: Artefakttitel (aus Heading), Zeichenanzahl, Vorschau erster Zeilen.
5. Nutzer kann Artefakte umbenennen, benachbarte mergen oder einzeln ausschließen.
6. Nutzer bestätigt → System erzeugt max. 20 neue Artefakte atomar via `POST /graphs/{id}/artifacts/batch-from-decomposition` + `GraphPatch` mit `trace_id` + Undo-Support.
7. Ursprüngliches Artefakt erhält einen Summary-Body (erste 2.000 Zeichen + Verweis auf Kind-Artefakte).

**Akzeptanzkriterien:**
- Schwellenwert ist tenant-konfigurierbar; Default dokumentiert in `docs/konzept.md`.
- Mehr als 20 Artefakte werden per Merge-Heuristik auf ≤ 20 reduziert (kleine benachbarte Abschnitte werden zusammengefasst).
- Jedes erzeugte Artefakt hat `body_md` ≤ 24.000 Zeichen (Hard-Cap) und im Ziel ≤ 12.000 Zeichen.
- Maximal zwei Hierarchieebenen (Parent + Children); tiefere Headings werden auf Ebene 2 geflacht.
- Batch-Confirm ist atomar: entweder alle Artefakte angelegt oder keines (Rollback bei Fehler).
- `GraphPatch` mit `trace_id` + vollständiges Undo (Löschen aller Kind-Artefakte + Restore des Ursprungs-`body_md`).
- Tests decken: 200k Input → stabiler Vorschlag ≤ 20 Knoten; Überlauf-Merge; atomarer Rollback; Cross-Tenant-Isolation.

**Abhängigkeiten:** UC-182, TKT-136 (Payload-Limits), TKT-137 (One-shot Bootstrap), TKT-290 (Smart Paste API/UX)  
**Refs:** §4.5 Merge/Split, §6.1 Upload-Ingestion, §11 AI-Orchestrierung, TKT-135, TKT-137

---

### UC-184 — Neues Board aus Leitartefakt starten, per Ask Me vervollständigen und Begleitartefakte automatisch anlegen
**Status:** Phase 4  
**Rollen:** member, workspace_admin  
**Beschreibung:** Ein Nutzer startet ein neues Board nicht generisch, sondern über ein fachliches Leitartefakt des aktiven Domainpacks. Das System erzeugt daraus sofort ein sinnvolles initiales Graph-Gerüst mit obligatorischen und empfohlenen Begleitartefakten. Anschließend führt Ask Me ein typspezifisches Interview, um genau die noch fehlenden Informationen für das Leitartefakt und die wichtigsten Folgeartefakte zu erheben. Aus den Antworten werden Kontext, erste Inhalte und die passende Artefaktstruktur direkt weiter aufgebaut.

**Vorbedingungen:**
- Ein aktives Domainpack mit definierten Leitartefakten ist im Workspace verfügbar.
- Das gewählte Leitartefakt besitzt Guided-Creation-, Bootstrap- und AskMe-Verträge.
- Pflichtbegleiter, Relationen und Typed Context sind im Artefakttyp-Vertrag modelliert.

**Schritte:**
1. Nutzer legt ein neues Board an und wählt im Graph-Create-Picker ein Leitartefakt des aktiven Domainpacks.
2. Das System legt den Graphen mit dem gewählten Leitartefakt als Root-Artefakt an.
3. Das System erzeugt oder schlägt obligatorische und sinnvolle Begleitartefakte entlang der Bootstrap-Regeln rekursiv vor und legt die fachlich passenden Relationen an.
4. Ask Me startet automatisch für das Leitartefakt oder den initialen Graph-Kontext.
5. Ask Me stellt nur Fragen zu Informationen, die für die Erstellung des Leitartefakts oder der priorisierten Begleitartefakte noch fehlen und nicht bereits aus vorhandenem Kontext, Typed Context oder bestehenden Artefakten ableitbar sind.
6. Antworten werden direkt im richtigen Artefaktkontext konsolidiert und stehen für Folgefragen sowie Generierungsflüsse sofort zur Verfügung.
7. Nach ausreichender Antworttiefe erzeugt das System erste belastbare Inhalte für das Leitartefakt und kann weitere Folgeartefakte gezielt anreichern oder aktivieren.
8. Der Nutzer erhält einen arbeitsfähigen Startgraphen mit Root-Artefakt, Begleitartefakten, Relationen, konsolidiertem Kontext und ersten formulierbaren Inhalten.

**Akzeptanzkriterien:**
- Der Graph startet aus einem Leitartefakt und nicht aus einer generischen leeren Struktur.
- Pflichtartefakte und sinnvolle Folgeartefakte werden aus dem Domainpack automatisch vorgeschlagen oder angelegt.
- Ask Me nutzt die Terminologie, Fokusfragen und Kontextregeln des gewählten Artefakttyps.
- Ask Me fragt keine Informationen erneut ab, die bereits im Artefaktkontext, in verbundenen Pflichtartefakten oder im Typed Context vorhanden sind.
- Antworten landen im richtigen Artefakt und werden konsolidiert statt nur angehängt.
- Nach dem Interview ist mindestens das Leitartefakt in einem Zustand, aus dem direkt ein brauchbarer Erstinhalt erzeugt werden kann.
- Der generische Fallback bleibt erreichbar, falls kein passendes Leitartefakt gewählt wird.

**Abhängigkeiten:** TKT-447 (Graph-Create-Picker), TKT-454 (AskMe v2 Typed Context), TKT-456 (Guided Graph Bootstrap), TKT-350 (Ask Me Kontext-Konsolidierung), TKT-391 (Content-Bootstrap)  
**Refs:** §4.4a Ask Me, §12 Domainpacks, §12.1 Domainpack Bootstrapping, §0A.5 Guided Creation und Bootstrap v2, §0A.6 AskMe- und KI-Vertrag v2

---

### UC-185 — Artefakt überarbeiten: Erstentwurf, Weiterentwicklung oder Feedback-Vorschläge je nach Zustand
**Status:** Phase 5  
**Rollen:** member, approver, workspace_admin  
**Beschreibung:** Ein Nutzer löst auf einem Artefakt genau eine sichtbare Aktion `Überarbeiten` aus. Das System entscheidet anhand von Inhalt, Freigabestatus, Lock-Situation, Strukturschutz und Domainpack-Kontext, ob direkt ein Erstentwurf oder eine Weiterentwicklung erzeugt werden darf oder ob stattdessen ein Vorschlagsmodus nötig ist. Dieser Vorschlagsmodus kann gemischte, einzeln prüfbare Feedback-Items und bei größeren, zusammenhängenden Änderungen zusätzlich ein neues unapproved Zielartefakt erzeugen, das über eine explizite Kante `version_of` mit dem Ausgangsartefakt verbunden ist. Dadurch bleibt der Flow für Nutzer einheitlich, während approved oder gesperrte Artefakte weiterhin nicht still überschrieben werden.

**Vorbedingungen:**
- Ein Artefakt mit editierbarem `body_md` oder nutzbarem Kontext ist im Graph vorhanden.
- Der bestehende Generierungs- und Feedback-Pfad ist im Workspace verfügbar.
- Domainpack-Termini, Typed Context und relevante Nachbarartefakte können für den Artefakttyp geladen werden.

**Schritte:**
1. Nutzer wählt auf einem Artefakt die Aktion `Überarbeiten`.
2. Das System bestimmt den effektiven Modus aus Artefaktzustand, `approval_status`, Lock-Situation, `structure_lock`, vorhandenem Inhalt und Domainpack-Hinweisen.
3. Ist das Artefakt leer oder noch nicht freigegeben und nicht durch einen anderen Nutzer gesperrt, erzeugt das System direkt einen Erstentwurf oder entwickelt den vorhandenen Arbeitsstand weiter.
4. Ist das Artefakt bereits `approved` oder durch einen anderen Nutzer gelockt, schreibt das System nicht direkt in das Artefakt, sondern erzeugt einen Vorschlagsmodus mit gemischten Vorschlägen: einzelne Feedback-Items für lokale Änderungen sowie, falls sinnvoller, ein neues unapproved Zielartefakt als größere Arbeitsversion.
5. Entsteht ein neues Zielartefakt, wird es über die Kante `version_of` mit dem Ursprung verknüpft und bleibt zunächst klar als nicht freigegebene Weiterarbeit markiert.
6. Der Nutzer prüft Feedback-Items oder die neue Arbeitsversion und kann Vorschläge einzeln anwenden, verwerfen oder die neue Version weiterbearbeiten.
7. Jede direkte Überarbeitung, jede übernommene Feedback-Änderung und jede erzeugte neue Version erzeugt eine nachvollziehbare Spur mit Trace und Undo.
8. Der resultierende Artefaktzustand bleibt konsistent mit Kontext, Freigaberegeln, Versionsbezug und den bereits vorhandenen Feedback-/Review-Mechanismen.

**Akzeptanzkriterien:**
- Für Nutzer gibt es genau eine sichtbare Aktion `Überarbeiten`; der Systemmodus wird intern aus dem Zustand des Artefakts abgeleitet.
- Leere oder unapproved Artefakte können direkt einen Erstinhalt erzeugen oder den vorhandenen Entwurf weiterentwickeln.
- Bei `approval_status=approved` erfolgt keine stille Überschreibung des Artefaktinhalts.
- Bei Lock durch einen anderen Nutzer erfolgt kein direkter Write; stattdessen entstehen Feedback-Items.
- Im Vorschlagsmodus sind gemischte Vorschläge zulässig: einzelne Text-/Strukturhinweise, kompaktere Änderungsblöcke und bei größeren Änderungen ein neues unapproved Zielartefakt.
- Die erzeugten Vorschläge sind einzeln überprüfbar und einzeln anwendbar oder ablehnbar; eine neue Arbeitsversion bleibt klar vom freigegebenen Ursprung getrennt.
- `structure_lock` verhindert strukturelle Umbauten; textuelle Vorschläge bleiben als Feedback zulässig oder werden transparent als nicht ausführbar erklärt.
- Domainpack-Terminologie, Typed Context und vorhandener Artefaktkontext werden sowohl für direkte Überarbeitung als auch für Feedback-Vorschläge genutzt.
- Wenn eine neue Arbeitsversion erzeugt wird, ist sie mit einer expliziten `version_of`-Kante an das Ursprungsartefakt gebunden.
- Direkte Writes und Feedback-Übernahmen bleiben trace- und undo-fähig.

**Abhängigkeiten:** TKT-335 (Generierungs-Entry-Points), TKT-069 (Feedback speichern und verarbeiten), TKT-101 (Freeze-Guard für approved), TKT-350 (Ask Me Kontext-Konsolidierung), TKT-454 (AskMe v2 Typed Context), TKT-472 (Version-of-Kante für Arbeitsversionen)  
**Refs:** §4.4a Ask Me, §4.5 Merge/Split, §12 Domainpacks, Konzept-Add Executable Artifacts, Konzept-Add Action Contracts, Konzept-Add Human Checkpoints

---

### UC-186 — Artefaktinhalt domainpack- und research-gestützt erzeugen
**Status:** Phase 5 / Sprint 6.5  
**Rollen:** member, approver, workspace_admin  
**Beschreibung:** Ein Nutzer löst auf einem einzelnen Artefakt eine Generierung oder Erstbefüllung aus. Das aktive Domainpack beschreibt für diesen Artefakttyp die erwartete Zielstruktur, die fachliche Arbeitsanweisung und ob vor der Formulierung eine Internetrecherche durchgeführt werden soll. Das System bündelt Artefakt-Context, Graphkontext und Web-Evidenz in einem kontrollierten Generate-Lauf, erzeugt daraus einen belastbaren Ersttext oder Refresh-Vorschlag und macht Research-Modus, Quellen und degradierte Recherche im Artefaktlauf sichtbar.

**Vorbedingungen:**
- Ein aktives Domainpack enthält für den Ziel-Artefakttyp einen fachlichen Generate-Vertrag mit Struktur- und Arbeitsanweisungsanteil.
- Für den Tenant ist ein nutzbarer Web-Search-Provider konfiguriert oder es besteht ein definierter Fallback auf lokale Generierung ohne Web-Evidenz.
- Das Zielartefakt besitzt ausreichend lokalen Context oder ist in einem Zustand, in dem der Generate-Lauf fehlenden Context transparent rückmelden darf.

**Schritte:**
1. Nutzer wählt auf einem Artefakt `Text erzeugen`, `Text aus Context` oder einen gleichwertigen Generate-Pfad.
2. Das System liest den Domainpack-Vertrag des Artefakttyps und bestimmt daraus Zielstruktur, Arbeitsanweisung und Research-Modus.
3. Falls der Vertrag Web-Recherche verlangt oder empfiehlt, baut das System eine fachlich passende Suchanfrage aus Artefakttyp, Titel, vorhandenem Context und Domainpack-Hinweisen.
4. Das System ruft Web-Recherche-Ergebnisse ab, kuratiert sie als Evidence Bundle und markiert deren Herkunft explizit.
5. Das System kombiniert Domainpack-Strukturvorgabe, Arbeitsanweisung, lokalen Artefakt- und Graphkontext sowie das Evidence Bundle zu einem einzigen Generate-Prompt.
6. Das System erzeugt daraus einen Ersttext oder einen überarbeiteten Textstand, ohne den lokalen Context oder die Web-Evidenz als unsichtbare Nebenlogik zu verstecken.
7. Der Nutzer erhält das Ergebnis als kontrollierten Artefaktlauf mit sichtbarem Research-Modus, Quellenhinweisen und Apply-/Checkpoint-Information.
8. Wenn keine verwertbaren Recherchetreffer vorliegen oder Recherche nicht verfügbar ist, fällt das System kontrolliert auf einen lokalen Generate-Lauf zurück und markiert diese Degradation sichtbar.

**Akzeptanzkriterien:**
- Die Inhaltsbildung eines Artefakts ist pro Artefakttyp fachlich aus dem aktiven Domainpack steuerbar und nicht nur aus generischen Systemprompts ableitbar.
- Zielstruktur und Arbeitsanweisung des Domainpacks wirken im selben Generate-Lauf wie Artefakt- und Graphkontext; sie landen nicht in voneinander getrennten Nebenpfaden.
- Web-Recherche kann als vorgeschalteter Evidenzschritt genutzt werden und bleibt im Lauf als explizite Quelle sichtbar.
- Der Generate-Lauf funktioniert auch ohne Webtreffer oder ohne verfügbaren Search-Provider weiter, markiert diese Degradation aber nachvollziehbar.
- Der resultierende Text gilt als abgeleiteter Artefaktstand; Quellen, Research-Modus und Ausführungsform bleiben im Execution-Run oder einer gleichwertigen Artefaktlauf-Zusammenfassung sichtbar.
- Der Nutzer muss keine separate Recherche-Workbench bedienen, um einen research-gestützten Artefaktentwurf zu erhalten.
- V1 bleibt auf einzelne Artefakte begrenzt; es entsteht daraus noch keine automatische graphweite Multi-Artefakt-Ausführung.

**Abhängigkeiten:** SPRINT-6.3 (Execution Runs und Apply-Contract), SPRINT-6.4 (stabiler Text/Context-Unterbau), TKT-339 (Generate-Policy), TKT-403–405 (Search-/Deep-Search-Unterbau), TKT-490–493  
**Refs:** §6.4 Deep Research, §12 Domainpacks, Konzept-Text/Context, Konzept-LLM-Routing, Konzept-Add Executable Artifacts

---

### Phase 2 — Testbar nach Phase-2-Abschluss (12 UCs)

Voraussetzungen: Context Synthesizer, vollständige Registry mit Cursor-Pagination, Sampling-Eval, Tool-Allowlist-UI, Evidence-Migration.

| UC | Kurztitel | Blocker (Phase-2-Feature) |
|---|---|---|
| UC-024 | Human-Scale Cluster-Split | Automatisches rekursives Splitting > 40 Artefakte |
| UC-029 | Automatisierter Artefakt-Entwurf | AI-assisted Schema-Generierung via Domainpack |
| UC-048 | Freshness & Refresh (Dataset 7 Tage alt) | `freshness_score` + `POST /datasets/{id}/refresh` |
| UC-050 | Delegation an Spezial-Expert | Expert-Delegation-Protokoll |
| UC-051 | Capability-Score Update nach Feedback | `expert_instances.capability_score`-Update |
| UC-052 | Trainingsmodus (Regel in Settings) | Trainings-Knowledge-Item + PromptAssembler v1 |
| UC-059 | Zyklus-Auflösung (zyklische Abhängigkeit) | Best-Effort-Heuristik + Trace-Notiz |
| UC-060 | Cluster-Splitting Edge-Case (45 Artefakte) | Cluster-Split-Algorithmus (= UC-024) |
| UC-140 | Registry-View Performance bei 500+ | Cursor-Pagination p95 < 2 s |
| UC-150 | Evidence-Migration JSONB → Normalform | Migration-Job + JSONB-Fallback |
| UC-176 | Tägliche Backup wird erstellt | Automatisierter DB-Backup-Job |
| UC-177 | Restore-Prozedur getestet | Test-Restore in Staging, RTO ≤ 24 h |
| UC-181 | Graph als fortlaufendes Dokument + Reorder | Persistente Sortierfelder + Reorder-API/UI |

---

### Phase 3 — Testbar nach Phase-3-Abschluss (3 UCs)

Voraussetzungen: pgvector produktiv, Google Connector, Expert-Sharing-Framework.

| UC | Kurztitel | Blocker (Phase-3-Feature) |
|---|---|---|
| UC-038 | Google Drive Sync (Whitelist) | Drive-Connector + Sync-Job |
| UC-053 | Expert-Sharing (Tenant-Veröffentlichung) | Expert-Sharing + Abonnement-API |
| UC-054 | MCP-Expert Integration (externer Expert) | MCP-Protokoll + Catalog-UI |
| UC-183 | Großes MD-Dokument → Zergliederungsvorschlag | Smart Paste (TKT-137 + TKT-290, Sprint 3.2) |

---

### Phase 4 — Testbar nach Phase-4-Abschluss (2 UCs)

| UC | Kurztitel | Blocker (Phase-4-Feature) |
|---|---|---|
| UC-042 | Retention & Purge (30 Tage) | Retention-Job + Purge-Pipeline + Soft-Delete-Endverarbeitung |
| UC-184 | Board-Start aus Leitartefakt + Ask Me + Auto-Begleiter | Graph-Create-Picker + Guided Bootstrap + AskMe Typed Context + Content-Bootstrap |

---

### Phase 5 — Testbar nach Phase-5-Abschluss (1 UC)

| UC | Kurztitel | Blocker (Phase-5-Feature) |
|---|---|---|
| UC-185 | Überarbeiten mit zustandsabhängigem Direkt- oder Feedback-Modus | Einheitlicher Überarbeiten-Resolver + Feedback-Vorschläge für approved/locked Artefakte |

---

### Zusammenfassung Testbarkeits-Verteilung

| Phase | Anzahl UCs | Anteil |
|---|---|---|
| **Phase 0** (jetzt) | 11 | 9 % |
| **Phase 1** | 93 | 78 % |
| **Phase 2** | 12 | 10 % |
| **Phase 3** | 4 | 3 % |
| **Phase 4** | 2 | 2 % |
| **Phase 5** | 1 | 1 % |
| **Gesamt definiert** | **123** | **100 %** |

> UC-061–UC-120 (Sektionen 11–20) sind noch nicht ausformuliert und daher nicht enthalten.
