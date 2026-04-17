# Konzept-Add: UX v2

Stand: 3. April 2026  
Status: Vorschlag / Anschlusskonzept

Verwandte Dokumente: `docs/konzept-ux.md`, `docs/konzept-claudify.md`, `docs/konzept-add-artefakttyp-editor.md`, `docs/sprints/SPRINT-CLAUDIFY-3.md`

---

## 1. Ziel

Dieses Dokument beschreibt eine zweite UX-Zielstufe fuer aiboard.

Sie baut auf dem bestehenden Workbench- und Claudify-Stand auf, ersetzt ihn aber nicht nur durch eine "noch Claude-aehnlichere" Oberflaeche. Ziel ist eine eigenstaendige, world-class Produktlogik fuer wissensintensive Projektarbeit mit AI.

UX v2 soll drei Dinge gleichzeitig leisten:

- eine einzige mentale Landkarte fuer Workspace, Projekte, Artefakte und Listen schaffen,
- Claudify-Prinzipien wie chat-first, preview-first und natuerlichsprachiges Authoring konsequent ueber das ganze Produkt ziehen,
- daraus eine Serie weiterer Claudify-Sprints ableiten, die aiboard als AI-native Arbeitsumgebung staerken statt nur bekannte Chat-Produkte nachzubauen.

---

## 2. Warum ein UX v2 noetig ist

Der aktuelle Stand hat mehrere starke Einzelteile:

- Graph-Workbench fuer operative Strukturarbeit,
- Projektkarten als schneller Projekt-Einstieg,
- Registry als workspace-weite Artefaktliste und Review-Flaeche,
- ArtifactOverlay als zentrale Detail- und Editierflaeche,
- Claudify-3 als klares Muster fuer natuerliches, kontrolliertes Authoring.

Das Problem liegt nicht primaer in einzelnen Komponenten, sondern in ihrer Gesamtgrammatik.

Heute wirken zentrale Flaechen teilweise wie parallele Modi statt wie unterschiedliche Linsen auf dieselbe Arbeitsrealitaet. Dadurch entstehen Inkonsistenzen bei:

- Navigation und Rueckwegen,
- Breadcrumb-Semantik,
- mentalem Modell von Workspace, Projekt und Artefakt,
- Taxonomie und Sprachfuehrung,
- Rollen von Cards, Graph und Registry,
- Uebergang von reiner Bedienung zu natuerlichem Authoring.

UX v2 ist deshalb kein Styling-Update. Es ist ein Architekturkonzept fuer Produktfuehrung, Interaktionslogik und Navigationssystem.

---

## 3. Produktthese

aiboard ist kein Chat mit ein paar Projektlisten daneben.

aiboard ist ein AI-native Project Operating System fuer Teams, in dem:

- Chat die Steuer- und Klaerungsoberflaeche ist,
- Projekte die stabile fachliche Einheit sind,
- Graphen die operative Struktur und Abhaengigkeiten sichtbar machen,
- Artefakte die eigentlichen Arbeitsobjekte sind,
- Listen, Reviews und Authoring-Workspaces spezialisierte Linsen auf dieselbe Datenrealitaet sind.

Die zentrale Differenz zu einer reinen Claude-Annäherung ist damit:

- nicht nur gute Konversation,
- sondern strukturierte, teamfaehige, governance-faehige Arbeit auf persistenten Projektobjekten.

Claude ist hier Referenz fuer gute AI-Interaktion, nicht Vorlage fuer die gesamte Produktidentitaet.

---

## 4. Leitprinzipien von UX v2

### 4.1 Ein Modell, mehrere Linsen

Es gibt genau eine kanonische Hierarchie:

- Workspace
- Project
- Artifact

Graph, Cards, Registry und Editor-Workspaces sind keine konkurrierenden Welten, sondern unterschiedliche Sichten auf diese Hierarchie.

### 4.2 Chat-first, aber nicht chat-only

Chat bleibt primaere Steueroberflaeche fuer Intention, Klaerung, AI-Aktionen und Review.

Der Rest des Produkts muss diese Konversation jedoch in sichtbare, steuerbare und teamfaehige Strukturen uebersetzen. Der Chat allein ist nicht die Anwendung, sondern der dirigierende Modus.

### 4.3 Preview-first statt Blackbox

Wesentliche AI-Aktionen sollen Vorschau, Herkunft, Auswirkungen und Reviewpunkte zeigen, bevor dauerhafte Produktlogik geaendert wird.

Dieses Prinzip aus Claudify-3 gilt nicht nur fuer Domainpack-Authoring, sondern fuer:

- Artefakt-Erzeugung,
- Registry-Aktionen,
- Projektkonfiguration,
- Workspace-Skills,
- Type- und Prozess-Authoring.

### 4.4 Natural language as translation layer

Natuerlichsprachige Eingaben sind Beschleuniger, nicht zweite Wahrheit.

Das Produkt darf beschreibbar, interviewbar und durch AI vorbereitbar sein. Bestaetigte Strukturen, Vertrage und Regeln bleiben aber explizit sichtbar, validierbar und versionierbar.

### 4.5 Progressive disclosure statt Kontrollverlust

Komplexe Steuerung ist erlaubt, aber nicht als erste Ebene.

Jede Hauptflaeche braucht:

- eine schnelle Default-Nutzung,
- eine sichtbare Experten-Erweiterung,
- stabile Rueckwege und Kontextsignale.

### 4.6 Navigation state as product contract

Navigation ist in UX v2 kein spaeteres Routing-Detail, sondern Teil des Produktvertrags.

Jede Hauptansicht muss aus einem expliziten, serialisierbaren Kontextmodell ableitbar sein.

Minimal gehoeren dazu:

- `workspace`
- `project` (optional — dort Pflicht wo die Arbeit projektgebunden ist)
- `lens`
- `selection`
- `origin`
- `return_to`

Ohne diesen Vertrag bleiben Kontextbalken, Breadcrumbs und Rueckwege inkonsistent.

### 4.7 Working context memory as first-class UX

UX v2 behandelt lokale Arbeitskontexte nicht als Komfortdetail, sondern als Kern der Produktfuehrung.

Das Produkt soll sich pro Linse merken koennen:

- aktive Filter und Gruppierungen,
- geoeffnete Artefakte oder Drafts,
- Scroll- und Fokuspositionen,
- offene Panels und Chat-Kontexte,
- zuletzt genutzte Ruecksprungpunkte.

Der Nutzer soll beim Wechsel der Linse nicht das Gefuehl haben, seine Arbeit neu zusammensetzen zu muessen.

### 4.8 Action grammar over feature sprawl

Neben der Hierarchie aus Workspace, Project und Artifact braucht UX v2 eine kleine, stabile Aktionsgrammatik.

Ziel ist, dass Chat, Buttons, Context Menus, Ergebnis-Karten und spaetere Command Palette dieselben Kernaktionen sprechen.

Typische Systemaktionen sind:

- create,
- review,
- refine,
- route,
- compare,
- approve,
- export.

Features sollen sich moeglichst in diese Grammatik einfuegen statt je Bereich eigene Verben und Bedienmuster zu erfinden.

### 4.9 English UI as default contract

Produktive UI-Copy bleibt konsistent englisch. Interne Slugs, deutsche Konzeptsprache oder gemischte Zwischenstaende sind kein Zielzustand.
Migration: Bestehende deutsche Strings in RegistryPanel (Tooltips, Gruppenkoepfe, Scope-Toggle) und anderen Komponenten werden systematisch in den CLAUDIFY-6-Sprint uebergefuehrt. Sie sind keine bewusste Entscheidung, sondern historische Rueckstaende, die explizit aufgeraeumt werden muessen. Bis zur Migration gilt: keine deutschen Strings in neu geschriebenem UI-Code.

Das ist nicht nur ein Stilprinzip, sondern ein Qualitaetsgate fuer Umsetzung, Review und QA.

### 4.10 Team intelligence over single-user chat

World-class fuer aiboard bedeutet nicht nur gute Einzelinteraktion, sondern Teamfaehigkeit:

- gemeinsame Workspace-Skills,
- rollenbasierte Reviews,
- sichtbare Ownership,
- persistente Projektinstruktionen,
- nachvollziehbare Diff- und Freigabeflows.

Dazu gehoert ein Awareness-Modell: Wer hat wann was an einem Artefakt oder Projekt geaendert? Welche Entscheidungen sind noch offen? Welche Reviews warten? Dieses "Team Pulse" wird nicht als separates Feature behandelt, sondern als durchgaengiges Signal direkt im Kontext der jeweiligen Flaeche — Projektkarte, Registry-Zeile, Artefakt-Header.

### 4.11 Accessibility

aiboard richtet sich an professionelle Knowledge-Worker — daher ist barrierefreie Bedienbarkeit kein nachtraegliches Guthabenprojekt, sondern Teil des Qualitaetsanspruchs.

Minimalzusagen:

- Alle interaktiven Elemente sind per Tastatur erreichbar.
- Fokusreihenfolge folgt der visuellen Logik der Seite.
- Farbkontraste genuegen WCAG 2.1 AA.
- Loader- und Leer-Zustaende haben semantisch korrekte ARIA-Beschriftungen.
- Screenreader-Tests sind Teil der Akzeptanzkriterien fuer neue Hauptflaechen.

Accessibility wird in den DoD-Kriterien aller CLAUDIFY-Sprints als Pflichtpruefpunkt aufgenommen.

---

## 5. Zielbild der Informationsarchitektur

### 5.1 Vier kanonische Arbeitsflaechen

UX v2 organisiert das Produkt in vier Hauptflaechen:

1. Workspace Home / Project Index  
   Projektkarten als Einstiegs- und Auswahlflaeche fuer Projekte.

2. Project Workbench  
   Graph + Chat + Detailarbeit innerhalb eines aktiven Projekts.

3. Artifact Registry  
   workspace-weite Operations-, Queue-, Review- und Uebersichtsflaeche.

4. Authoring Workspaces  
   breite, fokusstarke Editor-Workspaces fuer Typen, Skills, Regeln und groessere Konfiguration.

Diese vier Flaechen sind verschieden, aber nicht gleichrangig im mentalen Modell.

### 5.2 Hierarchie statt Moduschaos

Die gewuenschte Hierarchie lautet:

- Workspace Home ist Einstieg und Orientierung.
- Ein Projekt wird aktiviert.
- Innerhalb des Projekts ist die Workbench die operative Hauptflaeche.
- Registry ist eine alternative Arbeitslinse auf Artefakte im selben Workspace.
- Authoring Workspaces sind gezielte Deep-Work-Flaechen fuer Konfigurations- und Systemarbeit.

Die Frage fuer den Nutzer soll nie sein: "In welchem Modus bin ich gerade?"

Sondern immer:

"Wo in der Hierarchie arbeite ich gerade und durch welche Linse schaue ich?"

### 5.3 Informationsarchitektur als expliziter State-Contract

Das Zielbild wird nicht nur visuell, sondern auch technisch als gemeinsames State-Modell umgesetzt.

Jede Hauptflaeche soll denselben Grundzustand teilen:

- `workspace` als uebergeordneter Kontext,
- `project` als optionale aktive fachliche Einheit,
- `lens` als aktuelle Arbeitsansicht,
- `selection` als fokussiertes Artefakt, Gruppe oder Draft,
- `origin` als Herkunft des aktuellen Deep-Links oder Overlays,
- `return_to` als definierter Rueckkehrpunkt.

`workspace` und `lens` sind Pflichtbestandteile. `project` ist dort Pflicht, wo die Arbeit bewusst projektgebunden ist, bleibt aber fuer workspace-weite Linsen wie Registry optional.

Dieser Vertrag ist die Grundlage fuer Routing, Breadcrumbs, persistente Rueckkehrpunkte, Deep-Links und spaetere Command-Palette-Navigation.

---

## 6. Navigation, Breadcrumb und globaler Kontext

### 6.1 Globaler Kontextbalken

UX v2 fuehrt einen persistenten Kontextbalken ein, der oberhalb jeder Hauptflaeche sichtbar ist.

Er zeigt mindestens:

- Workspace
- Project, falls projektgebunden
- Lens
- Artifact oder Selection

Beispiel:

`Workspace / Hiring / Workbench / Interview Brief`

oder

`Workspace / Hiring / Registry / 12 filtered artifacts`

Der Nutzer sieht damit immer zugleich Ort und Perspektive.

### 6.2 Origin-aware Breadcrumb

Breadcrumbs im Overlay oder in Deep-Views duerfen nicht nur statische Rueckspruenge sein.

Sie muessen wissen:

- aus welcher Linse ein Artefakt geoeffnet wurde,
- auf welches Projekt sich die Detailansicht bezieht,
- welche Rueckkehr der Nutzer wahrscheinlich erwartet.

Regel:

- Oeffnen aus Project Cards oder Workbench -> Rueckweg in das aktive Projekt.
- Oeffnen aus Registry -> Rueckweg standardmaessig in die Registry-Linse mit erhaltenen Filtern.
- expliziter Wechsel in den Graph bleibt als eigene Aktion sichtbar.

### 6.3 Lens statt harter View-Spruenge

`projects`, `graph` und `registry` werden fachlich als Linsen behandelt.

Dadurch entstehen klare Wechsel:

- `Open project` = Auswahl eines Projekts und Eintritt in die Projektarbeit.
- `Open in registry` = gleiche Datenrealitaet, andere Arbeitslinse.
- `Open in graph` = Zoom-in in den operativen Projektkontext.

### 6.4 Persistente Rueckkehrpunkte

Die App soll je Linse lokale Arbeitskontexte merken:

- Registry-Filter,
- zuletzt aktive Registry-Gruppe,
- zuletzt aktives Artefakt im Projekt,
- letzte Scroll- oder Fokusposition,
- aktive Chat-/Detailkontexte.

World-class bedeutet hier: Kontext geht bei Navigationswechseln nicht dauernd verloren.

### 6.5 Expliziter Navigation Contract

Der Kontextbalken und die Breadcrumb-Logik duerfen nicht aus impliziten UI-Zustaenden rekonstruiert werden.

UX v2 benoetigt einen expliziten Navigation Contract, der mindestens folgende Fragen beantwortet:

- In welchem Workspace arbeite ich?
- Ist ein Project aktiv und wenn ja welches?
- Welche Lens ist geoeffnet?
- Was ist die aktuelle Selection?
- Woher komme ich?
- Wohin fuehrt ein Ruecksprung?

Dieser Contract soll serialisierbar, bookmark-faehig und testbar sein.

### 6.6 App Shell und Lens Screens

Die aktuelle App-Shell darf nicht dauerhaft die gesamte Produktgrammatik in einer monolithischen View-Orchestrierung tragen.

UX v2 zielt deshalb auf eine duennere globale Shell und klar getrennte Lens Screens:

- Workspace Home,
- Project Workbench,
- Registry,
- Authoring Workspace.

Die globale Shell verantwortet Navigation, globalen Kontext, Session-Rahmen und systemweite Aktionen.

Die Lens Screens verantworten ihre lokale Interaktion, nicht die gesamte Produktnavigation.

### 6.7 Command Palette als Intent Layer

Wenn aiboard ein Project Operating System sein soll, braucht es mittelfristig eine zentrale Intent-Schicht.

Die erste Stufe dieser Palette fokussiert Navigation und Rueckkehr in bestehende Kontexte.

Eine zweite Stufe erweitert dieselbe Palette um kontextabhaengige Kernaktionen, zum Beispiel:

- Projekt oeffnen,
- in Registry mit gespeicherter View springen,
- aktives Artefakt vergleichen,
- Draft validieren,
- letzte Arbeitsstelle wieder oeffnen.

---

## 7. Rollen der drei bestehenden Uebersichten

### 7.1 Project Cards

Die Projektkarten sind nicht nur eine schoene Startseite, sondern der kuratierte Einstieg in Projektarbeit.

Sie sollen zeigen:

- was die wichtigsten aktiven Projekte sind,
- welche Projekte Aufmerksamkeit benoetigen,
- welche Projekte leer, frueh, aktiv oder reich sind,
- welche Einstiegshandlung sinnvoll ist.

Projektkarten sind damit der Browsing- und Priorisierungs-Layer fuer Projekte.

Sie sind nicht der Ort fuer tiefe Multi-Dimensionalitaet. Alles, was dort wie umfassende Arbeitssteuerung aussieht, muss wirklich hinterlegt sein oder verschwinden.

Konsequenz:

- Ownership- und Sharing-Signale muessen echt sein oder vorerst nicht prominent auftauchen.
- Project Cards sollten eher Prioritaet, Status, naechste Schritte und Projektbriefing verdichten als nur Meta-Daten reproduzieren.

Kurzfristig gilt deshalb: Zielzustands-Signale ohne belastbare fachliche Grundlage werden reduziert oder visuell klar als spaeterer Ausbau behandelt.

### 7.2 Project Workbench

Die Workbench ist die operative Hauptflaeche innerhalb eines Projekts.

Sie kombiniert:

- Graph als Struktur- und Fokusraum,
- Chat als Steuer- und Klaerungsoberflaeche,
- Detailoverlay als Editier- und Review-Ort.

Im Zielbild ist die Workbench der Ort fuer:

- laufende Projektarbeit,
- Kontextwechsel zwischen Artefakten,
- AI-gestuetzte Bearbeitung,
- Review und Ausfuehrung in engem Projektkontext.

### 7.2.1 Klare Selection Semantics in der Workbench

Innerhalb der Workbench muss jederzeit klar sein, auf welcher Ebene der Nutzer gerade arbeitet.

Mindestens zu unterscheiden sind:

- Project-Kontext,
- Graph-Selektion,
- Artifact-Detail,
- Draft- oder Review-Zustand.

Viele spaetere UI-Probleme entstehen nicht aus fehlenden Features, sondern aus unklarer aktiver Ebene.

### 7.3 Registry

Die Registry ist nicht die "andere Liste", sondern das Operations Center fuer workspace-weite Arbeit.

Sie ist stark fuer:

- Review-Queues,
- persoenliche Zuweisungen,
- Delta-Sichten,
- gruppierte Uebersichten,
- bulk-orientierte Entscheidungen.

Damit ist die Registry keine Konkurrenz zur Projektansicht, sondern ein cross-project Arbeitsraum fuer Steuerung, Kontrolle und Review.

Das verlangt aber eine klarere UX-Schichtung:

- schnelle Standardansicht fuer 80 Prozent der Faelle,
- fortgeschrittene Filter und Gruppierungen als aufklappbare Expertenebene,
- gespeicherte Ansichten fuer wiederkehrende Aufgaben.

### 7.3.1 Zwei Stufen fuer die Registry

Die Registry sollte explizit als zweistufige Operationsoberflaeche gedacht werden:

- eine schnelle Queue- und Review-Defaultansicht fuer den taeglichen Gebrauch,
- eine Expertenebene fuer Gruppierung, Delta-Sichten, Bulk-Aktionen und komplexe Filter.

So bleibt die Registry leistungsstark, ohne fuer den Normalfall ueberladen zu wirken.

---

## 8. Claudify-3 als allgemeines Produktprinzip

Claudify-3 ist mehr als ein Sprint fuer den Artefakttyp-Editor. Es enthaelt die richtige Interaktionslogik fuer die naechste Produktphase.

### 8.1 Breite Workspaces statt schmale Modals

Komplexe Arbeit gehoert in breite, ruhige Arbeitsflaechen mit:

- Abschnittsnavigation,
- sticky Summary,
- Draft-Status,
- Diff und Validate,
- klaren Abschlussaktionen.

Das gilt fuer:

- Domainpack-Authoring,
- Workspace-Skills,
- Regel- und Governance-Authoring,
- groessere Projektkonfiguration,
- spaetere Review- und Freigabeflaechen.

### 8.2 Drei Autorenmodi als Systemmuster

Die Modi aus Claudify-3 werden als wiederverwendbares UX-Muster betrachtet:

- `Describe It`
- `Guided Interview`
- `Expert Edit`

Dieses Muster soll langfristig nicht nur fuer Type-Authoring gelten, sondern auch fuer:

- Projektbriefings,
- Workspace-Skills,
- Regeldefinitionen,
- groessere Prozess- und Assistenzkonfiguration.

### 8.3 Draft provenance, validate, diff

Jede AI-gestuetzte Strukturveraenderung braucht sichtbare Herkunft und Reviewbarkeit.

Minimalmodell:

- Woher kommt der Vorschlag?
- Was ist Annahme, Unsicherheit, Rueckfrage?
- Was aendert sich konkret?
- Was wird erst nach Bestaetigung produktiv?

### 8.4 Wirkungsvorschau statt Feldsammlung

Die UI soll nicht nur erlauben, etwas einzutragen, sondern zeigen, was das Produkt dadurch spaeter tut.

Beispiele:

- Welche Fragen stellt Ask Me danach?
- Welche Actions erscheinen im Artefakt-Kontext?
- Welche Skills oder Regeln greifen?
- Wie aendert sich die Registry- oder Review-Logik?

Das ist ein Kernprinzip von world-class AI-Produkten: nicht nur Eingabe, sondern verstehbare Wirkung.

### 8.5 Outcome Surfaces als fruehes Querschnittsmuster

Strukturierte Ergebnisflaechen sind kein spaeteres Feintuning, sondern sollen frueh als wiederverwendbares Muster entstehen.

AI-Antworten mit operativer Wirkung sollen moeglichst ein konsistentes Ergebnisformat nutzen:

- kurze Zusammenfassung,
- konkrete Aenderung oder Empfehlung,
- Herkunft und Annahmen,
- naechste sinnvolle Aktion,
- optionaler Diff-, Preview- oder Review-Einstieg.

Dadurch werden Chat, Registry, Workbench und Authoring Workspaces lesbarer und konsistenter.

### 8.6 Motion und Layout als Navigationshilfe

UX v2 ist nicht nur Informationsarchitektur, sondern auch raeumliche Orientierung.

Layoutwechsel, Panel-Oeffnungen und Linsenwechsel sollen durch ein kleines, konsistentes Motion-System begleitet werden.

Ziel ist nicht dekorative Animation, sondern bessere Orientierung bei:

- Wechsel zwischen Linsen,
- Oeffnen und Schliessen von Detailflaechen,
- Uebergang zwischen Chat, Review und Artefaktarbeit.

---

## 9. Was UX v2 bewusst nicht ist

UX v2 ist kein reines Claude-Remake.

Folgende Produktstaerken muessen bewusst ausgebaut statt nivelliert werden:

- Graph-gestuetzte Projektstruktur,
- Artefakt-Lifecycle und Freigabelogik,
- Registry als teamfaehige Operationssicht,
- Domainpack- und Skill-basierte Produktsteuerung,
- rollen- und governance-faehige Zusammenarbeit.

Claude ist stark in:

- Reibungsarmut,
- Klarheit,
- natuerlicher AI-Interaktion,
- visueller Ruhe.

aiboard muss diese Staerken uebernehmen, aber mit zusaetzlicher Tiefe in Struktur, Teamarbeit, Review und Runtime-Governance.

---

## 10. Zielbild fuer weitere Claudify-Sprints

Dieses Konzept soll explizit in weitere Claudify-Sprints fuehren.

Die naechsten Sprints sollten nicht als loses Feature-Buendel geschnitten werden, sondern als zusammenhaengende UX-v2-Welle.

### 10.1 CLAUDIFY-4 - Workspace Navigation and Context Model

Ziel:

- globale Navigationsgrammatik festziehen,
- Kontextbalken und origin-aware Breadcrumb einfuehren,
- Linsen-Modell fuer Projects, Workbench und Registry definieren.

Typische Themen:

- globaler Kontextbalken,
- Breadcrumb-Logik mit Herkunftskontext,
- Rueckkehr in Registry mit erhaltenem Filterzustand,
- expliziter Navigation Contract fuer Workspace, Project, Lens, Selection, Origin und Return,
- Entkopplung von globaler App Shell und Lens Screens,
- erste Command-Palette-Navigation fuer Kernziele,
- saubere Begriffe fuer Workspace, Project, Lens und Artifact.

### 10.2 CLAUDIFY-5 - Project Hub and Project Cards

Ziel:

- Projektkarten von einer Browse-Flaeche zu einem echten Project Hub weiterentwickeln.

Typische Themen:

- Attention- und Activity-Signale auf Projektebene,
- echte Ownership-/Sharing-Semantik,
- naechste sinnvolle Aktionen je Projekt,
- bessere Verknuepfung von Project Briefing, Files, Skills und Status.
- klare Abgrenzung zwischen kurzfristig realen Signalen und spaeteren Zielzustands-Signalen.

### 10.3 CLAUDIFY-6 - Registry as Operations Center

Ziel:

- Registry in eine klar gestufte Operationsoberflaeche fuer persoenliche und teamweite Arbeit ueberfuehren.

Typische Themen:

- Basic versus Advanced Controls,
- gespeicherte Ansichten,
- persoenliche Queues und Review-Flows,
- bessere Verstaendlichkeit von Delta-, Due- und Grouping-Modellen,
- robustere Bruecken zwischen Registry und Graph.
- zweistufige Registry aus Default-Queue und Expertenebene.

### 10.4 CLAUDIFY-7 - AI-native Authoring Workspaces

Ziel:

- Claudify-3-Prinzipien generalisieren.

Typische Themen:

- Type-Editor Workspace finalisieren,
- Workspace Skills als natuerlicher Authoring-Workspace,
- Regel- und Governance-Authoring mit `Describe It / Guided Interview / Expert Edit`,
- wiederverwendbare Draft-, Validate- und Diff-Komponenten.

### 10.5 CLAUDIFY-8 - Outcome Surfaces and Structured Results

Ziel:

- Ergebnisse, Zusammenfassungen und Review-Ausgaben konsequent strukturieren.

Typische Themen:

- Ergebnis-Karten im Chat,
- kompakte Summary-first Result Surfaces,
- Quellen- und Wirkungsdarstellung,
- durchgaengige Verbindung von Chat-Antwort, Artefaktstatus und naechster Aktion.
- Vereinheitlichung ueber Workbench, Registry und Authoring Workspaces statt nur in Chat-Antworten.

### 10.6 CLAUDIFY-9 - Team Memory, Skills and Governance

Ziel:

- Team-intelligence als Produktkern sichtbar machen.

Typische Themen:

- Workspace Skills,
- Team-Standards und Output-Vorgaben,
- Governance- und Review-Hinweise in der Arbeit selbst,
- abgestufte Verantwortlichkeiten zwischen AI, Bearbeiter und Reviewer.

---

## 11. Prioritaetslogik fuer die Umsetzung

Nicht alles sollte parallel begonnen werden.

Empfohlene Reihenfolge:

1. Navigation und Kontextmodell zuerst.  
   Ohne gemeinsame Grammatik werden spaetere UX-Verbesserungen inkonsistent.

2. Danach Project Hub und Registry.  
   Damit die drei Hauptlinsen dieselbe Produktlogik sprechen.

3. Danach Claudify-3-Patterns und strukturierte Ergebnisflaechen zusammen ziehen.  
   Authoring-Workspaces und Outcome Surfaces sollen moeglichst dieselbe Review- und Ergebnisgrammatik nutzen.

4. Danach Team-Memory und Governance tiefer ziehen.  
   Nicht als Anhang, sondern als sichtbar integrierter Arbeitsmodus.

5. English UI und Motion-System als durchgaengige Qualitaetsgates behandeln.  
   Diese Themen werden nicht als eigener Schluss-Sprint angehaengt, sondern in allen UX-v2-Sprints mitgezogen.

### 11.1 Sprint-Abhaengigkeiten

Die sechs Sprints sind nicht gleichrangig startbar. Folgende Blockierstruktur gilt:

```
CLAUDIFY-3 (in Bearbeitung)
    │
    └─► CLAUDIFY-4 (Navigation & Context Model)  ← Voraussetzung fuer alle weiteren
            │
            ├─► CLAUDIFY-5 (Project Hub)        ─┐
            │                                     ├─ parallel moeglich
            └─► CLAUDIFY-6 (Registry Ops Center) ─┘
                    │
                    └─► CLAUDIFY-7 (AI-native Authoring)  ←── auch CLAUDIFY-3 Voraussetzung
                            │
                            ├─► CLAUDIFY-8 (Outcome Surfaces)  ─┐
                            │                                     ├─ parallel moeglich
                            └─► CLAUDIFY-9 (Team Memory)        ─┘
```

CLAUDIFY-4 ist der einzige harte Gate fuer alles weitere. CLAUDIFY-5 und CLAUDIFY-6 koennen nach Abschluss von CLAUDIFY-4 parallel laufen. CLAUDIFY-7 setzt sowohl CLAUDIFY-3 (Type-Editor-Pattern) als auch CLAUDIFY-4 (Navigation Contract) voraus. CLAUDIFY-8 und CLAUDIFY-9 koennen danach parallel gestartet werden.

Accessibility (§4.9) und English UI (§4.6) sind keine eigenen Sprints, sondern Pflichtpruefpunkte in jedem Sprint ab CLAUDIFY-4.

---

## 12. Entscheidungslog

- DL-UXV2-1 - UX v2 wird als eigenes Anschlusskonzept gefuehrt und nicht nur als Fortschreibung von `docs/konzept-ux.md`, weil das Thema Produktarchitektur und nicht nur UI-Feinschliff ist.
- DL-UXV2-2 - Claudify bleibt Inspirations- und Sprint-Dach, wird aber explizit von "Claude nachbauen" zu "AI-native Arbeitsprodukt bauen" erweitert.
- DL-UXV2-3 - Die Prinzipien aus Claudify-3 gelten als wiederverwendbares UX-Muster fuer weitere Authoring- und Konfigurationsflaechen.
- DL-UXV2-4 - Project Cards, Workbench und Registry werden fachlich als Linsen auf eine gemeinsame Hierarchie behandelt, nicht als konkurrierende Modi.
- DL-UXV2-5 - Navigation und Kontextmodell sind Voraussetzung fuer weitere grosse UX-Sprints.
- DL-UXV2-6 - Kontextbalken, Breadcrumbs und Rueckkehrpunkte bauen auf einem expliziten Navigation Contract statt auf impliziter View-Logik.
- DL-UXV2-7 - Die globale App Shell wird langfristig verschlankt; Hauptinteraktionen wandern in klar getrennte Lens Screens.
- DL-UXV2-8 - Registry wird als zweistufige Operationsoberflaeche aus Default-Queue und Expertenebene gedacht.
- DL-UXV2-9 - Strukturierte Outcome Surfaces werden frueh als querschnittliches Muster ueber Chat, Registry und Authoring eingefuehrt.
- DL-UXV2-10 - English UI und konsistente Motion gelten als Umsetzungs- und Review-Gates, nicht nur als Stilpraeferenz.
- DL-UXV2-11 - `workspace` und `lens` sind im Navigation Contract verpflichtend; `project` ist fuer projektgebundene Linsen Pflicht, fuer workspace-weite Linsen optional.
- DL-UXV2-12 - Die Trennung zwischen globaler App Shell und Lens Screens erfolgt inkrementell: zuerst ueber interne Screen-Module, spaeter selektiv ueber staerkere Routing- und Deep-Link-Strukturen.
- DL-UXV2-13 - Die erste Command-Palette-Welle priorisiert Navigation und Rueckkehr in Kontexte; Aktionsbefehle folgen als zweite Ausbaustufe.
- DL-UXV2-14 - Die Registry wird in der ersten UX-v2-Welle primaer als persoenliche Queue optimiert, behaelt teamweite Operationsfaelle aber als Expertenebene im Modell.

---

## 13. Festgelegte Richtung fuer die Umsetzung

Fuer die naechste UX-v2-Welle gelten folgende Festlegungen:

- Der Navigation Contract behandelt `workspace` und `lens` als verpflichtend; `project` ist optional, solange die aktive Linse bewusst workspace-weit arbeitet.
- Die Entkopplung von globaler Shell und Lens Screens startet ohne Big-Bang-Relaunch: zuerst fachlich und modular innerhalb der bestehenden App, spaeter bei stabilem Contract ueber staerkere Routing-Strukturen.
- Die erste Command Palette konzentriert sich auf Navigation, Kontextwechsel und Rueckkehrpunkte. Compare-, Validate- und Approve-Aktionen werden als zweite Stufe eingefuehrt.
- Project Cards zeigen kurzfristig nur Signale, die fachlich real hinterlegt sind. Scheinbare Ownership- oder Sharing-Semantik wird bis zur echten Modellbasis reduziert.
- Die Registry wird zuerst auf persoenliche Queue- und Review-Faelle optimiert. Teamweite Operationsfaelle bleiben von Anfang an modelliert, aber in der ersten Welle nicht die dominante Default-Erfahrung.

Diese Richtung priorisiert Produktklarheit und Einfuehrbarkeit vor einem grossen Architekturbruch.

---

## 14. Konsequenz fuer die naechste Planung

Aus diesem Dokument sollen konkrete Folgeartefakte entstehen:

- ein Sprint fuer Navigation und Kontextmodell,
- ein Sprint fuer den Project Hub,
- ein Sprint fuer die Registry als Operations Center,
- eine Claudify-Fortsetzung fuer wiederverwendbare AI-native Authoring-Workspaces.

Die zentrale Produktfrage fuer alle Folge-Sprints lautet deshalb nicht mehr:

"Wie machen wir das noch etwas Claude-aehnlicher?"

Sondern:

"Wie fuehren wir Nutzer durch projektbasierte, teamfaehige AI-Arbeit so klar, ruhig und wirksam, dass Chat, Struktur, Review und Governance wie ein einziges Produkt wirken?"

---

## 15. Glossar

| Begriff | Definition |
|---|---|
| **Lens** | Eine Arbeitslinse ist eine alternative Sicht auf dieselbe Daten- und Projekthierarchie ohne eigene Daten-Wahrheit. Project Cards, Workbench, Registry und Authoring Workspaces sind Linsen, keine konkurrierenden Modi. |
| **Workspace** | Oberste organisatorische Einheit. Enthaelt Projekte, gemeinsame Skills, Rollen und Registry-Eintraege. |
| **Project** | Fachliche Einheit unterhalb des Workspace. Besitzt einen eigenen Graph, Artefakte, Chat-Kontext und Instruktionen. |
| **Artifact** | Ein persistentes Arbeitsobjekt innerhalb eines Projekts. Traegt Typ, Inhalt, Lifecycle-Status und kann reviewt, freigegeben und referenziert werden. |
| **Authoring Workspace** | Breite, fokusstarke Editor-Flaeche fuer komplexe Konfigurations- und Systemarbeit. Im Gegensatz zu Modals bleiben Kontext, Navigation und Vorschau dauerhaft sichtbar. |
| **Navigation Contract** | Explizites Modell der Navigationszustaende: `workspace`, `lens`, `project` (optional), `selection` (optional), `origin`, `returnTarget`. Muss serialisierbar und testbar sein. |
| **Workspace Skills** | Konfigurierbare AI-Assistenzregeln auf Workspace-Ebene. Steuern, wie AI-Aktionen innerhalb eines Workspace kontextualisiert und eingeschraenkt werden. |
| **panelMode** | Interner App-Zustand fuer die Darstellung des Detailpanels (`"drawer"`). Seit CLAUDIFY-5 fixiert auf `"drawer"`; wird in UX v2 durch den Navigation Contract ersetzt. |
| **origin-aware Breadcrumb** | Ein Breadcrumb, der den tatsaechlichen Navigationspfad zum aktuellen Artefakt kennt und den Rueckweg entsprechend anpasst — statt immer in denselben Zielzustand zu springen. |
| **Team Pulse** | Querschnittliches Awareness-Signal, das anzeigt wer wann was an einem Artefakt oder Projekt geaendert hat. Wird direkt in Projektkarten, Registry-Zeilen und Artefakt-Headern eingebettet. |
| **Draft provenance** | Metadaten eines AI-generierten Entwurfs: Herkunft, Annahmen, Unsicherheiten, betroffene Felder und erforderliche Reviewpunkte. |
| **Outcome Surface** | Strukturiertes Ergebnisformat fuer AI-Antworten mit operativer Wirkung: Zusammenfassung, Empfehlung, Herkunft, naechste Aktion, optionaler Diff-Einstieg. |