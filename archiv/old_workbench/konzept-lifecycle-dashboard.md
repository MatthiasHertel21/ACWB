# AI Workbench — Konzept: Lifecycle Dashboard

Stand: 21. März 2026  
Status: Konsolidiertes Konzept (zusammengeführt aus 2 Quelldokumenten)  
Ersetzt:
- `docs/konzept-add-artifact-lifecycle-dashboard.md`
- `docs/konzept-add-artifact-lifecycle-dashboard-design.md`

Verwandte Dokumente: `docs/konzept-artefakt-system.md`, `docs/konzept-text-context.md`,
`docs/konzept-ux.md`, `docs/konzept-graph-ux.md`

---

## Inhaltsübersicht

- [Teil A — Fachliches Konzept (Zielbild)](#teil-a--fachliches-konzept-zielbild)
- [Teil B — Umsetzungsdesign (Implementierungsschnitt)](#teil-b--umsetzungsdesign-implementierungsschnitt)

---

# Teil A — Fachliches Konzept (Zielbild)

Stand: 17. März 2026

## A.1 Ziel

Dieser Teil beschreibt den Ausbauschritt des Artefakt-Overlays:

- aus dem heutigen Reiter `Historie` wird ein fachlich lesbares **Lifecycle Dashboard**,
- das nicht nur Collaboration-Catch-up zeigt,
- sondern den **vollständigen Arbeitsverlauf** eines Artefakts,
- den **aktuellen Lifecycle-Zustand**,
- **offene Entscheidungen und nächste sinnvolle Aktionen**,
- sowie **Versionen, Restore und Optimierungsvorschläge**.

Das Ziel ist ausdrücklich **kein technischer Audit-Browser**.

Das Ziel ist eine Arbeitsoberfläche, die auf eine einzige Frage antwortet:

> Wo steht dieses Artefakt gerade, wie ist es dorthin gekommen, und was ist jetzt der sinnvollste nächste Schritt?

---

## A.2 Ausgangslage

Der heutige Reiter `Historie` erfüllt einen sinnvollen Zweck, ist aber fachlich enger als das geplante Zielbild.

Aktuell ist er vor allem:

1. ein persönlicher **Catch-up-Feed seit dem letzten Besuch**,
2. mit wenigen kompakten Ereignistypen,
3. stark auf Aufmerksamkeit und Collaboration fokussiert,
4. aber noch **kein vollständiger Artefakt-Lifecycle-Verlauf**.

Der Ist-Zustand verteilt relevante Signale über mehrere Bereiche:

- `Historie`: Catch-up seit `last_seen_at`
- Header: aktiv, zuletzt bearbeitet, Beteiligte
- `Why`: letzter Run, Apply-Contract, Quellen, Findings
- Decision-/Support-Bereich: offene Entscheidungen, Graph-Kandidaten, Research-Dataset
- Text/Context-Modell: leichte Lifecycle- und Drift-Signale
- Trace/Undo: technisch vorhanden, aber nicht als Artefakt-Zeitlinie aufbereitet

Wichtig: `last_seen_at` bleibt ein **viewer-spezifisches Aufmerksamkeitssignal** — nicht Teil der objektiven Artefakt-Chronik.

---

## A.3 Problem

Ohne integriertes Lifecycle Dashboard entstehen fünf Probleme:

1. Der aktuelle Zustand ist sichtbar, aber sein Weg dorthin bleibt fragmentiert.
2. Letzte Runs, offene Entscheidungen, Versionen und Drift liegen in getrennten UI-Inseln.
3. Trace- und Undo-Mechaniken existieren, sind aber fachlich kaum als Arbeitsverlauf lesbar.
4. Nutzer sehen vergangene Ereignisse, aber nicht klar genug den **nächsten sinnvollen Schritt**.
5. Versionen und Restore wirken wie technische Sonderfälle statt wie normale Bestandteile eines lebenden Artefakts.

---

## A.4 Leitprinzip

Das Dashboard soll drei Dinge gleichzeitig leisten:

1. **Status lesbar machen** — Welcher Arbeits-, Qualitäts- und Freigabezustand liegt vor?
2. **Verlauf lesbar machen** — Welche Arbeit, Entscheidungen, Runs, Versionen führten zu diesem Zustand?
3. **Handlung lesbar machen** — Welche Aktion ist jetzt sinnvoll, zulässig oder empfohlen?

> Nicht rohe Eventfülle ist das Ziel, sondern eine fachlich priorisierte Chronologie mit Handlungsklarheit.

---

## A.5 Zielbild des Reiters

Der Reiter soll perspektivisch nicht mehr `Historie`, sondern **`Lifecycle`** heißen.

`Lifecycle` betont: aktuellen Reifezustand, Verlauf, Entscheidungslogik und nächste sinnvolle Schritte.

Beim Öffnen des Reiters soll der Nutzer schnell erfassen können:

1. In welchem Zustand ist das Artefakt gerade?
2. Was ist seit Entstehung oder seit dem letzten wichtigen Stand passiert?
3. Gibt es offene Risiken, Entscheidungen oder Drift?
4. Welche Versionen existieren?
5. Was sollte ich als Nächstes tun?

---

## A.6 Informationsarchitektur des Lifecycle Dashboards

Vier logisch getrennte, visuell verbundene Bereiche:

### A.6.1 Bereich A: Aktueller Stand

- Arbeitsreife / Lifecycle-Zustand
- Qualitätslage
- Freigabelage
- offene Entscheidungen
- Drift- oder Refresh-Bedarf
- letzter relevanter Bearbeitungszeitpunkt
- ggf. aktive Nutzer oder jüngste Mitwirkende

Dieser Bereich ist kein Verlauf, sondern eine verdichtete Gegenwartslese.

### A.6.2 Bereich B: Nächste sinnvolle Schritte

Kleiner Block mit empfohlenen Aktionen, entstanden aus: Lifecycle-Zustand, Drift-Signalen, offenen Entscheidungen, Action Contract, Human Checkpoints, letzter Run- und Kandidatenlage.

Beispiele: `Kontext aufbauen`, `Text erzeugen`, `Text aktualisieren`, `Review starten`, `Freigabe vorbereiten`, `Outcome Check starten`, `Version vergleichen`.

### A.6.3 Bereich C: Gemeinsame Chronologie

Keine getrennten Teilhistorien für Run, Feedback, Version, Review — sondern eine **einzige Zeitlinie für alles**.

### A.6.4 Bereich D: Versionen und Restore

Versionen gehören ins Dashboard, weil sie fachlich Teil des Arbeitsverlaufs sind. Zeigt: frühere relevante Stände, Arbeitsversionen und Ableitungen, Ursprung/Abstammung, Restore-Möglichkeit, Vergleichsmöglichkeiten.

---

## A.7 Welche Ereignisse in die Zeitlinie gehören

### A.7.1 Lifecycle-Übergänge
`draft`, `context_ready`, `generated`, `under_review`, `validated`, `approved`, `needs_refresh`, `archived`

Wichtig: Solange historische Transitionen nicht explizit persistiert sind, entstehen keine scheinpräzisen Timeline-Ereignisse mit erfundenem Zeitpunkt. Vorläufige Lifecycle-Lesarten gehören in Summary, Status-Badges und Vorschlagslogik — nicht als vollwertige historische Timeline-Einträge.

### A.7.2 Inhalts- und Kontextarbeit
Kontext geändert, Text erzeugt, Text aktualisiert, Feedback übernommen/verworfen, Feldwerte geändert

### A.7.3 Runs und Actions
Generate-Run, Refresh-Run, Review-Run, Candidate Execute/Apply, Research-gestützter Lauf, Outcome-/Compare-Run

Für jeden Eintrag soll sichtbar sein: Trigger, Ergebniszusammenfassung, zentrale Findings, Degradations, Quellen- oder Evidenzhinweise.

### A.7.4 Entscheidungsereignisse
Neue offene Entscheidung entstanden, Review erforderlich, Confirm/Approve/Override erfolgt, kritisches Finding bewusst akzeptiert

### A.7.5 Versionsereignisse
Neue Arbeitsversion angelegt, Version abgeleitet, Restore auf früheren Stand durchgeführt, Vergleich zweier Versionen geöffnet

### A.7.6 Collaboration-Ereignisse
Feedback eingegangen, Erwähnung, Bearbeitung durch anderen Nutzer, neue Mitwirkende

---

## A.8 Versionen, Restore und Rücksprung

### A.8.1 Versionstaxonomie

1. **Artifact Version** — fachlich lesbarer, referenzierbarer Arbeitsstand
2. **Working Variant** — bewusst getrennte Arbeitsfassung mit `version_of`-Bezug
3. **Trace Anchor** — technischer Revisions- oder Undo-Anker (nicht automatisch eine fachliche Version)

> Nicht jeder Trace ist eine Version. Aber eine Version kann auf einen oder mehrere Traces verweisen.

### A.8.2 Restore-Prinzip

> Ein früherer Stand wird nicht heimlich zurückgespult, sondern bewusst als neuer aktueller Stand wiederhergestellt.

- Historie bleibt erhalten, Restore ist selbst ein neues Timeline-Ereignis.
- Restore kann sich technisch auf Trace-/Undo-Mechanik stützen, bleibt fachlich aber ein **neuer aktiver Artefaktstand**.

### A.8.3 Varianten und `version_of`

Bei approved Inhalten, die nicht direkt überschrieben werden dürfen, entsteht eine neue Arbeitsversion. Das Dashboard zeigt dann: Ursprung, aktuelle Arbeitsversion, ggf. Folgeversionen, und welche Fassung aktuell maßgeblich ist.

---

## A.9 Optimierungsvorschläge im Dashboard

Typische Vorschlagsquellen:
- Drift zwischen Context und Text
- offene Findings
- ausstehender Human Checkpoint
- stale oder konflikthafte Kandidaten
- approved Stand mit neuen Evidenzsignalen

Typische Vorschläge: `Refresh empfohlen`, `Review vor weiterer Ableitung empfohlen`, `Freigabe ausstehend`, `Version mit Ursprung vergleichen`, `Outcome Check starten`.

Vorschläge sind **assistiv**, nicht normativ. Jeder Vorschlag muss fachlich ausdrücken, ob und welcher Human Checkpoint für seine Ausführung erforderlich wäre.

---

## A.10 Beziehung zum Why-Tab

Der Block `Letzter Lauf` aus dem `Why`-Tab wird in das neue Lifecycle Dashboard verlagert.

Der letzte Run ist fachlich primär: Verlauf, Zustandsveränderung, Ausführungsereignis und Entscheidungsanker — nicht primär Begründungstext.

`Why`-Tab schärft dadurch seine eigentliche Rolle: Begründung, Qualitätslesart, Evidenz- und Quellenverständnis, fachliche Einordnung.

> Warum erklärt. Lifecycle erzählt und führt.

---

## A.11 Beziehung zu vorhandenen Datenquellen

### Bereits gut nutzbare Signale
- Catch-up-Items, Collaboration Summary
- `text_context_meta`, `pending_decisions`, `action_contracts`
- `latest_apply_contract`, `latest_execution_run`
- `graph_candidates`, `research_dataset`
- `trace_id` / Undo / Redo
- `version_of`-Verknüpfungen, Context-Revisionsspur

### Noch nicht ausreichend integrierte Mechaniken
- TracePatch / Undo / Redo
- Candidate-Statusverlauf
- Feedback-Apply-Spuren
- Arbeitsversionen bei geschützten Artefakten

Mittelfristig wird ein eigener, verdichteter Read-Model-Endpoint sinnvoll.

---

## A.12 UX-Prinzipien

1. **Eine gemeinsame Zeitlinie ist Standard** — Primärsicht ist eine einzige Chronologie.
2. **Fachsprache vor Techniksprache** — `Text aktualisiert` statt `trace_patch`, `context_revision_id`.
3. **Restore und Vergleich müssen leicht, aber nicht leichtfertig sein.**
4. **Nächster Schritt ist wichtiger als Vollständigkeit.**

---

## A.13 Umsetzung in Inkrementen

### Inkrement A: Semantik und UI-Struktur
- Reiter `Historie` → `Lifecycle`, `Letzter Lauf` aus `Why` in `Lifecycle` verlagern
- oberen Statusblock und Block `Nächste Schritte` ergänzen
- bestehende Catch-up-Einträge weiterverwenden

### Inkrement B: Verdichtete Lifecycle-Chronologie
- Catch-up, Runs, Decisions und Drift in eine gemeinsame Zeitlinie überführen
- erste fachliche Timeline-Kategorien einführen, Einträge mit Deep Links anreichern

### Inkrement C: Versionen und Restore
- Versionseinträge sichtbar machen, Compare-Ansichten ergänzen
- Restore als bewusste Aktion mit neuem Timeline-Eintrag modellieren

### Inkrement D: Intelligentes Guidance-Layer
- Optimierungsvorschläge aus Lifecycle, Contracts, Findings und Drift generieren
- empfohlene Folgeaktionen direkt aus dem Dashboard anstoßbar machen

---

## A.14 Offene fachliche Fragen

1. Welche Artefakt-Typen erzeugen bereits echte fachliche Versionen und welche nur Trace-Anker?
2. Soll jede Restore-Aktion immer einen neuen Arbeitsstand erzeugen?
3. Wie weit soll der Zeitstrahl rein Collaboration-getrieben bleiben vs. Lifecycle-/Versionsereignisse?
4. Welche Lifecycle-Zustände werden im ersten Schritt explizit angezeigt, welche nur implizit abgeleitet?
5. Welche Optimierungsvorschläge dürfen direkt ausführbar sein, welche nur als Hinweis?

---

# Teil B — Umsetzungsdesign (Implementierungsschnitt)

Stand: 17. März 2026

## B.1 Ziel

Dieser Teil konkretisiert das Zielbild aus Teil A in eine Form, die direkt in Backend- und Frontend-Arbeit geschnitten werden kann.

Scope: neuer Overlay-Tab `Lifecycle`, Verlagerung des letzten Runs aus `Why`, gemeinsames Read Model, erste Versionen- und Restore-Fähigkeit.

**Nicht** Teil dieses Designs: vollständiges neues Persistenzmodell, vollständiger Audit-Browser, globale Versionsverwaltung über alle Objektarten.

---

## B.2 Ziel-UI im Overlay

Der bisherige Reiter `Historie` wird in `Lifecycle` umbenannt.

Der neue Tab besteht im Zielbild aus fünf Abschnitten:

### B.2.1 Abschnitt A: Lifecycle Summary

Zeigt in unter drei Sekunden die Lage des Artefakts:
- Status-Badges: Arbeitsreife, Qualitätsstatus, Freigabestatus
- offene Entscheidungen (Zahl)
- Drift-/Refresh-Signal
- letzter relevanter Änderungszeitpunkt
- kurze Summary-Zeile z.B.: `Context Ready · Qualität partial · 2 offene Entscheidungen · Refresh empfohlen`

### B.2.2 Abschnitt B: Next Best Actions

1 bis 3 priorisierte Folgeaktionen, je mit: Label, Kurzbegründung, optional direktem CTA, optional Deep Link.

### B.2.3 Abschnitt C: Gemeinsame Timeline

Eine vertikale Timeline, neueste Ereignisse oben, klar unterscheidbare Kategorien mit ruhigen Farben und Icons, technische Details standardmäßig eingeklappt.

Jeder Eintrag zeigt mindestens: Zeit, Typ/Kategorie, Haupttext, optional Actor, optional Status vor/nachher, optionale Folgeaktion.

### B.2.4 Abschnitt D: Versionslinie

In die Timeline eingebettet, plus fokussierter Bereich für Vergleich und Restore.

Erste Ausbaustufe: keine vollständige Versionsmatrix, sondern schlanke Liste relevanter Versionseinträge.

### B.2.5 Abschnitt E: Technische Details

Nur aufklappbar, nicht standardmäßig offen: `trace_id`, `undo`-fähig, `candidate_id`, `checkpoint_type`, `research_dataset_id`.

---

## B.3 Empfohlenes Read Model

Arbeitstitel: `GET /artifacts/{artifact_id}/lifecycle`

### B.3.1 Top-Level-Struktur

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

### B.3.2 Recommended Actions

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

`checkpoint_type` ist **nicht optional** — auch direkt ausführbare Vorschläge müssen fachlich ausdrücken, ob sie ohne Checkpoint laufen oder welche Form menschlicher Absicherung nötig ist.

`checkpoint_type`: `none`, `confirm`, `review`, `approve`, `override`  
`cta_mode`: `direct`, `open_panel`, `open_compare`, `review_only`

### B.3.3 Timeline-Eintragsschema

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

Pflichtfelder: `event_id`, `happened_at`, `category`, `event_type`, `title`, `summary`.

### B.3.4 Versions-Eintragsschema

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

---

## B.4 Timeline-Kategorien (v1)

| Kategorie | Beispiel-Ereignistypen |
|---|---|
| `lifecycle` | `entered_context_ready`, `entered_generated`, `approved` |
| `run` | `generate_started`, `generate_completed`, `refresh_completed`, `candidate_executed` |
| `decision` | `decision_opened`, `decision_confirmed`, `finding_accepted` |
| `content` | `context_updated`, `text_updated`, `feedback_applied` |
| `version` | `version_created`, `restored_from_version`, `version_compared` |
| `collaboration` | `feedback_added`, `mentioned`, `review_requested` |

---

## B.5 First-Cut Event Mapping

### Bereits direkt ableitbar
- Collaboration Catch-up Items
- `text_context_meta`, `latest_execution_run`, `latest_apply_contract`
- `pending_decisions`, `graph_candidates`, `research_dataset`
- `version_of`-Hinweise

### Zunächst heuristisch ableitbar (nur in Summary/Badges/Recommended Actions)
- `refresh_recommended`, `review_recommended`, `version_compare_recommended`

### Erst später sauber modellieren
- echte historische Lifecycle-Transitionen mit Zeitstempeln
- vollständige Versionenliste pro Artefakt
- Restore-Historie über einzelne frühere Stände hinweg

---

## B.6 Heuristik für Recommended Actions

### Prioritätsregeln (in dieser Reihenfolge)
1. Offene High-Risk-Entscheidungen
2. Drift / Refresh-Bedarf
3. Fehlender nächster Lifecycle-Schritt
4. Versions- oder Compare-Vorschläge
5. Optimierung oder Verdichtung

### Beispielregeln
- `work_status = draft` und `context_ready = false` → `Kontext aufbauen`
- `work_status = context_ready` und kein belastbarer Text → `Text erzeugen`
- `drift_status = context_newer` → `Text aktualisieren`
- `pending_decisions` nicht leer → `Offene Entscheidungen prüfen`
- `latest_execution_run.findings` kritisch → `Review starten`
- `version_of_artifact_id` vorhanden → `Version mit Ursprung vergleichen`

**UX-Regel:** Nie mehr als drei empfohlene Aktionen gleichzeitig prominent anzeigen.

---

## B.7 Versionen und Restore im ersten Umsetzungsschnitt

### Read Side (First-Cut)
- `version_of_artifact_id` aus Metadaten
- Trace-/Undo-Referenzen aus bestehenden Write-Flows
- bekannte Variant- oder Candidate-Erzeugungen

### UI (First-Cut)
- Anzeige von Ursprung / Arbeitsversion
- sichtbare Restore-Kandidaten wenn vorhanden
- Link zu Compare oder Trace-Detail (kein vollständiger Side-by-Side-Diff nötig)

### Restore-Interaktion
UI-Text: `Diesen Stand als neuen aktuellen Arbeitsstand wiederherstellen` (nicht: `Zurückspulen`)

---

## B.8 API-Strategie

**Nicht empfohlen:** Frontend aggregiert alles selbst (Logik verteilt sich im Client, Tests werden schwerer, Mapping inkonsistent).

**Empfohlen:** Dedizierter Read-Model-Endpoint `GET /artifacts/{id}/lifecycle`.

Der bestehende Catch-up-Endpoint bleibt zunächst bestehen, aber der neue Lifecycle-Tab konsumiert mittelfristig einen eigenen Dashboard-Endpoint.

---

## B.9 Frontend-Architektur

Vorgeschlagene Komponenten:
- `ArtifactLifecycleSummaryPanel`
- `ArtifactLifecycleActionsPanel`
- `ArtifactLifecycleTimeline`
- `ArtifactLifecycleVersionList`
- `ArtifactLifecycleEventCard`

### Migration des bestehenden History-Tabs (pragmatisch)
1. vorhandene History-Logik beibehalten
2. Tab umbenennen
3. neuen Renderzweig für Summary und Aktionen ergänzen
4. vorhandene Catch-up-Einträge als erste Timeline-Quelle weiterverwenden
5. danach Read-Model-Endpoint einhängen

---

## B.10 Umsetzung in Inkrementen (Technisch)

### Inkrement A: Rename + Run Move + Summary
- Backend: vorerst keine neue API nötig
- Frontend: `Historie` → `Lifecycle`, `Letzter Lauf` aus `Why` in `Lifecycle`, Summary-Block, erster `Next Best Actions`-Block
- Akzeptanz: Tab semantisch neu lesbar

### Inkrement B: Lifecycle Read Model v1
- Backend: neuer `GET /artifacts/{id}/lifecycle`, Mapping aus bestehenden Signalen
- Frontend: Umstellung auf neues Read Model, Timeline-Cards mit Kategorien
- Akzeptanz: gemeinsame Chronologie für Catch-up, Runs, Decisions sichtbar

### Inkrement C: Versionen + Restore v1
- Backend: Versionenliste aus vorhandenen Referenzen, Restore-fähige Targets markieren
- Frontend: Versionsliste, Restore-CTA, Compare-CTA
- Akzeptanz: frühere Arbeitsstände sichtbar und als neuer Stand wiederherstellbar

### Inkrement D: Guidance + Deep Links
- Backend: stabilere `recommended_actions`, reichere Referenzen
- Frontend: direkte Aktionen und Deep Links, optionale Filter
- Akzeptanz: Das Dashboard führt sinnvoll, statt nur zu dokumentieren

---

## B.11 Teststrategie

### Backend
- Contract-Form des neuen Lifecycle-Endpoints
- korrekte Timeline-Kategoriezuordnung
- korrekte Priorisierung empfohlener Aktionen
- Verhalten bei fehlenden Runs, fehlenden Versionen, leerer Timeline

### Frontend
- Tabname und Verlagerung des letzten Runs
- Rendering von Summary, Actions und Timeline
- Rendern gemischter Timeline-Einträge
- leere Zustände, Versionen- und Restore-CTA-Sichtbarkeit

### Produktlogik-Regressionen
- bestehendes Catch-up
- Why-Tab nach Run-Verlagerung
- offene Entscheidungen, Candidate-Statusanzeigen
- Text/Context-Heuristiken

---

## B.12 Offene Designentscheidungen

1. Soll `Lifecycle` im ersten Schnitt schon Versions-CTAs enthalten oder nur Versionseinträge?
2. Reicht zunächst ein Read Model ohne Pagination?
3. Welche Ereignisse bekommen direkte CTA-Aktionen und welche bleiben nur lesbar?
4. Sollen Compare-Ansichten im Overlay selbst starten oder in einen eigenen Dialog führen?
5. Welche Restore-Aktionen brauchen Confirm, welche Approve?
