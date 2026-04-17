# AI Workbench (Enterprise) — Detailkonzept UI/UX

Stand: 2. März 2026

> Dieser Text ist aus [konzept.md](konzept.md) ausgelagert.
>
> Zweck: Alle UI/UX-Festlegungen (Interaktion, Workbench, Zoom, Menüs, Onboarding,
> visuelle Semantik, Registry-Views) liegen gebündelt in einem Dokument.
>
> Hinweis zur Nummerierung: Die Abschnittsnummern (§4.1–§4.8) wurden bewusst beibehalten,
> damit bestehende Verweise („vgl. §4.6“) weiterhin eindeutig bleiben.

---

## Ticket-Mapping (Update 7. März 2026)

| UX-Cluster | Tickets | Abdeckung im Konzept |
|---|---|---|
| Fokuszentrierte Graph-Navigation | TKT-318 | §4.1 (Graph als Primärfokus), §4.4 (Navigation), §4.5 (Kontextmenü/Fokus setzen) |
| Dynamischer Fokus-Zoom & Hierarchie-Hervorhebung | TKT-319 | §4.3 (Semantischer Zoom), §4.1 (Fokusgraph/Fokusartefakt) |
| Minimap-Navigation (Click-to-Center / Drag-to-Pan) | TKT-320 | §4.1 (Graph live + Navigation), §4.4 (Bedienung) |

---

## 4) Interaktion & UX-Mechanik
### 4.1 Arbeitsmodus: Chat + Graph Workbench
- Nutzer arbeitet im Chat (Intent, Generierung, Steuerung).
- Der Graph visualisiert Struktur, Kontexte, Artefakte, Abhängigkeiten.
- **Layout-Prinzip (Festlegung):** Beide Elemente sind gleichzeitig verfügbar.
- **Räumliche Metapher:** Graph als „Horizont/Sternenkreisbogen“ im oberen Bereich, Chat dauerhaft darunter.
- **Layout-Varianten (Festlegung):** Der Darstellungsmodus ist per `Settings > apperance` umschaltbar.
  - `Sternenhorizont + Chat unten` (Default)
  - `Chat links + Graph rechts`
  - `Graph links + Chat rechts`
  - `Dual Full` (50/50, mit Splitter)
  - `Focus Chat` (Graph als Minimap/kompakt)
  - `Focus Graph` (Chat kompakt mit Eingabeleiste)
- Ziel: Kontext bleibt sichtbar, während Eingaben/Iteration im Chat ohne Moduswechsel laufen.
- **Fokusregel (Festlegung):** Der primäre kognitive Fokus liegt auf der Struktur oberhalb des Chats; der Chat dient als Steuer- und Generierungsfläche.
- **Aktualität (Festlegung):** Die Graphansicht ist stets live aktuell und zeigt Strukturänderungen sofort.

Realtime-Update-Mechanismus (Festlegung MVP):
- Primär: **Polling** (`GET /graphs/{graph_id}/view?zoom=...` alle 2–5 Sekunden, wenn Chat aktiv ist). Einfach, zuverlässig, MVP-gerecht.
- Optional (opt-in per Feature-Flag `REALTIME_ENABLED`): **WebSocket/Socket.io** — Server pusht `graph_patch`-Events nach Patch-Persist; Client merged optimistisch.
- Festlegung: Im MVP ist Polling der Default; WebSocket wird als separates Feature bereitgestellt sobald Polling-Latenz nicht mehr akzeptabel.
- Konfliktstrategie (Festlegung): Last-Write-Wins auf Feld-Ebene; Konflikte werden als `conflict`-Event in `trace_events` protokolliert.
- Multi-Graph-View (Festlegung): Eine View kann mehrere Graphen enthalten.
- Graph-Navigation (Festlegung): Wechsel zwischen Graphen per Klick und Tastenkürzel.
- Fokusgraph (Festlegung): Ein aktiver Graph steht im Fokus und wird visuell hervorgehoben.
- Fokusartefakt (Festlegung): Innerhalb des aktiven Graphen kann ein einzelnes Artefakt als Fokusartefakt hervorgehoben werden.
- Graph-Suche (Festlegung): Suche navigiert zu Graphen, deren Artefakte auf die Suchanfrage matchen.
- Suchscope (Festlegung C): Umschaltbar per Toggle `Workspace | Tenant` mit optionalen Filtern (Workspace/Graph).
- Suchranking (Festlegung): erste 3 Treffer nach `zuletzt geändert`, danach Sortierung nach Relevanz.
- Smart Queries (Festlegung C): vordefinierte/speicherbare Smart Queries erst ab Phase 2; MVP startet mit freier Suche.
- Suchtyp (Festlegung A): Semantische Suche ist bereits im MVP enthalten.
- Ergebnis-Erklärung (Festlegung A): Jedes Suchergebnis zeigt einen knappen „Warum gefunden“-Hinweis.
- Such-Trefferaktion (Festlegung B): Klick öffnet zuerst eine Vorschau; von dort optionaler Sprung zum Graph/Fokusartefakt.
- Vorschau-Container (Festlegung B): Suchvorschau wird als Sidepanel dargestellt.
- Sidepanel-Position (Festlegung A): Standardposition rechts.
- Sidepanel-Breite (Festlegung B): per Splitter verstellbar.
- Sidepanel-Persistenz (Festlegung A): zuletzt gewählte Breite wird lokal pro Gerät/Browser gespeichert.
- Sidepanel-Rolle (Festlegung B): generisches Detailpanel für Suche, Artefaktvorschau und Trace-/Kontextdetails.
- Sidepanel-Struktur (Festlegung A): interne Tabs im Sidepanel (z. B. `Preview`, `Context`, `Trace`).
- Sidepanel-Tabreihenfolge (Festlegung A): `Preview` → `Context` → `Trace`.
- Sidepanel-Starttab (Festlegung B): zuletzt genutzter Tab wird gemerkt und wieder geöffnet.
- Sidepanel-Tab-Persistenz (Festlegung A): lokal pro Gerät/Browser.
- Naming (Festlegung B): Neue Cluster/Graphen werden initial automatisch durch AI benannt; Nutzer kann sofort umbenennen.
- Naming-Schema (Festlegung C): Namensschema ist pro Domainpack konfigurierbar (mit Default-Schema).
- Rename-Sync (Festlegung A): Bei Umbenennung eines Graphen synchronisiert die AI verknüpfte Labels/Bezüge automatisch.
- Audit-Markierung (Festlegung A): Rename-Propagation wird als eigener Change-Typ `rename_propagation` protokolliert.
- Propagation-Scope (Festlegung A): Rename-Propagation wirkt nur innerhalb des aktiven Graphen.
- Erweiterte Propagation (Festlegung A): Optional als explizite Nutzeraktion „auch in verbundenen Graphen anwenden“.
- Zielauswahl (Festlegung A): Bei erweiterter Propagation werden alle verbundenen Graphen automatisch einbezogen.
- Bestätigung (Festlegung C): Vor graphübergreifender Propagation erscheint eine Bestätigung mit Option „nicht mehr fragen“ pro Nutzer.
- Präferenz-Scope (Festlegung A): „nicht mehr fragen“ gilt ausschließlich für Rename-Propagation.

### 4.2 Blau/Grau Logik
- **Blau (confirmed):** vom System erzeugt und **persistiert** (Auto-confirm nach Regeln).
- **Grau (proposed):** Vorschläge/antizipierte nächste Deliverables oder Strukturblöcke.

**UX-Semantik (Festlegung, normativ):** `confirmed` (Blau) bedeutet „persistiert / real“ — **nicht** „vom User geprüft“. User-Freigabe heißt `approved` (Freigabestatus). Diese Trennung ist verbindlich für UI-Labels und Onboarding: **Blau = systemseitig gesichert; Freigegeben = User hat Accept gedrückt.**

**Festlegung:** Vollautomatisches Bestätigen (Auto-confirm). AI-Änderungen werden sofort persistiert.

**Konsequenz:** Es braucht extrem leichtes **Undo/Redo** statt „commit/reject“.
- UI: `Undo`/`Redo` (Toolbar + Shortcut)
- Chat: Commands `undo`, `redo`, optional `revert <trace_id>`
- Jede AI-Aktion erzeugt einen `trace_id` als Revisionsanker.
- **Undo-Policy (Festlegung MVP):** mindestens 20 Schritte **workspace-weit** (sessionübergreifend).

**Horizont-Verhalten bei neuen Themen (Festlegung):**
- Neue Themenzweige erscheinen zunächst als **graue Vorahnung** (Prognose).
- Bei fortgesetzter Arbeit (mehr Input/Bezug im Chat) verdichten sie sich sichtbar zu stabilen, bestätigten Strukturelementen.

**Artefakt-Vorschlagszustand (Festlegung):**
- Von der AI vorgeschlagene Artefakte erscheinen zunächst **grau/gestrichelt**.
- Bestätigung erfolgt per **Klick** im Graph oder per **Chat-Befehl**.
- Status-Trennung (Festlegung): **Persistenzstatus** und **Freigabestatus** sind getrennt.
  - Persistenzstatus: Änderungen werden durch Auto-confirm sofort gespeichert.
  - Freigabestatus: fachliche Verwendung in nachgelagerten Freigabe-Gates erst nach `approve`.
- Default-Statusregel (Festlegung): Neu erzeugte AI-Artefakte starten als `persisted_unapproved` (= `artifacts.status = confirmed` + `artifacts.approval_status = unapproved`), bis der Nutzer sie freigibt.
- Kontextregel bleibt aktiv: `persisted_unapproved` darf als Kontext einfließen, aber mit reduzierter Gewichtung.

Status-UX-Vereinfachung (Festlegung): Die primäre UI zeigt drei vereinfachte Ebenen:
- **Vorschlag** (grau/gestrichelt) = `artifacts.status = proposed`
- **Bestätigt** (blau) = `artifacts.status = confirmed`
- **Freigegeben** (grüner Badge) = `artifacts.approval_status = approved`
- `quality_status` wird **nicht** dauerhaft prominent angezeigt; er erscheint nur kontextuell in der Detailansicht/Artefaktkarte (kein permanenter Badge in der Graph-Ansicht).
- Ersthinweis Blau/Grau (Festlegung): Beim ersten Erscheinen von `proposed`-Elementen wird einmalig ein Tooltip eingeblendet: „Grau = KI-Vorschlag — klicken zum Bestätigen." Nicht erneut anzeigen nach Dismiss (lokal gespeichert).

**Typ offen (Late Binding, normativ):**
- Ein Artefakt **MAY** `confirmed` (blau) sein, obwohl sein finaler `artifact_type` noch nicht gebunden ist.
- In diesem Fall **MUST** die UI einen dezenten Badge „Typ offen“ anzeigen, wenn `artifact_type_binding_status != bound`.
- Typ-Offenheit **MUST NOT** die Arbeit blockieren (Flow-first). Das System arbeitet weiter und nutzt bis zur Bindung `generic_container` + Kandidatenmenge für Kontextbildung und Vorschläge.

### 4.3 Semantischer Zoom (Pflicht für MVP)
- Zoom-Level steuert:
  - sichtbare Detailtiefe (Nodes/Edges)
  - Umfang des AI-Kontexts (PromptAssembler)
  - Tiefe/Anzahl der Vorschläge (Grau)
- Zoom-Ersthinweis (Festlegung): Beim ersten Zoom-Wechsel eines Nutzers erscheint einmalig ein Tooltip: „Zoom steuert Detailgrad und KI-Kontext." Nicht erneut nach Dismiss (lokal gespeichert).

**Zoom-Level-Definition (Festlegung MVP, normativ): 3 deterministische Level**

| Level | Name | Sichtbar im Graph | KI-Kontext |
|---|---|---|---|
| 1 | Übersicht | Node-Titel + Status-Badge; kein Body; Edges | Nur Titel + Typ |
| 2 | Mittel | Titel + Status-Badge + Kurzvorschau (erste Zeile Body) | Titel + Typ + Snippet |
| 3 | Detail | Voller Artefakt-Inhalt (Vollansicht) | Vollständiger Artefakt-Inhalt |

- Slice-Contract: Jeder Level liefert exakt diese Felder — keine dynamischen Ausnahmen ohne explizite Erweiterung des Contracts.
- Level-Wechsel ist deterministisch (kein flüssiges Scrollen); UI zeigt aktuellen Level klar an.
- 4+ Level sind Phase-2-Scope.

### 4.4 Navigation & Bedienung
- Tastenkürzel sind Teil des MVP für schnelle Navigation durch Artefakte und Strukturen.
- Minimum: Fokuswechsel Chat/Graph, nächstes/vorheriges Artefakt, Undo/Redo, Öffnen/Schließen Vollansicht.
- Interaktive Dialogkarten (Festlegung, MVP-light): Der Chat unterstützt strukturierte Antwortkarten mit auswählbaren Optionen (`single-select`, `multi-select`) und optionalem Freitextfeld.
- Dialogkarten sind Chat-Primitive (keine Sondermodalität): sie erscheinen als normale Assistant-Nachrichten mit Interaktionsstatus `open|answered|expired|cancelled`.
- Antwortregel (Festlegung): Pro Dialogkarte wird genau eine Nutzerantwort persistent gespeichert; Mehrfachklicks sind idempotent.
- Accessibility (Festlegung): Optionen sind per Tastatur vollständig nutzbar (Tab/Shift+Tab, Enter/Space, Esc zum Abbruch).
- UI-Einfachheit (Festlegung): möglichst reduzierte Oberfläche mit zentralem `Settings`-Einstieg (Icon).
- Settings-Pattern (Festlegung): `Settings` öffnen als **Modal mit Sidebar-Tabs**.
- Personal-Expert-Konfiguration liegt als Teil der `Settings` (kein separater Hauptbereich in der Navigation).
- Settings-Informationsarchitektur (Festlegung): klare optische Hierarchie je Tab — **Basics oben**, komplexe Detailoptionen tiefer/sekundär.
- Kein Wizard-Flow; Konfiguration bleibt direkt, strukturiert und dauerhaft zugänglich.
- Verbindliche Top-Level-Tabs (MVP, Stand 4.03.2026): `Account`, `apperance`, `Personal Expert`, `Other Experts`, `Domainpacks`, `Search`.
- Tab-Prinzip (Festlegung): `Other Experts` ist ein eigener Settings-Tab und kein Unterabschnitt von `Personal Expert`.
- Account-/Session-Aktionen (Festlegung): Logout liegt außerhalb des Settings-Dialogs (Profilmenü), nicht als Settings-Option.
- Ergänzende Tabs (MVP-light): `Tool Permissions` (tenant-policy-gesteuert für `tenant_admin`) und `Onboarding`.
- Onboarding-Reset (Festlegung): `Settings > Onboarding > Onboarding zurücksetzen` löscht nur `onboarding_stage`; alle anderen UI-Präferenzen bleiben unverändert.
- Sprache (Festlegung): Standardsprache ist **Englisch**; Sprache ist in `Settings > apperance` umschaltbar.
- Sprache (UI-Reihenfolge, Festlegung): In `Settings > apperance` steht Sprache vor Theme/Daymode-Optionen.
- Sprachscope (Festlegung B): Spracheinstellung gilt für UI **und** Standardausgabe des persönlichen Experts.
- Artefakt-Sprache (Festlegung B): pro Artefakt separat setzbar; Default folgt der UI/Expert-Sprache.
- Mixed-Language-Verhalten (Festlegung A): Bei gemischter Spracheingabe erkennt das System die Sprache automatisch und passt die Ausgabe an; ein kurzer Hinweis („switched output language“) wird angezeigt.
- Darstellung (Festlegung): Layout-Presets können vom Nutzer jederzeit gewechselt werden.
- Startverhalten Layout (Festlegung B): zuletzt genutzter Layoutmodus wird **lokal pro Gerät/Browser** gespeichert und beim Start wiederhergestellt.
- Priorität Layoutpräferenz (Festlegung A): User-Präferenz hat immer Vorrang; Workspaces überschreiben den Modus nicht.
- UI-Reset (Festlegung A): `Settings > apperance` enthält einen „Reset UI Preferences“-Button für lokale Anzeigepräferenzen (Layout, Sidepanel-Breite, Sidepanel-Tab).
- Reset-Verhalten (Festlegung A): Reset wirkt sofort ohne zusätzliche Bestätigung.
- Reset-Feedback (Festlegung): Nach dem Reset erscheint ein kurzer Hinweis („UI preferences reset").
- Reset-Trace (Festlegung A): kein zusätzlicher Trace-Eintrag, nur UI-Toast.
- `About me` Ownership (Festlegung): In `Settings > Account` steuert ein Modus `By me | By my Expert`, **wer** den Text pflegt.
- `About me` Editierregel (Festlegung): Bei `By me` ist das Feld editierbar; bei `By my Expert` ist das Feld read-only/gesperrt.
- Personal-Expert-Abgrenzung (Festlegung): `About me` wird nicht im Tab `Personal Expert` bearbeitet.
- Avatar-Eingabe (Festlegung): Profilbild wird per Datei-Upload (Image-File) gesetzt; URL-Eingabe ist kein UI-Pfad.

UX-Detailregel:
- Mikro-Interaktionen und UI-Feinheiten (z. B. Timing, Spacing, kleine Hinweise, Default-Fokus) werden nach Best Practices umgesetzt, ohne separate fachliche Freigabe.

---

### 4.4a Ask Me — Adaptives LLM-Interview (Phase 4 / SPRINT-4.2)

**Ziel:** Der Graph fragt den Nutzer adaptiv aus, statt auf manuellen Input zu warten. Ask Me löst das „Blank Page Problem" für neue und bestehende Artefakte.

#### Aktivierung
- **Kontextmenü** am Artefakt: „Ask Me starten" (neues Artefakt) oder „Was fehlt noch?" (bestehendes Artefakt → Lückenanalyse)
- **Chat-Aktion**: `/ask-me` oder Button in der Chat-Input-Leiste

#### UX-Mechanik
- **QuestionBar** wird über der Promptzeile eingeblendet (nicht-modal, Chat bleibt scrollbar).
- Immer genau **eine Frage** sichtbar — kein Fragebogen-Modus.
- Jede Frage enthält **3–4 vorformulierte Antwort-Chips** (Optionswahl) + Freitextfeld.
- Zusätzlich immer verfügbar: **„Andere Formulierung?"** (Rephrase, in-place, keine Session-Unterbrechung).
- **X-Button** beendet die Session; der Personal Expert postet eine Zusammenfassung als Chat-Nachricht.
- **Fortschrittshinweis**: dezenter Text „Frage N / ~M" in der QuestionBar.
- Ab Frage 5: **Suggest-Banner** „Genug für ersten Entwurf — Artefakt erstellen?" (Ja / Weiter).

#### Speculative Prefetch (Performance-Modell)
- Die LLM plant intern **2–3 Fragen im Voraus** mit Antwortoptionen in einem einzigen LLM-Call.
- **Optionswahl** → kein weiterer LLM-Call (Prefetch-Cache wird genutzt).
- **Freitext-Antwort** → LLM-Call für Neuplanung.
- Nach **2 aufeinanderfolgenden Freitext-Antworten** → vollständiger Cache-Reset.
- Ziel: ~80% der Fragen ohne LLM-Latenz beantwortbar.

#### Persistenz & Context-Konsolidierung
- Jede Antwort wird **sofort** in den Kontext des Artefakts/Graphs gemerged — kein Verlust bei Abbruch.
- Bei widersprüchlichen Antworten gewinnt die spätere; Widersprüche werden bei der Summary gemeldet.
- Session-Summary beim Schließen enthält: _Was wir geklärt haben_ / _Offene Punkte_ / _Jetzt formulierbar_.

#### Reverse-Modus: Lückenanalyse auf bestehende Artefakte
- Ask Me kann auf ein **bestehendes Artefakt** angewendet werden.
- Die LLM analysiert Artefakt-Inhalt gegen die **QA-Kriterien des Domainpacks** und stellt nur Fragen zu fehlenden Punkten.
- Activation: Kontextmenü → „Was fehlt noch?"
- Summary nach Abschluss: „Alle Lücken geschlossen" oder „Verbleibende Lücken: …"

#### Quality Chip Badge (Async Open Questions)
- Offene Ask-Me-Fragen einer geschlossenen Session bleiben als **Badge am Quality Chip** sichtbar: `◉ 3 offene Fragen`.
- Klick öffnet Details-Bereich „Offene Fragen" mit Liste + „Jetzt beantworten"-Button.
- Button öffnet Session im **Resume-Modus** (Fortsetzung, kein Neustart).
- Badge verschwindet, wenn alle Fragen beantwortet oder Session verworfen.

#### Abgrenzung zu Dialogkarten (§4.4)
- Dialogkarten sind **Chat-Primitive** (erscheinen als Assistenznachrichten im Chat-Verlauf).
- Die Ask-Me-QuestionBar ist eine **persistente Chat-Overlay-Komponente** oberhalb der Eingabeleiste — kein Chat-Message-Format.
- Beide Mechaniken können gleichzeitig aktiv sein und schließen sich nicht aus.

**Tickets:** TKT-349 (Backend Session + Prefetch), TKT-350 (Context Persistence), TKT-351 (UI QuestionBar), TKT-352 (Reverse-Modus), TKT-353 (Quality Chip Badge), TKT-354 (Domainpack-Integration)

---

### 4.5 Artefakt-Kontextmenü (Rechtsklick / Long-Press)

**Designprinzipien (Festlegung):**
- Max. 9 Einträge auf der ersten Ebene; seltene Aktionen hinter „Mehr…" (ausgeklappt).
- Menü ist **dynamisch**: Inhalt und Hervorhebung passen sich an Artefakt-Typ und Status an.
- Tastenkürzel werden direkt im Menü angezeigt (Cmd/Ctrl-Variante je OS).
- Mobile/Tablet: Long-Press öffnet dasselbe Menü.
- Barrierefreiheit (Festlegung): Menü vollständig per Tastatur erreichbar (Shift+F10 öffnet; Pfeiltasten navigieren; Enter bestätigt; Esc schließt).

**Hauptmenü – Reihenfolge = Priorität (Festlegung):**

| # | Eintrag | Shortcut | Anzeige-Bedingung | Kommentar |
|---|---------|----------|-------------------|-----------|
| 1 | Öffnen / Vollansicht | ⏎ | immer | Primäraktion |
| 2 | Fokus setzen (zentrieren + Highlight) | F | immer | Kern-Feature Workbench |
| 3 | **Bestätigen** (fett, blau) | — | nur bei `proposed` (grau) | Tritt an Stelle von Freigeben |
| 4 | **Freigeben / Approve** (fett, grün) | A | nur bei `unapproved` (blau) | Human-in-the-Loop |
| 5 | Bearbeiten | E | immer | öffnet Artefakt-Overlay (Detail + Edit) |
| 6 | AI verbessern > | Cmd+I | immer | Untermenü: Rewrite / Erweitern / Trade-offs / Risiken |
| 7 | Verknüpfen mit… | V | immer | Edge erstellen (`alternative_to`, `supports`, `depends_on` …) |
| 8 | Duplizieren | D | immer | Kopie im selben Graph |
| 9 | Löschen | Del | immer | Soft-Delete mit Undo-Toast |
| — | **Ask Me starten** | — | immer | Öffnet Ask-Me-Interview für dieses Artefakt (§4.4a) |
| — | **Was fehlt noch?** | — | nur bei `confirmed` Artefakten mit Content | Öffnet Ask-Me Reverse/Lückenanalyse-Modus (§4.4a) |

Statusregel (Festlegung): Eintrag 3 (`Bestätigen`) und Eintrag 4 (`Freigeben`) schließen sich gegenseitig aus; bei `confirmed + approved` erscheint stattdessen „Freigabe widerrufen".

**Typ-spezifische Erweiterungen im Hauptmenü (Festlegung):**

| Artefakt-Typ | Zusätzliche Einträge | Position |
|---|---|---|
| `research_dataset` | Evidence anzeigen / hinzufügen | nach Öffnen (Rang 2) |
| `research_dataset` | Quellen prüfen; Refresh | nach Evidence |
| `decision_doc` | Trade-offs generieren; Alternativen vergleichen | nach AI verbessern |
| `strategy_outline` | Roadmap ableiten; Risiken extrahieren | nach AI verbessern |
| `solution_space` | Optionen vergleichen (Matrix öffnen) | nach AI verbessern |
| `project_plan` | Mikro-Pläne synchronisieren | nach AI verbessern |

**„Mehr…"-Untermenü (Festlegung):**
- Status ändern → `Draft | In Review | Approved | Archived`
- Milestone / Fälligkeitsdatum setzen
- Owner / Verantwortlichen ändern
- Tags / Labels
- Als Vorlage speichern
- Deep Research dazu starten (bei `research_dataset` im Hauptmenü)
- Evidence anzeigen / hinzufügen (generisch; bei `research_dataset` im Hauptmenü)
- Kommentar / Feedback hinterlassen
- Ähnliche Artefakte finden (semantische Suche)
- Im Graph hervorheben (Upstream / Downstream / Cluster)
- Link kopieren (Deep-Link in Workspace)
- In Projektplan einplanen
- Versionen / Verlauf (Diff-Ansicht) | H
- Exportieren (Markdown, PDF, JSON, Confluence…) | X
- **Zusammenführen (Merge)…** — öffnet Merge-Preview-Dialog (nur wenn `structure_lock = false`)
- **Teilen (Split)…** — öffnet Split-Preview-Dialog mit AI-Schnittvorschlag (nur wenn `structure_lock = false`)
- **Strukturschutz aktivieren / deaktivieren** — setzt `structure_lock = true/false`; bei aktivem Schutz erscheinen Merge und Split ausgegraut mit Tooltip `„Dieses Artefakt ist gegen Zusammenführen und Teilen gesperrt"`

**Strukturschutz — Merge & Split (Festlegung §4.5):**
- Flag: `artifacts.structure_lock BOOLEAN DEFAULT false` — schützt gleichzeitig gegen Merge und Split.
- Jedes Member kann den Schutz selbst aktivieren oder deaktivieren (kein RBAC-Gate).
- Ist `structure_lock = true`, blockiert das System sowohl manuelle als auch AI-vorgeschlagene Merge/Split-Operationen, bei denen dieses Artefakt Quelle oder Ziel ist.
- Beim AI-vorgeschlagenen Merge/Split wird `structure_lock` vor dem Anlegen des `proposed`-Eintrags geprüft; ist er gesetzt, wird der Vorschlag für dieses Artefakt still übersprungen (kein Fehler, kein Toast).
- Geschützte Artefakte zeigen im Graph ein kleines Schloss-Icon (nur in Zoom-Detail-Ebene sichtbar).
- AI-Merge-Kriterien (Festlegung): AI legt `proposed_merge` an, wenn mindestens eines der folgenden Muster gilt — (1) Kombination aus kurzem Body + ≤ 1 Edge + kein Evidence; (2) mehrere kleine Artefakte liegen thematisch eng beieinander bei geringem Einzelinhalt; (3) komplementäre Inhalte ergeben gemeinsam einen Themenbogen.
- AI-Split-Kriterien (Festlegung): AI legt `proposed_split` an, wenn — (1) strukturelle Komplexität (viele Abschnitte/Stichpunkte); (2) mehrere Zielgruppen oder Rollen adressiert; (3) widersprüchliche Evidence aus unterschiedlichen Quellen; (4) Artefakt wurde mehrfach mit wechselndem Schwerpunkt bearbeitet; (5) verschiedene Themenbögen im Inhalt; (6) Teilinhalte adressieren sehr verschiedene andere Artefakte.
- Split-Aufteilung (Festlegung): AI schlägt 2–4 Teile vor (Schnitt nach Abschnitten + KI-Titelvorschlag); Nutzer kann manuell eine Trennlinie im Preview-Dialog ziehen; kein sofortiger Commit.
- Merge-Ergebnis (Festlegung): Bodies beider Quellen werden zusammengeführt; AI generiert neuen Titel; `artifact_type` des Ergebnisses entscheidet die AI nach Kontext; Edges werden nach semantischer Relevanz übernommen; Quell-Artefakte erhalten `deleted_at` nach Confirm (Soft-Delete, Undo vollständig).
- `approval_status` des Ergebnis-Artefakts startet immer bei `unapproved`, unabhängig vom Status der Quellen.
- Context-Regel Merge (Festlegung): Zielartefakt erhält einen kombinierten Context-Draft mit Quellenhinweis; Quell-Contextes bleiben unverändert.
- Context-Regel Split (Festlegung): Jeder Split-Teil erhält initial eine Draft-Kopie des Parent-Contextes.
- Context-Regel Approved/Frozen (Festlegung): Bei `approval_status=approved` erfolgt keine stille Context-Transformation; Operation wird blockiert oder in ein neues `unapproved` Zielartefakt geführt.

**Kanten-Kontextmenü (Festlegung):** Rechtsklick auf eine Edge öffnet ein separates Menü:

| # | Eintrag | Kommentar |
|---|---------|------------|
| 1 | Typ ändern | Dropdown mit allen erlaubten Edge-Typen (`depends_on`, `supports`, `conflict`, `tradeoff`, `alternative_to`, …) |
| 2 | Gewicht anpassen | Slider 0.0–1.0 (Stärke der Beziehung; beeinflusst visuelle Stärke der Kante) |
| 3 | Evidence hinzufügen | Öffnet Evidence-Modal (Quelle, Zitat, Konfidenz) |
| 4 | Löschen | Soft-Delete + Undo-Toast |

### 4.6 Progressive Onboarding (Erstnutzung)

Festlegung: Beim Erststart (erster Login nach Signup) arbeitet die UI in einem vereinfachten Einstiegsmodus. Komplexität wird schrittweise eingeführt — nicht per Wizard, sondern durch progressive Sichtbarkeit reaktiv auf tatsächliche Nutzung.

| Stufe | Trigger | Neu sichtbar |
|---|---|---|
| 1 — Einstieg | Erststart | Chat im Fokus; Graph als Minimap; Plan-Panel ausgeblendet |
| 2 — Erste Struktur | Erstes Artefakt entsteht im Graph | Graph öffnet sich; Blau/Grau-Ersthinweis erscheint |
| 3 — Artefakt-Interaktion | Erster Klick auf Artefakt | Artefakt-Overlay öffnet sich; Kontextmenü-Hinweis |
| 4 — Plan sichtbar | Erste vollständige AI-Response | Plan-Panel erscheint mit Top-Steps |
| 5 — Voller Modus | Erstes `approved` Artefakt (TTFV) | Alle UI-Elemente sichtbar; Zoom-Ersthinweis bei erstem Zoom |

Plan-Panel-Semantik (Festlegung, v0.4-Abgleich):
- Primäre Statusanzeige im Panel: `planned`, `running`, `done`, `blocked`.
- Erweiterte Status (`skipped`, `failed`) werden bei Bedarf angezeigt (nicht als Standardfokus).
- 1-Step-Minimalpläne werden nicht als volle Planbox gerendert (kompakter Hinweis „Direkte Ausführung" oder ausgeblendet, gemäß UI-Policy).
- Wenn sichtbar, zeigt das Panel maximal die Top-3 Steps; Detailansicht bleibt kollabierbar.
- Optionaler Quellenhinweis (`plan_source`: `domainpack|llm|fallback`) ist als Meta-Info zulässig, ohne den Hauptfluss zu überladen.

Festlegung:
- Fortschrittsstand wird lokal pro Gerät/Browser gespeichert (`onboarding_stage`).
- Nutzer kann jederzeit manuell in den vollen Modus wechseln (Link: „Vollständige Ansicht").
- Alle Interaktionen sind von Anfang an möglich; die Stufen steuern nur die **Sichtbarkeit** von UI-Elementen.
- Kein separater API-Zustand; Onboarding-Stage ist rein frontend-seitig.
- Geräteübergreifend: auf einem neuen Gerät startet Stufe 1 neu (lokal, nicht servergespeichert).

---

### 4.7 Graph Design-Prinzipien & Visuelle Semantik

#### 4.7.1 Design-Prinzipien (normativ)

Diese acht Prinzipien sind verbindlich für alle Graph-Rendering-Entscheidungen und UI-Komponenten. Jede Abweichung erfordert eine explizite Begründung.

**P1 — Semantik vor Dekoration**
Jede visuelle Eigenschaft trägt Bedeutung. Visuelle Signale kodieren: Status, Beziehungen, Gruppierung, Wichtigkeit, Zeitlichkeit sowie den Unterschied zwischen unsicherer Zukunft und bestätigter Realität.
→ Kein rein dekorativer Effekt.

**P2 — Cognitive Chunking**
Menschen denken in Clustern, nicht in Einzelknoten. Der Graph macht Gruppen sichtbar, bildet Themenräume und unterstützt mentale Modelle.
→ Cluster sind Denk-Einheiten.

**P3 — Progressive Disclosure**
Der Graph zeigt nie alles gleichzeitig. Er passt sich an Zoom, Fokus, Aufgabe und Kontext an.
→ Komplexität wird schrittweise enthüllt.

**P4 — Attention Guidance statt visueller Konkurrenz**
Der Graph führt den Blick: Fokus = klar sichtbar, Kontext = ruhig im Hintergrund.
→ Reduziert Suchzeit erheblich.

**P5 — Temporal Awareness**
Der Graph zeigt was existiert, was entsteht und was als nächstes kommt.
→ Zukunft wird sichtbar.

**P6 — Stability + Gentle Motion**
Struktur ist stabil. Veränderungen werden animiert (sanftes Einblenden, kein abruptes Erscheinen).
→ Nutzer versteht Wachstum.

**P7 — Human-Scale Graph**
Graphen müssen mental erfassbar bleiben: visuelle Gruppierung, reduzierte Komplexität, situative Kontextfilter.

**P8 — Learnability**
Ein neuer Nutzer versteht den Graph intuitiv in Sekunden. Keine Legende erforderlich; die visuelle Sprache ist selbsterklärend.

**P9 — Monochrome Icon-Disziplin**
Alle interaktiven Icons in professionellen UI-Kontexten sind monochrom. Farbige Emojis oder Unicode-Symbole mit Eigenfärbung sind in interaktiven Elementen nicht zulässig. Icon-Farbe darf ausschließlich semantisch eingesetzt werden — ausschließlich gemäß §4.7.5 (grün = freigegeben, rot = Warnung, gelb = ausstehend). Toggle-Schaltflächen und Aktions-Icons verwenden neutrale Monochrom-Symbole ohne dekorativen Farbanteil.
→ Visuelle Konsistenz signalisiert Professionalität; Emojis im UI erzeugen kognitive Inkonsistenz.

---

#### 4.7.2 Cluster als First-Class UX-Element (Festlegung MVP)

Cluster sind nicht nur strukturelle Einheiten, sondern visuelle Denkbereiche.

- **Cluster-Halo:** weicher Farbverlauf-Bereich um zusammengehörige Nodes; macht Themenräume sofort erkennbar.
- **Cluster-Label:** sichtbarer Themenname, immer lesbar unabhängig vom Zoom-Level.
- **Cluster-Farbzuordnung:** jeder Cluster trägt eine thematische Farbe (→ §4.7.5 Farbsemantik).

Festlegung: Cluster-Halo und Cluster-Label sind MVP-Bestandteil. Sie reduzieren visuelle Fragmentierung und erhöhen die Lesbarkeit großer Graphen entscheidend.

---

#### 4.7.3 Visuelle Statuslogik (Festlegung normativ)

| Status | Bedeutung | Visualisierung |
|---|---|---|
| `proposed` | mögliche Zukunft / KI-Vorschlag | grau + leichter Puls (1,5 s), Opacity ~60 % |
| `confirmed` | existiert, bestätigt | blau, solid, volle Opacity |
| `approved` | freigegeben / publish-ready | grüner Glow |
| `needs_attention` | wartet auf Nutzer-Aktion | gelb/orange Puls |

Festlegung:
- `proposed`-Elemente erscheinen initial leicht transparent und **verdichten sich visuell** mit zunehmenden Bezügen im Chat und fortgesetzter Arbeit — das vermittelt „System denkt mit".
- Status-Farben sind systemweit konsistent und nicht durch Cluster-Farben überschreibbar (Status hat höhere visuelle Priorität).

---

#### 4.7.4 Fokusführung & Attention Guidance (Festlegung)

**Fokuszustand (Festlegung MVP)** erzeugt:
- **Spotlight:** fokussierter Node/Cluster wird aufgehellt, Umgebung tritt zurück.
- **Vignette:** Hintergrund dimmt sanft (dezent, nicht überwältigend).
- **Pfad-Highlighting:** bei Selektion werden upstream-Dependencies und downstream-Impact-Pfade visuell hervorgehoben.

**Hover-Preview (Festlegung MVP):**
- Hover auf einem Node zeigt eine kompakte Vorschaukarte: Kurzinhalt, Confidence-Wert, Freshness (bei `research_dataset`).
- Reduktion von Klickkosten: Nutzer entscheidet vor dem Öffnen.

**Path Highlighting (Festlegung Phase 1):**
- Hover auf einer Edge oder Node zeigt: alle upstream-Dependencies und downstream-Impact-Pfade.
- Besonders hilfreich für Entscheidungsknoten und Trade-off-Analyse.

---

#### 4.7.5 Farbsemantik (Festlegung)

Cluster-Farben repräsentieren Themenräume. Farben sind nicht dekorativ, sondern semantisch belegt:

| Themenraum | Farbe |
|---|---|
| Strategie | Blau |
| Risiken | Rot/Orange |
| Optionen / Alternativen | Violett |
| Umsetzung / Roadmap | Grün |
| Wissen / Research | Gelb |
| Sonstige / Unklassifiziert | Grau |

Festlegung:
- Status-Farben (§4.7.3) haben immer Vorrang gegenüber Cluster-Farben.
- Cluster-Farbpalette ist per Domainpack konfigurierbar (Fallback: obige Defaults).
- Max. **6 aktive Cluster-Farben** gleichzeitig (verhindert visuelle Überladung).

---

#### 4.7.6 Edge-Semantik (Festlegung normativ)

Kanten tragen visuelle Bedeutung; Stil ist nicht frei wählbar:

| Stil | Bedeutung |
|---|---|
| gestrichelt | unsicher / hypothetisch |
| dick / hohe Stärke | starke Abhängigkeit |
| zweifarbiger Verlauf | Tradeoff |
| rot | Konflikt |
| grün | Unterstützung (`supports`) |
| gerichteter Pfeil | `depends_on` |

Festlegung: Vollständige Edge-Semantik ist Phase-1-Bestandteil. MVP liefert mindestens: gerichteten Pfeil für `depends_on` und Typ-Label auf der Kante.

---

#### 4.7.7 Motion-Semantik (Festlegung)

Jede Bewegung im Graph trägt Bedeutung (→ P1):

| Bewegung | Bedeutung |
|---|---|
| sanftes Einwachsen (200–300 ms) | neuer Node / neue Erkenntnis |
| Puls (1,5 s Periode) | Aufmerksamkeit erforderlich |
| Fade-In | neue Struktur wird sichtbar |
| Highlight-Pfad | Zusammenhang / Abhängigkeitspfad |

Leitplanken (Festlegung normativ):
- Keine Animationen ohne semantische Bedeutung (→ P1 Semantik vor Dekoration).
- Max. **eine aktive Animation** pro Node gleichzeitig.
- System respektiert `prefers-reduced-motion` (Accessibility, Pflicht).
- Anzahl gleichzeitig animierter Nodes: max. 10 (Performance + Kognition).

---

#### 4.7.8 Layout-Stabilität (Festlegung)

- **Initiales Auto-Layout:** beim ersten Laden eines neuen Graphen wird ein leichtes Force-Directed Layout als Startwert angewendet.
- **Manuelle Positionierung bleibt stabil:** Nutzer-positionierte Nodes werden persistiert (Feld `node.position_x/y` in DB); Auto-Layout überschreibt diese niemals.
- **Neulayout nur lokal:** Neulayout-Aktion betrifft ausschließlich den sichtbaren Viewport-Ausschnitt, nicht den gesamten Graphen.
- **Kein globales Re-Layout** ohne explizite Nutzeraktion „Layout zurücksetzen".

→ Verhindert Desorientierung nach AI-Strukturänderungen.

---

#### 4.7.9 Kontext-Layer & Reduktionsmechanismus (Festlegung Phase 1)

Layer-Toggles ermöglichen situative Komplexitätsreduktion:

| Layer | Inhalt |
|---|---|
| Artefakte (Default) | alle Nodes + Edges |
| Knowledge Sources | Knowledge-Item-Nodes + Evidenz-Kanten |
| Trade-offs | `tradeoff`-Edges + verknüpfte Nodes |
| Evidence Flow | Research-Quellen + Konfidenz-Ketten |
| Timeline | zeitlich geordnete View (Temporal Awareness) |

Festlegung: Layer-Toggles sind Phase-1-Bestandteil; MVP liefert ausschließlich die Standard-Artefakt-View.

---

#### 4.7.10 Micro-Legend & Graph Growth Awareness

**Micro-Legend (Festlegung Phase 1):**
- Einblendbare, kontextsensitive Legende (z. B. per „?"-Icon in der Graph-Toolbar).
- Erklärt aktive visuelle Codes: Status-Farben, Puls-Bedeutung, Linienstile, Cluster-Farben.
- Besonders hilfreich für neue Nutzer; nach dem Onboarding ausblendbar.

**Graph Growth Awareness (Festlegung MVP):**
- Beim Entstehen neuer Struktur erscheint ein kurzer Toast: „_N_ neue Erkenntnisse hinzugefügt" (mit Anzahl neuer Nodes/Edges).
- Stärkt das Vertrauen: Nutzer sieht, dass das System aktiv mitdenkt (→ P5 Temporal Awareness).

---

#### 4.7.11 Risiken & Verbotene Muster (normativ)

| Verboten | Begründung |
|---|---|
| Dekorative Effekte ohne Bedeutung | Verletzt P1 (Semantik vor Dekoration) |
| Mehr als 6 aktive Cluster-Farben | Visuelle Überladung |
| Abruptes Erscheinen / Verschwinden von Nodes | Verletzt P6 (Gentle Motion) |
| Globales Re-Layout bei Strukturänderungen | Verletzt P7 (Layout-Stabilität) |
| Dauerhaft pulsierende Node-Gruppen | Kognitive Überlastung |
| Animationen ohne `prefers-reduced-motion`-Unterstützung | Accessibility-Verletzung |
| Status-Farben durch Cluster-Farben überschrieben | Verletzt §4.7.3 Statuslogik |

---

#### 4.7.12 Implementierungs-Priorisierung

**MVP (höchster Nutzen, sofort umsetzen):**
- Cluster-Halo + Cluster-Label
- Status-Glow + Puls (`proposed` / `approved` / `needs_attention`)
- Hover-Preview (Kurzinhalt, Confidence, Freshness)
- Fokus-Spotlight + Vignette
- Sanfte Motion (Fade-In, Einwachsen, 200–300 ms)
- Graph Growth Awareness (Toast bei neuen Nodes)
- Gerichtete Pfeile für `depends_on`

**Phase 1:**
- Vollständige Edge-Semantik (gestrichelt, Verlauf, rot/grün)
- Themen-Farbsystem (Cluster-Farben nach Tabelle §4.7.5)
- Path Highlighting (Upstream/Downstream bei Hover)
- Micro-Legend
- Layout-Stabilität (persistierte Node-Positionen in DB)
- Layer-Toggles

**Phase 2:**
- Context Layers (vollständig, inkl. Evidence Flow + Timeline)
- Timeline-Dimension als dedizierte View

**Demo / spätere Phase:**
- 3D-View

#### 4.7.13 UI-Stabilisierung (Festlegung Phase 1a)

Die QS zu Phase 1 priorisiert vier UX-Themen als verbindlichen Zwischenausbau vor Phase 2.

**A) Artefakt-Detail & Bearbeitung als Overlay (Pflicht in Phase 1a):**
- Klick auf ein Artefakt öffnet ein großes Overlay (zentriertes Modal oder rechter Drawer) mit deutlich mehr Platz als die Node-Karte.
- Das Overlay ist die primäre Bearbeitungsfläche (Titel, Body, Metadaten, Status/Freigabe, Evidence-Hinweise); Graph bleibt im Hintergrund sichtbar.
- Unterhalb des Body-Blocks gibt es in Sprint 2.5b eine eigene **Context-Section** (Edit/Preview + eigener Save), ohne zusätzliche Tab-Pflicht.
- UI-Verhalten: `Esc` schließt, `Cmd/Ctrl+Enter` speichert, unsaved changes erzeugen Confirm-Dialog beim Schließen.
- Inline-Editing im Node wird auf Short-Edits reduziert (max. Titel/kurzes Snippet), inhaltliche Bearbeitung erfolgt im Overlay.

**B) Theme-Strategie Daymode-first (Pflicht in Phase 1a):**
- Standard-Theme ist `light` (Daymode) als Default für neue Sessions.
- Umschalter `light/dark` bleibt verfügbar; Auswahl wird pro Nutzer lokal persistiert.
- Farben werden ausschließlich über bestehende Theme-Tokens gesteuert; keine hardcodierten Sonderfarben pro View.

**C) Linienführung/Edge-Lesbarkeit (Pflicht in Phase 1a):**
- Routing-Regeln werden vereinheitlicht, um Kreuzungen im sichtbaren Viewport zu reduzieren (stabile Ankerpunkte, konsistente Kurven-/Orthogonal-Strategie je Edge-Typ).
- Parallele Kanten zwischen identischen Knoten erhalten Offsets statt vollständiger Überlagerung.
- Bei Zoom-out sinkt die visuelle Dominanz von Kanten (Opacity/Stroke), während Fokus-/Pfad-Highlights priorisiert bleiben.
- Zielmetrik: In typischen Arbeitsgraphen sinkt die wahrgenommene Kantenüberlagerung gegenüber Phase 1 signifikant (reviewbar in UX-QS mit Referenzszenen).

**D) Drag-&-Drop-Performance (Pflicht in Phase 1a):**
- Node-Drag bleibt flüssig durch reduzierte Re-Render-Last (memoisierte Node-Komponenten, selektive Store-Subscriptions).
- Persistierung von Positionen erfolgt primär auf `drag stop` statt kontinuierlich pro Pixelbewegung.
- Während Drag werden teure visuelle Effekte (z. B. Glow/Animationen) gedrosselt; nach Drop werden sie reaktiviert.
- Zielmetrik: P95 Drag-Frame-Time im Workspace unter Last stabil im flüssigen Bereich; sichtbares Jank wird im Standardfall vermieden.

#### 4.7.14 Interaktionsmuster-Festlegungen (aus Phase-2-Implementierungserfahrung)

Diese Muster entstammen konkreten Implementierungsentscheidungen in Sprint 2.5–2.7 und sind auf alle gleichartigen UI-Komponenten verallgemeinerbar.

**Toggle-Konvention (Festlegung):**
Toggle-Buttons zeigen den *aktuellen* Zustand als Icon — nicht den Zielzustand. Der Tooltip beschreibt die Aktion in der Zielrichtung (z. B. „Zur Einzelansicht wechseln"). Begründung: Nutzer müssen den aktuellen Zustand auf einen Blick erkennen können; die Aktion steht sekundär im Tooltip. Gegenmodell (Icon = Zielzustand) erzeugt Verwirrung, weil der Nutzer den Tooltip lesen muss, um zu verstehen, was gerade aktiv ist.

**Inline-Aktionsknöpfe (Festlegung):**
Schaltflächen, die ein Textinput-Feld abschicken (Feedback senden, Kommentar posten, Suche absenden), sitzen visuell direkt im selben Block wie das Eingabefeld — als Icon-Button am rechten Ende der Zeile oder unmittelbar darunter innerhalb desselben Containers. Keine räumliche Trennung zwischen Eingabe und primärer Sendeaktion. Begründung: Räumliche Nähe von Input und Aktion reduziert Eye-Tracking-Aufwand und macht den Zusammenhang sofort erkennbar.

**Optimistic UI für Append-Writes (Festlegung):**
Schreibvorgänge, die einer Liste ein Element hinzufügen (Feedback senden, Kommentar hinterlassen, Tag vergeben), zeigen das neue Element sofort optimistisch an — ohne Warten auf Server-Bestätigung. Bei Fehler: Rollback mit Toast-Hinweis. Gilt für alle Detail-Overlay-Writes und Registry-Aktionen, die eine sichtbare Liste verändern. Begründung: Latenzen von 200–800 ms erzeugen sonst den Eindruck, die Aktion sei nicht angekommen, was zu Doppelklicks und Nutzerfrustration führt.

**Tab-Reihenfolge nach Workflow-Priorität (Festlegung):**
Tabs in Detail-Overlays und Sidepanels folgen der primären Nutzungsreihenfolge: (1) primäre Aktion — Inhalt lesen/bearbeiten, (2) Erklärung/Kontext/Warum, (3) Referenzen/Quellen. Vollständigkeit als Ordnungslogik (alphabetisch, nach technischer Relevanz) ist verboten. Tabs, die in weniger als ~10 % der Sessions genutzt werden, stehen zuletzt. Gilt analog für §4.1 Sidepanel-Tabreihenfolge (Preview → Context → Trace) sowie alle zukünftigen Tab-Strukturen in dieser Applikation.

### 4.8 Artifact Registry Views (MVP-light)

Festlegung: Neben dem Graph existiert eine tabellarische Registry-Ansicht pro Artefakt-Typ als alternative Arbeitsfläche.

Zweck:
- Entlastung des Graphen bei großen Projekten
- klassische Listen-/Reporting-Arbeit ohne Verlust der Graph-Navigation

Funktionen (MVP-light):
- Filter: `status`, `approval_status`, `owner`, `due_date`, `tags`, `quality_status`, `updated_at`
- Erweiterte Filterregeln: `scope=workspace|tenant`, `evidence_source`, Datumsfilter `updated_from`/`updated_to`, Tag-Logik `tag_mode=and|or`
- Suche + Bulk-Aktionen: `approve`, `export`, `delete` (policy-gesteuert)
- Standard-Views pro Typ, z. B. `All Open Decisions`, `My Risks`, `Research Datasets`
- Toolbar-Toggle `Graph | Registry` (persistierbar pro User)
- Filterzustand ist URL-basiert persistierbar (bookmarkbar) und bleibt beim Wechsel `Graph ↔ Registry` erhalten.
- Tags-UX: Tag-Cloud + Autocomplete für schnelle Multi-Tag-Filterung.
- Batch-Aktionen erzeugen einen gemeinsamen Batch-Trace mit Referenz auf alle betroffenen Artefakte.

Erweiterung (Phase 2, dokumentorientierte Arbeitsweise):
- Graph-gebundene Dokumentansicht („fortlaufendes Dokument") zeigt alle Artefakt-`body` Inhalte als zusammenhängende Reihenfolge.
- Jeder Abschnitt enthält einen Header/Trennmarker mit `title` und `artifact_type`.
- Reihenfolge ist manuell steuerbar (Reorder) und **MUST NOT** aus `updated_at` abgeleitet werden.
- Persistente Sortierung über Felder `artifacts.document_rank` (Gruppenrang) und `artifacts.document_order` (Position innerhalb eines Rangs).
- Deterministische Sortierregel: `document_rank ASC`, `document_order ASC`, `artifact_id ASC` (stabiler Tie-Breaker).

Performance-Ziele (MVP/Phase 2):
- Bei `500+` Artefakten: serverseitige Cursor-Pagination (`limit`/`cursor`) mit Zielwert `p95 < 2 s` für initiale Listenantwort.
- UI nutzt `Load more` oder Infinite Scroll; Filteränderungen reduzieren Ergebnismengen ohne Vollreload.

Implementierungsstatus (Codebase-Sync, 2.03.2026):
- Funktional umgesetzt: Registry-Basis mit Cursor-Pagination, Filterpfaden, URL-persistierten Filterstates sowie Bulk-Aktionen inkl. Trace-Rückgabe.
- Hardening-Delta offen: belastbarer p95-Perf-Nachweis und CI-Gate werden über `TKT-102` bis `TKT-105` nachgezogen.

Navigationsregel:
- „Open in Graph“ aus Registry und „Open in Registry“ aus Kontextmenü sind bidirektional verfügbar.

---
### 4.9b Panel-Toggles (Workbench-Sichtbarkeitssteuerung)

Drei Icon-Toggles steuern die sichtbaren Panels der Workbench. Sie sitzen als kompakter horizontaler Strip in der Haupttoolbar (oben rechts, vor dem User-Avatar).

**Festlegung (normativ): Icon-Wechsel statt Farb-Wechsel.**  
Aktiver vs. inaktiver Zustand wird ausschließlich durch das Icon kommuniziert — kein Farbwechsel, kein Highlight, kein Badge. Damit bleibt die Toolbar visuell neutral und dockt sich an das Flow-first-Prinzip an.

| Toggle | Aktiv (Panel sichtbar) | Inaktiv (Panel versteckt) |
|---|---|---|
| Chat | `MessageSquare` (Vollform) | `MessageSquareOff` (durchgestrichen) |
| Artefakt-Panel | `PanelRight` (Panel offen) | `PanelRightClose` (Panel geschlossen) |
| Docall-Ansicht im Artefakt-Panel | `LayoutList` (Alle-Dokumente-Liste) | `FileText` (Einzelartefakt-Fokus) |

**Docall-Ansicht** (dritter Toggle): Schaltet das Artefakt-Panel zwischen zwei Modi um:
- **Aus (FileText):** Einzelartefakt-Fokus — zeigt das aktuelle Fokusartefakt mit `Preview → Context → Trace`-Tabs.
- **An (LayoutList):** Doc-All — zeigt alle Artefakte des aktiven Graphen als scrollbare Listenübersicht (Titel, Typ, Status-Badge). Klick auf Eintrag springt in Einzelartefakt-Fokus.

**Persistenz (Festlegung):** Alle drei Toggle-Zustände werden lokal pro Gerät/Browser gespeichert (analog Sidepanel-Breite und Tab-Persistenz).

**Default-Zustand (Festlegung):** Chat = an, Artefakt-Panel = an, Docall = aus.

---
### 4.9 Settings- und Info-Dialoge (Festlegung Phase 2)

Settings-Dialoge und Info-Panels (z. B. Domainpack-Detail, Workspace-Konfiguration, Artefakt-Metadaten) zeigen ausschließlich Informationen, die für den Nutzer im jeweiligen Kontext handlungsrelevant sind.

**Fachlich statt technisch (Festlegung):**
Angezeigt werden domänenspezifische Konzepte (Artefakttypen, Knotentypen, Rollen, Fähigkeiten), nicht technische Implementierungsdetails (Dateinamen, interne IDs, Hash-Werte, Pflichtdateien). Beispiel: Domainpack-Details zeigen Artefakttypen + Knotentypen statt `required_files`-Listen oder `pack_hash`-Werten.

**„Was kann ich damit tun?" als Leitfrage (Festlegung):**
Jede Einstellung und jeder Info-Block kommuniziert primär den Nutzen im Kontext der aktuellen Arbeit. Nicht: „Welche Dateien lädt das Domainpack?" — Sondern: „Welche Artefakttypen und Strukturierungsmöglichkeiten stehen danach zur Verfügung?"

**Technische Metadaten (Festlegung):**
Hashes, Dateinamen, interne Kennungen und Versionsnummern gehören in einen ausklappbaren „Technische Details"-Bereich — standardmäßig zugeklappt. Nur für Entwickler- und Admin-Kontext bestimmt. Im regulären Nutzungskontext sind sie nicht sichtbar.

**Reihenfolge in Detail-Dialogen (Festlegung):**
Inhaltliche Beschreibung (was ist das, wozu dient es) steht vor Konfigurationsmöglichkeiten, diese vor technischen Metadaten. Entspricht P3 (Progressive Disclosure) auf der Ebene von Settings-Dialogen.

---