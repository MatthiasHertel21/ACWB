# AI Workbench — Features aus Nutzersicht

Stand: 9. April 2026  
Status: aktuell für implementierte, manuell prüfbare Produktfunktionen inklusive Empty-State-Onboarding, Text/Context-Lifecycle, research-gestützter Artefaktgenerierung, Bulk-Review, Graph-Optimierung v1, Graph-Collaboration-MVP, Projektkarten & Hub, Registry als Operations Center, Navigationsvertrag & Command Palette, KI-Authoring-Arbeitsbereiche, Executable Skills, Team Pulse & Governance, Projektwissen & RAG, Test Center (Claudify-Wave C5–C11)

## Zweck dieses Dokuments

Dieses Dokument beschreibt **implementierte Features bzw. Featuregruppen aus Sicht des Benutzers**.

Es beantwortet pro Featuregruppe vier Fragen:

1. **Was kann das Feature?**
2. **Was nutzt es mir?**
3. **Wie aktiviere ich es in der UI oder im normalen Arbeitsfluss?**
4. **Worauf sollte ich bei manuellen Tests und inhaltlichen Durchsprachen achten?**

Das Dokument ist bewusst **nicht sprintzentriert**, sondern folgt der Benutzersicht.  
Reine Backend-, Migrations-, Observability- oder Refactoring-Themen sind nur enthalten, wenn sie für den Benutzer sichtbar oder direkt erlebbar sind.

---

## 1. Einstieg & Tutorial

**Typisches Nutzungsbild:** Diese Featuregruppe deckt die ersten Minuten im Produkt ab. Ein neuer oder zurückkehrender Nutzer wird nicht nur begrüßt, sondern kontextbezogen in die wichtigsten Grundbewegungen der Workbench eingeführt: orientieren, einen Einstiegspunkt wählen, erste Aktionen ausführen und dabei schrittweise Sicherheit für den weiteren Umgang mit Graph, Chat und Overlay gewinnen.

### Was kann das Feature?
- Neues Onboarding mit Welcome Panel, Floating Tutorial Chip und Spotlight-Hinweisen.
- Tutorial-Schritte reagieren auf reale UI-Aktionen statt auf künstliche Demo-Flows.
- Bereits genutzte Funktionen können später sichtbar werdende Tutorial-Schritte rückwirkend erfüllen, statt nur streng als gerade aktiver Schritt zu zählen.
- Abschluss- und Fortschrittszustände werden sichtbar gemacht.
- Das Tutorial kann in den Einstellungen sichtbar zurückgesetzt und erneut gestartet werden.

### Was nutzt es mir?
- Ich finde schneller in das Produkt hinein.
- Die ersten wichtigen Handlungen sind geführt, ohne dass ich das ganze System kennen muss.
- Das Produkt erklärt sich stärker aus der Nutzung heraus.
- Ich verliere keinen Fortschritt, nur weil ich eine Funktion vor dem gerade sichtbaren Tutorial-Schritt schon benutzt habe.
- Ich kann das Onboarding später bewusst noch einmal durchlaufen, ohne andere Einstellungen zurückzusetzen.

### Wie aktiviere ich es in der UI?
- Nach dem Einstieg in einen neuen oder wenig genutzten Workspace.
- Über das Welcome Panel.
- Über den Floating Tutorial Chip.
- Durch Ausführen typischer Anfangsaktionen in Graph, Chat und Overlay.
- Über Einstellungen → `Onboarding-Tutorial` → `Tutorial zurücksetzen`, wenn der Flow neu gestartet werden soll.

### Worauf bei manuellen Tests achten?
- Erscheint das Welcome Panel zum richtigen Zeitpunkt?
- Ist der Tutorial Chip sichtbar, aber nicht störend?
- Lösen relevante Aktionen die passenden Tutorial-Schritte aus?
- Werden bereits genutzte Funktionen sauber als erfüllt erkannt, sobald der passende Schritt sichtbar wird?
- Setzt `Tutorial zurücksetzen` Fortschritt, Welcome-Zustand und sichtbare Tutorial-Hinweise zurück, ohne andere UI-Präferenzen zu verlieren?
- Wirkt das Onboarding eher hilfreich als gamifiziert oder überladen?

**Relevante Umsetzung:** SPRINT-2.11, SPRINT-3.5

---

## 2. Chat → Graph → Artefakt

**Typisches Nutzungsbild:** Diese Featuregruppe ist der zentrale Arbeitsfluss der Workbench. Nutzer geben einen fachlichen Impuls oder Änderungswunsch in natürlicher Sprache ein, sehen die Auswirkung unmittelbar im Graph und können das Ergebnis dann im Artefakt-Overlay prüfen, weiterbearbeiten oder freigeben.

### Was kann das Feature?
- Chat-Eingaben erzeugen oder verändern Artefakte und Graph-Struktur.
- Die Workbench verbindet Chat, Graph und Detail-Overlay zu einem durchgehenden Flow.
- Undo/Redo ermöglicht kontrolliertes Ausprobieren.

### Was nutzt es mir?
- Ich arbeite in natürlicher Sprache, ohne zuerst Formulare oder Templates lernen zu müssen.
- Ergebnisse landen direkt strukturiert im Arbeitskontext.
- Fehler oder unerwünschte Änderungen lassen sich schnell zurücknehmen.

### Wie aktiviere ich es in der UI?
- Nachricht im Chat schreiben.
- Knoten im Graph anklicken, um das Artefakt-Overlay zu öffnen.
- Änderungen über Chat, Kontextmenü oder Overlay-Aktionen auslösen.
- Undo/Redo bei eingeblendeter Option nutzen.

### Worauf bei manuellen Tests achten?
- Entsteht aus dem Chat eine nachvollziehbare Struktur im Graph?
- Ist klar, welches Artefakt gerade gemeint oder verändert wird?
- Sind Undo/Redo verlässlich und verständlich?
- Wirkt der Übergang zwischen Chat, Graph und Overlay schnell und konsistent?

**Relevante Umsetzung:** Kern-Workbench, SPRINT-3.16, SPRINT-4.13, SPRINT-4.17

---

## 3. Artefakt-Overlay & Freigabe

**Typisches Nutzungsbild:** Diese Featuregruppe beschreibt den Moment, in dem aus einem Knoten ein konkret prüfbarer Arbeitsgegenstand wird. Nutzer öffnen ein Artefakt, lesen oder überarbeiten Inhalte, treffen Freigabeentscheidungen und justieren bei Bedarf den Typ, ohne den Arbeitskontext verlassen zu müssen.

### Was kann das Feature?
- Artefakte können im Overlay vollständig gelesen, bearbeitet und freigegeben werden.
- Der Freigabestatus ist visuell verdichtet und schneller bedienbar.
- Der Artefakttyp kann direkt im Overlay eingesehen und geändert werden.

### Was nutzt es mir?
- Ich kann Inhalte an einer Stelle prüfen und entscheiden.
- Freigabe ist schneller und weniger visuell überladen.
- Typanpassungen brauchen keinen Umweg über technische UI-Elemente.

### Wie aktiviere ich es in der UI?
- Knoten im Graph öffnen.
- Freigabe-Icon direkt unter bzw. nahe der Headline nutzen.
- Typ-Chip anklicken, um das Wechsel-Modal zu öffnen.

### Worauf bei manuellen Tests achten?
- Ist die Freigabe ohne Texterklärung trotzdem eindeutig verständlich?
- Öffnet der Typ-Chip zuverlässig ein Auswahl-Modal?
- Sind Typwechsel verständlich und sicher?
- Ist die Overlay-Oberfläche ruhiger und fokussierter als zuvor?

**Relevante Umsetzung:** SPRINT-4.13, SPRINT-4.17

---

## 4. Ask Me: adaptives Interview, Inline-Aktionen & Content-Bootstrap

**Typisches Nutzungsbild:** Diese Featuregruppe ist für Situationen gedacht, in denen ein Nutzer noch keinen fertigen Prompt oder keinen vollständigen Inhalt hat. Statt alles auf einmal formulieren zu müssen, arbeitet sich der Nutzer über Fragen, Vorschläge und kleine Entscheidungen zu einem belastbaren ersten Artefakt oder nächsten Arbeitsschritt vor.

### Was kann das Feature?
- `Ask Me` führt adaptive Interviews zur Artefakterstellung.
- Während der Session können Inline-Aktionsvorschläge erscheinen.
- Nach ausreichendem Interview-Kontext kann direkt Inhalt erzeugt werden.
- Nach Abschluss wird der Qualitätsstatus neu bewertet.

### Was nutzt es mir?
- Ich kann ein Artefakt schrittweise aufbauen, auch wenn ich das Ziel noch nicht vollständig formuliert habe.
- Das System schlägt passende nächste Strukturaktionen vor.
- Aus beantworteten Fragen entsteht direkt verwertbarer Inhalt.

### Wie aktiviere ich es in der UI?
- Im Artefakt-Overlay oder im passenden Arbeitskontext den `Ask Me`-Button nutzen.
- Fragen beantworten oder Antwortoptionen anklicken.
- Inline-Aktionskarten bestätigen oder überspringen.
- Nach genügend Antworten den Button `Inhalt generieren` nutzen.

### Worauf bei manuellen Tests achten?
- Sind die Fragen relevant und anschlussfähig?
- Funktionieren Antwortoptionen ohne unnötige Wartezeit?
- Sind Inline-Aktionen verständlich und ungefährlich?
- Erzeugt `Inhalt generieren` einen brauchbaren ersten Inhalt?
- Wirkt das Abschluss-Banner dezent und nicht störend?

**Relevante Umsetzung:** SPRINT-4.2, SPRINT-4.11, SPRINT-4.17

---

## 5. Guided Creation über Domainpacks

**Typisches Nutzungsbild:** Diese Featuregruppe hilft beim strukturierten Start in ein neues Board oder in eine neue fachliche Teilstruktur. Statt bei null zu beginnen, orientiert sich die Oberfläche am aktiven Domainpack und bietet einen domänenspezifischen Einstieg mit passenden Leittypen und Folgeartefakten an.

### Was kann das Feature?
- Beim Erstellen eines neuen Graphen werden passende Leit-Artefakt-Typen vorgeschlagen.
- Aus dem gewählten Leit-Typ kann direkt ein erstes Graph-Gerippe erzeugt werden.
- Beim Anlegen von Child-Artefakten erscheinen typabhängige Vorschläge (`required` / `recommended`).
- Ein generischer Fallback bleibt immer verfügbar.
- Die UI spricht in der Terminologie des aktiven Domainpacks.
- Leere Graphen zeigen statt einer blanken Fläche ein Einstiegs-Panel mit zwei klaren Pfaden: Domainpack-Katalog öffnen oder Ask-Me-Interview starten.
- Bereits aktive Domainpacks werden im Einstiegs-Panel direkt sichtbar gemacht, ohne dass erst der Preferences-Dialog geöffnet werden muss.

### Was nutzt es mir?
- Ich muss die Fachstruktur nicht auswendig kennen.
- Ich starte schneller in domänenspezifische Boards.
- Das System hilft mir, fachlich passende nächste Artefakte zu wählen.
- Ich bekomme in einem leeren Graphen sofort einen verständlichen ersten Schritt statt eines unkommentierten leeren Canvas.

### Wie aktiviere ich es in der UI?
- Neuen Graphen anlegen.
- Im Create-Dialog einen Leit-Artefakt-Typ wählen oder bewusst generisch starten.
- Bei `Kind hinzufügen` bzw. Child-Erstellung die vorgeschlagenen Typen nutzen.
- In einem leeren Graphen das Einstiegs-Panel verwenden und entweder `Katalog öffnen` oder `Ask Me` wählen.

### Worauf bei manuellen Tests achten?
- Sind die Leit-Typen für das aktive Domainpack sinnvoll?
- Erzeugt die Auswahl ein nachvollziehbares erstes Gerippe?
- Sind Child-Vorschläge im Kontext des Parent-Artefakts plausibel?
- Bleibt der generische Pfad immer sichtbar und erreichbar?
- Führt `Katalog öffnen` wirklich zuerst in den Artefakt-Katalog des gewählten Domainpacks statt sofort ein Artefakt anzulegen?
- Sind aktive Domainpacks im Empty-State direkt korrekt vorgeladen?

**Relevante Umsetzung:** SPRINT-4.12

---

## 6. Dateien, Vorschau, OCR und Artefaktkontext

**Typisches Nutzungsbild:** Diese Featuregruppe verbindet Artefakte mit realem Quellmaterial. Nutzer laden Dateien direkt am relevanten Artefakt hoch, prüfen die Extraktion in der Vorschau und nutzen die Inhalte anschließend implizit als zusätzlichen Kontext für Chat, Bearbeitung und Recherche.

### Was kann das Feature?
- Artefakte besitzen einen Files-Tab mit Upload, Statusanzeige, Vorschau und Löschfunktion.
- Unterstützte Dateien werden als zusätzlicher Arbeitskontext für Antworten und Bearbeitung genutzt.
- OCR extrahiert Text aus Bilddateien.
- Usage-Ansichten zeigen, wo eine Datei bereits verwendet wurde.

### Was nutzt es mir?
- Ich kann Quellenmaterial direkt am relevanten Artefakt ablegen.
- KI-Antworten und Überarbeitungen basieren stärker auf realen Dokumenten.
- Auch gescannte oder bildbasierte Informationen werden nutzbar.

### Wie aktiviere ich es in der UI?
- Artefakt öffnen.
- In den Files-Tab wechseln.
- Datei hochladen.
- Vorschau oder Usage-Ansicht in derselben Oberfläche nutzen.

### Worauf bei manuellen Tests achten?
- Sind Statuswechsel verständlich (`queued`, `running`, `done`, `failed`)?
- Werden hochgeladene Dateien in späteren Chat-Antworten erkennbar berücksichtigt?
- Funktioniert OCR bei typischen Bildern robust genug?
- Ist klar, wo eine Datei bereits wiederverwendet wurde?

**Relevante Umsetzung:** SPRINT-RAG-3, SPRINT-3.19

---

## 7. Websuche, Deep Search und Hybrid Search im Chat

**Typisches Nutzungsbild:** Diese Featuregruppe erweitert den Chat von einer reinen Antwortoberfläche zu einem Recherchearbeitsplatz. Nutzer können spontane Webfragen, mehrstufige Tiefenrecherche und die Kombination aus internem Wissensbestand und externen Quellen in demselben Gesprächsfluss nutzen.

### Was kann das Feature?
- Der Chat kann externe Websuche nutzen.
- Komplexe Recherchen können mit Deep Search über mehrere Suchrunden vertieft werden.
- Interne und externe Quellen können zu Hybrid Search kombiniert werden.
- Interne Treffer werden gegenüber Webtreffern priorisiert, wenn passende Quellen vorhanden sind.
- Google Mail kann als interne Recherchequelle direkt in den Chat- und Deep-Search-Pfad einfließen.
- In der Quellen-Transparenz unter der Antwort erscheinen Mail-, Web- und Datei-Treffer gemeinsam als Quelle-Chips.
- Quellen aus dieser Transparenzleiste können mit einem Klick direkt als Beleg oder Datei am Zielartefakt übernommen werden.

### Was nutzt es mir?
- Ich bekomme fundiertere Antworten bei offenen oder recherchestarken Fragen.
- Komplexe Suchanfragen liefern breitere und belastbarere Ergebnisse.
- Eigene Wissensquellen und Webwissen erscheinen im selben Arbeitsfluss.
- Relevante E-Mails verschwinden nicht mehr außerhalb des Rechercheflusses, sondern werden wie andere Quellen direkt im Chat nutzbar.
- Quellen können ohne Copy-Paste sofort ins Artefakt übernommen werden.

### Wie aktiviere ich es in der UI?
- Normale Recherchefrage im Chat stellen.
- Für besonders tiefe Recherche `/deep` im Chat verwenden.
- Hybrid Search wirkt automatisch, wenn interne Quellen bzw. Connectoren vorhanden sind.
- Wenn ein Google-Mail-Connector aktiv ist, wird Gmail bei passenden Rechercheanfragen automatisch als interne Quelle mit abgefragt.
- Quellenchips unter der Antwort können direkt geöffnet oder per Klick als Quelle bzw. Datei übernommen werden.

### Worauf bei manuellen Tests achten?
- Werden Suchergebnisse nachvollziehbar besser statt nur länger?
- Verbessert `/deep` die Antwort bei komplexen Fragen sichtbar?
- Wirken interne Quellen bevorzugt, wenn sie relevant sind?
- Bleibt die Antwort trotz mehrstufiger Suche gut lesbar und handlungsorientiert?
- Tauchen Mail-Treffer in der Quellenliste sichtbar auf, auch wenn sie keine URL haben?
- Funktioniert die Ein-Klick-Übernahme aus den Quellenchips für Web-, Mail- und Datei-Treffer konsistent?

**Relevante Umsetzung:** SPRINT-4.14, SPRINT-4.15, SPRINT-4.16

---

## 8. Faktensichere Tabellenrecherche

**Typisches Nutzungsbild:** Diese Featuregruppe ist für tabellarische Wissensarbeit gedacht, bei der jede Zeile als eigener Recherchefall behandelt werden muss. Nutzer können Tabellen nicht nur formatieren, sondern mit kontrollierter Vorsicht vervollständigen lassen, ohne dass das System unsichere Fakten zu aggressiv ergänzt.

### Was kann das Feature?
- Tabellen können gezielt pro Zeile bzw. Entity recherchiert und vervollständigt werden.
- Das System verhindert stärker, dass bei fehlenden Fakten Personen, URLs oder Unternehmensdaten erfunden werden.
- Vorher erfolglose Suchläufe werden in der nächsten Bearbeitung berücksichtigt.

### Was nutzt es mir?
- Tabellenpflege wird belastbarer.
- Falsche Einträge oder Halluzinationen werden seltener.
- Rechercheaufwand verteilt sich intelligenter auf einzelne Zeilen statt auf eine unscharfe Gesamtsuche.

### Wie aktiviere ich es in der UI?
- Markdown-Tabelle in einem Artefakt anlegen oder öffnen.
- Im Chat eine Vervollständigungs- oder Rechercheanweisung zur Tabelle geben.

### Worauf bei manuellen Tests achten?
- Reagiert das System zeilenweise statt global auf die Tabelle?
- Bleiben leere Fakten eher leer statt erfunden ergänzt?
- Wirken Quellen sauber voneinander getrennt?
- Wird bei wiederholten erfolglosen Recherchen vorsichtiger formuliert?

**Relevante Umsetzung:** SPRINT-4.8, SPRINT-4.9

---

## 9. Splits, Strukturpflege und Graph-Optimierung

**Typisches Nutzungsbild:** Diese Featuregruppe greift, wenn Inhalte oder Graphen zu groß, zu dicht oder semantisch unsauber werden. Nutzer erhalten Vorschläge, um lange Artefakte sinnvoll aufzuteilen, Beziehungen zu erhalten und die Gesamtstruktur wieder lesbarer und bearbeitbarer zu machen.

### Was kann das Feature?
- Übergroße Artefakte können mit Vorschlägen in Teil-Artefakte gesplittet werden.
- Split-Vorgänge erhalten Hierarchien und Beziehungen sauber.
- Graph-Optimierung erzeugt reviewbare Vorschläge für `context_balance`, `text_balance` und `edge_optimize`.
- Für `text_balance` und `context_balance` gibt es eine Vorher-/Nachher-Ansicht mit selektivem Apply pro Change.
- Text- und Context-Rebalancing können nach Review als echte Mutation mit Undo ausgeführt werden; Edge-Optimierung bleibt in v1 review-only.
- Änderungen tragen sichtbare Risikostufen und einen `apply_mode`, damit die UI zwischen direkt anwendbaren und rein reviewbaren Vorschlägen unterscheidet.

### Was nutzt es mir?
- Lange, unübersichtliche Inhalte werden besser navigierbar.
- Der Graph bleibt verständlich und wartbar.
- Struktur- und Rebalancing-Probleme können systematisch statt manuell bereinigt werden.
- Ich sehe vor dem Anwenden, welche Text- oder Context-Blöcke tatsächlich verschoben würden.
- Review-only-Vorschläge werden nicht mit echten Mutationen verwechselt.

### Wie aktiviere ich es in der UI?
- Großes Artefakt öffnen.
- Split-Hinweis oder Split-Vorschau nutzen.
- Graph-bezogene Optimierungsaktion im Workbench-Kontext starten.
- Optimize-Review-Dialog prüfen, einzelne Changes auswählen und selektiv anwenden.

### Worauf bei manuellen Tests achten?
- Sind Split-Vorschläge semantisch sinnvoll?
- Bleibt nach dem Split die Parent-/Child-Struktur nachvollziehbar?
- Funktionieren Apply, Undo und Redo sauber?
- Verbessert eine Optimierung wirklich die Lesbarkeit oder nur die technische Struktur?
- Sind `review_only`, `manual_apply` und `direct_apply` im Dialog klar unterscheidbar?
- Werden bei `text_balance` und `context_balance` echte Daten geändert und ist Undo danach weiter möglich?
- Bleiben Edge-Vorschläge sichtbar, aber zu Recht nicht direkt anwendbar?

**Relevante Umsetzung:** SPRINT-RAG-4, SPRINT-3.14, SPRINT-3.15, SPRINT-7.4

---

## 10. Formate, Tabellen, Präsentationen und Connector-Embeds

**Typisches Nutzungsbild:** Diese Featuregruppe erweitert die Workbench über klassischen Fließtext hinaus. Nutzer arbeiten mit unterschiedlichen Darstellungs- und Bearbeitungsformen, binden externe Objekte sichtbar ein und können insbesondere Präsentationen als eigenständige, iterativ bearbeitbare Arbeitsobjekte behandeln.

### Was kann das Feature?
- Artefakte unterstützen mehrere Formate statt nur Markdown.
- Tabellen, Präsentationen und Embed-Referenzen werden spezifisch dargestellt.
- EPK-Artefakte (Ereignisgesteuerte Prozessketten) werden als vertikaler Prozessfluss mit Knoten und Kanten gerendert.
- Mermaid-Diagramme werden inline im Artefakt gerendert.
- Präsentationen können über Chat iterativ überarbeitet oder neu generiert werden.
- Externe Inhalte wie Sheets oder Slides können eingebunden und wieder gelöst werden.

### Was nutzt es mir?
- Ich kann in einem Arbeitsraum mit unterschiedlichen Inhaltsformen arbeiten.
- Externe Inhalte lassen sich sichtbar einbetten statt nur als Link ablegen.
- Präsentationen werden zu einem aktiv bearbeitbaren Arbeitsobjekt.

### Wie aktiviere ich es in der UI?
- Artefakt mit passendem Format öffnen.
- Präsentations-Tab bzw. Overlay-Aktionen nutzen.
- Google-Sheets- oder Slides-Link in den Artefakt-Body einfügen.
- Im anschließenden Inline-Banner `Einbinden + Speichern` wählen.

### Worauf bei manuellen Tests achten?
- Ist das Format am Knoten und im Overlay klar erkennbar?
- Sind read-only, indirect und direct Bearbeitung verständlich getrennt?
- Funktioniert `Neu generieren` bei Präsentationen nachvollziehbar?
- Ist `Loslösen` verständlich und verlustfrei?

**Relevante Umsetzung:** SPRINT-3.6, SPRINT-3.7, SPRINT-3.8, SPRINT-3.9, SPRINT-3.20, SPRINT-4.0

---

## 11. Verbindungen & externe Quellen

**Typisches Nutzungsbild:** Diese Featuregruppe beschreibt die Anbindung externer Systeme an die Workbench. Nutzer oder Admins verbinden Quellen, beobachten deren Status und machen Inhalte aus Drittsystemen für Suche, Kontextaufbau und eingebettete Arbeitsflüsse nutzbar.

### Was kann das Feature?
- Externe Verbindungen können eingebunden, aktualisiert und überwacht werden.
- Google Sheets und Google Slides sind als produktive Quellen im UI angebunden.
- Weitere Quellen wie interne Dokumente, Mail, Drive, SharePoint oder Kalender können für Such- und Wissenskontext genutzt werden.
- Google Mail ist als produktiver Connector angebunden und kann für Chat-Recherche und Hybrid Search genutzt werden.
- Für Gmail können pro Connector Suchfilter und Labels gespeichert werden, die in künftige Mail-Recherchen einfließen.

### Was nutzt es mir?
- Externes Wissen landet näher am Arbeitskontext.
- Aktualisierungen und Re-Syncs sind sichtbarer und kontrollierbarer.
- Eigene Datenquellen werden stärker in Antworten und Recherche eingebunden.
- Mail-Recherche kann auf das relevante Postfach, Labels oder typische Suchmuster eingegrenzt werden, statt jedes Mal neu formuliert zu werden.

### Wie aktiviere ich es in der UI?
- In den Settings bzw. Verbindungen-Bereich wechseln.
- Verbindung anlegen, verbinden, refreshen oder widerrufen.
- Alternativ Links direkt im Artefakt-Body einfügen, sofern Smart URL Ingest greift.
- Für Gmail im Verbindungen-Bereich den eigenen Mail-Connector öffnen und optional Suchfilter oder Labels hinterlegen.

### Worauf bei manuellen Tests achten?
- Ist der Verbindungsstatus klar sichtbar?
- Sind Refresh und Zeitplan verständlich?
- Ist erkennbar, wann externe Inhalte wirklich im Chat oder Artefaktkontext angekommen sind?
- Sind Fehlerfälle oder fehlende Berechtigungen verständlich genug erklärt?
- Greifen gespeicherte Gmail-Filter tatsächlich in späteren Recherchen?

**Relevante Umsetzung:** SPRINT-3.8, SPRINT-3.9, SPRINT-3.20, SPRINT-4.6, SPRINT-4.16

---

## 12. Sharing, Permalinks und Kollaboration

**Typisches Nutzungsbild:** Diese Featuregruppe deckt das Teilen und Wiederauffinden von Arbeitsständen ab. Nutzer können gezielt auf Graphen oder Artefakte verlinken, Inhalte kontrolliert extern freigeben und Zusammenarbeit auch dann ermöglichen, wenn nicht alle Beteiligten voll im selben Workspace arbeiten.

### Was kann das Feature?
- Graphen und Artefakte haben stabile Deep Links.
- Inhalte können per Share-Token read-only geteilt werden.
- Gast-Einladungen und Domain-Mapping erleichtern kollaborativen Zugriff.

### Was nutzt es mir?
- Inhalte sind bookmark- und teilbar.
- Externe Leser brauchen nicht sofort ein volles Konto.
- Kollaboration funktioniert strukturierter über Workspace- und Domain-Logik.

### Wie aktiviere ich es in der UI?
- Graph oder Artefakt öffnen.
- Share-Aktion nutzen.
- Im Share-Popover Scope und Laufzeit wählen.
- Einladungslink verschicken oder Domain-Mapping im Admin-Kontext nutzen.

### Worauf bei manuellen Tests achten?
- Öffnen Deep Links zuverlässig den richtigen Kontext?
- Sind Share-Scopes verständlich genug erklärt?
- Ist die read-only Ansicht nützlich, aber klar begrenzt?
- Funktionieren Invite- und Domain-Zuordnung nachvollziehbar?

**Relevante Umsetzung:** SPRINT-3.10, SPRINT-3.11, SPRINT-3.12

---

## 13. Registry, Review und Arbeitslisten

**Typisches Nutzungsbild:** Diese Featuregruppe unterstützt die eher operative Seite der Wissensarbeit. Nutzer verlassen den Einzelartefakt-Blick und wechseln in verdichtete Listenansichten, um Bestände zu sichten, Review-Rückstände abzuarbeiten, Freigaben schneller zu erteilen und Prioritäten klarer zu setzen.

### Was kann das Feature?
- Die Registry zeigt Artefakte dichter und besser filterbar.
- Freigabeaktionen können direkt aus Listen heraus erfolgen.
- Gruppierung, Sortierung und Metadaten machen Review-Arbeit effizienter.

### Was nutzt es mir?
- Ich bekomme schneller Überblick über offenen Review- oder Pflegebedarf.
- Massenaktionen sparen Klicks.
- Artefakte lassen sich besser priorisieren.

### Wie aktiviere ich es in der UI?
- Registry öffnen.
- Gruppierung, Sortierung oder Filter anpassen.
- Inline-Freigabe oder Bulk-Approve nutzen.

### Worauf bei manuellen Tests achten?
- Ist Informationsdichte hoch, aber noch gut lesbar?
- Sind Gruppierung und Sortierung verständlich?
- Fühlt sich Bulk-Approve sicher genug an?
- Passen die sichtbaren Metadaten zum Review-Alltag?

**Relevante Umsetzung:** SPRINT-3.5, SPRINT-3.17

---

## 14. Graph-Navigation und visuelle Orientierung

**Typisches Nutzungsbild:** Diese Featuregruppe verbessert das Arbeiten in größeren Graphen. Nutzer behalten auch bei wachsender Komplexität den Überblick, können ihren Fokus räumlich und semantisch schärfen und werden dabei von Zoom-Logik, Minimap und kompakten visuellen Signalen unterstützt.

### Was kann das Feature?
- Minimap, Fokus-Layout und semantische Zoom-Level verbessern Orientierung im Graph.
- Ein Icon-only Zoom-Level reduziert visuelles Rauschen bei großen Graphen.
- Quality- und Typ-Signale sind kompakter und verständlicher dargestellt.
- Primärkanten, laterale Kanten und Konfliktkanten werden visuell unterschiedlich priorisiert.
- Sekundärer Knotentext wird abhängig von Zoom und Fokusdistanzen gezielter ein- oder ausgeblendet.
- Reorder- und lokale Optimierungsschritte liefern einen einfachen Mental-Map-Guardrail statt stiller Voll-Neuordnung.

### Was nutzt es mir?
- Auch größere Graphen bleiben navigierbar.
- Ich erkenne schneller, was wichtig, nah oder qualitativ auffällig ist.
- Die Oberfläche wirkt ruhiger und weniger textlastig.
- Primärstruktur ist schneller lesbar als laterale Nebenbeziehungen.
- Lokale Reorganisation fühlt sich stabiler an und verliert weniger räumliche Orientierung.

### Wie aktiviere ich es in der UI?
- Im Graph zoomen.
- Minimap anklicken oder ziehen.
- Fokusmodus bzw. Re-Layout aus dem Kontextmenü nutzen.
- Reorder oder Optimize-Apply im Graph-Kontext auslösen und die visuelle Stabilität beobachten.

### Worauf bei manuellen Tests achten?
- Ist der Übergang zwischen Zoom-Stufen nachvollziehbar?
- Hilft das Icon-only-Level wirklich bei großen Graphen?
- Sind Fokuswechsel und Kantenbetonung nützlich statt irritierend?
- Werden Quality-Informationen schnell erfasst?
- Bleiben Primärkanten besser lesbar als `tradeoff`- oder `notes`-Kanten?
- Verschwindet sekundärer Text bei entfernten Knoten konsistent, ohne den Fokuskontext zu zerstören?
- Wirkt Reorder lokal stabil statt wie ein globales Re-Layout?

**Relevante Umsetzung:** SPRINT-3.13, SPRINT-4.13, SPRINT-7.4

---

## 15. Organisationslernen und Qualitätsrückmeldungen

**Typisches Nutzungsbild:** Diese Featuregruppe macht Lernfortschritt und Qualitätslage auf Team- oder Workspace-Ebene sichtbarer. Nutzer mit Steuerungs- oder Review-Verantwortung erhalten zusätzliche Signale dazu, wie reif ein Bestand ist, wo Qualitätsrisiken liegen und ob ein Artefakt nach Interaktion oder Überarbeitung neu eingeordnet werden sollte.

### Was kann das Feature?
- Workspace-Admins und Superadmins sehen ein **Analytics Dashboard** mit Nutzungsmetriken (Aktive Nutzer, Chat-Nachrichten, Artefaktänderungen) für wählbare Zeitfenster (1h bis 90 Tage).
- Das Dashboard enthält Chart-Views (Linienchart, Barchart, Piechart) für Nutzungsverteilungen.
- Ein Maturity-Panel zeigt Lern- und Nutzungsindikatoren auf Workspace-Ebene.
- Qualitätsprobleme wie halluzinierte Tabelleninhalte werden stärker erkannt und markiert.
- Nach Ask-Me-Sessions kann ein Artefakt neu bewertet werden.

### Was nutzt es mir?
- Teams können Fortschritt und Reife besser beobachten.
- Kritische Antwortqualitätsprobleme werden sichtbarer.
- Der Arbeitsstand eines Artefakts ist belastbarer einschätzbar.

### Wie aktiviere ich es in der UI?
- Als Admin den Analytics-View im Workspace öffnen (Workspace-Ansicht auf „Analytics" wechseln) oder im Settings-Bereich navigieren.
- Zeitfenster im Dashboard anpassen (1h, 24h, 7d, 30d, 90d).
- Artefaktqualität über sichtbare Icons, Statussignale und Ask-Me-Abschluss beobachten.

### Worauf bei manuellen Tests achten?
- Sind Qualitäts- und Reifeindikatoren verständlich genug?
- Helfen sie bei Entscheidungen oder erzeugen sie nur Zusatzrauschen?
- Verändert sich ein Qualitätsstatus nachvollziehbar nach relevanten Aktionen?

**Relevante Umsetzung:** SPRINT-4.1, SPRINT-4.8, SPRINT-4.11, SPRINT-4.13

---

## 16. MCP-basierter Artefakt-Review

**Typisches Nutzungsbild:** Diese Featuregruppe bringt externe Spezialisten – über das MCP-Protokoll angebundene KI-Dienste – direkt ins Artefakt-Overlay. Nutzer können für relevante Artefakttypen gezielt eine inhaltliche Qualitätsprüfung auslösen. Wenn kein MCP-Expert konfiguriert ist, springt der interne Assistent als Fallback ein und liefert ein gleichwertig strukturiertes Gutachten.

### Was kann das Feature?
- Im Artefakt-Overlay gibt es einen **„Review"-Button** im Header des Overlays.
- Ein Klick wechselt zum Feedback-Tab und startet sofort die Qualitätsprüfung — ohne weiteren Klick.
- Das Ergebnis zeigt: Expert-Name, Summary, Flags mit Schweregrad (`info` / `warning` / `error`), fehlende Belege, Empfehlungen und referenzierte Quellen.
- Ergebnisse werden als separater MCP-Review-Block am Artefakt persistiert (kein Überschreiben des internen `_quality`-Status).
- **Wenn kein MCP-Expert konfiguriert ist**, übernimmt der interne LLM-Assistent (OpenRouter) automatisch und liefert dasselbe strukturierte Gutachten-Format.
- Konfigurierte MCP-Experten hängen vom aktiven Domainpack ab (z. B. Perplexity, Tavily, Glean, LexisNexis, Crunchbase je nach Domäne). Solange keiner aktiviert ist, funktioniert das Feature über den LLM-Fallback vollständig.

### Was nutzt es mir?
- Eine zweite, kritische Meinung direkt im Arbeitskontext, ohne Toolwechsel.
- Auch ohne MCP-Infrastruktur sofort nutzbar — der interne Assistent gibt immer ein verwertbares Feedback.
- Erkennbarerer Qualitätsunterschied zwischen schnell generierten und fachlich geprüften Inhalten.
- Entscheidungsgrundlage für Freigabe oder Überarbeitung vor dem Veröffentlichen.

### Wie aktiviere ich es in der UI?
- Artefakt öffnen.
- **„Review"-Button** im Overlay-Header anklicken.
- Das Panel öffnet sich im Feedback-Tab und startet die Prüfung.
- Flags und Empfehlungen lesen, ggf. ins Textbearbeitungs-Tab wechseln und Artefakt anpassen.
- „Erneut prüfen" für einen neuen Durchlauf.

### Worauf bei manuellen Tests achten?
- Feuert der Review-Button sofort die Anfrage und nicht erst beim Tab-Öffnen ohne Klick?
- Zeigt das Panel ein echtes Gutachten (nicht nur eine Fehlermeldung) wenn kein MCP-Expert eingerichtet ist?
- Ist der Expert-Label „Interner Assistent" klar erkennbar als LLM-Fallback?
- Ist der Unterschied zwischen internem `_quality`-Status und Review-Ergebnis visuell klar?
- Werden Flags mit Schweregrad verständlich dargestellt?
- Bleiben ältere Prüfungsergebnisse korrekt erhalten, wenn das Artefakt zwischen Reviews nicht verändert wurde?

**Relevante Umsetzung:** SPRINT-5.8, SPRINT-5.9 — TKT-429–433  
**UI-Status:** im Overlay vollständig implementiert; LLM-Fallback aktiv wenn kein MCP-Expert konfiguriert

---

## 17. Domainpack Designer

**Typisches Nutzungsbild:** Diese Featuregruppe ist ausschließlich für Superadmins gedacht. Sie erlaubt das Bearbeiten, Validieren, Aktivieren und Neuanlegen von Domainpacks direkt aus dem Browser heraus – ohne Filesystem-Zugriff oder Deployment. Das ist das operative Werkzeug für die Pflege der fachlichen Grundstruktur der Workbench.

> **Zugangsvoraussetzung:** Superadmin-Rolle. Route: `/admin/designer`.

### Was kann das Feature?

**Pack-Übersicht und Navigation**
- Alle vorhandenen Domainpacks sind als Liste sichtbar.
- Ein Pack lässt sich öffnen und man navigiert zwischen seinen Dateien (Dateibaum).

**Raw-Editor**
- Jede Pack-Datei kann im Monaco-basierten Raw-Editor bearbeitet werden.
- Änderungen landen in einem eigenen Staging-Stand, getrennt vom produktiven Pack.
- Validierungsfehler erscheinen inline.
- Nicht gespeicherte Änderungen werden als „dirty" markiert.

**Strukturierte Formulare**
- `domainpack.json` (Manifest) und `terminology.json` sind ohne YAML/JSON-Kenntnisse über Formulare pflegbar.
- `types.yaml` Typen können in Listenansicht und Detailformular (inkl. `user_guidance`) bearbeitet werden.
- Guided-Creation-Strukturen pro Typ und Starter Graphs sind formularbasiert editierbar.

**Typgraph-Visualisierung**
- Ein eingebetteter Graph zeigt alle Typen, ihre Beziehungsregeln und Guided-Creation-Kanten.
- Klick auf einen Knoten öffnet das Detailformular des Typs.

**Validierung und Aktivierung**
- Vor der Aktivierung kann der Staging-Stand vollständig validiert werden.
- Fehler in `ontology.json` oder `artifact_templates.json` blockieren die Aktivierung.
- Aktivierung übernimmt den Staging-Stand atomar in den Live-Stand.
- Optimistic Locking verhindert das stille Überschreiben konkurrierender Änderungen.

**Versionshistorie und Rollback**
- Jede Datei hat eine Änderungshistorie.
- Rollback auf eine ältere Version ist möglich; dabei entsteht ein neuer Stand, es wird keine Historie gelöscht.

**Pack anlegen und exportieren**
- Ein Wizard ermöglicht das Anlegen eines neuen Packs aus einer Vorlage oder einem Minimal-Template.
- Packs können als maschinenlesbares JSON exportiert und wieder importiert werden.
- Markdown-Export produziert eine lesbare Dokumentation.

**Preview**
- Der eigene Staging-Stand kann im Workbench-Renderer previewed werden, isoliert vom Produktivstand.

**KI-Assistenz**
- Für `llm_guidance`, `user_guidance` und Beziehungsregeln können KI-Vorschläge generiert werden, die dann manuell bearbeitet und übernommen werden.

### Was nutzt es mir?
- Domainpacks können iterativ und sicher gepflegt werden, ohne Deployments.
- Strukturierte Formulare machen die häufigsten Änderungen zugänglich, auch ohne YAML-Expertise.
- Validierung und Preview schützen vor unbeabsichtigten Brüchen im Live-Stand.
- Historie und Rollback geben Sicherheit beim Experimentieren.

### Wie aktiviere ich es in der UI?
- Route `/admin/designer` aufrufen (nur für Superadmins zugänglich).
- Pack aus der Liste auswählen.
- Datei im Dateibaum anklicken → Raw-Editor oder Formular-Tab wählen.
- Änderungen speichern → Validierung laufen lassen → Aktivieren-Button nutzen.
- Für neue Packs: „Neues Pack anlegen"-Button → Wizard durchlaufen.

### Worauf bei manuellen Tests achten?
- Öffnen, Bearbeiten und Speichern einer Datei ohne unbeabsichtigte Überschreibung eines anderen Admins?
- Liefern Validierungsfehler verständliche, korrigierbare Meldungen?
- Ist der Staging-Stand klar vom Live-Stand getrennt, auch visuell?
- Funktioniert der Preview korrekt isoliert (keine Auswirkung auf andere Nutzer)?
- Sind Rollback und Aktivierung in ihrer Konsequenz verständlich erklärt?
- Erzeugt der KI-Vorschlag editierbare, fachlich sinnvolle Entwürfe?
- Reagiert die Konfliktmeldung bei gleichzeitigen Änderungen (409) verständlich?

**Relevante Umsetzung:** SPRINT-5.1–5.7 — TKT-414–428  
**UI-Status:** vollständig implementiert unter `/admin/designer`

---

## 18. Bulk Mode — Massenimport und Wissensintegration *(teilweise implementiert, Review-Flow und Strukturdialog umgesetzt)*

**Typisches Nutzungsbild:** Diese Featuregruppe ist für Situationen gedacht, in denen Nutzer größere Textmengen – Protokolle, Reports, exportierte Dokumente – in einen bestehenden Graphen integrieren möchten, ohne jeden Inhalt manuell zuzuordnen. Die Workbench analysiert den Text als Bulk-Job, schlägt geplante Zielartefakte und Strukturentscheidungen vor und gibt dem Nutzer die Kontrolle darüber, was tatsächlich übernommen wird.

> **Hinweis:** Der Backend-Pfad für Bulk Mode ist implementiert, inklusive Analyse-Job, SSE-Fortschritt, Breakdown-Plan, `planned_creations`, Confirm-/Cancel-Flow, Struktur-Explainability und selektiver Confirm-Auswahl. Im Frontend ist der Review-Flow als Bulk-Panel mit Strukturkarten, Granularitätsregler und Distributionssteuerung umgesetzt; der produktive Einstiegspunkt bleibt aber noch begrenzt.

### Was kann das Feature bereits?
- Die Workbench zerlegt den Text in thematische Chunks, extrahiert relevante Themen und sucht passende Artefakte im Graphen.
- Ein Fortschrittsstream zeigt den Analyseverlauf in Echtzeit.
- Der Review-Plan arbeitet mit `planned_creations` als führenden Import-Einheiten statt nur mit flachen Chunks.
- Pro geplanter Einheit zeigt die UI Titel, Zieltyp, Anchor-Entscheidung, Strukturentscheidung, Body-/Context-Verteilung, Reserved-Field-Status und Explainability.
- Ein Granularitäts- bzw. Budgetregler begrenzt, wie viele neue Artefakte aus einem Lauf tatsächlich entstehen dürfen.
- Pro geplanter Einheit kann die Distribution zwischen `text_primary`, `balanced` und `context_primary` gesteuert werden.
- Konflikte und Reserved-Field-Risiken werden sichtbar gemacht; Blocker bleiben aus automatischem Apply herausgenommen.
- Nach Bestätigung werden nur die ausgewählten geplanten Einheiten ausgeführt; der Apply-Trace speichert Auswahl, Distribution und Phasenwirkung.
- Undo ist über den gemeinsamen Bulk-Trace weiter möglich.
- Das System lernt aus Nutzerkorrekturen und passt Matching-Schwellwerte adaptiv an.

### Was fehlt noch bis zur produktiven Nutzbarkeit?
- Ein breit sichtbarer, einfacher Primäreinstieg im Produktfluss.
- Eine breit abgesicherte End-to-End-QS für den gesamten produktiven Einstieg und Reviewpfad.
- Optional ein späterer Nachreview-Pfad für Konflikte, falls der sichere Default `skip` produktseitig zu defensiv ist.

### Was nutzt es mir?
- Massenimport von strukturiertem Wissen, ohne jeden Satz selbst einem Artefakt zuzuordnen.
- Kontrolle bleibt beim Nutzer: Review-Schritt verhindert unbeabsichtigte Überschreibungen.
- Widersprüche werden explizit gemacht, statt still überschrieben.
- Die Struktur des Imports wird vor dem Schreiben sichtbar und justierbar.
- Body und Arbeitscontext können schon beim Import bewusst verteilt werden.
- Das Matching verbessert sich über Zeit durch IFTT-Feedback.

### Wie ist der aktuelle UI-Status?
- Es gibt eine umgesetzte Bulk-Panel-Komponente für Fortschritt, Review und Confirm.
- Der Review-Pfad ist als ein einzelner Strukturdialog mit Kennzahlen, Strukturkarten, Granularitätsregler und Distributionsauswahl umgesetzt.
- `planned_creations` sind die führende Review-Einheit; Roh-Chunks bleiben nur Hintergrundmaterial.
- Der aktuelle Zustand ist daher: Backend und Frontend-Bausteine für den Review-Flow sind vorhanden, der breite Primäreinstieg im Produkt bleibt die wichtigste Restarbeit.

### Worauf bei Durchsprachen und zukünftigen Tests achten?
- Ist der einzelne Strukturdialog verständlich genug, damit Nutzer vor dem Import genug Kontrolle haben?
- Ist der Unterschied zwischen „augment" (vorhandenes Artefakt bereichern), „create" (neues anlegen) und „contradict" (Widerspruch markieren) für Nutzer intuitiv?
- Wann ist Undo ausreichend als Sicherheitsnetz, und wann braucht es stärkere Warnhinweise?
- Sind Strukturentscheidung, Anchor und Distribution pro `planned_creation` inhaltlich nachvollziehbar?
- Hilft der Budgetregler wirklich bei grober vs. feiner Strukturierung?
- Bleiben blockierte oder review-pflichtige Reserved-Field-Fälle klar erkennbar?
- Für welche Nutzergruppen (Wissensmanager, Admins, normale Nutzer) ist die Funktion primär?

**Relevante Umsetzung:** SPRINT-BULK-1, SPRINT-BULK-3, TKT-457 — TKT-435–446, TKT-457  
**Nächster Ausbau:** produktiver Einstiegspunkt plus optionaler Konflikt-Nachreview  
**UI-Status:** 🟡 Review-Flow implementiert, aber noch nicht als durchgehender Primärpfad breit ausgerollt

---

## 19. Automatische Quellen-Vorschläge aus dem Chat (Evidence-Extraktion)

**Typisches Nutzungsbild:** Der Experte antwortet auf eine fachliche Frage und bezieht sich dabei auf Normen, Studien, Frameworks oder externe Quellen. Statt diese Quellen manuell nachzurecherchieren und am Artefakt einzutragen, erscheinen sie direkt unter der Chat-Antwort als kompakte Vorschlagskacheln — mit einem Klick bestätigbar.

### Was kann das Feature?
- Nach jeder Experten-Antwort analysiert das System automatisch den Text auf referenzierte Quellen.
- Erkannte Quellen erscheinen unterhalb der Antwort als Vorschlagsliste (Typ, Referenz, optionales Zitat-Snippet).
- Ein Klick auf **„Als Beleg"** speichert die Quelle direkt am aktuell geöffneten Artefakt.
- Bereits vorhandene Belege für dasselbe Artefakt werden automatisch übersprungen (keine Duplikate).
- Solange eine Bestätigung läuft, ist der Button deaktiviert (kein versehentlicher Doppelklick).
- Zusätzlich können Quellen aus der Search-Transparenz unter einer Antwort direkt übernommen werden, auch wenn sie aus Mail- oder internen Treffern stammen.

### Was nutzt es mir?
- Ich muss Quellen nicht manuell nachpflegen — was der Experte nennt, lässt sich mit einem Klick beweissicher am Artefakt sichern.
- Mein Artefakt wird belegbarer und nachvollziehbarer, ohne Mehraufwand.
- Duplikate entstehen nicht, weil das System bereits vorhandene Belege automatisch herausfiltert.
- Auch recherchierte Quellen aus Web, Mail oder Datei-Kontext lassen sich direkt am Antwortkontext festhalten.

### Wie aktiviere ich es in der UI?
1. **Einstellungen öffnen** (Zahnrad-Icon).
2. Auf den Tab **Domainpacks** wechseln.
3. Ganz unten: Checkbox **„Quellen-Extraktion aktivieren"** anstellen.
4. Fertig — ab dem nächsten Chat erscheinen Vorschläge automatisch.

Zum Bestätigen eines Vorschlags:
- Artefakt-Overlay öffnen **oder** einen Chat zu einem Artefakt starten.
- Experten-Antwort abwarten.
- Unter der Antwort erscheinende Quellen-Kacheln prüfen → **„Als Beleg"** klicken.

### Worauf bei manuellen Tests achten?
- Erscheinen Vorschläge nur, wenn der Schalter aktiviert ist?
- Funktioniert der „Als Beleg"-Button und ist danach im Beleg-Tab des Artefakts ein neuer Eintrag sichtbar?

---

## 20. Text/Context-Arbeit, Lifecycle-Signale und context-first Generierung

**Typisches Nutzungsbild:** Diese Featuregruppe ist für Artefakte gedacht, bei denen noch kein stabiler Veröffentlichungstext existiert oder bei denen der Arbeitskontext stärker wächst als der sichtbare Text. Nutzer können Kontext bewusst aufbauen, daraus Text ableiten und sehen, wann ein Artefakt eher `draft`, `context_ready`, `generated` oder `needs_refresh` ist.

### Was kann das Feature?
- Artefakte können context-first bearbeitet werden, ohne dass der sichtbare Text sofort überschrieben werden muss.
- Aus ausreichend gutem Context kann gezielt eine erste Textfassung oder ein Refresh erzeugt werden.
- Das Overlay zeigt leichte Drift- und Lifecycle-Signale für `draft`, `context_ready`, `generated` und `needs_refresh`.
- Der Context-Tab unterstützt die Arbeit mit Soft-Strukturhilfen statt mit einem harten Formularschema.
- Ein eigener Lifecycle-Tab bündelt objektive Statussignale, letzte Aktivität, Timeline-Einträge, Versionen und empfohlene nächste Schritte.
- Versionskarten zeigen fachliche Herkunft, eine echte Gegenüberstellung von aktuellem Arbeitsstand und Ursprung sowie, wo verfügbar, einen Restore- oder Origin-Einstieg.
- Trace- und Restore-Anker sind von fachlichen Versionen getrennt sichtbar, damit technische Revisionspunkte nicht wie normale Arbeitsversionen wirken.

### Was nutzt es mir?
- Ich kann zunächst Wissen sammeln und strukturieren, bevor ich einen präsentierbaren Text festschreibe.
- Das System macht sichtbarer, wann ein Artefakt schon textreif ist und wann nur der Arbeitskontext gewachsen ist.
- Text und Context müssen nicht künstlich synchron sein, bleiben aber nachvollziehbar verbunden.
- Ich sehe auf einen Blick, ob ein Artefakt gerade stagniert, Feedback aussteht oder ein sinnvoller nächster Arbeitsschritt empfohlen wird.
- Ich kann einen aktuellen Arbeitsstand mit seinem Ursprung direkt nebeneinander prüfen, statt nur in einen anderen Kontext zu springen.

### Wie aktiviere ich es in der UI?
- Artefakt öffnen und im Context-Tab arbeiten.
- `Überarbeiten` nutzen, wenn erst Context aufgebaut oder erweitert werden soll.
- Den expliziten Pfad für Textgenerierung oder Textaktualisierung aus Context verwenden, sobald das Artefakt `context_ready` ist.
- Lifecycle- und Drift-Hinweise im Overlay als Entscheidungsstütze lesen.
- Im Artefakt-Overlay den Tab `Lifecycle` öffnen, um Summary, Timeline, Versionen und empfohlene Aktionen zu sehen.
- In der Versionsliste `Compare` nutzen, um aktuellen Arbeitsstand und Ursprung in einer Side-by-Side-Ansicht zu öffnen.
- Im Bereich `Trace & Restore-Anker` bei artefaktgenauen Ankern `Restore` nutzen, wenn ein früherer technisch referenzierter Stand wieder als neuer aktueller Arbeitsstand hergestellt werden soll.

### Worauf bei manuellen Tests achten?
- Bleibt Context-Arbeit möglich, ohne dass sofort sichtbarer Text erzeugt wird?
- Sind `Kontext aufbauen`, `Text erzeugen` und `Text aktualisieren` klar voneinander unterscheidbar?
- Wirken Drift- und Lifecycle-Hinweise hilfreich statt blockierend?
- Helfen die Soft-Strukturblöcke im Context-Tab, ohne wie Pflichtfelder zu wirken?
- Sind Timeline, Summary und empfohlene Aktionen konsistent zueinander und fachlich plausibel?
- Führt ein Restore nur zu der erwarteten Änderung und ist der Scope für Nutzer klar verständlich?
- Öffnet `Compare` wirklich eine verständliche Gegenüberstellung statt nur eine Navigation oder rohe Trace-Ansicht?
- Bleiben fachliche Versionen und technische Trace-Anker im Tab sauber getrennt lesbar?

**Relevante Umsetzung:** SPRINT-6.2, SPRINT-6.4, SPRINT-7.7

---

## 21. Kontrollierte Artefaktaktionen: Human Checkpoints, Apply-Flows und Execution Runs

**Typisches Nutzungsbild:** Diese Featuregruppe greift dann, wenn eine Artefaktaktion nicht einfach nur „fertig” ist, sondern geprüft, bestätigt, freigegeben oder bewusst übersteuert werden soll. Nutzer sehen nicht nur das Ergebnis, sondern auch, welche Art von Entscheidung gerade gefragt ist und was beim letzten Lauf tatsächlich passiert ist.

### Was kann das Feature?
- Relevante Artefaktaktionen liefern einen einheitlichen Apply-Contract statt lose Spezialergebnisse.
- Human Checkpoints wie `confirm`, `review`, `approve` und `override` sind im Overlay sichtbar.
- Execution Runs fassen Trigger, Inputs, Ergebnis, Findings und Degradationen lesbar zusammen.
- Offene Entscheidungen tauchen nicht nur lokal im Overlay, sondern auch als Arbeitsvorrat in Registry- oder Review-Kontexten auf.

### Was nutzt es mir?
- Ich verstehe schneller, ob ich gerade nur prüfen, explizit bestätigen oder wirklich freigeben soll.
- Das System wird nachvollziehbarer: nicht nur das Ergebnis, auch der Weg dorthin bleibt sichtbar.
- Review-Arbeit verteilt sich besser über einen Arbeitsvorrat statt über versteckte Einzelfälle.

### Wie aktiviere ich es in der UI?
- Artefakt über `Überarbeiten`, `Generate`, Review oder MCP-nahe Aktionen verändern.
- Im Overlay die angezeigten Checkpoints und Apply-Hinweise lesen.
- Execution-Run-Zusammenfassung und offene Entscheidungen direkt im Detailkontext prüfen.
- Review- oder Registry-Sichten nutzen, wenn mehrere Entscheidungen offen sind.

### Worauf bei manuellen Tests achten?
- Ist klar erkennbar, ob ein Schritt `confirm`, `review`, `approve` oder `override` verlangt?
- Ist der Apply-Hinweis verständlich genug, um die nächste Aktion sicher zu wählen?
- Erklärt der Execution Run wirklich, was passiert ist, statt nur technische Rohdaten anzuzeigen?
- Bleiben offene Entscheidungen auch außerhalb des Einzelartefakts sichtbar?

**Relevante Umsetzung:** SPRINT-6.3

---

## 22. Research-gestützte Artefaktgenerierung mit Quellen-Transparenz

**Typisches Nutzungsbild:** Diese Featuregruppe ist für Artefakte gedacht, deren Ersttext oder Aktualisierung nicht nur aus lokalem Graph- und Arbeitskontext entstehen soll, sondern auch aus externer Web-Recherche. Nutzer sehen dabei nicht nur den generierten Text, sondern auch, dass Recherche verwendet wurde und auf welche Quellen sich der Lauf gestützt hat.

### Was kann das Feature?
- Domainpacks können pro Artefakttyp beschreiben, wie ein Artefakt erzeugt werden soll und ob Web-Recherche einbezogen wird.
- Generate-Läufe können vor dem Drafting eine begrenzte, serverseitig orchestrierte Web-Recherche ausführen.
- Im Overlay wird sichtbar, ob ein Artefakt research-gestützt erzeugt wurde.
- Research-Modus, Quellenreferenzen und degradiertes Rechercheverhalten sind im letzten Execution Run lesbar.

### Was nutzt es mir?
- Recherchestarke Artefakte entstehen fundierter und typgerechter.
- Ich sehe, ob der Text nur lokal generiert oder mit externer Evidenz gestützt wurde.
- Quellen bleiben nicht im Fließtext versteckt, sondern als eigene Transparenzschicht sichtbar.

### Wie aktiviere ich es in der UI?
- Ein artefakttypisches Generate oder Refresh auf einem dafür konfigurierten Artefakt starten.
- Im Artefakt-Overlay nach dem Lauf den Research-Badge und die Quellenhinweise prüfen.
- Falls ein Lauf auf lokale Generierung degradiert wurde, die entsprechende Run-Zusammenfassung lesen.

### Worauf bei manuellen Tests achten?
- Ist sichtbar, wann Recherche tatsächlich verwendet wurde?
- Werden Quellen als eigene Referenzen angezeigt statt nur indirekt im Text erwähnt?
- Ist ein degradierter Lauf von einem erfolgreichen Research-Lauf klar unterscheidbar?
- Bleibt der Ablauf kontrolliert, statt still externe Suche im Hintergrund zu verstecken?

**Relevante Umsetzung:** SPRINT-6.5

---

## 23. Graph-Kollaboration: Presence, Follow, Mentions und Overlay-Kontext

**Typisches Nutzungsbild:** Diese Featuregruppe unterstützt sichtbare Zusammenarbeit in der laufenden Workbench. Nutzer sehen, wer online ist und woran gerade gearbeitet wird, können sich ruhig auf die Sicht anderer aufschalten und holen aktive Personen direkt in objektgebundenes Feedback.

### Was kann das Feature?
- Die Workbench zeigt eine Presence-Leiste mit aktiven Nutzern und deren Fokus.
- Ein ruhiger Follow-Mode erlaubt das Aufschalten auf die aktuelle Sicht eines anderen Nutzers.
- Graph- und Artefakt-Feedback unterstützen Mentions und Presence-basierte Schnellaktionen.
- Das Artefakt-Overlay zeigt, wer gerade aktiv ist, wer zuletzt bearbeitet hat und welche Mitwirkenden zuletzt relevant waren.
- Direkt in der Workbench gibt es prominente Einstiege für `Graph-Catch-up` und `Graph-Feedback`, um offene Hinweise oder neue Aktivität ohne Overlay-Suche aufzurufen.

### Was nutzt es mir?
- Zusammenarbeit wird im Produkt selbst sichtbar, ohne dauernden Seitenkanal.
- Ich kann schneller verstehen, wer an welchem Objekt arbeitet.
- Mentions und Follow helfen beim schnellen gemeinsamen Kontextaufbau.
- Offene Beobachtungen oder Nacharbeit am gesamten Board sind schneller auffindbar als über verteilte Einzelartefakte.

### Wie aktiviere ich es in der UI?
- Graph-Workbench öffnen und Presence-Leiste nutzen.
- Auf einen aktiven Nutzer klicken und `Folgen` wählen.
- Graph- oder Artefakt-Feedback öffnen und aktive Nutzer per Mention einfügen.
- Artefakt-Overlay öffnen und dort Aktivitätskontext und Mitwirkende prüfen.
- In der Workbench die Chips `Catch-up` oder `Feedback` oberhalb des Canvas öffnen.

### Worauf bei manuellen Tests achten?
- Ist Presence sichtbar, ohne den Canvas zu überfrachten?
- Lässt sich der Follow-Modus jederzeit klar beenden?
- Funktionieren Mentions im Graph- und Artefaktkontext konsistent?
- Sind `Gerade aktiv`, `Zuletzt bearbeitet` und Mitwirkenden-Historie im Overlay kompakt, aber nützlich?
- Öffnen die Workbench-Chips wirklich in den passenden Graph-Catch-up- bzw. Graph-Feedback-Kontext?
- Bleiben Catch-up-Zähler und Gelesen-Zustände nach dem Öffnen konsistent?

**Relevante Umsetzung:** SPRINT-7.5, SPRINT-7.7
- Wird eine bereits vorhandene Quelle beim nächsten Chat nicht nochmal vorgeschlagen?
- Bleibt der Button korrekt deaktiviert, bis die Speicherung abgeschlossen ist?
- Funktioniert die Übernahme auch für Mail-Treffer ohne URL aus der Such-Transparenz?

**Relevante Umsetzung:** TKT-294 (13.03.2026), TKT-133  
**UI-Status:** vollständig implementiert; Aktivierung über Einstellungen → Domainpacks-Tab

---

## 24. Projektkarten & Project Hub

**Typisches Nutzungsbild:** Die Startseite eines Workspace zeigt nicht mehr nur Projektlisten, sondern ein Hub mit lebendigen Projektkarten. Jede Karte signalisiert, ob Aufmerksamkeit nötig ist — offene Entscheidungen, ausstehende Reviews, ungelesene Änderungen — und gibt einen klaren nächsten Handlungshinweis.

### Was kann das Feature?
- Projektkarten zeigen reale Aufmerksamkeitssignale: offene Entscheidungen, ausstehender Review-Bedarf, ungelesene Änderungen.
- Eine Aktivitätszeile zeigt die letzte inhaltliche Änderung statt nur einem statischen Zeitstempel.
- Eine Briefing-Zeile fasst den Projektzweck oder die Projektanweisung in einem Satz zusammen (aus `graph.instructions_md` oder KI-generiert).
- Ein einzelner nächster Handlungshinweis pro Karte macht die wichtigste Aufgabe sofort sichtbar (z.B. „3 Artefakte warten auf Review").
- Neu angelegte oder wenig genutzte Projekte zeigen einen sinnvollen Empty-State statt leerer Karte.

### Was nutzt es mir?
- Ich erkenne auf einen Blick, welche Projekte gerade Aufmerksamkeit brauchen.
- Ich komme ohne Suche direkt in die relevante nächste Aufgabe.
- Neue Projekte fühlen sich nicht leer an — sie geben sofort einen Richtungshinweis.

### Wie aktiviere ich es in der UI?
- Workspace-Startseite öffnen (Projektkarten-Ansicht).
- Signale auf den Karten direkt ablesen.
- Auf den nächsten Handlungshinweis klicken, um in den passenden Kontext zu springen.

### Worauf bei manuellen Tests achten?
- Erscheinen Aufmerksamkeitssignale zur richtigen Zeit (nach Review-Anfragen, Kommentaren, Änderungen)?
- Ist der nächste Handlungshinweis klar genug formuliert, um direkt zu handeln?
- Bleibt die Briefing-Zeile bei langen Projekttiteln lesbar?
- Sieht der Empty-State sinnvoll aus für frisch angelegte Projekte?

**Relevante Umsetzung:** SPRINT-CLAUDIFY-5 — TKT-CLF-28, TKT-CLF-29, TKT-CLF-30

---

## 25. Registry als Operations Center

**Typisches Nutzungsbild:** Die Registry ist kein reiner Artefakt-Browser mehr, sondern ein persönliches Operations Center. Die Standardsicht zeigt sofort, was gerade Aufmerksamkeit braucht. Erfahrene Nutzer schalten eine Expertenebene dazu, die erweiterte Filter, Gruppierungen und gespeicherte Ansichten bietet.

### Was kann das Feature?
- Die Standard-Registry-Sicht zeigt zuerst „Was braucht meine Aufmerksamkeit?" — eine persönliche Warteschlange aus offenen Reviews, Feedback-Anfragen und Änderungen.
- Ein Expertenebene-Toggle blendet erweiterte Filter, Gruppierungen und Sortieroptionen ein, ohne die Standardsicht zu überfrachten.
- Gespeicherte Ansichten (Saved Views) können clientseitig angelegt und wiederaufgerufen werden.
- Die Registry merkt sich den Filterzustand beim Wechsel in die Workbench und zurück (Origin-Kontext).
- Die gesamte Registry-Oberfläche ist auf englische UI-Strings normiert.

### Was nutzt es mir?
- Ich sehe sofort, was offen ist — ohne manuelle Filterarbeit.
- Experten finden erweiterte Kontrolle auf Abruf, ohne dass Standardnutzer damit konfrontiert werden.
- Saved Views sparen Zeit bei wiederkehrenden Sichten (z.B. „Alle meine Entwürfe" oder „Freigaben diese Woche").
- Der Workbench-Rücksprung landet immer im richtigen Filterkontext.

### Wie aktiviere ich es in der UI?
- Registry öffnen — Aufmerksamkeits-Queue ist die Standardansicht.
- Expertenebene über den Toggle in der Filterleiste einschalten.
- Saved View über „Ansicht speichern" definieren und per Name wiederaufrufen.

### Worauf bei manuellen Tests achten?
- Ist die Attention-Queue beim ersten Öffnen tatsächlich die primäre Ansicht?
- Sind alle sichtbaren UI-Strings auf Englisch?
- Bleibt der Filterzustand beim Navigieren in eine Workbench und zurück erhalten?
- Werden gespeicherte Ansichten korrekt gespeichert und nach Reload wiederhergestellt?

**Relevante Umsetzung:** SPRINT-CLAUDIFY-6 — TKT-CLF-31, TKT-CLF-32, TKT-CLF-33, TKT-CLF-34

---

## 26. Navigationsvertrag & Command Palette

**Typisches Nutzungsbild:** Die Navigation in der Workbench folgt einem klaren, serialisierbaren Vertrag. Ein Context Bar zeigt passiv den aktuellen Ort (Workspace / Projekt / Lens / Auswahl). Die Command Palette (⌘K / Ctrl+K) bietet schnelle Navigation und gezielte Aktionen, ohne Mausbewegungen.

### Was kann das Feature?
- Ein serialisierbarer Navigationsvertrag (`useNavContext`) hält fest: Workspace, Lens, Auswahl, Herkunft und Rückkehr-Punkt.
- Ein Context Bar zeigt passiv den aktuellen Ort und gibt Breadcrumbs mit Filterstatus zurück.
- Die **Command Palette Phase 1** (⌘K / Ctrl+K) unterstützt Navigation und Kontextrückkehr.
- Die **Command Palette Phase 2** bietet Aktions-Befehle als optionale Expertenebene.
- Favoriten und Schnellzugriffspfade können über die Palette genutzt werden.

### Was nutzt es mir?
- Ich verliere den Ort nicht, wenn ich zwischen Screens wechsle — der Rückkehr-Anker funktioniert immer.
- Die Command Palette ersetzt häufige Mauswege durch Tastatureingaben.
- Aktions-Befehle ermöglichen schnelle Expertenoperationen ohne Menü-Navigation.

### Wie aktiviere ich es in der UI?
- ⌘K / Ctrl+K drücken, um die Command Palette zu öffnen.
- Tippen für Navigation (Workspace, Projekt, Lens) oder Aktionen.
- Context Bar oben für passiven Ortsüberblick nutzen.

### Worauf bei manuellen Tests achten?
- Funktioniert die Rückkehraktion (`Zurück zum Filterstand`) korrekt nach Workbench-Sprüngen?
- Zeigt die Command Palette Navigations- und Aktionsbefehle klar getrennt?
- Ist der Context Bar verständlich, ohne abzulenken?

**Relevante Umsetzung:** SPRINT-CLAUDIFY-4 — TKT-CLF-23–27; SPRINT-CLAUDIFY-8 — TKT-CLF-41, TKT-CLF-42

---

## 27. KI-Authoring-Arbeitsbereiche & Workspace Skills

**Typisches Nutzungsbild:** Neben dem klassischen Artefakt-Editor gibt es spezialisierte Authoring-Arbeitsbereiche für Skills und Domainpack-Elemente. Der Nutzer kann in drei Modi arbeiten: natürliche Sprache beschreiben, ein geführtes Interview durchlaufen oder direkt als Experte editieren. Kein Schritt schreibt still in die Produktion — alle Entwürfe erfordern einen expliziten Bestätigungsschritt.

### Was kann das Feature?
- Ein wiederverwendbares `AuthoringWorkspace`-Shell mit Section-Navigation, Sticky Header/Footer und Draft-Status.
- Drei Authoring-Modi pro Skill oder Domainpack-Element: **Describe It** (Freitext), **Guided Interview** (schrittweise Fragen), **Expert Edit** (direktes Formular).
- `DraftProvenancePanel` zeigt für jeden KI-Entwurf: Annahmen, Unsicherheiten, fehlende Felder und empfohlene Folgefragen.
- `DiffPreview` erlaubt den Vergleich des Entwurfs mit dem aktuell aktiven Stand, bevor gespeichert wird.
- Workspace Skills können als Entwurf definiert, validiert und explizit aktiviert werden.
- Kein skiller und kein Domainpack-Element geht ohne explizite Bestätigung in den Live-Stand.

### Was nutzt es mir?
- Ich brauche keine YAML- oder JSON-Kenntnisse, um einen Skill zu beschreiben.
- Das KI-Modell zeigt mir, was es vom Skill noch nicht weiß — statt zu halluzinieren.
- Der Diff schützt mich vor unbeabsichtigten Überschreibungen.
- Drei Modi passen sich meinem Erfahrungsstand an: von einfach bis vollständig kontrolliert.

### Wie aktiviere ich es in der UI?
- Im Authoring-Screen-Lens (⌘K → `Authoring` oder über die Lens-Navigation).
- Skill-Liste öffnen → „Neuen Skill anlegen" oder bestehenden öffnen.
- Modus wählen: Describe It, Guided Interview oder Expert Edit.
- Draft prüfen, Diff lesen, bestätigen.

### Worauf bei manuellen Tests achten?
- Sind alle drei Authoring-Modi zugänglich und ohne YAML-Kenntnisse verwendbar?
- Zeigt DraftProvenancePanel echte Unsicherheiten statt nur Erfolgsmeldungen?
- Prüft DiffPreview wirklich gegen den aktuellen Live-Stand?
- Schreibt kein Modus ohne explizite Bestätigung in die Produktion?

**Relevante Umsetzung:** SPRINT-CLAUDIFY-7 — TKT-CLF-35–38; SPRINT-CLAUDIFY-8 — TKT-CLF-39–40

---

## 28. Executable Skills, Team Pulse & Governance

**Typisches Nutzungsbild:** Workspace Skills sind nicht nur Dokumente — sie können ausgeführt werden. Das Ergebnis erscheint als strukturierter Outcome. Parallel sehen Nutzer Teamaktivität als diskretes Signal im Hintergrund. Kritische Änderungen an Skill-Entwürfen durchlaufen einen Governance-Review, bevor sie wirksam werden.

### Was kann das Feature?
- **Executable Skills:** Skills können synchron ausgeführt werden; bei langen Läufen gibt es Polling-Status.
- Ein **Outcome-Panel** zeigt Ergebnis, Summary und eventuelle Findings für jeden Skill-Lauf.
- **Team Pulse:** Ein passives Aktivitätssignal (30-Sekunden-Polling) zeigt relevante Teamaktivität in Workbench und Registry, ohne den Vordergrund zu dominieren.
- **Governance Review Flow:** Kritische Draft-Änderungen (z.B. an Output-Standards) erzeugen einen Review-Request mit Approve/Reject-Buttons und Audit-Trail.
- **Workspace Output Standards:** Pro Workspace können Qualitäts- und Formatvorgaben definiert werden, die bei Skill-Authoring und Drafts als Kontext injiziert werden.

### Was nutzt es mir?
- Skills erledigen wiederkehrende Aufgaben auf Knopfdruck, reproduzierbar und nachvollziehbar.
- Teamaktivität ist sichtbar, ohne Push-Notifications oder separaten Kanal.
- Kritische Entscheidungen (z.B. Änderung am Output-Standard) können nicht still passieren — sie brauchen eine Freigabe.
- Output-Standards machen Ergebnisse konsistenter, ohne dass jeder Nutzer dieselbe Promptstruktur kennen muss.

### Wie aktiviere ich es in der UI?
- Skill im Authoring-Bereich ausführen → Outcome-Panel beobachten.
- Team-Pulse-Chip in Workbench oder Registry (erscheint passiv, kein expliziter Aktivierungsschritt).
- Governance-Review: erscheint automatisch bei kritischen Entwurfsänderungen → Approve / Reject.
- Output-Standards: Workspace-Einstellungen → Output Standards definieren.

### Worauf bei manuellen Tests achten?
- Startet ein Skill-Run und liefert ein strukturiertes Ergebnis im Outcome-Panel?
- Ist Team Pulse diskret genug, um nicht abzulenken — aber sichtbar genug, um nützlich zu sein?
- Blockiert Governance Review tatsächlich den Live-Stand bis zur Freigabe?
- Werden Output-Standards in Skill-Drafts als Kontext sichtbar (z.B. in DraftProvenancePanel)?

**Relevante Umsetzung:** SPRINT-CLAUDIFY-9 — TKT-CLF-43, TKT-CLF-44, TKT-CLF-45, TKT-CLF-46

---

## 29. Projektwissen & Knowledge-RAG

**Typisches Nutzungsbild:** Jedes Projekt kann eigene Wissensdateien haben — PDFs, Dokumente, Notizen — die beim Chatten und beim Generieren von Artefakten automatisch als Kontext berücksichtigt werden. Der Nutzer sieht, welche Dateien im Hintergrund wirken, und kann Extraktion und Chunking-Status direkt im Overlay prüfen.

### Was kann das Feature?
- Projektdateien (`graph_files`) werden extrahiert, gechunkt und in die Embedding-Suche eingebunden.
- Der Prompt-Assembler zieht beim Chatten automatisch relevante Chunks aus Projektdateien als Kontext — sowohl globale als auch artefaktgebundene Dateien.
- Chat-Metadaten zeigen, wenn Projektdatei-Chunks in einer Antwort verwendet wurden.
- Die Projekt-Datei-UI zeigt Vorschau, Extraktion-Status, Chunk-Anzahl und eventuelle Extraktionsfehler.
- Suche innerhalb von Projektdateien ist möglich — mit Parität zur Artefaktdatei-Suche.

### Was nutzt es mir?
- Ich muss keine Dokumente manuell zitieren — das System findet passende Stellen automatisch.
- Ich sehe, ob eine Datei korrekt verarbeitet wurde, bevor ich mich auf ihre Inhalte verlasse.
- Artefakt-Antworten werden besser, wenn relevantes Projektdokumente im Hintergrund liegen.

### Wie aktiviere ich es in der UI?
- Projekt öffnen → Reiter „Wissensbasis" oder „Dateien".
- Datei hochladen → Extraktion läuft automatisch.
- Extraktionsstatus und Chunk-Anzahl im Datei-Panel prüfen.
- Im Chat funktioniert die Einbindung automatisch; RAG-Badge zeigt, wenn Datei-Chunks verwendet wurden.

### Worauf bei manuellen Tests achten?
- Erscheint ein RAG-Badge in der Chat-Antwort, wenn eine Projektdatei relevant war?
- Zeigt das Datei-Panel Extraktionsfehler klar genug an, um das Problem zu korrigieren?
- Funktioniert die Suche innerhalb von Projektdateien konsistent mit der Artefaktdatei-Suche?
- Werden nur Projektdateien aus dem eigenen Projekt als Kontext genutzt (keine Cross-Projekt-Leakage)?

**Relevante Umsetzung:** SPRINT-CLAUDIFY-10 — TKT-CLF-47, TKT-CLF-48, TKT-CLF-49

---

## 30. Test Center & Qualitätsstatus

**Typisches Nutzungsbild:** Admin- und QA-orientierte Nutzer finden im Analyse-Bereich einen eigenen Tab für Testsuiten und Qualitätsstatus. Sie sehen auf einen Blick, welche Test-Suiten vorhanden sind, wann sie zuletzt gelaufen sind und wo Coverage-Lücken bestehen — und können einzelne Suiten direkt aus der UI starten.

> **Zugangsvoraussetzung:** Admin-Rolle.

### Was kann das Feature?
- Ein kuratierter **Suiten-Katalog** zeigt alle definierten Test-Suiten mit Label, Scope, Testtyp und Cadence.
- Die **Health Summary** zeigt aggregierten Teststatus über alle Suiten auf einen Blick.
- Für jede Suite ist **Run now** auslösbar und der Run-Status wird live aktualisiert (Polling).
- Ein **Run-Drilldown** zeigt Dauer, Summary, Failure-Excerpt und optional Log-Links für jeden Lauf.
- Eine **Coverage-Matrix** zeigt pro Produktfläche und Core Use Case, welcher Coverage-Level erreicht ist — und welche Lücken noch bestehen.
- Kein freies Shell-Kommando aus der UI: alle Testläufe erfolgen über kurierte `suite_key`-Einträge auf dem Server.

### Was nutzt es mir?
- Ich sehe ohne Server-Zugang, ob die wichtigsten Tests grün sind.
- Ich kann Smoke- oder Regressions-Läufe direkt aus dem Browser starten.
- Coverage-Lücken sind lesbar als Entscheidungsgrundlage — nicht als versteckte Metrik.

### Wie aktiviere ich es in der UI?
- Als Admin den Analyse-Bereich öffnen → Reiter **Tests**.
- Suite aus dem Katalog auswählen → **Run now** klicken.
- Auf laufenden Run warten → Drilldown öffnen für Details.
- Coverage-Tab prüfen für den Überblick über Abdeckungsgrade.

### Worauf bei manuellen Tests achten?
- Erscheint der Tests-Tab nur für Admin-Nutzer (nicht für Member)?
- Startet „Run now" den Lauf und zeigt Polling-Status?
- Zeigt der Run-Drilldown Failure-Excerpte bei fehlgeschlagenen Suiten?
- Sind Coverage-Lücken als Gaps klar erkennbar (nicht als 0% versteckt)?
- Gibt es keinerlei Möglichkeit, einen beliebigen Befehl einzugeben (nur kuratierte Suite-Keys)?

**Relevante Umsetzung:** SPRINT-CLAUDIFY-11 — TKT-CLF-50, TKT-CLF-51, TKT-CLF-52  
**UI-Status:** vollständig implementiert; Route: Analyse-Bereich → Tests-Tab (Admin-only)

---

## 20. Nutzerprofil: Was weiß der Experte über mich?

**Typisches Nutzungsbild:** Wer regelmäßig mit dem Experten chattet und User Interviews absolviert, baut im Hintergrund ein Profil auf. Das Profil speichert strukturierte Erkenntnisse über Rolle, Branche, Arbeitsstil und Präferenzen. Dieses Feature macht dieses Wissen sichtbar, verwaltbar und löschbar — und zeigt einen direkten Einstieg ins User Interview, wenn noch nichts bekannt ist.

### Was kann das Feature?
- Im **Account-Tab der Einstellungen** gibt es ein Panel „Was mein Experte über mich weiß".
- Es zeigt alle bisher gesammelten Profil-Erkenntnisse als sortierte Key-Value-Liste (z.B. Rolle, Branche, bevorzugte Sprache, Arbeitsstil).
- Einzelne Einträge können direkt aus dem Panel gelöscht werden.
- Ein separater Bereich zeigt eine **KI-generierte Zusammenfassung** an (on-demand per Button).
- **Wenn noch keine Erkenntnisse vorhanden sind**, erscheint ein Button **„User Interview starten"** — dieser schließt den Dialog und startet sofort ein kurzes Gespräch, aus dem strukturierte Profildaten gewonnen werden.
- Ein **Aktivitäts-Snapshot** zeigt: Anzahl Graphen, Artefakte, Sessions, letzte Aktivität.

### Was nutzt es mir?
- Ich kann nachvollziehen, was das System über mich „denkt" — und fehlerhaftes oder veraltetes Wissen löschen.
- Der Experte wird über Zeit besser, weil er meine Rolle, meinen Kontext und meinen Stil berücksichtigt.
- Das User Interview ist direkt aus dem Profil-Panel erreichbar — kein Suchen nach dem richtigen Einstiegspunkt.

### Wie aktiviere ich es in der UI?
1. **Einstellungen öffnen** (Zahnrad-Icon).
2. Auf den Tab **Account** wechseln.
3. Nach unten scrollen zum Bereich **„Was mein Experte über mich weiß"**.
4. Einträge lesen, bei Bedarf einzeln löschen.
5. **„Zusammenfassung anzeigen"** für die KI-generierte Zusammenfassung anklicken.
6. Wenn das Panel leer ist: **„User Interview starten"** klicken — Dialog schließt sich, Interview beginnt.

### Worauf bei manuellen Tests achten?
- Sind die gesammelten Profil-Erkenntnisse inhaltlich nachvollziehbar (passen sie zu früheren Gesprächen)?
- Funktioniert das Löschen einzelner Einträge und verschwindet der Eintrag sofort aus der Liste?
- Generiert der Zusammenfassungs-Button einen lesbaren, personalisierten Text?
- Zeigt das leere Panel wirklich den „User Interview starten"-Button?
- Startet das Interview korrekt nach dem Schließen des Dialogs?

**Relevante Umsetzung:** TKT-295 (13.03.2026), TKT-293  
**UI-Status:** vollständig implementiert; erreichbar über Einstellungen → Account-Tab

---

## 21. Kompakte Testmatrix für manuelle Durchsprachen

| Featuregruppe | Happy Path | Edge Case | Erwartetes UI-Signal | Update-Hinweis |
|---|---|---|---|---|
| Einstieg & Tutorial | Neuer User findet ins Produkt und erledigt erste Schritte geführt | Tutorial erscheint zu oft, zu spät oder bei falschem Kontext | Welcome Panel, Tutorial Chip, Spotlight, Challenge-Checklist | Bei jeder Onboarding-Änderung prüfen |
| Chat → Graph → Artefakt | Chat erzeugt oder verändert den richtigen Knoten; Plan-Schritte sind sichtbar | Falsches Zielartefakt, unklare Rückmeldung, Undo greift nicht | Sichtbarer Graph-Change, Overlay-Update, PlanSteps-Anzeige, Undo/Redo | Zentraler Regressionstest |
| Overlay & Freigabe | Nutzer kann lesen, ändern, freigeben und Typ prüfen | Freigabe unklar, Typwechsel missverständlich | Icon-Zustand, Typ-Chip, Modal | Besonders nach UI-Polish prüfen |
| Ask Me | Interview führt zu brauchbarem Inhalt oder klaren Aktionen | Fragen wirken unpassend, Inline-Aktion irritiert, Bootstrap zu früh | AskMe-Button, Aktionskarten, Bootstrap-CTA, Abschlussbanner | Hoher Gesprächs- und UX-Abstimmungsbedarf |
| Guided Creation | Domainpack schlägt guten Einstieg und Child-Typen vor | Vorschläge passen fachlich nicht oder generischer Pfad fehlt | Create-Modal, Child-Suggest-Modal, Domainpack-Wording | Mit jedem Domainpack-Update gegenprüfen |
| Dateien & OCR | Upload wird verarbeitet und später im Kontext genutzt | Datei bleibt hängen oder Kontextnutzung ist nicht erkennbar | File-Status, Vorschau, Usage-Hinweis | Relevanz für Wissensarbeit hoch |
| Web/Deep/Hybrid Search | Recherche liefert belastbarere Antworten | `/deep` bringt keinen Mehrwert oder Quellen werden schlecht gemischt | Antwortqualität, Quellenhinweise, Suchverhalten | Nach jeder Search-Änderung fachlich prüfen |
| Tabellenrecherche | Tabellen werden faktensicher ergänzt | Halluzinierte Namen oder Vermischung von Zeilen | Saubere Tabellenantwort, keine falschen Fakten | Kritisch für Vertrauenswürdigkeit |
| Splits & Graph-Optimierung | Große Inhalte werden sinnvoll strukturierbar; Optimize-Review zeigt anwendbare Changes | Split erzeugt Chaos oder Review-only-/Apply-Changes werden verwechselt | Split-Vorschau, Optimize-Dialog, Before/After, Undo | Inhaltlich immer mitdenken, nicht nur technisch |
| Formate & Embeds | Formate (Tabelle, Präsentation, EPK, Mermaid) werden korrekt dargestellt | Falscher Modus, Embed wirkt kaputt oder Regenerate unklar | Format-Icon, Mode-Badge, Embed-Banner | Wichtig bei Cross-Format-Durchsprachen |
| Verbindungen & externe Quellen | Quellen verbinden sich und liefern nutzbaren Kontext | Sync-Status unklar, Refresh wirkungslos | Verbindungsstatus, Refresh-Log, Widerruf | Besonders in Demos und Admin-Tests relevant |
| Sharing & Kollaboration | Link teilen und korrekt öffnen | Scope missverständlich oder Invite-Fluss bricht | Share-Popover, read-only View, Invite-Link | Mit Security- und UX-Blick testen |
| Registry & Review | Review-Arbeit geht schneller | Liste zu dicht oder Bulk-Aktionen zu riskant | Gruppierung, Filter, Inline-Actions | Gute Basis für Review-Workshops |
| Graph-Navigation | Große Graphen bleiben orientierbar; Primärkanten und Fokuskontext bleiben lesbar | Zoom-Stufen, Kantenpriorisierung oder Reorder wirken irritierend | Minimap, Fokus-Effekt, Icon-only-Zoom, Edge-Cues | Visuell immer im echten Datenbestand testen |
| Organisationslernen & Qualität | Qualitäts- und Reifestatus helfen bei Entscheidungen; Analytics-Zahlen stimmen | Signale sind da, aber nicht verständlich oder nützlich | Dashboard, Quality-Icons, Rescore-Effekt, AnalyticsScreen | Regelmäßig gegen Nutzernutzen spiegeln |
| MCP Artefakt-Review | Prüfung startet und liefert strukturiertes Ergebnis mit Flags | Tab nicht sichtbar für nicht konfigurierte Typen; Fehler bei nicht erreichbarem Experten | 🔬 KI-Review Tab, Flag-Badges, Expert-Name | Nach Domainpack-Wechsel Verfügbarkeit prüfen |
| Domainpack Designer (Superadmin) | Datei öffnen, bearbeiten, validieren, aktivieren in einem Flow | Staging-/Live-Verwechslung, Konflikterkennung bei Mehrfach-Admin | Raw-Editor, Formulare, Validierungsfehler, Activate-Button, Graph-View | Nur Superadmin-Tests; bei Pack-Änderungen immer Preview nutzen |
| Text/Context & Lifecycle | Context aufbauen → Lifecycle lesen → empfohlene Aktion oder Version prüfen | Lifecycle-Summary passt nicht zur Timeline; Restore wirkt größer als erwartet | Context-Tab, Lifecycle-Tab, Status-Badges, Versionskarten, CTA-Karten | Nach jeder Änderung an Overlay-Tabs und Lifecycle-Contract prüfen |
| Kontrollierte Artefaktaktionen | Checkpoint lesen → passende Aktion wählen → Run-Zusammenfassung prüfen | Falscher Decision-Typ oder unklare nächste Aktion | Checkpoint-Hinweis, Run-Block, offene Entscheidungen | Besonders bei Apply-/Review-Flows gegen Produktsemantik testen |
| Research-gestützte Generierung | Generate/Refresh mit Research → Badge und Quellen prüfen | Lauf degradiert still oder Quellen fehlen | Research-Badge, Quellenhinweise, Run-Zusammenfassung | Bei jedem Research- oder Provider-Update gegenprüfen |
| Graph-Kollaboration | Presence sehen → Follow starten → Catch-up oder Graph-Feedback öffnen | Follow bleibt hängen; Catch-up-Zähler oder Mentions sind inkonsistent | Presence-Bar, Follow-Zustand, Catch-up-Chip, Graph-Feedback-Panel | Immer mit zwei aktiven Nutzern und echten Änderungen testen |
| Quellen-Vorschläge aus Chat | Schalter aktivieren → Chat starten → Vorschlag mit „Als Beleg" bestätigen → im Beleg-Tab prüfen | Schalter aus → keine Vorschläge; Duplikat → kein erneuter Vorschlag | Vorschlagskacheln unter Antwort, „Als Beleg"-Button, Beleg-Tab im Overlay | Nach Schalter-Änderungen und nach Beleg-Änderungen am Artefakt prüfen |
| Nutzerprofil & User Interview | Einstellungen → Account → Erkenntnisse lesen, Eintrag löschen, Zusammenfassung anzeigen | Leeres Profil zeigt „User Interview starten"; Interview startet und schließt Dialog | Profil-Panel, Löschen-Icons, Zusammenfassungs-Button, Interview-Start | Bei neuem Account und nach jedem abgeschlossenen User Interview gegenprüfen |
| Bulk Mode | *(teilweise implementiert)* Text analysieren → `planned_creations` prüfen → Auswahl bestätigen | Zu viele Konflikte auf einmal; kein globaler Einstiegspunkt; Strukturkarten unklar | Bulk-Panel, SSE-Fortschritt, Strukturdialog, Budgetregler | Review-Flow ist umgesetzt, produktiver Einstiegspunkt fehlt noch |

---

## 20. Ergänzende Feature-Teile aus Ticketsicht, die nicht als eigene Hauptgruppe geführt werden

Diese Punkte sind **implementiert und aus Ticketsicht relevant**, wurden aber **nicht als eigene Hauptfeaturegruppe** aufgebaut, weil sie entweder zu klein, zu technisch, zu querschnittlich oder in einer größeren Gruppe bereits mitgemeint sind.

| Ticket-/Sprint-Sicht | Feature-Teil aus Nutzersicht | Warum nicht eigene Hauptgruppe | Prüfhinweis für manuelle Tests |
|---|---|---|---|
| SPRINT-3.2 | One-shot Bootstrap, Smart Paste Decompose, Research Datasets | Eher spezialisierte Einstiegs- und Datenpflegefunktionen, keine wiederkehrende Hauptnavigation | Prüfen, ob große Eingaben sinnvoll zerlegt und als Artefakte sichtbar werden |
| SPRINT-3.6 / 3.7 | Provider-Präferenzen, Provider-Health, Fehlerklassen, Kosten-/Fallback-Telemetrie | Vor allem Admin-/Betriebsnähe; für Nutzer relevant, aber kein dominanter Primärflow | In Settings prüfen, ob Providerwahl und Fehlerbilder verständlich sind |
| SPRINT-3.8 | Connector-Schedules, Refresh-Log, Widerruf, Provenienz-Badges | Gehört fachlich zu Verbindungen, ist aber eher Detailtiefe für Betrieb und Review | Prüfen, ob Refresh-Historie und Aktualisierungszustand klar genug sind |
| SPRINT-3.9 / TKT-303 | WritePlan-Vorschau (`PlanSteps`) und confirm-before-apply bei Sheets Write-Back | Spezialfall eines Connector-Workflows, kein breites Kernfeature | Prüfen, ob vor externem Schreiben immer ein verständlicher, übersprungbarer Ausführungsplan erscheint |
| SPRINT-3.10 / 3.11 | Share-Scope-Auswahl, Laufzeit, viraler CTA auf read-only Seite | Detailtiefe des Sharing-Flows, kein eigener Hauptblock nötig | Prüfen, ob Leser sofort verstehen, was geteilt wurde und wie lange |
| SPRINT-3.13 | Minimap-Klick, Minimap-Drag, animierte Fokuswechsel, Kantenlabels | Gehört zur Navigation, aber zu fein granular für die Hauptliste | In großen Graphen testen, ob Orientierung real besser wird |
| SPRINT-RAG-4 / SPRINT-3.14 | Split-Schwellen, Split-Modi, Tenant-Presets | Konfiguration und Steuerung eines bestehenden Hauptfeatures | Prüfen, ob Split-Verhalten für verschiedene Größen und Modi nachvollziehbar bleibt |
| SPRINT-3.16 | Modus „Überarbeiten" vs. „Ersetzen", Graph-/Teilgraph-Generierung, Policy-gesteuerte Erzeugungsaktionen | Teil des Generierungs- und Arbeitsflusses, aber derzeit kein eigenständiger dominanter Benutzerbegriff | Prüfen, ob Nutzer versteht, was überschrieben und was ergänzt wird |
| SPRINT-4.8 | Qualitätsflag für halluzinierte Personen und vorsichtigeres Suchverhalten | Sichtbar eher als Qualitätswirkung denn als direktes Bedienfeature | Gezielt Tabellen mit unvollständigen Fakten testen |
| SPRINT-4.13 | Domainpack-Icons, übersetzte Kontextmenütexte, Entfernung seltener Menüeinträge | UI-Polish und Klarheit statt eigene Featurekategorie | Prüfen, ob Menüs aufgeräumter und sprachlich konsistent wirken |
| SPRINT-4.14 | Redis-Cache, Fallback-Kaskade, Query-Rewrite, selektives Jina | Technische Suchverbesserungen, die sich vor allem in Ergebnisqualität und Geschwindigkeit zeigen | Dieselbe Suchanfrage mehrfach vergleichen: Qualität, Tempo, Robustheit |
| SPRINT-4.16 | IMAP-, Drive-, SharePoint- und Kalender-Connectoren als einzelne Unterfeatures | Bereits unter Hybrid Search und Verbindungen enthalten, einzeln aber testrelevant | Je Quelle separat testen: Sichtbarkeit, Sync, Nutzbarkeit im Chat |
| SPRINT-4.17 | Monochromer AskMe-Button, Auto-Dismiss des Banners, ausgeblendetes Undo/Redo | Feine UI-Verbesserungen innerhalb bestehender Hauptgruppen | Prüfen, ob die UI ruhiger wirkt, ohne Bedienbarkeit zu verlieren |
| TKT-053 | EPK-Renderer (Ereignisgesteuerte Prozesskette): View-only-Darstellung von Prozessflüssen | Spezialformat-Renderer, bereits unter Formate (#10) mitgemeint | Prüfen, ob EPK-Artefakte mit Nodes und Kanten korrekt gerendert werden |
| TKT-291 | Challenge-Checklist: Domainpack-Challenges als geführte Einstiegsaufgaben im Workspace | Onboarding-Ergänzung, bereits unter Einstieg & Tutorial (#1) mitgemeint | Prüfen, ob Challenges zur aktuellen Workspace-Domäne passen und beim Abschluss korrekt markiert werden |
| SPRINT-4.1 / TKT-123 | AnalyticsScreen für Admins: Nutzungsmetriken, Qualitätskennzahlen, Maturity-Panel pro Zeitfenster | Admin-Funktion, bereits unter Organisationslernen (#15) mitgemeint; kein primärer Nutzer-Flow | Als Admin in den Analytics-Bereich wechseln und Chart-Daten gegen reale Nutzung prüfen |
| SPRINT-5.4 | JSON-Export/Import für Domainpacks (maschinenlesbar, reimportierbar) | Unterfeature des Domainpack Designers (#17) | Prüfen, ob Export-Import-Zyklus verlustfrei ist und Schema-Fehler beim Import klar gemeldet werden |

Praktische Regel: Wenn ein solcher Teil in Reviews regelmäßig eigene Diskussionen auslöst, sollte er beim nächsten Update aus diesem Abschnitt in eine eigene Hauptfeaturegruppe aufsteigen.

---

## 21. Zuordnung: Featuregruppen → relevante Tickets

Diese Tabelle dient als schnelle Brücke zwischen **Benutzersicht** und **Ticket-/Sprint-Sicht**.

| Featuregruppe | Relevante Tickets / Ticketblöcke |
|---|---|
| Einstieg & Tutorial | TKT-151–155, TKT-163–169, TKT-291 |
| Chat → Graph → Artefakt | Kern-Workbench + TKT-303, TKT-335–339, TKT-409–413 |
| Artefakt-Overlay & Freigabe | TKT-396–398, TKT-409, TKT-410, TKT-413 |
| Ask Me: Interview, Inline-Aktionen & Bootstrap | TKT-349–351, TKT-390, TKT-391, TKT-411, TKT-412 |
| Guided Creation über Domainpacks | TKT-392–395 |
| Dateien, Vorschau, OCR und Artefaktkontext | TKT-235–241, TKT-343, TKT-345–348 |
| Websuche, Deep Search und Hybrid Search | TKT-399–408 |
| Faktensichere Tabellenrecherche | TKT-382–386 |
| Splits, Strukturpflege und Graph-Optimierung | TKT-250–256, TKT-321–334, TKT-500–503 |
| Formate, Tabellen, Präsentationen und Connector-Embeds | TKT-053, TKT-FMT-301, TKT-FMT-306, TKT-FMT-311–349, TKT-311, TKT-355, TKT-356, TKT-360 |
| Verbindungen & externe Quellen | TKT-FMT-321–329, TKT-FMT-331–338, TKT-372–378, TKT-406–408 |
| Sharing, Permalinks und Kollaboration | TKT-314–317 |
| Registry, Review und Arbeitslisten | TKT-164, TKT-340–342 |
| Graph-Navigation und visuelle Orientierung | TKT-318–320, TKT-396–398, TKT-502–503 |
| Organisationslernen und Qualitätsrückmeldungen | TKT-123, TKT-349, TKT-382–385, TKT-391 |
| MCP-basierter Artefakt-Review | TKT-429–434 |
| Domainpack Designer (Superadmin) | TKT-414–428 |
| Text/Context-Arbeit, Lifecycle-Signale und context-first Generierung | TKT-514, TKT-518–521 |
| Kontrollierte Artefaktaktionen: Human Checkpoints, Apply-Flows und Execution Runs | TKT-511, TKT-515–517 |
| Research-gestützte Artefaktgenerierung mit Quellen-Transparenz | TKT-513 |
| Graph-Kollaboration: Presence, Follow, Mentions und Overlay-Kontext | TKT-512 |
| Bulk Mode *(teilweise implementiert)* | TKT-435–446, TKT-457, TKT-497–499 |

Hinweise:
- Die Tabelle ist **nicht** als vollständige technische Ticketinventur gedacht, sondern als pragmatische Zuordnung für Reviews und Testplanung.
- Querschnittsthemen können bewusst in mehreren Featuregruppen auftauchen, wenn sie aus Benutzersicht mehrere Flows beeinflussen.

---

## Nicht Teil dieses Dokuments

Bewusst nicht aufgeführt sind:
- reine Infrastruktur- und Backend-Refactorings
- Migrationsdetails
- Test-Harnesses und QS-Mechaniken ohne Benutzersicht

---

## Pflegehinweis

`features.md` sollte immer dann aktualisiert werden, wenn mindestens eines der folgenden Dinge passiert:

- ein Sprint mit sichtbaren UI- oder Nutzerfluss-Änderungen auf `done` geht
- ein bestehendes Feature in Durchsprachen neu zugeschnitten wird
- ein manueller Test zeigt, dass Aktivierung, Nutzen oder Erwartung aus Nutzersicht anders beschrieben werden sollte
- ein „geplant"-Feature in Umsetzung übergeht (Status-Zeile und UI-Hinweis aktualisieren)

Damit bleibt das Dokument die **Basis für manuelle Tests, fachliche Durchsprachen und inhaltliche Updates**.
