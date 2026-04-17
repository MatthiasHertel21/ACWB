# Konzept-Add: Artefakttyp-Editor

Stand: 1. April 2026  
Status: Vorschlag / Anschlusskonzept

Verwandte Dokumente: `docs/konzept-domainpacks.md`, `docs/konzept-artefakt-system.md`, `docs/konzept-text-context.md`, `docs/features.md`

---

## 1. Ziel

Dieses Anschlusskonzept beschreibt den notwendigen Umbau des heutigen Artefakttyp-Editors im Domainpack-Designer.

Ziel ist ein Editor, der:

- fachlich verständlich statt schema-zentriert ist,
- die wichtigsten Entscheidungen je Artefakttyp sichtbar bündelt,
- deutlich mehr räumliche Klarheit als das heutige schmale Modal bietet,
- natürlichsprachiges Authoring per LLM als kontrollierte Übersetzungsschicht nutzt,
- trotzdem beim bestätigten strukturierten Domainpack-Vertrag als Source of Truth bleibt.

Der Editor ist kein zweites Authoring-System neben `domainpack.v2.yaml`, sondern die primäre Bedienoberfläche für denselben Vertrag.

---

## 2. Problemanalyse des heutigen Modals

Der aktuelle kompakte Editor löst einen Zugangsfehler, aber noch kein Authoring-Problem.

### 2.1 Was heute funktioniert

- Superadmins können direkt aus den Erzeugungs-Cards in den Bearbeitungsflow springen.
- Der Editor arbeitet bereits auf `domainpack.v2.yaml` und nicht auf einem Parallelformat.
- Für `generate` existiert schon ein erster Compiler-Draft-Ansatz mit Annahmen, Unsicherheiten, Rückfragen und Guardrails.
- Execute-Verhalten ist im selben Artefakttyp-Flow editierbar und folgt damit der bestehenden Architekturentscheidung.

### 2.2 Warum die UI trotzdem verwirrend ist

Das heutige Modal mischt in einer einzigen schmalen Einspaltigkeit fünf sehr verschiedene Denkwelten:

- fachliche Bedeutung des Typs,
- Guided-Creation- und Companion-Logik,
- AskMe-Interviewdesign,
- Experten- und Rollenmodell,
- Execute- und Action-Contract-Authoring.

Diese Mischung erzeugt mehrere Probleme gleichzeitig:

1. Es gibt keine klare mentale Reihenfolge.
   Nutzer verstehen nicht, was zuerst festgelegt werden muss: Zweck, Struktur, Kontext, Qualität, Fragen oder Runtime-Verhalten.

2. Das Modal ist räumlich zu klein für die Komplexität.
   Ein `max-w-lg`-Dialog ist für kurze Formulare tragfähig, aber nicht für einen fachlichen Vertrag mit Listen, Varianten, Validierung und Vorschau.

3. Die Oberfläche spricht zu oft in Schema-Pfaden.
   Labels wie `quality_contract.checklist` oder `askme_contract.focus_questions` sind für Implementierung und Debugging nützlich, aber keine gute Primärsprache für Fachauthoring.

4. Unterschiedliche Granularitäten stehen unkommentiert nebeneinander.
   Ein Kurztext wie `purpose` steht direkt neben Reserved Actions, Quellenklassen und Query-Inputs. Dadurch wirkt alles gleich wichtig und gleich abstrakt, obwohl es unterschiedliche Entscheidungsebenen sind.

5. Es fehlt ein sichtbares Wirkungsmodell.
   Der Editor zeigt kaum, was sich durch eine Eingabe konkret ändert: Was fragt AskMe danach? Welche Begleiter werden vorgeschlagen? Welche sichtbaren Actions bekommt der Typ? Welche Experten greifen?

6. Listenfelder erzwingen Low-Level-Denken.
   Viele Eingaben sind rohe Slugs oder Stringlisten. Das ist technisch korrekt, aber authoring-seitig zu nah am Serialisierungsformat.

7. Der bestehende Compiler-Draft ist nur ein Seiteneffekt im Execute-Bereich.
   Damit bleibt die beste Vereinfachungshilfe dort versteckt, wo nur ein Teil des Problems liegt.

### 2.3 Root Cause

Der Editor ist derzeit vor allem ein Feldsammler. Für gutes Artefakttyp-Authoring braucht es aber ein Arbeitsmodell.

Ein Artefakttyp ist nicht bloß eine Liste konfigurierbarer Properties, sondern beantwortet mindestens diese Fragen:

- Wofür existiert dieser Typ?
- Woran erkennt man, dass er der richtige Typ ist?
- Welche Informationen müssen hinein?
- Welche Nachbarartefakte und Kontexte braucht er?
- Wie fragt das System dazu nach?
- Welche Qualität erwartet der Typ?
- Welche Aktionen darf das System für ihn ausführen?

Solange die UI diese Fragen nicht als Struktur anbietet, bleibt sie auch mit mehr Feldern oder mehr Validierung schwer verständlich.

---

## 3. Zielprinzipien für den Umbau

### 3.1 Fachliche Sprache zuerst

Die Primärsprache des Editors beschreibt Absicht und Wirkung, nicht interne Feldpfade. Technische Keys bleiben sichtbar, aber sekundär.

### 3.2 Ein Arbeitsmodell statt eines Formularstapels

Der Editor muss den Artefakttyp entlang seiner fachlichen Lebenslogik strukturieren: Identität, Erzeugung, Kontext, Qualität, Aktionen, Experten.

### 3.3 Große Fläche für komplexe Verträge

Der Editor darf kein kleines Modal bleiben. Er braucht auf Desktop eine breite Arbeitsfläche und auf kleineren Screens einen Fullscreen-Flow.

### 3.4 LLM als Übersetzungsschicht, nicht als Source of Truth

Natürlichsprachige Eingaben dürfen strukturierte Entwürfe erzeugen. Persistiert wird aber nur der bestätigte, validierte Vertrag.

### 3.5 Progressive Disclosure

Nicht jede Autorin will alle Felder gleichzeitig sehen. Der Editor soll eine einfache Einstiegsansicht haben und in eine Expertenansicht aufklappen können.

### 3.6 Immer sichtbare Wirkung

Jede relevante Änderung sollte in einer Vorschau oder Zusammenfassung beantworten, was sich im Produktverhalten dadurch ändert.

### 3.7 UI-Copy in English

Die spätere UI-Beschriftung des Editors sollte konsistent auf Englisch bleiben. Deutsche Feldnamen dürfen im Konzept als Erklärung vorkommen, aber nicht als Ziel-Copy für die produktive Oberfläche.

---

## 4. Zielbild der Oberfläche

## 4.1 Kein schmales Modal mehr

Das heutige kompakte Modal wird durch einen breiten Editor-Workspace ersetzt.

Empfohlene Form:

- Desktop: großes Overlay oder zentrierter Workspace mit ca. 1100 bis 1400 px Nutzbreite.
- Kleine Laptops: nahezu fullscreen mit sticky Header und Footer.
- Mobile oder sehr kleine Fenster: expliziter Fullscreen-Modus statt zusammengedrücktem Dialog.

Nicht das Overlayerlebnis selbst ist das Problem, sondern die falsche Größenklasse. Für diesen Anwendungsfall ist `Dialog für kurze Bestätigung` das falsche Interaktionsmuster.

### 4.2 Dreiteilige Grundstruktur

Der Ziel-Editor hat drei sichtbare Zonen:

1. Navigation und Status
   Zeigt Abschnittsfortschritt, offene Fragen, Validierungsfehler, Draft-Herkunft und Dirty-State.

2. Hauptarbeitsfläche
   Zeigt genau einen klar abgegrenzten Abschnitt oder einen geführten Authoring-Step.

3. Wirkungs- und Vertragsvorschau
   Zeigt live, was der aktuelle Typ im System bedeutet.

Die Vorschau ist kein Raw-YAML-Block, sondern eine fachliche Zusammenfassung mit optionalem technischen Drilldown.

### 4.3 Sticky Summary Header

Der Kopfbereich sollte dauerhaft sichtbar machen:

- Pack
- Typname und Slug
- Status des Vertrags
- offene Rückfragen
- letzte LLM-Annahmen
- `Save Draft`, `Validate`, `Publish Changes`

Der Nutzer darf nie das Gefühl haben, in einem endlosen Formular den Kontext zu verlieren.

---

## 5. Neue Informationsarchitektur

Der Editor sollte nicht nach Dateiblöcken, sondern nach Autorenentscheidungen geschnitten werden.

### 5.1 Abschnitt A - Type Identity

Enthält:

- label, slug, description, icon, class
- Lead-Artefakt ja/nein
- kurze Typrolle im Graph

Leitfrage:

"Was ist dieser Typ und wann ist er die richtige Wahl?"

### 5.2 Abschnitt B - Creation and Structure

Enthält:

- purpose
- when_to_use
- required_companions
- Strukturhinweise und zentrale Bestandteile
- optional: typische Outputs oder Pflichtsektionen

Leitfrage:

"Was muss entstehen und was gehört fast immer dazu?"

### 5.3 Abschnitt C - Context and Ask Me

Enthält:

- AskMe-Zielbild
- Fokusfragen
- Frage-Stil
- benötigte Kontexttypen
- wichtige Detailfelder

Leitfrage:

"Welche Informationen fehlen typischerweise und wie soll das System sie erfragen?"

### 5.4 Abschnitt D - Quality and Review

Enthält:

- Qualitätscheckliste
- Review-Signale
- Qualitätsrisiken
- menschliche Review-Erfordernisse

Leitfrage:

"Wann ist dieser Typ belastbar genug?"

### 5.5 Abschnitt E - Actions and Execute Behavior

Enthält:

- sichtbare Actions je Typ
- Ziele der Actions
- erlaubte Quellenklassen
- Query-Inputs
- Ergebnisziele
- Review- und Degradationslogik

Leitfrage:

"Was darf das System mit diesem Typ tun und unter welchen Grenzen?"

### 5.6 Abschnitt F - Experts and Governance

Enthält:

- Creation-Rollen
- Review-Rollen
- optionale Defaults
- Governance-Hinweise und Warnungen

Leitfrage:

"Wer darf oder sollte bei diesem Typ fachlich mitwirken?"

---

## 6. Drei Authoring-Modi

Der Editor sollte drei gleichwertige Einstiegspfade haben.

### 6.1 Mode 1 - Describe It

Freitextbasierter Einstieg.

Beispiel:

> This type should capture a board-level decision proposal. It should usually come with a problem statement and option comparison, Ask Me should ask for stakes, options and recommendation logic, and generating a first draft should use local graph context before web research.

Das System übersetzt diese Beschreibung in einen strukturierten Entwurf.

### 6.2 Mode 2 - Guided Interview

Das System stellt wenige gezielte Rückfragen statt ein großes Formular anzuzeigen.

Beispielhafte Rückfragen:

- Is this a lead artifact or a supporting artifact?
- Which companion artifacts are usually mandatory?
- Should Ask Me collect missing inputs before generation?
- Which actions should stay human-reviewed?

Dieser Modus ist der richtige Standardpfad für viele Änderungen.

### 6.3 Mode 3 - Expert Edit

Vollständige strukturierte Bearbeitung für Nutzer, die direkt am Vertrag arbeiten wollen.

Wichtig:

- Expert Edit bleibt vorhanden.
- Er wird aber nicht mehr als einziger primärer Einstieg behandelt.
- Er sollte auf denselben Abschnittsrahmen und dieselbe Vorschau zugreifen.

---

## 7. LLM als Übersetzungsschicht

## 7.1 Rolle des LLM

Das LLM soll keine "magische Domainpack-Autorenschaft" liefern, sondern zwischen Fachabsicht und Contract-Schema übersetzen.

Es übernimmt vier Aufgaben:

1. Freitext in strukturierte Vertragsfelder übersetzen.
2. Lücken und Mehrdeutigkeiten erkennen.
3. präzise Rückfragen erzeugen.
4. die Auswirkungen einer Änderung in verständlicher Sprache zusammenfassen.

### 7.2 Normative Regeln

1. Das LLM schreibt nie still direkt in den aktiven Vertrag.
2. Jeder erzeugte Draft muss Annahmen, Unsicherheiten und offene Felder explizit ausweisen.
3. Jede automatische Zuordnung zu strukturierten Feldern bleibt vor dem Speichern sichtbar.
4. Die Validierung gegen das Domainpack-Schema und zusätzliche semantische Regeln bleibt verpflichtend.
5. Bei hoher Unsicherheit fragt das System nach, statt Felder phantasievoll zu raten.

### 7.3 Was übersetzt werden soll

Nicht nur `action_contract.generate`, sondern der ganze Typvertrag:

- Typzweck und Einsatzfall
- Begleiter und Relationen
- AskMe-Zielbild
- Qualitätslogik
- Expert-Rollen
- sichtbare Actions und Execute-Verhalten

Der bestehende `Compiler-Draft`-Gedanke wird damit von einem Teilfeature zu einem generellen Authoring-Prinzip erweitert.

### 7.4 Antwortformat des LLM

Jeder Draft sollte mindestens diese Blöcke liefern:

- proposed_contract_changes
- assumptions
- uncertainties
- missing_fields
- follow_up_questions
- warnings
- human_summary

Optional zusätzlich:

- impacted_ui_behaviors
- impacted_runtime_behaviors
- migration_notes

### 7.5 Übersetzungsbeispiele

Wenn der Nutzer sagt:

> Ask for evidence before generating and do not allow direct write if external sources are missing.

Dann darf die Übersetzung nicht als bloßer Text stehenbleiben, sondern muss z. B. auf diese Ebenen abgebildet werden:

- AskMe / Clarification-Verhalten
- Source Policy
- Degradation Policy
- Review Policy

Wenn der Nutzer sagt:

> This should be the primary artifact when a new board starts with a strategic decision.

Dann muss das System prüfen, ob daraus mindestens folgt:

- `is_lead_artifact = true`
- mögliche Guided-Creation-Relevanz
- mögliche Pflichtbegleiter

---

## 8. Wirkungsvorschau statt Feldblindheit

Der neue Editor braucht eine immer sichtbare Preview-Spalte.

Sie sollte mindestens fünf Fragen beantworten:

1. Wie erscheint dieser Typ im Create Picker?
2. Welche Folgeartefakte oder Pflichtbegleiter werden sichtbar?
3. Welche Fragen wird Ask Me voraussichtlich stellen?
4. Welche Actions werden im Produkt angeboten?
5. Welche Governance- oder Review-Warnungen entstehen?

Diese Vorschau reduziert den größten aktuellen UX-Fehler: Man editiert heute Felder, ohne ihre Produktwirkung schnell zu verstehen.

---

## 9. Konkrete Umbauvorschläge

### 9.1 Modal zu Workspace hochstufen

- Kein `compact modal` mehr.
- Breiter Editor mit linker Abschnittsnavigation und rechter Impact-Vorschau.
- Fullscreen auf kleinen Displays.

### 9.2 Technische Feldpfade sekundär machen

- Fachlabel groß und primär.
- Schema-Key klein und optional sichtbar.
- Beispiel: `Quality checklist` primär, `quality_contract.checklist` sekundär.

### 9.3 Freitext als primären Einstieg zulassen

- Prominentes Eingabefeld `Describe the type or the change you want`.
- Direkt darunter `Let the system ask follow-up questions`.

### 9.4 Listenfelder in semantische Picker überführen

- bekannte Artefakttypen als auswählbare Referenzen,
- bekannte Detailfelder als Chips oder Combobox,
- Quellenklassen als verständliche Optionen statt Freitextlisten.

Freie Eingabe bleibt möglich, aber nicht als alleiniger happy path.

### 9.5 Execute-Verhalten separat, aber integriert darstellen

- Eigener Abschnitt `Actions and Execution`.
- Nicht mitten im allgemeinen Basisformular.
- Pro Action eine klare Card oder Unteransicht mit Zweck, Inputs, Sources, Outputs, Review.

### 9.6 Draft-Herkunft und Konflikte sichtbar machen

- Welche Teile sind manuell geändert?
- Welche Teile stammen aus LLM-Vorschlag?
- Welche Teile sind noch unbestätigt?
- Welche Änderung kollidiert mit bestehender Pack-Semantik?

### 9.7 Save nicht nur als Dateispeicherung denken

Vor dem finalen Speichern sollte der Editor eine kompakte Änderungszusammenfassung zeigen:

- changed fields
- changed product behavior
- open warnings
- validation status

---

## 10. Empfohlener Nutzerflow

### 10.1 Neuer Typ oder großer Umbau

1. Nutzer öffnet den Editor aus Karte oder Designer.
2. Standardansicht startet in `Describe It`.
3. Nutzer beschreibt Zweck und gewünschtes Verhalten frei.
4. Das System erzeugt Draft, Annahmen, Unsicherheiten und Rückfragen.
5. Nutzer beantwortet nur die offenen Fragen.
6. Der strukturierte Vertrag wird in die Abschnittsoberfläche übernommen.
7. Nutzer prüft Vorschau und Validierung.
8. Erst danach wird gespeichert.

### 10.2 Kleine Änderung an bestehendem Typ

1. Nutzer öffnet den Typ.
2. Header zeigt die aktuelle Zusammenfassung des Typs.
3. Nutzer formuliert die Änderung kurz, z. B. `Ask Me should focus more on risks than on narrative context`.
4. Das System schlägt genau die betroffenen Contract-Änderungen vor.
5. Nutzer bestätigt oder wechselt in Expert Edit.

---

## 11. Abgrenzungen

Dieses Konzept fordert nicht:

- ein zweites Domainpack-Format,
- freie Prompt-Dateien außerhalb des Artefakttyp-Editors,
- unkontrolliertes LLM-Autowriting,
- vollständigen Ersatz des Raw-Editors,
- eine neue Runtime neben dem bestehenden Action-Contract-Modell.

Dieses Konzept fordert ausdrücklich:

- besseren Editor-Schnitt,
- besseren räumlichen Rahmen,
- bessere Wirkungstransparenz,
- natürlichsprachiges Authoring mit kontrollierter Übersetzung,
- denselben strukturierten Vertrag als persistente Wahrheit.

---

## 12. Empfohlene Umsetzungsreihenfolge

### Phase 1 - UX-Neuschnitt ohne neue Runtime-Semantik

- breiten Editor-Workspace einführen
- Abschnitte und Preview-Spalte einführen
- bestehende Felder neu gruppieren
- technische Keys sekundär anzeigen

### Phase 2 - Generalisierte Übersetzungsschicht

- bestehenden Compiler-Draft vom Execute-Bereich auf den ganzen Typvertrag erweitern
- Freitext + Rückfragen + Draft-Übernahme als Standardflow bauen

### Phase 3 - Semantische Eingabekomponenten

- Typreferenz-Picker
- Detailfeld-Picker
- Quellenklassen-Chooser
- Impact Preview pro Action

### Phase 4 - Governance und Diff-Transparenz

- Draft-Herkunft markieren
- vor Save eine Wirkungssummary zeigen
- Konflikte mit bestehendem Pack-Vertrag explizit machen

---

## 13. Entscheidende Produktthese

Der Artefakttyp-Editor darf nicht wie ein Admin-Formular für Konfigurationsfragmente wirken.

Er ist das Autorensystem für das fachliche Verhalten des Produkts.

Deshalb muss die UI nicht primär zeigen, welche Felder existieren, sondern welches Arbeitsmodell für einen Typ beschrieben wird. Das LLM ist dabei kein Ersatz für Struktur, sondern die Schicht, die Fachsprache in belastbare Struktur übersetzt.