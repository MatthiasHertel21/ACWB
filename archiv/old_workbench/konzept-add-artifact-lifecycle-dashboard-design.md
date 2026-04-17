# Konzept-Add: Artifact Lifecycle Dashboard Design

Stand: 17. März 2026  
Status: Umsetzungsdesign / Zielbild-Vertiefung  
Verwandte Dokumente: `docs/konzept-add-artifact-lifecycle-dashboard.md`, `docs/konzept-add-artifact-lifecycle.md`, `docs/konzept-text-context.md`, `docs/konzept-add-execution-runs.md`, `docs/konzept-add-action-contracts.md`, `docs/konzept-add-human-checkpoints.md`, `docs/konzept-ux.md`

## 1. Ziel

Dieses Dokument konkretisiert das Zielbild aus `docs/konzept-add-artifact-lifecycle-dashboard.md` in eine Form, die direkt in Backend- und Frontend-Arbeit geschnitten werden kann.

Es beantwortet fünf praktische Fragen:

1. Wie soll der neue Tab `Lifecycle` im Overlay konkret aufgebaut sein?
2. Welcher Read-Model-Contract wird dafür benötigt?
3. Welche Timeline-Ereignisse werden im ersten Schritt tatsächlich gezeigt?
4. Wie werden Versionen, Restore und Optimierungsvorschläge integriert?
5. Wie erfolgt die Umsetzung in kleinen, testbaren Inkrementen?

Dieses Dokument bleibt bewusst unterhalb eines finalen DB-Schemas, aber oberhalb einzelner Tickets.

---

## 2. Scope dieses Designs

Dieses Umsetzungsdesign behandelt:

- den neuen Overlay-Tab `Lifecycle`,
- die Verlagerung des letzten Runs aus `Why`,
- ein gemeinsames Read Model für Status, Timeline und Vorschläge,
- erste Versionen- und Restore-Fähigkeit auf Read- und UI-Ebene,
- sowie eine klare Reihenfolge für die Umsetzung.

Leitregel dieses Designs:

- die Lifecycle-Chronik ist **objektiv artefaktbezogen**,
- viewer-spezifische Aufmerksamkeitssignale bleiben davon getrennt.

Nicht Teil dieses Designs sind:

- ein vollständiges neues Persistenzmodell für alle Lifecycle-Zustände,
- ein vollständiger Audit-Browser,
- eine globale Versionsverwaltung über alle Objektarten,
- oder eine sofortige Ablösung aller bestehenden Trace-/Undo-Mechaniken.

---

## 3. Ziel-UI im Overlay

Der bisherige Reiter `Historie` wird in `Lifecycle` umbenannt.

Der neue Tab besteht im Zielbild aus fünf Abschnitten in fester Reihenfolge.

### 3.1 Abschnitt A: Lifecycle Summary

Der obere Bereich ist eine kompakte Gegenwartslese.

Er zeigt:

- Arbeitsreife
- Qualitätsstatus
- Freigabestatus
- offene Entscheidungen
- Drift-/Refresh-Signal
- letzten relevanten Änderungszeitpunkt
- ggf. aktuelle Mitwirkende

Vorgesehene UI-Elemente:

- Status-Badges
- kurze Summary-Zeile
- kleine Warn-/Hinweis-Chips
- ein kompakter Satz wie:
  - `Context Ready · Qualität partial · 2 offene Entscheidungen · Refresh empfohlen`

Ziel:

Der Nutzer soll in unter drei Sekunden wissen, in welcher Lage sich das Artefakt befindet.

### 3.2 Abschnitt B: Next Best Actions

Unter der Summary steht ein kleiner Block mit 1 bis 3 priorisierten Folgeaktionen.

Beispiele:

- `Text erzeugen`
- `Review starten`
- `Refresh aus aktuellem Kontext`
- `Version vergleichen`
- `Offene Entscheidungen prüfen`

Jede Aktion hat:

- Label
- Kurzbegründung
- optional direkt ausführbaren CTA
- optional Deep Link zu weiterführendem Bereich im Overlay

Ziel:

Der Tab soll nicht nur Verlauf zeigen, sondern den nächsten sinnvollen Schritt lesbar machen.

### 3.3 Abschnitt C: Gemeinsame Timeline

Die Timeline ist die Standardansicht.

Sie zeigt gemischt, aber einheitlich formatiert:

- Lifecycle-Ereignisse
- Runs
- Entscheidungen
- Inhaltsänderungen
- Collaboration-Ereignisse
- Versionen und Restore

Jeder Eintrag zeigt mindestens:

- Zeit
- Typ / Kategorie
- Haupttext
- optional Actor
- optional Status vor/nachher
- optionale Sekundärdetails
- optionale Folgeaktion

Layout-Prinzip:

- eine vertikale Timeline
- neueste Ereignisse oben
- klar unterscheidbare Kategorien mit ruhigen Farben und Icons
- technische Details standardmäßig eingeklappt

### 3.4 Abschnitt D: Versionslinie

Versionen sollen in die Timeline eingebettet sein, aber zusätzlich einen kleinen fokussierten Bereich für Vergleich und Restore haben.

Dieser Bereich zeigt:

- aktuelle Fassung
- relevante Vorversionen oder Arbeitsvarianten
- `version_of`-Bezug
- Restore- und Compare-Aktionen

Erste Ausbaustufe:

- keine vollständige Versionsmatrix,
- sondern eine schlanke Liste relevanter Versionseinträge und früherer Trace-/Restore-Stände.

### 3.5 Abschnitt E: Technische Details

Nur aufklappbar, nicht standardmäßig offen.

Inhalte:

- trace_id
- undo-fähig ja/nein
- candidate_id
- checkpoint_type
- research_dataset_id
- Referenzen auf Feedback, Version oder Run

Leitregel:

Fachsprache ist Standard. Technik bleibt verfügbar, aber sekundär.

---

## 4. Relationship zum Why-Tab

Der Block `Letzter Lauf` wird aus `Why` in `Lifecycle` verlagert.

### 4.1 Was in `Lifecycle` gehört

- letzter Run
- frühere Runs
- Apply-Contract-Bezug
- Checkpoint-Bezug
- Folgeereignisse aus Runs
- Quellenzusammenfassung im Verlaufskontext

### 4.2 Was in `Why` bleibt

- Begründungstext
- Qualitätsflags und Anforderungen
- fachliche Feldlogik
- ausführlichere Quellen- oder Review-Lesart

Ziel:

`Why` erklärt, `Lifecycle` erzählt und steuert.

---

## 5. Empfohlenes Read Model

Für das Zielbild wird ein dediziertes Read Model empfohlen.

Arbeitstitel:

- `GET /artifacts/{artifact_id}/lifecycle`

Dieser Endpoint soll nicht nur Catch-up liefern, sondern ein verdichtetes Dashboard-Modell.

### 5.1 Top-Level-Struktur

Vorgeschlagene Struktur:

```json
{
  "artifact_id": 123,
  "generated_at": "2026-03-17T12:00:00Z",
  "summary": {
    "work_status": "context_ready",
    "quality_status": "partial",
    "approval_status": "draft",
    "drift_status": "context_newer",
    "drift_reason": "context_growth_after_last_text_sync",
    "last_changed_at": "2026-03-17T11:42:00Z",
    "open_decision_count": 2,
    "active_user_count": 1,
    "current_version_label": "Aktueller Arbeitsstand"
  },
  "recommended_actions": [],
  "timeline": [],
  "versions": [],
  "viewer_state": {
    "last_seen_at": "2026-03-16T08:00:00Z",
    "has_unseen_items": true
  },
  "meta": {
    "timeline_count": 17,
    "has_more": false
  }
}
```

### 5.2 Summary Block

Der `summary`-Block soll nur Read-Daten enthalten, keine zusätzliche Action-Logik.

Empfohlene Felder:

- `work_status`
- `quality_status`
- `approval_status`
- `drift_status`
- `drift_reason`
- `last_changed_at`
- `open_decision_count`
- `active_user_count`
- `current_version_label`
- optional `version_origin_artifact_id`

### 5.3 Recommended Actions Block

Jede empfohlene Aktion soll strukturiert geliefert werden.

Vorgeschlagene Struktur:

```json
{
  "action_key": "refresh_text",
  "label": "Text aktualisieren",
  "reason": "Der Kontext ist neuer als der Text.",
  "priority": "high",
  "checkpoint_type": "review",
  "cta_mode": "direct",
  "deep_link": "timeline:latest_run"
}
```

Empfohlene Felder:

- `action_key`
- `label`
- `reason`
- `priority`
- `checkpoint_type`
  - `none`
  - `confirm`
  - `review`
  - `approve`
  - `override`
- `cta_mode`
  - `direct`
  - `open_panel`
  - `open_compare`
  - `review_only`
- `deep_link`

Wichtig:

`checkpoint_type` ist **nicht optional**.

Auch direkt ausführbare Vorschläge müssen fachlich ausdrücken,
ob sie ohne Checkpoint laufen oder welche Form menschlicher Absicherung nötig ist.

### 5.4 Timeline Block

Die Timeline ist der wichtigste Teil des neuen Contracts.

Jeder Eintrag soll ein gemeinsames Grundschema haben.

Vorgeschlagene Mindeststruktur:

```json
{
  "event_id": "run:trace-77",
  "happened_at": "2026-03-17T11:42:00Z",
  "category": "run",
  "event_type": "text_refreshed",
  "title": "Text aus aktuellem Kontext aktualisiert",
  "summary": "Der Text wurde nach neuen Kontextaenderungen neu erzeugt.",
  "actor": {
    "kind": "user",
    "user_id": 7,
    "display_name": "Anna"
  },
  "status_before": "generated",
  "status_after": "generated",
  "badges": ["refresh", "review_optional"],
  "refs": {
    "trace_id": "trace-77",
    "run_ref": "latest_execution_run",
    "feedback_id": null,
    "candidate_id": null,
    "version_id": null
  },
  "actions": []
}
```

Pflichtfelder:

- `event_id`
- `happened_at`
- `category`
- `event_type`
- `title`
- `summary`

Optionale Felder:

- `actor`
- `status_before`
- `status_after`
- `badges`
- `refs`
- `details`
- `actions`

### 5.5 Versions Block

Zusätzlich zur Timeline wird ein kompakter Versionsblock empfohlen.

Vorgeschlagene Struktur:

```json
{
  "version_id": "artifact-version:2026-03-17-review-1",
  "label": "Arbeitsstand vor Review",
  "created_at": "2026-03-17T10:15:00Z",
  "origin_type": "artifact_version",
  "is_current": false,
  "restorable": true,
  "comparable": true,
  "source": {
    "trace_id": "abc-123",
    "version_of_artifact_id": 98
  }
}
```

Wichtig:

- `version_id` referenziert eine fachliche Artefakt-Version oder Working Variant,
- nicht bloß einen technischen Trace-Anker.

Traces bleiben im Versionsblock als Herkunfts- oder Restore-Referenz sichtbar,
werden aber nicht automatisch zu Versionen erhoben.

---

## 6. Empfohlene Timeline-Kategorien

Für die erste Version des Read Models werden sechs Kategorien empfohlen.

### 6.1 `lifecycle`

Beispiele:

- `entered_context_ready`
- `entered_generated`
- `entered_needs_refresh`
- `approved`

### 6.2 `run`

Beispiele:

- `generate_started`
- `generate_completed`
- `refresh_completed`
- `review_completed`
- `candidate_executed`

### 6.3 `decision`

Beispiele:

- `decision_opened`
- `decision_confirmed`
- `decision_approved`
- `finding_accepted`

### 6.4 `content`

Beispiele:

- `context_updated`
- `text_updated`
- `feedback_applied`
- `feedback_dismissed`

### 6.5 `version`

Beispiele:

- `version_created`
- `variant_created`
- `restored_from_version`
- `version_compared`

### 6.6 `collaboration`

Beispiele:

- `feedback_added`
- `mentioned`
- `artifact_updated`
- `review_requested`

---

## 7. First-Cut Event Mapping

Der erste Implementierungsschnitt sollte vorhandene Signale wiederverwenden, bevor neue Persistenz eingeführt wird.

### 7.1 Bereits direkt ableitbar

- Collaboration Catch-up Items
- `text_context_meta` für Drift und Work-Status
- `latest_execution_run`
- `latest_apply_contract`
- `pending_decisions`
- `graph_candidates` mit Status
- `research_dataset`
- `collaboration_summary`
- `version_of`-Hinweise

### 7.2 Zunächst heuristisch ableitbar

- `refresh_recommended`
- `review_recommended`
- `version_compare_recommended`

Wichtig:

Heuristisch ableitbare Signale dürfen im ersten Schnitt in:

- Summary,
- Badges,
- Recommended Actions

verwendet werden,
aber **nicht als datierte historische Timeline-Ereignisse**.

### 7.3 Erst später sauber modellieren

- echte historische Lifecycle-Transitionen mit Zeitstempeln
- vollständige Versionenliste pro Artefakt
- Restore-Historie über einzelne frühere Stände hinweg
- mehrstufige Review-/Approve-Ketten

---

## 8. Versionen und Restore im ersten Umsetzungsschnitt

Versionen und Restore sind wichtig, aber sollten pragmatisch eingeführt werden.

### 8.1 First-Cut Read Side

Im ersten Schritt genügen folgende Quellen:

- `version_of_artifact_id` aus Metadaten
- Trace-/Undo-Referenzen aus bestehenden Write-Flows
- bekannte Variant- oder Candidate-Erzeugungen
- Restore-nahe Ereignisse, sobald sie im Trace referenzierbar sind

### 8.2 First-Cut UI

Im ersten Schritt reicht:

- Anzeige von Ursprung / Arbeitsversion
- sichtbare Restore-Kandidaten, wenn vorhanden
- Link zu Compare oder Trace-Detail
- kein vollständiger Side-by-Side-Diff im selben Sprint erforderlich

### 8.3 Restore-Interaktion

Restore soll im UI so gelesen werden:

- `Diesen Stand als neuen aktuellen Arbeitsstand wiederherstellen`

Nicht:

- `Zurueckspulen`

Die Wirkung muss klar kommuniziert werden:

- es entsteht ein neuer aktueller Stand,
- Historie bleibt erhalten,
- der Restore erscheint selbst wieder in der Timeline.

---

## 9. Empfohlene Heuristik fuer Recommended Actions

Die erste Version der Vorschlagslogik darf bewusst einfach bleiben.

### 9.1 Prioritaetsregeln

1. Offene High-Risk-Entscheidungen zuerst
2. Danach Drift / Refresh-Bedarf
3. Danach fehlender nächster Lifecycle-Schritt
4. Danach Versions- oder Compare-Vorschläge
5. Danach Optimierung oder Verdichtung

### 9.2 Beispielregeln

- Wenn `work_status = draft` und `context_ready = false`:
  - `Kontext aufbauen`
- Wenn `work_status = context_ready` und kein belastbarer Text vorliegt:
  - `Text erzeugen`
- Wenn `drift_status = context_newer`:
  - `Text aktualisieren`
- Wenn `pending_decisions` nicht leer:
  - `Offene Entscheidungen prüfen`
- Wenn `latest_execution_run.findings` kritisch wirken:
  - `Review starten`
- Wenn `version_of_artifact_id` vorhanden:
  - `Version mit Ursprung vergleichen`

### 9.3 UX-Regel

Es sollen nie mehr als drei empfohlene Aktionen gleichzeitig prominent angezeigt werden.

---

## 10. API-Strategie

Es werden zwei Wege denkbar, aber nur einer empfohlen.

### 10.1 Nicht empfohlen: Frontend aggregiert alles selbst

Nachteile:

- Logik verteilt sich stark im Client
- Mapping wird inkonsistent
- Tests werden schwerer
- Versions- und Timeline-Logik dupliziert Backend-Wissen

### 10.2 Empfohlen: dedizierter Read-Model-Endpoint

Vorteile:

- eine fachlich stabile Dashboard-Sicht
- klar testbarer Contract
- bessere Evolvierbarkeit
- leichtere spätere Timeline-Erweiterung

Empfehlung:

Der bestehende Catch-up-Endpoint bleibt zunächst bestehen,
aber der neue Lifecycle-Tab konsumiert mittelfristig einen eigenen Dashboard-Endpoint.

---

## 11. Frontend-Architektur

Empfohlen wird eine klare Trennung in kleine Renderblöcke.

### 11.1 Neue UI-Bausteine

Vorgeschlagene Komponenten:

- `ArtifactLifecycleSummaryPanel`
- `ArtifactLifecycleActionsPanel`
- `ArtifactLifecycleTimeline`
- `ArtifactLifecycleVersionList`
- `ArtifactLifecycleEventCard`

Diese Bausteine sollen im Overlay zusammengesetzt werden,
nicht als monolithischer JSX-Block in `App.tsx` bleiben.

### 11.2 Migration des bestehenden History-Tabs

Pragmatischer Weg:

1. vorhandene History-Logik beibehalten,
2. Tab umbenennen,
3. neuen Renderzweig für Summary und Aktionen ergänzen,
4. vorhandene Catch-up-Einträge als erste Timeline-Quelle weiterverwenden,
5. danach Read-Model-Endpoint einhängen.

---

## 12. Umsetzung in Inkrementen

### 12.1 Inkrement A: Rename + Run Move + Summary

Backend:

- vorerst keine neue API nötig oder nur minimale Erweiterung

Frontend:

- `Historie` → `Lifecycle`
- `Letzter Lauf` aus `Why` in `Lifecycle`
- Summary-Block über bestehende Detaildaten
- erster `Next Best Actions`-Block aus vorhandenen Heuristiken

Akzeptanzkriterium:

- Der Tab ist semantisch neu lesbar, ohne dass die Tiefe des Systems schon voll ausgebaut sein muss.

### 12.2 Inkrement B: Lifecycle Read Model v1

Backend:

- neuer `GET /artifacts/{id}/lifecycle`
- Mapping aus bestehenden Signalen auf Timeline-Einträge

Frontend:

- Umstellung des Tabs auf neues Read Model
- Timeline-Cards mit Kategorien und Referenzen

Akzeptanzkriterium:

- Eine gemeinsame Chronologie für Catch-up, Runs und Decisions ist sichtbar.

### 12.3 Inkrement C: Versionen + Restore v1

Backend:

- Versionenliste aus vorhandenen Referenzen und Restore-Ereignissen
- erste Restore-fähige Targets im Read Model markieren

Frontend:

- Versionsliste
- Restore-CTA
- Compare-CTA

Akzeptanzkriterium:

- Frühere relevante Arbeitsstände sind sichtbar und als neuer Stand wiederherstellbar.

### 12.4 Inkrement D: Guidance + Deep Links

Backend:

- stabilere `recommended_actions`
- reichere Referenzen pro Timeline-Eintrag

Frontend:

- direkte Aktionen und Deep Links
- optionale Filter oder Gruppierung

Akzeptanzkriterium:

- Das Dashboard führt sinnvoll, statt nur zu dokumentieren.

---

## 13. Teststrategie

### 13.1 Backend

Abzusichern sind mindestens:

- Contract-Form des neuen Lifecycle-Endpoints
- korrekte Timeline-Kategoriezuordnung
- korrekte Priorisierung empfohlener Aktionen
- Verhalten bei fehlenden Runs, fehlenden Versionen und leerer Timeline

### 13.2 Frontend

Abzusichern sind mindestens:

- Tabname und Verlagerung des letzten Runs
- Rendering von Summary, Actions und Timeline
- Rendern gemischter Timeline-Einträge
- leere Zustände
- Versionen- und Restore-CTA-Sichtbarkeit

### 13.3 Produktlogik

Wichtig sind Regressionen für:

- bestehendes Catch-up
- Why-Tab nach Run-Verlagerung
- offene Entscheidungen
- Candidate-Statusanzeigen
- Text/Context-Heuristiken

---

## 14. Offene Designentscheidungen

Vor dem ersten tiefen Build sollten diese Punkte bewusst bestätigt werden:

1. Soll `Lifecycle` im ersten Schnitt schon Versions-CTAs enthalten oder nur Versionseinträge?
2. Reicht zunächst ein Read Model ohne Pagination, oder wird Timeline-Pagination früh benötigt?
3. Welche Ereignisse bekommen direkte CTA-Aktionen und welche bleiben nur lesbar?
4. Sollen Compare-Ansichten im Overlay selbst starten oder in einen eigenen Dialog führen?
5. Welche Restore-Aktionen brauchen Confirm, welche Approve?

---

## 15. Kurzfazit

Das neue Lifecycle Dashboard sollte nicht als kosmetische Erweiterung des Catch-up-Tabs gebaut werden,
sondern als klarer neuer Read Layer über bereits vorhandene Artefakt-Signale.

Die empfohlene Architektur ist:

- `Lifecycle` als neuer Overlay-Tabname,
- `Why` wieder stärker als Erklärungs-Tab,
- dedizierter Backend-Read-Model-Endpoint,
- eine gemeinsame Timeline für Status, Runs, Entscheidungen, Inhalt, Collaboration und Versionen,
- schrittweiser Ausbau in vier Inkrementen.

Damit entsteht eine fachlich lesbare Steuerungsoberfläche für lebende Artefakte,
ohne sofort ein übergroßes neues Persistenzsystem bauen zu müssen.