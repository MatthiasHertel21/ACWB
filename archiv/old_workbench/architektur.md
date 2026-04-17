# Architekturübersicht AIBoard

Stand: 8. März 2026  
Status: Analyse-Dokument (Ist-Zustand + Refactoring-Zielbild)

## 1. Ziel und Scope

Dieses Dokument beschreibt die aktuelle Systemarchitektur der Codebase (Backend, Frontend, Datenhaltung, Laufzeit, Integrationen), bewertet Vorteile und Risiken und leitet konkrete Refactoring-Vorschläge mit Priorisierung ab.

**Scope:**
- Laufzeit- und Deploy-Architektur
- Backend-Architektur (API, Services, Datenmodell, Jobs)
- Frontend-Architektur (Routing, State, API-Schicht, UI-Komposition)
- Datenflüsse und Querfunktionen (Auth, Multi-Tenant, Observability, Domainpacks, LLM/RAG)
- Refactoring-Roadmap

**Nicht im Scope:**
- Vollständige Security-Auditierung
- Last-/Performance-Benchmarks mit Messwerten
- Produktfachliche Priorisierung außerhalb technischer Architektur

---

## 2. Systemkontext

AIBoard ist als **Modular Monolith** aufgebaut:

- **Backend:** FastAPI + SQLAlchemy + Alembic
- **Frontend:** React + Vite + React Query + Zustand
- **Daten:** Postgres
- **Queue/Jobs:** Redis + RQ (ergänzt durch FastAPI `BackgroundTasks`)
- **LLM/RAG:** OpenRouter-basierte Services mit Fallback-Logik
- **Runtime:** Docker Compose

### 2.1 Laufzeit-Topologie

Über [docker-compose.yml](../docker-compose.yml):

- `api` (Port-Mapping `18000 -> 8000`)
- `frontend` (Port-Mapping `15173 -> 5173`)
- `db` (Postgres 16)
- `redis` (Redis 7)

Health/Readiness werden im Backend bereitgestellt:
- `GET /health`
- `GET /ready`

---

## 3. Backend-Architektur

### 3.1 App-Assembly und Router-Modularisierung

Die zentrale Assembly liegt in [backend/app/main.py](../backend/app/main.py):

- Router-Registrierung für viele Domänen (`auth`, `chat`, `graphs`, `workspaces`, `connectors`, `ask_me`, etc.)
- CORS-Konfiguration aus Settings
- Request-Observability-Middleware mit `X-Request-ID`/`X-Trace-ID`
- optionales `Base.metadata.create_all` (feature-flagged)

**Bewertung:** Gute modulare Router-Struktur, jedoch hohe Breite mit stark unterschiedlicher Tiefe pro Modul.

### 3.2 Konfiguration

Zentrale Settings in [backend/app/config.py](../backend/app/config.py), u. a.:
- DB, JWT, CORS
- OpenRouter/LLM
- OIDC
- RAG-/Token-Grenzen
- Feature-Flags

**Vorteil:** zentrale Konfigurationsquelle.  
**Risiko:** große Menge funktionsspezifischer Flags in einer Datei erhöht Drift-/Fehlkonfigurationsrisiko.

### 3.3 API-Schicht

Router liegen in [backend/app/routes](../backend/app/routes/). Derzeit 28 Route-Dateien.

Auffällig:
- [backend/app/routes/chat.py](../backend/app/routes/chat.py) ist sehr groß (2568 LOC) und aggregiert viele Verantwortungen (Intent, Feedback, Operational Model, Locking, Guardrails, Prompting-Integration).
- Weitere Domänen sind klarer geschnitten (z. B. `ask_me`, `artifact_files`, `connectors_*`).

### 3.4 Service-Schicht

Services liegen in [backend/app/services](../backend/app/services/) (53 Dateien), u. a.:
- LLM-Aufrufe in [backend/app/services/llm.py](../backend/app/services/llm.py)
- Promptaufbau in [backend/app/services/prompt_assembler.py](../backend/app/services/prompt_assembler.py)
- Graph-Patch/Heuristiken in [backend/app/services/graph_patch.py](../backend/app/services/graph_patch.py)
- Domainpack-Mechanik in [backend/app/services/domainpack_loader.py](../backend/app/services/domainpack_loader.py) und [backend/app/services/domainpack_validator.py](../backend/app/services/domainpack_validator.py)

**Vorteil:** Funktionslogik ist überwiegend in Services und nicht ausschließlich in Routern konzentriert.  
**Risiko:** Teilweise starke Kopplung zwischen einzelnen Services und großen Routern.

### 3.5 Datenmodell

Zentrale ORM-Modelle in [backend/app/models/models.py](../backend/app/models/models.py) (1056 LOC):
- Tenant/Workspace/Role
- Graph/Node/Edge/Artifact
- ChatSession/ChatMessage/Interactions
- Trace-/Undo-Objekte
- Connector-/RAG-/Export-/AskMe-nahe Entitäten

**Vorteil:** Einheitliches Modell und schnelle Weiterentwicklung.  
**Risiko:** zentrale Modell-Datei als Skalierungsgrenze (Migrationskomplexität, hohe kognitive Last, Ownership-Unschärfe).

### 3.6 AuthN/AuthZ und Multi-Tenant

Dependencies in [backend/app/deps.py](../backend/app/deps.py):
- JWT-Token-Auflösung
- Rollenprüfung (`require_roles`)
- Workspace-Capabilities (`read/edit/approve/manage_roles/export`)
- DB-Session-Kontext (`set_config` für tenant/user)

**Vorteil:** klare Capability-basierte Autorisierung auf Workspace-Ebene.  
**Risiko:** bei wachsender Codefläche besteht Gefahr inkonsistenter Anwendung von Guards in neuen Endpoints.

### 3.7 Jobs, Queue und Background Processing

Aktuell hybrides Modell:

1. **RQ/Redis-basiert** in [backend/app/services/jobs.py](../backend/app/services/jobs.py)  
2. **FastAPI `BackgroundTasks`** (z. B. Embedding/Uploads)  
3. **separate Worker-Skripte** wie [backend/app/workers/connector_refresh_worker.py](../backend/app/workers/connector_refresh_worker.py)

**Vorteil:** pragmatische Umsetzung pro Use Case.  
**Risiko:** uneinheitliche Delivery-/Retry-/Observability-Semantik zwischen Pfaden.

---

## 4. Frontend-Architektur

### 4.1 Shell und Routing

Entry in [frontend/src/main.tsx](../frontend/src/main.tsx):
- React Query Provider
- BrowserRouter (inkl. v7 Future Flags)
- öffentliche Routen (`/view/:token`, `/invite/:token`) + Haupt-SPA

Routen-Parsing-Helfer in [frontend/src/router.tsx](../frontend/src/router.tsx).

### 4.2 API-Schicht und Typmodell

Zentrale API-Fassade in [frontend/src/api.ts](../frontend/src/api.ts) (2971 LOC):
- sehr umfassende Typdefinitionen
- HTTP-Aufrufe zu praktisch allen Backend-Endpunkten
- zentrale Fehler-Mapping-/Client-Logik

**Vorteil:** einheitlicher Clientzugriff.  
**Risiko:** hohe Änderungsdichte in einer Datei, Konfliktpotenzial im Team, geringer Modulzuschnitt.

### 4.3 UI-Komposition und State

Hauptorchestrierung in [frontend/src/App.tsx](../frontend/src/App.tsx) (8044 LOC):
- Auth, Graph, Chat, Registry, Overlay, Settings, Connector-Flows, Tutorial, Ask Me, Split/Merge etc.

Global-State in [frontend/src/store/appStore.ts](../frontend/src/store/appStore.ts) (Zustand + Persist).

**Vorteil:** alle Interaktionen an einem Ort leicht nachvollziehbar.  
**Risiko:** klassischer „God Component“-Effekt (schwierige Tests, Regressionsrisiko, geringer Wiederverwendungsgrad).

### 4.4 Build/Bundle

- Vite-Konfiguration in [frontend/vite.config.ts](../frontend/vite.config.ts)
- bewusstes Chunking (Mermaid/XYFlow/Recharts/Markdown)

**Vorteil:** gute Grundlage für Performancesteuerung.  
**Risiko:** große App-Shell belastet Initialkomplexität trotz Vendor-Splitting.

---

## 5. Datenflüsse und Kern-Use-Cases

### 5.1 Chat → Intent/Prompt → Patch/Antwort

1. Frontend sendet Nachricht
2. Backend klassifiziert Intent/Guardrails
3. PromptAssembler baut Kontext
4. LLM-Service liefert Struktur oder Antwort
5. Graph/Artifact/Trace werden aktualisiert
6. Frontend synchronisiert View + Undo/Feedback

### 5.2 Ask-Me-Flow

- API in `ask_me`-Router
- Session-/Frage-/Antwort-/Rephrase-/Close-Lifecycle
- Kontextkonsolidierung über Service-Schicht
- UI-Aktivierung über dedizierte Komponenten/Hook

### 5.3 RAG-/Dateifluss

- Upload → Extraktion/Chunking/Embedding
- Queue-/Background-Trigger je nach Pfad
- Prompt-Integration via PromptAssembler/Embedding-Service

### 5.4 Connector-Flow

- OAuth- und Refresh-Flows in separaten Connector-Routern/Services
- periodische Refresh-Mechanik mit Worker-Unterstützung

---

## 6. Architektur-Vorteile (Zusammenfassung)

1. **Hohe Delivery-Geschwindigkeit** durch Modular-Monolith-Ansatz.
2. **Technologie-Stack ist robust und mainstream** (FastAPI, SQLAlchemy, React, Vite, Redis).
3. **Funktionsbreite bereits produktiv relevant** (RAG, Ask Me, Connectoren, Sharing, RBAC, Telemetrie).
4. **Gute Ausgangslage für Governance** dank Domainpack-Schema und Validatoren.
5. **Signifikante Testbasis** (101 Backend-Testdateien).

---

## 7. Hauptrisiken (priorisiert)

### R1 — Wartbarkeit/Regression durch übergroße Kernmodule
- Betroffen: `chat.py`, `App.tsx`, `api.ts`, `models.py`
- Auswirkung: steigende Defect-Rate, langsame Reviews, hohe Onboarding-Kosten

### R2 — Uneinheitliche Asynchronitätsstrategie
- Mischbetrieb RQ + BackgroundTasks + Worker-Skripte
- Auswirkung: inkonsistente Fehlerbehandlung und Betriebstransparenz

### R3 — Konfigurationsdrift zwischen Umgebungen
- z. B. API-URL im Compose-Frontend auf externe Domain gesetzt
- Auswirkung: falsche Zielsysteme, schwer reproduzierbare Fehlerbilder

### R4 — Zugriffs-/Tenant-Isolationsrisiko bei Skalierung
- Guard-Ansatz ist gut, aber stark von disziplinierter Anwendung abhängig
- Auswirkung: potenziell kritische Datenzugriffsfehler bei zukünftigen Features

### R5 — Datenmodell-Konzentration
- großes zentrales ORM-Modell als Change-Hotspot
- Auswirkung: Migrations- und Refactoring-Aufwand wächst überproportional

---

## 8. Zielbild (12–16 Wochen)

- **Weiterhin Modular Monolith**, aber mit klaren internen Domänengrenzen.
- API-Handler dünn, Services use-case-orientiert.
- Einheitliche Async-Pipeline (bevorzugt über RQ für langlaufende Jobs).
- Frontend in Feature-Slices statt zentraler Shell-Logik.
- Metrik-/Trace-Standard für Sync und Async.
- Verbindliche Architektur-Gates in CI (Lint + Struktur + API/Contract Checks).

---

## 9. Konkrete Refactoring-Vorschläge

### Phase A — Stabilisierung (kurzfristig)

1. **A1: Chat-Route zerlegen**
   - Ziel: `chat.py` in Submodule (message, interaction, feedback, undo/redo, policy)
   - Ergebnis: kleinere Handler, bessere Testbarkeit

2. **A2: API-Client modularisieren**
   - Ziel: `frontend/src/api.ts` in Domänenmodule (`api/chat.ts`, `api/graph.ts`, `api/connectors.ts`, ...)
   - Ergebnis: geringere Merge-Konflikte, klarere Ownership

3. **A3: App.tsx in Feature-Container schneiden**
   - Ziel: AuthShell, GraphShell, ChatShell, SettingsShell, OverlayShell
   - Ergebnis: geringeres Regressionsrisiko, kürzere Kompilations-/Reviewzyklen

4. **A4: Async-Policy definieren**
   - Ziel: dokumentiert festlegen, welche Jobs über RQ laufen müssen
   - Ergebnis: konsistente Retry-/Timeout-/DLQ-Semantik

5. **A5: Config-Härtung**
   - Ziel: Umgebungsprofile (`local/stage/prod`) und Guard-Checks gegen gefährliche Defaults
   - Ergebnis: weniger Drift/Fehlrouting

### Phase B — Strukturhärtung (mittelfristig)

6. **B1: Backend-Domänenpakete mit klaren Ports**
   - z. B. `domain/chat`, `domain/graph`, `domain/connectors`, `domain/rag`
   - Ergebnis: klare Abhängigkeitsrichtung

7. **B2: Modell-Datei aufsplitten**
   - Ziel: pro Domäne eigene Model-Module mit gemeinsamem Import-Index
   - Ergebnis: isolierte Migrationen, weniger Konflikte

8. **B3: Einheitliche Fehler-/Problem-DTOs**
   - Ziel: standardisierte Fehlerstruktur für Frontend und Telemetrie
   - Ergebnis: bessere Diagnose und UX-Konsistenz

9. **B4: Observability für Async-Jobs**
   - Ziel: Job-Lifecycle-Metriken + Trace-Korrelation (`trace_id` durchgängig)
   - Ergebnis: schnelleres Incident-Debugging

10. **B5: Contract-Tests für Kernrouten**
    - Ziel: stabile API-Verträge für Chat/Graph/AskMe/Connectoren
    - Ergebnis: höhere Release-Sicherheit

### Phase C — Skalierungsfähigkeit (strategisch)

11. **C1: Frontend Feature Folder + Shared UI Contracts**
12. **C2: Read-/Write-Pfade stärker trennen (CQRS-light intern)**
13. **C3: Domainpack CI-Validator als Gate (Schema + semantic lint)**
14. **C4: Performance-Budgets (API-Latenz, Bundle, DB-Queries)**
15. **C5: Security-Regression-Suite für Multi-Tenant-Boundaries**

---

## 10. Priorisierung (Impact × Risiko)

**Top 5 mit höchstem Nutzen in kurzer Zeit:**
1. A1 Chat-Route zerlegen
2. A3 App.tsx aufteilen
3. A2 API-Client modularisieren
4. A4 Async-Policy vereinheitlichen
5. A5 Config-Härtung

---

## 11. Messbare Erfolgskriterien

- Reduktion maximaler Dateigröße:
  - `App.tsx` < 3000 LOC
  - `chat.py` < 1200 LOC
  - `api.ts` < 1200 LOC (Summe verteilt auf Module)
- Unit/Integration-Tests bleiben stabil (keine sinkende Abdeckung in Kernmodulen)
- Async-Fehler mit eindeutiger Trace-ID in Logs/Monitoring nachvollziehbar
- Keine Environment-Drift zwischen local und deployter compose-Umgebung
- Onboarding neuer Entwickler: „erste produktive Änderung“ < 1 Tag

---

## 12. Anhang: Evidenzpunkte (Codebasis)

- App-Assembly: [backend/app/main.py](../backend/app/main.py)
- Config: [backend/app/config.py](../backend/app/config.py)
- DB-Basis: [backend/app/db.py](../backend/app/db.py)
- Auth/Capabilities: [backend/app/deps.py](../backend/app/deps.py)
- Zentrale Modelle: [backend/app/models/models.py](../backend/app/models/models.py)
- Zentraler Chat-Flow: [backend/app/routes/chat.py](../backend/app/routes/chat.py)
- Ask-Me-API: [backend/app/routes/ask_me.py](../backend/app/routes/ask_me.py)
- Job-Infra: [backend/app/services/jobs.py](../backend/app/services/jobs.py)
- Connector-Worker: [backend/app/workers/connector_refresh_worker.py](../backend/app/workers/connector_refresh_worker.py)
- Frontend Entry: [frontend/src/main.tsx](../frontend/src/main.tsx)
- Frontend API-Fassade: [frontend/src/api.ts](../frontend/src/api.ts)
- Frontend Hauptshell: [frontend/src/App.tsx](../frontend/src/App.tsx)
- Frontend Global State: [frontend/src/store/appStore.ts](../frontend/src/store/appStore.ts)
- Domainpack Loader: [backend/app/services/domainpack_loader.py](../backend/app/services/domainpack_loader.py)
- Domainpack Validator: [backend/app/services/domainpack_validator.py](../backend/app/services/domainpack_validator.py)
- Domainpack Schema: [backend/app/schemas/domainpack_schema.json](../backend/app/schemas/domainpack_schema.json)
