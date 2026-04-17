# aiboard — Konzept: Kontextintelligenz, RAG & Long-Context-Strategie

Stand: 9. März 2026 (Rev. 3 — Planungsstand synchronisiert)  
Autor: Technische Analyse auf Basis Codestand 4.03.2026  
Status: **weitgehend umgesetzt — Kerntrack done, Restarbeiten in Nachbardokumenten**  
**Verwandte Dokumente:** [`konzept-semanticnetwork.md`](konzept-semanticnetwork.md) (GraphRAG Cluster Summaries, Edge-Typen), [`konzept-microplanning.md`](konzept-microplanning.md) (Neighbor-Selektion im Planungskontext)  
**Zugehörige TKTs:** TKT-200–204 (done: RAG-0), TKT-210–229 (done: RAG-1/2), TKT-241 (done: RAG-3), TKT-250/TKT-256 (done: RAG-4), TKT-271–277 (done: RAG-Q), TKT-306 (planned: Cluster Summaries, siehe konzept-semanticnetwork.md), TKT-321–334 (done: Split Intelligence + Optimization Loop)

---

## 1. Ist-Analyse: Informationsfluss im KI-Pipeline

### 1.1 Komponentenüberblick

```
user_message
    │
    ├─► [A] Planning-Call          (llm, ~8s)   user_message + artifact_title only
    │         ↓ needs_search?
    │         ├─ ja → search_web → snippets → format_search_results()
    │         │         ↓ (wenn deep_fetch)
    │         │         enrich_with_page_content() → voller Seitentext
    │         └─ nein → kein Prefix
    │
    ├─► [B] Intent Classification  (intent_engine)
    │
    ├─► [C] Target Resolution      (artifact-resolver)
    │
    └─► [D] Prompt Assembly (assemble_write_prompt / assemble_answer_prompt)
              │
              ├── CONSTRAINTS:        Parent-Titel aus Edge-Walk, 3 Ebenen     [nur Titel!]
              ├── TARGET ARTIFACT:    Typ + Titel
              ├── CURRENT BODY:       node.body[:400]                          [KRITISCH]
              ├── BRIEFING/CONTEXT:   context_md[:2000]
              ├── RECENT CONTEXT:     top-5 relevant + last-5, je [:200]
              └── USER REQUEST:       user_message
              +
              Suchresultate (prepend, kein Label)
              ↓
          [E] generate_artifact_edit() → {title, body, context, type, confidence}
              ↓
          [F] Persistence + Undo/Trace
```

### 1.2 Signalquellen und ihre aktuelle Behandlung

| Signalquelle | Wo eingefügt | Limit | Lücke |
|---|---|---|---|
| **Context (eigen)** | `BRIEFING/CONTEXT:` Write-Prompt | 2000 chars | — |
| **Context (eigen)** | `BRIEFING/CONTEXT:` Answer-Prompt | 1500 chars | — |
| **Body (eigen)** | `CURRENT BODY:` Write-Prompt | **400 chars** ← Bug | Tabellen werden abgeschnitten |
| **Body (eigen)** | `BODY:` Answer-Prompt | **300 chars** ← Bug | — |
| **Chat-Verlauf** | `RECENT CONTEXT:` (bis 8 Msgs × 200 chars) | ~1600 chars | Historizität begrenzt |
| **Planning-Call** | Input: user_message + artifact_title | nur Titel | Kein Context/Body → schlechte Suchentscheidung |
| **Suchergebnisse** | Prepend vor Main-Prompt (kein Label) | – | Keine strukturelle Trennung |
| **Constraints** | `CONSTRAINTS:` aus Parent-Node-Walk | Titel only | Kein Body, kein Context der Eltern |
| **Verbundene Artefakte (Body)** | **nicht eingefügt** | – | Vollständig fehlend |
| **Verbundene Artefakte (Context)** | **nicht eingefügt** | – | Vollständig fehlend |
| **Dateien** | **nicht unterstützt** | – | Vollständig fehlend |

### 1.3 Identifizierte Bugs (vor Optimierungen)

**B1 — Body-Trunkierung 400 chars (kritisch)**  
Datei: `backend/app/services/prompt_assembler.py` L199  
Eine Tabelle mit 10 Zeilen hat typisch 600–2000 Zeichen. Das LLM sieht beim Update-Existing-Pfad nur den Anfang und ersetzt dann den Rest mit Halluzinationen oder Lücken. Die nachgelagerte `WICHTIG: Behalte ALLE Zeilen...`-Instruktion kann diesen strukturellen Informationsverlust nicht kompensieren.

**B2 — Answer-Prompt Body-Limit 300 chars (mittel)**  
Datei: `backend/app/services/prompt_assembler.py` L272  
Fragen über ein Artefakt werden mit unvollständigem Kontext beantwortet.

**B3 — Suchergebnisse ohne semantische Trennung (mittel)**  
Suchergebnisse werden als Rohtext direkt vor den Prompt gestellt. Das LLM kann Suchinhalt vs. Artefakt-Inhalt verwechseln, besonders wenn der Suchtext Strukturelemente (Tabellen, Überschriften) enthält.

**B4 — Planning-Call ohne Kontext (mittel)**  
`planning_service.plan_search()` erhält nur `user_message` + `artifact_title`. Ein veraltetes Briefing oder ein Body mit Daten aus 2023 würde eine Suche rechtfertigen — wird aber nicht erkannt.

**B5 — `generate_artifact_edit` System-Prompt: „no markdown"**  
Datei: `backend/app/services/llm.py` L195 (ca.)  
Der System-Prompt für `generate_artifact_edit` enthält noch `"no markdown"` obwohl GFM-Tabellen und -Listen im Body explizit erwartet werden.

---

## 2. Strategie für sehr lange Inhalte (>100.000 Zeichen)

### 2.1 Problem-Charakterisierung

Context-Fenster aktueller LLMs (z.B. Claude 3.5: 200k Tokens, GPT-4o: 128k Tokens) erlauben theoretisch sehr lange Prompts — aber:

1. **Kosten** skalieren linear mit Token-Anzahl
2. **Qualität** fällt bei sehr langen Prompts (Lost-in-the-Middle-Effekt: mittlere Abschnitte werden ignoriert)
3. **Latenz** steigt proportional
4. **Viele Dateien + Graphen** übersteigen auch Long-Context-Grenzen

Für aiboard sind realistisch:
- Großes Briefing/Context: 50k–500k chars (z.B. Word-Import, PDF-Protokoll)
- Viele verbundene Artefakte: 20–200 Knoten × 1k–5k chars = bis 1M chars
- Hochgeladene Dateien: 100k–10M chars

**Drei Ansätze** können kombiniert werden:

### 2.2 Ansatz A — Semantisches Chunking + RAG-Auswahl (empfohlen für lange Bodys/Contexts)

**Prinzip:** Lange Inhalte werden beim Speichern in semantische Chunks zerlegt und als Vektoren gespeichert. Zur Prompt-Zeit werden nur die k relevantesten Chunks per Cosine-Similarity abgefragt.

```
Speichern:
  context_md (lang) 
    → chunk_splitter (256–512 tokens, 20% overlap)
    → embed_chunk() × n
    → artifact_embeddings Tabelle  (artifact_id, chunk_idx, chunk_text, embedding vector)

Abruf (Prompt-Zeit):
  user_message + artifact_title
    → embed_query()
    → cosine_similarity(query_embedding, artifact_embeddings WHERE artifact_id=target)
    → top-k Chunks (k=3–5, ~2000 tokens total)
    → in Prompt als "RELEVANT CONTEXT EXCERPTS:"
```

**Eignet sich für:** Langen Eigenkontext, lange verbundene Artefakt-Bodys, Dateiinhalte.  
**Nicht geeignet für:** Kurze Bodys < 6k chars (Overhead unnötig), Strukturdaten die zwingend zusammenhängen müssen — hier Ganztabellen-Chunks (nächstes Kapitel).  

**Spezialfall Tabellen:** Markdown-Tabellen werden als atomare Chunks behandelt (Header + alle Zeilen zusammen, nie aufgetrennt). Überschreitet eine Tabelle 512 Tokens, wird sie als mehrere überlappende Sub-Tabellen (Header + k Zeilen, sliding) gespeichert.

**Technischer Stack:**
- pgvector Extension (bereits in PostgreSQL verfügbar, kein Extra-Service)
- Embedding-Modell: OpenRouter `openai/text-embedding-3-small` (1536 dim, günstig)
- Tabelle: `artifact_chunk_embeddings (id, artifact_id, source_field, chunk_idx, chunk_text, embedding vector(1536))`
- Trigger: Neue/geänderte `context_md` oder `node.body` → Re-Embedding asynchron (Background-Task)

**2-Tier-RAG-Architektur (Entscheidung nach Diskussion):**

Für jeden langen Inhalt (Body oder Context > 6k chars) wird neben den Chunks auch eine **komprimierte Zusammenfassung** gespeichert:

```
Speichern:
  langer_text (>6k chars)
    ├─ Tier-1: LLM-Komprimierung → summary_text (~500–800 chars)
    │          → embed(summary_text) → artifact_chunk_embeddings (chunk_type='summary')
    └─ Tier-2: chunk_splitter (512 tokens, 20% overlap)
               → embed(chunk_i) × n → artifact_chunk_embeddings (chunk_type='chunk')

Abruf (Prompt-Zeit):
  user_message
    → embed_query()
    → Tier-1: cosine_similarity(query, summaries of ALL neighbors) → top-k Artefakte
    → Tier-2: cosine_similarity(query, chunks of relevant Artefakte) → top-k Chunks
    → in Prompt als 'RELEVANT CONTEXT EXCERPTS:'
```

**Vorteil:** Tier-1 (Summaries) filtert schnell irrelevante Artefakte; Tier-2 liefert präzise Stellen.  
**Für kurze Inhalte (< 6k chars):** kein Chunking, direkt in Prompt — kein RAG-Overhead.

**Entscheidungen aus Diskussion:**
- Embeddings: async via FastAPI `BackgroundTask` (kein Latenz-Overhead beim Speichern)
- Embedding-Modell: `openai/text-embedding-3-small` (1536 dim, günstig, gut für de/en-Mix)
- Chunk-Größe: 512 Tokens (~3000 chars), 20% Overlap
- Staleness-Handling: bei Prompt-Assembly prüfen ob `embedding_status='pending'` → Fallback auf Smart Excerpt (Ansatz C)

**Hybride Suche (BM25 + Vektor + MMR — empfohlen ab RAG-2):**

Reine Vektor-Suche verliert seltene Begriffe, IDs, Tabellenköpfe und Eigennames (low-frequency tokens, Out-of-vocabulary). BM25 als komplementäres Signal kompensiert diese Schwachstelle; MMR (Maximal Marginal Relevance) verhindert redundante Chunks im top-k-Ergebnis.

```python
def retrieve_hybrid(query: str, artifact_id: int, top_k: int = 5) -> list[Chunk]:
    bm25_hits  = bm25_rank(query, chunks_for(artifact_id), n=20)    # sparse
    vec_hits   = cosine_sim(embed(query), chunks_for(artifact_id), n=20)  # dense
    merged     = reciprocal_rank_fusion(bm25_hits, vec_hits)        # RRF
    return mmr_rerank(merged, embed(query), top_k=top_k, lambda_=0.6)     # diversify
```

pgvector bietet kein natives BM25. Für MVP: `pg_trgm`-basierte Approximate-BM25-Approximation (GIN-Index, schnell, keine Extension). Mittelfristig: `pgroonga`-Extension oder Tantivy-Sidecar. Ticket: TKT-273.

### 2.3 Ansatz B — Auto-Split in Unterartefakte (empfohlen für sehr lange Bodys)

**Prinzip:** Wenn ein Body eine konfigurierbare Schwelle überschreitet (z.B. 5k chars), schlägt das System vor, ihn in eigenständige Kind-Artefakte aufzuspalten. Jedes Kind erhält einen eigenen Graph-Knoten, der mit `child_of`-Kante am Eltern hängt.

```
node.body (10k chars, z.B. komplettes Anforderungsdokument)
    → LLM: "Schlage sinnvolle Abschnitte vor (Titel + Inhalt)"
    → [Abschnitt 1: Funktionale Anforderungen, Abschnitt 2: NFRs, ...]
    → User bestätigt Split (interaktiver Preview-Schritt)
    → create_node() × n + edges (child_of)
    → Eltern-Body wird zu Inhaltsverzeichnis / Executive Summary
```

**Eignet sich für:** Lange Anforderungsdokumente, komplexe Analyse-Artefakte, importierte Dokumente.  
**Vorteil:** Jedes Kind-Artefakt hat seinen eigenen Chat-Kontext, ist eigenständig bearbeitbar, eigenständig durchsuchbar.  
**Nachteil:** Erhöhte Graphenkomplexität; User muss Split-Entscheidung treffen.

**Integration mit Bestehenden:** `SplitApplyRequest` ist bereits in `graphs.py` implementiert — Auto-Split würde diesen Pfad nutzen, aber LLM-gesteuert die Sections vorschlagen.

**Entscheidungen aus Diskussion:**
- Trigger: **Dreifach-Signal** — alle drei Modi sind aktiv:
  1. Passiv: Info-Banner im Body-Tab wenn `len(body) > 8000`
  2. Aktiv: Chat-Assistent schlägt Split vor bei nächster Write-Interaktion auf das Artefakt
  3. Konfigurierbar: Threshold und Verhalten per Nutzer/Tenant einstellbar
- Querverweise: Split erzeugt `references`-Edges zwischen Sections, die füreinander relevant sind
- Schwellwert: Default 8k chars, override per Tenant-Settings (`auto_split_threshold_chars`)

### 2.4 Ansatz C — Sliding Window mit struktureller Priorisierung (kurzfristig, kein DB-Schema-Change)

**Prinzip:** Bevor ein langer Body trunkiert wird, wird er strukturell analysiert (Headings, Tabellen-Blöcke) und die zum User-Request relevantesten Abschnitte werden bevorzugt inkludiert.

```python
def _smart_body_excerpt(body: str, user_message: str, max_chars: int = 6000) -> str:
    if len(body) <= max_chars:
        return body
    # Extrahiere Markdown-Sections (## Überschrift + Inhalt)
    sections = _split_markdown_sections(body)
    # Score jede Section nach Keyword-Overlap mit user_message
    scored = sorted(sections, key=lambda s: _keyword_score(s, user_message), reverse=True)
    # Fülle bis max_chars, priorisiert + Rest-Truncation
    result = _assemble_within_budget(scored, max_chars)
    return result + f"\n\n[Body gekürzt — {len(body)} Zeichen total, {len(result)} angezeigt]"
```

**Eignet sich für:** Sofortige Verbesserung ohne DB-Migration. Dient auch als Fallback wenn RAG-Embeddings noch nicht bereit sind (`embedding_status='pending'`).  
**Limitation:** Kein echter semantischer Vergleich — reines Keyword-Matching.

### 2.5 Empfohlene Architektur (Kombination)

```
body / context_md
    │
    ├─ len ≤ 6000:   direkt in Prompt (kein Overhead, kein RAG)
    │
    ├─ 6000–50000:   Ansatz C sofort (Smart Excerpt, Keyword-Scoring)
    │                + Ansatz A nach RAG-2-Migration (Tier-2 Chunks)
    │                + Staleness-Fallback: wenn embedding_status=pending → C
    │
    └─ > 50000:      Pflicht-RAG Tier-1+2 (Ansatz A)
                     + Split-Signal (Banner + Chat-Vorschlag)
                     + Auto-Split-Angebot bei > auto_split_threshold_chars (default: 8k)

**Gesamt-Token-Budget: 12.000 Tokens** — Token-Budget-Guard (TKT-227).

| Prompt-Block | Token-Budget | Anmerkung |
|---|---|---|
| System-Prompt | ≤ 400 | fest |
| CONSTRAINTS (Parent-Walk) | ≤ 800 | max. 4 Eltern × 200 T |
| RELATED ARTIFACTS (Nachbarn) | ≤ 2.000 | 5 Nachbarn × 400 T |
| BRIEFING/CONTEXT | ≤ 2.500 | Tier-2 RAG-Chunks bei > 6k chars |
| ATTACHED FILES | ≤ 2.000 | max. 5 Datei-Chunks |
| CURRENT BODY | ≤ 1.500 | Smart Excerpt |
| SEARCH RESULTS | ≤ 1.000 | Labels inklusive |
| CHAT HISTORY | ≤ 600 | Top-5 + Last-5 × 200 chars |
| USER REQUEST | ≤ 200 | immer vollständig |
| Response-Headroom / Reserve | ~1.000 | für Output-Tokens |

**Hinweis Char-vs-Token:** Char-Budgets korrelieren schlecht mit Kosten (Deutsch/Englisch-Mix: 1 Token ≈ 3–4 Chars). TKT-227 soll intern mit `tiktoken` / Anbieter-Tokenizer arbeiten; die obigen Char-Limits in der Codebase (`[:6000]`, `[:2000]` etc.) sind Näherungen und werden in TKT-227 auf Token-genaue Prüfung umgestellt.

Bei Überschreitung des Gesamt-Budgets: Nachbarn-Snippets zuerst kürzen → Body-Excerpt kürzen → Context kürzen → Chat-History kürzen.
```

---

## 3. Dateien in den Context einbeziehen

### 3.1 Anforderungen

- User lädt eine Datei (PDF, DOCX, TXT, CSV, XLSX, MD) hoch
- Datei wird als Kontext-Quelle einem Artefakt zugeordnet
- Datei-Inhalt fließt in Write- und Answer-Prompts ein
- Datei bleibt nachvollziehbar (Quellen-Transparenz wie bei Suche)
- Long-Context: Dateien können sehr groß sein → RAG-Pflicht ab Schwellwert

### 3.2 Datenmodell

```sql
-- Neue Tabelle
CREATE TABLE artifact_files (
    id          SERIAL PRIMARY KEY,
    artifact_id INTEGER NOT NULL REFERENCES artifacts(id) ON DELETE CASCADE,
    tenant_id   INTEGER NOT NULL,
    filename    TEXT NOT NULL,
    mime_type   TEXT NOT NULL,
    size_bytes  INTEGER NOT NULL,
    storage_key TEXT NOT NULL,           -- S3/Minio-Pfad oder lokaler Pfad
    extracted_text TEXT,                 -- extrahierter Plaintext (async)
    extraction_status TEXT DEFAULT 'pending',  -- pending | done | failed
    created_at  TIMESTAMPTZ DEFAULT now(),
    created_by  INTEGER REFERENCES users(id)
);

-- Embeddings (teilen sich Tabelle mit Context-Embeddings)
ALTER TABLE artifact_chunk_embeddings
    ADD COLUMN source_file_id INTEGER REFERENCES artifact_files(id);
-- source_field: 'context_md' | 'body' | 'file'
```

### 3.3 Ingestierungs-Pipeline

```
Upload (multipart/form-data)
    ↓
POST /artifacts/{id}/files
    ↓
Speicherung (lokales Volumen oder S3/Minio)
    ↓
Background-Task: extract_text()
    ├─ .txt / .md → direkter Text
    ├─ .pdf → pdfplumber / pymupdf
    ├─ .docx → python-docx
    ├─ .csv → pandas → Markdown-Tabelle
    └─ .xlsx → openpyxl → Markdown-Tabelle
    ↓
chunk_and_embed(extracted_text, source='file', artifact_id, file_id)
    → artifact_chunk_embeddings
```

### 3.4 Prompt-Integration

Dateien werden bei der Prompt-Assemblierung wie Context-Embeddings behandelt — RAG-Auswahl der relevantesten Chunks:

```
ATTACHED FILES:
  ┌─ [marketing_brief.pdf, S.3]
  │  "Die Zielgruppe sind Entscheider in Unternehmen mit 50–500 Mitarbeitern..."
  └─ [anforderungen.docx, S.7]
     "Nichtfunktionale Anforderungen: Antwortzeit < 2s für 95% der Requests..."
```

Mit Quellennachweis analog zu Suchresultaten (Transparenz-Block im Frontend).

### 3.5 Frontend-Integration

- Neuer Tab im Artefakt-Overlay: **"Dateien"** (neben Body / Context / Info / Why)
- Drag & Drop oder File-Picker
- Anzeige: Dateiname, Größe, Extraction-Status, Vorschau des extrahierten Texts (erste 500 chars)
- Löschen möglich (mit Undo über `TracePatch`)
- Fortschrittsindikator während Extraktion

### 3.6 Entscheidungen (aus Diskussion)

- **Storage:** Lokales Docker Volume für MVP; `FileStorage`-Interface als Abstraktion für spätere S3/Minio-Migration
- **Dateigröße-Limit:** 20 MB default, 100 MB superadmin, Tenant-Override via `settings_json.file_max_bytes`
- **Unterstützte Typen Phase RAG-3:** txt, md, pdf, docx, csv, xlsx
- **GDPR:** Dateien werden mit dem Artefakt gelöscht; Legal-Hold verhindert Löschung analog zu node.body
- **Cross-Tenant:** Nein (Phase MVP); Phase 4 optional als Bibliotheks-Feature

---

## 4. Optimierungsvorschläge (konsolidiert)

### O1 — Body-Limit sofort erhöhen (🔴 kritisch, 30 Min.)

`prompt_assembler.py` L199: `body[:400]` → `body[:6000]`  
`prompt_assembler.py` L272 (Answer): `body[:300]` → `body[:2000]`

Entfernt den häufigsten Grund für Datenverlust bei Tabellenbearbeitungen.

### O2 — Suchergebnisse als markierte Sektion (🟠 mittel, 1h)

```python
_search_prompt_prefix = (
    "--- SEARCHRESULTS (Web, {date}) ---\n"
    + formatted_results
    + "\n--- END SEARCHRESULTS ---\n\n"
    + preservation_hint
    + "\n\n"
)
```

Verhindert Vermischung von Suchinhalt und Artefakt-Inhalt.

### O3 — Planning-Call mit Context-Snippet (🟠 mittel, 1h)

`planning_service.py`: `user_prompt` um erste 300 chars des `context_md` ergänzen, falls vorhanden. Verbessert Suchentscheidungen bei veralteten Briefings.

### O4 — Verbundene Artefakte in Prompt: 2-Hop mit gewichtetem Edge-Scoring (🟡 mittel, 1–2 Tage)

Im `assemble_write_prompt`: 2-Hop-Nachbarn abfragen, mit kombiniertem Relevanz-Score aus Distanz und Edge-Typ. Entscheidend: Der **Edge-Typ bestimmt nicht nur die Gewichtung, sondern die Art der Instruktion** an das LLM.

**Scoring-Modell:**
```
score = edge_type_base × distance_decay

Edge-Typ-Basis:
  requires / parent:  1.0   → Eltern/Abhängigkeiten, hard constraints
  supports:           0.7   → ergänzende Informationen
  child_of:           0.6   → Kindknoten, gibt Substruktur
  tradeoff:           0.3   → Spannungsfeld, explizites Abwägungssignal

Distanz-Decay:
  1 Hop: × 1.0
  2 Hop: × 0.5

Threshold: score < 0.2 → nicht inkludiert
Max-Nachbarn: 5 (nach Score sortiert)
```

**Instruktions-Mapping je Edge-Typ:**
```
RELATED ARTIFACTS:
  [requires, 1-hop] "Übergeordnete Strategie 2026"
    → Behandle diesen Inhalt als RAHMENBEDINGUNG — Änderungen dürfen dieser Strategie nicht widersprechen.
    Body: ...Snippet 200 chars...

  [tradeoff, 1-hop] "Legacy-System Migration"
    → Dieses Artefakt steht in SPANNUNG zum aktuellen — berücksichtige diese Abwägung.
    Body: ...Snippet 200 chars...

  [supports, 2-hop] "Technische Referenzarchitektur"
    → Zusätzlicher Kontext zur Unterstützung.
    Body: ...Snippet 100 chars...
```

Priorisierung der Auswahl: `requires` > `parent` > `supports` > `child_of` > `tradeoff`.

### O5 — `generate_artifact_edit` System-Prompt: „no markdown" entfernen (🟠 mittel, 15 Min.)

`llm.py` ~L195: `"no markdown"` widerspricht der GFM-Body-Erwartung. Ersetzen durch `"Use GitHub-Flavored Markdown in the body field. Use plain text for assistant_message."`.

### O6 — Merge-Strategie: Partiell-Updates statt Vollersatz (🔵 komplex, 3–5 Tage)

Statt immer den vollen Body zu ersetzen: LLM gibt `patches` zurück (welche Zeile/Sektion ersetzen/hinzufügen), ein deterministischer Merge wendet sie an. Eliminiert Halluzination durch fehlenden Kontext.

**Schema:**
```json
{
  "patches": [
    {"op": "replace_section", "heading": "## Risiken", "content": "..."},
    {"op": "append_table_row", "table_heading": "## Features", "row": "| Feature X | ..."}
  ]
}
```

### O7 — Kontext-Tiering (🟢 langfristig, 0.5 Tage nach RAG-Basis)

Kurze LLM-Klassifikation: „Ist das Briefing für diese Anfrage relevant?" → nur wenn ja, vollen Context inkludieren. Spart Tokens bei reinen Titelbearbeitungen.

### O8 — Verpflichtende Quellenbindung im Output (🟠 mittel, 1–2 Tage)

Jeder abgerufene Chunk wird mit einer eindeutigen Quellen-ID annotiert (Format: `[SRC:artifact_chunk_embeddings.id]` oder `[FILE:artifact_files.id:chunk_idx]`). Die Prompt-Instruktion verlangt, dass das LLM faktische Aussagen mit dieser ID kennzeichnet. Das Frontend rendert die IDs als klickbare Quellen-Links (analog zum bestehenden Transparenz-Block).

**Nutzen:** Halluzinationen werden sofort sichtbar (keine Quellen-ID → nicht aus abgerufenem Context). Auditierbarkeit steigt. Ohne dieses Signal sind Retrieval-Fehler im Output unsichtbar.

**Ticket:** TKT-274.

### O9 — Retrieval-Evaluation vor Rollout (🟠 mittel, 1 Woche)

Vor dem Rollout von RAG-2/3: Aufbau eines Golden Set (50–100 reale Queries mit annotierten Expected-Chunks), automatisierte Metriken und ein CI-Gate.

**Metriken:**
- **Recall@k** (k=3,5): Anteil der Expected-Chunks die in top-k erscheinen
- **MRR** (Mean Reciprocal Rank): Rang des ersten korrekten Chunks
- **Row-Preservation-Rate**: Bei Tabellen-Bearbeitungen — Anteil erhaltener Zeilen
- **Latenz-Quantile** (P50/P95 Retrieval-Latenz)

**CI-Gate:** PR auf `main` führt automatisch `tests/test_rag_quality.py` aus. Recall@5 ≥ 0.80 und Row-Preservation ≥ 0.98 als harte Gates; sonst CI-Fail.

**Tickets:** TKT-270 (Golden Set), TKT-271 (Eval-Harness), TKT-272 (CI-Gate).

---

## 5. Offene Fragen zur Diskussion

| ID | Frage | Dimension | Tendenz |
|---|---|---|---|
| OQ-1 | Embedding: synchron oder async? | Latenz vs. Datenkonsistenz | ✅ async BackgroundTask + Staleness-Fallback auf Smart Excerpt |
| OQ-2 | Embedding-Modell? | Qualität vs. Kosten | ✅ `text-embedding-3-small` (1536 dim, de/en ok) |
| OQ-3 | Tabellenchunking? | Retrieval-Qualität | ✅ Atomarer Tabellenblock; bei Überlänge sliding Sub-Tabellen |
| OQ-4 | Auto-Split: Querverweise? | Datenmodell | ✅ `references`-Edges zwischen Sections |
| OQ-5 | Auto-Split: Trigger? | UX | ✅ Banner + Chat-Vorschlag + konfigurierbar (alle 3) |
| OQ-6 | Auto-Split-Schwellwert? | Flexibilität | ✅ Default 8k chars, Tenant-Override |
| OQ-7 | Dateispeicherung? | Infrastruktur | ✅ Lokales Volume MVP, Interface-Abstraktion für S3-Migration |
| OQ-8 | Datei-Größe-Limit? | Operations | ✅ 20 MB default, 100 MB superadmin |
| OQ-9 | GDPR Dateien? | Compliance | ✅ Löschung mit Artefakt, Legal-Hold greift analog |
| OQ-10 | Cross-Tenant Dateien? | Architektur | ✅ Nein MVP, Phase 4 optional |
| OQ-11 | Merge-Patches: LLM oder regelbasiert? | Implementierungsansatz | ⏳ später — erst RAG stabilisieren |
| OQ-12 | Nachbar-RAG: immer oder ab Schwellwert? | Latenz | ✅ Nur wenn Nachbar-Body > 1000 chars oder `embedding_status=done` |
| OQ-13 | 2-Tier-RAG: Komprimierte Summary per Artefakt? | Qualität | ✅ Ja — Summary-Chunk (chunk_type='summary') als Tier-1-Filter |
| OQ-14 | Token-Budget: `tiktoken` (OpenAI) oder provider-spezifischer Tokenizer? | Portabilität | ⏳ tiktoken als Standard; Abstraktions-Wrapper für andere Provider — TKT-227 klärt |
| OQ-15 | Hybrid Search MVP: pg_trgm oder vollständiger BM25-Stack? | Aufwand vs. Qualität | ⏳ pg_trgm als PoC-Einstieg (TKT-273); Entscheidung zu Produktionsscale nach Eval-Metriken |
| OQ-16 | Source-Binding: LLM annotiert selbst oder Post-Processing? | Implementierbarkeit | ⏳ LLM-Annotation per Instruktion (einfacher); Validierungs-Schicht prüft Format — TKT-274 |
| OQ-17 | Embedding-Queue: eigene Tabelle oder externer Worker (Celery/RQ)? | Infrastruktur | ⏳ DB-Queue-Tabelle als MVP (keine neuen Services); Celery-Migration wenn Volume > 10k/day |

---

## 6. Implementierungsplan — Tickets und Sprints

### Sprint RAG-0 — Schnelle Fixes ohne Schema-Änderung (0.5 Woche)

**Ziel:** Bestehende kritische Bugs beseitigen, sofortiger Mehrwert.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-200 | Body-Limit 400→6000 (Write-Prompt) und 300→2000 (Answer-Prompt) | 30 Min. | 🔴 Muss |
| TKT-201 | `generate_artifact_edit` System-Prompt: „no markdown" entfernen | 15 Min. | 🔴 Muss |
| TKT-202 | Suchergebnisse als markierte Sektion mit Datum-Label | 1h | 🟠 Soll |
| TKT-203 | Planning-Call: Context-Snippet (300 chars) und Body-Summary (100 chars) als zusätzlicher Input | 1h | 🟠 Soll |
| TKT-204 | Smart Body Excerpt: Markdown-Section-Scoring für intermediate Längen (6k–50k) | 4h | 🟡 Kann |

Exit-Kriterien:
- Tabellen mit 50+ Zeilen werden vollständig an das LLM übergeben
- Kein Datenverlust bei Bearbeitung langer Artefakte

---

### Sprint RAG-1 — Verbundene Artefakte + Nachbar-Kontext (1 Woche)

**Ziel:** Das LLM kennt direktive und verwandte Artefakte beim Bearbeiten.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-210 | `assemble_write_prompt`: 2-Hop-Nachbarn mit Body/Context-Snippets und Edge-Typ-Instruktion | 1.5 Tage | 🟠 Soll |
| TKT-211 | Relevanz-Scoring: `score = edge_type_base × distance_decay`, threshold 0.2, max 5 Nachbarn | 0.5 Tag | 🟠 Soll |
| TKT-212 | Edge-Typ-zu-Instruktion-Mapping: requires=constraint, tradeoff=tension, supports=context | 0.5 Tag | 🟠 Soll |
| TKT-213 | Token-Budget für Nachbarn: dynamisch aus 12k-Token-Gesamt-Budget (TKT-227) subtrahiert | 0.5 Tag | 🟠 Soll |
| TKT-214 | Tests: Prompt-Assemblierung mit 2-Hop-Nachbarn, Edge-Instruktionen | 0.5 Tag | 🟠 Soll |

Exit-Kriterien:
- Bei einem Artefakt mit `requires`-Kante auf ein Elternartefakt wird dessen Kontext im Prompt sichtbar
- Keine Prompt-Überschreitung (Token-Budget-Check)

---

### Sprint RAG-Q — Quality Gate & Observability (parallel zu RAG-1, Gate vor RAG-2-Rollout)

**Ziel:** Messbare Qualitätssicherung, Regression-Schutz, Betriebsbereitschaft — bevor RAG-2/3 produktiv breit eingesetzt wird.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-270 | Golden Set: 50–100 reale Queries mit Expected-Chunks annotieren | 2 Tage | 🔴 Muss |
| TKT-271 | Eval-Harness: Recall@k, MRR, Row-Preservation-Rate, Latenz-Quantile | 1.5 Tage | 🔴 Muss |
| TKT-272 | CI Regression-Gate: `tests/test_rag_quality.py`, Recall@5 ≥ 0.80, Row-Preservation ≥ 0.98 | 1 Tag | 🔴 Muss |
| TKT-273 | Hybrid-Search PoC: BM25-Approximation via `pg_trgm` + Reciprocal Rank Fusion | 2 Tage | 🟠 Soll |
| TKT-274 | Source-Binding: Chunk-/Datei-IDs je Prompt-Abschnitt, Frontend-Quellen-Overlay | 1.5 Tage | 🟠 Soll |
| TKT-275 | Embedding-Queue: Idempotenz-Key, Retry-Mechanismus (3×), Dead-Letter-Queue | 1 Tag | 🔴 Muss |
| TKT-276 | Cost-Cap per Tenant: Embedding-Kosten-Tracking + konfigurierbares Soft/Hard-Limit | 1 Tag | 🟠 Soll |
| TKT-277 | Observability: Latenz-Histogramm (P50/P95), Pending-Queue-Länge, Retrieval-Hitrate als Metrics-Endpoint | 1 Tag | 🟠 Soll |

Exit-Kriterien:
- `test_rag_quality.py` läuft in CI durch, Recall@5 ≥ 0.80
- Embedding-Queue hat Dead-Letter + idempotentes Re-Processing
- Embedding-Kosten-Tracking aktiv für alle Tenants
- `/ops/rag-metrics` liefert aktuelle Queue-Länge + Retrieval-Hitrate

---

### Sprint RAG-2 — pgvector + Embedding-Basis (1.5 Wochen)

**Ziel:** Infrastruktur für semantisches Retrieval; initiale Nutzung für lange Context-Felder.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-220 | pgvector Extension aktivieren + Alembic-Migration | 0.5 Tag | 🔴 Muss |
| TKT-221 | Tabelle `artifact_chunk_embeddings` (artifact_id, source_field, chunk_idx, text, vector) anlegen | 0.5 Tag | 🔴 Muss |
| TKT-222 | `embedding_service.py`: `embed_text()`, `chunk_text()`, `embed_artifact()`, `compress_to_summary()` | 1.5 Tage | 🔴 Muss |
| TKT-223 | Trigger: context_md-Änderungen → Re-Embedding async (BackgroundTask) | 1 Tag | 🔴 Muss |
| TKT-224 | Trigger: node.body-Änderungen → Re-Embedding async (analog TKT-223) | 0.5 Tag | 🔴 Muss |
| TKT-225 | 2-Tier-RAG: `retrieve_summary_tier(query, artifact_ids)` + `retrieve_chunks_tier(query, artifact_id, k)` | 1.5 Tage | 🔴 Muss |
| TKT-226 | `assemble_write_prompt`: Tier-1 für Nachbarn-Filterung, Tier-2 für genaue Chunks, Fallback auf Smart-Excerpt wenn pending | 1 Tag | 🔴 Muss |
| TKT-227 | Token-Budget-Guard: 12k-Token-Limit via `tiktoken`, Sub-Budget-Slots per Block, Kürzungs-Reihenfolge | 1 Tag | 🔴 Muss |
| TKT-228 | Spezielles Tabellen-Chunking: atomare Tabellen-Blöcke, sliding Sub-Tabellen bei Überlänge | 1 Tag | 🟠 Soll |
| TKT-229 | Ops-Endpoint: `GET /ops/embedding-status` (embedded/pending/failed je Artifact) | 0.5 Tag | 🟡 Kann |

Exit-Kriterien:
- Ein Artefakt mit 100k-char-Context liefert beim Write-Prompt nur die relevanten 3–5 Chunks
- Embedding-Backfill für alle bestehenden Artefakte läuft ohne Timeout

---

### Sprint RAG-3 — Datei-Upload und -Ingestierung (1.5 Wochen)

**Ziel:** User kann Dateien als Kontext-Quellen zu Artefakten hinzufügen.

Hinweis: `RAG-3-BACKLOG-*` sind Platzhalter für noch nicht vergebene Ticket-IDs.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-230 | Alembic-Migration: `artifact_files` Tabelle | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-01 | `POST /artifacts/{id}/files` — Upload, Speicherung, Metadaten | 1 Tag | 🔴 Muss |
| RAG-3-BACKLOG-02 | `GET /artifacts/{id}/files` — Liste + Vorschau | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-03 | `DELETE /artifacts/{id}/files/{file_id}` — Löschung mit Undo | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-04 | Text-Extraktion Backend: txt/md direkt, pdf (pdfplumber), docx (python-docx) | 1.5 Tage | 🔴 Muss |
| RAG-3-BACKLOG-05 | Text-Extraktion: csv/xlsx → Markdown-Tabellen-Format | 0.5 Tag | 🟠 Soll |
| RAG-3-BACKLOG-06 | Chunk + Embed extrahierter Dateitexte (nutzt TKT-222 Basis) | 0.5 Tag | 🔴 Muss |
| RAG-3-BACKLOG-07 | Prompt-Integration: File-Chunks im RAG-Retrieval gleichrangig mit Context-Chunks | 0.5 Tag | 🔴 Muss |
| TKT-238 | Frontend: Dateien-Tab in Artefakt-Overlay (Drag & Drop, Liste, Status) | 1.5 Tage | 🔴 Muss |
| RAG-3-BACKLOG-08 | Frontend: Quellen-Transparenz — Datei-Chunks im transparenz-Block wie Suchresultate | 0.5 Tag | 🟠 Soll |
| RAG-3-BACKLOG-09 | Datei-Größe-Limit + MIME-Allowlist (configurable via tenant settings) | 0.5 Tag | 🟠 Soll |
| TKT-241 | Tests: Upload/Extraktion/Retrieval End-to-End | 1 Tag | 🔴 Muss |

Exit-Kriterien:
- User lädt ein PDF hoch, sein Inhalt taucht im nächsten Write-Prompt auf
- Datei-Löschung funktioniert mit Undo
- MIME-Typ-Validation schlägt bei unerlaubten Typen fehl

---

### Sprint RAG-4 — Auto-Split + Split-Signaling (1.5 Wochen)

**Ziel:** Lange Artefakte können strukturiert aufgeteilt werden; Dreifach-Signal für den User.

Hinweis: `RAG-4-BACKLOG-*` sind Platzhalter für noch nicht vergebene Ticket-IDs.

| Ticket | Titel | Aufwand | Priorität |
|---|---|---|---|
| TKT-250 | `POST /artifacts/{id}/suggest-split` — LLM schlägt Sections vor | 1 Tag | 🟡 Kann |
| RAG-4-BACKLOG-01 | Frontend: Split-Preview-Dialog (Section-Liste, Confirm/Ablehnen) | 1 Tag | 🟡 Kann |
| RAG-4-BACKLOG-02 | Split-Apply: nutzt bestehende `SplitApplyRequest`-Infrastruktur | 0.5 Tag | 🟡 Kann |
| RAG-4-BACKLOG-03 | Schwellwert-Konfiguration: `auto_split_threshold_chars` per Tenant, default 8000 | 0.5 Tag | 🟡 Kann |
| RAG-4-BACKLOG-04 | Signal-1: Info-Banner im Body-Tab wenn Body > Schwellwert | 0.5 Tag | 🟡 Kann |
| RAG-4-BACKLOG-05 | Signal-2: Chat-Assistent schlägt Split bei nächster Write-Interaktion vor (im Write-Pfad prüfen) | 0.5 Tag | 🟡 Kann |
| TKT-256 | Signal-3: Per-Nutzer/Tenant-Konfiguration Threshold + Signal-Präferenz | 0.5 Tag | 🟡 Kann |
| TKT-260 | Merge-Patch-Schema: LLM gibt `patches[]` statt vollen Body zurück | 2 Tage | 🔵 Vision |
| RAG-4-BACKLOG-06 | Deterministischer Patch-Apply: `apply_markdown_patches(body, patches)` | 1.5 Tage | 🔵 Vision |
| TKT-262 | Fallback: wenn Patch-Apply fehlschlägt → Full-Replace mit Warnung | 0.5 Tag | 🔵 Vision |

Exit-Kriterien (Basis):
- User kann bei Artefakt > 8k chars Split vorschlagen lassen
- Split erzeugt Kind-Knoten mit `child_of`-Edges

Exit-Kriterien (Vision):
- LLM-Edits von Tabellen mit 100 Zeilen ändern nur die betroffenen Zeilen
- Undo funktioniert auf Patch-Ebene

---

## 7. Abhängigkeiten und Sequenz

```
RAG-0 (Fixes)
    ├──► RAG-1 (Nachbar-Kontext)
    └──► RAG-Q (Quality Gate + Observability)   ← parallel zu RAG-1, Gate vor RAG-2
              ↓ (alle RAG-Q Exit-Kriterien erfüllt)
          RAG-2 (pgvector + Embedding-Basis)
              ↓
          RAG-3 (Datei-Upload)     RAG-4 (Auto-Split) [optional]
```

RAG-0 und RAG-1 haben keine DB-Schema-Abhängigkeiten.  
RAG-Q läuft **parallel** zu RAG-1; seine Exit-Kriterien (CI-Gate grün, Embedding-Queue produktionsbereit) sind hartes **Go/No-Go-Gate** vor RAG-2-Rollout.  
RAG-2 ist Voraussetzung für RAG-3 (Datei-Embeddings nutzen dieselbe Infrastruktur).  
RAG-4 ist unabhängig von RAG-2/3 (basiert auf bestehender Split-API).

---

## 7.4 Ticket-Mapping (Update 7. März 2026)

| Cluster | Tickets | Zweck |
|---|---|---|
| Split Intelligence Gap Closure | TKT-321, TKT-322, TKT-323, TKT-324, TKT-325, TKT-326, TKT-327, TKT-328 | Mehrstufiges Splitten, tenantfähige Defaults, semantische Split-Qualität, Explainability, Presets und Operability. |
| Graph Optimization Loop | TKT-329, TKT-330, TKT-331, TKT-332, TKT-333, TKT-334 | Vorhandener v1-Unterbau für Optimize-Run mit Context-/Text-Balancing, Edge-Optimierung, Preview-/Plan-Lifecycle und Undo-Trace; echter breiter Struktur-Apply und vereinheitlichte Review-UX folgen in späteren Inkrementen. |

Zum aktuellen Funktionsstand dieses Loops gilt:

1. Vorhanden sind bereits `context_balance`, `text_balance` und `edge_optimize` als Optimize-Stages.
2. Der Plan-Lifecycle ist für v1 nutzbar, aber an einen in-memory Store und damit an die laufende Session gebunden.
3. Split- und Merge-Preview existieren separat, gehören aber noch nicht zu einem einheitlichen Review-/Apply-Envelope.
4. Der breite echt mutierende Apply-Pfad für Bestandsgraph-Refactoring ist noch nicht vollständig umgesetzt; realistisch ist v1 zuerst für Content-/Context-Rebalancing und lokale Stabilität.

---

## 8. Risiken

| Risiko | Wahrscheinlichkeit | Impact | Mitigation |
|---|---|---|---|
| pgvector-Migration auf Produktionsdaten | mittel | hoch | Migration in Wartungsfenster, Backfill als separater Job mit Rate-Limit |
| Embedding-API-Kosten bei großem Datenbestand | mittel | mittel | Lazy-Embedding (nur bei Zugriff), Batch-Kosten-Schätzung vorab |
| Dateiextraktion: unsaubere PDFs (Scans, Tabellen-PDFs) | hoch | mittel | Fallback auf OCR-Warnung; extraction_status=failed kommunizieren |
| LLM-Patch-Schema: Halluzinationen bei Patch-Generierung | hoch | mittel | Deterministic Apply + Validierung; Fallback Full-Replace |
| Datei-Storage: Volumen-Wachstum bei vielen Uploads | mittel | mittel | Quota per Tenant + Warnung ab 80% |
| Embedding-Queue: Rückstau bei vielen gleichzeitigen Änderungen | mittel | mittel | Dead-Letter + Idempotenz-Key (TKT-275); Rate-Limit pro Tenant |
| Hybrid-Search: `pg_trgm` skaliert schlecht bei > 100k Chunks | mittel | mittel | Indexgröße monitoren; Fallback auf Vector-only; Tantivy-Sidecar für Phase 2 |
| Keine Retrieval-Metriken vor Rollout → blinde Qualitätsannahmen | hoch | hoch | RAG-Q Sprint zwingend vor RAG-2-Rollout (TKT-270–272) — CI-Gate als Schutz |

---

## Anhang: Messbare Erfolgskriterien (KPIs)

| KPI | Ist (geschätzt) | Ziel nach RAG-0 | Ziel nach RAG-2/3 |
|---|---|---|---|
| Tabellenzeilen-Erhalt bei Edit (20-Zeilen-Tabelle) | ~60% | >98% | >99% |
| Antwortqualität bei langen Contexts (user-rated) | unbekannt | n/a | >80% positiv |
| Ø Prompt-Tokens pro Write-Request | ~800 | ~1200 (mehr Body) | ~2000 (RAG-Budget) |
| Time-to-First-Response | ~4s | ~4.5s | ~5s (RAG-Overhead akzeptabel) |
| Dateien pro Artefakt (Nutzung nach 4 Wochen) | n/a | n/a | >30% aktiv genutzt |
| Recall@5 (Retrieval Golden Set) | n/a (nicht gemessen) | n/a | ≥ 0.80 nach RAG-2 |
| MRR (Mean Reciprocal Rank, Golden Set) | n/a | n/a | ≥ 0.70 nach RAG-2 |
| Embedding-Pending-Queue-Länge (P99, 5-Min-Fenster) | n/a | < 50 Items | < 10 Items |
| Retrieval-Hitrate (Chunks tatsächlich genutzt / abgerufen) | n/a | n/a | > 60% nach RAG-3 |
