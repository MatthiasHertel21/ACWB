# aiboard — Konzept: Knowledge Graph & Wissensinfrastruktur

> Zusammengeführt aus:
> - `konzept-semanticnetwork.md` (Stand 9. März 2026)
> - `konzept-add-knowledge-fabric.md` (Stand 15. März 2026)
> - `konzept-rag.md` (Stand 9. März 2026)
> - `konzept-knowledge-iftt.md` (Stand 8. März 2026)

---

## Teil A — Semantisches Netz & Edge-Typen

**Status:** teilumgesetzt — TKT-304/305 done, TKT-306/307 geplant  
**Zugehörige TKTs:** TKT-304 (done: Edge-Typ-Vervollständigung), TKT-305 (done: Ontologie-Validation), TKT-306 (planned: GraphRAG Cluster Summaries), TKT-307 (planned: Inferenzregeln)

### A.1 Einordnung

Der Graph in aiboard ist **kein reiner Visualisierungsgraph**. Er ist ein **partiell formales semantisches Netz**: Knoten sind typisierte Wissensbausteine (Artefakte), Kanten tragen benannte Relationen. Diese Relationen haben Bedeutung — sie steuern, wie der persönliche Experte Inhalte liest, bewertet und verknüpft.

Das unterscheidet aiboard von einfachen Mind-Map-Tools: Die Kanten sind nicht dekorativ, sie sind **maschinell interpretierbar** (Scoring, Traversal, Prompt-Instruktion, Inferenz).

**Bezug zur Architektur (vgl. `konzept.md` §6):**
```
Tenant → Variant → Workspace → Graph → Nodes/Edges → Artefakte
```
Ein Graph ist technisch universell; seine **Semantik** kommt aus dem Domainpack (`types.yaml`), das festlegt, welche Kanten-Typen zwischen welchen Artefakt-Typen erlaubt sind.

### A.2 Implementierte Edge-Typen (in `prompt_assembler.py` gescored)

| Edge-Typ | Score | Richtung | Bedeutung |
|----------|-------|----------|-----------|
| `depends_on` | 0.9 | gerichtet | A setzt B voraus — B muss existieren und konsistent sein, damit A gilt |
| `contradicts` | 0.9 | symmetrisch | A und B können nicht gleichzeitig wahr sein — Konflikt muss aufgelöst werden |
| `supports` | 0.7 | gerichtet | B liefert Evidenz/Argument für A |
| `references` | 0.5 | gerichtet | A nennt B als Quelle oder Verweis (schwache inhaltliche Kopplung) |
| `requires` | 0.9 | gerichtet | wie `depends_on`, aber strikter: A ist ohne B nicht lauffähig/gültig |
| `constrains` | 0.8 | gerichtet | B schränkt den Handlungsraum von A ein |
| `parent` | 0.9 | gerichtet | B ist Oberthema / Scope von A (hierarchisch) |

**Orphaned Typen** (im Graph setzbar, aber ohne Score/Instruktion → Fallback 0.3):
`alternative_to`, `tradeoff_with`, `satisfies`, `violates`, `influences`, `creates`, `belongs_to`, `cites`, `derived_from`, `compares_to`, `appears_in`, `defines`

### A.3 Edge-Type Contract (v0.3)

Jeder Edge-Typ wird durch ein formales **Contract-Objekt** beschrieben — einzige Quelle der Wahrheit für Scoring, Rendering, Traversal und Validierung:

```python
EDGE_TYPE_CONTRACTS: dict[str, EdgeTypeContract] = {
    "depends_on": EdgeTypeContract(
        directiveness="strong",
        directionality="directed",
        transitive=True,
        mutual_exclusive_with=[],
        default_weight=0.9,
        base_score=0.9,
        prompt_label_forward="A hängt ab von B",
        prompt_label_inverse="B wird benötigt von A",
    ),
    "contradicts": EdgeTypeContract(
        directiveness="strong",
        directionality="symmetric",
        transitive=False,
        mutual_exclusive_with=["supports"],
        default_weight=0.9,
        base_score=0.9,
        prompt_label_forward="A widerspricht B",
        prompt_label_inverse="A widerspricht B",
    ),
    "tradeoff_with": EdgeTypeContract(
        directiveness="moderate",
        directionality="symmetric",
        transitive=False,
        mutual_exclusive_with=[],
        default_weight=0.7,
        base_score=0.7,
        prompt_label_forward="A steht im Tradeoff mit B",
        prompt_label_inverse="A steht im Tradeoff mit B",
    ),
    # ... alle Phase-A-Typen analog
}
```

| Feld | Bedeutung |
|------|----------|
| `directiveness` | Wie stark bindet die Kante den Experten in seiner Antwort? |
| `directionality` | Symmetrisch oder gerichtet? `inverse_available` → separate Umkehrkante |
| `transitive` | Wird beim 2-Hop-Traversal transitiv propagiert? |
| `mutual_exclusive_with` | Kanten-Typen, die zwischen denselben Artefakten nicht gleichzeitig erlaubt sind |
| `default_weight` | Wird gesetzt, wenn der Nutzer kein explizites Gewicht angibt |
| `prompt_label_forward` | Renderingtext im Prompt (Richtung A→B) |
| `prompt_label_inverse` | Renderingtext im Prompt (Richtung B→A) |

Domainpacks können `EDGE_TYPE_CONTRACTS` erweitern oder einzelne Felder überschreiben.

### A.4 Priorisierung der Edge-Typ-Ergänzung (für TKT-308)

| Phase | Edge-Typen | Begründung |
|-------|-----------|------------|
| **A** | `depends_on`, `requires`, `supports`, `contradicts`, `constrains` | Kern für Planung & Konsistenz |
| **A** | `references`, `cites`, `derived_from` | Evidenz & Quellen |
| **A** | `tradeoff_with` | Entscheidungskontext für Optionenvergleich |
| **B** | `parent`, `belongs_to`, `appears_in` | Hierarchie |
| **C** | `alternative_to`, `satisfies`, `violates` | Inventions-/Constraints-Kontext |
| **D** | `influences`, `creates`, `compares_to` | Schwächerer direkter Impact |

### A.5 Konfidenz und Scoring

**Separation: `neighbor_score` vs. `neighbor_confidence` (v0.3)**

| Wert | Formel | Verwendung |
|------|--------|-----------|
| `neighbor_score` | `edge_type_base_score × distance_decay` | Ranking — welche Nachbarn werden in den Prompt aufgenommen? |
| `neighbor_confidence` | `artifact.confidence × edge.weight` | Prompt-Caveat — wie sicher ist die Information? |

```python
# Einzel-Kante:
neighbor_confidence = artifact.confidence * edge.weight

# Mehrere eingehende Kanten auf dasselbe Zielartefakt:
neighbor_confidence = (
    sum(artifact.confidence * w for w in weights) / sum(weights)
)
```

### A.6 GraphRAG — Community Summaries für Cluster

**Referenz:** Edge et al., Microsoft Research, 2024

**Prinzip:** Statt den Graphen zur Laufzeit zu traversieren, werden **Cluster stark verknüpfter Artefakte** vorab erkannt und mit einer Zusammenfassung versehen.

```
Schreib-Zeit:
  1. embed_artifact() → Tier-1 Summary + Chunks (existiert bereits)
  2. [NEU] detect_neighborhood_cluster(artifact_id)
  3. [NEU] compress_cluster_to_summary(cluster_ids) → ~600-Zeichen-Cluster-Summary
           → chunk_type="cluster_summary" in artifact_chunk_embeddings

Abfrage-Zeit:
  statt: _collect_neighbor_artifacts() → rohe Artefakt-Inhalte (bis 8k Zeichen)
  neu:   retrieve_summary_tier(query, neighbor_cluster_id) → Cluster-Summary (~600 Zeichen)
```

**Effizienzgewinn**: Neighbor-Block im Prompt schrumpft von bis zu 8.000 auf ~600–1.200 Zeichen.

**2-Stage Retrieval (v0.3):**
```
Stage 1 — Topology-first:
  alle Cluster, bei denen focal_artifact_id in member_artifact_ids → sofort included
  (deterministisch, kein Embedding-Lookup)

Stage 2 — Query-ranked:
  retrieve_summary_tier(query, candidate_cluster_ids) → Top-N nach Embedding-Score
```

**Cluster-Objekt** (`chunk_type="cluster_summary"`):
```json
{
    "cluster_id": "cl_7f3a",
    "center_artifact_id": 42,
    "member_artifact_ids": [42, 17, 33, 91],
    "cluster_hash": "sha256:abcd1234...",
    "text": "<600-Zeichen Summary>",
    "stale": false,
    "generated_at": "2026-03-05T10:00:00Z"
}
```

**Cluster-Threshold:** min. 4 Artefakte, sonst Fallback auf rohe Neighbor-Inhalte.

**Invalidierung** (asynchron via `rag_queue`) nur bei signifikanten Änderungen:
- `confidence`-Änderung > 10 Punkte
- Textlänge-Änderung > 20 %
- Edge-Typ- oder Weight-Änderung an einer Cluster-Kante

### A.7 Ontologie-Härtung

**`allowed_edges` optional in `types.yaml`:**
```yaml
artifact_types:
  - id: hypothesis
    allowed_edges:
      outgoing: [supports, contradicts, derived_from, references]
      incoming: [supports, contradicts, requires, derived_from]
```

Fehlt `allowed_edges`, sind alle Typen erlaubt (Backward-Kompatibilität).

**Validierungszeitpunkt:** nicht Ablehnung beim Speichern, sondern Warn-Signal: `edge.validation_status = "ontology_mismatch"`, im Canvas als gelbes Kantenhighlight.

**Degradation Rules bei `ontology_mismatch`:**

| Stufe | Bedingung | Effekt |
|-------|-----------|--------|
| Soft | `ontology_mismatch` | `neighbor_score × 0.6` + Prompt-Caveat |
| Hard (Phase B) | `mutual_exclusive_with`-Verletzung | Kante abgelehnt (HTTP 422) |

### A.8 Inferenzregeln (Phase D, TKT-307, geplant)

| Situation | Mögliche Inferenz |
|-----------|-------------------|
| A `contradicts` B, B `supports` C | A steht in Spannung zu C |
| A `depends_on` B, B `depends_on` C | A `depends_on` C (transitiv) |
| A `contradicts` B UND A `supports` B | Inkonsistenz → `edge.flags = ["contradicts_supports_conflict"]` |
| ≥3 Artefakte `support` dasselbe Ziel | `consensus_boost = true` in `metadata_json` |

### A.9 Phasenplan

| Phase | Scope | Sprint | Ticket |
|-------|-------|--------|--------|
| A — Edge-Typ-Vervollständigung | Alle erwähnten Typen in `_EDGE_TYPE_BASE_SCORE`; `weight`-Feld lesen | 3.8 | TKT-308 |
| B — Ontologie-Validation + Transitivität | `allowed_edges`, `validation_status`, `depends_on`/`requires`-Transitivität | 3.9 | TKT-309 |
| C — Cluster Summaries | `detect_neighborhood_cluster()`, `cluster_summary`-Chunks, Retrieval-Erweiterung | 4.0 | TKT-306 |
| D — Inferenzregeln | Widerspruchspropagation, Inkonsistenz-Flag, Konsenssignal | Phase 4 | TKT-307 |

---

## Teil B — Knowledge Fabric

**Status:** Zielbild / Anschlusskonzept (Stand 15. März 2026)

### B.1 Ziel

Die **Knowledge Fabric** ist die gemeinsame fachliche Schicht, über die AIBoard unterschiedliche Wissensarten einheitlich adressiert, priorisiert, erklärt und in Artifact Actions wirksam macht.

> Die Knowledge Fabric ist die einheitliche Wirk- und Zugriffsschicht für alle relevanten Wissensquellen des Systems.

Sie ersetzt nicht die einzelnen Speicherformen. Sie ordnet sie in ein gemeinsames Nutzungsmodell ein.

### B.2 Problemstellung

Das bestehende System verfügt bereits über starke Wissenspfade, aber diese Wissensarten existieren **weitgehend nebeneinander, nicht als gemeinsame Wissensschicht**:

- Einige Wissensarten sind stark promptnah, andere nur indirekt wirksam.
- Provenienz und Vertrauensgrad sind nicht über alle Pfade gleich lesbar.
- Retrieval- und Priorisierungslogik unterscheidet sich implizit je Wissensart.
- Ein Execution Run kann nicht immer klar ausdrücken, welche Wissensarten tatsächlich wie wirksam waren.

### B.3 Die sieben Wissensarten

| # | Wissensart | Quellen |
|---|-----------|---------|
| 1 | **Artifact Knowledge** | Body, Kontext, Relationen, Nachbarartefakte |
| 2 | **File Knowledge** | Artefaktdateien, OCR-Inhalte, Chunk-Embeddings, Tabellenextrakte |
| 3 | **Research Knowledge** | Research Datasets, Refresh-Historien, Evidence-Listen |
| 4 | **Connector Knowledge** | Drive, Gmail, Sheets, SharePoint, Kalender, weitere Connectoren |
| 5 | **Feedback & Training Knowledge** | Feedback-Objekte, Knowledge Items, IFTT-Regeln, Korrekturmuster |
| 6 | **Domain Knowledge** | Domainpacks, Glossare, Guidelines, Policies, Qualitätskriterien |
| 7 | **Expert Knowledge** | Expertenprofile, Rollen, Capability-Signale, delegierte Expertise |

### B.4 Die vier Kernaufgaben

| Aufgabe | Beschreibung |
|---------|-------------|
| **Find** | Relevantes Wissen für eine konkrete Artifact Action finden |
| **Weigh** | Wissen nach Relevanz, Vertrauensgrad, Frische, Domänenregeln und Freigabestatus gewichten |
| **Explain** | Sichtbar machen, warum eine Wissensquelle genutzt, priorisiert oder verworfen wurde |
| **Reuse** | Wissen als wiederverwendbare Arbeitsgrundlage für Folgeaktionen halten |

### B.5 Die sechs Fabric-Dimensionen

Alle Wissensquellen werden entlang derselben sechs Dimensionen beschrieben:

| Dimension | Beschreibung | Beispiele |
|-----------|-------------|---------|
| **Scope** | Für wen/wo gilt die Quelle? | artefakt-lokal, workspace-weit, tenant-weit, nutzerspezifisch |
| **Trust** | Wie belastbar ist die Quelle? | user-maintained, AI-generated, reviewed, approved, policy-mandatory |
| **Freshness** | Wie zeitkritisch ist die Quelle? | Besonders relevant für Research, Connector-Snapshots, operative Kennzahlen |
| **Relevance** | Wie stark passt die Quelle zur Action? | Action-Typ, Artefakttyp, Domainpack-Regeln, lokale Beziehungen |
| **Provenance** | Woher kommt die Quelle, wie überprüfbar? | Artefakt-ID, Datei-/Chunk-Ref, Connector-Snapshot, Expert-Delegation |
| **Use Mode** | Wie darf die Quelle wirken? | nur informieren, priorisieren, verpflichtend, als Evidenz zitieren |

### B.6 Leitprinzip: Fabric vor Prompt

> Erst die Fabric bestimmt die wirksame Wissensauswahl. Dann der Prompt die sprachliche Verarbeitung.

Der PromptAssembler wird von einer reinen Sammelstelle zur nachgelagerten Ausgabeschicht der Wissenslogik.

### B.7 Priorisierungsprinzip

1. **Normative und policy-relevante Quellen zuerst** (Guidelines, Domainpack-Regeln)
2. **Freigegebenes Fachwissen vor unsicherem Material** (approved Artefakte, verifizierte Evidence)
3. **Lokal relevanter Kontext vor entferntem Globalwissen** (Zielartefakt, Nachbarn)
4. **Frisches, action-relevantes Wissen vor historischem Hintergrundwissen**
5. **Feedback- und Regelwissen als stil-/qualitätssteuernde Schicht**

### B.8 Verhältnis zu RAG, Domainpacks und Execution Runs

**RAG ist ein Retrieval-Werkzeug innerhalb der Fabric, nicht die Fabric selbst.** RAG löst semantische Chunk-Auswahl und lange Inhalte gut; die Fabric muss zusätzlich Domainpack-Policies, Approved-vs-Unapproved-Wirkung, Feedback- und Regelwissen und Provenienz konsistent halten.

**Domainpacks** bleiben der fachliche Steuerungspunkt der Fabric — sie legen fest, welche Wissensarten für einen Artefakttyp besonders wichtig sind, welche Quellen verpflichtend oder nachrangig sind.

**Execution Runs** sollen künftig nicht nur zeigen, welche Inputs technisch genutzt wurden, sondern wie die Fabric diese Inputs gewichtet hat (welche Wissensarten ausgewählt/verworfen, welche verpflichtend, welche Konflikte bestanden).

### B.9 Wissensverdichtung und Kanonisierung

> Die Fabric soll rohes Wissen langfristig in kuratiertere, referenzierbare Wissensobjekte überführen können.

Beispiele:
- Ask-Me-Kontext → verdichteter Briefing-Stand
- viele Findings → kuratierte Missing-Requirements-Sicht
- Research-Refreshes → freigegebener aktualisierter Datensatz
- Feedback-Muster → bestätigte Regel oder Guideline

### B.10 Offene Folgefragen

1. Wie sieht ein gemeinsames Retrieval-Interface für alle Wissensarten aus?
2. Wie werden Scope, Trust, Freshness und Use Mode technisch konsistent repräsentiert?
3. Welche Wissensarten müssen zwingend chunk- und embeddingfähig sein, welche nicht?
4. Wie werden Fabric-Entscheidungen in Runs, Review, Why und Trace sichtbar?

---

## Teil C — RAG & Long-Context-Strategie

**Status:** weitgehend umgesetzt — RAG-0 bis RAG-4 done (Stand 9. März 2026)  
**Zugehörige TKTs:** TKT-200–204 (RAG-0), TKT-210–229 (RAG-1/2), TKT-241 (RAG-3), TKT-250/256 (RAG-4), TKT-271–277 (RAG-Q), TKT-321–334 (Split Intelligence + Optimization Loop)

### C.1 Komponentenüberblick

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
    ├─► [C] Target Resolution      (artifact-resolver)
    │
    └─► [D] Prompt Assembly
              ├── CONSTRAINTS:        Parent-Titel aus Edge-Walk, 3 Ebenen
              ├── TARGET ARTIFACT:    Typ + Titel
              ├── CURRENT BODY:       node.body[:400]  ← Bug B1
              ├── BRIEFING/CONTEXT:   context_md[:2000]
              ├── RECENT CONTEXT:     top-5 relevant + last-5, je [:200]
              └── USER REQUEST:       user_message
              ↓
          [E] generate_artifact_edit() → {title, body, context, type, confidence}
              ↓
          [F] Persistence + Undo/Trace
```

### C.2 Identifizierte Bugs (vor Optimierungen)

| ID | Schwere | Datei | Problem |
|----|---------|-------|---------|
| **B1** | 🔴 kritisch | `prompt_assembler.py` L199 | `body[:400]` — Tabellen werden abgeschnitten, LLM halluziniert Rest |
| **B2** | 🟠 mittel | `prompt_assembler.py` L272 | Answer-Prompt `body[:300]` — Antworten mit unvollständigem Kontext |
| **B3** | 🟠 mittel | — | Suchergebnisse ohne semantische Trennung — LLM verwechselt Such- vs. Artefakt-Inhalt |
| **B4** | 🟠 mittel | `planning_service.py` | Planning-Call ohne Context/Body → schlechte Suchentscheidung |
| **B5** | 🟠 mittel | `llm.py` L195 | `generate_artifact_edit` System-Prompt enthält noch "no markdown" |

### C.3 Strategie für lange Inhalte (>6.000 Zeichen)

**Empfohlene Kombination drei komplementärer Ansätze:**

**Ansatz A — Semantisches Chunking + RAG-Auswahl** (für lange Bodys/Contexts)

2-Tier-RAG-Architektur:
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
```

- Embedding-Modell: `openai/text-embedding-3-small` (1536 dim, de/en ok)
- Chunk-Größe: 512 Tokens (~3000 chars), 20% Overlap
- Embeddings: async via FastAPI `BackgroundTask`
- Staleness-Handling: wenn `embedding_status='pending'` → Fallback auf Ansatz C

**Hybrid Search (BM25 + Vektor + MMR):**
```python
def retrieve_hybrid(query: str, artifact_id: int, top_k: int = 5) -> list[Chunk]:
    bm25_hits  = bm25_rank(query, chunks_for(artifact_id), n=20)
    vec_hits   = cosine_sim(embed(query), chunks_for(artifact_id), n=20)
    merged     = reciprocal_rank_fusion(bm25_hits, vec_hits)
    return mmr_rerank(merged, embed(query), top_k=top_k, lambda_=0.6)
```

**Ansatz B — Auto-Split in Unterartefakte** (für sehr lange Bodys)

- Trigger: Dreifach-Signal — Banner im Body-Tab + Chat-Vorschlag + konfigurierbar
- Schwellwert: Default 8k chars, Tenant-Override (`auto_split_threshold_chars`)
- Split erzeugt `child_of`-Edges + `references`-Edges zwischen Sections

**Ansatz C — Smart Excerpt** (kurzfristig, kein DB-Schema-Change)

```python
def _smart_body_excerpt(body: str, user_message: str, max_chars: int = 6000) -> str:
    if len(body) <= max_chars:
        return body
    sections = _split_markdown_sections(body)
    scored = sorted(sections, key=lambda s: _keyword_score(s, user_message), reverse=True)
    result = _assemble_within_budget(scored, max_chars)
    return result + f"\n\n[Body gekürzt — {len(body)} Zeichen total, {len(result)} angezeigt]"
```

**Empfohlene Kombination:**
```
body / context_md
    ├─ len ≤ 6000:   direkt in Prompt
    ├─ 6000–50000:   Ansatz C (Smart Excerpt) + Ansatz A nach RAG-2-Migration
    └─ > 50000:      Pflicht-RAG Tier-1+2 + Split-Signal
```

### C.4 Token-Budget-Guard (12.000 Tokens)

| Prompt-Block | Token-Budget |
|---|---|
| System-Prompt | ≤ 400 |
| CONSTRAINTS (Parent-Walk) | ≤ 800 |
| RELATED ARTIFACTS (Nachbarn) | ≤ 2.000 |
| BRIEFING/CONTEXT | ≤ 2.500 |
| ATTACHED FILES | ≤ 2.000 |
| CURRENT BODY | ≤ 1.500 |
| SEARCH RESULTS | ≤ 1.000 |
| CHAT HISTORY | ≤ 600 |
| USER REQUEST | ≤ 200 |
| Response-Headroom | ~1.000 |

Kürzungs-Reihenfolge bei Überschreitung: Nachbarn → Body → Context → Chat-History.

### C.5 Dateien als Kontext-Quelle (RAG-3)

**Datenmodell:**
```sql
CREATE TABLE artifact_files (
    id               SERIAL PRIMARY KEY,
    artifact_id      INTEGER NOT NULL REFERENCES artifacts(id) ON DELETE CASCADE,
    tenant_id        INTEGER NOT NULL,
    filename         TEXT NOT NULL,
    mime_type        TEXT NOT NULL,
    size_bytes       INTEGER NOT NULL,
    storage_key      TEXT NOT NULL,
    extracted_text   TEXT,
    extraction_status TEXT DEFAULT 'pending',  -- pending | done | failed
    created_at       TIMESTAMPTZ DEFAULT now(),
    created_by       INTEGER REFERENCES users(id)
);
```

**Ingestierungs-Pipeline:**
```
Upload → POST /artifacts/{id}/files
    → Speicherung (lokales Volume / S3)
    → Background-Task: extract_text()
        ├─ .txt / .md → direkter Text
        ├─ .pdf → pdfplumber / pymupdf
        ├─ .docx → python-docx
        ├─ .csv → pandas → Markdown-Tabelle
        └─ .xlsx → openpyxl → Markdown-Tabelle
    → chunk_and_embed(extracted_text, source='file')
```

Dateigröße-Limit: 20 MB default, 100 MB superadmin, Tenant-Override via `settings_json.file_max_bytes`.

### C.6 Optimierungsvorschläge (Prioritäten)

| ID | Prio | Aufwand | Maßnahme |
|----|------|---------|----------|
| O1 | 🔴 | 30 Min. | `body[:400]` → `[:6000]`; Answer `body[:300]` → `[:2000]` |
| O2 | 🟠 | 1h | Suchergebnisse als markierte Sektion mit Datum-Label |
| O3 | 🟠 | 1h | Planning-Call: erste 300 chars `context_md` als zusätzlichen Input |
| O4 | 🟠 | 1–2T | 2-Hop-Nachbarn mit Edge-Typ-Instruktion im Write-Prompt |
| O5 | 🟠 | 15 Min. | `generate_artifact_edit` System-Prompt: „no markdown" → GFM-Instruktion |
| O6 | 🔵 | 3–5T | Merge-Strategie: LLM gibt `patches[]` statt vollen Body zurück |
| O7 | 🟢 | 0.5T | Kontext-Tiering: LLM klassifiziert ob Briefing relevant |
| O8 | 🟠 | 1–2T | Verpflichtende Quellenbindung im Output (TKT-274) |
| O9 | 🟠 | 1W | Retrieval-Evaluation vor Rollout — Golden Set + CI-Gate |

### C.7 Implementierungsplan (Sprints)

**RAG-0 — Schnelle Fixes** (0.5 Woche): TKT-200–204 — Body-Limits, Suchtrennnung, Smart Excerpt

**RAG-1 — Verbundene Artefakte** (1 Woche): TKT-210–214 — 2-Hop-Nachbarn mit Edge-Instruktion, Token-Budget

**RAG-Q — Quality Gate** (parallel zu RAG-1, Gate vor RAG-2):
- TKT-270: Golden Set (50–100 reale Queries)
- TKT-271: Eval-Harness (Recall@k, MRR, Row-Preservation)
- TKT-272: CI-Gate (Recall@5 ≥ 0.80, Row-Preservation ≥ 0.98)
- TKT-273: Hybrid-Search PoC (pg_trgm + RRF)
- TKT-274: Source-Binding mit Chunk-IDs
- TKT-275/276/277: Embedding-Queue, Cost-Cap, Observability

**RAG-2 — pgvector + Embedding-Basis** (1.5 Wochen): TKT-220–229 — pgvector, `artifact_chunk_embeddings`, 2-Tier-RAG, Token-Budget-Guard

**RAG-3 — Datei-Upload** (1.5 Wochen): TKT-230, TKT-238, TKT-241 — `artifact_files`, Ingestierung, Frontend Dateien-Tab

**RAG-4 — Auto-Split** (1.5 Wochen): TKT-250, TKT-256 — Split-API, Dreifach-Signal, Merge-Patch-Schema

**Abhängigkeitssequenz:**
```
RAG-0 → RAG-1 → RAG-Q (Gate) → RAG-2 → RAG-3
                                         RAG-4 (unabhängig von RAG-2/3)
```

### C.8 KPIs

| KPI | Ziel nach RAG-0 | Ziel nach RAG-2/3 |
|---|---|---|
| Tabellenzeilen-Erhalt bei Edit | >98% | >99% |
| Recall@5 (Retrieval Golden Set) | n/a | ≥ 0.80 |
| MRR (Mean Reciprocal Rank) | n/a | ≥ 0.70 |
| Embedding-Pending-Queue-Länge (P99) | < 50 Items | < 10 Items |
| Retrieval-Hitrate (genutzt/abgerufen) | n/a | > 60% |

---

## Teil D — Knowledge Rulebase (IFTT)

**Status:** geplant — SPRINT-4.5  
**Zugehörige TKTs:** TKT-366–371 (planned/done)

### D.1 Zielbild

Der Personal Expert lernt aus Nutzerverhalten (Chat, Feedback, Korrekturen) und bildet daraus explizite, nachvollziehbare Regeln im IFTT-Format:

```
IF  Kontextbedingung erfüllt
THEN bevorzugte Ausführung/Formatierung/Prüfung anwenden
```

Geschlossener Lernkreislauf:
```
Nutzungssignal → Regelkandidat → Bestätigung → Runtime-Nutzung → Wirkungsmessung → (optional) Sharing
```

**Hauptprinzipien:**
1. IFTT-Regelbasis als explizites Wissen statt impliziter Personalisierung
2. Dreistufige Reife je Regel: `observed_candidate` → `user_confirmed` → `contributed`
3. Explizite Nutzerkontrolle — kein Upstream-Sharing ohne Bestätigung
4. Governance-first: Compliance-/Mandatory-Regeln sind nicht übersteuerbar
5. Messbare Wirksamkeit: jede Regel hat Erfolgssignale und ist rollbackfähig

### D.2 Regelmodell (IFTT DSL v1)

```yaml
id: kr_01HV...
scope: user            # user | tenant | domain
state: observed_candidate # observed_candidate | user_confirmed | contributed | retired
priority: 50
source:
  origin: behavior     # behavior | explicit_training
  signals:
    - type: feedback_apply
      ref_id: 12345
      weight: 0.8
  evidence_count: 23
  confidence: 0.84

if:
  artifact_type: executive_summary
  intent_class: revise_artifact
  section_title_equals: Risiken
  user_profile_mode: conservative
  min_occurrences_30d: 8

then:
  action: rename_section
  params:
    from: Risiken
    to: Risiken & Annahmen

constraints:
  cannot_override:
    - compliance_mandatory
    - policy_locked

metrics:
  trigger_count: 0
  applied_count: 0
  accepted_count: 0
  rollback_count: 0
  last_triggered_at: null
```

**Zustandsautomat:**
- `observed_candidate`: automatisch erkannt, nicht aktiv in kritischer Runtime
- `user_confirmed`: aktiv für Nutzer-Level-Runtime
- `contributed`: als Package angeboten (Review ausstehend/akzeptiert/abgelehnt)
- `retired`: deaktiviert (Drift, Fehlwirkung, Nutzerentscheid)

### D.3 Signalquellen

- Chat-Verläufe (Intent, Zielartefakt, nachträgliche Editmuster)
- Feedback-Objekte (`open`, `applied`, `dismissed`)
- Artefakt-Diffs vor/nach Anwendung
- Quality-Checker-Fails + Override-Verhalten
- Ask-Me-Antwortmuster (optional Phase 2)

### D.4 Ableitungslogik

**Kandidatenerkennung** — ausgelöst wenn:
- Mindesthäufigkeit: ≥5 Vorkommen in 30 Tagen
- Konsistenzschwelle: ≥70% gleiche Korrekturintention
- Mindest-Confidence aus Signalgewichtung

**Deduplikation:** semantische Normalisierung nach `(if.signature, then.signature, scope)`.

**Promotion zu `user_confirmed`:** explizite Bestätigung in `Settings > Personal Expert > Regeln`.

### D.5 Runtime-Prioritätskette

1. Hard Constraints / Compliance (nicht übersteuerbar)
2. Policy Locks (tenant/domain)
3. user-confirmed IFTT-Regeln
4. Tenant-Overlay-Regeln
5. Domain-Defaults

Konfliktlösung: höchste Priorität gewinnt → spezifischere `if`-Bedingung → `updated_at` (neuere Regel). Bei Konflikt mit Mandatory Constraint: Regel wird nicht angewendet und als `blocked_by_policy` protokolliert.

### D.6 Contribution & Sharing

1. Personal Expert schlägt aus bestätigten Regeln ein **Package** vor (Name, Zweck, Regeln + Evidenz)
2. Nutzer bietet Package explizit an
3. Tenant-/Domain-Owner akzeptiert oder lehnt ab
4. Akzeptierte Regeln werden als Tenant-/Domain-Wissen geführt

### D.7 APIs (v1)

```
GET  /users/{id}/knowledge-rules                    Filter: state, artifact_type, confidence_min
POST /users/{id}/knowledge-rules/{rule_id}/confirm
POST /users/{id}/knowledge-rules/{rule_id}/retire
POST /users/{id}/knowledge-rules/packages           Contribution-Package erzeugen
GET  /tenants/{id}/knowledge-rule-packages
POST /tenants/{id}/knowledge-rule-packages/{package_id}/review
```

### D.8 Datenmodell (neue Tabellen)

- `knowledge_rules`
- `knowledge_rule_events`
- `knowledge_rule_packages`
- `knowledge_rule_package_items`
- `knowledge_rule_reviews`

Bestehende Primär-Signalquellen: `chat_messages`, `knowledge_items`, `trace_events`.

### D.9 Guardrails

- Kein automatisches Upstream-Sharing ohne Nutzerfreigabe
- PII-/Secret-Filter für Regel-Evidenzen
- Scope-Isolation strikt (Tenant-Isolation)
- Kill-Switch auf Regel- und Feature-Ebene
- Drift-Monitoring: hohe Rollback-Rate → automatische Re-Review

### D.10 Metriken

| Art | Metriken |
|-----|---------|
| Produkt | `% Runs mit aktiver user-confirmed Regel`, Korrekturaufwand vor/nach Aktivierung, Regelakzeptanzrate, Rollback-Rate |
| Betrieb | `blocked_by_policy`-Rate, `candidate_precision`, Latenz-Beitrag durch Regelprüfung |

### D.11 Umsetzungsphasen

| Phase | Scope | Sprint |
|-------|-------|--------|
| A (MVP) | Kandidatenerkennung aus Feedback/Chat-Diffs; Listing + Confirm/Retire; Runtime user scope | 4.5 |
| B | Package-Bildung + Review-Flow tenant-level; Wirksamkeitsmetriken + Dashboard v1 | — |
| C | Domain-level Contribution; erweiterte Guardrails/Drift-Automation | — |

### D.12 Offene Entscheidungsfragen

1. Soll `user_confirmed` direkt aktiv sein oder optional mit Dry-Run starten?
2. Welche Mindestschwellen gelten initial (`occurrences`, `confidence`)?
3. Soll Tenant-Review mit Begründungspflicht starten?
4. Welche Regelaktionen sind in v1 erlaubt (z.B. nur Format-/Section-Regeln)?

---

## Interaktionspunkte zwischen den Teilen

| Von | Nach | Interaktion |
|-----|------|-------------|
| Teil A (Semantisches Netz) | Teil C (RAG) | `neighbor_context_source`: `raw_neighbors` vs. `cluster_summary`; RAG Tier-1 für Nachbarn-Filterung |
| Teil A (Edge-Typen) | Teil C (RAG) | Edge-Typ-Instruktionen im Prompt (O4); Scoring steuert Token-Budget-Priorisierung |
| Teil B (Knowledge Fabric) | Teil C (RAG) | RAG ist Retrieval-Werkzeug innerhalb der Fabric; Fabric steuert welche Wissensarten RAG-pflichtig sind |
| Teil B (Knowledge Fabric) | Teil D (IFTT) | Feedback & Training Knowledge (§B.3/5) = IFTT-Regeln; Regelanwendung ist Fabric-Aufgabe |
| Teil C (RAG) | Teil D (IFTT) | Knowledge Items (TKT-371 done) als Signalquelle für Regelkandidaten |
| Teil A (GraphRAG) | Teil B (Fabric) | Cluster-Summaries als verdichtete Artifact Knowledge innerhalb der Fabric |
