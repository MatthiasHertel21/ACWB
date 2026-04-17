# Konzept-Add: Test Center im Analyse-Bereich

Stand: 8. April 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/core-usecases.md`, `docs/konzept-ux.md`, `docs/konzept.md`, `docs/usecases.md`, `docs/konzept-add-action-contracts.md`, `docs/konzept-add-execution-runs.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt, wie im Analyse-Bereich der Workbench ein fachlich lesbares **Test Center** entstehen soll.

Das Test Center soll drei Dinge gleichzeitig leisten:

1. den **aktuellen Teststatus** für relevante Produktbereiche sichtbar machen,
2. das **gezielte Starten definierter Test-Suiten** ermöglichen,
3. und die **wachsende Testabdeckung** des gesamten Produkts systematisch steuern.

Das Ziel ist ausdrücklich nicht, eine rohe Entwicklerkonsole in die UI zu bringen.

Das Ziel ist eine administrative Arbeitsoberfläche, die auf eine einzige Frage antwortet:

> Wie gesund ist das System gerade, welche Kernreisen sind abgesichert, und welchen Test kann ich jetzt sicher auslösen?

---

## 2. Ausgangslage

Heute existieren drei relevante Bausteine bereits getrennt voneinander:

1. **Analyse-/Ops-UI**  
   Der Analyse-Bereich zeigt bereits Aktivität, Qualitätsmetriken und Reifegrad.

2. **Testlandschaft im Repository**  
   Es existieren viele Unit-, Integrations- und einzelne End-to-End-nahe Tests, aber sie sind nicht als sichtbares, fachlich kuratiertes Testsystem im Produkt verfügbar.

3. **Job-/Ops-Infrastruktur**  
   Das Backend besitzt bereits eine Job-Infrastruktur mit Queue, Status und Fehlerzuständen.

Dadurch ist die technische Grundlage vorhanden, aber es fehlt ein verbindendes Modell.

Aktuell gibt es insbesondere vier Lücken:

1. Der Nutzer sieht im Produkt nicht, **welche Test-Suiten existieren**.
2. Es ist nicht sichtbar, **wann eine Kernreise zuletzt erfolgreich gelaufen ist**.
3. Tests sind nicht als **produktnahe, fachlich benannte Suiten** organisiert.
4. Es gibt kein Steuerungsmodell für **systematisch wachsende Testabdeckung über alle Features**.

---

## 3. Problem

Wenn kleine technische Fehler im laufenden Betrieb auftreten, reicht es nicht, nur auf rohe Logs oder manuelle Einzeltests zu reagieren.

Ohne Test Center entstehen typischerweise sechs Probleme:

1. Fehler werden erst bemerkt, wenn Nutzer sie bereits getroffen haben.
2. Es ist unklar, welche Core Usecases stabil sind und welche nur zufällig zuletzt funktioniert haben.
3. Einzelne Tests existieren, aber bilden keine lesbare Qualitätsaussage auf Produktebene.
4. Das Starten eines sinnvollen Regressionstests ist an Entwicklerwissen und Terminalzugang gebunden.
5. Neue Features erhöhen die Produktfläche schneller als die strukturierte Testabdeckung wächst.
6. Das Ziel "alle Features regelmäßig automatisiert testen" bleibt Absicht statt Betriebsmodell.

Das Test Center ist deshalb nicht nur ein UI-Add-on, sondern ein Schritt zu operativer Produktqualität.

---

## 4. Leitprinzip

Das Test Center folgt vier Leitregeln.

### 4.1 Produktsprache statt Entwicklerrohheit

Die UI zeigt nicht primär Dateinamen oder rohe `pytest`-Node-IDs, sondern fachlich benannte Test-Suiten wie:

- `Core Smoke`
- `Graph Editing`
- `Ask Me`
- `Decision Support`
- `Artifact Lifecycle`

Technische Testdateien bleiben darunter referenzierbar, sind aber nicht die Primärsprache.

### 4.2 Nur kuratierte, erlaubte Suiten

Die UI darf **keine beliebigen Shell-Kommandos** oder freie Teststrings ausführen.

Stattdessen gibt es eine **Allowlist definierter Test-Suiten**, die serverseitig bekannt und versioniert sind.

### 4.3 Runs sind eigene Produktobjekte

Ein Testlauf ist kein vergänglicher Terminal-Output, sondern ein fachlich sichtbarer **Test Run** mit:

- Suite,
- Status,
- Startzeit,
- Dauer,
- Ergebnis,
- Fehlerzusammenfassung,
- optionalen Artefakten,
- und Bezug auf Produktbereiche.

### 4.4 Testabdeckung wächst absichtlich

Testabdeckung ist nicht nur ein Nebenprodukt einzelner Tickets.

Sie wird als eigenes Qualitätsziel geführt:

> Jede Feature-Fläche soll mit der Zeit mindestens einen regelmäßigen automatisierten Prüfpfad besitzen.

---

## 5. Zielbild des Analyse-Bereichs

Im Analyse-Bereich entsteht ein zusätzlicher Tab oder Abschnitt **`Tests`**.

Dieser Bereich ist für Admin-/QA-orientierte Nutzer gedacht und beantwortet drei Fragen:

1. Wie ist der aktuelle Teststatus?
2. Welche Suiten kann ich starten?
3. Wo fehlen uns noch automatisierte Prüfpfade?

### 5.1 Oberer Bereich: Test Health Summary

Der Kopfbereich zeigt verdichtete Kennzahlen:

- letzter grüner `Core Smoke`
- letzter fehlgeschlagener Run
- Anzahl fehlgeschlagener Suiten in den letzten 24h / 7d
- Anteil der Features mit definierter automatisierter Suite
- Anteil der Core Usecases mit E2E-/Smoke-Abdeckung

Dieser Bereich ist bewusst klein und steuerungsorientiert.

### 5.2 Mittlerer Bereich: Suite Catalog

Die Hauptfläche zeigt kuratierte Test-Suiten als Karten oder Zeilen.

Jede Suite zeigt mindestens:

- Name
- Beschreibung
- Scope
- Testtyp
- letzter Status
- letzte Laufzeit
- letzte Dauer
- optional: Trend der letzten Läufe
- optional: betroffene Produktbereiche / Features

Pro Suite gibt es mindestens die Aktionen:

- `Run now`
- `Open latest result`
- `Open history`

### 5.3 Unterer Bereich: Coverage Growth

Ein eigener Block zeigt die **wachsende Testabdeckung**.

Dort wird nicht nur angezeigt, was grün ist, sondern auch was noch fehlt.

Beispiele:

- Features ohne regelmäßigen automatisierten Check
- Core Usecases mit nur API-Suite, aber ohne Browser-E2E
- neue Features seit dem letzten Release ohne Smoke-Suite
- Komponenten mit nur Unit-Tests, aber ohne fachlichen Regressionstest

Dieser Block macht Testlücken sichtbar, statt nur Fehlerruns zu melden.

---

## 6. Begriffe

### 6.1 Test Suite

Eine Test Suite ist eine kuratierte, benannte Menge von Prüfungen mit klarer fachlicher Aussage.

Beispiele:

- `Core Smoke`
- `Chat to Graph`
- `Focus Artifact Editing`
- `Decision Support`
- `Tutorial Progression`

Eine Suite kann intern aus einer oder mehreren technischen Testdateien bestehen.

### 6.2 Test Run

Ein Test Run ist die konkrete Ausführung einer Suite zu einem bestimmten Zeitpunkt.

Er trägt mindestens:

- `suite_key`
- `status`
- `started_at`
- `ended_at`
- `duration_ms`
- `triggered_by`
- `trigger_kind`
- `summary`
- `failure_excerpt`
- `artifacts`

### 6.3 Coverage Unit

Eine Coverage Unit ist die kleinste fachliche Fläche, für die wir Testabdeckung explizit verfolgen.

Je nach Bereich kann das sein:

- ein Core Usecase,
- ein Produktfeature,
- ein zentraler Workflow,
- oder ein definierter UI-/API-Bereich.

### 6.4 Coverage Level

Eine Coverage Unit besitzt nicht nur „abgedeckt / nicht abgedeckt“, sondern einen Reifegrad.

Vorschlag:

- `none` — keine definierte Automatisierung
- `unit_only` — nur Unit-/Komponententests
- `api_smoke` — produktnaher API-Smoke vorhanden
- `workflow_regression` — fachlicher Workflow-Test vorhanden
- `browser_e2e` — Browser-End-to-End vorhanden
- `scheduled_guarded` — regelmäßig automatisiert und überwacht

---

## 7. Testtypen im Zielsystem

Das Test Center soll verschiedene Ebenen sichtbar zusammenführen.

### 7.1 Static Guards

Beispiele:

- Import-Smoke
- undefined-name-Guards
- Schema-/Contract-Checks

Sie sind schnell und günstig, aber nicht hinreichend.

### 7.2 Unit und Component Tests

Sie prüfen lokale Logik, Zustände und Rendering.

Sie sind wichtig für Breite, aber nicht ausreichend für fachliche Sicherheit.

### 7.3 API Integration Tests

Diese Tests decken produktnahe Backend-Flows ab, ohne Browser.

Sie sind die erste belastbare Schicht für Core-Smokes.

### 7.4 Workflow Regression Tests

Diese Suiten testen vollständige fachliche Abläufe über mehrere API-Schritte.

Sie sind der Kern der ersten Version des Test Centers.

### 7.5 Browser End-to-End Tests

Diese Suiten prüfen die reale Userreise inklusive UI, Routing, Zustand und Serverintegration.

Sie sind für kritische Kernreisen notwendig, aber teurer und anfälliger.

### 7.6 Synthetic Production Probes

Später können schlanke Read-only oder safe-write Probes hinzukommen, die nach Deploys oder regelmäßig gegen laufende Umgebungen prüfen.

---

## 8. Erste fachliche Suiten

Die erste Version soll nicht „alles“ abdecken, sondern mit wenigen hochwirksamen Suiten starten.

### 8.1 Core Smoke

Zweck:

- Prüfung, dass die wichtigsten Kernpfade technisch laufen.

Mindestinhalt:

- App importiert sauber
- Auth / Workspace verfügbar
- Graph / Artifact Grundfluss läuft
- definierte Kern-Endpunkte liefern 200

### 8.2 UC1 — Chat to Graph

Bezug: `docs/core-usecases.md`

Prüft:

- Chat-Eingabe erzeugt strukturierte Graph-/Artefaktwirkung
- Rückgabeformat und Persistenz stimmen
- keine verdeckten Fehler im Schreibpfad

### 8.3 UC2 — Focus Artifact Editing

Prüft:

- Fokusartefakt wird korrekt editiert
- Lock-/Feedback-Verhalten ist stabil
- Apply-/Trace-/Undo-Pfade funktionieren

### 8.4 UC3 — Expert Discovery

Prüft:

- Profil-Tags pflegen
- Suche liefert passende Nutzer
- gematchte Tags werden nachvollziehbar zurückgegeben

### 8.5 Graph Editing Smoke

Prüft:

- Node anlegen
- Edge anlegen
- Node patchen
- Graph View stabil lesen

### 8.6 Decision Support Smoke

Prüft:

- Candidate-/Analysis-/Decision-Flows liefern gültige Daten
- zentrale Analyseberechnungen und UI-Verträge bleiben intakt

Diese Suiten bilden die erste fachliche Mindestschicht.

---

## 9. Architekturprinzip der Ausführung

### 9.1 Kein direkter `pytest`-Run im Request-Prozess

Die API darf nicht synchron im HTTP-Request lange Testläufe ausführen.

Stattdessen gilt:

1. UI triggert einen Test Run.
2. Backend erstellt einen Run-Eintrag.
3. Ein Worker oder externer Runner führt die definierte Suite aus.
4. Status und Ergebnis werden in ein Read Model zurückgeschrieben.

### 9.2 Allowlist statt Freitext-Kommandos

Serverseitig existiert ein Suite-Katalog.

Beispiel:

```json
{
  "suite_key": "core_smoke",
  "label": "Core Smoke",
  "runner": "pytest",
  "command": [
    ".venv/bin/pytest",
    "tests/test_rag0_prompt.py",
    "tests/test_node_operations.py",
    "-q",
    "--tb=no"
  ],
  "timeout_seconds": 180,
  "cadence": "on_demand_and_nightly"
}
```

Die UI kennt nur `suite_key`, nie das freie Kommando.

### 9.3 Lokaler Runner zuerst, CI-Runner später

Die erste Version kann lokal im Betreiber-Setup oder in der verwalteten Umgebung laufen.

Später kann derselbe Katalog auf externe Runner zeigen:

- CI-Job
- dedizierter Test-Worker
- isolierter Container-Runner

Leitregel:

> Die UI startet fachliche Suiten, nicht Infrastruktur-Details.

### 9.4 Ergebnis als Read Model

Das Produkt braucht keine rohe Terminal-Ansicht als Primärmodell.

Es braucht ein lesbares Ergebnisobjekt mit:

- Gesamtstatus
- pass/fail counts
- Dauer
- kurzer Fehlerzusammenfassung
- Referenzen auf volle Logs / Artefakte

---

## 10. Vorschlag für Backend-Read-Modelle

Dieses Dokument definiert kein finales DB-Schema, aber ein fachliches Zielmodell.

### 10.1 Test Suite Catalog

Beschreibt die kuratierten Suiten.

Mindestfelder:

- `suite_key`
- `label`
- `description`
- `scope`
- `test_type`
- `cadence`
- `coverage_units`
- `enabled`

### 10.2 Test Run

Beschreibt den einzelnen Lauf.

Mindestfelder:

- `run_id`
- `suite_key`
- `status`
- `started_at`
- `ended_at`
- `duration_ms`
- `trigger_kind`
- `triggered_by_user_id`
- `summary`
- `failure_excerpt`
- `artifact_links`

### 10.3 Coverage Snapshot

Beschreibt den aktuellen Abdeckungsstand pro Coverage Unit.

Mindestfelder:

- `coverage_unit_key`
- `label`
- `area`
- `coverage_level`
- `last_green_run_at`
- `last_suite_key`
- `gap_note`

---

## 11. Vorschlag für API-Flächen

Die erste Version benötigt nur wenige Endpunkte.

### 11.1 Suite Catalog lesen

`GET /ops/test-suites`

Liefert:

- alle sichtbaren Suiten
- letzte Run-Zusammenfassung je Suite
- Metadaten für UI-Darstellung

### 11.2 Test Run starten

`POST /ops/test-runs`

Request:

- `suite_key`

Response:

- `run_id`
- `status=queued`

### 11.3 Einzelrun lesen

`GET /ops/test-runs/{run_id}`

Liefert:

- Laufstatus
- Start-/Endzeit
- Dauer
- Ergebnis
- Fehlerausschnitt
- Links zu Logs

### 11.4 Historie lesen

`GET /ops/test-suites/{suite_key}/runs`

Liefert:

- letzte Läufe
- Trends
- letzte grünen / roten Läufe

### 11.5 Coverage lesen

`GET /ops/test-coverage`

Liefert:

- Coverage Units
- aktueller Coverage Level
- Lücken
- letzte erfolgreiche Suiten

---

## 12. Berechtigungen

Nicht jeder Nutzer soll Tests starten dürfen.

Die erste Version sollte auf wenige Rollen begrenzt sein:

- `tenant_admin`
- `workspace_admin`
- `qa` oder vergleichbare Ops-Rolle

Lesen und Starten können getrennt werden.

Beispiel:

- viele Admins dürfen Status lesen,
- nur kleine Betreibergruppe darf Suiten starten.

---

## 13. Wachsende Testabdeckung als Produktziel

Der wichtige Zusatz dieses Konzepts ist nicht nur das UI, sondern das **Abdeckungsmodell**.

### 13.1 Zielzustand

Langfristiges Ziel:

> Alle relevanten Features sollen regelmäßig automatisiert geprüft werden.

Das bedeutet nicht, dass jede Funktion sofort einen Browser-E2E-Test bekommt.

Es bedeutet:

1. jede Feature-Fläche wird als Coverage Unit sichtbar,
2. jede Coverage Unit bekommt mindestens einen definierten Automatisierungspfad,
3. dieser Pfad wird regelmäßig ausgeführt,
4. und fehlende Abdeckung wird sichtbar geführt.

### 13.2 Growth Ladder pro Feature

Jedes Feature durchläuft idealerweise diese Leiter:

1. `none`
2. `unit_only`
3. `api_smoke`
4. `workflow_regression`
5. `browser_e2e`
6. `scheduled_guarded`

Nicht jedes Feature muss in jeder Phase gleich weit sein.

Aber kein langlebiges Produktfeature soll dauerhaft auf `none` bleiben.

### 13.3 DoD-Erweiterung für neue Features

Für neue oder wesentlich geänderte Features soll perspektivisch gelten:

1. mindestens ein definierter automatisierter Prüfpfad,
2. Zuordnung zu mindestens einer Coverage Unit,
3. Aufnahme in eine regelmäßige Suite oder explizite Ausnahmebegründung.

### 13.4 Feature-Test-Matrix

Das System soll mittelfristig eine lesbare Matrix erlauben:

| Feature | Coverage Unit | Aktueller Level | Letzte grüne Suite | Gap |
|---|---|---|---|---|
| Chat to Graph | UC1 | workflow_regression | core_smoke | Browser-E2E fehlt |
| Focus Artifact Editing | UC2 | api_smoke | focus_artifact_editing | Lock-E2E fehlt |
| Expert Discovery | UC3 | unit_only | profile_search_unit | API-Smoke fehlt |

Die Matrix ist das operative Instrument für wachsend vollständige Automatisierung.

---

## 14. Regelmäßige Ausführung

Das Ziel "regelmäßig automatisiert testen" braucht feste Takte.

### 14.1 On Demand

Aus dem Analyse-Bereich heraus startbar:

- Core Smoke
- ausgewählte Feature-Smokes
- einzelne Regression-Suiten

### 14.2 Zeitgesteuert

Regelmäßige Takte:

- nach Deploy: schneller Core Smoke
- nachts: breiter Regression-Lauf
- täglich oder mehrmals täglich: zentrale Workflow-Smokes
- vor Release: erweiterte Full Regression

### 14.3 Zielbild für Vollabdeckung

Das langfristige Ziel ist nicht nur „ein paar Smokes“.

Das langfristige Ziel ist ein Staffelmodell:

1. alle kritischen Core Usecases täglich,
2. alle wichtigen Features mindestens in regelmäßigen Regressionen,
3. alle restlichen Features mindestens über geplante Automatisierungsschritte in der Coverage Matrix sichtbar.

---

## 15. Beziehung zu Logs und Operability

Das Test Center ersetzt keine Server-Logs, ergänzt sie aber.

Logs beantworten eher:

- Was ist gerade schiefgelaufen?
- Welche Requests oder Exceptions treten auf?

Das Test Center beantwortet eher:

- Welche Kernreisen sind momentan nachweislich grün?
- Welche Suite ist zuletzt fehlgeschlagen?
- Welche Produktfläche hat noch keine regelmäßige Prüfung?

Später kann beides zusammengeführt werden.

Beispiel:

- Test Run fehlgeschlagen
- dazu letzter korrelierter Error Cluster oder Request-Hotspot

So entsteht aus Operability und Testsystem eine gemeinsame Qualitätssteuerung.

---

## 16. Was die erste Version bewusst nicht leisten muss

Die erste Version muss nicht:

- beliebige freie Testkommandos unterstützen,
- vollständige Coverage-Berechnung aus allen Dateien ableiten,
- CI-Systeme beliebiger Anbieter integrieren,
- rohe Terminal-Logs als Primär-UI darstellen,
- oder sofort alle Features voll browserbasiert abdecken.

Die erste Version soll stattdessen drei Dinge sauber leisten:

1. wenige kuratierte Suiten sichtbar machen,
2. sichere On-Demand-Ausführung erlauben,
3. Testabdeckung als wachsendes Produktziel sichtbar machen.

---

## 17. Empfohlene Umsetzung in Phasen

### Phase A — Sichtbarkeit

- Test-Tab im Analyse-Bereich
- kuratierter Suite Catalog
- Anzeige letzter Statusläufe
- einfache Coverage-Lückenliste

### Phase B — Sichere Ausführung

- `POST /ops/test-runs`
- Job-basierte Ausführung definierter Suiten
- Status- und Verlaufsansicht

### Phase C — Coverage-Steuerung

- Coverage Units und Coverage Levels
- Feature-Test-Matrix
- Gaps pro Produktbereich sichtbar

### Phase D — Regelbetrieb

- zeitgesteuerte Läufe
- Trends
- Release-/Deploy-nahe Guards
- später Browser-E2E-Ausbau für kritische Journeys

---

## 18. Entscheidende Festlegung

Die zentrale Festlegung dieses Konzepts lautet:

> Das Test Center ist kein Developer-Gimmick, sondern eine produktnahe Qualitätsoberfläche.

Es verbindet:

- sichtbaren Teststatus,
- sichere Testauslösung,
- und systematisch wachsende Automatisierung.

Damit wird aus verstreuten Tests ein steuerbares Qualitätsmodell mit einem klaren Langfristziel:

> alle relevanten Features regelmäßig automatisiert prüfen.