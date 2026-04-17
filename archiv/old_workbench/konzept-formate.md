# AI Workbench — Konzept Formate (separat zu RAG)

Stand: 9. März 2026  
Status: weitgehend umgesetzt — Foundation, Presentation und Rollout done; Restscope offen  
Scope: Erweiterung des Artefakt-Formatsystems über Markdown hinaus  
**Zugehörige TKTs:** TKT-FMT-301 (done: Foundation GA), TKT-FMT-306 (done: Renderer-Routing), TKT-FMT-311 (done), TKT-FMT-312–318 (planned), TKT-FMT-321–329 (done), TKT-FMT-331–349 (done), TKT-FMT-350 (in-progress), TKT-FMT-351 (planned)

---

## 1) Zielbild

AI Workbench unterstützt nicht nur Markdown als Inhaltsformat, sondern ein **kanonisches, blockbasiertes Inhaltsmodell** für mehrere Artefakt-Formate.

Das System bleibt dabei:
- tenant-/variant-isoliert,
- trace-/undo-fähig,
- policy-gesteuert,
- flow-first im UX-Verhalten.

Wichtig: Dieses Konzept ist **separat zu `konzept-rag.md`** und führt **keine neuen RAG-Sprints** ein.

---

## 2) Festgelegte Produktentscheidungen

### 2.1 Scope v1 (entschieden)

v1 umfasst:
- bestehend: `markdown`, `table`, `diagram_mermaid` (bereits vorhanden),
- neu: **Bilder** (PNG/JPG/SVG) als Artefakt-Blöcke,
- neu: **Google Sheets** (read-only ingest),
- neu: **Google Slides** (read-only ingest).

Nicht Teil von v1:
- bidirektionale Writes in externe Systeme,
- Google Docs als eigener Write-/Sync-Kanal,
- automatische Vollsynchronisation ohne Nutzeraktion.

### 2.2 Externe Write-Policy (entschieden)

Default für v1: **read-only zuerst**.

Das bedeutet:
- externe Quellen werden ingestiert/referenziert,
- keine direkten Write-Aktionen nach außen,
- spätere Writes nur über explizite Folgeentscheidung.

### 2.3 Kanonisches Inhaltsmodell (entschieden)

Führend ist ein **Blockmodell**, nicht Markdown-only.

Markdown bleibt ein zentraler Blocktyp, aber nicht mehr der einzige:
- `text_markdown`
- `table`
- `diagram_mermaid`
- `image`
- `embed_reference` (z. B. Sheets/Slides/PDF/Web-Snapshot; via `subtype` differenziert)
- `source_quote` (zitierbare Quelle)

### 2.4 AI-Routing (entschieden)

Routing ist **regelbasiert** (nicht auto-dynamisch per LLM):
- pro `format_kind` definierte Model-/Tool-Kette,
- deterministisch, auditierbar, policy-konform,
- später erweiterbar um domainpack-spezifische Overrides.

### 2.5 Bilderzeugung (entschieden)

Bild-Generierung ist optional erlaubt, aber nur mit **Confirm-before-execute**:
- kein stilles Erzeugen/Ersetzen,
- Prompt/Seed/Model als Trace mitloggen,
- Ergebnis als normaler `image`-Block mit Provenance.

### 2.6 Sync-Modus (entschieden)

v1 nutzt:
- manuellen Import,
- optional später geplante Refresh-Jobs.

Kein permanentes Auto-Sync als Default.

### 2.7 Planung (entschieden)

Aktuell: **nur Konzept**, keine Ticketisierung in diesem Dokument.

---

## 3) Architekturprinzipien

1. **Canonical-first:** UI und AI arbeiten auf einem einheitlichen Blockmodell.  
2. **Adapter statt Sonderlogik:** Externe Formate kommen über klar getrennte Adapter (`ingest`, `normalize`, `render`).  
3. **Tracebarkeit:** Jeder Import, jede Transformation, jede AI-Aktion erzeugt `trace_id` und Ereignisse.  
4. **Nicht-destruktiv:** Rohquelle + normalisierte Darstellung + AI-Bearbeitungen bleiben nachvollziehbar.  
5. **Policy vor Komfort:** Scopes, Redaction, Isolation und Legal-Hold-Regeln gelten für alle Formate.

---

## 4) Kanonisches Blockmodell (v1)

### 4.1 Logisches Schema

```json
{
  "schema_version": 1,
  "blocks": [
    {
      "id": "blk_001",
      "kind": "text_markdown",
      "block_role": "summary",
      "block_semantic": "narrative",
      "data": {"markdown": "## Titel\n..."},
      "source": {"type": "manual"}
    },
    {
      "id": "blk_002",
      "kind": "table",
      "block_role": "evidence",
      "block_semantic": "tabular",
      "data": {
        "columns": [
          {"name": "A", "type": "string"},
          {"name": "B", "type": "number"}
        ],
        "rows": [["x", 2]]
      },
      "source": {"type": "google_sheets", "ref": "sheet://...#A1:B20"}
    },
    {
      "id": "blk_003",
      "kind": "image",
      "block_role": "visual",
      "block_semantic": "figure",
      "data": {"asset_id": "img_42", "alt": "Architekturdiagramm"},
      "source": {"type": "upload"}
    }
  ]
}
```

### 4.3 Bindung an Artefakttyp-Validierung (v1.1)

- `block_role` und `block_semantic` dienen als Brücke zwischen Blockmodell und Artefakttyp-Anforderungen.
- Domainpack-Validatoren können damit prüfen, ob geforderte Inhaltsrollen vorhanden sind (z. B. `summary`, `evidence`, `recommendation`).
- Fehlen diese Felder bei Legacy-Inhalten, gilt ein deterministischer Fallback (`block_role=content`, `block_semantic=generic`).

### 4.2 Rendering-Regel

- Renderer wählt strikt nach `kind`.
- Fallback für unbekannte Typen: `embed_reference`-Karte mit Quelle + Vorschau.
- Markdown-Export bleibt möglich, aber ist eine Projektion des Blockmodells.

---

## 5) Formate & Adapter

### 5.1 Bilder (PNG/JPG/SVG)

**Ingest:** Upload oder Referenz-Import  
**Normalisierung:** Metadaten + optionale OCR/Captions  
**Darstellung:** `image`-Block mit Alt-Text und Quelle  
**AI-Unterstützung:**
- optional Prompt-basierte Generierung (mit Confirm),
- Variantenbildung als neue Blöcke (kein stilles Überschreiben).

### 5.2 Google Sheets (read-only)

**Ingest-Pfad:**
1) Nutzer wählt Spreadsheet + Range/Tab  
2) Snapshot wird gezogen  
3) Normalisierung zu `table`-Blöcken + `embed_reference`  
4) Trace + Quellenmetadaten persistieren

**Semantik:**
- Sheet bleibt externe Quelle,
- Workbench hält Snapshot + Referenz,
- Änderungen in Workbench schreiben nicht zurück.

Für `embed_reference` aus Sheets gilt `subtype = sheets`.

### 5.3 Google Slides (read-only)

**Ingest-Pfad:**
1) Nutzer wählt Präsentation  
2) Slides werden als strukturierte Segmente/Snapshots ingestiert  
3) Blöcke: `embed_reference` + optional `image`/`text_markdown`-Extrakte  
4) Quelle und Slide-Position werden im Block gespeichert

**Semantik:**
- kein Write-back,
- Fokus auf Analyse, Zusammenfassung, Kontextnutzung.

Für `embed_reference` aus Slides gilt `subtype = slides`.

---

## 6) AI-Orchestrierung pro Format

### 6.1 Regelbasiertes Routing (v1)

Routing-Matrix (fachlich):
- `text_markdown` → Text-Edit-LLM
- `table` → Tabellen-Transform/Validierungs-LLM + deterministische Table-Checks
- `diagram_mermaid` → Mermaid-spezifischer Generator/Validator
- `image` → Caption/OCR-Modell + optional Bildgen-Modell (Confirm-Pfad)
- `embed_reference` → Summarizer/Extractor, keine stillen Inhaltsmutationen an externer Quelle

### 6.2 Ergebnisvertrag

AI liefert weiterhin strukturierte Responses, ergänzt um Block-Operationen:
- `append_block`
- `replace_block`
- `update_block_data`
- `reorder_blocks`
- `delete_block`
- `split_block`
- `merge_blocks`

Diese Operationen müssen undo-fähig in bestehende Trace-/Patch-Mechanik passen.

---

## 7) Governance, Sicherheit, Compliance

1. **Tenant-Isolation:** Keine formatübergreifende Cross-Tenant-Verarbeitung.  
2. **Scopes:** Connector-Zugriff minimal (least privilege), read-only in v1.  
3. **Redaction:** Gleiches Policy-Filtering wie im bestehenden Prompt-/Connector-Modell.  
4. **Legal Hold:** Quellen/Snapshots/Assets unterliegen denselben Hold-/Export-Regeln.  
5. **Audit:** Import, Refresh, OCR, Captioning, Bildgen-Confirm, Block-Änderung sind tracebar.

---

## 8) UX-Leitlinien

1. Keine neue Moduswelt: Formate erscheinen im bestehenden Artefakt-Overlay.  
2. Der Nutzer erkennt den Typ klar über `presentation.kind`/Blocktyp.  
3. Externe Quellen zeigen stets einen sichtbaren Provenance-Hinweis (Quelle, Zeit, Scope).  
4. Read-only Quellen sind klar markiert (kein versteckter Edit-Eindruck).  
5. Bildgen ist explizite Aktion mit Bestätigungsdialog.

---

## 9) API- und Datenmodell-Delta (konzeptionell)

### 9.1 APIs (konzeptionell)

- `POST /artifacts/{id}/assets/images` (upload)
- `GET /artifacts/{id}/assets`
- `POST /integrations/google-sheets/ingest` (read-only snapshot)
- `POST /integrations/google-slides/ingest` (read-only snapshot)
- `POST /artifacts/{id}/blocks/apply` (deterministische Block-Operationen)

### 9.2 Datenmodell (konzeptionell)

Erweiterung um:
- Asset-Metadaten (Bilder),
- Quellenreferenzen (`source_type`, `external_ref`, `snapshot_id`, `snapshot_at`, `refreshable`),
- Block-Payload als kanonischer Inhalt,
- Provenance je Block,
- Block-Semantikfelder (`block_role`, `block_semantic`) zur Validator-Anbindung.

### 9.3 Snapshot-Strategie (v1.1)

- Externe Ingests erzeugen immer einen identifizierbaren Snapshot (`snapshot_id`, `snapshot_at`).
- Snapshots sind standardmäßig **immutable**; Refresh erzeugt einen neuen Snapshot statt stiller Mutation.
- `refreshable` steuert, ob für eine Quelle Folge-Refreshes zulässig sind.
- Trace/Audit referenzieren immer den konkreten Snapshot, nicht nur die externe Quelle.

Hinweis: konkrete Tabellen-/Migrationsdetails folgen erst in der späteren Ticketisierung.

---

## 10) Abgrenzung zu RAG

Dieses Dokument regelt **Formatfähigkeit und Orchestrierung**.

Nicht Teil dieses Dokuments:
- Chunking-/Embedding-Strategien,
- Retrieval-Ranking-Design,
- RAG-spezifische Sprintfolgen.

Diese Themen bleiben in `docs/konzept-rag.md`.

---

## 11) Editierbarkeitsvertrag (pro Artefakt/Block)

Zur klaren Trennung von erlaubten Änderungswegen wird je Artefakt (optional feiner je Block) ein `editability`-Modus geführt:

- `direct` = direkte Bearbeitung im Workbench-Editor erlaubt.
- `indirect` = keine freie Direktbearbeitung, Änderungen nur über definierte Aktionen (z. B. „Regenerieren“, „Transformieren“, „Neu erzeugen“).
- `read_only` = nur Lesen/Referenzieren, keinerlei mutierende Aktion.

### 11.1 Kanalregeln

- **Inline-Editor:**
  - `direct`: erlaubt
  - `indirect`: gesperrt (mit Hinweis auf erlaubte Aktionen)
  - `read_only`: gesperrt
- **Chat „ändere X“:**
  - `direct`: erlaubt, führt zu `update/replace_block`
  - `indirect`: nur in zulässige Operations übersetzbar (z. B. `append_block` mit neuem Ergebnis, keine stille Source-Mutation)
  - `read_only`: nur Analyse/Summary, keine Mutation
- **Feedback/Apply:**
  - `direct`: normaler Apply-Pfad
  - `indirect`: Apply nur, wenn Zieloperation im Policy-Set erlaubt ist
  - `read_only`: Apply mutierender Patches abweisen

### 11.2 Ergebnisform bei `indirect`

Bei `indirect` werden Änderungen als **neue Artefaktversion oder neue Blöcke** erzeugt, statt Original still zu überschreiben. Beispiele:

- Aus Tabellenquelle eine neue narrativ aufbereitete Markdown-Sektion erzeugen.
- Aus Kontextblöcken eine neue Präsentation/PDF als abgeleitetes Artefakt erzeugen.

So bleiben Provenance, Undo und Audit sauber.

### 11.3 UX-Anforderungen

- Jeder Block zeigt Badge: `Direct`, `Indirect`, `Read-only`.
- Aktionen im UI sind capability-basiert gefiltert.
- Bei gesperrter Aktion: klare Begründung + zulässige Alternativen.

---

## 12) Softwarebausteine für Connectoren/Formatverarbeitung

### 12.1 Empfohlene Kernbausteine (v1)

1. **Google APIs (Drive/Sheets/Slides)**
  - Zweck: offizielle read-only Ingest-Pfade.
  - Vorteil: stabile Fachobjekte (Spreadsheet/Sheet IDs, Slides batch/objects).
  - Hinweis: OAuth-Scopes strikt read-only begrenzen.

2. **MarkItDown (Library) für universelle Ingest-Normalisierung**
  - Zweck: einheitliche Konvertierung vieler Dateiformate in Markdown/strukturierten Vorlauf.
  - Vorteil: breites Format-Set, schnell integrierbar.
  - Einschränkung: Ergebnisqualität je Format variiert; Quality-Gates nötig.

3. **python-pptx / openpyxl (gezielte Fallbacks)**
  - Zweck: robuste, deterministische Verarbeitung für PPTX/XLSX, wenn generische Konvertierung nicht reicht.
  - Vorteil: präzisere Kontrolle über Struktur/Metadaten.
  - Hinweis: openpyxl-Härtung (z. B. gegen problematische XML-Payloads) einplanen.

4. **Pandoc (optional, später)**
  - Zweck: zusätzliche Konvertierungspfade bei Spezialformaten.
  - Vorteil: sehr breite Konverter-Abdeckung.
  - Hinweis: Lizenz-/Betriebsprüfung vor produktivem Einsatz.

### 12.2 Nicht als v1-Default

- Vollautomatische Universal-Parser-Stacks mit hohem Betriebs-/Compliance-Footprint ohne klaren Bedarf.
- Externe Write-Back-Workflows (bleiben außerhalb des v1-Scope).

---

## 13) MCP-Alternativen vs. eigene Adapter

### 13.1 Einordnung

MCP eignet sich als Integrationsschicht für Toolaufrufe. Für produktive Kern-Connectoren im regulierten Umfeld gilt:

- viele MCP-Server sind community-getrieben und heterogen,
- Reifegrad, Security-Modell und SLA unterscheiden sich stark,
- daher müssen „offizielle“ und „community“-Quellen strikt getrennt bewertet werden.

### 13.2 Entscheidungsregel (v1)

**System of Record bleibt eigener Adapter-Layer.** MCP wird optional ergänzend genutzt.

- **Pfad A (präferiert, v1):** Eigene Connector-Adapter für Google + interne Dateiformate.
- **Pfad B (ergänzend):** MCP für nicht-kritische Zusatztools oder Prototyping in Sandbox.

### 13.3 Zulässige MCP-Einsatzfälle in v1

- Read-only Hilfstools ohne kritische Datenklassifikation.
- Interne, selbst gehostete MCP-Server mit geprüftem Code/Version-Pinning.
- Kein unkontrollierter Zugriff auf Tenant-segregierte Primärdaten.

### 13.4 Ausschlusskriterien für MCP in v1

- Keine unreviewten Community-Server direkt im Produktpfad.
- Keine Remote-MCP-Abhängigkeit ohne AuthN/AuthZ-, Logging- und SLA-Nachweis.
- Keine Write-Aktionen über MCP auf produktive externe Systeme.

### 13.5 Konkrete Option „MarkItDown-MCP"

`markitdown-mcp` ist als leichtgewichtige MCP-Option verfügbar (STDIO/HTTP/SSE, Tool `convert_to_markdown(uri)`).

Empfehlung für AI Workbench:
- **nicht** als primärer Produktpfad,
- **nur** als Sandbox/Tooling-Option,
- produktiv stattdessen MarkItDown-Library im eigenen Adapterdienst.

---

## 14) MCP Context Envelope (für indirect Provider)

Für indirekte Provider (z. B. `plusai`, `2slides`) wird **nicht** der rohe Graph übergeben, sondern ein standardisiertes, token-kontrolliertes Kontextpaket.

### 14.1 Warum

- Provider brauchen kuratierte, klare Inputs statt fragmentierter Rohknoten.
- Der persönliche Experte (Domainpack + Graph-Resolver) bleibt „Planner/Curator“.
- Ergebnis wird reproduzierbar, auditierbar und besser vergleichbar zwischen Providern.

### 14.2 Pipeline (v1-Pilot)

1. **Intent-Planung:** Nutzerziel in Präsentationsauftrag übersetzen (Zielgruppe, Ton, Tiefe, Zeitrahmen).
2. **Graph-Selektion:** relevante Knoten/Kanten über deterministische Regeln sammeln (Top-N + Confidence).
3. **Normalisierung:** Inhalte in wenige, stabile Bausteine verdichten (Claims, Fakten, Zahlen, Quellen).
4. **Prompt-Build:** Provider-spezifische Instruction + Kontextblöcke erzeugen.
5. **Output-Mapping:** Ergebnis als neues abgeleitetes Artefakt speichern (`format=presentation`, `mode=indirect`).

### 14.3 Mindestschema des Envelopes

```json
{
  "request": {
   "goal": "Board-Update Q2",
   "audience": "Executive",
   "language": "de",
   "length_target_slides": 10,
   "style": "klar, datenbasiert"
  },
  "context": {
   "summary": "Kernaussage in 5-8 Sätzen",
   "key_points": ["..."],
   "facts": [{"statement":"...","value":"...","unit":"..."}],
   "sources": [{"title":"...","ref":"artifact://...","confidence":0.92}],
   "constraints": ["keine vertraulichen Rohdaten", "nur freigegebene Kennzahlen"]
  },
  "output_contract": {
   "format": "presentation",
   "mode": "indirect",
   "must_include": ["Agenda", "Empfehlung", "Nächste Schritte"],
   "forbidden": ["nicht belegte Zahlen", "PII"]
  }
}
```

### 14.4 Provider-Adapter-Regel

- Ein gemeinsames internes Envelope-Schema.
- Pro Provider nur ein schlanker Adapter (`envelope -> provider_payload`).
- Kein Provider-spezifischer Fachlogik-Fork im Expertensystem.

### 14.5 Qualitätskontrollen (v1)

- **Input Gate:** Tokenlimit, Pflichtfelder, Quellenabdeckung.
- **Output Gate:** Struktur-Check (Titel/Agenda/Storyline), Halluzinations-Screening gegen `sources`.
- **Human Check:** Ergebnis immer als Draft, nie still veröffentlichen.

---

## 15) Pilot-TestSprint: Indirect Presentation MCP

Zeithorizont: **1 Woche** (kleiner Anspike)

Ziel: Minimal validieren, dass AI Workbench aus internem Graph-Kontext verlässlich Präsentations-Drafts via optionalem MCP-Provider erzeugen kann.

### 15.1 Scope

- Artefaktmodell: optionale Felder `format` und `mode`.
- Neuer Pilotpfad: `format=presentation`, `mode=indirect`.
- Persönliche Settings: `mcp_provider_primary`, `mcp_provider_secondary` mit Werten `plusai` / `2slides`.
- Orchestrierung: Primary->Secondary Fallback.
- Ergebnis: immer neues abgeleitetes Artefakt (Draft).

Nicht im Scope:
- direkte externe Writes (Slides/Sheets),
- Multi-provider-Brokering über 2 Provider hinaus,
- Auto-Sync oder Auto-Publish.

### 15.2 Tickets (klein, pilotfähig)

> **Hinweis:** Die TKT-PILOT-Bezeichnungen sind Konzept-interne Planungsnamen. TKT-PILOT-01 entspricht TKT-FMT-301 (done). Die Nachfolgearbeit liegt heute in TKT-FMT-311 bis TKT-FMT-318; davon ist TKT-FMT-311 umgesetzt, TKT-FMT-312 bis TKT-FMT-318 bleiben offene Restarbeit.

1. **TKT-PILOT-01 (→ TKT-FMT-301, done) — Artefakt-Schema erweitern**
  - Deliverable: `format` + `mode` optional in API/DB/Schema.
  - DoD: bestehende Artefakte bleiben kompatibel; `mode=indirect` persistiert korrekt.

2. **TKT-PILOT-02 — User-Settings für Provider-Wahl**
  - Deliverable: zwei umschaltbare Provider-Slots (`primary`, `secondary`).
  - DoD: Settings roundtrip via API; Defaults gesetzt (`plusai` primary, `2slides` secondary).

3. **TKT-PILOT-03 — Context Envelope Builder**
  - Deliverable: Service, der Graph-Kontext nach Kapitel 14 in Envelope-JSON überführt.
  - DoD: deterministische Ausgabe, Source-Refs enthalten, Tokenbudget eingehalten.

4. **TKT-PILOT-04 — MCP Provider Adapter + Fallback**
  - Deliverable: Adapter für `plusai` und `2slides` auf Basis eines gemeinsamen Provider-Interfaces.
  - DoD: bei Primary-Fehler automatischer Fallback; Telemetrie markiert genutzten Provider.

5. **TKT-PILOT-05 — Indirect UX + Draft-Flow**
  - Deliverable: Trigger „Präsentation erzeugen“ mit sichtbarem `indirect`-Badge und Draft-Ergebnis.
  - DoD: kein inplace overwrite; Nutzer kann Draft prüfen und manuell übernehmen.

### 15.4 Ticket-Mapping Multi-Format-Rollout (Update 7. März 2026)

| Cluster | Tickets |
|---|---|
| Foundation & Provider-Runtime | TKT-FMT-301, TKT-FMT-306, TKT-FMT-311, TKT-FMT-312, TKT-FMT-313, TKT-FMT-314, TKT-FMT-315, TKT-FMT-316, TKT-FMT-317, TKT-FMT-318 |
| Presentation Generation | TKT-FMT-321, TKT-FMT-322, TKT-FMT-323, TKT-FMT-324, TKT-FMT-325, TKT-FMT-326, TKT-FMT-327, TKT-FMT-328, TKT-FMT-329 |
| Controlled Write-Back & Security | TKT-FMT-331, TKT-FMT-332, TKT-FMT-333, TKT-FMT-334, TKT-FMT-335, TKT-FMT-336, TKT-FMT-337, TKT-FMT-338 |
| Go-Live Readiness & Domainpack Coverage | TKT-FMT-341, TKT-FMT-342, TKT-FMT-343, TKT-FMT-344, TKT-FMT-345, TKT-FMT-346, TKT-FMT-347, TKT-FMT-348, TKT-FMT-349 |
| Formatnahe UX-Ergänzungen | TKT-298, TKT-299 |

### 15.3 Messkriterien (Pilot)

- Erfolgsquote Draft-Erzeugung (Primary/Fallback getrennt).
- Mittlere Laufzeit pro Erzeugung.
- Anteil Drafts, die ohne große Nacharbeit akzeptiert werden.
- Fehlerrate pro Provider und Fehlerklasse.

---

## 16) Restfragen (für nächste Diskussionsrunde)

1. Soll `google_docs` bereits in v1 read-only mitgeführt werden oder bewusst in v1.1?  
2. Welche Bildtypen brauchen wir zusätzlich (z. B. WebP, TIFF) und mit welchen Größenlimits?  
3. Soll OCR/Captioning bei Bildern Default-on oder optional pro Tenant sein?  
4. Soll Export (Markdown/PDF/JSON/Confluence) Blocktypen 1:1 serialisieren oder partiell flatten?

---

## 17) Fazit

Die bestehende Plattform kann ohne Bruch von Markdown-only auf ein blockbasiertes Multi-Format-System erweitert werden.  
Mit read-only Connectoren (Sheets/Slides), Bildblöcken und regelbasiertem AI-Routing bleibt die Architektur kontrollierbar, auditierbar und kompatibel mit den bestehenden Governance-Prinzipien.