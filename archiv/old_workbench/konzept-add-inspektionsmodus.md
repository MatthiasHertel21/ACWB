# Konzept: Inspektionsmodus (Entity Inspector)

**Datum:** 2026-04-08
**Status:** Entwurf
**Autor:** Copilot / Wave-K-Analyse

---

## 1 Motivation

Die Claudify-Wave (C0–C11) hat sechs Feature-Gruppen aufgebaut:

| Gruppe | Kern |
|--------|------|
| A – Workspace & Navigation | Projektkarten, Hub, Registry |
| B – AI-Authoring | Artefakttyp-Editor, Authoring Workspaces |
| C – Chat & Interaktion | Chat-Layout, @-Mention, Edit/Regenerate |
| D – Knowledge & RAG | Wissensbasis, Projectdateien, Retrieval |
| E – Memory & Team | User Memory, Team Pulse, Governance, Skills |
| F – Operations & QA | Test Center, Health Summary, Coverage |

Alle Gruppen sind primär **schreib- und authorierungsorientiert**. Ein konsolidierter **Lese- und Rückverfolgungspfad** fehlt:

- Woher stammt Artefakt X? Welche LLM-Entscheidung hat es in dieser Form erzeugt?
- Welche Skills, Dateien und @-Mentions haben Chat-Antwort Y beeinflusst?
- Welche Governance-Reviews liegen für Skill Z vor?
- Welchen RAG-Kontext hat die letzte Antwort in Projekt P genutzt?

Diese Fragen lassen sich derzeit nur durch manuelle Navigation über mehrere Screens hinweg beantworten. Der **Inspektionsmodus** schließt diese Lücke mit einer einheitlichen, read-only Linse auf beliebige Entitäten.

---

## 2 Kernidee

Der Inspektionsmodus ist eine **read-only Kontext-Linse** die für jede Entität in aiboard über ein einheitliches Panel öffnebar ist:

```
[ Entität ]  →  [ Inspector Panel ]
                  ├── Identität & Metadaten
                  ├── Provenienz & LLM-Entscheidungen
                  ├── Verbundene Entitäten
                  ├── Aktivitätshistorie (wer, wann, was)
                  └── Qualitätsdimensionen (Coverage, Governance)
```

Kein Bearbeitungselement erscheint im Inspector Panel — es ist rein informativ. Bearbeitung erfolgt weiterhin über die bestehenden Overlays und Workbenches.

---

## 3 Unterstützte Entitätstypen

| Entität | Hauptdaten im Inspector |
|---------|------------------------|
| **Artefakt** | Typ, Version, Ersteller, Versions-Diff, LLM-Provenienz (Chat-Kontext + welche Dateien RAG-geliefert haben), verknüpfte Artefakte |
| **Chat-Antwort** | Prompt-Zusammenfassung, injizierte Memory-Chunks, RAG-Hits (Dateiname, Score), Modell, Latenz, Regenerate-Trace |
| **Skill** | Letzter Ausführungsstatus, Output-Standard, Governance-Review-History, Abhängige Artefakte |
| **Projektdatei** | Chunk-Anzahl, Embeddings-Status, letzter RAG-Einsatz, zugehörige Artefakte die sie zitieren |
| **User Memory** | Aktive Einträge, letzte Schreiboperation, beeinflusste Chat-Sessions |
| **Test Suite** | Letzter Run, Failure-Excerpt, Coverage-Level, Verlauf |

---

## 4 UX-Integration

### 4.1 Einstiegspunkte
- **Artefakt-Overlay**: neues `(i)` Icon im Header neben Artefakt-Picker → öffnet Inspector Drawer
- **Registry**: Zeilenaktion „Inspect" neben bestehendem „Open"
- **Chat-Bubble**: Hover-Aktion „Inspect Response" (zeigt RAG-Hits und Prompt-Context)
- **WorkbenchNodeLabel**: Rechtsklick → „Inspect"
- **Command Palette** (⌘K): `inspect <name>` als neue Action-Kategorie

### 4.2 Inspector Drawer
- Öffnet als **rechter Drawer** (400 px, resizable) ohne den Hauptworkflow zu unterbrechen
- Kann auf einen zweiten Monitor / Splits-View losgelöst werden (Phase 2)
- Schließen per `Esc` oder `✕`; Zustand wird in `useNavContext` als `inspector_entity` persistiert

### 4.3 Sections im Drawer

```
┌─────────────────────────────────────┐
│  [Entity icon]  Name    [v1.3] [✕]  │
│  Typ · Projekt · Ersteller          │
├─────────────────────────────────────┤
│  📍 Provenienz                       │
│    Erstellt: 2026-04-01 via Chat    │
│    Modell: claude-3-7-sonnet        │
│    Prompt-Tokens: 4 812             │
├─────────────────────────────────────┤
│  📎 Kontext der Antwort             │
│    ▸ 2 Dateien (RAG)               │
│      • spec.pdf (score 0.87)        │
│      • README.md (score 0.73)       │
│    ▸ Memory: personal_expert_profile│
│    ▸ @-Mentions: [spec], [flow]     │
├─────────────────────────────────────┤
│  🔗 Verbundene Entitäten            │
│    ← flow.yaml (Input)              │
│    → decision-log.md (erzeugt)      │
├─────────────────────────────────────┤
│  📜 Aktivitätshistorie              │
│    2026-04-08 14:32 – v1.3 gespeich │
│    2026-04-07 09:11 – Governance ✓  │
│    2026-04-06 – v1.0 erstellt       │
├─────────────────────────────────────┤
│  🧪 Qualität                        │
│    Coverage-Level: api_smoke        │
│    Offene Reviews: 0                │
└─────────────────────────────────────┘
```

---

## 5 Backend-Anforderungen

### 5.1 Neue Endpoints

```
GET /ops/inspect/{entity_type}/{entity_id}
```
Gibt eine einheitliche `InspectionPayload` zurück:

```json
{
  "entity_type": "artifact",
  "entity_id": "uuid",
  "label": "flow.yaml",
  "version": "1.3",
  "provenance": {
    "created_at": "...",
    "created_by": "user@example.com",
    "model": "claude-3-7-sonnet",
    "prompt_tokens": 4812,
    "rag_hits": [
      { "filename": "spec.pdf", "score": 0.87 },
      { "filename": "README.md", "score": 0.73 }
    ],
    "memory_keys": ["personal_expert_profile"],
    "mentions": ["spec", "flow"]
  },
  "connections": {
    "inputs": [...],
    "outputs": [...]
  },
  "activity": [...],
  "quality": {
    "coverage_level": "api_smoke",
    "open_reviews": 0
  }
}
```

### 5.2 Datenquellen pro Entitätstyp
- Artefakt-Provenienz: `chat_messages` (letzte schreibende Antwort), `artifact_versions`
- RAG-Hits: `rag_retrieval_log` (neu, optionale Tabelle — Phase 2) oder vereinfacht via `graph_files` + letztem Chat-Message-Metadata
- Governance: `governance_reviews` (aus C9)
- Memory: `user_memory_entries`
- Coverage: `test_runs` + `coverage_catalog` (aus C11)

---

## 6 Datenschutz und Sicherheit

- Inspector-Daten werden nur für Entitäten geliefert, auf die der anfragende User **bereits Lesezugriff** hat (gleiche `graph_id`-Prüfung wie alle anderen Endpoints)
- Kein Preis-/Kosten-Drill-down in der ersten Phase (avoid accidental billing exposure)
- RAG-Score-Anzeige: nur Dateiname und Score; kein roher Chunk-Inhalt im Inspector (Chunk-Details weiterhin im Artifact-Overlay)

---

## 7 Nicht-Ziele (Phase 1)

- Keine Bearbeitung im Inspector Panel
- Kein Real-time-Streaming von Inspektionsdaten (Poll alle 30 s falls Run läuft)
- Kein Graph-/Netzwerkvisualisierung von Verbindungen (→ könnte in Phase 2 als Konzept-Graph-View folgen)
- Keine Cross-Projekt-Inspektion
- Kein Export der Inspektionsdaten (deferiert)

---

## 8 Abgrenzung zu bestehenden Features

| Feature | Inspektionsmodus | Unterschied |
|---------|-----------------|-------------|
| Artefakt-Overlay | Editor + Versions-Nav | Inspector ist read-only, zeigt Provenienz/RAG/Kontext |
| DraftProvenancePanel (C7) | Provenienz für Drafts im Authoring-Prozess | Inspector ist persistent, für beliebige Entitäten, nicht nur Authoring-Drafts |
| AnalyticsScreen Tests-Tab (C11) | Test-Runs und Coverage | Inspector zeigt die Quality-Dimension als *eine* Section neben anderen |
| Registry Attention-Signale (C5) | Aggregierte Attention-Queues | Inspector zeigt den vollständigen Kontext einer spezifischen Entität |

---

## 9 Implementierungsplan (Vorschlag)

### Phase 1 — Inspector Drawer (ca. 1 Sprint)

**Backend (TKT-A):**
- `GET /ops/inspect/artifact/{node_id}` — Provenienz aus `chat_messages`, Versions-Count, Connections
- `GET /ops/inspect/chat_message/{message_id}` — RAG-Hits aus `graph_files` Join, Memory-Keys
- Minimale `InspectionPayload` Pydantic-Schemas

**Frontend (TKT-B):**
- `InspectorDrawer.tsx` (rechter Drawer, 400 px, `useNavContext` `inspector_entity`)
- Sections: Provenienz, Kontext, Verbindungen, Aktivitätshistorie, Qualität
- Einstiegspunkt im Artefakt-Overlay-Header
- `(i)` Icon, `Esc` Close, Resize-Handle (Phase 1 fixed width)

**Frontend (TKT-C):**
- Einstiegspunkt in Registry (Zeilenaktion)
- Chat-Bubble Hover-Aktion
- Command Palette `inspect`-Kategorie

### Phase 2 — Erweiterung (next sprint)

- `rag_retrieval_log` Tabelle → präzise RAG-Hits mit Chunk-Position
- Ablösung der Cross-Entity-Navigation (von Inspector zu Inspector springen)
- Optional: Detach-to-Panel für Side-by-Side-Vergleich

---

## 10 Offene Fragen

1. **Provenienz-Granularität Phase 1**: Chat-Message-Metadata reicht für ~80 % der Use Cases. Oder soll direkt `rag_retrieval_log` mit C11 Test Runs integriert werden?
2. **Inspector auf Non-Artefakt-Entitäten**: Skill- und User-Memory-Inspektion könnte sensibel sein — Role-based visibility (nur eigene Memory, Admins sehen alle)?
3. **Drawer vs. Modal**: Rechter Drawer als Default gesetzt; Feedback erwünscht ob Modal-Breakout für komplexe Entitäten sinnvoll ist.
4. **Navigation im Inspector**: Soll man von einem verknüpften Entität direkt „in den Inspector" springen können (Inspector-Chain)?

---

## 11 Abhängigkeiten

| Abhängigkeit | Status |
|-------------|--------|
| `useNavContext` (C4) | ✅ vorhanden |
| `DraftProvenancePanel` (C7) | ✅ wiederverwendbar |
| `governance_reviews` Schema (C9) | ✅ vorhanden |
| `test_runs` + Coverage (C11) | ✅ vorhanden |
| `rag_retrieval_log` | ❌ nicht vorhanden — Phase 1 nutzt Heuristik via `graph_files` |
| Command Palette Phase 2 (C8) | ✅ vorhanden |
