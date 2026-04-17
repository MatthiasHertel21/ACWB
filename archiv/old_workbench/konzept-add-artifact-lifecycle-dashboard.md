# Konzept-Add: Artifact Lifecycle Dashboard

Stand: 17. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-add-artifact-lifecycle.md`, `docs/konzept-text-context.md`, `docs/konzept-add-action-contracts.md`, `docs/konzept-add-human-checkpoints.md`, `docs/konzept-add-graph-collaboration.md`, `docs/konzept-ux.md`, `docs/usecases.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt den nächsten Ausbauschritt des Artefakt-Overlays:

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

## 2. Ausgangslage

Der heutige Reiter `Historie` erfüllt bereits einen sinnvollen Zweck, ist aber fachlich enger als das geplante Zielbild.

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

Dadurch entsteht fachlich eine Lücke:

- Der Nutzer sieht einzelne Signale,
- aber nicht den **zusammenhängenden Arbeitsverlauf**.

Wichtig ist dabei:

- `last_seen_at` bleibt fachlich ein **viewer-spezifisches Aufmerksamkeitsignal**,
- nicht Teil der objektiven Artefakt-Chronik.

Das spätere Lifecycle Dashboard darf persönliche Aufholbarkeit berücksichtigen,
aber nicht den vollständigen Arbeitsverlauf mit einem personalisierten Feed verwechseln.

---

## 3. Problem

Wenn Artefakte als lebende Arbeitsobjekte verstanden werden, reicht ein reiner Catch-up-Feed nicht mehr aus.

Ohne integriertes Lifecycle Dashboard entstehen typischerweise fünf Probleme:

1. Der aktuelle Zustand ist sichtbar, aber sein Weg dorthin bleibt fragmentiert.
2. Letzte Runs, offene Entscheidungen, Versionen und Drift liegen in getrennten UI-Inseln.
3. Trace- und Undo-Mechaniken existieren, sind aber fachlich kaum als Arbeitsverlauf lesbar.
4. Nutzer sehen vergangene Ereignisse, aber nicht klar genug den **nächsten sinnvollen Schritt**.
5. Versionen und Restore wirken wie technische Sonderfälle statt wie normale Bestandteile eines lebenden Artefakts.

Das Lifecycle Dashboard ist deshalb nicht nur Umbenennung, sondern eine fachliche Neuordnung.

---

## 4. Leitprinzip

Das Dashboard soll drei Dinge gleichzeitig leisten:

1. **Status lesbar machen**  
   Welcher Arbeits-, Qualitäts- und Freigabezustand liegt vor?

2. **Verlauf lesbar machen**  
   Welche Arbeit, Entscheidungen, Runs, Versionen und Änderungen haben zu diesem Zustand geführt?

3. **Handlung lesbar machen**  
   Welche Aktion ist jetzt sinnvoll, zulässig oder empfohlen?

Leitregel:

> Nicht rohe Eventfülle ist das Ziel, sondern eine fachlich priorisierte Chronologie mit Handlungsklarheit.

---

## 5. Zielbild des Reiters

Der Reiter soll perspektivisch nicht mehr `Historie`, sondern **`Lifecycle`** heißen.

### 5.1 Warum `Lifecycle` statt `Historie`

`Historie` betont primär Vergangenheitsprotokoll.

`Lifecycle` betont dagegen:

- aktuellen Reifezustand,
- Verlauf,
- Entscheidungslogik,
- und nächste sinnvolle Schritte.

Genau diese Kombination ist fachlich gemeint.

### 5.2 Primäre Nutzerfrage

Beim Öffnen des Reiters soll der Nutzer schnell erfassen können:

1. In welchem Zustand ist das Artefakt gerade?
2. Was ist seit Entstehung oder seit dem letzten wichtigen Stand passiert?
3. Gibt es offene Risiken, Entscheidungen oder Drift?
4. Welche Versionen existieren?
5. Was sollte ich als Nächstes tun?

---

## 6. Informationsarchitektur des Lifecycle Dashboards

Das Zielbild besteht aus vier logisch getrennten, aber visuell verbundenen Bereichen.

### 6.1 Bereich A: Aktueller Stand

Der obere Bereich zeigt den **heutigen Zustand** des Artefakts.

Inhalte:

- Arbeitsreife / Lifecycle-Zustand
- Qualitätslage
- Freigabelage
- offene Entscheidungen
- Drift- oder Refresh-Bedarf
- letzter relevanter Bearbeitungszeitpunkt
- ggf. aktive Nutzer oder jüngste Mitwirkende

Dieser Bereich ist kein Verlauf, sondern eine verdichtete Gegenwartslese.

### 6.2 Bereich B: Nächste sinnvolle Schritte

Direkt darunter steht ein kleiner Block mit **empfohlenen Aktionen**.

Beispiele:

- `Kontext aufbauen`
- `Text erzeugen`
- `Text aktualisieren`
- `Review starten`
- `Freigabe vorbereiten`
- `Outcome Check starten`
- `Version vergleichen`
- `frühere Fassung prüfen`

Diese Vorschläge entstehen nicht aus generischer Heuristik allein, sondern aus:

- Lifecycle-Zustand
- Drift-Signalen
- offenen Entscheidungen
- Action Contract
- Human Checkpoints
- letzter Run- und Kandidatenlage

### 6.3 Bereich C: Gemeinsame Chronologie

Der Kern des Tabs ist eine **einzige Zeitlinie für alles**.

Wichtig:

- keine getrennten Teilhistorien für Run, Feedback, Version, Review,
- sondern eine gemeinsame Chronologie,
- in der unterschiedliche Ereignisse fachlich lesbar nebeneinander stehen.

Die Zeitlinie ist standardmäßig vollständig.

Optionale Filter dürfen später hinzukommen, aber nicht die Primär-UX dominieren.

### 6.4 Bereich D: Versionen und Restore

Versionen sollen nicht als Nebensystem oder Entwicklerfunktion versteckt sein.

Sie gehören ins Dashboard, weil sie fachlich Teil des Arbeitsverlaufs sind.

Der Versionsbereich soll insbesondere zeigen:

- frühere relevante Stände,
- Arbeitsversionen und Ableitungen,
- Ursprung/Abstammung,
- Restore-Möglichkeit,
- Vergleichsmöglichkeiten,
- und ob ein Rücksprung einen neuen Stand erzeugt.

---

## 7. Welche Ereignisse in die Zeitlinie gehören

Die Zeitlinie soll nicht jede technische Kleinigkeit zeigen, sondern fachlich relevante Ereignisse bündeln.

### 7.1 Lifecycle-Übergänge

Beispiele:

- `draft`
- `context_ready`
- `generated`
- `under_review`
- `validated`
- `approved`
- `needs_refresh`
- `archived`

Nicht jeder dieser Zustände ist heute bereits voll technisch modelliert.

Das Dashboard darf dennoch mit einem **vorläufigen Lifecycle Read Model** beginnen und später auf reichere Persistenz umsteigen.

Wichtig:

Solange historische Transitionen nicht explizit persistiert sind,
sollen daraus **keine scheinpräzisen Timeline-Ereignisse mit erfundenem Zeitpunkt** werden.

Vorläufige Lifecycle-Lesarten gehören in:

- Summary,
- Status-Badges,
- Vorschlagslogik,

nicht aber als vollwertige historische Timeline-Einträge in den vollständigen Arbeitsverlauf.

### 7.2 Inhalts- und Kontextarbeit

Beispiele:

- Kontext geändert
- Text erzeugt
- Text aktualisiert
- Feedback übernommen
- Feedback verworfen
- Feldwerte geändert
- Artefaktstruktur verändert

### 7.3 Runs und Actions

Beispiele:

- Generate-Run
- Refresh-Run
- Review-Run
- Candidate Execute
- Candidate Apply
- Research-gestützter Lauf
- Outcome- oder Compare-Run

Für jeden solchen Eintrag soll nicht nur das Ereignis sichtbar sein, sondern möglichst auch:

- Trigger
- Ergebniszusammenfassung
- zentrale Findings
- Degradations
- Quellen- oder Evidenzhinweise

### 7.4 Entscheidungsereignisse

Beispiele:

- neue offene Entscheidung entstanden
- Review erforderlich
- Confirm erfolgt
- Approve erfolgt
- Override erfolgt
- kritisches Finding bewusst akzeptiert

### 7.5 Versionsereignisse

Beispiele:

- neue Arbeitsversion angelegt
- Version aus Vorgänger abgeleitet
- Version ersetzt älteren Stand
- Restore auf früheren Stand durchgeführt
- Vergleich zweier Versionen geöffnet

### 7.6 Collaboration-Ereignisse

Beispiele:

- Feedback eingegangen
- Erwähnung erfolgt
- Bearbeitung durch anderen Nutzer
- neue Mitwirkende relevant geworden

---

## 8. Versionen, Restore und Rücksprung

Ein vollständiger Arbeitsverlauf ist ohne Versionen unvollständig.

### 8.0 Versionstaxonomie

Damit das Dashboard nicht in technische Scheinhistorie kippt,
werden drei Dinge klar getrennt:

1. **Artifact Version**  
   Ein fachlich lesbarer, referenzierbarer Arbeitsstand des Artefakts.

2. **Working Variant**  
   Eine bewusst getrennte Arbeitsfassung, typischerweise mit `version_of`-Bezug.

3. **Trace Anchor**  
   Ein technischer Revisions- oder Undo-Anker, der Nachvollziehbarkeit und Restore ermöglicht,
   aber nicht automatisch selbst eine fachliche Artefakt-Version ist.

Leitregel:

> Nicht jeder Trace ist eine Version. Aber eine Version kann auf einen oder mehrere Traces verweisen.

### 8.1 Fachliche Lesart von Versionen

Eine Version ist nicht nur ein technischer Snapshot.

Sie ist ein fachlich referenzierbarer Arbeitsstand.

Typische Versionen sind:

- direkte Text-/Context-Fassung nach einer Revision,
- neue Arbeitsversion eines freigegebenen Artefakts,
- aus einem Candidate oder Review resultierender Stand,
- Restore-Ergebnis als neuer aktiver Stand,
- ggf. auch ein freigegebener Referenzstand.

### 8.2 Restore-Prinzip

Restore soll fachlich so gelesen werden:

> Ein früherer Stand wird nicht heimlich zurückgespult, sondern bewusst als neuer aktueller Stand wiederhergestellt.

Das bedeutet:

- Historie bleibt erhalten,
- der Restore ist selbst ein neues Timeline-Ereignis,
- und der Nutzer kann nachvollziehen, von welchem Stand wohin zurückgesprungen wurde.

Ein Restore kann sich dabei technisch auf Trace- oder Undo-Mechanik stützen,
bleibt fachlich aber ein **neuer aktiver Artefaktstand** und nicht bloß ein technischer Undo-Schritt.

### 8.3 Varianten und `version_of`

Bereits vorhandene oder vorgesehene Arbeitsversionen mit `version_of`-Bezug sollen im Dashboard als Versionslinie sichtbar werden.

Das ist besonders wichtig für Fälle, in denen:

- approved Inhalte nicht direkt überschrieben werden dürfen,
- sondern eine neue Arbeitsversion entsteht.

Das Dashboard soll dann klar zeigen:

- Ursprung
- aktuelle Arbeitsversion
- ggf. Folgeversionen
- und welche Fassung aktuell maßgeblich ist.

---

## 9. Optimierungsvorschläge im Dashboard

Das Dashboard soll nicht nur dokumentieren, sondern auch führen.

Deshalb braucht es einen kleinen Bereich für **kontextbezogene Optimierungsvorschläge**.

### 9.1 Typische Vorschlagsquellen

- Drift zwischen Context und Text
- offene Findings
- ausstehender Human Checkpoint
- stale oder konflikthafte Kandidaten
- Research-Dataset vorhanden, aber nicht mehr aktuell
- approved Stand mit neuen Evidenzsignalen
- ältere Arbeitsversionen, die verglichen werden sollten

### 9.2 Typische Vorschläge

- `Refresh empfohlen`
- `Review vor weiterer Ableitung empfohlen`
- `Freigabe ausstehend`
- `Version mit Ursprung vergleichen`
- `frühere Fassung wiederherstellen prüfen`
- `Kontext verdichten`
- `Outcome Check starten`

Wichtig:

Vorschläge sind **assistiv**, nicht normativ.

Sie sollen Arbeit führen, nicht Nutzer blockieren.

Jeder Vorschlag muss dennoch fachlich ausdrücken,
ob und welcher Human Checkpoint für seine Ausführung erforderlich wäre.

---

## 10. Beziehung zum Why-Tab

Im Zielbild soll der heutige Block `Letzter Lauf` aus dem `Why`-Tab in das neue Lifecycle Dashboard verlagert werden.

Begründung:

Der letzte Run ist fachlich primär:

- Verlauf,
- Zustandsveränderung,
- Ausführungsereignis,
- und Entscheidungsanker.

Er ist **nicht** primär Begründungstext.

Der `Why`-Tab sollte dadurch wieder stärker seine eigentliche Rolle schärfen:

- Begründung,
- Qualitätslesart,
- Evidenz- und Quellenverständnis,
- Feld- und Reviewlogik,
- fachliche Einordnung.

Leitregel:

> Warum erklärt. Lifecycle erzählt und führt.

---

## 11. Beziehung zu vorhandenen Datenquellen

Das Dashboard soll soweit möglich auf vorhandenen Signalen aufbauen.

### 11.1 Bereits gut nutzbare Signale

- Catch-up-Items
- Collaboration Summary
- `text_context_meta`
- `pending_decisions`
- `action_contracts`
- `latest_apply_contract`
- `latest_execution_run`
- `graph_candidates`
- `research_dataset`
- `trace_id` / Undo / Redo
- `version_of`-Verknüpfungen
- Context-Revisionsspur

Zusätzlich relevant, aber fachlich getrennt zu behandeln:

- viewer-spezifische Aufholsignale wie `last_seen_at`

### 11.2 Bereits vorhandene, aber noch nicht ausreichend integrierte Mechaniken

- TracePatch / Undo / Redo
- restore-nahe Konzepte
- Candidate-Statusverlauf
- Feedback-Apply-Spuren
- Arbeitsversionen bei geschützten Artefakten

### 11.3 Wahrscheinlich zusätzlich nötige Aggregation

Für das Dashboard wird mittelfristig ein eigener, verdichteter Read-Model-Endpoint sinnvoll.

Denn die Daten existieren zwar weitgehend,
aber heute noch nicht als gemeinsame Artefakt-Zeitlinie.

---

## 12. Empfohlenes Datenmodell auf Read-Seite

Dieses Konzept beschreibt kein endgültiges Persistenzmodell.

Für das Zielbild genügt zunächst ein **Read Model** für Timeline-Einträge.

Ein Eintrag sollte fachlich mindestens ausdrücken können:

- Zeitpunkt
- Ereignistyp
- fachliche Kategorie
- Actor oder Ursprung
- Kurzbeschreibung
- optional vorher/nachher-Zustand
- optionale Referenzen auf Run, Decision, Candidate, Feedback, Version oder Trace
- optionale empfohlene Folgeaktion
- optionale Restore- oder Compare-Fähigkeit

Wichtig:

Nicht jedes Ereignis braucht dieselbe Detailtiefe.

Die Read-Seite darf unterschiedliche Ursprungsdaten auf ein gemeinsames Anzeigeformat mappen.

---

## 13. UX-Prinzipien

### 13.1 Eine gemeinsame Zeitlinie ist Standard

Die Primärsicht ist eine einzige Chronologie.

Spezielle Filter oder Technikdetails kommen nur sekundär.

### 13.2 Fachsprache vor Techniksprache

Die UI spricht bevorzugt in fachlichen Ereignissen:

- `Text aktualisiert`
- `Review angefordert`
- `Freigabe erfolgt`
- `Arbeitsversion erzeugt`

Nicht primär in technischen Begriffen wie:

- `trace_patch`
- `context_revision_id`
- `candidate_status=executed`

Technische Details können in einem aufklappbaren Bereich sichtbar sein.

### 13.3 Restore und Vergleich müssen leicht, aber nicht leichtfertig sein

Restore darf gut auffindbar sein,
aber seine Wirkung muss klar erklärt werden.

Vor allem bei freigegebenen oder normativ wirksamen Ständen soll ein Restore nicht wie harmloses UI-Spiel wirken.

### 13.4 Nächster Schritt ist wichtiger als Vollständigkeit

Wenn das Dashboard zwischen Vollständigkeit und Handlungsklarheit wählen muss, gewinnt Handlungsklarheit.

---

## 14. Umsetzung in Inkrementen

Der Ausbau sollte bewusst stufenweise erfolgen.

### 14.1 Inkrement A: Semantik und UI-Struktur

- Reiter `Historie` in `Lifecycle` umbenennen
- `Letzter Lauf` aus `Why` in `Lifecycle` verlagern
- im neuen Tab oberen Statusblock und Block `Nächste Schritte` ergänzen
- bestehende Catch-up-Einträge weiterverwenden

Nutzen:

- sofort bessere Produktsemantik,
- geringe technische Eingriffstiefe,
- klare Basis für weiteres Wachstum.

### 14.2 Inkrement B: Verdichtete Lifecycle-Chronologie

- Catch-up, Runs, Decisions und Drift in eine gemeinsame Zeitlinie überführen
- erste fachliche Timeline-Kategorien einführen
- Timeline-Einträge mit Deep Links und Folgeaktionen anreichern

### 14.3 Inkrement C: Versionen und Restore

- Versionseinträge sichtbar machen
- Compare-Ansichten ergänzen
- Restore als bewusste Aktion mit neuem Timeline-Eintrag modellieren

### 14.4 Inkrement D: intelligentes Guidance-Layer

- Optimierungsvorschläge aus Lifecycle, Contracts, Findings und Drift generieren
- empfehlene Folgeaktionen direkt aus dem Dashboard anstoßbar machen

---

## 15. Offene fachliche Fragen

Die folgenden Fragen sollten vor einer tieferen technischen Umsetzung geklärt werden:

1. Welche Artefakt-Typen oder Arbeitslagen erzeugen im ersten Schnitt bereits echte fachliche Versionen und welche vorerst nur Varianten oder Trace-Anker?
2. Soll jede Restore-Aktion immer einen neuen Arbeitsstand erzeugen, oder gibt es leichte Sonderfälle?
3. Wie weit soll der Zeitstrahl rein Collaboration-getrieben bleiben und ab wann dominieren Lifecycle-/Versionsereignisse?
4. Welche Lifecycle-Zustände werden im ersten Schritt wirklich explizit angezeigt und welche nur implizit aus Read Models abgeleitet?
5. Welche Optimierungsvorschläge dürfen direkt ausführbar sein und welche nur als Hinweis erscheinen?
6. Wie stark sollen technische Details wie Trace, Patch oder Revision für Power-User sichtbar sein?

---

## 16. Kurzfazit

Der bisherige Reiter `Historie` ist ein brauchbarer Einstieg für asynchrones Catch-up,
aber noch nicht die richtige Oberfläche für den vollen Arbeitsverlauf eines Artefakts.

Das Zielbild ist deshalb:

- **Lifecycle statt Historie**,
- **eine gemeinsame Zeitlinie statt verteilter Einzelblöcke**,
- **Versions- und Restore-Fähigkeit als normaler Teil des Verlaufs**,
- **letzter Run im Lifecycle statt im Why-Tab**,
- **Optimierungsvorschläge und nächste Schritte direkt im Dashboard**.

Damit wird das Artefakt-Overlay nicht nur informativer,
sondern zu einer echten Steuerungsoberfläche für lebende Artefakte.