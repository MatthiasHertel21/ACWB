# Konzept-Add: Action Contracts

Stand: 15. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-add-executable-artifacts.md`, `docs/konzept-domainpacks.md`, `docs/konzept.md`, `docs/usecases.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt den **minimalen Action Contract** für Executable Artifacts in AIBoard.

Es beantwortet fünf Fragen:

1. Wozu dient ein Action Contract?
2. Welche Bestandteile muss er mindestens enthalten?
3. Welche Teile gehören in das Domainpack, welche in den konkreten Run?
4. Wie werden fachlich sichtbare Actions aus standardisierten System-Actions abgeleitet?
5. Welche Leitplanken verhindern, dass Actions zu unklaren oder gefährlichen Automationen werden?

Dieses Dokument bleibt bewusst auf **Konzeptniveau**. Es definiert noch kein finales YAML-, JSON- oder Datenbankschema.

---

## 2. Problemstellung

Das Konzept der Executable Artifacts verlangt, dass ein Artefakt nicht nur Inhalt und Qualität trägt, sondern auch fachlich sinnvolle Arbeit auslösen kann.

Ohne Action Contract entstehen dabei drei Risiken:

1. Actions bleiben bloße UI-Buttons ohne fachliche Semantik.
2. Ausführungslogik verlagert sich implizit in Prompttexte oder Einzelimplementierungen.
3. Nutzer sehen nicht klar, was eine Aktion darf, braucht und erzeugt.

Der Action Contract ist deshalb der **fachliche Arbeitsvertrag** eines Artefakttyps.

---

## 3. Begriffsdefinition

Ein **Action Contract** beschreibt für einen Artefakttyp:

- welche fachlich sichtbaren Aktionen erlaubt sind,
- welches Ziel jede Aktion verfolgt,
- welche Voraussetzungen dafür erfüllt sein müssen,
- welche Wissensquellen, Expertisen und Policies herangezogen werden dürfen,
- und welche Ergebnisformen zulässig sind.

Kurzform:

> Der Action Contract ist die fachliche Beschreibung dessen, was ein Artefakt an Arbeit ermöglichen darf.

Der Contract gehört zum **Artefakttyp**, nicht zur einzelnen Artefaktinstanz.  
Die Instanz entscheidet später nur, welche dieser Actions im konkreten Zustand aktuell ausführbar oder sinnvoll sind.

---

## 4. Rolle im Gesamtsystem

Der Action Contract verbindet vier Ebenen miteinander:

1. **Artefakttyp**  
   Definiert die fachliche Bedeutung des Objekts.

2. **Domainpack**  
   Liefert die fachlichen Regeln, Policies, Qualitätskriterien und Expert-Rollen.

3. **Execution Run**  
   Führt eine konkrete Aktion mit konkreten Inputs aus.

4. **Human Check**  
   Sichert kritische Entscheidungen und Freigaben ab.

Der Contract ist also keine Runtime-Engine, sondern die **Brücke zwischen Fachmodell und Ausführung**.

---

## 5. Minimaler Contract-Aufbau

Ein minimaler Action Contract pro Artefakttyp soll sechs Pflichtblöcke besitzen.

### 5.1 Action Identity

Beschreibt die fachlich sichtbare Aktion selbst.

Pflichtfragen:

- Wie heißt die Action fachlich?
- Zu welcher standardisierten System-Action gehört sie?
- Was ist ihr fachliches Ziel?

Beispiele:

- `Marktanalyse aktualisieren`
- `Annahmen prüfen`
- `Wettbewerbsvergleich ableiten`
- `Outcome Review starten`

### 5.2 Preconditions

Beschreibt, wann eine Action überhaupt sinnvoll oder erlaubt ist.

Typische Preconditions:

- Mindestkontext vorhanden
- erforderliche Detailfelder ausgefüllt
- Artefakt nicht im gesperrten Zustand
- Evidence-Minimum erreicht
- nur ab bestimmtem Lifecycle-Zustand ausführbar

Preconditions sind fachliche Schutzgeländer, keine technische Nebenbemerkung.

### 5.3 Knowledge Inputs

Beschreibt, welche Wissensquellen oder Kontextarten die Action nutzen darf oder muss.

Typische Input-Klassen:

- lokaler Graphkontext
- globale Typkontexte
- Dateien und Quellen
- Research Datasets
- frühere Versionen
- Ask-Me-Kontext
- Nutzerhinweise

Wichtig:

Der Contract beschreibt hier nur die **fachlich erlaubte Inputfläche**, nicht die spätere konkrete Retrieval-Strategie.

### 5.4 Expert and Policy Envelope

Beschreibt, welche fachlichen Rollen oder Regeln auf die Action anwendbar sind.

Typische Inhalte:

- geeignete Expert-Rollen
- zulässige Tool-/Connector-Klassen
- Review-Pflichten
- Policy- oder Compliance-Hinweise
- Sicherheits- oder Kostenrestriktionen

Dieser Block verhindert, dass eine fachliche Action implizit in eine unkontrollierte Tool-Automation kippt.

### 5.5 Result Envelope

Beschreibt, welche Ergebnisformen für diese Action zulässig sind.

Typische Ergebnisformen:

- Body-Update
- strukturierte Feldänderung
- Qualitätsbewertung
- Missing-Requirements-Liste
- Review-Resultat
- Folgeartefakt(e)
- Graph-Relationen
- Delta-/Vergleichssicht

Wichtig ist nicht nur, was eine Action erzeugen **kann**, sondern auch, was sie **nicht** erzeugen darf.

### 5.6 Human Check Mode

Beschreibt, welchen menschlichen Kontrollpunkt die Action benötigt.

Minimale Modi:

- `inform_only`
- `review_optional`
- `confirm_before_apply`
- `approve_before_publish`

Nicht jede Action braucht dieselbe Eingriffsintensität. Ohne expliziten Human-Check-Modus werden diese Entscheidungen beliebig.

---

## 6. Standardisierte System-Actions vs. fachlich sichtbare Actions

Der Contract sollte zwei Ebenen unterscheiden.

### 6.1 Standardisierte System-Actions

Diese systemweiten Grundformen bleiben klein und stabil:

- `generate`
- `refresh`
- `validate`
- `derive`
- `compare`
- `review`
- `outcome_check`

Diese Ebene ist für Konsistenz, Governance und spätere Runtime-Auswertung wichtig.

### 6.2 Fachlich sichtbare Actions

Nutzer sollen dagegen keine abstrakten Verbkategorien sehen, sondern fachlich sinnvolle Aktionen.

Beispiele:

- `Neue Marktdaten einziehen`
- `Schwache Aussagen markieren`
- `Strategievorschlag aus Marktanalyse ableiten`
- `Risikoannahmen gegen neue Evidenz prüfen`
- `30-Tage-Outcome-Review auslösen`

Leitregel:

> Im Domainpack wird fachlich gesprochen. Im Systemkern wird standardisiert klassifiziert.

So bleibt das Produkt verständlich, ohne die Governance-Schicht zu verlieren.

---

## 7. Was gehört in den Contract, was nicht?

Damit der Action Contract schlank bleibt, muss er klar von benachbarten Konzepten getrennt werden.

### 7.1 In den Action Contract gehört

- fachlicher Name und Ziel der Action
- Zuordnung zu einer System-Action
- Preconditions
- erlaubte Inputarten
- Expert-/Policy-Rahmen
- erlaubte Ergebnisformen
- Human-Check-Modus

### 7.2 Nicht in den Action Contract gehört

- konkrete Promptformulierungen
- konkrete Query- oder Retrieval-Heuristiken
- konkrete Laufzeitbudgets pro Run
- konkrete Trace-Payloads
- konkrete UI-Positionen oder Buttontexte
- genaue technische Fallback-Abläufe

Diese Dinge gehören in andere Schichten:

- Prompt-Design in Ausführungslogik
- Retrieval-Strategie in Knowledge-Fabric / Runtime
- Audit und Telemetrie in Run-Modell
- UI in Interaktionskonzept

---

## 8. Verhältnis zu Domainpacks

Der Action Contract ist konzeptionell Teil des **Artefakttyp-Vertrags** und damit fachlich im Domainpack verankert.

Das Domainpack soll dabei mindestens definieren:

- welche Actions ein Typ grundsätzlich anbietet,
- wie diese fachlich heißen,
- welche Qualitäts- und Policybedingungen für sie gelten,
- welche Expert-Rollen fachlich passend sind,
- welche Folgepfade plausibel sind.

Das Domainpack soll dabei **nicht** jede Runtime-Entscheidung vorwegnehmen.  
Es beschreibt den fachlichen Möglichkeitsraum, nicht jeden einzelnen Run.

---

## 9. Verhältnis zu Execution Runs

Ein Action Contract sagt:

- was erlaubt ist,
- was gebraucht wird,
- und was entstehen darf.

Ein Execution Run sagt dagegen:

- was konkret ausgeführt wurde,
- mit welchen Inputs,
- von welchen Experts oder Tools,
- mit welchem Ergebnis,
- unter welchen Kosten, Einschränkungen oder Degradationen.

Kurz:

> Der Contract definiert den fachlichen Rahmen. Der Run dokumentiert die konkrete Ausführung.

---

## 10. Minimale Contract-Fragen pro Action

Jede fachlich sichtbare Action sollte sich mit denselben Leitfragen beschreiben lassen:

1. Was ist das fachliche Ziel?
2. Wann ist die Action sinnvoll oder zulässig?
3. Welcher Kontext darf oder muss einfließen?
4. Welche Rolle spielt Qualität, Evidenz oder Compliance?
5. Welche Expertisen dürfen unterstützend wirken?
6. Was darf als Ergebnis entstehen?
7. Braucht die Action einen menschlichen Kontrollpunkt?

Wenn eine Action diese Fragen nicht beantworten kann, ist sie als Contract noch nicht reif genug.

---

## 11. Beispielhafte Contract-Schnitte

Die folgenden Beispiele sind bewusst fachlich und nicht als finales Schema formuliert.

### 11.1 Market Analysis

Fachlich sichtbare Actions:

- `Erstfassung erzeugen`
- `Marktanalyse mit Q2-Daten aktualisieren`
- `Schwach belegte Aussagen prüfen`
- `Wettbewerbsvergleich ableiten`

Typische Contract-Logik:

- `Erstfassung erzeugen` braucht ausreichend Zielmarkt- und Fokuskontext.
- `Aktualisieren` darf nur mit frischer Evidenz oder erkennbarer Delta-Quelle arbeiten.
- `Schwach belegte Aussagen prüfen` liefert Qualitäts- und Evidenzsignale, aber keine stillen Inhaltsumschreibungen ohne Review.
- `Wettbewerbsvergleich ableiten` darf Folgeartefakte erzeugen, aber nur mit klarer Relation zum Ursprung.

### 11.2 Decision Doc

Fachlich sichtbare Actions:

- `Entscheidungsgrundlage erzeugen`
- `Annahmen validieren`
- `Neue Evidenz einziehen`
- `Maßnahmenplan ableiten`
- `Outcome Review anfordern`

Typische Contract-Logik:

- `Annahmen validieren` verändert primär Qualitätszustand und Findings, nicht zwingend den Haupttext.
- `Neue Evidenz einziehen` darf Inhalt aktualisieren, muss aber Provenienz und Delta sichtbar halten.
- `Maßnahmenplan ableiten` ist eine Derive-Action mit Folgeartefakt-Charakter.
- `Outcome Review anfordern` ist keine Textoptimierung, sondern eine Reaktivierung der Entscheidung gegen spätere Realität.

### 11.3 Research Dataset

Fachlich sichtbare Actions:

- `Dataset erzeugen`
- `Dataset refreshen`
- `Evidence-Vollständigkeit prüfen`
- `Claim Graph ableiten`
- `Als Kontext freigeben`

Typische Contract-Logik:

- `Dataset refreshen` braucht Frische- oder Monitoring-Anlass.
- `Evidence-Vollständigkeit prüfen` ist streng validierungsorientiert.
- `Claim Graph ableiten` darf strukturierte Folgeobjekte erzeugen.
- `Als Kontext freigeben` verändert eher den Nutzungsstatus als den inhaltlichen Kern.

---

## 12. Governance-Prinzipien für Action Contracts

Damit Contracts produktiv und sicher bleiben, sollten folgende Prinzipien gelten:

1. **So klein wie möglich, so explizit wie nötig**  
   Ein Contract soll fachliche Klarheit schaffen, nicht jedes Detail der Runtime modellieren.

2. **Fachsprache statt Techniksprache**  
   Actions müssen für Nutzer fachlich verständlich sein.

3. **Klare Nicht-Erlaubnisse**  
   Der Contract soll nicht nur erlaubte Resultate, sondern auch Grenzen sichtbar machen.

4. **Keine versteckten Auto-Schreibrechte**  
   Kritische Inhalts- oder Strukturänderungen brauchen klaren Human-Check-Modus.

5. **Evidence und Qualität sind keine Extras**  
   Validierungs- und Refresh-Actions müssen Qualitäts- und Evidenzlogik first-class tragen.

6. **Domainpacks bleiben der fachliche Steuerungspunkt**  
   Der Contract darf nicht implizit in verteilte Prompts oder Einzelservices zerfasern.

---

## 13. Reifegrade eines Action Contracts

Nicht jeder Artefakttyp braucht sofort denselben Detailgrad. Sinnvoll ist ein gestuftes Reifemodell.

### Stufe A: deklarativ minimal

- Action-Liste vorhanden
- grobe Ziele definiert
- einfache Preconditions sichtbar

### Stufe B: fachlich belastbar

- Inputarten klar beschrieben
- Human-Check-Modus gesetzt
- zulässige Ergebnisformen klar abgegrenzt
- Expert-/Policy-Rahmen beschrieben

### Stufe C: produktionsreif

- gute fachliche Namen
- stabile Preconditions
- konsistente Verbindung zu Quality und Evidence
- tragfähige Derive-Logik
- klare Trennung zu Runtime- und UI-Details

---

## 14. Offene Folgefragen

Die nächsten Anschlussfragen, die aus diesem Dokument folgen, sind:

1. Wie sieht ein gemeinsames Lifecycle-Modell aus, das Actions sauber freischaltet oder sperrt?
2. Wie wird der Human-Check-Modus produktweit konsistent?
3. Wie werden Actions im konkreten Run sichtbar und auditierbar?
4. Wie werden Derive-Actions gegen Artefaktinflation abgesichert?
5. Wie wird Knowledge-Fabric-seitig entschieden, welche Inputarten in einem Run tatsächlich verwendet werden?

Diese Fragen gehören in weitere `konzept-add-*`-Dokumente.

---

## 15. Kurzfazit

Der Action Contract ist das fehlende Bindeglied zwischen Artefakttyp und Ausführung.

Er sorgt dafür, dass Executable Artifacts nicht nur „mehr können“, sondern dass dieses Können fachlich klar, domänenfähig und governance-tauglich beschrieben ist.

Die zentrale Leitidee lautet:

> Nicht jede Action muss sofort automatisch laufen. Aber jede wichtige Action muss fachlich als Contract formulierbar sein.