# Konzept-Add: Graph Readability & Structural Optimization

Stand: 16. März 2026  
Status: Zielbild / Anschlusskonzept  
Verwandte Dokumente: `docs/konzept-semanticnetwork.md`, `docs/konzept-add-knowledge-fabric.md`, `docs/konzept-add-human-checkpoints.md`, `docs/konzept-rag.md`, `docs/konzept.md`, `docs/konzept-all.md`

## 1. Ziel

Dieses Anschlusskonzept beschreibt ein gemeinsames Modell für **Graph Readability** und **strukturelle Optimierung** in AIBoard.

Es beantwortet sechs Fragen:

1. Woran erkennt AIBoard, dass ein Graph für Menschen schwer lesbar wird?
2. Welche Grenzwerte und Metriken sollen dafür gelten?
3. Wie wird der Zielkonflikt zwischen **wenigen Knoten** und **angemessenem Inhaltsumfang pro Knoten** aufgelöst?
4. Welche Struktur-Operationen braucht das System, um zu breite oder zu flache Graphen zu verbessern?
5. Wie lässt sich dasselbe Modell sowohl für **Bulk-Ingestion** als auch für die **nachträgliche Optimierung bestehender Graphen** nutzen?
6. Welche Änderungen dürfen automatisch passieren, und welche brauchen Review oder Bestätigung?

Dieses Dokument bleibt bewusst auf **Konzeptniveau**. Es definiert noch keine finale Persistenz, kein finales UI-Verhalten und keine finale Optimierungsengine.

---

## 2. Problemstellung

Die aktuelle Bulk-Logik verbessert bereits Konnektivität, Typisierung und Ankerwahl. Das reicht aber nicht aus, wenn die resultierende Struktur für Menschen schwer antizipierbar bleibt.

Ein Graph kann technisch korrekt und trotzdem kognitiv unlesbar sein.

Typische Symptome sind:

1. Zu viele gleichrangige Knoten auf derselben Ebene.
2. Zu viele direkte Verbindungen an einem zentralen Knoten.
3. Ein flaches Sternmuster statt einer mehrstufigen Struktur.
4. Sehr viele kurze Knoten neben wenigen sehr langen Knoten.
5. Querbezüge, die die Primärstruktur überlagern.

Das Problem betrifft nicht nur Bulk-Ingestion.

Es betrifft auch:

1. gewachsene Bestandsgraphen,
2. manuell erstellte Strukturen,
3. Graphen nach mehreren Ableitungen und Ergänzungen,
4. Artefaktlandschaften mit vielen Referenzen, aber wenig lesbarer Hierarchie.

Deshalb wird kein reines Bulk-Konzept vorgeschlagen, sondern ein gemeinsames Konzept für **lesbare Graph-Struktur**.

---

## 3. Leitprinzip

Ein guter Graph ist nicht nur semantisch korrekt, sondern auch **für Menschen navigierbar**.

Leitregel:

> Die Primärstruktur eines Graphen muss für Menschen schnell erkennbar sein, bevor semantische Detailvernetzung wichtig wird.

Das bedeutet:

1. Hierarchie geht vor Querbezug.
2. Lesbare Ebenen gehen vor maximal feiner Fragmentierung.
3. Inhaltliche Einheiten sollen in sich vollständig genug sein, um nicht in zu viele Mini-Knoten zu zerfallen.
4. Gleichzeitig dürfen Knoten nicht so groß werden, dass sie wieder zu schwer scannbar werden.

Das Ziel ist kein minimaler Graph und kein maximal detaillierter Graph, sondern ein **kognitiv balancierter Graph**.

---

## 4. Zwei Betriebsmodi

Das Zielmodell gilt für zwei Modi.

### 4.1 Ingest-Time Optimization

Strukturverbesserung während der Erzeugung neuer Knoten, vor allem in Bulk-Ingestion, Smart Paste und ähnlichen Importflüssen.

Fragen in diesem Modus:

1. Wie viele neue Knoten dürfen parallel entstehen?
2. Wann sollen mehrere Chunks in einen gemeinsamen Knoten laufen?
3. Wann müssen Zwischenknoten oder Clusterknoten eingezogen werden?
4. Wie wird verhindert, dass alle neuen Knoten an einem einzigen Oberknoten hängen?

### 4.2 Retrofit-Time Optimization

Strukturverbesserung eines bereits existierenden Graphen.

Fragen in diesem Modus:

1. Welche Bereiche sind zu breit, zu flach oder unausgeglichen?
2. Welche Knoten sollten zusammengeführt, geteilt oder neu gruppiert werden?
3. Welche Änderungen dürfen automatisch vorgeschlagen werden und welche brauchen Review?
4. Wie bleiben Historie, Nachvollziehbarkeit und Undo erhalten?

---

## 5. Readability-Dimensionen

Graph Readability wird als Zusammenspiel mehrerer Dimensionen verstanden.

### 5.1 Breite pro Ebene

Zu viele Geschwisterknoten auf derselben Ebene verschlechtern Antizipierbarkeit.

Ein Mensch kann eine kleine Zahl gleichrangiger Einheiten schnell überblicken. Bei sehr vielen parallelen Einträgen kippt die Struktur in eine Liste ohne erkennbare innere Ordnung.

### 5.2 Direkte Nachbarschaft pro Knoten

Ein Knoten mit zu vielen direkten Nachbarn ist visuell und semantisch schwer zu lesen, selbst wenn die Nachbarn einzeln sinnvoll sind.

### 5.3 Inhaltsumfang pro Knoten

Zu kleine Knoten erzeugen Navigationskosten. Zu große Knoten erzeugen Scan-Kosten.

Ein lesbarer Graph braucht daher kein Maximum an Kleinteiligkeit, sondern eine sinnvolle mittlere Körnung.

### 5.4 Balance zwischen Knoten

Ein guter Teilgraph besteht nicht aus sehr vielen Mini-Knoten plus einem riesigen Sammelknoten.

Die Größenverteilung muss robust genug sein, damit die Struktur nicht nur formal, sondern auch inhaltlich ausgewogen wirkt.

### 5.5 Trennung von Primärstruktur und Querbezug

Nicht jede Kante trägt gleich stark zur Lesbarkeit bei.

Hierarchische oder primäre Strukturbezüge sind für menschliche Orientierung wichtiger als schwache Referenzen oder laterale Querbezüge.

### 5.6 Ankerkonzentration

Wenn zu viele neue Knoten an exakt denselben Oberknoten andocken, entsteht ein Sternmuster statt einer mehrstufigen Struktur.

### 5.7 Kantenkreuzungen und visuelle Kantenlast

Auch bei fachlich korrekter Struktur kann ein Graph unlesbar werden, wenn sich zu viele Kanten kreuzen oder lange Querbezüge den Blick dominieren.

Für Menschen ist nicht nur relevant, wie viele Kanten existieren, sondern wie stark diese die Primärstruktur visuell überlagern.

### 5.8 Label-Lesbarkeit

Ein Graph bleibt nur lesbar, wenn Titel, Kurztexte und Knotentypen ohne visuelle Überlagerung wahrnehmbar bleiben.

Zu dichte Labels oder zu viele gleichzeitig sichtbare Volltexte verschieben das Problem von Struktur-Unlesbarkeit zu Text-Unlesbarkeit.

### 5.9 Mental-Map-Stabilität

Bei Reorder, Fokuswechsel oder nachträglicher Optimierung darf der Graph nicht bei jeder kleinen Änderung vollständig neu aussehen.

Menschen orientieren sich auch über räumliche Erinnerung. Gute Optimierung verbessert daher die Struktur, ohne unnötig viele bereits gelernte Positionen zu verschieben.

### 5.10 Progressive Disclosure

Nicht jede Information muss in jeder Zoomstufe und in jedem Kontext gleichzeitig sichtbar sein.

Lesbarkeit entsteht auch dadurch, dass Überblick, Standardansicht und Detailansicht unterschiedliche Informationsdichten anbieten.

---

## 6. Kernmetriken und Default-Grenzwerte

Die folgenden Werte sind als **erste Default-Heuristik** gedacht und müssen später empirisch validiert werden.

### 6.1 `sibling_count`

Anzahl direkter Geschwisterknoten unter demselben Parent oder Strukturknoten.

Vorschlag:

- Zielbereich: `3–7`
- Warnschwelle: `> 9`
- Eingriffspflicht: ab `> 12`

Interpretation:

Ab mehr als neun gleichrangigen Knoten soll das System Zwischenebenen oder Cluster vorschlagen oder erzeugen.

### 6.2 `visible_degree`

Anzahl direkt sichtbarer Nachbarn eines Knotens in der Primäransicht.

Vorschlag:

- Zielbereich: `<= 6`
- akzeptabel: `<= 10`
- kritisch: `> 10`

Wichtig:

Nicht jede technische Kante zählt gleich stark. Primärstrukturkanten zählen stärker als sekundäre Referenzen.

### 6.3 `node_content_size`

Inhaltsgröße eines Knotens in Zeichen.

Vorschlag:

- sehr kurz: `< 1.200`
- normal: `1.200–8.000`
- lang, aber vertretbar: `8.000–18.000`
- kritisch lang: `> 18.000`

Diese Werte orientieren sich bewusst an der bestehenden Chunking-Realität, aber nicht 1:1 an den Chunk-Grenzen.

### 6.4 `size_balance`

Verhältnis zwischen Knotengrößen innerhalb derselben Geschwistergruppe oder desselben Strukturabschnitts.

Vorschlag:

- unkritisch: größte Knotengröße `<= 4x` kleinste sinnvolle Knotengröße
- warnen: `> 4x`
- eingreifen: `> 8x`

Ziel:

Verhindern, dass ein Abschnitt aus vielen Mini-Knoten plus einem übergroßen Restknoten besteht.

### 6.5 `anchor_concentration`

Anteil neu erzeugter Knoten, deren primärer Anker auf denselben Zielknoten fällt.

Vorschlag:

- unkritisch: `<= 35 %`
- warnen: `> 35 %`
- kritisch: `> 60 %`

Interpretation:

Wenn ein Bulk-Run 31 neue Knoten erzeugt und alle an denselben Oberknoten gehen, ist die Ankerwahl zwar semantisch vielleicht vertretbar, aber strukturell zu konzentriert.

### 6.6 `hierarchy_depth`

Tiefe der lesbaren Primärstruktur.

Vorschlag:

- Mindestziel für größere Importe: `>= 2` lesbare Ebenen
- bei umfangreichen Bulk-Runs mit `> 12` neuen Knoten: Ziel `2–4` Ebenen

### 6.7 `crossing_pressure`

Proxy-Metrik für die visuelle Belastung durch Kantenkreuzungen, lange Querbezüge und stark gebündelte Sternmuster.

Vorschlag:

- unkritisch: Primärstruktur klar erkennbar, laterale Kanten visuell nachgeordnet
- warnen: Primärstruktur nur noch mit Mühe erkennbar
- kritisch: Kantenbild dominiert stärker als Knotenhierarchie

Hinweis:

Diese Metrik muss anfangs heuristisch sein. Für den Produktstart reicht eine grobe Belastungsbewertung pro Teilgraph statt exakter Crossing-Zählung.

### 6.8 `label_density`

Maß für gleichzeitig sichtbare Textmenge pro Canvas-Ausschnitt.

Vorschlag:

- unkritisch: Titel klar scannbar, Kurztexte nur selektiv sichtbar
- warnen: mehrere benachbarte Labels konkurrieren sichtbar um Aufmerksamkeit
- kritisch: Knotentitel und Vorschautexte überlagern die Strukturwahrnehmung

Interpretation:

Diese Metrik ist nicht nur eine Funktion der Knotenzahl, sondern auch der gewählten Zoomstufe und des Fokuskontexts.

### 6.9 `mental_map_delta`

Maß dafür, wie stark sich Positionen und sichtbare Hauptbeziehungen zwischen zwei Zuständen ändern.

Vorschlag:

- niedrig: nur lokaler Bereich verschoben
- mittel: Teilgraph umgeordnet, globale Orientierung bleibt erhalten
- hoch: viele zuvor stabile Positionen ändern sich gleichzeitig

Ziel:

Optimierungen sollen lokale Verbesserungen bevorzugen und globale Neuordnung nur dann auslösen, wenn der Readability-Gewinn deutlich höher ist.

---

## 7. Verhältnis von Knotenzahl und Knotenumfang

Die zentrale Designfrage lautet nicht:

> Soll das System lieber wenige oder viele Knoten erzeugen?

Sondern:

> Welcher Zuschnitt erzeugt bei gegebener Informationsmenge die beste menschliche Lesbarkeit?

### 7.1 Grundannahme

Ein Mensch verträgt in vielen Fällen **mehr Inhalt pro Knoten** besser als **zu viele parallele Knoten im Gesamtgraphen**.

Daraus folgen drei Regeln:

1. Ein Knoten darf lieber ein vollständiges Teilthema tragen als nur einen einzelnen Detailgedanken.
2. Sehr kurze Knoten sollen nicht inflationär entstehen.
3. Ein einzelner Knoten darf aber auch nicht zum unstrukturierten Sammelcontainer werden.

### 7.2 Zielbild

Das System soll auf ein **balanciertes Mittel** optimieren:

1. so wenige Knoten wie möglich,
2. so viele Knoten wie nötig,
3. und pro Knoten genug Inhalt, um eine sinnvolle Denkeinheit zu bilden.

### 7.3 Konsequenz für Bulk-Ingestion

Bulk soll nicht nur fragen:

1. Ist ein Chunk fachlich eigenständig?
2. Gibt es dafür einen Typ?

Bulk soll zusätzlich fragen:

1. Erzeugt ein eigener Knoten hier echte Lesbarkeit?
2. Oder ist ein Merge mit thematischen Geschwistern lesbarer?
3. Oder braucht die Struktur zuerst einen Zwischenknoten?

---

## 8. Heutige Lage im bestehenden System

Die aktuelle Implementierung optimiert bereits einige Vorbedingungen, aber noch nicht das Gesamtziel.

### 8.1 Was heute bereits in der Ingestion passiert

1. Markdown wird strukturell entlang `H1/H2` gechunked.
2. Zu große Segmente werden an Absatzgrenzen gesplittet.
3. Zu kleine Segmente werden mit Nachbarn zusammengeführt.
4. Match-Plan-Einträge werden über Breakdown-Gruppen teilweise zusammengeführt.
5. Mehrere Chunks derselben Gruppe können in einem neuen Knoten landen.

### 8.2 Was heute bereits in Visualisierung und Interaktion vorhanden ist

Die Produktbasis ist in diesem Bereich stärker als ein reines Zukunftskonzept vermuten lässt.

Bereits vorhanden sind insbesondere:

1. semantische Zoomstufen mit unterschiedlicher Informationsdichte,
2. icon-only und kompakte Darstellungen für kleine Zoomlevel,
3. Vorschautexte und Detailinhalte erst in höheren Zoomstufen,
4. serverseitige Focus-Slices über `focus_node_id`,
5. Focus Mode mit Hervorhebung relevanter Nachbarschaft und Dimmung des Rests,
6. Mini-Map zur Orientierung in größeren Graphen,
7. fokuszentriertes Reorder mit Undo,
8. Document View sowie Split- und Merge-Preview für strukturelle Eingriffe.

Das ist wichtig, weil damit Teile von Progressive Disclosure, Focus+Context und kontrollierter Reorganisation bereits umgesetzt sind.

### 8.3 Was heute noch fehlt

1. Kein explizites Ziel für maximale Geschwisterzahl pro Ebene.
2. Kein explizites Ziel für sichtbare Nachbarschaft pro Knoten.
3. Kein globales Balancing der Knotengrößen innerhalb eines Runs.
4. Kein Mechanismus, der bei zu breiten Ebenen automatisch Zwischenknoten einzieht.
5. Kein explizites Anti-Sternmuster für hohe Ankerkonzentration.
6. Kein explizites Ziel für Kantenkreuzungsreduktion oder visuelle Kantenlast.
7. Kein eigener Analyzer für Label-Dichte oder Textüberlagerung im Canvas.
8. Keine explizite Metrik für Mental-Map-Stabilität bei automatischer Optimierung.
9. Keine automatische Cluster- oder Hierarchie-Neubildung für Bestandsgraphen.

### 8.4 Praktische Folge

Das System erzeugt heute bereits bessere Knoten und bessere Anker als zuvor, und die Visualisierung enthält schon mehrere Hilfen für Orientierung und Fokus.

Was noch fehlt, ist die gemeinsame Optimierungslogik darüber: Wann genau ein Bereich zu breit, zu dicht, zu kantenlastig oder zu instabil wird, und welche Strukturmaßnahme daraus folgen soll.

---

## 9. Struktur-Operationen

Zur Verbesserung der Readability braucht AIBoard einen kleinen Satz wiederverwendbarer Struktur-Operationen.

### 9.1 Merge Short Siblings

Mehrere sehr kurze Geschwisterknoten werden zu einem gemeinsamen Knoten zusammengeführt, wenn sie thematisch stark zusammengehören.

Ziel:

Weniger Mini-Knoten, höhere inhaltliche Dichte.

### 9.2 Split Oversized Node

Ein zu großer Knoten wird entlang natürlicher Strukturgrenzen in mehrere Teilknoten geteilt.

Ziel:

Lesbarkeit erhöhen, ohne in atomare Mini-Knoten zu zerfallen.

### 9.3 Introduce Cluster Node

Wenn zu viele Geschwisterknoten parallel entstehen, wird eine Zwischenebene eingeführt.

Beispiel:

Statt 18 direkten Kindern eines Konzeptknotens entstehen drei Clusterknoten mit jeweils 5–7 Kindern.

### 9.4 Re-Anchor Nodes

Knoten werden auf besser passende Strukturanker verteilt, wenn die Ankerkonzentration zu hoch wird.

### 9.5 Promote Structure Node

Ein bestehender inhaltsreicher Knoten kann zum sichtbaren Strukturknoten für einen Abschnitt werden, wenn er fachlich als Oberbegriff taugt.

### 9.6 Downweight Lateral Edges

Querbezüge bleiben erhalten, werden aber nicht als Primärstruktur behandelt.

---

## 10. Entscheidungslogik für Bulk-Ingestion

Für Bulk-Ingestion wird folgende Reihenfolge vorgeschlagen.

### 10.1 Schritt 1: Inhaltlich sinnvolle Einheiten bilden

Chunks und Breakdown-Gruppen bleiben der erste fachliche Zuschnitt.

### 10.2 Schritt 2: Lesbarkeitsprüfung vor Knotenerzeugung

Vor finaler Erzeugung neuer Knoten prüft das System:

1. Wie viele neue Geschwister würden auf derselben Ebene entstehen?
2. Wie groß wären die geplanten Knoten?
3. Würde ein einzelner Zielanker zu viele neue Kinder bekommen?
4. Gibt es sehr kurze geplante Knoten, die thematisch mergebar sind?

### 10.3 Schritt 3: Strukturanpassung

Je nach Ergebnis werden folgende Anpassungen vorgenommen:

1. kurze Geschwister mergen,
2. Clusterknoten einziehen,
3. Anchors besser verteilen,
4. übergroße Knoten vor Erzeugung splitten.

### 10.4 Schritt 4: Erzeugung des finalen Graph-Layouts

Erst danach werden Nodes, Artifacts und Kanten final geschrieben.

---

## 11. Entscheidungslogik für bestehende Graphen

Für bestehende Graphen ist dieselbe Logik nutzbar, aber vorsichtiger.

### 11.1 Analysephase

Das System berechnet zunächst nur die Readability-Metriken auf Teilgraphen.

### 11.2 Finding-Typen

Typische Findings:

1. Ebene zu breit
2. Anker überlastet
3. Knoten zu klein
4. Knoten zu groß
5. Größenverteilung unausgeglichen
6. Querbezüge dominieren die Primärstruktur
7. Kantenbild überlagert die Hierarchie
8. Sichtbare Labels sind zu dicht
9. Optimierung würde zu viel räumliche Stabilität zerstören

### 11.3 Vorschlagsphase

Aus Findings entstehen konkrete Strukturvorschläge.

Beispiele:

1. „Diese 11 Knoten zu Cluster A/B/C gruppieren“
2. „Diese 3 sehr kurzen Knoten zusammenführen“
3. „Diesen Sammelknoten entlang der Unterüberschriften teilen“
4. „Diese 6 Knoten auf mehrere passendere Oberknoten umhängen“

### 11.4 Apply-Modus

Je nach Risiko kann ein Vorschlag:

1. automatisch angewendet,
2. zur Bestätigung vorgeschlagen,
3. oder nur als Review-Finding angezeigt werden.

### 11.5 Aktueller Funktionsstand v1

Stand März 2026 ist für bestehende Graphen ein erster, aber bewusst begrenzter v1-Unterbau vorhanden.

Bereits funktionsfähig sind insbesondere:

1. ein mehrstufiger Optimize-Run mit den Stages `context_balance`, `text_balance` und `edge_optimize`,
2. ein Plan-Lifecycle mit `optimize/run`, `optimize/plans/{plan_id}` und selektivem `apply` über `change_id`,
3. Readability-Analysesignale und Reserved-Field-Policy-Hinweise auf Change- oder Stage-Ebene,
4. Split- und Merge-Preview als separate, nicht destruktive Vorschaupfade,
5. fokuszentriertes Reorder mit Undo für bestehende Graphen,
6. Frontend-API-Verträge für Optimize-Run, Plan-Abruf und Apply.

Der aktuelle v1-Unterbau ist damit stark genug für reviewbare Vorschläge auf Basis der vorhandenen Optimize-Stages, aber noch nicht für das vollständige Zielbild dieses Konzepts.

### 11.6 Aktuelle Begrenzungen und fehlende Funktionalität

Für das größere Zielbild fehlen Stand März 2026 weiterhin mehrere Bausteine.

Noch nicht oder nur teilweise vorhanden sind:

1. persistente Optimize-Pläne über Prozess- oder Restart-Grenzen hinweg; der heutige Plan-Lifecycle ist an einen in-memory Store gebunden,
2. ein einheitlicher Review-Envelope über alle Vorschlagstypen; Merge-/Split-Preview und Optimize-Changes leben noch in getrennten Payload-Formen,
3. ein durchgängig schreibender Apply-Pfad für Strukturänderungen; der heutige Optimize-Apply ist für den allgemeinen Fall noch intent-orientiert und nicht für alle Vorschlagstypen echt mutierend,
4. vollwertige Vorschlags- und Apply-Unterstützung für Merge, Split, Cluster und Re-Anchor in bestehenden Graphen,
5. eine produktive Review-Oberfläche im Workbench-Kontext, die Optimize-Pläne mit Vorher/Nachher, Risiko und Reserved-Field-Signalen breit nutzbar macht,
6. eine explizite Metrik wie `mental_map_delta` mit Schwellenwerten und klarer Reaktion bei Überschreitung,
7. ein gemeinsames Modell dafür, welche Changes `review_only`, `manual_apply` oder `direct_apply` sind,
8. visuelle Readability-Cues, die systematisch Primärstruktur, laterale Kanten und Label-Dichte im Workbench-Rendering priorisieren.

Praktisch heißt das:

1. Das System kann heute schon Findings und erste Vorschläge erzeugen.
2. Es kann aber das in diesem Konzept beschriebene Refactoring bestehender Graphen noch nicht in voller Breite reviewbar und echt mutierend tragen.
3. Das realistische v1-Inkrement konzentriert sich deshalb zuerst auf `context_balance`, `text_balance`, bestehende Readability-Signale und lokale Stabilität statt auf vollständige Strukturreorganisation.

---

## 12. Safety, Review und Undo

Strukturoptimierung darf nicht zur stillen semantischen Verfälschung werden.

Deshalb gelten folgende Regeln:

1. Kanten-Umbauten mit hoher Tragweite brauchen Undo.
2. Split-/Merge-Aktionen müssen in ihrer Herleitung nachvollziehbar bleiben.
3. Bei Bestandsgraphen sollen Änderungen standardmäßig als Vorschläge beginnen.
4. Bei Bulk-Ingestion darf aggressiver optimiert werden als bei bestehenden Graphen.
5. Die Primärstruktur darf verbessert werden, aber Querwissen darf nicht unbemerkt verloren gehen.
6. Automatische Reorder dürfen die Mental Map nicht unnötig zerstören.

Dieses Konzept passt deshalb eng zu Human Checkpoints und Trace-/Undo-Mechanismen.

---

## 13. Visualisierungsprinzipien

Neben Strukturmetriken gelten für die Darstellung vier konkrete Produktprinzipien.

### 13.1 Primärstruktur zuerst sichtbar machen

Die wichtigste Hierarchie eines Teilgraphen muss ohne Lesen jeder einzelnen Kante erkennbar sein.

Konsequenzen:

1. Primärkanten visuell priorisieren,
2. laterale Kanten zurücknehmen,
3. Sternmuster und Kreuzungsballungen aktiv entschärfen.

### 13.2 Information nach Zoom und Fokus staffeln

Überblick, Arbeitsansicht und Detailansicht brauchen unterschiedliche Informationsdichten.

Konsequenzen:

1. kleine Zoomstufen zeigen Struktur statt Volltext,
2. mittlere Zoomstufen zeigen Titel plus knappe Vorschau,
3. Detailstufen zeigen Text, Metadaten und Bearbeitungsindikatoren,
4. Fokusansichten reduzieren irrelevante Umgebung.

### 13.3 Labels müssen die Struktur unterstützen, nicht verdecken

Texte im Graphen sind Hilfsmittel zur Orientierung, kein Ersatz für Dokumentansichten.

Konsequenzen:

1. Volltexte nur selektiv im Canvas,
2. Titel und Kurztexte priorisieren,
3. bei hoher Dichte lieber weniger Text gleichzeitig sichtbar machen als mehr.

### 13.4 Reorganisation muss nachvollziehbar bleiben

Automatische oder halbautomatische Strukturverbesserung braucht räumliche Kontinuität.

Konsequenzen:

1. lokale Umordnung vor globalem Re-Layout,
2. Undo immer verfügbar,
3. Strukturänderungen mit klarer Herleitung und Vorschau.

---

## 14. Evaluation und Erfolgskriterien

Der Erfolg des Modells soll nicht nur qualitativ, sondern auch messbar beurteilt werden.

### 14.1 Strukturelle Kennzahlen

1. Rückgang von Ebenen mit `> 9` Geschwistern
2. Rückgang von Knoten mit `visible_degree > 10`
3. Rückgang hoher Ankerkonzentration
4. geringerer Anteil sehr kurzer Knoten
5. geringerer Anteil kritisch überlanger Knoten
6. Rückgang auffälliger Crossing- oder Kantenlast-Findings
7. Rückgang überdichter Label-Situationen in Standardansichten
8. geringer `mental_map_delta` bei lokalen Optimierungen

### 14.2 Nutzungsnahe Kennzahlen

1. schnellere Orientierung in neuen Graphen
2. weniger manuelle Reorganisation nach Bulk-Importen
3. höhere Akzeptanz automatisch erzeugter Strukturen
4. geringerer Bedarf an manueller Split-/Merge-Nacharbeit
5. weniger Zoom- und Pan-Wechsel bis zur Identifikation relevanter Teilstrukturen

### 14.3 Referenzfall

`docs/konzept-all.md` ist ein guter Referenzfall, weil das Dokument groß, heterogen und hierarchisch reich genug ist, um sowohl Bulk-Ingestion als auch Readability-Probleme sichtbar zu machen.

---

## 15. Empfohlene Umsetzung in Phasen

### 15.1 Phase A: Analyzer

Zuerst werden nur Metriken und Findings berechnet.

Ziel:

Transparenz darüber, wo Graphen unlesbar werden.

### 15.2 Phase B: Bulk-Heuristiken

Danach fließen die Regeln in die Bulk-Ingestion ein.

Ziel:

Neue Graphen entstehen von Anfang an lesbarer.

### 15.3 Phase C: Vorschlagsbasierte Graph-Optimierung

Bestehende Graphen bekommen eine Review- oder Refactor-Funktion für Strukturverbesserung.

### 15.4 Phase D: UI-Integration

Die UI kann Findings, Clusterempfehlungen und Strukturprobleme sichtbar machen.

Sie baut dabei auf bereits vorhandenen Mechaniken wie Semantic Zoom, Focus-Slices, Mini-Map, Reorder mit Undo sowie Split-/Merge-Preview auf, statt diese neu zu erfinden.

---

## 16. Offene Fragen

1. Sollen die Default-Grenzwerte tenantweit konfigurierbar sein?
2. Welche Kantenarten zählen voll für `visible_degree`, welche nur teilweise?
3. Wann darf das System bei Bestandsgraphen ohne Bestätigung mergen oder splitten?
4. Sollen Strukturknoten eigenständige Artefakte sein oder rein graphische Hilfsknoten?
5. Wie eng soll Readability mit Domainpack-Regeln gekoppelt werden?
6. Welche heuristische Näherung reicht anfangs für `crossing_pressure`, bevor ein komplexerer Layout-Analyzer nötig wird?
7. Welche lokalen Veränderungen sind noch mental-map-stabil, welche brauchen zwingend Vorschau?

---

## 17. Fazit

Graph Readability ist kein Bulk-Sonderthema, sondern ein allgemeines Qualitätsmerkmal des Produkts.

Das vorgeschlagene Zielmodell verbindet:

1. Grenzwerte für lesbare Graphbreite,
2. Balancing zwischen Knotenzahl und Knotenumfang,
3. Visualisierungsprinzipien für Fokus, Zoom und Label-Dichte,
4. gemeinsame Struktur-Operationen,
5. und einen einheitlichen Rahmen für Bulk-Ingestion und Bestandsoptimierung.

Damit wird Graph-Struktur nicht nur fachlich korrekt, sondern auch für Menschen aktiv gestaltbar.