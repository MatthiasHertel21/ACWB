# AI Workbench — Konzept Google Drive (Productization Gap & Rollout Plan)

> Zusammengeführt aus:
> - `konzept-add-google-drive-productization-gap.md` (Stand 20. März 2026) — Teil A: Gap-Analyse & Produktdefinition
> - `konzept-add-google-drive-rollout-plan.md` (Stand 18. März 2026) — Teil B: Delivery Plan SPRINT-8.6

Stand: 18.–20. März 2026  
Status: proposed  
**Zugehörige TKTs:** TKT-537 (OAuth + Whitelist-Connector), TKT-538 (Sync → SourceDocument), TKT-539 (Bulk Import Backend), TKT-540 (Admin UI), TKT-541 (Hardening + E2E)  
**Sprint:** SPRINT-8.6

---

## Teil A — Productization Gap

### A.1 Zielbild v1

Google Drive soll als reales Produktfeature verfügbar sein, nicht nur als Backend-Baustein. Für v1 gilt:

- Tenant-weiter Google-Drive-Connector, verwaltet durch `tenant_admin` oder `owner`
- OAuth serverseitig, keine manuelle `auth_json`-Eingabe im Produktfluss
- Abdeckung von `My Drive` und `Shared Drives`
- Folder-Whitelist als harte Produktregel für Crawl, Sync, Retrieval und Bulk-Import
- Sichtbarer Admin-Flow für Connect, Root-/Ordnerauswahl, Sync-Status, Fehler und Bulk-Import
- Bulk-Import eines ausgewählten Ordners als Mehrfach-Graph-Import (`ein Ordner → mehrere Graphen`)
- Source-Ingestion endet nicht bei Connector-Metadaten, sondern führt zu `SourceDocument`, `SourceChunk` und nutzbaren Graphen

### A.2 Soll-Stand aus Konzept und Roadmap

- `docs/konzept.md` beschreibt Google Drive als MVP-Connector mit Read-only, policy-gesteuert und über Whitelist eingeschränkt.
- `docs/usecases.md` spezifiziert mit UC-038 einen Google-Drive-Sync über freigegebene Ordner.
- `docs/features.md` ordnet Drive in den Bereich Verbindungen und externe Quellen ein.
- `docs/sprints/SPRINT-4.6.md` und `docs/tickets/TKT-376.md` setzen Google Drive als ersten produktiven Adapter des generischen Source-Stacks.

### A.3 Ist-Stand in der Codebase

**Vorhandene Stärken:**
- Generischer Source-Adapter-Contract: `backend/app/services/source_adapters/__init__.py`
- Google-Drive-Adapter: `backend/app/services/source_adapters/google_drive.py`
- Source-Connector-, Sync- und Graph-Build-Routen: `backend/app/routes/sources.py`, `backend/app/routes/source_graphs.py`
- Kanonisches Modell: `SourceConnector`, `SourceDocument`, `SourceChunk`, `InferredEdgeCandidate` in `backend/app/models/models.py`
- Normalisierung und Graph-Build: `backend/app/services/source_normalization.py`, `backend/app/services/source_graph_builder.py`

**Produktische Lücken:**
- Der Sync-Pfad in `backend/app/services/source_sync.py` erzeugt keine `SourceDocument`- oder `SourceChunk`-Einträge.
- `root_ref` wird gespeichert, aber nicht als Whitelist-Regel durchgängig erzwungen.
- Kein produktisierter Google-OAuth-Flow für Admins im `/sources`-Pfad.
- Kein Frontend für den neuen Source-Stack; vorhandene Connector-UI arbeitet auf dem älteren `/connectors`-Modell.
- Paralleler Legacy-Strang in `backend/app/services/connector_sync_service.py`.
- Bulk-Import von Drive nach Graph existiert nicht als benutzbares Feature.

### A.4 Gap-Matrix

| Bereich | Soll | Ist | Gap |
|---------|------|-----|-----|
| Auth & Ownership | Tenant-weiter Admin-Connector mit serverseitigem OAuth | `/sources/connect` erwartet direkt `auth_json` | Kein produktischer Auth-Flow |
| Scope & Whitelist | My Drive + Shared Drives + Folder-Whitelist | Adapter kann Roots/Items listen, `root_ref` nur gespeichert | Whitelist nicht hart erzwungen |
| Sync | Crawl/Delta-Sync mit echten Dokumentupdates | Run-/Checkpoint-Logik vorhanden | Keine Persistenz von Dokumenten/Chunks |
| Dokumentmodell | `SourceDocument` und `SourceChunk` für Drive | Modelle und Normalisierung existieren | Nicht an den Drive-Sync angeschlossen |
| Graph-Build | Drive-Ordner in nutzbare Graphen überführen | Graph-Build-Service und Review-Pfad vorhanden | Kein Bulk-Import-Produktfluss |
| UI | Admin Connect, Status, Sync, Import | Keine Frontend-Integration für `/sources` | Feature nicht sichtbar/nutzbar |
| Produktkonsistenz | Ein kanonischer Drive-Pfad | Neuer Source-Stack plus Legacy-Connector-Strang | Architektur-Drift |
| Absicherung | E2E-Tests für Drive feature availability | Contract- und Bausteintests vorhanden | Keine End-to-End-Produktabsicherung |

### A.5 Hauptursachen

1. Source-Adapter-Stack ist technisch weiter als die Produktverdrahtung.
2. Sync-Orchestrierung, Normalisierung und Graph-Build sind als getrennte Bausteine vorhanden, aber nicht als durchgängiger Produktpfad zusammengeführt.
3. Frontend und OAuth-Flow folgen noch nicht dem neuen `/sources`-Modell.
4. Bulk-Import als Graph ist konzeptionell vorbereitet, aber nicht als Feature definiert.

### A.6 Produkt-Definition für "verfügbar"

Google Drive gilt erst dann als verfügbares Feature, wenn alle folgenden Punkte erfüllt sind:

- Ein Admin kann einen tenant-weiten Drive-Connector über OAuth verbinden.
- Der Admin kann `My Drive`, `Shared Drives` und konkrete Ordner für die Whitelist auswählen.
- Ein initialer Crawl erzeugt `SourceDocument`- und `SourceChunk`-Einträge mit sichtbarem Sync-Status.
- Delta-Sync arbeitet nur auf whitelisted Roots/Folders und aktualisiert geänderte Dokumente deterministisch.
- Der Admin kann einen Drive-Ordner als Mehrfach-Graph-Import starten und bekommt einen Importreport.
- Der Flow ist im Frontend erreichbar und ohne manuelle API-Eingriffe bedienbar.
- Die gesamte Kette ist durch Integrationstests und einen manuellen Smoke-Run abgesichert.

### A.7 Nicht-Ziele für v1

- Schreibzugriffe auf Google Drive
- Freie Connector-Nutzung pro User ohne Tenant-Governance
- Ungesteuerte Vollindizierung des gesamten Drives ohne Whitelist
- Automatische Clustering-/Graph-Aufteilung ohne Admin-Steuerung jenseits des definierten Bulk-Import-Flows

---

## Teil B — Rollout Plan (Delivery Plan SPRINT-8.6)

### B.1 Leitprinzipien

- Der neue `/sources`-Stack ist der kanonische Google-Drive-Pfad.
- Jeder PR muss für sich reviewbar, testbar und rückrollbar sein.
- Keine UI auf instabilen API-Provisorien aufsetzen, wenn sich der Backend-Contract noch bewegt.
- Bulk-Import kommt erst nach belastbarer Connector- und Sync-Pipeline.

### B.2 Abhängigkeitskette

1. Tenant-weiter OAuth- und Whitelist-Connector
2. Whitelist-enforced Sync bis `SourceDocument` und `SourceChunk`
3. Bulk-Import-Backend auf Basis persistierter Source-Dokumente
4. Admin-UI für Connect, Status, Sync und Import
5. Hardening, E2E, Doku-Abnahme

### B.3 PR-Schnitte

**PR-1 — Contract Foundation für Google Drive Source Connector (TKT-537)**
- API-Schemas für Auth-Start, Callback, Root-Listing und Whitelist
- Datenmodell-Entscheid für `SourceConnector.config_json` und OAuth-State-Persistenz
- Security-Regeln für tenant-weite Admin-Connectoren
- Tests für Contract und Access Rules
- _Merge-Voraussetzung:_ Contract stabil genug für Sync- und Frontend-PRs

**PR-2 — Google Drive OAuth und Root Discovery (TKT-537)**
- OAuth-Start und Callback; tenant-weite Connector-Erzeugung/Aktualisierung
- Root-/Folder-Discovery, Whitelist-Persistenz
- _Merge-Voraussetzung:_ PR-1 gemerged

**PR-3 — Sync Core: Crawl zu SourceDocument (TKT-538)**
- `run_initial_crawl()` für `google_drive` mit `fetch_content()` und `normalize_item()`
- Whitelist-Enforcement im Crawl
- `SourceDocument.metadata_json`-Standard für Drive
- Sync-Run-Summary für Dokumentstatistiken
- _Merge-Voraussetzung:_ PR-2 gemerged, Testdaten vorhanden

**PR-4 — Sync Delta und Checkpoint Hardening (TKT-538, TKT-541)**
- `run_delta_sync()` für `google_drive`
- Checkpoint-/Watermark-Erweiterung pro Root
- Behandlung ungültiger Tokens und nicht extrahierbarer Dateien
- Verbesserte Metrics/Audit-Signale
- _Merge-Voraussetzung:_ PR-3 gemerged

**PR-5 — Bulk Import Backend: Folder zu Mehrfach-Graph (TKT-539)**
- Bulk-Import-Endpoint, Import-Run-/Report-Modell
- Mehrfach-Graph-Zuordnung aus einem Folder
- Graph-Build-Anstoß und Review-/Fehlerreport
- _Merge-Voraussetzung:_ PR-3 gemerged (idealerweise PR-4)

**PR-6 — Admin UI für Connect und Sync (TKT-540)**
- Connect/Reconnect-UI, Root-/Folder-Whitelist-UI
- Sync-Status, letzte Fehler, Dokumentzählungen
- Admin-only-Sichtbarkeit
- _Merge-Voraussetzung:_ PR-2 und PR-3 gemerged

**PR-7 — Admin UI für Bulk Import und Importreport (TKT-539, TKT-540)**
- Bulk-Import-Start aus der UI
- Auswahl eines whitelisted Ordners
- Importreport mit Graph-Anzahlen, Fehlern und Review-Kandidaten
- _Merge-Voraussetzung:_ PR-5 und PR-6 gemerged

**PR-8 — Product Hardening und E2E-Abnahme (TKT-541)**
- Security-/Quota-/Audit-Hardening
- E2E-Testkette für Connect, Crawl, Delta-Sync und Bulk-Import
- Dokumentation der manuellen Smoke-Abnahme
- Legacy-Pfad in `connector_sync_service.py` als nicht-kanonisch markieren oder Rückbauplan dokumentieren
- _Merge-Voraussetzung:_ PR-2 bis PR-7 gemerged

### B.4 Merge-Reihenfolge

PR-1 → PR-2 → PR-3 → PR-4 → PR-5 → PR-6 → PR-7 → PR-8

### B.5 Kritische Abhängigkeiten

- Ohne OAuth- und Root-Discovery-Contract ist die Whitelist-UI nur Spekulation.
- Ohne persistierte `SourceDocument`-Basis ist Bulk-Import fachlich nicht belastbar.
- Ohne Delta-/Checkpoint-Hardening ist der produktive Betrieb über längere Zeit nicht stabil.
- Ohne Admin-UI bleibt das Feature trotz Backend-Umsetzung nicht verfügbar.

### B.6 Review-Strategie

| PRs | Fokus |
|-----|-------|
| PR-1 bis PR-4 | Primär Backend-Review |
| PR-5 | Gemeinsamer Backend-/Produkt-Review (Importsemantik) |
| PR-6 und PR-7 | Gemeinsamer Frontend-/Produkt-Review |
| PR-8 | QS-/Ops-orientierter Review (Fehlerbilder, Nachvollziehbarkeit) |

### B.7 Release-Definition für SPRINT-8.6

Ein Release aus SPRINT-8.6 ist nur freigabefähig, wenn folgendes gemeinsam vorliegt:

- OAuth-Connect funktioniert für einen tenant-weiten Admin-Connector
- Whitelist für `My Drive` und `Shared Drives` ist sicher- und wirksam
- Initial Crawl und Delta-Sync erzeugen echte `SourceDocument`-/`SourceChunk`-Daten
- Bulk-Import eines whitelisted Ordners erzeugt mehrere Graphen mit Report
- Admin-UI ist benutzbar
- E2E- und Smoke-Abnahme sind dokumentiert

### B.8 Offene Risiko-Hinweise

- Google-API-Besonderheiten bei Shared Drives dürfen nicht in den allgemeinen Source-Contract durchsickern, wenn sie nur Drive betreffen.
- Folder-Whitelist muss serverseitig erzwungen werden; reine UI-Validierung reicht nicht.
