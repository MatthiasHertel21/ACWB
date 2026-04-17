# Konzept-Add: Executable Artifacts

Stand: 15. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept.md`, `docs/konzept-domainpacks.md`, `docs/features.md`, `docs/usecases.md`, `docs/knowledge-management-system-analyse-2026-03-08.md`

## 1. Ziel

Dieses Anschlusskonzept präzisiert, was ein **Executable Artifact** im Kontext von AI Workbench / AIBoard sein soll.

Es beantwortet vier Fragen:

1. Was ist ein Executable Artifact fachlich?
2. Welche Mindestbestandteile muss es tragen?
3. Welche standardisierten Aktionen soll es auslösen oder erlauben?
4. Wo verläuft die Grenze zwischen Artefakt, Domainpack, Execution Run und Human Review?

Dieses Dokument ist bewusst **konzeptionell**. Es beschreibt kein finales Datenmodell, keine API und keine konkrete UI-Implementierung.

---

## 2. Ausgangspunkt

Die bestehende Produktlogik von AIBoard ist bereits klar **artefakt-zentriert**:

- Ergebnisse werden als Artefakte im Graph persistiert.
- Artefakte sind typisiert, verknüpft und qualifizierbar.
- Domainpacks steuern Terminologie, Typen, Qualitätslogik und Ask-Me-Verhalten.
- Research, Kontext, Dateien und Freigaben sind bereits an Artefakte anschließbar.

Was bisher noch fehlt, ist ein explizites Modell dafür, dass ein Artefakt nicht nur Inhalt **enthält**, sondern auch fachlich definierte **Arbeit auslösen** kann.

Genau diese Lücke adressiert das Konzept des Executable Artifacts.

---

## 3. Begriffsdefinition

Ein **Executable Artifact** ist ein fachlich sichtbares Artefakt, das:

- einen fachlichen Inhalt repräsentiert,
- in einem Wissensgraphen verankert ist,
- Qualität, Evidenz und Provenienz trägt,
- und zusätzlich einen expliziten **Action Contract** besitzt,

der beschreibt,

- welche fachlichen Operationen auf diesem Artefakt möglich sind,
- welche Voraussetzungen dafür gelten,
- welche Wissensquellen und Experten eingebunden werden dürfen,
- und welche Ergebnisse oder Folgeartefakte daraus entstehen können.

Kurzform:

> Ein Executable Artifact ist ein Artefakt mit fachlich definiertem Arbeitsvertrag.

---

## 4. Systemgrenze

Das Executable Artifact ist **nicht**:

- ein freies Agentensystem ohne fachliche Bindung,
- ein beliebiger Workflow-Knoten,
- ein bloßes Dokument mit Buttons,
- oder ein generischer Automationscontainer.

Das Executable Artifact bleibt in AIBoard ein **fachliches Wissensobjekt**.

Die Leitregel lautet:

> Experts, Research, Workflows und Validierung existieren, um Artefakte zu erzeugen, zu verbessern, zu prüfen oder abzuleiten. Nicht umgekehrt.

Dadurch bleibt die Produktlogik artifact-zentriert und kippt nicht in ein agent-zentriertes Toolmodell.

---

## 5. Mindestbestandteile eines Executable Artifacts

Ein Executable Artifact soll aus sieben Schichten bestehen.

### 5.1 Fachidentität

Beschreibt, **was** das Artefakt ist.

Pflichtbild:

- Artefakttyp
- fachliches Label
- Rolle im Graph
- Beziehungen zu benachbarten Artefakten

Beispiel:

- `market_analysis`
- `decision_doc`
- `research_dataset`
- `risk_register`

### 5.2 Arbeitsinhalt

Beschreibt, **woran** gearbeitet wird.

Pflichtbild:

- aktueller Inhalt
- strukturierte Detailfelder
- Artefaktkontext
- offene Lücken oder bekannte Unschärfen

### 5.3 Wissensbindung

Beschreibt, **worauf** sich das Artefakt stützt.

Pflichtbild:

- Quellen und Evidenz
- referenzierte Dateien oder Datasets
- relevante Nachbarartefakte
- Domainpack-Terminologie und Typkontext

### 5.4 Qualitätszustand

Beschreibt, **wie belastbar** das Artefakt aktuell ist.

Pflichtbild:

- Qualitätsstatus
- Missing Requirements
- Review-/Freigabestatus
- bekannte Qualitätsflags oder Konflikte

### 5.5 Provenienz

Beschreibt, **wie** das Artefakt entstanden oder verändert wurde.

Pflichtbild:

- wesentliche Quellenpfade
- beteiligte Nutzer, Experts oder Systeme
- relevante Review- und Änderungsereignisse
- nachvollziehbarer Bezug zu Runs oder Ableitungen

### 5.6 Action Contract

Beschreibt, **welche Arbeit** das Artefakt ausführen lassen kann.

Pflichtbild:

- erlaubte Aktionen
- Voraussetzungen pro Aktion
- Policy- und Sicherheitsgrenzen
- erwartete Ergebnisformen

### 5.7 Lifecycle-Zustand

Beschreibt, **wo im Arbeitszyklus** das Artefakt gerade steht.

Beispielhafte Zustände:

- `draft`
- `context_ready`
- `generated`
- `under_review`
- `validated`
- `approved`
- `outdated`
- `needs_refresh`
- `derived`
- `archived`

Dieses Lifecycle-Modell ist fachlich zu lesen, nicht technisch.

---

## 6. Standardisierte Artifact Actions

Nicht jeder Artefakttyp braucht jede Aktion. Trotzdem braucht das System einen kleinen gemeinsamen Kern standardisierter Action-Typen.

### 6.1 Generate

Ziel:
Ein neues Artefakt oder ein neuer belastbarer Erstinhalt wird erzeugt.

Typische Inputs:

- Ask-Me-Antworten
- Leit-Artefakte
- Domainpack-Regeln
- bestehender Graphkontext
- Research oder Quellen

Typische Outputs:

- initialer Inhalt
- neue Struktur im Graph
- initiale Qualitätsbewertung

### 6.2 Refresh

Ziel:
Ein bestehendes Artefakt wird mit neuer Evidenz, neuem Kontext oder neuen Daten aktualisiert.

Typische Inputs:

- frische Research-Daten
- geänderte Nachbarartefakte
- Connector-Daten
- Nutzerhinweise

Typische Outputs:

- aktualisierter Inhalt
- Freshness- oder Delta-Hinweis
- neue offene Fragen oder Konflikte

### 6.3 Validate

Ziel:
Ein Artefakt wird gegen Regeln, Evidenz, Konsistenz oder Qualitätskriterien geprüft.

Typische Inputs:

- Quality Contract
- Evidence-Pflichten
- Domainpack-Checklisten
- Review-Expertise

Typische Outputs:

- Qualitätsstatus
- Missing Requirements
- Review-Hinweise
- blockierende oder nicht-blockierende Findings

### 6.4 Derive

Ziel:
Aus einem Artefakt werden fachlich sinnvolle Folgeartefakte abgeleitet.

Typische Inputs:

- Quelleartefakt
- Graphkontext
- Domainpack-Beziehungs- und Companion-Regeln
- definierter Ableitungszweck

Typische Outputs:

- ein oder mehrere Folgeartefakte
- Relationen zum Ursprung
- übernommene Kontext- und Evidenzanteile

### 6.5 Compare

Ziel:
Zwei Versionen oder zwei verwandte Artefakte werden vergleichbar gemacht.

Typische Outputs:

- Delta-Sicht
- neue/entfallene Annahmen
- geänderte Evidenzlage
- Entscheidungshinweise

### 6.6 Review

Ziel:
Ein Artefakt erhält eine explizite fachliche oder qualitätsbezogene Rückmeldung.

Typische Outputs:

- Review-Summary
- akzeptierte / kritisierte Teile
- empfohlene Korrekturen
- Vorschlag für Freigabe oder Ablehnung

### 6.7 Outcome Check

Ziel:
Ein Artefakt wird gegen spätere Realität, Wirkung oder Folgeereignisse gespiegelt.

Typische Outputs:

- Outcome-Review
- bestätigte / widerlegte Annahmen
- Lernsignal für spätere Artefakte
- Refresh- oder Derive-Anstoß

Der `Outcome Check` ist der Schritt, der aus einem guten Wissenssystem ein lernendes Arbeitssystem macht.

---

## 7. Was gehört wohin?

Damit das Modell nicht unscharf wird, müssen Artefakt, Domainpack, Run und Human Review sauber getrennt bleiben.

### 7.1 Das Artefakt trägt

- fachliche Identität
- aktuellen Arbeitsstand
- Qualitätszustand
- Provenienzanker
- sichtbare, fachlich erlaubte Actions

### 7.2 Das Domainpack definiert

- welche Artefakttypen existieren
- welche Qualitätsregeln und Pflichtinhalte gelten
- welche Terminologie fachlich korrekt ist
- welche Action-Typen für einen Artefakttyp grundsätzlich sinnvoll sind
- welche Ableitungs- und Companion-Pfade fachlich nahe liegen
- welche Expert-Rollen fachlich passen

### 7.3 Der Execution Run beschreibt

- welche konkrete Aktion ausgelöst wurde
- mit welchen Inputs sie lief
- welche Experts, Tools oder Quellen beteiligt waren
- welches Ergebnis, welche Kosten und welche Findings entstanden
- ob die Aktion erfolgreich, degradiert oder blockiert war

### 7.4 Der Human Check entscheidet

- ob kritische Aktionen bestätigt werden müssen
- ob Ergebnisse freigegeben, verworfen oder nachgebessert werden
- ob Regeln oder Ableitungen als organisatorisch zulässig gelten

Die Trennung ist wichtig:

> Das Artefakt beschreibt die fachliche Arbeitsfähigkeit. Der Run beschreibt die konkrete Ausführung. Der Mensch behält die normative Entscheidungshoheit.

---

## 8. Action Contract je Artefakttyp

Jeder Artefakttyp soll perspektivisch einen **Action Contract** besitzen.

Dieser Contract beantwortet mindestens:

1. Welche Aktionen sind für diesen Typ erlaubt?
2. Welche davon sind nur Vorschlag, welche dürfen direkt ausgeführt werden?
3. Welche Preconditions müssen erfüllt sein?
4. Welche Wissensquellen dürfen oder müssen verwendet werden?
5. Welche Expert-Rollen sind fachlich sinnvoll?
6. Welche Ergebnisformen sind zulässig?
7. Welche Aktionen ändern nur Qualität, welche ändern Inhalt, welche erzeugen neue Artefakte?

Beispielhafte Lesart:

### Market Analysis

- `generate`
- `refresh`
- `validate`
- `derive_competitor_analysis`
- `derive_strategy_options`

### Decision Doc

- `generate`
- `refresh_evidence`
- `validate_assumptions`
- `derive_action_plan`
- `trigger_outcome_check`

### Research Dataset

- `generate`
- `refresh`
- `validate_evidence`
- `derive_claim_graph`
- `supply_context`

Wichtig ist: Die sichtbaren Actions sollen fachlich formuliert sein. Die standardisierten System-Actions bleiben im Hintergrund das gemeinsame Raster.

---

## 9. Governance- und Sicherheitsprinzipien

Executable Artifacts dürfen nicht in ein unkontrolliertes Auto-Run-Modell kippen.

Deshalb gelten auf Konzeptebene fünf Leitprinzipien:

1. **Human-in-the-loop für kritische Übergänge**  
   Freigabe, Ableitung mit Außenwirkung, Policy-relevante Änderungen und unsichere Quellenlagen bleiben bestätigungspflichtig.

2. **Evidence vor Komfort**  
   `Validate` und qualitätsrelevante `Refresh`-Läufe dürfen Evidenzpflichten nicht umgehen.

3. **Action-Sichtbarkeit**  
   Der Nutzer soll sehen können, welche Aktion fachlich ausgeführt wird und worauf sie sich stützt.

4. **Degradierbarkeit statt Blackbox-Fehler**  
   Wenn ein Expert, Tool oder Datenpfad ausfällt, bleibt das Artefakt verständlich bedienbar und fällt auf einen sichereren Modus zurück.

5. **Undo, Review und Trace bleiben erhalten**  
   Ausführbarkeit darf Nachvollziehbarkeit nicht schwächen, sondern muss sie stärken.

---

## 10. Mapping auf bestehende AIBoard-Bausteine

Das Zielbild baut nicht bei null, sondern auf bestehender Produktlogik auf.

### Bereits anschlussfähig

- Artefaktmodell und Graphstruktur
- Domainpacks als fachlicher Steuerungsrahmen
- Ask Me als artefaktbezogene Informationsverdichtung
- Research Datasets als persistierbare Wissensassets
- Quality Status, Missing Requirements und Review-Gedanke
- Personal Expert, Spezial-Expert und Delegationsmodell
- Trace-, Undo- und GraphPatch-Mechaniken

### Konzeptionell noch zu ergänzen

- expliziter Action Contract pro Artefakttyp
- sichtbarer gemeinsamer Artifact Lifecycle
- einheitliches Run-Modell für Artefaktaktionen
- systematische Outcome-Checks
- durchgängige Derivation-Logik als fachliche Kernfähigkeit
- einheitlicherer Verbrauch verschiedener Wissensquellen im selben Execution-Modell

---

## 11. Nicht-Ziele dieses Konzepts

Dieses Dokument legt bewusst **nicht** fest:

- ein finales Datenbankschema,
- konkrete REST- oder UI-Schnittstellen,
- konkrete Button-Platzierungen,
- einen vollständigen Zustandsautomaten pro Artefakttyp,
- oder die Frage, welche Actions in Phase 1 automatisch versus manuell ausgelöst werden.

Diese Punkte gehören in nachfolgende Anschlusskonzepte.

---

## 12. Offene Folgefragen

Die sinnvollsten Anschlussfragen für weitere `konzept-add-*`-Dokumente sind:

1. **Action Contract:** Wie sieht ein minimaler, domainpack-fähiger Contract pro Artefakttyp aus?
2. **Lifecycle:** Welches gemeinsame Lifecycle-Modell ist fachlich stabil genug für mehrere Domänen?
3. **Execution Run:** Wie wird eine Artefaktaktion als sichtbarer, auditierbarer Run modelliert?
4. **Human Checkpoints:** Welche Aktionen brauchen zwingend Bestätigung, welche nur Review-Option?
5. **Derivation:** Wie werden Folgeartefakte fachlich sauber, nachvollziehbar und nicht inflationär erzeugt?
6. **Knowledge Fabric:** Wie werden Artefaktwissen, Dateien, Research, Connector-Wissen und Expert-Wissen in einer gemeinsamen Execution-Logik zusammengeführt?

---

## 13. Kurzfazit

Executable Artifacts sind für AIBoard keine Fremdidee, sondern die nächste konsistente Ausbaustufe der bestehenden artifact-zentrierten Produktlogik.

Der Kernwechsel lautet:

> Ein Artefakt ist nicht mehr nur das Ergebnis von Arbeit. Es wird zum fachlich geregelten Träger weiterer Arbeit.

Wenn diese Logik sauber umgesetzt wird, entsteht kein separates Agentensystem neben der Workbench, sondern eine Workbench, in der Wissen systematisch wieder Arbeit auslösen kann.