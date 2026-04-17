# Konzept-Add: Graph Collaboration

Stand: 16. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-sharing.md`, `docs/konzept-ux.md`, `docs/konzept-add-human-checkpoints.md`, `docs/konzept-add-graph-readability.md`, `docs/usecases.md`, `docs/konzept.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt den Featurebereich **Zusammenarbeit an einem Graphen** in AIBoard.

Es beantwortet vier Fragen:

1. Welche Collaboration-Funktionen für Graphen sind bereits konzipiert oder implementiert?
2. Welche Best-Practice-Mechaniken sind im Markt sichtbar, mit Fokus auf Miro?
3. Welche Lücken bestehen zwischen heutigem AIBoard-Stand und einem starken Collaboration-Produkt?
4. Welche sinnvollen Erweiterungen sollten als nächstes konzeptioniert werden, ohne AIBoard in ein generisches Whiteboard zu verwandeln?

Dieses Dokument bleibt bewusst auf **Konzeptniveau**. Es definiert noch keine finale Persistenz, keine API-Contracts und keine finale UI.

---

## 2. Leitgedanke

AIBoard ist kein generisches Whiteboard.

Die Collaboration muss deshalb nicht primär freie Pixel-Kooperation optimieren, sondern die gemeinsame Arbeit an:

1. **semantischen Knoten und Kanten**,
2. **Artefaktinhalten und Zuständen**,
3. **Entscheidungs- und Review-Prozessen**,
4. **nachvollziehbaren Änderungen im Wissensgraphen**.

Leitregel:

> Gute Graph-Collaboration kombiniert Live-Zusammenarbeit, asynchrone Review und Governance, ohne die semantische Struktur des Graphen zu verwässern.

Zusatzregel für geringe kognitive Last:

> Kommentare sind keine eigene Produktwelt neben Feedback, sondern die leichteste Form von Feedback. AIBoard sollte deshalb ein einheitliches Feedback-Modell nutzen und nur kontextabhängig mehr Tiefe zeigen.

---

## 3. Bestandsaufnahme: Was heute bereits da ist

Die heutige Lage ist nicht „keine Collaboration“, sondern eine **unvollständige Collaboration-Basis**.

Es gibt bereits tragfähige Bausteine in fünf Bereichen:

1. Teilen und Einladen
2. Live-Aktualität des Graphen
3. Konflikt- und Lock-Schutz
4. Gemeinsame Navigation und Adressierbarkeit
5. Gemeinsame Review- und Governance-Grundlagen

### 3.1 Bereits implementierte oder belastbar verdrahtete Bausteine

| Bereich | Heutiger Stand | Einschätzung |
|---|---|---|
| Stabile Deep Links | Graphen und Artefakte haben `public_id`; URL-Schema `/g/{graph}` und `/g/{graph}/a/{artifact}` ist umgesetzt | Gute Basis für kollaborative Referenzierbarkeit |
| Read-only Sharing | Share-Tokens für Artefakt oder Graph mit Scope und Ablaufdatum sind konzipiert und umgesetzt | Gut für externes Lesen, nicht für Co-Editing |
| Workspace-Invite | Workspace-scoped Gast-Einladungen mit Rollen, Ablaufdatum und Team-Link-Option sind umgesetzt | Gute Basis für kollaborative Teilnahme |
| Rollenmodell | Workspace-Rollen und Capability-Prüfungen existieren | Solide Governance-Basis |
| Live-Graph-Aktualität | Polling ist Default, WebSocket-Realtime ist opt-in vorhanden | Realtime-Basis vorhanden, aber noch ohne Awareness-Layer |
| Soft Locks | Artefakte können gelockt und entlockt werden; Staleness wird mitgegeben | Gute Grundlage gegen unbeabsichtigte Überschreibung |
| Konfliktbehandlung | `merge_conflict_lww` und `stale_since_lock` sind im Write-Pfad vorhanden | Technischer Schutz vorhanden, UX-seitig noch roh |
| Undo/Redo + Trace | Änderungen sind als Trace/Undo-Modell konzipiert und in zentralen Flows vorhanden | Wichtiger Kollaborationsanker für Nachvollziehbarkeit |
| Multi-Graph-Navigation | Multi-Graph-View, Fokusgraph, Fokusartefakt, Graph-Suche und Deep-Link-Navigation sind vorgesehen bzw. vorhanden | Hilft bei geteilter Orientierung |
| Share-/Invite-UI | Read-only Share-View, Share-Popover, Accept-Invite-Seite und Invite-Management existieren | Kollaborationseintritt ist bereits produktnah |

### 3.2 Bereits konzipierte, aber nur teilweise produktisierte Collaboration-Ideen

| Bereich | Konzeptioneller Stand | Einschätzung |
|---|---|---|
| Realtime als Produktfeature | In `konzept-ux.md` klar beschrieben: Polling als MVP, WebSocket als Option | Konzeption sauber, Erlebnis noch minimal |
| Konfliktstrategie | Last-Write-Wins auf Feld-Ebene mit Konflikthinweisen und Trace-Events ist festgelegt | Technisch brauchbar, menschlich noch schwach vermittelt |
| Workspace-Kollaboration | `konzept-sharing.md` definiert Workspace-scoped Kollaboration über Invites klar | Gute Eintritts- und Rollengrundlage |
| Human-in-the-loop | Checkpoints, Freigaben und Override-Semantik sind produktweit konzipiert | Für kollaborative Moderation wertvoll |
| Approved vs. confirmed | Persistenz und fachliche Freigabe sind getrennt modelliert | Wichtig für Zusammenarbeit mit Governance |

### 3.3 Was heute auffällig fehlt

Im Bestand nicht sichtbar oder nicht belastbar gefunden wurden insbesondere:

1. **Live-Presence** anderer Nutzer im Graphen
2. **Cursors, Viewports oder Follow-Me**
3. **graphweite, objektgebundene Feedback-Diskussionen** an Node, Edge oder Artefakt
4. **Mentions und Benachrichtigungen**
5. **Sitzungsmoderation** für Workshops im Graphen
6. **Asynchrone Change-Ansicht** im Sinne von „Was ist seit meinem letzten Besuch passiert?“
7. **Gemeinsame Aufgaben- und Verantwortlichkeitsmechanik** direkt am Graph-Objekt
8. **Feingranulare Co-Editing-Semantik** unterhalb des groben Artefakt-Locks
9. **Präsentations- oder Reveal-Modi** für geführte Kollaboration im Graphen
10. **Abonnieren/Folgen** von Teilgraphen, Knoten oder Review-Streams

### 3.4 Bewertung des Ist-Zustands

Der heutige Stand ist am ehesten:

1. **stark bei Sharing und Zugang**,
2. **brauchbar bei Live-Aktualität**,
3. **solide bei Governance und Konfliktschutz**,
4. **schwach bei eigentlicher Team-Interaktion auf dem Canvas**.

Kurzform:

> AIBoard kann heute Inhalte und Zugänge teilen, aber noch nicht gut sichtbar machen, wie mehrere Menschen gleichzeitig sinnvoll an demselben Graphen arbeiten.

---

## 4. Best Practice Features mit Fokus auf Miro

Miro ist als Referenz weniger wegen einzelner Whiteboard-Widgets stark, sondern weil es **synchrones Arbeiten, asynchrone Nachverfolgung und Moderation** in einem kohärenten Erlebnis verbindet.

Für AIBoard sind vor allem die folgenden Miro-Muster relevant.

### 4.1 Synchronous Awareness

Miro ist stark darin, dass Nutzer jederzeit spüren:

1. **Wer ist gerade da?**
2. **Wer arbeitet wo?**
3. **Worauf soll ich jetzt schauen?**

Typische Miro-Mechaniken:

1. Live-Cursors und Live-Selektion
2. Präsenz anderer Nutzer auf dem Board
3. „Follow“ bzw. gemeinsame Blickführung
4. sofort sichtbare Board-Veränderungen ohne manuelles Refresh

Best Practice für AIBoard:

> Realtime allein reicht nicht. Kollaboration wird erst dann sozial lesbar, wenn Präsenz, Fokus und Aktivität sichtbar werden.

### 4.2 Asynchronous Collaboration

Miro unterstützt nicht nur das gemeinsame Arbeiten im selben Moment, sondern auch das **spätere Wieder-Aufschließen**.

Besonders relevant ist das Muster von **Catch up**:

1. visuelle Hervorhebung neuer Änderungen
2. Kurz-Zusammenfassung, was sich geändert hat
3. schrittweises Durchgehen der Änderungen
4. Sprung zu betroffenen Bereichen

Best Practice für AIBoard:

> In einem Graphen mit wachsender Struktur ist asynchrone Aufholbarkeit fast wichtiger als reine Live-Realtime.

### 4.3 Objektgebundenes Feedback statt globalem Chat-Overload

Miro setzt stark auf objektnahe Interaktion.

Für AIBoard übertragbar sind vor allem:

1. leichtes Feedback direkt am Objekt statt nur im globalen Chat
2. sichtbare Diskussionsorte am relevanten Kontext
3. klare Trennung zwischen Bearbeitung und Diskussion

Best Practice für AIBoard:

> Collaboration im Graph braucht ortsgebundenes Feedback, nicht mehrere konkurrierende Kommunikationskanäle.

### 4.4 Struktur für Workshops: Frames, Reveal, Präsentation

Miro nutzt **Frames** nicht nur als Container, sondern als Moderations- und Präsentationswerkzeug.

Relevant sind hier:

1. Frame-basierte Gliederung großer Boards
2. Präsentationsmodus über definierte Bereiche
3. Hide/Reveal von Frames für Workshop-Steuerung
4. Deep Links auf einen konkreten Frame
5. Reorder von Frames als narrative Ordnung

Für AIBoard heißt das nicht, Frames 1:1 zu kopieren.

Die übertragbare Best Practice lautet:

> Große kollaborative Räume brauchen moderierbare Teilansichten und eine erzählbare Abfolge, nicht nur eine unendliche Fläche.

### 4.5 Schutz und Stabilität: Locking

Miro bietet nicht nur Locking, sondern auch **Protected Lock**.

Wichtige Muster:

1. Sperren einzelner Objekte gegen versehentliches Verschieben oder Editieren
2. besondere Schutzstufe für wichtige Inhalte
3. klare Sichtbarkeit für andere Kollaboratoren
4. Bulk-Unlock für Moderationssituationen

Best Practice für AIBoard:

> Locking ist nicht nur technische Konkurrenzkontrolle, sondern auch Moderations- und Stabilitätswerkzeug.

### 4.6 Aufgabennahe Objekte: Cards

Miro-Cards kombinieren Struktur mit Arbeitsmetadaten.

Relevante Muster:

1. Verantwortliche pro Objekt
2. Status pro Objekt
3. Tags und Termine
4. Bulk-Edit für viele Objekte
5. strukturierte Detailansicht pro Objekt

Best Practice für AIBoard:

> Kollaboration wird produktiver, wenn Graph-Objekte nicht nur semantische Einheiten, sondern auch arbeitsfähige Einheiten mit Zuständigkeit und Status sind.

### 4.7 Moderations- und Facilitation-Werkzeuge

Miro ist in Workshops stark, weil es Zusammenarbeit aktiv steuert.

Dazu gehören typischerweise:

1. Timer
2. Voting
3. geführte Präsentation
4. moderierte Reveal-Mechanik
5. gemeinsame Fokusführung

Für AIBoard ist davon nicht alles gleich wichtig.

Aber die Best Practice ist klar:

> Gute Collaboration im Team ist nicht nur Co-Editing, sondern auch Moderation, Entscheidungsfindung und gemeinsame Taktung.

### 4.8 Accessibility und Geschwindigkeit

Miro investiert sichtbar in:

1. Hotkeys für Kernaktionen
2. schnelle Navigation
3. Multi-Select und Bulk-Aktionen
4. direkte Deep Links
5. Export- und Präsentationspfade

Best Practice für AIBoard:

> Teamarbeit auf großen Graphen braucht nicht nur mehr Funktionen, sondern schnelle, tastaturfähige und bulk-taugliche Bedienung.

---

## 5. Vergleichstabelle: Was ist da, was fehlt noch?

| Feature-Cluster | AIBoard heute | Status | Fehlt gegenüber starkem Collaboration-Produkt |
|---|---|---|---|
| Deep Links auf Graph/Artefakt | Vorhanden | stark | Links auf Teilgraph, Fokuszustand, gespeicherte Ansicht |
| Read-only Teilen | Vorhanden | stark | Kommentierbares Teilen, Review-Link, kollaborativer Arbeitslink |
| Invite in Workspace | Vorhanden | stark | klarere Kollaborationsrollen für Moderator, Reviewer, Gasteditor |
| Rollen und Capabilities | Vorhanden | stark | feinere, graphbezogene Collaboration-Rollen |
| Realtime-Update | Polling + optional WebSocket | mittel | Presence, Cursor, Selection, Viewport-Sync |
| Konflikterkennung | LWW + Lock-Staleness | mittel | explizite Konfliktauflösung und humane Merge-UX |
| Soft Locks | Artefakt-Lock vorhanden | mittel | Protected Lock, Teilgraph-Lock, Block-Lock, Moderations-Lock |
| Undo/Trace | Vorhanden | stark | kollaborative Change-Zusammenfassung und Replay |
| Objektgebundenes Feedback | Artefakt-Feedback ist vorhanden, aber nur als Review-/Apply-Mechanik | mittel | leichte Kommentaransicht, Node-/Edge-Anker, Resolution, Mentions |
| Mentions/Benachrichtigungen | Nicht sichtbar | fehlt | personengebundene Follow-ups und Review-Signale |
| Live-Presence | Nicht sichtbar | fehlt | aktive Nutzer, aktive Bereiche, Anwesenheits-Semantik |
| Follow-Me | Nicht sichtbar | fehlt | gemeinsamer Fokus auf Teilgraph oder Moderator-Ansicht |
| Workshop-Steuerung | Nicht sichtbar | fehlt | Session-Modus, Timer, Reveal, Voting, Presenter-Modus |
| Change Catch-up | Nicht sichtbar | fehlt | „Seit deinem letzten Besuch“-Zusammenfassung mit Sprüngen |
| Aufgaben-Graph | Nur indirekt über Artefaktzustände | schwach | Assignee, Due-Date, Status, Review-Zuweisung pro Knoten |
| Teilansichten | Fokusgraph und Suche vorhanden | mittel | gespeicherte Views, Szenen, Subgraph-Präsentation |
| Asynchrone Review | Approval/Human Checkpoints vorhanden | mittel | sichtbare Review-Queue direkt aus Graph-Änderungen |

### 5.1 Kerngap in einem Satz

Die größte Lücke ist nicht Realtime als Infrastruktur, sondern das Fehlen einer **sichtbaren sozialen Arbeitsebene** über dem Graphen.

---

## 6. Konzept für sinnvolle Erweiterungen

Die Erweiterung sollte in sechs logisch getrennten Schichten gedacht werden.

### 6.1 Schicht A: Presence & Awareness

Diese Schicht beantwortet die Frage: **Wer arbeitet gerade wo?**

#### Ziel

Den Graphen als gemeinsamen Arbeitsraum erfahrbar machen, ohne ihn mit visueller Hektik zu überladen.

#### Sinnvolle Funktionen

1. Präsenzleiste der aktiven Nutzer im Workspace/Graph
2. farbige Nutzer-Presence auf Knotenebene
3. Anzeige des aktuell fokussierten Knotens oder Teilgraphen je Nutzer
4. `Follow user` bzw. „aufschalten“ auf die aktuelle Ansicht eines aktiven Nutzers
5. optionale Live-Cursors nur im engen Kollaborationsmodus
6. ruhige Viewport- oder Fokus-Indikatoren statt permanenter Cursor-Flut
7. sichtbarer Status `online`, `aktiv im Graph`, `aktiv am Artefakt`
8. pro Objekt eine kompakte Aktivitätsspur: wer arbeitet gerade daran, wer hat zuletzt daran gearbeitet

#### AIBoard-spezifische Ausprägung

Statt freier Pixel-Cursor sollte AIBoard primär zeigen:

1. wer welchen Knoten offen hat,
2. wer welchen Artefakt-Body bearbeitet,
3. wer gerade einen Teilgraphen moderiert oder reviewed,
4. auf wessen Sicht ich mich gerade aufgeschaltet habe,
5. wer zuletzt an diesem Objekt gearbeitet hat.

Leitregel:

> In einem semantischen Graphen ist Objekt-Presence wichtiger als rohe Maus-Presence.

UX-Leitregel:

> „Aufschalten“ darf keine hektische Fernsteuerung sein, sondern ein ruhiger Viewport-Follow mit klarer Exit-Möglichkeit.

### 6.2 Schicht B: Feedback, Diskutieren, Erwähnen

Diese Schicht beantwortet die Frage: **Wie sprechen wir im Kontext des Graphen miteinander?**

#### Ziel

Diskussion aus dem globalen Chat heraus näher an den relevanten Knoten, Kanten und Artefakten bringen, ohne ein zweites separates Kommentarsystem aufzubauen.

#### Grundprinzip

AIBoard sollte **ein einziges objektgebundenes Feedback-Modell** haben.

Kommentare sind darin die niedrigschwelligste Form:

1. **Kommentar** = kurze Rückfrage, Hinweis, Beobachtung
2. **Vorschlag** = Feedback mit möglicher Übernahme in Inhalt oder Struktur
3. **Entscheidungsbedarf** = Feedback, das eine Freigabe oder Moderation braucht
4. **Blocker** = Feedback, das Arbeit sichtbar anhält oder eskaliert

Der Nutzer sollte im Alltag nicht zwischen „Kommentar“, „Feedback“, „Review-Notiz“ und „Diskussion“ wählen müssen.

Leitregel:

> Ein Einstieg, ein mentaler Begriff, mehrere Ausprägungen nur bei Bedarf.

#### Sinnvolle Funktionen

1. einheitlicher `Feedback`-Einstieg an Node, Edge, Artefakt oder Block
2. Standardfall ist ein kurzer Kommentar ohne zusätzliche Pflichtfelder
3. optionale Vertiefung erst bei Bedarf: `suggestion`, `blocked`, `needs_decision`
4. `@mention` von Workspace-Mitgliedern direkt im Feedback-Text
5. einfacher Statussatz: `open`, `resolved`; erweiterte Stati nur für Moderation
6. sichtbarer Feedback-Indikator im Graph statt separater Kommentar-UI
7. Filter `nur offene Feedbacks`
8. vorhandene Apply-/Dismiss-Mechanik bleibt nur für Vorschlags-Feedback sichtbar
9. aktive Nutzer aus der Online-Präsenz direkt in Graph- oder Objekt-Feedback einbeziehen
10. schnelle Aktion `Person in Diskussion holen` ohne manuellen Kanalwechsel

#### Warum das wichtig ist

Viele Collaboration-Probleme sind keine Edit-Probleme, sondern Abstimmungsprobleme.

Wenn Diskussion nicht am Objekt hängt, entsteht schnell Chat-Drift.

Gleichzeitig erzeugt ein zusätzliches Kommentarsystem unnötige Last:

1. doppelte Begriffe im UI
2. unklare Zuständigkeit zwischen Kommentar und Feedback
3. doppelte Benachrichtigungen und Listen
4. unnötige Entscheidungspunkte beim Schreiben

#### UX-Leitplanken für geringe Last

1. Pro Objekt nur ein sichtbarer Einstieg: `Feedback`
2. Composer standardmäßig einzeilig bzw. sehr leichtgewichtig
3. keine Typauswahl vor dem Schreiben; Typisierung optional nachgelagert oder implizit
4. Apply-/Resolve-Aktionen nur kontextuell zeigen, nicht permanent
5. Thread-Ansicht erst öffnen, wenn mehr als ein Eintrag oder eine Antwort existiert
6. Mentions, Status und Zuweisung progressiv einblenden, nicht im Default-Flow erzwingen
7. globale Inbox nach Aufmerksamkeit sortieren, nicht nach technischem Objekttyp
8. Online-Nutzer werden aus der Presence-Leiste vorgeschlagen, statt dass man sie suchen muss

#### AIBoard-spezifische Konsequenz

Das vorhandene Artefakt-Feedback ist damit kein Nebensystem mehr, sondern der Ausgangspunkt.

Die sinnvolle Erweiterung ist nicht „Kommentare zusätzlich bauen“, sondern:

1. Feedback auf Node und Edge ausdehnen
2. die leichtgewichtige Kommentarform als Default etablieren
3. Review-/Apply-Feedback als stärkere Ausprägung desselben Modells behandeln
4. Inbox, Mentions und Catch-up auf diesem einen Modell aufsetzen

### 6.3 Schicht C: Collaborative Review & Catch-up

Diese Schicht beantwortet die Frage: **Was ist passiert, seit ich weg war, und was braucht meine Aufmerksamkeit?**

#### Ziel

Asynchrone Zusammenarbeit auf großen Graphen produktiv machen.

#### Sinnvolle Funktionen

1. persönliches Catch-up seit letztem Besuch
2. automatische Gruppierung nach geänderten Knoten, Artefakten und Diskussionsorten
3. kurze LLM-Zusammenfassung der Änderungen eines Teilgraphen
4. Schritt-für-Schritt-Durchgang durch relevante Änderungen
5. Review-Queue: `braucht Freigabe`, `erwähnt mich`, `Konflikt`, `neuer Vorschlag`, `neue Kommentare`
6. Abo auf Graph, Teilgraph, Artefakttyp oder einzelnes Objekt
7. objektbezogene Aktivitätshistorie: wer hat hier gearbeitet, reviewed, kommentiert oder entschieden

#### AIBoard-spezifische Stärke

AIBoard hat bereits Trace, Undo und Statuslogik.

Darauf lässt sich ein deutlich stärkeres Catch-up-Modell bauen als in generischen Whiteboards.

Wichtig ist dabei:

> „Wer hat hier bisher gearbeitet?“ sollte nicht erst über rohe Trace-Listen rekonstruiert werden müssen, sondern als kompakte Objekt-Historie sichtbar sein.

### 6.4 Schicht D: Moderation, Workshops, gemeinsame Blickführung

Diese Schicht beantwortet die Frage: **Wie arbeiten mehrere Menschen geführt an demselben Graphen?**

#### Ziel

Graph-Collaboration auch für Workshops, Reviews und Entscheider-Runden tauglich machen.

#### Sinnvolle Funktionen

1. Session-Modus für moderierte Zusammenarbeit
2. Presenter- oder Facilitator-Rolle
3. `Follow facilitator` für Fokusgraph oder Teilgraph
4. gespeicherte Szenen oder Views als narrative Stationen
5. Reveal-Modus für vorbereitete Teilgraphen
6. optional Timer und Voting für Workshop-Entscheidungen

#### Miro-Analogie, aber graphgerecht

Miro nutzt Frames.

AIBoard sollte stattdessen eher mit folgenden Konzepten arbeiten:

1. gespeicherte Teilgraph-Ansichten,
2. Fokuspfade,
3. Review-Szenen,
4. Entscheidungsstationen.

### 6.5 Schicht E: Sicheres Co-Editing unterhalb des Grob-Locks

Diese Schicht beantwortet die Frage: **Wie vermeiden wir, dass Zusammenarbeit entweder chaotisch oder überblockiert wird?**

#### Ziel

Vom heutigen Alles-oder-Nichts-Lock zu einem feineren Kollaborationsmodell kommen.

#### Sinnvolle Funktionen

1. blockbasierte oder abschnittsbezogene Claims statt nur Vollartefakt-Lock
2. kurzer „editing by user X“-Status statt harter Sperre als Default
3. Protected Lock nur für besonders sensible Objekte
4. klarer Wechsel zwischen `co-edit`, `review-only`, `protected`
5. explizite Konfliktauflösung, wenn zwei Nutzer dasselbe Feld ändern
6. Vorschlagsmodus als natürliche Ausweichroute bei Konflikt oder Approval-Schutz

#### Wichtige Abgrenzung

Für AIBoard sollte nicht das Ziel sein, beliebige Textblöcke wie in Google Docs simultan frei zu editieren.

Wichtiger ist:

1. konfliktarmes Arbeiten,
2. klare Besitz- und Review-Signale,
3. nachvollziehbare Übergänge von Vorschlag zu bestätigter Änderung.

### 6.6 Schicht F: Arbeitsobjekte mit Verantwortung

Diese Schicht beantwortet die Frage: **Wer kümmert sich um was im Graphen?**

#### Ziel

Knoten und Artefakte kollaborativ bearbeitbar und organisatorisch zuweisbar machen.

#### Sinnvolle Funktionen

1. Assignee pro Artefakt oder Knoten
2. Review-Owner und Decision-Owner
3. Fälligkeitsdatum
4. Arbeitsstatus wie `todo`, `in_review`, `blocked`, `done`
5. Filter nach Verantwortlichkeit
6. Übergabe-Funktion zwischen Teammitgliedern

#### Warum das sinnvoll ist

Sobald ein Graph von mehreren Menschen genutzt wird, wird Verantwortung Teil der Struktur.

Diese Information darf nicht nur außerhalb des Graphen existieren.

---

## 7. Empfohlene Priorisierung

Nicht alles sollte gleichzeitig kommen.

Die sinnvollste Reihenfolge ist:

### 7.1 MVP-Prinzip für geringe Last

Der MVP sollte die soziale Zusammenarbeit **sichtbar** machen, ohne sofort alle Kollaborationsmodi auszubauen.

Das heißt:

1. zuerst Sichtbarkeit und leichte Anschlussfähigkeit,
2. danach Historie und asynchrone Orientierung,
3. erst später tieferes Moderations- und Realtime-Verhalten.

Leitregel:

> Der MVP beantwortet zuerst die Fragen „Wer ist da?“, „Woran arbeitet die Person?“ und „Wie hole ich sie in den Kontext?“ ohne Zusatzoberflächen mit hoher Bedienlast.

### 7.2 Was davon in den MVP gehört

#### A. Online sehen und aufschalten

**MVP:** ja, aber reduziert.

Enthalten sein sollten:

1. Presence-Leiste mit `online` und `aktiv im Graph`
2. sichtbarer aktueller Fokus eines Nutzers auf Graph- oder Artefaktebene
3. `Follow user` als ruhiges Viewport-Follow auf dessen aktuelle Sicht
4. klare Exit-Aktion `Folgen beenden`

Bewusst noch nicht MVP:

1. permanente Live-Cursors aller Nutzer
2. gleichzeitige Multi-Follow-Szenarien
3. Fernsteuerungsartige Moderator-Mechaniken

Begründung:

Das löst den Kernnutzen „ich sehe jemanden und kann mich orientieren“, ohne visuelle Unruhe oder komplexe Session-Logik.

#### B. Sehen, wer gerade oder bisher an etwas gearbeitet hat

**MVP:** teilweise ja.

Enthalten sein sollten:

1. `arbeitet gerade daran` auf Graph-/Objektebene
2. `zuletzt bearbeitet von` auf Objektbasis
3. kompakte Liste der letzten relevanten Mitwirkenden pro Objekt

Erst Phase 2:

1. feinere Aktivitätshistorie nach Rollen wie `reviewed`, `commented`, `decided`
2. zeitraumbezogene Filter und Deep-Dive-Historie
3. automatische persönliche Catch-up-Zusammenfassungen auf dieser Basis

Begründung:

Für den Einstieg reicht soziale Lesbarkeit. Vollständige Historienanalyse ist wertvoll, aber nicht nötig, um Zusammenarbeit sofort verständlicher zu machen.

#### C. Online-Nutzer in den Graph-/Artefakt-Kontext holen

**MVP:** ja.

Enthalten sein sollten:

1. `@mention` im objektgebundenen Feedback
2. Vorschläge aktiver Online-Nutzer aus der Presence-Leiste
3. leichte Aktion `in Diskussion holen`

Erst Phase 2:

1. differenzierte Benachrichtigungsregeln
2. Eskalations- oder Moderationsflows
3. automatische Routing-Logik nach Rolle, Verantwortung oder Verfügbarkeit

Begründung:

Der MVP sollte Personen in den Objektkontext holen können, ohne ein komplexes Notification- oder Chat-Orchestrierungssystem vorauszusetzen.

### 7.3 Konkretes UI-Schema für den MVP

Die neuen Collaboration-Signale sollten sich in die bestehende Workbench einfügen.

Ziel ist nicht eine neue Kollaborationsoberfläche, sondern wenige klar platzierte Elemente an bereits erwartbaren Stellen.

#### A. Presence-Leiste im Graph-Workspace

Position:

1. im oberen Bereich der Graph-Workbench
2. visuell sekundär zur Hauptnavigation
3. horizontal und kompakt, kein eigenes Panel

Inhalt pro Person:

1. Avatar oder Initialen
2. Statuspunkt `online`
3. kurzer Aktivitätstext wie `im Graph`, `an Artefakt`, `reviewing`
4. optional Mini-Fokuslabel des aktuellen Objekts

Interaktionen:

1. Klick auf Person öffnet kleines Presence-Popover
2. Primäraktion im Popover: `Folgen`
3. Sekundäraktion im Popover: `In Feedback erwähnen`
4. falls relevant: `Zum Objekt springen`

Nicht im Default sichtbar:

1. permanente Cursor
2. lange Statusdetails
3. historische Aktivitätslisten

#### B. Graph-Canvas

Der Canvas selbst sollte nur ruhige, objektnahe Kollaborationssignale tragen.

Sichtbare Elemente:

1. kleiner Presence-Stack an Node oder Artefakt, wenn dort gerade jemand aktiv ist
2. dezenter Feedback-Indikator pro Objekt
3. optionaler Ring oder Halo für das Objekt, dem ich gerade folge

Verhalten:

1. Presence-Indikatoren erscheinen nur bei realer Aktivität
2. bei mehreren Personen wird nur eine kleine Stapelanzeige gezeigt, keine Namensliste im Canvas
3. Hover oder Fokus zeigt Details, nicht der Default-Zustand

Leitregel:

> Der Graph bleibt primär Graph und wird nicht zur Avatar-Landschaft.

#### C. Follow-Mode

Wenn ich einer Person folge, braucht es genau drei sichtbare Elemente:

1. einen kleinen Top-Banner `Du folgst Anna Müller`
2. eine klare Aktion `Folgen beenden`
3. eine ruhige Markierung des aktuell gefolgten Fokusobjekts

Nicht vorgesehen im MVP:

1. erzwungene Synchronbewegung ohne Exit
2. Moderator übernimmt meine Navigation vollständig
3. gleichzeitiges Folgen mehrerer Personen

#### D. Artefakt-Overlay

Das bestehende Artefakt-Overlay ist der richtige Ort für tieferen Kollaborationskontext.

Im Header des Overlays:

1. kompakte Anzeige `Gerade aktiv: 1` oder `Gerade aktiv: Anna`
2. darunter oder daneben `Zuletzt bearbeitet von ...`
3. optionale Aktion `Folgen`, falls die Person online ist

Im Inhaltsbereich:

1. eigener leichter Bereich `Feedback`
2. Standardansicht als Liste offener oder letzter Einträge
3. Composer direkt sichtbar, ohne zuerst einen Modus wählen zu müssen

Im erweiterten Zustand:

1. Antworten auf vorhandenes Feedback
2. `@mention`
3. nur bei Vorschlags-Feedback: `Anwenden`
4. `Resolve` erst wenn wirklich ein offener Gesprächsfaden besteht

#### E. Graph-Level-Feedback

Für den gesamten Graphen sollte es keinen separaten Vollchat geben, sondern ein analoges leichtes Feedback-Zielbild.

Position:

1. rechter Drawer oder Sidepanel im bestehenden Muster
2. nur bei Bedarf geöffnet

Inhalt:

1. Graph-Feedback-Feed
2. Composer mit Mention-Unterstützung
3. kleine Aufmerksamkeitssortierung: `offen`, `erwähnt mich`, `neu`

Zweck:

1. graphweite Koordination
2. Moderationshinweise
3. Diskussionen, die nicht an einem einzelnen Objekt hängen

#### F. Aktivitätshistorie pro Objekt

Historie sollte im MVP nicht als eigener Haupttab dominieren.

Stattdessen:

1. kompakte Summary im Overlay-Header: `zuletzt bearbeitet von`, `2 weitere Mitwirkende`
2. Detailansicht erst auf Klick in einem kleinen Expand-Bereich oder sekundären Tab
3. Fokus auf Menschen und Rollen, nicht auf rohe Event-IDs

Das verhindert, dass Trace-Technik in der Primär-UX landet.

#### G. Feedback-Composer

Der Composer ist der wichtigste Punkt für geringe Last.

Default:

1. ein Eingabefeld
2. Placeholder im Stil `Feedback zum Artefakt hinterlassen`
3. Mentions inline
4. Senden als Primäraktion

Progressive Offenlegung:

1. nach dem Schreiben oder über kleine Zusatzaktion kann das Feedback als `Vorschlag`, `Blocker` oder `Entscheidungsbedarf` markiert werden
2. nur wenn ein Vorschlag erkannt oder gewählt wurde, erscheinen `Anwenden`-bezogene Aktionen
3. nur wenn ein Thread länger wird, erscheint eine verdichtete Thread-Darstellung

#### H. Informationsarchitektur in einem Satz

Die Sichtbarkeit verteilt sich damit auf vier Ebenen:

1. Presence-Leiste für `wer ist da`
2. Canvas-Indikatoren für `wer ist hier aktiv`
3. Overlay-Header für `wer arbeitet gerade oder zuletzt daran`
4. Feedback-Bereich für `wie holen wir die Person in die Diskussion`

### Phase 1: sichtbare Collaboration-Basis

1. Presence-Leiste
2. Fokus-/Objekt-Presence
3. leichtgewichtiges objektgebundenes Feedback an Node und Artefakt
4. Mentions + einfache Benachrichtigungen

Nutzen:

Schon diese Phase macht Zusammenarbeit sozial sichtbar.

Konkret umfasst Phase 1 damit:

1. online sehen, wer da ist,
2. sehen, woran jemand gerade arbeitet,
3. auf dessen Sicht aufschalten,
4. die Person direkt in objektgebundenes Feedback hineinziehen.

### Phase 2: asynchrone Teamarbeit

1. Catch-up-Ansicht
2. abonnierbare Teilgraphen/Objekte
3. Review-Queue auf Basis von Trace, Approval und Feedback

Nutzen:

Diese Phase macht AIBoard für reale Teamarbeit im Alltag deutlich wertvoller als reine Live-Realtime.

Konkret umfasst Phase 2 damit:

1. sichtbare Historie, wer bisher woran gearbeitet hat,
2. persönliches Aufholen seit dem letzten Besuch,
3. stärkere Mentions-, Review- und Aufmerksamkeitslogik.

### Phase 3: Moderation und Workshop-Modus

1. gespeicherte Views/Szenen
2. Follow facilitator
3. Reveal-Modus
4. optional Timer/Voting

Nutzen:

Diese Phase macht den Graphen workshop- und meetingfähig.

### Phase 4: feineres Co-Editing

1. Protected Lock
2. Block-/Abschnitts-Claims
3. explizite Konfliktauflösung statt nur LWW-Hinweis

Nutzen:

Diese Phase erhöht die Reife für intensivere parallele Bearbeitung.

---

## 8. Was AIBoard bewusst nicht kopieren sollte

Miro ist nützlich als Referenz, aber nicht als Blaupause.

AIBoard sollte bewusst **nicht** in folgende Richtung kippen:

1. freie Whiteboard-Überfrachtung ohne semantische Disziplin
2. zu viele visuelle Spielarten statt klarer Graph-Semantik
3. Cursor-Show statt strukturierter Kollaboration
4. Collaboration nur als Meeting-Feature statt als Wissensarbeits-Feature

Leitregel:

> Miro inspiriert das Erlebnis der Zusammenarbeit. AIBoard muss die Zusammenarbeit aber auf semantische Graph-Arbeit zuschneiden.

---

## 9. Zielbild in einem Satz

Das Ziel ist ein AIBoard, in dem mehrere Menschen **gleichzeitig, asynchron und moderiert** an demselben Graphen arbeiten können, wobei Präsenz, Diskussion, Verantwortung, Konfliktschutz und Review direkt an der semantischen Struktur sichtbar werden.

---

## 10. Konkrete Empfehlung

Für den nächsten Konzeptschritt sollte AIBoard **nicht** mit vollumfänglichem Multi-Cursor-Co-Editing starten.

Die strategisch beste Reihenfolge ist:

1. **einheitliches Feedback-System am Graph-Objekt, mit Kommentar als Default-Fall**
2. **Presence + Fokus-Sichtbarkeit**
3. **Catch-up + Review-Queue**
4. **Moderierter Session-Modus mit gespeicherten Views**

Das ist der Punkt, an dem aus Sharing und Realtime eine echte Graph-Collaboration wird.