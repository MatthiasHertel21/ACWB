# aiboard — Konzept: Graph UX — Collaboration & Readability

> Zusammengeführt aus:
> - `konzept-add-graph-collaboration.md` (Stand 16. März 2026)
> - `konzept-add-graph-readability.md` (Stand 16. März 2026)

---

## Teil A — Graph Collaboration

**Status:** Zielbild / Anschlusskonzept  
**Verwandte Dokumente:** `konzept-sharing.md`, `konzept-ux.md`, `konzept-artefakt-system.md` (Human Checkpoints)

### A.1 Leitgedanke

AIBoard ist kein generisches Whiteboard. Die Collaboration muss nicht primär freie Pixel-Kooperation optimieren, sondern die gemeinsame Arbeit an:

1. **semantischen Knoten und Kanten**,
2. **Artefaktinhalten und Zuständen**,
3. **Entscheidungs- und Review-Prozessen**,
4. **nachvollziehbaren Änderungen im Wissensgraphen**.

> Gute Graph-Collaboration kombiniert Live-Zusammenarbeit, asynchrone Review und Governance, ohne die semantische Struktur des Graphen zu verwässern.

> Kommentare sind keine eigene Produktwelt neben Feedback, sondern die leichteste Form von Feedback. AIBoard sollte ein einheitliches Feedback-Modell nutzen und nur kontextabhängig mehr Tiefe zeigen.

### A.2 Bestandsaufnahme — Was heute bereits da ist

**Stark:** Sharing und Zugang
- Stabile Deep Links (`/g/{graph}` und `/g/{graph}/a/{artifact}`)
- Read-only Share-Tokens (Scope + Ablaufdatum)
- Workspace-Invite mit Rollen und Team-Link
- Rollenmodell und Capability-Prüfungen

**Brauchbar:** Live-Aktualität und Konfliktschutz
- Polling als Default, WebSocket-Realtime opt-in
- Soft Locks mit Staleness-Mitgabe
- `merge_conflict_lww` und `stale_since_lock` im Write-Pfad
- Undo/Redo + Trace als Kollaborationsanker

**Schwach:** Team-Interaktion auf dem Canvas — fehlt:
- Live-Presence anderer Nutzer
- Cursors, Viewports, Follow-Me
- Graphweite objektgebundene Feedback-Diskussionen an Node/Edge
- Mentions und Benachrichtigungen
- Sitzungsmoderation für Workshops
- Asynchrone Change-Ansicht ("Was ist seit meinem letzten Besuch passiert?")
- Gemeinsame Aufgaben- und Verantwortlichkeitsmechanik am Graph-Objekt

> AIBoard kann heute Inhalte und Zugänge teilen, aber noch nicht gut sichtbar machen, wie mehrere Menschen gleichzeitig sinnvoll an demselben Graphen arbeiten.

### A.3 Best-Practice-Referenz (Miro)

Relevante Muster für AIBoard:

| Muster | Übertragung für AIBoard |
|--------|------------------------|
| **Synchronous Awareness** (Cursors, Follow-Me, sofortige Updates) | Realtime allein reicht nicht — Präsenz, Fokus und Aktivität müssen sozial lesbar werden |
| **Asynchronous Catch-up** (Was hat sich geändert?) | In einem wachsenden Graphen ist asynchrone Aufholbarkeit fast wichtiger als Live-Realtime |
| **Objektgebundenes Feedback** statt globalem Chat | Collaboration im Graph braucht ortsgebundenes Feedback |
| **Frames als Moderationswerkzeug** (Reveal, Präsentation) | Große kollaborative Räume brauchen moderierbare Teilansichten |
| **Protected Lock** | Locking ist nicht nur Konkurrenzkontrolle, sondern Moderationswerkzeug |
| **Cards mit Assignee/Status/Due-Date** | Kollaboration wird produktiver, wenn Objekte auch arbeitsfähige Einheiten mit Zuständigkeit sind |

> Miro inspiriert das Erlebnis der Zusammenarbeit. AIBoard muss die Zusammenarbeit aber auf semantische Graph-Arbeit zuschneiden.

### A.4 Sechs Collaboration-Schichten

#### Schicht A — Presence & Awareness

> In einem semantischen Graphen ist Objekt-Presence wichtiger als rohe Maus-Presence.

**Was:**
- Presence-Leiste: aktive Nutzer im Workspace, Status `online / aktiv im Graph / aktiv am Artefakt`
- Anzeige des aktuell fokussierten Knotens je Nutzer
- `Follow user` — ruhiger Viewport-Follow mit klarer Exit-Möglichkeit
- Objektnahe Aktivitätsspur: wer arbeitet gerade daran, wer hat zuletzt gearbeitet

**Bewusst nicht MVP:** permanente Live-Cursors, Multi-Follow, Fernsteuerungsartige Moderator-Mechaniken

#### Schicht B — Feedback, Diskutieren, Erwähnen

**Grundprinzip: ein einziges objektgebundenes Feedback-Modell**

| Tiefe | Ausprägung |
|-------|-----------|
| Einstieg | kurzer Kommentar (kein Pflichtfeld) |
| Erhöht | `suggestion`, `blocked`, `needs_decision` |
| Governance | Apply-/Dismiss-Mechanik, Resolution |

**Was:**
- einheitlicher `Feedback`-Einstieg an Node, Edge und Artefakt
- `@mention` im Feedback-Text
- einfacher Statussatz: `open` / `resolved`
- Feedback-Indikator im Graph statt separater Kommentar-UI
- vorhandene Apply-/Dismiss-Mechanik bleibt nur für Vorschlags-Feedback sichtbar

**UX-Leitplanken für geringe Last:**
- Composer einzeilig, keine Typauswahl vor dem Schreiben
- Thread-Ansicht erst bei mehr als einem Eintrag
- Mentions, Status und Zuweisung progressiv einblenden
- Globale Inbox nach Aufmerksamkeit sortieren

#### Schicht C — Collaborative Review & Catch-up

**Was:**
- Persönliches Catch-up seit letztem Besuch (gruppiert nach Knoten/Artefakte/Diskussionen)
- Kurze LLM-Zusammenfassung der Änderungen eines Teilgraphen
- Schritt-für-Schritt-Durchgang durch relevante Änderungen
- Review-Queue: `braucht Freigabe`, `erwähnt mich`, `Konflikt`, `neuer Vorschlag`
- Objektbezogene Aktivitätshistorie: wer hat hier gearbeitet, reviewed, kommentiert

> AIBoard hat bereits Trace, Undo und Statuslogik — darauf lässt sich ein deutlich stärkeres Catch-up-Modell bauen als in generischen Whiteboards.

#### Schicht D — Moderation, Workshops, Blickführung

**Was:**
- Session-Modus mit Presenter-/Facilitator-Rolle
- `Follow facilitator` für Fokusgraph oder Teilgraph
- Gespeicherte Szenen oder Views als narrative Stationen
- Reveal-Modus für vorbereitete Teilgraphen
- Optional Timer und Voting für Workshop-Entscheidungen

AIBoard nutzt statt Miro-Frames: gespeicherte Teilgraph-Ansichten, Fokuspfade, Review-Szenen, Entscheidungsstationen.

#### Schicht E — Sicheres Co-Editing unterhalb des Grob-Locks

**Was:**
- Blockbasierte oder abschnittsbezogene Claims statt nur Vollartefakt-Lock
- Kurzer `editing by user X`-Status statt harter Sperre als Default
- Protected Lock nur für besonders sensible Objekte
- Explizite Konfliktauflösung statt nur LWW-Hinweis
- Vorschlagsmodus als natürliche Ausweichroute

Wichtiger als simultanes Freitext-Editing (Google-Docs-Stil): konfliktarmes Arbeiten, klare Besitz- und Review-Signale, nachvollziehbare Übergänge von Vorschlag zu bestätigter Änderung.

#### Schicht F — Arbeitsobjekte mit Verantwortung

**Was:**
- Assignee pro Artefakt oder Knoten
- Review-Owner und Decision-Owner
- Fälligkeitsdatum + Arbeitsstatus (`todo`, `in_review`, `blocked`, `done`)
- Filter nach Verantwortlichkeit
- Übergabe-Funktion zwischen Teammitgliedern

### A.5 Priorisierungsplan

| Phase | Schichten | Ziel |
|-------|-----------|------|
| **Phase 1** (MVP) | A — Presence, B — Feedback/Mentions | Zusammenarbeit sozial sichtbar machen |
| **Phase 2** | C — Catch-up, Review-Queue | AIBoard für reale Teamarbeit im Alltag |
| **Phase 3** | D — Moderation, Workshop-Modus | Workshop- und meetingfähig |
| **Phase 4** | E — Feineres Co-Editing | Reife für intensive parallele Bearbeitung |

**MVP-Leitregel:** Beantworte zuerst „Wer ist da?", „Woran arbeitet die Person?" und „Wie hole ich sie in den Kontext?" — ohne Oberflächen mit hoher Bedienlast.

### A.6 Konkretes UI-Schema für den MVP

**Presence-Leiste (Graph-Workspace, oben, kompakt):**
- Avatar + Statuspunkt + Aktivitätstext + Mini-Fokuslabel
- Klick → Popover: `Folgen` / `In Feedback erwähnen` / `Zum Objekt springen`

**Graph-Canvas — ruhige, objektnahe Signale:**
- Kleiner Presence-Stack an Knoten, wenn jemand aktiv ist
- Dezenter Feedback-Indikator pro Objekt
- Ring/Halo für das Objekt, dem ich gerade folge

> Der Graph bleibt primär Graph und wird nicht zur Avatar-Landschaft.

**Follow-Mode — drei Elemente:**
1. Top-Banner: `Du folgst Anna Müller`
2. Aktion: `Folgen beenden`
3. Markierung des aktuell gefolgten Fokusobjekts

**Artefakt-Overlay:**
- Header: `Gerade aktiv: Anna` + `Zuletzt bearbeitet von ...` + `Folgen`-Aktion
- Feedback-Bereich: Liste offener/letzter Einträge + Composer (direkt sichtbar)

**Feedback-Composer — geringe Last:**
- Default: einzeiliges Eingabefeld, Placeholder `Feedback zum Artefakt hinterlassen`
- Progressive Offenlegung: erst nach dem Schreiben optional `Vorschlag`, `Blocker`, `Entscheidungsbedarf`
- `Anwenden`-Aktionen nur bei gewähltem Vorschlag sichtbar

**Informationsarchitektur auf vier Ebenen:**
1. Presence-Leiste → `wer ist da`
2. Canvas-Indikatoren → `wer ist hier aktiv`
3. Overlay-Header → `wer arbeitet gerade oder zuletzt daran`
4. Feedback-Bereich → `wie holen wir die Person in die Diskussion`

### A.7 Was AIBoard bewusst nicht kopieren sollte

- Freie Whiteboard-Überfrachtung ohne semantische Disziplin
- Zu viele visuelle Spielarten statt klarer Graph-Semantik
- Cursor-Show statt strukturierter Kollaboration
- Collaboration nur als Meeting-Feature statt Wissensarbeits-Feature

---

## Teil B — Graph Readability & Structural Optimization

**Status:** Zielbild / Anschlusskonzept  
**Verwandte Dokumente:** `konzept-knowledge-graph.md` (Semantisches Netz), `konzept-artefakt-system.md` (Human Checkpoints)

### B.1 Leitprinzip

> Die Primärstruktur eines Graphen muss für Menschen schnell erkennbar sein, bevor semantische Detailvernetzung wichtig wird.

Das Ziel ist kein minimaler und kein maximal detaillierter Graph, sondern ein **kognitiv balancierter Graph**:
- Hierarchie geht vor Querbezug
- Lesbare Ebenen gehen vor maximaler Kleinteiligkeit
- Inhaltliche Einheiten sollen vollständig genug sein, um nicht in Mini-Knoten zu zerfallen
- Knoten dürfen nicht so groß werden, dass sie schwer scannbar werden

### B.2 Zwei Betriebsmodi

| Modus | Beschreibung |
|-------|-------------|
| **Ingest-Time Optimization** | Strukturverbesserung während der Erzeugung neuer Knoten (Bulk-Ingestion, Smart Paste) |
| **Retrofit-Time Optimization** | Strukturverbesserung gewachsener Bestandsgraphen |

### B.3 Readability-Dimensionen

| Dimension | Beschreibung |
|-----------|-------------|
| **Breite pro Ebene** | Zu viele Geschwisterknoten verschlechtern Antizipierbarkeit |
| **Direkte Nachbarschaft** | Zu viele direkte Nachbarn an einem Knoten sind visuell und semantisch schwer lesbar |
| **Inhaltsumfang pro Knoten** | Zu klein erzeugt Navigationskosten, zu groß erzeugt Scan-Kosten |
| **Größenbalance** | Guter Teilgraph besteht nicht aus vielen Mini-Knoten + einem riesigen Sammelknoten |
| **Primärstruktur vs. Querbezug** | Hierarchische Kanten sind für menschliche Orientierung wichtiger als Referenzkanten |
| **Ankerkonzentration** | Zu viele neue Knoten am gleichen Oberknoten → Sternmuster statt Hierarchie |
| **Kantenkreuzungen** | Zu viele kreuzende oder lange Querbezüge überlagern die Primärstruktur |
| **Label-Lesbarkeit** | Zu dichte Labels oder zu viele Volltexte verschlechtern Strukturwahrnehmung |
| **Mental-Map-Stabilität** | Optimierung darf nicht bei jeder kleinen Änderung alles neu anordnen |
| **Progressive Disclosure** | Nicht jede Information muss in jeder Zoomstufe gleichzeitig sichtbar sein |

### B.4 Kernmetriken und Default-Grenzwerte

| Metrik | Zielbereich | Warnschwelle | Eingriff |
|--------|------------|--------------|---------|
| `sibling_count` (Geschwister pro Ebene) | 3–7 | > 9 | > 12 |
| `visible_degree` (direkte Nachbarn in Primäransicht) | ≤ 6 | > 6 | > 10 |
| `node_content_size` | 1.200–8.000 Zeichen | > 8.000 | > 18.000 |
| `size_balance` (max/min innerhalb Geschwistergruppe) | ≤ 4× | > 4× | > 8× |
| `anchor_concentration` (Anteil neuer Knoten mit gleichem Anker) | ≤ 35% | > 35% | > 60% |
| `hierarchy_depth` (lesbare Ebenen) | ≥ 2 | — | bei > 12 neuen Knoten: Ziel 2–4 |
| `crossing_pressure` | Primärstruktur klar erkennbar | Primärstruktur mühsam erkennbar | Kantenbild dominiert |
| `label_density` | Titel scannbar, Kurztexte selektiv | mehrere Labels konkurrieren | Knotentitel überlagern Struktur |
| `mental_map_delta` | nur lokaler Bereich verschoben | Teilgraph umgeordnet | viele stabile Positionen ändern sich |

> Diese Werte sind erste Default-Heuristiken und müssen empirisch validiert werden.

### B.5 Verhältnis von Knotenzahl und Knotenumfang

**Ein Mensch verträgt in vielen Fällen mehr Inhalt pro Knoten besser als zu viele parallele Knoten.**

**Drei Regeln:**
1. Ein Knoten darf lieber ein vollständiges Teilthema tragen als nur einen einzelnen Detail-Gedanken.
2. Sehr kurze Knoten sollen nicht inflationär entstehen.
3. Ein einzelner Knoten darf aber auch nicht zum unstrukturierten Sammelcontainer werden.

**Bulk soll nicht nur fragen:** Ist ein Chunk fachlich eigenständig und gibt es dafür einen Typ?  
**Bulk soll auch fragen:** Erzeugt ein eigener Knoten hier echte Lesbarkeit? Oder ist Merge/Zwischenknoten lesbarer?

### B.6 Heutige Lage

**Bereits vorhanden:**
- Semantische Zoomstufen mit unterschiedlicher Informationsdichte
- Icon-only-Darstellungen für kleine Zoomlevel
- Serverseitige Focus-Slices über `focus_node_id`
- Focus Mode mit Hervorhebung relevanter Nachbarschaft
- Mini-Map zur Orientierung in größeren Graphen
- Fokuszentriertes Reorder mit Undo
- Document View sowie Split- und Merge-Preview

**Noch fehlend:**
- Kein explizites Ziel für maximale Geschwisterzahl
- Kein globales Balancing der Knotengrößen innerhalb eines Runs
- Kein Mechanismus für automatische Zwischenknoten bei zu breiten Ebenen
- Kein explizites Anti-Sternmuster für hohe Ankerkonzentration
- Keine Metriken für `crossing_pressure`, `label_density`, `mental_map_delta`
- Keine automatische Cluster-/Hierarchie-Neubildung für Bestandsgraphen

### B.7 Struktur-Operationen

| Operation | Beschreibung | Ziel |
|-----------|-------------|------|
| **Merge Short Siblings** | Sehr kurze thematisch zusammengehörige Geschwister zusammenführen | Weniger Mini-Knoten, höhere Dichte |
| **Split Oversized Node** | Zu großer Knoten entlang natürlicher Strukturgrenzen teilen | Lesbarkeit erhöhen |
| **Introduce Cluster Node** | Zwischenebene einführen wenn zu viele Geschwister parallel entstehen | Sternmuster brechen |
| **Re-Anchor Nodes** | Knoten auf besser passende Anker verteilen bei hoher Ankerkonzentration | Hierarchie herstellen |
| **Promote Structure Node** | Inhaltsreicher Knoten wird Strukturknoten wenn er als Oberbegriff taugt | Hierarchie sichtbar |
| **Downweight Lateral Edges** | Querbezüge bleiben erhalten aber nicht als Primärstruktur behandelt | Lesefluss schützen |

### B.8 Entscheidungslogik für Bulk-Ingestion

1. **Inhaltlich sinnvolle Einheiten bilden** (Chunks + Breakdown-Gruppen)
2. **Lesbarkeitsprüfung vor Knotenerzeugung:**
   - Wie viele neue Geschwister entstehen auf derselben Ebene?
   - Wie groß wären die geplanten Knoten?
   - Würde ein einzelner Zielanker zu viele neue Kinder bekommen?
   - Gibt es kurze Knoten die thematisch mergebar sind?
3. **Strukturanpassung** (Merge, Cluster, Re-Anchor, Split)
4. **Erzeugung des finalen Graph-Layouts** — erst danach Nodes/Artifacts/Kanten final schreiben

### B.9 Entscheidungslogik für Bestandsgraphen

**Analysephase** → Readability-Metriken berechnen

**Finding-Typen:**
- Ebene zu breit / Anker überlastet
- Knoten zu klein / zu groß / Größenverteilung unausgeglichen
- Querbezüge dominieren Primärstruktur
- Kantenbild überlagert Hierarchie
- Sichtbare Labels zu dicht
- Optimierung würde zu viel räumliche Stabilität zerstören

**Vorschlagsphase** → konkrete Strukturvorschläge (z. B. „Diese 11 Knoten zu Cluster A/B/C gruppieren")

**Apply-Modus je nach Risiko:**
- automatisch angewendet
- zur Bestätigung vorgeschlagen
- nur als Review-Finding angezeigt

### B.10 Aktueller v1-Unterbau (Stand März 2026)

**Bereits funktionsfähig:**
- Mehrstufiger Optimize-Run mit Stages `context_balance`, `text_balance`, `edge_optimize`
- Plan-Lifecycle mit `optimize/run`, `optimize/plans/{plan_id}` und selektivem `apply`
- Readability-Analysesignale auf Change-/Stage-Ebene
- Split- und Merge-Preview als separate Vorschaupfade

**Noch nicht vorhanden:**
- Persistente Optimize-Pläne über Prozess-/Restart-Grenzen (heute in-memory)
- Einheitlicher Review-Envelope über alle Vorschlagstypen
- Vollständig schreibender Apply-Pfad für alle Strukturänderungen
- Vollwertige Vorschlags- und Apply-Unterstützung für Merge, Split, Cluster, Re-Anchor
- Explizite `mental_map_delta`-Metrik mit Schwellenwerten
- Gemeinsames Modell für `review_only` / `manual_apply` / `direct_apply`

**Praktisch:** Das System kann heute Findings und erste Vorschläge erzeugen. Das vollständige Refactoring bestehender Graphen ist noch nicht in voller Breite reviewbar und echt mutierend.

### B.11 Safety, Review und Undo

1. Kanten-Umbauten mit hoher Tragweite brauchen Undo
2. Split-/Merge-Aktionen müssen in ihrer Herleitung nachvollziehbar bleiben
3. Bei Bestandsgraphen sollen Änderungen standardmäßig als Vorschläge beginnen
4. Bei Bulk-Ingestion darf aggressiver optimiert werden als bei Bestandsgraphen
5. Die Primärstruktur darf verbessert werden, aber Querwissen darf nicht unbemerkt verloren gehen
6. Automatische Reorder dürfen die Mental Map nicht unnötig zerstören

### B.12 Visualisierungsprinzipien

1. **Primärstruktur zuerst sichtbar** — Primärkanten priorisieren, laterale zurücknehmen, Sternmuster entschärfen
2. **Information nach Zoom und Fokus staffeln** — Überblick/Arbeitsansicht/Detail mit unterschiedlichen Informationsdichten
3. **Labels unterstützen Struktur, verdecken sie nicht** — Volltexte nur selektiv im Canvas
4. **Reorganisation muss nachvollziehbar bleiben** — lokale Umordnung vor globalem Re-Layout, Undo immer verfügbar

### B.13 Phasenplan

| Phase | Scope |
|-------|-------|
| **Phase A — Analyzer** | Metriken und Findings berechnen (Transparenz) |
| **Phase B — Bulk-Heuristiken** | Regeln in Bulk-Ingestion einbauen (neue Graphen lesbarer) |
| **Phase C — Vorschlagsbasierte Optimierung** | Bestandsgraphen bekommen Review-/Refactor-Funktion |
| **Phase D — UI-Integration** | Findings sichtbar machen; aufbauen auf Semantic Zoom, Focus-Slices, Split-/Merge-Preview |

### B.14 Offene Fragen

1. Sollen Default-Grenzwerte tenantweit konfigurierbar sein?
2. Welche Kantenarten zählen voll für `visible_degree`, welche nur teilweise?
3. Wann darf das System bei Bestandsgraphen ohne Bestätigung mergen oder splitten?
4. Sollen Strukturknoten eigenständige Artefakte sein oder rein graphische Hilfsknoten?
5. Welche heuristische Näherung reicht anfangs für `crossing_pressure`?
6. Welche lokalen Veränderungen sind noch mental-map-stabil?

### B.15 Erfolgskriterien

**Strukturell:**
- Rückgang von Ebenen mit `> 9` Geschwistern
- Rückgang von Knoten mit `visible_degree > 10`
- Geringerer Anteil sehr kurzer und kritisch überlanger Knoten
- Geringer `mental_map_delta` bei lokalen Optimierungen

**Nutzungsnahe:**
- Schnellere Orientierung in neuen Graphen
- Weniger manuelle Reorganisation nach Bulk-Importen
- Geringerer Bedarf an manueller Split-/Merge-Nacharbeit

---

## Interaktionspunkte zwischen den Teilen

| Von | Nach | Interaktion |
|-----|------|-------------|
| Teil A (Collaboration) | Teil B (Readability) | Catch-up-Ansicht basiert auf denselben Trace-/Change-Modellen die Optimize-Plans nutzen |
| Teil B (Readability) | konzept-artefakt-system.md (Human Checkpoints) | Apply-Modus für Strukturänderungen nutzt Checkpoint-Semantik; Vorschlagsphase = Approve-Checkpoint |
| Teil A (Feedback-Modell) | konzept-artefakt-system.md (Lifecycle) | Feedback-Status `open`/`resolved` ist Dimension im Lifecycle-Dashboard |
| Teil B (v1-Unterbau) | konzept-knowledge-graph.md (GraphRAG) | Cluster-Summaries aus GraphRAG informieren Cluster-Node-Vorschläge in Readability |
