# Konzept: Claudify — aiboard UX-Annäherung an Claude AI

Stand: 31. März 2026  
Status: concept  
Autor: Analyse-Session 2026-03-31

---

## 1. Vision

aiboard soll in Look, Feel und Interaktionsparadigma näher an Claude AI heranrücken. Der zentrale Paradigmenwechsel: **Chat ist die primäre Arbeitsoberfläche**; der Graph (Projekt) ist Kontext und Strukturwerkzeug, kein Hauptbildschirm.

Dieses Konzept beschreibt vier aufeinander aufbauende Änderungen. Jede hat ein eigenes Risikoprofil und kann unabhängig in Sprints verteilt werden.

---

## 2. Änderung A — „Graph" → „Projekt" (Display-Rename)

### Was
Überall in der UI wo „Graph" als Bezeichnung für die Arbeitseinheit erscheint, wird es durch „Projekt" ersetzt. Technische Identifier (`graph_id`, API-Pfade `/graphs/…`, TypeScript-Typen) bleiben unverändert.

### Umsetzung
- Zentraler `displayTerm`-Mapping-Eintrag in `i18n.ts` oder `featureCatalog.ts`
- Alle UI-Texte referenzieren diese Konstante statt hartkodierter Strings
- `term("graph", "singular")` → `"Projekt"`, `term("graph", "plural")` → `"Projekte"`

### Aufwand
XS — ein i18n-Key + Durchsuchen aller JSX-Literals

### Risiko
Niedrig — rein visuell, kein Verhaltensänderung

### Abhängigkeiten
keine

---

## 3. Änderung B — Projekt-Karten-Übersicht

### Was
Zusätzlich zur bestehenden Artefakt-Liste (`workspaceView=registry`) eine neue Startansicht mit **Cards je Projekt**, analog zur Projektliste in Claude AI.

```
+------------------+  +------------------+  +------------------+
|  Strategie Q2    |  |  HR-Prozess 2026 |  |  Produktvision   |
|  12 Artefakte    |  |  8 Artefakte     |  |  3 Artefakte     |
|  zuletzt: gestern|  |  zuletzt: heute  |  |  zuletzt: Mi     |
+------------------+  +------------------+  +------------------+
```

### Datenquelle
`GET /workspaces/{id}/graphs` (existiert, liefert `WorkspaceGraph[]` mit `name`, `updated_at`, `node_count`)

### Umsetzung
- Neuer `workspaceView`-Wert: `"projects"`
- Neue Komponente `ProjectCardGrid.tsx` (~100 Zeilen)
- Sidebar-Navigationseintrag „Projekte" (ersetzt oder ergänzt bestehende Sidebar-Links)
- Card zeigt: Name, Artefaktanzahl, letztes Update, ggf. Domainpack-Icon

### Aufwand
S–M — ~200 Zeilen Frontend, kein Backend-Aufwand

### Risiko
Niedrig — additiv, kein bestehender Code gebrochen

### Abhängigkeiten
Sinnvoll nach Änderung A (damit Labels korrekt sind)

---

## 4. Änderung C — Artefakt-Picker im Overlay-Header

### Was
Der Artefakt-Overlay-Header bekommt ein Dropdown, das **direktes Wechseln zwischen Artefakten** des Projekts ermöglicht — analog zum Artefakt-Selector in Claude AI's Artefakt-Viewer.

```
[← Projekte]  [Strategy Outline ▾]  [share]  [×]
               └ Executive Summary
               └ Risk Assessment
               └ Implementation Plan
```

### Warum hier (und nicht am Chat)
- Der Overlay-Header ist der einzige persistente UI-Bereich des Overlays (Tabs scrollen, Header bleibt)
- `detailNodeId` steuert bereits den gesamten Overlay-Inhalt — Wechsel = anderes `detailNodeId` setzen
- `nodes[]` sind im State verfügbar → kein zusätzlicher API-Call
- Der gewählte Kontext gilt sofort als `activeChatArtifactId` für alle Chat-Nachrichten

### Umsetzung
- `artifact-overlay__title-btn` erhält Dropdown-Indikator (▾)
- Klick öffnet ein `<select>` oder kleines Popover mit `nodes.filter(n => n.artifactId != null)`
- Breadcrumb-Link „← Projekte" setzt `setDetailNodeId(null)` und `setWorkspaceView("projects")`

### Zustand nach Änderung
Jede Chat-Nachricht, jedes Feedback das über den Chat-Input gesendet wird, kennt das aktive Artefakt implizit über `activeChatArtifactId` — kein Ambiguity-Problem.

### Aufwand
S — ~80 Zeilen JSX + CSS

### Risiko
Niedrig

### Abhängigkeiten
Sinnvoll nach SPRINT-REFACTOR-APP (ArtifactOverlay als eigene Komponente)

---

## 5. Änderung D — Feedback in den Chat verlagern

### Was
Der Feedback-Tab im Artefakt-Overlay (`detailInfoTab === "feedback"`) entfällt. Feedback wird stattdessen direkt im Chat-Verlauf dargestellt und dort auch erstellt.

### Warum das funktioniert

**Backend ist bereits vorbereitet:**
- `Feedback` ist kein eigenes Modell — es ist eine `ChatMessage` mit `message_kind='feedback'`
- Der Intent-Engine entscheidet bereits heute bei jeder Chat-Nachricht ob sie als `WRITE_STORE_FEEDBACK` gespeichert wird
- Schema hat `anchor_kind` / `anchor_id` für generisches Targeting; `artifact_id` auf `ChatMessage` ist optional und wird korrekt gesetzt
- Endpunkt `/graphs/{graph_id}/feedback` existiert neben `/artifacts/{artifact_id}/feedback`
- Apply/Dismiss-Endpunkte sind artifact-scoped: `POST /artifacts/{id}/feedback/{fid}/apply`

**Artefakt-Targeting ist über Änderung C gelöst:**
Das im Overlay-Header gewählte Artefakt = `activeChatArtifactId` = Ziel jeder gesendeten Nachricht. Feedback-Nachrichten erben den gleichen Kontext wie Edit-Nachrichten.

### Neue Chat-Bubble für Feedback

```
┌────────────────────────────────────────────┐
│ 💬 Feedback  · Anna · vor 2 Min           │
│ Die Formulierung in Abs. 3 ist zu technisch│
│ für das Management-Publikum.               │
│  [Apply]  [Dismiss]                        │
└────────────────────────────────────────────┘
```

`message_kind='feedback'` → eigene Bubble-Variante mit:
- Label "Feedback" + Autor
- `feedback_status` als Badge (open / applied / dismissed)
- Inline Apply/Dismiss-Buttons wenn `feedback_status === 'open'` und User hat Schreibrecht

### Was entfällt
- `detailInfoTab === "feedback"` Tab-Button und Tab-Content
- `graphFeedbackOpen` Panel (separates Panel über Workbench) — dessen Inhalte kommen in den Graph-Chat-Stream
- `detailQuickFeedback` + `detailFeedbackMentionIds` State (wird durch Chat-Composer ersetzt)

### Was bleibt
- `sortedDetailFeedbackItems` Query bleibt für die Apply/Dismiss-Logik im Chat-Verlauf
- `graphFeedbackMut` wird zum normalen `sendMut` mit `message_kind`-Kontext

### Aufwand
M — ~300 Zeilen Frontend-Umbau, kein Backend-Aufwand

### Risiko
Mittel — Abhängigkeit: Änderung C muss vorher umgesetzt sein (Artefakt-Targeting)

### Abhängigkeiten
- Änderung C (Artefakt-Picker)
- SPRINT-REFACTOR-APP (ArtifactOverlay als Komponente macht Tab-Entfernung sauber)

---

## 6. Änderung E — Layout: Sidebar – Chat – Overlay – Bench (Hintergrund)

### Was
Paradigmenwechsel: Chat wird zur permanenten mittleren Spalte. Der Workbench (React Flow Canvas) rückt in den Hintergrund und ist jederzeit sichtbar aber nicht mehr primäre Interaktionsfläche. Das Artefakt-Overlay erscheint als echtes Overlay über dem Bench.

```
Heute:    [Sidebar] [Bench ←────────────→] [Chat (fixed rechts)] [Overlay (fixed rechts)]
Ziel:     [Sidebar] [Chat (flex-column)]   [Overlay (absolut)]   [Bench (Hintergrund)]
```

### Technische Implikationen

**CSS-Umbau:**
- `.chat-drawer { position: fixed }` → `flex-item` in `workspace-shell`
- `.artifact-overlay__panel` bleibt `position: fixed` oder wird `position: absolute` über dem Bench
- Bench-Container: `position: absolute; inset: 0; z-index: 0` hinter Chat-Spalte

**State-Vereinfachung:**
- `chatDrawerOpen` entfällt — Chat ist immer sichtbar
- `panelMode` ("drawer" | "centered") entfällt oder vereinfacht sich
- `chatWidth`-Resize-Logik: unveränderter `col-resize`-Handle zwischen Chat und Bench

**Kein Backend-Aufwand.**

### Aufwand
L — erfordert SPRINT-REFACTOR-APP als Voraussetzung; danach ca. 2–3 Tage CSS + State-Cleanup

### Risiko
Mittel (nach Komponentisierung) / Hoch (ohne Komponentisierung)

Der eigentliche technische Risk-Faktor ist nicht das Ziel-Layout, sondern der Umbauort: eine 13k-Zeilen-Datei. Nach SPRINT-REFACTOR-APP sinkt das Risiko erheblich.

### Abhängigkeiten
- **SPRINT-REFACTOR-APP** (unbedingt vorgelagert)
- Änderungen A–C (sinnvoll vorher, damit Layout-Tests auf finalem Feature-Stand basieren)

---

## 7. Umsetzungsreihenfolge

```
SPRINT-REFACTOR-APP    App.tsx modularisieren        ← Harte Voraussetzung für C/D/E
  └─ TKT-MOD-1  ArtifactOverlay herauslösen          ← Freischalten für C
  └─ TKT-MOD-2  ChatDrawer herauslösen               ← Freischalten für D+E
  └─ TKT-MOD-3..5  Rest (Settings, Registry, Auth)

  ↕ parallel möglich (kein gemeinsamer Codepfad):

SPRINT-CLAUDIFY-0      Änderungen A + B              ← Kein Refactoring nötig
  └─ TKT-CLF-1  Graph → Projekt rename               (i18n only)
  └─ TKT-CLF-2  Projekt-Karten-Übersicht             (neue Komponente, berührt App.tsx kaum)

  ↓ nach SPRINT-REFACTOR-APP TKT-MOD-1 fertig:

SPRINT-CLAUDIFY-1      Änderung C                    ← Setzt ArtifactOverlay-Komponente voraus
  └─ TKT-CLF-3  Artefakt-Picker im Overlay-Header

  ↓ nach SPRINT-REFACTOR-APP TKT-MOD-1+2 fertig:

SPRINT-CLAUDIFY-2      Änderungen D + E              ← Kernparadigma
  └─ TKT-CLF-4  Feedback in Chat verlagern
  └─ TKT-CLF-5  Layout sidebar–chat–overlay–bench
```

---

## 8. Was explizit nicht geändert wird

- Backend API-Verträge (keine Breaking Changes)
- Datenbankschema für Claudify-Kern-Sprints A–E (kein Schema-Umbau nötig; Graph-Level Files als optionale Erweiterung in 9.9 separat)
- React Flow / Workbench-Internals
- Domainpack-Designer (separates Layout, nicht betroffen)
- Auth-Flow, Admin-Bereich, Settings-Dialog (funktional unverändert)

---

## 9. Weitere Ideen aus Claude-Vergleich (Backlog)

Aus einem systematischen Vergleich mit Claude AI wurden folgende zusätzliche Ideen identifiziert. Sie sind nicht Teil der Claudify-Sprints A–E, sondern bilden einen priorisierten Backlog für Folge-Sprints.

### 9.1 @-Mention-Syntax im Chat-Input

**Was:** `@Artefaktname` im Chat-Input referenziert ein Artefakt explizit — setzt `artifactIdForSend` auf das genannte Artefakt, unabhängig vom aktuell geöffneten Overlay.

**Warum wertvoll:** Ergänzt oder ersetzt den Artefakt-Picker (Änderung C) für Power-User, die schnell zwischen Artefakten wechseln wollen ohne das Overlay zu öffnen. Löst das Feedback-Targeting-Problem (Änderung D) elegant.

**Aufwand:** M — Input-Autocomplete-Logik im Chat-Composer, `nodes[]`-basierte Vorschlagsliste, kein Backend  
**Sprint:** SPRINT-CLAUDIFY-1 oder eigenständiger Sprint  
**Abhängigkeit:** Änderung C (Artefakt-Picker) als konzeptionelle Grundlage

---

### 9.2 Artefakt-Versionsnavigation (History aktiv nutzbar)

**Was:** Im `history`-Tab des Artefakt-Overlays gibt es heute eine Lifecycle-Timeline — aber nur lesend. Ergänzung: `← →` Pfeile zum Navigieren zwischen Versionen + "Restore"-Button der eine bestimmte Version wiederherstellt.

**Aktueller Stand:** `getArtifactLifecycle` Query existiert, `ArtifactLifecycleResponse` ist definiert. Backend hat `PATCH /artifacts/{id}` für Content-Updates.

**Aufwand:** S — rein Frontend, kein neuer Endpunkt  
**Sprint:** SPRINT-CLAUDIFY-1

---

### 9.3 Projekt-Anweisungen (Graph-Level Instructions)

**Was:** Jedes Projekt bekommt ein freies Textfeld "Wie soll der Assistent in diesem Projekt generell antworten?" — analog zu Claude's "Custom Instructions" per Project. Wird bei jedem LLM-Call des Projekts als System-Prompt-Anteil injiziert.

**Warum wertvoll:** Differenziert Projekte stärker (Strategie-Projekt = formeller Ton; HR-Projekt = Mitarbeiter-Perspektive). Ersetzt teilweise die Notwendigkeit domainpack-spezifischer Konfiguration für einfache Anpassungen.

**Backend:** Neues Feld `graph.instructions_md TEXT` — kleine Migration  
**Frontend:** Editierbar im Overlay-Header oder in Graph-Settings-Popover  
**Aufwand:** S–M (Backend-Migration + Frontend-Eingabefeld + LLM-Injection)  
**Sprint:** SPRINT-CLAUDIFY-1 oder -2

---

### 9.4 Antwort-Retry-Button

**Was:** Unter jeder LLM-Antwort im Chat erscheint ein `↻ Regenerate`-Button der dieselbe Anfrage mit denselben Parametern nochmals stellt.

**Aktueller Stand:** aiboard hat komplexes Undo/Redo über das Trace-System — aber kein simples "nochmal". Die meisten modernen Chat-UIs bieten das als Standard.

**Aufwand:** S — letzten User-Message-Content + `artifactId` cachen, bei Klick erneut via `sendMut` abfeuern  
**Sprint:** SPRINT-CLAUDIFY-1

---

### 9.5 Code-Block Copy-Button

**Was:** In Markdown-Antworten bekommt jeder Code-Block einen einzeiligen "Copy"-Button oben rechts (wie GitHub, ChatGPT, Claude).

**Aktueller Stand:** `markdownRender.tsx` ist die zentrale Stelle für Markdown-Rendering — der richtige Ort für die Änderung.

**Aufwand:** XS — `code`-Block-Renderer in `markdownRender.tsx` erweitern  
**Sprint:** Polish / SPRINT-CLAUDIFY-0

---

### 9.6 Chat-Nachricht editieren + neu generieren

**Was:** Hover über eigene Chat-Nachricht → Edit-Icon → Nachricht ändern → neu senden (überschreibt den bisherigen Exchange in der Session).

**Aufwand:** M — erfordert Entscheidung ob History-Truncation (wie Claude) oder paralleler Branch  
**Sprint:** SPRINT-CLAUDIFY-2

---

### 9.7 Activity Feed (Projekt-Ebene, Team)

**Was:** Geteilte Konversations-Snapshots als Inspirations-Feed innerhalb eines Projekts. Teammitglieder sehen "beste Ergebnisse / Prompts" anderer.

**Aktueller Stand:** `CollaborationCatchupPanel` existiert mit ähnlicher Intention — aber noch nicht als persistenter, geteilter Feed gestaltet. `GuestInviteManager` und Sharing-Infrastruktur sind vorhanden.

**Aufwand:** M–L — Backend: neue `SharedConversationSnapshot`-Entität oder Erweiterung von ChatSession; Frontend: Feed-UI im Projekt-View  
**Sprint:** Eigenständiger Sprint nach SPRINT-CLAUDIFY-2

---

### 9.8 RAG-Status-Indikator

**Was:** Sichtbares Signal in Chat-Antworten wenn RAG (Embedding-Suche) aktiv war — z.B. kleines "🔍 Wissen aus 3 Quellen" Badge unter der Antwort, analog zu Claude's "Enhanced with project knowledge".

**Aktueller Stand:** aiboard hat RAG-2 (Embeddings auf Artifacts). Das Backend gibt `sources` zurück — aber die UI zeigt das nur im `why`-Tab, nicht direkt in der Chat-Bubble.

**Aufwand:** S — Chat-Bubble-Renderer bekommt optionales `rag_sources_count`-Feld aus Antwort-Payload  
**Sprint:** SPRINT-CLAUDIFY-1

---

### 9.9 Projekt-Wissensbasis (Graph-Level Files + Büroklammer-UI)

**Was:** Dateien die auf Projektebene hochgeladen werden, stehen in allen Chats und LLM-Calls des Projekts zur Verfügung — unabhängig von einzelnen Artefakten. Analog zu Claude's "Project Knowledge".

**UI-Strategie: Büroklammer statt Files-Tab.**  
Der bisherige `Files`-Tab im Artefakt-Overlay entfällt. Stattdessen erscheint ein Büroklammer-Icon (📎) in der Titelzeile des Overlay-Headers. Anhänge die dort hochgeladen werden, landen direkt in `graph_files` mit einem `artifact_id`-Chip — sie sind also dem Artefakt zugeordnet, aber auf Projektebene sichtbar und von dort verschiebbar ins "globale" Projektverzeichnis:

```
Projektebene — Dateien
┌──────────────────────────────────────────────────────┐
│ 📄 styleguide_2026.pdf         [Projekt]             │
│ 📄 compliance_rules.docx       [Stellenbeschreibung] │ ← artifact_id-Chip
│ 📄 interview_leitfaden.pdf     [Stellenbeschreibung] │ ← verschiebbar → [Projekt]
└──────────────────────────────────────────────────────┘
```

**Opt-in via Projekt-Settings:**  
Für Teams die explizit artefakt-gebundene Files in einem separaten Tab verwalten wollen, gibt es einen Toggle in den Projekt-Settings (`graph_settings_json: { artifact_files_tab: true }`). Bei `true` erscheint der klassische `Files`-Tab wieder im Overlay. Default: `false`.

**Rollout-Regel für Bestandsprojekte:**  
Da das `Graph`-Modell heute noch kein `graph_settings_json` besitzt, darf der Default `false` nur für **neu angelegte Graphen** gelten. Bestehende Graphen werden per Migration mit `artifact_files_tab=true` initialisiert, damit kein laufender Files-Workflow unsichtbar wird.

**Umsetzung:**
- Backend: neue Tabelle `graph_files` (~6 Felder: `id, graph_id, artifact_id nullable, filename, url, created_at`), Migration, neue Routen `GET/POST/DELETE /graphs/{id}/files`
- Backend: `graph_settings_json`-Feld auf dem `Graph`-Modell (falls noch nicht vorhanden), mit Key `artifact_files_tab`
- Frontend: Büroklammer-Icon in Overlay-Titelzeile → Upload-Dialog → speichert in `graph_files` mit `artifact_id`
- Frontend: Datei-Liste auf Projektebene mit Artifact-Chips + "Ins Projekt verschieben"-Button (setzt `artifact_id = null`)
- Frontend: `Files`-Tab im Overlay erscheint nur wenn `graph_settings_json.artifact_files_tab === true`
- LLM-Injection: Graph-Files ohne `artifact_id` (= globale Projektdokumente) werden bei jedem LLM-Call injiziert; Files mit `artifact_id` nur wenn das jeweilige Artefakt aktiv ist
- Migration: bestehende `artifact_files` bleiben unverändert sichtbar; kein automatischer Umzug in `graph_files`

**Aufwand:** M — `ArtifactFile`-Code bleibt unberührt; neue Routen analog; UI-Umbau überschaubar  
**Sprint:** SPRINT-CLAUDIFY-1 oder -2

---

### 9.10 Konversations-Forking ("Continue in new chat")

**Was:** Aus einem langen Chat heraus kann man einen neuen Chat starten, der den bisherigen Kontext als komprimiertes Startpunkt-Summary übernimmt. Nützlich wenn ein Chat zu lang / thematisch zu breit wird.

**Aufwand:** M — neue `ChatSession` mit `summary_context_md` aus alter Session; LLM-generiertes Summary als Seed  
**Sprint:** Eigenständiger Sprint

---

### 9.11 Persistentes User-Gedächtnis (Memory) — Stufe 1→3

**Was:** User-spezifisches Wissen das schrittweise in die LLM-Pfade injiziert wird — Präferenzen, Expertise, Arbeitsweise. Evolutionärer Aufbau in drei Stufen auf bereits vorhandener Datenbasis.

**Aktueller Stand:** `personal_expert_profile` (Markdown, generiert via AskMe/CV-Upload) und `about_me` (Freitext, vom User selbst) existieren bereits in `user.profile_json` — aber werden **nicht** in `prompt_assembler.py` injiziert und sind damit LLM-inaktiv.

---

**Stufe 1 — Aktivieren (sofort umsetzbar, Aufwand S–M):**

`prompt_assembler.py` bekommt eine neue optionale Sektion `USER CONTEXT`:

```python
if user and user.profile_json:
    profile = user.profile_json.get("personal_expert_profile", "").strip()
    prefs   = user.profile_json.get("notification_prefs", {}) if isinstance(user.profile_json.get("notification_prefs"), dict) else {}
    about   = str(prefs.get("about_me") or "").strip()
    if profile or about:
        parts.append("## USER CONTEXT")
        if about:   parts.append(about)
        if profile: parts.append(profile)
```

**Wichtige Präzisierung:** Der heutige Write-Pfad hat bereits einen `user_id`-Hook; der Answer-Pfad aktuell nicht. Deshalb ist Stufe 1 in zwei kleine Schritte zu teilen:
- **1a:** Write-/Artifact-Pfad (`assemble_write_prompt`) bekommt `USER CONTEXT`
- **1b:** Answer-/Q&A-Pfad (`assemble_answer_prompt`) bekommt denselben User-Kontext über neue Parameter in den Aufrufern

Keine neuen Modelle, keine Migration, keine UI-Änderung. Aber mehr als "~10 Zeilen", weil User-Kontext durch mehrere Prompt-Callsites gezogen werden muss.  
**Sprint:** Polish / CLAUDIFY-0 für 1a, CLAUDIFY-1 für 1b

---

**Stufe 2 — LLM schreibt zurück (Aufwand M):**

LLM kann während eines normalen Chats vorschlagen: "Soll ich das für dich merken?"  
→ Chat-Message mit `kind='memory_offer'` + "Merken"-Button (wie action_offer in 9.13)  
→ Klick schreibt via bestehendem Endpoint `PATCH /users/{user_id}/personal-expert/profile` in `personal_expert_profile`  

Der Write-Path existiert bereits in `ask_me_service.py` — er muss nur für normale Chat-Antworten geöffnet werden.  
**Sprint:** CLAUDIFY-1 oder -2

---

**Stufe 3 — Strukturiertes Memory (Aufwand L):**

- Kategorien: Präferenzen / Fachwissen / Arbeitsweise / Projektspezifisch
- Scopes: global (alle Projekte) vs. graph-spezifisch
- Konflikterkennung ("Du hast früher gesagt X, jetzt Y — was gilt?")
- UI: Memory-Tab in Settings — Einträge editierbar, löschbar, mit Zeitstempel
- Vergessen-Funktion: "Vergiss alles über meine Rolle"
- Neues Modell `UserMemoryEntry` statt Freitext in `profile_json`

**Sprint:** Eigenständiger Sprint; konzeptionell verwandt mit `konzept-text-context.md`

---

**Verbindung zu Claude Skills:**  
Skills (prozess-/aufgabenbezogen: "Wie wir Angebote schreiben") und Memory (person-/präferenzbezogen: "Wie ich arbeite") sind komplementär — beide als eigene Sektionen im Prompt-Assembler, klar getrennt.

---

---

### 9.12 Briefing-Panel — transparente, zusammengesetzte Briefing-Anzeige

**Was:** Der heutige `Context`-Tab wird zum **Briefing-Panel** umgebaut. Statt einem freien Textarea zeigt er eine zusammengesetzte Read-only-Ansicht des kompletten LLM-Briefing-Stacks — farblich nach Herkunftsebene unterschieden.

```
┌──────────────────────────────────────────────────────┐
│ BRIEFING  [wie der LLM dieses Artefakt sieht]        │
├──────────────────────────────────────────────────────┤
│ 🔵 Typ-Vorgaben  (strategy_outline / Domainpack)     │
│    · Klar strukturiert, max. 5 Kernthesen            │
│    · Quellenangaben erforderlich                     │
├──────────────────────────────────────────────────────┤
│ 🟣 Projekt-Leitplanken  (aus übergeordneten Nodes)   │
│    · [Unternehmens-Strategie] Fokus auf DACH-Markt   │
│    · [✗ Sustainable Growth]  ← opted out            │
├──────────────────────────────────────────────────────┤
│ 🟢 Artefakt-Briefing  (dieses Artefakt)              │
│    Zielgruppe: C-Level                               │
│    Zuletzt ergänzt: AskMe-Session #3                 │
│                           [✏️ direkt bearbeiten ↗]   │
└──────────────────────────────────────────────────────┘
```

**Warum:** Die Briefing-Hierarchie ist heute ein Backend-Black-Box (`prompt_assembler.py` baut alles zusammen, der User sieht nichts davon). Das erklärt, warum LLM-Outputs manchmal überraschend sind — der User kennt die aktiven Constraints nicht.

**Eingabe-Vereinfachung:** Das direkte Textarea-Editing wird zur sekundären Funktion (versteckter Link `✏️ direkt bearbeiten`). Primärer Eingabepfad für das Artefakt-Briefing ist der Chat — entweder durch explizite Befehle ("Merke: Zielgruppe ist C-Level") oder über den "Aus Chat destillieren"-Button (LLM extrahiert Rahmenbedingungen aus bisherigem Verlauf). Der Tab-Name ändert sich von "Context" zu "Briefing".

**Was heute schon existiert (kein New Build nötig):**
- `GET /artifacts/{id}/constraint-context` → liefert `inherited_constraints[]` mit `depth`, `source_node_title`, `is_opted_out` — bereits im Frontend-API (`getConstraintContext`)
- `ArtifactClass.constraints_json` → Typ-Ebene
- `context_md` → Artefakt-eigenes Briefing inkl. AskMe-Log-Blöcke
- Ask Me Log bereits in `ArtifactContextPreview.tsx` geparst

**Was neu gebaut wird:**
- Dreisektionen-Render-Komponente (rein Frontend, ~150 Zeilen)
- "Aus Chat destillieren"-Button → neuer LLM-Call der Sessions liest und `context_md` befüllt (kleines Backend)
- Tab-Umbenennung: `"context"` → `"briefing"` (i18n-Key)

**Aufwand:** M — primär Frontend, ein neuer optionaler Backend-Endpunkt  
**Abhängigkeit:** TKT-MOD-1 (ArtifactOverlay als Komponente) macht den Umbau sauber  
**Sprint:** SPRINT-CLAUDIFY-1

---

### 9.13 History-Tab vereinfachen + Actions-Queue → Chat-native

**Was:** Zwei zusammenhängende Änderungen:

**1. History-Tab bereinigen:**  
Der History-Tab zeigt heute 7 verschiedene Item-Typen durchmischt (`pending_decision`, `action_contract`, `graph_candidate`, `research_dataset`, `recommended_action`, `trace_anchor`, `timeline_event`). Nach dem Umbau zeigt er ausschließlich Versions-/Trace-Einträge:
- `timeline_event` — wer hat was wann gespeichert
- `trace_anchor` — LLM-generierte Versionen mit Restore-Button

Ergebnis: saubere, lineare Versionshistorie. Keine offenen Aufgaben, keine Entscheidungsaufforderungen.

**2. Actions-Queue → Chat-native Interaction:**  
Statt eines separaten Panels werden alle actionablen Items als spezielle `ChatMessage`-Typen in den Chat-Verlauf eingebettet — dort wo der User bereits ist:

```
┌─────────────────────────────────────────────────────┐
│ 🔒  Freigabe erforderlich                           │
│                                                     │
│  Soll ich die Stellenbeschreibung mit den neuen     │
│  Compliance-Regeln überschreiben? (Risiko: mittel)  │
│                                                     │
│  [Ja, weiter]    [Nein, stopp]                      │
└─────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────┐
│ 💡  Nächster möglicher Schritt                      │
│                                                     │
│  Ich könnte jetzt einen Maßnahmenplan ableiten.     │
│                                                     │
│  [Starten]    [Nicht jetzt]                         │
└─────────────────────────────────────────────────────┘
```

**Item-Mapping:**

| Heutiger Typ | Neues Verhalten |
|---|---|
| `pending_decision` (review_required=True) | Chat-Message `kind='decision_request'` mit Ja/Nein-Buttons — blockiert bis beantwortet |
| `pending_decision` (review_required=False) | Chat-Message `kind='decision_offer'` — optional, kein Stress |
| `action_contract` | Chat-Message `kind='action_offer'` mit "Starten" / "Nicht jetzt" |
| `graph_candidate` | Chat-Message `kind='action_offer'` — gleichwertig |
| `recommended_action` | Normale Assistenten-Nachricht mit Inline-Button, kein eigener Panel-Eintrag |

**Session-Regel:**  
Da `ChatMessage` technisch immer an eine `session_id` gebunden ist, gilt für chat-native Actions eine explizite Zustellregel:
- Wenn bereits eine aktive Session für das Artefakt existiert → Nachricht in diese Session schreiben
- Wenn keine aktive Session existiert → schlanke System-Session für das Artefakt erzeugen und dort zustellen
- Solange ein `review_required=True`-Item noch in keiner sichtbaren Session zugestellt wurde, bleibt zusätzlich ein kleines Blocking-Banner im Overlay sichtbar

So geht kein blocker verloren, auch wenn der User den Chat länger nicht geöffnet hat.

**Was heute schon existiert:**
- `message_kind` + `anchor_kind`/`anchor_id` auf `ChatMessage` — nur neue Werte nötig
- `pending_decision.resolved` + `action_contract.accepted/rejected` — Backend-Logik bleibt identisch
- Button-Klick → bestehende `PATCH /artifacts/{id}/decisions/{id}` / `PATCH /action-contracts/{id}` Endpunkte
- Präzedenzfall: `_ensure_feedback_session(...)` erzeugt bereits bei Bedarf eine schlanke Session für feedback-basierte Chat-Einträge

**Was neu gebaut wird:**
- Backend: beim Anlegen von `pending_decision`/`action_contract` zusätzlich `ChatMessage` mit neuem `message_kind` einfügen (ca. 15 Zeilen)
- Frontend: neue Chat-Bubble-Variante für interaktive kinds mit Button-Rendering (~100 Zeilen in `ChatMessage`-Komponente)
- Frontend: `lifecycleRows`-Filter — `pending_decision`, `action_contract`, `graph_candidate`, `recommended_action` entfernen
- Frontend: Fallback-Banner für unzugestellte Blocking-Items
- Backend: Session- und Artifact-History-Queries müssen neue `message_kind`s mit ausliefern; aktuell werden nur `normal`, `delegation_info`, `file_usage_info` geladen

**Aufwand:** M — die Fachlogik bleibt unverändert, aber Query-Filter und Restore-History müssen mitgezogen werden  
**Wirkung:** Sehr hoch — eliminiert den größten UX-Stressor  
**Abhängigkeit:** TKT-MOD-2 (ChatDrawer als Komponente) vereinfacht den Umbau  
**Sprint:** SPRINT-CLAUDIFY-1

---

### 9.14 `why`-Tab auflösen — Quality-Modal + Props-Subline + Quellen im Briefing

**Was:** Der `why`-Tab enthält heute vier konzeptionell verschiedene Inhalte die alle bessere Zuhause haben. Nach dem Umbau entfällt der Tab vollständig. Neue Tab-Leiste: **`text | briefing | history`**.

**Aktuelle Subline (Ist-Zustand) — vollständige Inventur:**

| Element | Sichtbarkeit | Zielzustand |
|---|---|---|
| `[Artefakttyp]` | immer | bleibt — als **klickbarer Text** (kein Chip, kein Feld) |
| `· confidence%` | nur wenn != null | → `··· mehr`-Modal |
| `· 1.234 Zeichen` | immer | → `··· mehr`-Modal |
| `· meets / min_viable / partial` | nur wenn != unknown | bleibt — wird **klickbar** → Quality-Modal |
| `· Speichert…` | während Autosave | bleibt (kurzlebig, kein Platz nötig) |
| `⬡ indirect` | artifact_mode=indirect | → `··· mehr`-Modal (Power-User-Info) |
| `🔒 read-only` | artifact_mode=read_only | bleibt sichtbar — wichtige Warnung |
| `· Aktiv: Max Muster` | wenn andere User aktiv | → `··· mehr`-Modal |
| `· Zuletzt geändert` | wenn vorhanden | → `··· mehr`-Modal |
| `· Beteiligte: Max, Anna` | wenn vorhanden | → `··· mehr`-Modal |
| Meta-Chips (neu) | key Meta-Felder | → in Subline (siehe unten) |

**Was bedeutet `indirect` / `read-only`?** (für das `··· mehr`-Modal erklären)
- `indirect`: Artefakt wird von einem externen MCP-Präsentations-Provider gesteuert (z.B. Google Slides, MCP-Tool). Der Body-Text kann nicht direkt editiert werden — Änderungen laufen über den Provider.
- `read-only`: Artefakt ist vollständig schreibgeschützt (z.B. importiertes externes Dokument, gesperrtes Template). Kein Editing möglich.

**Meta-Felder aus HR + Legal Domainpacks — system_roles als Chip-Kandidaten:**

| system_role | HR-Beispiel | Legal-Beispiel | Chip-Label | Subline? |
|---|---|---|---|---|
| `responsible` / `owner` | Owner, Hiring Manager | Verantwortlich | 👤 Name | ✅ ja |
| Review-Datum / `review_due` | Startdatum, Startwoche | Review fällig | 📅 Datum | ✅ ja |
| `case_number` | — | Aktenzeichen | # AZ-123 | ✅ ja |
| `confidentiality` | — | Vertraulichkeit | 🔒 confidential | ✅ ja (wenn != public) |
| `candidate_stage`, `priority`, etc. | Candidate Stage | Priorität | → `··· mehr`-Modal |

Regel: Felder mit `system_role` (= semantisch bekannte Felder) erscheinen als Chips; alle anderen nur im Properties-Modal.

**Neue Subline (Soll-Zustand):**
```
[Artefakttyp]  · 👤 Max Muster  · 📅 2026-04-15  · # AZ-2026/001  · ✅ meets  · [🔒 read-only]  · ···
                  ↑ Meta-Chips max. 3 (system_role)    ↑ klickbar     ↑ nur wenn nötig   ↑ mehr-Modal
```
Maximal 5–6 Items — garantiert einzeilig. "Zuletzt geändert", Confidence, Zeichenzahl, Beteiligte im `··· mehr`-Modal.

**`··· mehr`-Modal — Inhalt:**
- Zeichenzahl / Wörter
- Confidence
- Zuletzt geändert + Beteiligte + aktive User
- `indirect`-Erklärung (wenn zutreffend)
- Alle weiteren Meta-Felder ohne system_role

**Quality-Modal (per Klick auf Status-Text oder `✅/🟡/⚠️` auf der Card):**
- Qualitäts-Badge + Flags mit Klartextnamen
- Verfeinerungshinweis + nächster Schritt
- LLM-Erklärung "warum so generiert"
- MCP-Review-Sektion (wenn bereits ausgeführt)

**Properties-Modal (per Klick auf Meta-Chip):**
- Alle definierten Felder des Artefakt-Typs editierbar
- Öffnet direkt auf dem geklickten Feld

**Was heute schon existiert (kein New Build):**
- `wb-node__quality-icon` (`✅/🟡/⚠️`) auf Node-Cards — muss nur klickbar werden
- `visibleDetailMetaFields` + `detailMetaDraft` + `handleSaveDetailMeta` — komplettes Edit-System vorhanden
- `detailWhyContent` + `mcpReviewResult` — Daten vorhanden
- `system_role`-Feld ist bereits in domainpack `detail_fields` definiert (Legal-Pack vollständig, HR-Pack teilweise)

**Was neu gebaut wird:**
- `QualityModal`-Komponente (~100 Zeilen)
- `PropertiesModal`-Komponente (~80 Zeilen)
- `MehrModal`-Komponente (~60 Zeilen) — Overflow-Info
- Subline: Meta-Chips für Felder mit `system_role`; `··· mehr`-Button
- Artefakttyp bleibt klickbarer Text — öffnet weiterhin Typ-Auswahl (kein Chip, keine Änderung nötig)
- Klick-Handler auf Quality-Status-Text + Node-Card-Icon

**Aufwand:** M — fast alles ist Umverteilung bestehender Render-Logik; drei kleine Modal-Komponenten neu  
**Abhängigkeit:** 9.12 (Briefing-Panel) für Quellen-Sektion; TKT-MOD-1 für saubere Extraktion  
**Sprint:** SPRINT-CLAUDIFY-1

---

### 9.15 Workspace Skills — wiederverwendbare Prozess-Pakete

**Was:** Skills sind vom Team erstellbare Capability-Pakete die Prozesse, Output-Standards und Vorgehensweisen in Claude einbrennen — damit jeder im Workspace konsistent dieselbe Qualität bekommt, ohne es jedes Mal neu erklären zu müssen. Analog zu Claude's "Skills"-Feature.

Beispiele:
- "Unser Angebotsformat" — Struktur, Tonalität, Pflichtabschnitte
- "Interne Review-Prozedur" — was geprüft wird, wie Feedback formuliert wird
- "Stellenausschreibungs-Standard" — welche Sektionen, welche Sprache, was fehlen darf

**Abgrenzung zu bestehenden Konzepten:**

| | Domainpacks | Workspace Skills | User Memory (9.11) |
|---|---|---|---|
| Wer erstellt | Entwickler (YAML/JSON) | Team-Admin (UI) | LLM / User selbst |
| Scope | Domain-Typ (HR, Legal) | Beliebiger Prozess | Person |
| Granularität | Artefakt-Typen + Prompts | Freier Text + Verhalten | Präferenzen / Expertise |
| Stacking | Nein | Ja | Ja |

**Technischer Ansatz:**
- Neues Modell `WorkspaceSkill` mit `graph_id nullable` (global oder projektspezifisch), `name`, `description`, `prompt_text`, `active`
- Im Prompt-Assembler als eigene Sektion `## WORKSPACE SKILLS` injiziert (analog zu `BRIEFING`)
- Zusätzlicher Session-State `chat_session_skill_ids` (oder Join-Tabelle `chat_session_skills`) für "nur in diesem Chat aktiv"
- UI: Skills-Verwaltung in Workspace-Settings; Skills können global aktiv sein und pro Chat zusätzlich aktiviert/deaktiviert werden
- Graph-spezifische Skills erscheinen automatisch wenn man in einem Projekt arbeitet

**Konfliktregel:** Domainpack-Vorgaben < Workspace Skills < Artefakt-Briefing.  
Skills dürfen Domainpack-Struktur ergänzen oder verfeinern, aber nicht stillschweigend das konkrete Artefakt-Briefing überschreiben.

**Verbindung zu 9.11:** Skills (prozessbezogen) + Memory (personenbezogen) = vollständiger Kontext-Stack im Prompt-Assembler:
```
## USER CONTEXT      ← 9.11 Stufe 1
## WORKSPACE SKILLS  ← 9.15
## BRIEFING          ← 9.12 (Artefakt-Briefing)
```

**Aufwand:** M–L — neues Modell + Migration, Prompt-Injection, Skills-UI  
**Sprint:** Eigenständiger Sprint nach CLAUDIFY-2

---

### 9.16 Paste-Kacheln im Chat-Composer (lange Texte / Bilder)

**Was:** Wenn der User im Chat einen langen Text oder ein Bild einfügt, entsteht nicht einfach ein unlesbarer Block im Composer, sondern eine kleine Kachel oberhalb des Eingabefelds. Analog zu Claude.

Beispiele:
- Langer Text → Kachel `Textauszug` mit Titel, Zeichenanzahl, Vorschau, Entfernen
- Bild aus Clipboard → Kachel mit Thumbnail + OCR/Analyse-Hinweis
- Mehrere Pasts → mehrere Kacheln nebeneinander/untereinander

**Warum das gut passt:**
- passt zur Entrümpelung des Chats in 9.13
- passt zur Briefing-/File-Logik aus 9.9 und 9.12
- reduziert mentale Last beim Einfügen großer Inhalte

**Inkrementeller technischer Ansatz:**

**Stufe A — Frontend-only, sofort nutzbar:**
- `onPaste` im Composer abfangen
- Text > Schwellwert (z. B. 500 Zeichen) nicht direkt im Textarea belassen, sondern in lokale `composerAttachments[]` umwandeln
- Bilder aus Clipboard zunächst nur als lokale Preview-Kachel (`not yet sendable`)
- Beim Senden werden die Kacheln in den bestehenden Request eingebettet:
  - Text-Kachel → als strukturierter Block im `content`
  - Bild-Kachel → **noch nicht** über den bestehenden Chat-Request sendbar; dafür ist ein eigener Chat-Attachment-Pfad oder eine Artefakt-Zuordnung nötig

**Stufe B — Smarte Routing-Logik:**
- CV-artiger Paste → bestehender CV-Paste-Flow
- sehr langer Fließtext → Angebot: "Als Bulk-Input öffnen?"
- Bild → OCR/Source-Attach anbieten, sobald ein Chat-Attachment- oder Artefakt-Upload-Flow explizit angebunden ist

**Was heute schon existiert:**
- CV-Paste-Heuristik im AskMe-Bar (`text length > 400`)
- Bulk-Mode für großen Texteingang
- Paperclip-/Attachment-Metaphern sind bereits im UI vorhanden
- OCR-/Upload-Strecke existiert artefaktgebunden (`/artifacts/{id}/files`), nicht chatgebunden

**Was neu gebaut wird:**
- `composerAttachments`-State im Chat-Composer
- kleine Kachel-Komponente oberhalb des Composer-Textfelds
- Paste-Interceptor für Text/Bild
- einfacher Entfernen-/Bearbeiten-Flow pro Kachel

**Aufwand:** S–M für Stufe A, M für Stufe B  
**Sprint:** CLAUDIFY-1 oder Polish-Track für Stufe A

---

### 9.17 Ergebnis-Karten im Chat (statt nur Markdown-Bubbles)

**Was:** Assistant-Antworten mit komplexem Inhalt werden im Chat nicht mehr nur als eine Markdown-Bubble gezeigt, sondern als strukturierte Ergebnis-Karten. Ziel ist die von Claude bekannte Aufbereitung: klare Summary oben, Hauptresultat deutlich sichtbar, Details und Quellen sekundär.

**Zielbild einer Ergebnis-Nachricht:**

```
┌─────────────────────────────────────────────────────┐
│ Ergebnis                                            │
│ Kurze Zusammenfassung in 1–2 Sätzen                 │
├─────────────────────────────────────────────────────┤
│ Hauptresultat                                       │
│ - Empfehlung A                                      │
│ - Risiko B                                          │
│ - Entscheidung C                                    │
├─────────────────────────────────────────────────────┤
│ Quellen  [3]     Annahmen  [2]     Details ▼        │
├─────────────────────────────────────────────────────┤
│ [Als Briefing übernehmen] [Weiter ausarbeiten]      │
└─────────────────────────────────────────────────────┘
```

**Welche Inhalte profitieren davon:**
- Analysen / Reviews
- Dateiauswertungen
- Handlungsempfehlungen
- Vergleichsantworten
- generierte Entwürfe mit klaren nächsten Schritten

Kurze Rückfragen oder normale Unterhaltung bleiben einfache Chat-Bubbles.

**Konkrete Zielbilder pro Antworttyp:**

**1. Analyse-Antwort (`analysis_result`)**

```
┌ Analyse ────────────────────────────────────────────┐
│ Kernaussage in 1–2 Sätzen                           │
├─────────────────────────────────────────────────────┤
│ 3–5 Insights                                        │
│ - Insight 1                                         │
│ - Insight 2                                         │
│ - Insight 3                                         │
├─────────────────────────────────────────────────────┤
│ Risiken [2]   Annahmen [3]   Details ▼              │
├─────────────────────────────────────────────────────┤
│ [Als Briefing übernehmen] [Vertiefen]               │
└─────────────────────────────────────────────────────┘
```

Verwendung: Konzeptfragen, Code-/UX-Analyse, Vergleiche.  
Priorität: Summary zuerst, Tiefe sekundär.

**2. Review-Antwort (`review_result`)**

```
┌ Review ─────────────────────────────────────────────┐
│ 2 Findings mit höchster Priorität                   │
├─────────────────────────────────────────────────────┤
│ Finding A                                           │
│ Warum kritisch, betroffener Bereich, Folge          │
├─────────────────────────────────────────────────────┤
│ Finding B                                           │
│ Warum kritisch, betroffener Bereich, Folge          │
├─────────────────────────────────────────────────────┤
│ Restliche Hinweise ▼                                │
└─────────────────────────────────────────────────────┘
```

Verwendung: QS, Code Review, Konzept-Review.  
Priorität: Findings immer vor Summary. Keine CTA-Flut.

**3. Dateiauswertung (`file_digest`)**

```
┌ Datei / Quelle ─────────────────────────────────────┐
│ Dateiname, Typ, relevante Metadaten                 │
├─────────────────────────────────────────────────────┤
│ Zusammenfassung                                     │
│ 1–2 Sätze                                           │
├─────────────────────────────────────────────────────┤
│ Relevante Punkte                                    │
│ Quellenstellen / Referenzen                         │
├─────────────────────────────────────────────────────┤
│ [Als Quelle anheften] [In Briefing übernehmen]      │
└─────────────────────────────────────────────────────┘
```

Verwendung: RAG-Quellen, Upload-Auswertung, Dokumentzusammenfassung.  
Priorität: Quelle klar markieren, Ergebnis nie ohne Provenance zeigen.

**4. Vorschlags-/Entwurfsantwort (`artifact_proposal`)**

```
┌ Vorschlag ──────────────────────────────────────────┐
│ Was erzeugt / geändert werden soll                  │
├─────────────────────────────────────────────────────┤
│ Vorschau                                            │
│ Titel, Kurzinhalt, Struktur                         │
├─────────────────────────────────────────────────────┤
│ Auswirkungen                                        │
│ - neues Artefakt / überschreibt / ergänzt           │
├─────────────────────────────────────────────────────┤
│ [Erstellen] [Als Entwurf speichern] [Verwerfen]     │
└─────────────────────────────────────────────────────┘
```

Verwendung: Artefakt-Erstellung, Rewrite, Bulk-Vorschläge, nächste Schritte.  
Priorität: Konsequenz der Aktion muss vor dem Klick glasklar sein.

**5. Entscheidungsunterstützung (`decision_support`)**

```
┌ Entscheidung ───────────────────────────────────────┐
│ Worum geht es?                                      │
├─────────────────────────────────────────────────────┤
│ Option A        Option B                            │
│ Vor-/Nachteile  Vor-/Nachteile                      │
├─────────────────────────────────────────────────────┤
│ Empfehlung + Begründung                             │
├─────────────────────────────────────────────────────┤
│ [Option A wählen] [Option B wählen]                 │
└─────────────────────────────────────────────────────┘
```

Verwendung: Review-Freigaben, Variantenwahl, Richtungsentscheidungen.  
Priorität: Wahlraum sichtbar machen, nicht nur eine implizite Empfehlung verstecken.

**Gemeinsame Design-Regeln für alle Karten:**
- erste Zeile immer als Summary, nie mit Technik-Labels beginnen
- maximal eine primäre CTA-Zeile
- Quellen, Annahmen und Details immer optisch sekundär
- lange Inhalte standardmäßig komprimieren, nicht vollständig ausrollen
- gleiche Kartenlogik in Chat und späterer History-Wiederansicht verwenden

**Block-Modell (UI-seitig):**
- `summary`
- `result`
- `sources`
- `assumptions`
- `warnings`
- `next_actions`
- `details`

**Inkrementeller technischer Ansatz:**

**Stufe A — Frontend-Renderer auf bestehendem `content` (heuristisch):**
- Markdown-Antworten nach Mustern zerlegen (Heading, Quellenblock, Liste, "Nächste Schritte")
- daraus lokale UI-Blöcke ableiten
- kein Backend-Schema nötig, aber **nur** für Antwortpfade die heute bereits strukturiertere/markdown-nahe Inhalte liefern

**Wichtige Begrenzung:** Der normale Q&A-Answer-Pfad fordert heute explizit kurze Plain-Text-Antworten ohne Markdown-Header. Deshalb darf Stufe A nicht als generische Lösung für alle Chat-Antworten verstanden werden. Sie ist zuerst auf Write-/Artifact-nahe Antworten und andere bereits strukturierte Assistant-Ausgaben anzuwenden.

**Stufe B — neue `message_kind`s für strukturierte Antworten:**
- `analysis_result`
- `review_result`
- `decision_support`
- `file_digest`
- `artifact_proposal`

Je nach `message_kind` bekommt die Antwort eine passende Karte statt einer generischen Bubble.

Der normale Plain-Text-Q&A-Pfad kann später entweder ein eigenes `message_kind='qa_answer'` mit leichtem Kartenlayout bekommen oder bewusst einfache Bubbles behalten.

**Stufe C — echtes Block-Schema aus dem Backend:**
- `ChatMessageItem` bekommt optional `response_blocks_json`
- das Backend liefert die UI-Segmente explizit statt nur einen Markdown-String
- stabiler als Heuristiken und leichter testbar

**Was heute schon existiert:**
- `message_kind` ist bereits Teil des Chat-Schemas
- Markdown-Rendering ist vorhanden
- es gibt schon Spezialfälle wie `feedback`, `delegation_info`, `file_usage_info`

**Was neu gebaut wird:**
- `ResultCard` / `ChatResultRenderer` als neue Chat-Komponente
- einfache Block-Heuristik fuer bestehende Antworten
- CTA-Zeile mit aiboard-spezifischen Aktionen (`Als Briefing übernehmen`, `In Artefakt schreiben`, `Weiter ausarbeiten`)
- später optional `response_blocks_json` im Backend

**Abgrenzung zu 9.13 und 9.16:**
- 9.13 = Interaktionsobjekte im Chat (Entscheidungen / Aktionen)
- 9.16 = Input-Objekte im Composer (Pastes / Bilder)
- 9.17 = Ergebnis-Objekte im Chat (strukturierte Assistant-Antworten)

**Aufwand:** M für Stufe A/B, M–L für Stufe C  
**Sprint:** CLAUDIFY-2 (nach 9.13/9.16)

---

### 9.18 Domainpack Authoring: Artefakttyp-Editor als natürlicher Workspace

**Was:** Der heutige kompakte Artefakttyp-Editor im Domainpack Designer wird von einem schmalen Modal zu einem breiten, editorartigen Workspace weiterentwickelt. Statt lange Feldlisten mit Schema-Pfaden abzuarbeiten, können Superadmins den Typ frei beschreiben, kurze Rückfragen beantworten oder direkt in einer Expert-Ansicht arbeiten.

**Warum das in Claudify gehört:** Das Problem ist nicht nur Authoring-Komfort, sondern dieselbe UX-Frage wie im restlichen Claudify-Programm: zu viele rohe Felder, zu wenig erkennbare Wirkung, zu wenig natürlichsprachige Interaktion. Der Artefakttyp-Editor soll die gleiche Produktlogik übernehmen wie Claude-artige Oberflächen: beschreiben statt konfigurieren, Rückfragen statt Formüberlastung, Vorschau statt Blackbox.

**Was heute schon existiert:**
- `CompactTypeEditorModal.tsx` als direkter Einstieg aus den Erzeugungs-Cards
- Compiler-Draft-Handoff für `generate` mit `assumptions`, `uncertainties`, `missing_fields`, `follow_up_questions`, `warnings`
- bestehende Admin-Endpunkte für Draft, Validate, Diff und Save

**Was neu gebaut wird:**
- breiter Editor-Workspace statt `max-w-lg`-Modal
- drei Einstiege: `Describe It`, `Guided Interview`, `Expert Edit`
- generalisierter Draft-Flow für den ganzen Artefakttyp-Vertrag statt nur Execute-Felder
- semantische Picker für Typreferenzen, Detailfelder und Quellenklassen
- Impact-Preview: Create-Picker, AskMe, Actions, Governance
- Save-Review mit Draft-Herkunft, Validate- und Diff-Summary

**Aufwand:** M–L  
**Sprint:** CLAUDIFY-3

---

### 10. Empfohlene Sprint-Scheibung für Backlog 9.11–9.17

Damit die Chat-/Composer-/Prompt-Themen sich nicht gegenseitig blockieren, werden die Folgeideen in kleine, sauber entkoppelte Sprints geschnitten.

**CLAUDIFY-0A — Sofort spürbare Kleinigkeiten**
- 9.5 Code-Block Copy
- 9.11 Stufe 1a: `USER CONTEXT` nur im Write-/Artifact-Pfad
- 9.16 Stufe A (Text-Kacheln only, keine Bild-Sendelogik)

**Ziel:** schnelle Qualitätsverbesserung ohne Datenmodell-Umbau.

**CLAUDIFY-1A — Overlay- und Briefing-Vereinfachung**
- 9.12 Briefing-Panel
- 9.14 `why`-Tab auflösen
- 9.2 Versions-Navigation
- 9.3 Projekt-Anweisungen

**Ziel:** Overlay aufräumen und den Prompt-Stack sichtbar machen.

**CLAUDIFY-1B — Chat als Interaktionsfläche**
- 9.13 Actions → Chat-native
- 9.11 Stufe 1b: `USER CONTEXT` auch im Answer-/Q&A-Pfad
- 9.4 Retry-Button

**Ziel:** Entscheidungen, Memory und Follow-up stärker in den Chat ziehen.

**CLAUDIFY-1C — Projektwissen und Attachments**
- 9.9 Graph-Level Files
- 9.16 Bild-Kacheln + Attachment-Anbindung (nur wenn Upload-Pfad geklärt)
- 9.8 RAG-Indikator

**Ziel:** Quellenmaterial und Input-Objekte sauber in den Chat-/Projektfluss integrieren.

**CLAUDIFY-2A — Ergebnis-Aufbereitung im Chat**
- 9.17 Stufe A/B für `analysis_result`, `artifact_proposal`, `file_digest`
- 9.6 Nachricht editieren

**Ziel:** erste echte Claude-artige Ergebnis-Karten im Chat.

**CLAUDIFY-2B — Fortgeschrittene Karten und Zusammenarbeit**
- 9.17 `review_result`, `decision_support`
- 9.1 @-Mention
- 9.7 Activity Feed

**Ziel:** Power-User- und Team-Workflows auf das neue Chat-Paradigma aufsetzen.

**CLAUDIFY-3 — Natural-Language Domainpack Authoring**
- 9.18 Artefakttyp-Editor als breiter Workspace

**Ziel:** dieselbe natürliche, preview-first Interaktionslogik aus Claudify auf den Superadmin-Authoring-Flow des Domainpack Designers übertragen.

**Nach CLAUDIFY-2 — Größere Plattform-Themen**
- 9.15 Workspace Skills
- 9.10 Konversations-Fork
- 9.11 Stufe 2/3 (schreibbares und strukturiertes Memory)

**Ziel:** dauerhafte Wissens- und Prozess-Schicht über dem Chat etablieren.

---

### Priorisierungs-Übersicht Backlog

| # | Idee | Aufwand | Wirkung | Empfohlener Sprint |
|---|---|---|---|---|
| 9.5 | Code-Block Copy | XS | Hoch (Standard-Erwartung) | Polish sofort |
| 9.2 | Versions-Navigation | S | Mittel | CLAUDIFY-1 |
| 9.4 | Retry-Button | S | Hoch | CLAUDIFY-1B |
| 9.8 | RAG-Indikator | S | Mittel | CLAUDIFY-1C |
| 9.3 | Projekt-Anweisungen | S–M | Hoch | CLAUDIFY-1A |
| 9.12 | Briefing-Panel (Context-Tab Umbau) | M | Hoch (Transparenz + Vereinfachung) | CLAUDIFY-1A |
| 9.13 | History-Tab vereinfachen + Actions → Chat | M | Sehr Hoch (UX-Stress weg) | CLAUDIFY-1B |
| 9.14 | `why`-Tab auflösen → Quality-Modal + Props-Subline | M | Hoch (Aufräumen + Klarheit) | CLAUDIFY-1A |
| 9.1 | @-Mention | M | Hoch | CLAUDIFY-2B |
| 9.9 | Graph-Level Files | M | Hoch | CLAUDIFY-1C |
| 9.6 | Nachricht editieren | M | Mittel | CLAUDIFY-2A |
| 9.7 | Activity Feed | M–L | Mittel (Team-Feature) | Nach CLAUDIFY-2 |
| 9.10 | Konversations-Fork | M | Mittel | Eigener Sprint |
| 9.11 | User Memory Stufe 1 (expert_profile aktivieren) | S–M | Hoch (sofort spürbar) | CLAUDIFY-0A + 1B |
| 9.15 | Workspace Skills (Prozess-Pakete) | M–L | Hoch (Team-Konsistenz) | Nach CLAUDIFY-2 |
| 9.16 | Paste-Kacheln für lange Inhalte/Bilder | S–M | Hoch (Composer-Klarheit) | CLAUDIFY-0A + 1C |
| 9.17 | Ergebnis-Karten im Chat | M | Sehr Hoch (Claude-Gefühl) | CLAUDIFY-2A/B |
| 9.18 | Artefakttyp-Editor als natürlicher Workspace | M–L | Hoch (Superadmin-Authoring ohne Formlast) | CLAUDIFY-3 |
