# AI Workbench — Konzept Text / Context

Stand: 15. März 2026
Status: Diskussionsstand fixiert, nicht final entschieden
Scope: Produkt- und Architekturmodell für das Verhältnis von präsentierbarem Text und internem Context bei Artefakten

---

## 1) Zielbild

AI Workbench trennt künftig klarer zwischen zwei Ebenen eines Artefakts:

- **Text** ist die präsentierbare, externe, veröffentlichungsnahe Darstellung.
- **Context** ist die interne Arbeits-, Steuerungs- und Wissensschicht.

Der Nutzer soll nicht primär gezwungen sein, fertige Texte selbst zu schreiben. Stattdessen soll das System möglichst viel inhaltliche Arbeit aus einem brauchbaren Context ableiten können.

Leitidee:

- Der Nutzer beschreibt im Context Absicht, Anforderungen, Belege, Fakten, Szenen, Stilwünsche, Randbedingungen oder offene Punkte.
- Das System erzeugt daraus Textfassungen.
- Text und Context dürfen auseinanderlaufen.
- Der Ausgleich erfolgt nicht zwingend sofort, sondern kontrolliert über Optimierungs- und Rebalancing-Zyklen im Graphen.

---

## 2) Festgehaltener Diskussionsstand

### 2.1 Context bleibt ein Feld

Festlegung für den aktuellen Zielstand:

- `context_md` bleibt **ein einziges Feld**.
- Das System darf dem LLM und dem Nutzer eine sinnvolle Struktur nahelegen.
- Diese Struktur ist **soft coded**, also Empfehlung statt starres Schema.
- Nutzer dürfen den Context auch anders strukturieren, solange er fachlich brauchbar bleibt.

Nicht Ziel dieses Konzepts ist ein hart typisiertes Zweitsystem mit verpflichtenden Unterfeldern für jeden Artefakt-Typ.

### 2.2 Drift ist normal, nicht pathologisch

Festlegung für den Zielbetrieb:

- Ein gewisser Drift zwischen Text und Context ist unvermeidbar.
- Drift gilt nicht automatisch als Fehler.
- Text und Context sind bewusst unabhängig editierbar.
- Konsistenz wird nicht nur synchron bei jedem Edit hergestellt, sondern auch in späteren Optimierungszyklen.

Folge:

- Es gibt keinen Zwang zu einer perfekten 1:1-Spiegelung.
- Das System muss eher mit Drift umgehen als Drift kategorisch verhindern.

### 2.3 Context ist die produktivere Arbeitsoberfläche

Produktannahme:

- Viele Nutzer wollen nicht zuerst am fertigen Text arbeiten.
- Für diese Nutzer ist Context die bequemere Eingabeform.
- Der Nutzer beschreibt lieber, **was enthalten sein soll**, als es vollständig auszuschreiben.

Beispiele:

- Bei einem Buch oder Drehbuch beschreibt der Nutzer im Context, was eine Szene leisten oder enthalten soll.
- Bei einer Strategie beschreibt der Nutzer im Context Ziele, Risiken, Belege und Randbedingungen.
- Bei einem Konzept beschreibt der Nutzer im Context Strukturabsichten, Argumente und offene Entscheidungen.

Text wird damit stärker zum **abgeleiteten Produkt**, nicht mehr zum primären Arbeitsmedium.

### 2.4 Context darf Belegwissen und Faktensammlungen tragen

Context ist nicht nur ein Ort für Arbeitsnotizen, sondern darf zusätzlich enthalten:

- Faktensammlungen
- Belegwissen
- Quellenhinweise
- Gegenargumente oder Risiken
- implizite Strukturinformationen
- offene Fragen oder Hypothesen

Wichtig:

- Nicht alles, was im Context steht, muss im Text sichtbar sein.
- Context darf also inhaltlich reicher sein als der veröffentlichte Text.

### 2.5 Subsidiarität als Ziel der Context-Optimierung

Ein Kernziel späterer Graph-Optimierungen ist **Subsidiarität**:

- Wissen soll möglichst dort liegen, wo es fachlich hingehört.
- Lokales Wissen bleibt lokal, wenn es nur für einen Knoten relevant ist.
- Gemeinsames Stützwissen kann in passendere Knoten verschoben oder hochgezogen werden.
- Eine solche Rebalancierung darf den Text nicht automatisch sofort mitschreiben.

Das bedeutet:

- Context-Optimierung ist nicht nur Verdichtung, sondern auch Umverteilung.
- Der Graph wird dadurch stärker zum Wissenshaushalt und nicht nur zur Textsammlung.

---

## 3) Arbeitsmodell für Text und Context

### 3.1 Text

Text ist:

- präsentierbar
- adressatenorientiert
- stilistisch geformt
- relativ stabil
- stärker auf Lesbarkeit als auf Vollständigkeit optimiert

Text ist damit die Schicht, die man freigibt, teilt, publiziert oder in klassische Dokumentansichten überführt.

### 3.2 Context

Context ist:

- intern
- arbeitsnah
- dichter als Text
- weniger publikationsnah
- stärker auf Steuerung, Herleitung und Wissensstützung optimiert

Context darf ausdrücklich enthalten, was im Text nur indirekt oder gar nicht auftaucht.

### 3.3 Beziehung zwischen beiden

Der aktuelle Denkstand ist:

- Text wird möglichst oft **aus Context erzeugt oder über Context verbessert**.
- Context wird nicht als bloßes Nebenprodukt des Texts verstanden.
- Text kann bewusst konservativer und stabiler sein als Context.
- Context kann dynamischer sein und häufiger überarbeitet, verdichtet oder umverteilt werden.

---

## 4) Soft-Coding des Contexts

Empfehlung: Das System soll Standardstrukturen vorschlagen, aber nicht erzwingen.

Mögliche weiche Default-Blöcke:

- `Ziel / Absicht`
- `Kernaussagen`
- `Fakten / Belege`
- `Randbedingungen`
- `Offene Fragen`
- `Risiken / Gegenargumente`
- `Stil / Wirkung / Ton`
- `Nächste Ausarbeitung`

Diese Blöcke dienen als LLM-Hilfe und als UX-Stütze. Sie sind **keine Pflichtstruktur**.

Ein Nutzer darf stattdessen auch freie Notizen, Stichpunkte, Quellenlisten oder eine komplett eigene Struktur verwenden.

---

## 5) Optimierungszyklen im Graphen

### 5.1 Grundidee

Text und Context werden nicht bei jeder Änderung hart synchronisiert.

Stattdessen sind spätere Optimierungszyklen vorgesehen, die zum Beispiel:

- Context verdichten
- redundanten Context zwischen Knoten abbauen
- gemeinsames Wissen an geeignetere Stellen verschieben
- lokale und globale Wissensanteile neu balancieren
- Belegwissen konsolidieren

### 5.2 Wichtige Regel

Eine Context-Optimierung **muss nicht automatisch** sofort den Text überschreiben.

Begründung:

- Text kann bewusst stabil, freigegeben oder publikationsnah sein.
- Context kann währenddessen weiter wachsen, umziehen oder sich fachlich neu ordnen.

### 5.3 Zielgrößen einer späteren Context-Optimierung

Spätere Optimierungsjobs sollten mindestens gegen folgende Ziele arbeiten:

- **Subsidiarität:** Wissen liegt möglichst auf der fachlich richtigen Ebene.
- **Nicht-Redundanz:** Gleiches Stützwissen wird nicht unnötig in vielen Knoten doppelt gepflegt.
- **Anschlussfähigkeit:** Context bleibt für LLM-Nutzung, Retrieval und Folgegenerierung brauchbar.
- **Stabilität:** Texte werden nicht unnötig volatil gemacht.

---

## 6) Fit zum aktuellen Code-Stand

Der aktuelle Systemstand passt teilweise schon zu diesem Modell, aber noch nicht konsequent.

### 6.1 Was bereits vorhanden ist

- `Node.body` ist heute die Haupttextfläche.
- `ArtifactContextRevision.context_md` existiert als separates Context-Feld.
- Im Augmentierungs-Pfad werden Body und Context bereits gemeinsam revidiert.
- Ask-Me-Zusatzwissen und Session-Zusammenfassungen landen bereits im Context.

### 6.2 Was noch nicht sauber genug ist

- Beim Erzeugen neuer Artefakte wird Bulk-Inhalt noch stark direkt in den Body geschrieben.
- Für neue Artefakte gibt es noch keinen gleichwertigen Context-first- oder Context-aware-Erstellungspfad.
- Context ist aktuell ein Markdown-Blob ohne klare, aber bewusst optionale Soft-Konventionen.
- Es gibt noch keine dedizierten Optimierungszyklen, die Context subsidiär zwischen Knoten umverteilen.

### 6.3 Zwischenfazit

Die technische Trennung ist vorhanden, die fachliche Nutzung ist aber noch asymmetrisch:

- **Augmentierung:** schon relativ text/context-bewusst
- **Neuanlage:** noch überwiegend text-first
- **Graph-Optimierung:** als Zielbild da, aber noch nicht umgesetzt

---

## 7) Vorläufige Produktprinzipien

Für die weitere Ausarbeitung gelten vorläufig folgende Prinzipien:

1. **Context-first für faule Nutzer:** Das System soll Arbeit vom Text auf den Context verlagern.
2. **Soft statt hart:** Context bleibt frei editierbar, auch wenn wir Standardmuster empfehlen.
3. **Drift ist erlaubt:** Vollständige Synchronität ist nicht Voraussetzung für Nutzbarkeit.
4. **Optimierung statt Zwangssync:** Rebalancing und Verdichtung passieren in bewussten Zyklen.
5. **Subsidiarität vor Gleichverteilung:** Wissen soll an die fachlich richtige Stelle.
6. **Text bleibt präsentierbar:** Nicht jede interne Information muss extern sichtbar werden.
7. **Context darf reicher sein als Text:** Belege, Fakten, Annahmen und Arbeitswissen dürfen intern bleiben.

---

## 8) Offene Fragen

Die Diskussion ist damit geschärft, aber nicht abgeschlossen. Offen bleiben insbesondere:

### 8.1 Generierungsregeln

- Wann wird Text aus Context neu erzeugt?
- Erfolgt das manuell, vorgeschlagen, zyklisch oder anlassbezogen?
- Wann gilt ein Text als zu weit vom Context entfernt?

### 8.2 UX-Fragen

- Wie stark soll die UI Nutzer aktiv zum Arbeiten im Context einladen?
- Welche Default-Struktur hilft, ohne bevormundend zu wirken?
- Wie sichtbar soll Drift zwischen Text und Context sein?

### 8.3 Subsidiarität im Graphen

- Nach welchen Regeln wird Context zwischen Knoten verschoben?
- Was bleibt lokal?
- Was wird in Oberknoten oder gemeinsame Wissensknoten verschoben?
- Wie gehen wir mit Belegwissen um, das mehrere Artefakte stützt?

### 8.4 Technische Weiterentwicklung

- Brauchen wir einen Context-Optimierungsjob als eigene Pipeline?
- Welche Heuristiken oder LLM-Jobs steuern Verdichtung und Umverteilung?
- Wie verhindern wir, dass Optimierung die Benutzerintention verwässert?

---

## 9) Anschluss an die Add-on-Konzepte

Die Überlegungen zu Text und Context stehen nicht isoliert, sondern müssen an die neueren Anschlusskonzepte andocken.

### 9.1 Anschluss an Executable Artifacts und Action Contracts

Text und Context sind nicht nur Editierflächen, sondern Teil des Arbeitsvertrags eines Artefakts.

Konsequenz:

- Ein Artefakttyp kann fachlich festlegen, ob er stärker `context-first` oder `text-first` bearbeitet werden soll.
- Die Standard-Actions aus dem Anschlusskonzept bleiben führend:
	- `generate`
	- `refresh`
	- `validate`
	- `derive`
	- `compare`
	- `review`
	- `outcome_check`

Für das Text/Context-Modell sind zunächst drei davon besonders relevant:

- **Generate:** erzeugt Text aus ausreichendem Context oder verbessert ihn stark kontextgeführt.
- **Refresh:** aktualisiert Text oder Context auf Basis neuer Evidenz, neuer Nachbarartefakte oder neuer Nutzerhinweise.
- **Derive / Rebalance:** verschiebt oder verdichtet Wissen zwischen Knoten, zunächst vor allem auf Context-Ebene.

Arbeitsregel:

- `Context-first` ist keine bloße UX-Präferenz, sondern kann Teil des Action Contracts eines Artefakttyps werden.

### 9.2 Anschluss an den Artifact Lifecycle

Das Text/Context-Modell ist eng mit dem Lifecycle verbunden.

Besonders relevant sind die Zustände:

- `draft`
- `context_ready`
- `generated`
- `under_review`
- `validated`
- `approved`
- `outdated` / `needs_refresh`

Vorläufige Lesart:

- **Draft:** weder Text noch Context sind ausreichend entwickelt.
- **Context Ready:** genug brauchbarer Context vorhanden, um belastbare Generierung oder Ableitung zu erlauben.
- **Generated:** ein erster belastbarer Textstand liegt vor.
- **Approved:** Text ist normativ freigegeben, Context darf sich aber unter Umständen dennoch weiterentwickeln.
- **Needs Refresh:** Text oder Context oder beides sind nicht mehr aktuell genug.

Wichtige Konsequenz:

- Ein Artefakt kann `context_ready` sein, obwohl der Text noch nicht erzeugt oder noch nicht belastbar ist.
- Damit wird Context explizit zum eigenständigen Reifeindikator und nicht bloß zum Anhängsel des Texts.

### 9.3 Anschluss an Human Checkpoints

Die Trennung zwischen Text und Context wird nur produktiv, wenn sie unterschiedlich starke Human Checkpoints auslösen darf.

Vorläufige Regel:

- **Context-Änderungen** sind häufig arbeitsnah und intern. Sie sollen deshalb öfter ohne harten Freigabepunkt möglich sein.
- **Text-Änderungen** sind häufiger präsentierbar, publikationsnah oder normativ wirksam. Sie brauchen daher eher Confirm-, Review- oder Approve-Checkpoints.

Das ist besonders wichtig für spätere Optimierungszyklen:

- Eine subsidiäre Context-Rebalancierung im Graphen kann oft als Vorschlag oder schwacher Checkpoint laufen.
- Eine automatische Umschreibung bereits freigegebener Texte darf nicht still geschehen.

Leitregel:

- Interne Wissensbewegung ist nicht dasselbe wie normative Inhaltsänderung.

### 9.4 Anschluss an die Knowledge Fabric

Context ist nicht nur lokaler Zusatztext, sondern ein lokaler Eintrittspunkt in die gemeinsame Wissensschicht des Systems.

Das bedeutet:

- `context_md` darf Belegwissen, Faktensammlungen, Randbedingungen, Quellenhinweise und Arbeitswissen tragen.
- Nicht jede Wissensart muss physisch in `context_md` gespeichert sein.
- Aber der Context ist ein natürlicher Ort, an dem mehrere Wissensarten für die Artefaktarbeit zusammengeführt und für LLM-Nutzung aufbereitet werden.

Konsequenz:

- Context muss mit der Knowledge Fabric kompatibel gedacht werden:
	- Scope
	- Trust
	- Freshness
	- Relevance
	- Provenance
	- Use Mode

Damit wird Context nicht zum separaten Speichersystem, aber zu einer wichtigen operativen Oberfläche der gemeinsamen Wissensschicht.

---

## 10) Vorläufiges Betriebsregelwerk

Dieses Regelwerk ist bewusst knapp und dient als erster normativer Arbeitsstand.

### 10.1 Generate

`Generate` erzeugt einen neuen Textstand aus vorhandenem oder neu aufgebautem Context.

Leitregeln:

- `Generate` darf auf einem Artefakt sinnvoll erst dann stattfinden, wenn es mindestens `context_ready` ist.
- Primärer Input für `Generate` ist der Context des Zielartefakts plus anschlussfähiger Graph- und Wissenskontext.
- Der erzeugte Text ist ein **abgeleitetes Ergebnis**, nicht die führende Wissensquelle.
- `Generate` darf den Context ergänzen, verdichten oder strukturieren, aber nicht voraussetzen, dass der Context perfekt formalisiert ist.

Erwartete Wirkung:

- Context bleibt führende Arbeits- und Steuerungsschicht.
- Text wird daraus als präsentierbarer Stand erzeugt.

### 10.2 Refresh

`Refresh` aktualisiert einen bestehenden Stand auf Basis neuer Evidenz, neuen Contexts oder geänderter Nachbarartefakte.

Leitregeln:

- `Refresh` kann drei Modi haben:
	- nur Context aktualisieren
	- nur Text aktualisieren
	- Text und Context gemeinsam aktualisieren
- Ein Refresh von `context_md` darf häufiger und mit niedrigerem Checkpoint-Niveau erfolgen als ein Refresh des freigegebenen Texts.
- Ein Text-Refresh auf `approved`-nahen oder freigegebenen Ständen darf nicht still erfolgen.
- Wenn nur der Context aktualisiert wird, darf der Text bewusst vorerst unverändert bleiben.

Erwartete Wirkung:

- Drift wird nicht sofort erzwungen beseitigt.
- Aktualität kann zunächst auf der Context-Seite hergestellt werden.

### 10.3 Rebalance

`Rebalance` verschiebt, verdichtet oder konsolidiert Wissen zwischen Knoten im Graphen.

Leitregeln:

- `Rebalance` ist zunächst primär eine Operation auf Context-Ebene.
- Ziel von `Rebalance` ist Subsidiarität, nicht kosmetische Gleichverteilung.
- `Rebalance` darf lokales Wissen lokal belassen, wenn es nur dort fachlich gebraucht wird.
- `Rebalance` darf gemeinsames Stützwissen nach oben oder an geeignetere Wissensknoten verschieben.
- `Rebalance` soll zuerst vorschlagsbasiert und reviewfähig sein, bevor automatische Anwendung erwogen wird.
- Ein Rebalance von Context erzeugt nicht automatisch sofort einen neuen Text.

Erwartete Wirkung:

- Der Graph wird als Wissenshaushalt besser austariert.
- Texte bleiben stabiler als Context.

### 10.4 Verhältnis der drei Operationen

Die drei Operationen dürfen nicht verwechselt werden:

- `Generate` macht aus brauchbarem Context einen präsentierbaren Textstand.
- `Refresh` aktualisiert einen bestehenden Stand.
- `Rebalance` ordnet Wissen im Graph neu.

Leitregel:

- `Rebalance` optimiert zuerst das Wissenssystem.
- `Refresh` aktualisiert konkrete Artefaktstände.
- `Generate` erzeugt oder erneuert präsentierbare Textfassungen.

### 10.5 Vorläufige Checkpoint-Regeln

Für den ersten Zielstand gelten folgende Default-Regeln:

- Reine Context-Änderungen: eher `inform_only` oder `review_optional`
- Kontextuelle Rebalance-Vorschläge: mindestens `review_optional`
- Anwenden eines Text-Deltas auf aktive Arbeitsstände: eher `confirm_before_apply`
- Anwenden eines Text-Deltas auf freigegebene oder publikationsnahe Stände: eher `approve_before_publish` oder expliziter Override

Leitregel:

- Interne Wissensänderung braucht meist schwächere Kontrolle als normative Textänderung.

### 10.6 Vorläufige Lifecycle-Lesart

Für Text/Context besonders relevante Übergänge:

- `draft` → `context_ready`: genug Context vorhanden, um belastbare Generierung zu erlauben
- `context_ready` → `generated`: erster belastbarer Text wurde aus dem Context erzeugt
- `approved` → `needs_refresh`: Text, Context oder beide sind fachlich nicht mehr aktuell genug

Leitregel:

- `context_ready` ist ein eigenständiger Reifezustand und kein bloßes Vorstadium von Text.

---

## 11) Empfohlene nächste Schritte

Sinnvolle nächste Ausarbeitungsschritte sind:

1. Ein kleines normatives Zielbild für `Text` und `Context` formulieren.
2. Ein Set weicher Default-Context-Blöcke definieren, ohne Schema-Zwang.
3. Regeln für subsidiäre Context-Optimierung im Graphen formulieren.
4. Einen ersten minimalen Umsetzungsschritt festlegen, der neue Artefakte weniger text-first anlegt.

---

## 12) Kurzfazit

Der aktuelle Diskussionsstand verschiebt die Rolle von Context deutlich:

- Context ist nicht nur Zusatztext.
- Context ist die eigentliche interne Arbeits- und Wissensschicht.
- Text ist stärker das abgeleitete, präsentierbare Ergebnis.

Damit entsteht kein Modell aus zwei synchronen Textfeldern, sondern ein System mit bewusst entkoppelter Produktionsschicht (`Text`) und dynamischer Wissens-/Steuerungsschicht (`Context`).