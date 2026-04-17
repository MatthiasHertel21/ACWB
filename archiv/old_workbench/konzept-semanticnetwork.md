# Konzept: Semantisches Netz — Artefakt-Graph als Wissensrepräsentation

**Status:** teilumgesetzt — TKT-304/305 done, TKT-306/307 geplant (Stand 9. März 2026)  
**Autor:** GA  
**Zugehörige TKTs:** TKT-304 (done: Edge-Typ-Vervollständigung), TKT-305 (done: Ontologie-Validation), TKT-306 (planned: GraphRAG Cluster Summaries), TKT-307 (planned: Inferenzregeln)  
**Verwandte Dokumente:**
- [`konzept.md`](konzept.md) §6 (Knowledge Engine, Grundarchitektur)
- [`konzept-rag.md`](konzept-rag.md) (Embedding-Retrieval, Tier-1/Tier-2)
- [`konzept-microplanning.md`](konzept-microplanning.md) (Execution-Plan v0.4: plan_revision, ensure_input, Plan/Runtime-Konsistenz)
- [`docs/domainpacks/detailkonzept.md`](domainpacks/detailkonzept.md) (Typ-Ontologie per Domainpack)

---

## 1. Einordnung: Was ist das semantische Netz in aiboard?

Der Graph in aiboard ist **kein reiner Visualisierungsgraph**. Er ist ein **partiell formales semantisches Netz**: Knoten sind typisierte Wissensbausteine (Artefakte), Kanten tragen benannte Relationen. Diese Relationen haben Bedeutung — sie steuern, wie der persönliche Experte Inhalte liest, bewertet und verknüpft.

Das unterscheidet aiboard von einfachen Mind-Map-Tools: Die Kanten sind nicht dekorativ, sie sind **maschinell interpretierbar** (Scoring, Traversal, Prompt-Instruktion, Inferenz).

**Bezug zur Architektur (vgl. [`konzept.md`](konzept.md) §6):**
```
Tenant → Variant → Workspace → Graph → Nodes/Edges → Artefakte
```
Ein Graph ist technisch universell; seine **Semantik** kommt aus dem Domainpack (`types.yaml`), das festlegt welche Kanten-Typen zwischen welchen Artefakt-Typen erlaubt sind.

---

## 2. Aktuelle Edge-Typen und ihr Status

### 2.1 Implementierte Typen (in `prompt_assembler.py` bekannt + gescored)

| Edge-Typ | Score | Richtung | Bedeutung |
|----------|-------|----------|-----------|
| `depends_on` | 0.9 | gerichtet | A setzt B voraus — B muss existieren und konsistent sein, damit A gilt |
| `contradicts` | 0.9 | symmetrisch | A und B können nicht gleichzeitig wahr sein — Konflikt muss aufgelöst werden |
| `supports` | 0.7 | gerichtet | B liefert Evidenz/Argument für A |
| `references` | 0.5 | gerichtet | A nennt B als Quelle oder Verweis (schwache inhaltliche Kopplung) |
| `requires` | 0.9 | gerichtet | wie `depends_on`, aber strikter: A ist ohne B nicht lauffähig/gültig |
| `constrains` | 0.8 | gerichtet | B schränkt den Handlungsraum von A ein |
| `parent` | 0.9 | gerichtet | B ist Oberthema / Scope von A (hierarchisch) |

**Nicht in `_EDGE_TYPE_BASE_SCORE` definiert, aber in `konzept.md` erwähnt:**
- `alternative_to`, `tradeoff_with`, `satisfies`, `violates`, `influences`, `creates`, `belongs_to`, `cites`, `derived_from`, `compares_to`, `appears_in`, `defines`

Diese Typen sind **orphaned**: Sie können im Graph gesetzt werden, aber der `PromptAssembler` kennt keinen Score für sie (Fallback: 0.3) und keine Instruktion (Fallback: „VERWANDTES ARTEFAKT — zusätzlicher Kontext."). Das reduziert ihren Wert für den Experten auf nahe null.

### 2.2 Priorisierung der Edge-Typ-Ergänzung (für TKT-308)

Nicht alle 15+ Typen auf einmal — gestaffelte Ergänzung:

| Phase | Edge-Typen | Begründung |
|-------|-----------|------------|
| **A** | `depends_on`, `requires`, `supports`, `contradicts`, `constrains` | Kern für Planung & Konsistenz — direkter Prompt-Qualitätseffekt |
| **A** | `references`, `cites`, `derived_from` | Evidenz & Quellen — häufig in Domainpacks |
| **A** | `tradeoff_with` | Entscheidungskontext für Optionenvergleich — direkt relevant bei Planung |
| **B** | `parent`, `belongs_to`, `appears_in` | Hierarchie — niedrigerer Scoring-Impact |
| **C** | `alternative_to`, `satisfies`, `violates` | Inventions-/Constraints-Kontext |
| **D** | `influences`, `creates`, `compares_to` | Schwächerer direkter Impact, erst wenn Ontologie stabil |

Phase A umfasst damit **8 Typen** — machbar in einem Sprint.

### 2.3 Domainpack-Ontologie (Quelle: `types.yaml`)

Domainpacks drücken über `edge_type`-Felder in ihren Artefakt-Typ-Definitionen aus, *welche Standardkante* beim Verknüpfen dieses Typs mit einem anderen Typ empfohlen wird. Das ist aber nur ein Default — der Nutzer kann manuell jeden Kantentyp setzen.

**Problem**: Es gibt keine **Constraint-Validierung** zur Laufzeit. Ein Nutzer kann today eine `contradicts`-Kante zwischen zwei Artefakten ziehen, obwohl der Domainpack diese Kombination semantisch nicht vorsieht. Das System akzeptiert es stillschweigend.

### 2.4 Edge-Type Contract (neu, v0.3)

Jeder Edge-Typ wird durch ein formales **Contract-Objekt** beschrieben. Das wird zur einzigen Quelle der Wahrheit für Scoring, Prompt-Rendering, Traversal und Ontologie-Validierung.

```python
# app/services/prompt_assembler.py (oder edge_type_registry.py)
EDGE_TYPE_CONTRACTS: dict[str, EdgeTypeContract] = {
    "depends_on": EdgeTypeContract(
        directiveness="strong",       # strong | moderate | weak
        directionality="directed",     # directed | symmetric | inverse_available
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
        prompt_label_inverse="A widerspricht B",   # symmetrisch → gleich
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

**Bridging zu Domainpacks**: Domainpacks können `EDGE_TYPE_CONTRACTS` erweitern oder einzelne Felder überschreiben (z. B. `default_weight` für `supports` im Finanz-Domainpack höher setzen). Damit wird TKT-304 nicht zu Tech-Debt sondern zur stabilen Extension-API.

---

## 3. Semantische Eigenschaften der Kanten — was heute fehlt

### 3.1 Formalität: Richtung + Transitivität + Symmetrie

Heute behandelt `_collect_neighbor_artifacts()` alle Kanten **direction-agnostic** (beide Richtungen werden gleichwertig traversiert). Das ist für die Neighbor-Selektion pragmatisch, verliert aber semantische Information:

| Eigenschaft | Korrekte Behandlung | Aktuell |
|-------------|--------------------|----|
| **Symmetrie** | `contradicts` ist symmetrisch (A↔B), `supports` nicht | direction-agnostic für alle |
| **Transitivität** | `depends_on` ist transitiv (A→B→C bedeutet A depends C), `references` nicht | nur 2-Hop, kein Typ-Bewusstsein |
| **Inversion** | `parent` von A nach B bedeutet B ist `child` von A — aber `child` existiert nicht als separater Typ | nicht vorhanden |
| **Exklusivität** | `contradicts` schließt `supports` zwischen denselben Artefakten aus | nicht geprüft |

**Direction-aware Prompt Labels (v0.3):**

Sobald der `EdgeTypeContract` (§2.4) vorhanden ist, rendert der `PromptAssembler` Kanten mit Richtungskontext:

```python
# In _collect_neighbor_artifacts() — kein DB-Schema-Aufwand
if edge.source_id == focal_artifact_id:
    label = contract.prompt_label_forward   # A → B
else:
    label = contract.prompt_label_inverse   # B → A

# Im Prompt-Block:
# ABHÄNGIGES ARTEFAKT (A hängt ab von B) — Konfidenz 82 %
# statt bisher: ABHÄNGIGES ARTEFAKT — zusätzlicher Kontext.
```

Kein DB-Change nötig — nur Rendering-Logik in `prompt_assembler.py`.

### 3.2 Konfidenz vs. Kantengewicht

Artefakte haben ein `confidence`-Feld (0–100). Kanten haben kein eigenes Konfidenzfeld — `weight` in der `edges`-Tabelle existiert zwar (vgl. `konzept.md` Schema), aber der `PromptAssembler` liest es nicht aus.

**Konsequenz**: Eine `supports`-Kante mit Gewicht 0.1 (sehr schwache Unterstützung, manuell gesetzt) wird gleich behandelt wie eine mit Gewicht 1.0. Das macht Edge-Gewichte unbrauchbar.

**Konfidenz-Formel v1** (direkt in `_collect_neighbor_artifacts()` implementierbar):

```python
# Einzel-Kante — Multiplikator statt min():
# edge.weight als Faktor [0.0–1.0] dämpft die Artefakt-Konfidenz
neighbor_confidence = artifact.confidence * edge.weight
# Beispiel: artifact.confidence=80, edge.weight=0.4 → neighbor_confidence=32
# (min() ergäbe min(80, 40)=40 — zu optimistisch bei schwachen Kanten)

# Mehrere eingehende Kanten auf dasselbe Zielartefakt:
# gewichteter Mittelwert (stabiler als Max bei Ausreißern)
neighbor_confidence = (
    sum(artifact.confidence * w for w in weights) / sum(weights)
)
```

**Separation: `neighbor_score` vs. `neighbor_confidence` (v0.3)**

| Wert | Formel | Verwendung |
|------|--------|-----------|
| `neighbor_score` | `edge_type_base_score × distance_decay` | Ranking — welche Nachbarn werden in den Prompt aufgenommen? |
| `neighbor_confidence` | `artifact.confidence × edge.weight` | Prompt-Caveat — wie sicher ist die Information? |

```python
# Im Prompt-Block:
# ABHÄNGIGES ARTEFAKT (A hängt ab von B) — Konfidenz 32 %
# → LLM erhält Hinweis: „Diese Information ist mit erhöhter Unsicherheit zu behandeln."
```

Bewusst einfach — keine Bayesianische Propagation. Schwache Kanten (`weight < 0.3`) dämpfen `neighbor_confidence` stark. `neighbor_score` bleibt unabhängig davon (nur `edge_type` + Hop-Distanz bestimmt das Ranking).

### 3.3 Fehlende Inferenzregeln

In klassischen semantischen Netzen und Knowledge Graphs gibt es einfache Schlussregeln. In aiboard sind folgende naheliegend aber unimplementiert:

| Situation | Mögliche Inferenz |
|-----------|-------------------|
| A `contradicts` B, B `supports` C | A steht in Spannung zu C (indirekte Widerspruchspropagation) |
| A `depends_on` B, B `depends_on` C | A `depends_on` C (transitiv) |
| A `contradicts` B und A `supports` B | Inkonsistenz → sollte als Warnung markiert werden |
| Mehrere Artefakte `support` dasselbe Ziel | Konsenssignal → erhöht effektive Konfidenz des Ziels |

---

## 4. GraphRAG-Ansatz: Community Summaries für Cluster

**Referenz:** Edge et al., Microsoft Research, 2024 — *From Local to Global: A Graph RAG Approach to Query-Focused Summarization*

### 4.1 Kernidee

Statt den Graphen zur Laufzeit zu traversieren (wie heute in `_collect_neighbor_artifacts()`), werden **Cluster stark verknüpfter Artefakte** vorab erkannt und mit einer Zusammenfassung versehen. Bei einer Nutzeranfrage wird die Cluster-Summary abgerufen, nicht die Roh-Inhalte der Einzelknoten.

**Für aiboard bedeutet das:**

```
Schreib-Zeit (beim Speichern eines Artefakts):
  1. embed_artifact() → Tier-1 Summary + Chunks (existiert bereits)
  2. [NEU] detect_neighborhood_cluster(artifact_id) → benachbarte Artefakte 
         mit hohem Score (depends_on + supports innerhalb von 2 Hops)
  3. [NEU] compress_cluster_to_summary(cluster_ids) → ~600-Zeichen-Cluster-Summary
         wird als Tier-1-Summary-Chunk mit chunk_type="cluster_summary" gespeichert

Abfrage-Zeit (beim Prompt-Aufbau):
  statt: _collect_neighbor_artifacts() → rohe Artefakt-Inhalte (bis 8k Zeichen)
  neu:   retrieve_summary_tier(query, neighbor_cluster_id) → Cluster-Summary (~600 Zeichen)
```

**Effizienzgewinn**: Der Neighbor-Block im Prompt schrumpft von bis zu 8.000 Zeichen auf ~600–1.200 Zeichen (1–2 Cluster-Summaries). Der LLM-Hauptcall bekommt konzentriertere, relevantere Informationen.

### 4.2 Cluster-Erkennung (einfachste sinnvolle Heuristik)

Kein Leiden-Algorithmus nötig. Eine pragmatische Heuristik:

```python
def detect_neighborhood_cluster(artifact_id, db, max_depth=2, min_score=0.5):
    """
    Traversiere den Graphen bis Tiefe 2.
    Behalte nur Kanten mit _EDGE_TYPE_BASE_SCORE >= min_score.
    Returne Liste von artifact_ids, die zum "Cluster" gehören.
    Cluster-Grenze: max 10 Artefakte, sonst Top-10 nach Score.
    Threshold: min. 4 Artefakte, sonst None → Fallback auf rohe Neighbor-Inhalte.
    """
```

**Überlappende Cluster**: Ein Artefakt kann zu mehreren Clustern gehören. Cluster werden als `artifact_clusters`-Objekte modelliert (v0.3):

```python
# artifact_clusters — gespeichert in ArtifactChunkEmbedding.metadata_json
{
    "chunk_type": "cluster_summary",
    "cluster_id": "cl_7f3a",             # stabile UUID pro Cluster
    "center_artifact_id": 42,            # Artefakt mit höchstem In-Degree im Cluster
    "member_artifact_ids": [42, 17, 33, 91],
    "cluster_hash": "sha256:abcd1234...",  # Hash über member_ids + edge_weights → Invalidierung
    "text": "<600-Zeichen Summary>",
    "stale": False,
    "generated_at": "2026-03-05T10:00:00Z"
}
```

**2-Stage Retrieval (v0.3):**

```
Stage 1 — Topology-first:
  alle Cluster, bei denen focal_artifact_id in member_artifact_ids → sofort included
  (deterministisch, kein Embedding-Lookup — Nachbarschaft ist bereits bekannt)

Stage 2 — Query-ranked:
  retrieve_summary_tier(query, candidate_cluster_ids) → Top-N nach Embedding-Score
  (wählt aus mehreren Cluster-Summaries die query-relevanteste)
```

Retrieval: Stage 1 liefert Cluster des fokalen Artefakts, Stage 2 rankt nach Query-Relevanz.

### 4.3 Invalidierung

Cluster-Summary wird als `stale = True` markiert und asynchron via `rag_queue` regeneriert — aber **nur bei signifikanten Änderungen**:

- `confidence`-Änderung > 10 Punkte
- Textlänge-Änderung > 20 %
- Edge-Typ- oder Weight-Änderung an einer Cluster-Kante

Kleine Korrekturen (Tippfehler, Formatierung) triggern keine Regeneration.

---

## 5. Ontologie-Härtung: Validierung zur Laufzeit

### 5.1 Erlaubte Kanten je Typ-Kombination

`types.yaml` per Domainpack definiert bereits empfohlene `edge_type`-Defaults. Die Härtung ergänzt ein optionales `allowed_edges`-Feld:

```yaml
artifact_types:
  - id: hypothesis
    allowed_edges:
      outgoing: [supports, contradicts, derived_from, references]
      incoming: [supports, contradicts, requires, derived_from]
```

Fehlt `allowed_edges`, sind alle Typen erlaubt (Backward-Kompatibilität).

### 5.2 Validierungszeitpunkt

Statt Ablehnung beim Speichern (Breaking) → **Warn-Signal**: `edge.validation_status = "ontology_mismatch"` wird gesetzt, im Canvas als gelbes Kantenhighlight sichtbar. Der Nutzer kann es ignorieren oder korrigieren.

**Degradation Rules bei `ontology_mismatch` (v0.3):**

Ein `ontology_mismatch`-Flag hat direkte Auswirkungen auf Scoring und Prompt-Rendering:

| Stufe | Bedingung | Effekt |
|-------|-----------|--------|
| Soft | `edge.validation_status = "ontology_mismatch"` | `neighbor_score × 0.6` (reduzierter Ranking-Score) |
| Soft | wie oben | Prompt-Instruktion: `"(Hinweis: Diese Kante entspricht nicht dem empfohlenen Schema — mit Vorsicht verwenden.)"` |
| Hard (Phase B) | `mutual_exclusive_with`-Verletzung (aus Contract §2.4) | Kante wird abgelehnt (HTTP 422) — nicht nur gewarnt |

Das verhindert, dass falsch gezogene Kanten mit voller Scoring-Power in den Prompt fließen, ohne dabei Breaking zu sein.

```python
# In _collect_neighbor_artifacts():
if edge.validation_status == "ontology_mismatch":
    score = base_score * ONTOLOGY_MISMATCH_PENALTY   # = 0.6
    prompt_caveat = " (schema-abweichend)"
else:
    score = base_score
    prompt_caveat = ""
```

---

## 6. Integrationspunkte mit bestehenden Komponenten

| Komponente | Heutiger Stand | Erweiterung durch dieses Konzept |
|-----------|---------------|----------------------------------|
| `prompt_assembler.py` `_EDGE_TYPE_BASE_SCORE` | 7 Typen mit Score | Alle erwähnten Typen ergänzen (15+), `weight`-Feld aus DB einlesen |
| `prompt_assembler.py` `_EDGE_TYPE_INSTRUCTION` | 7 Typen | Alle Typen mit semantisch korrekter Instruktion |
| `embedding_service.py` `compress_to_summary()` | Artefakt-Summary | Cluster-Summary als neuer Chunk-Typ |
| `embedding_service.py` `retrieve_summary_tier()` | Artifact-IDs → ranked | Cluster-Summary-Retrieval ergänzen |
| `rag_queue.py` | Embed-Queue bei Artefakt-Änderung | Cluster-Invalidierung triggern |
| `models.py` `Edge` | `weight`, `type`, `metadata_json` | `validation_status` ergänzen (optional) |
| Domainpack `types.yaml` | `edge_type` Default | `allowed_edges` optional ergänzen |
| Canvas UI | Edge-Typ-Wechsler (TKT-158, F43) | Ontologie-Warn-Highlight für `ontology_mismatch` |
| **Microplanning** (→ [`konzept-microplanning.md`](konzept-microplanning.md)) | deterministischer Plan-Compiler + optionaler LLM-Polish | `neighbor_context_source` im Plan: `raw_neighbors` oder `cluster_summary` (ab TKT-306 bevorzugt `cluster_summary`) |

---

## 7. Abgrenzung zu Knowledge Graphs (RDF/OWL)

aiboard ist **kein vollständiger Knowledge Graph** im RDF-Sinne. Wesentliche Unterschiede:

| Aspekt | RDF/OWL | aiboard |
|--------|---------|---------|
| Formale Logik | Vollständig (DL-Reasoning) | Heuristisch (Score-basiert) |
| Inferenz | Automatisch (Reasoner) | Manuell / Scoring-gesteuert |
| Schema | OWL-Ontologie, strikt | `types.yaml` per Domainpack, pragmatisch |
| Abfragesprache | SPARQL | SQL + pgvector + Embedding-Retrieval |
| Zielpublikum | Experten mit Ontologie-Kenntnissen | Wissensarbeiter ohne formale KR-Ausbildung |

**Bewusste Entscheidung**: aiboard bleibt deliberately "soft" — Kanten haben Scores statt formaler Semantik, Inferenzregeln sind Heuristiken statt Axiome. Das reduziert die Einstiegshürde, verliert aber Vollständigkeit und Konsistenzgarantien.

---

## 8. Phasen und Ticket-Vorschläge

### Phase A — Edge-Typ-Vervollständigung (Sprint 3.8, ~S)
- Alle erwähnten Edge-Typen in `_EDGE_TYPE_BASE_SCORE` + `_EDGE_TYPE_INSTRUCTION` ergänzen
- `weight`-Feld aus `edges.weight` in Scoring einlesen
- **TKT-308**: Edge-Typ-Scores + Instruktionen für alle Typen

### Phase B — Ontologie-Validation + Basis-Transitivität (Sprint 3.9, ~M)
- `allowed_edges` optional in `types.yaml`
- `edge.validation_status` im Model + Canvas-Highlight
- **[vorgezogen aus Phase D]** 2-Hop-Transitivität für `depends_on` + `requires` in `_collect_neighbor_artifacts()`: A→B→C → C als transitiver Nachbar mit `score = weight_AB × weight_BC`. Kaum Zusatzaufwand da Traversal bereits existiert.
- `contradicts`: automatische Rückkante beim Anlegen
- **TKT-309**: Ontologie-Warn-Signal + `depends_on`/`requires`-Transitivität + `contradicts`-Symmetrie

### Phase C — Cluster Summaries (Sprint 4.0, ~L)
- `detect_neighborhood_cluster()` + `compress_cluster_to_summary()`
- `ArtifactChunkEmbedding` Typ `cluster_summary` mit `central_artifact_ids[]`
- Cluster-Threshold: min. 4 Artefakte, sonst Fallback auf rohe Neighbor-Inhalte
- Intelligente Invalidierung (nur bei signifikanten Änderungen, siehe §4.3)
- `retrieve_summary_tier()` auf Cluster-Summaries erweitern
- Prompt-Assembler: Cluster-Summary statt rohe Neighbor-Inhalte (8k → ~1.2k Zeichen)
- **TKT-306**: GraphRAG Cluster Summaries

### Phase D — Erweiterte Inferenzregeln (Phase 4, ~L, nach Phase C)
- Widerspruchspropagation: A `contradicts` B, B `supports` C → A in Spannung zu C
- Inkonsistenz-Flag: A `contradicts` B UND A `supports` B → `edge.flags = ["contradicts_supports_conflict"]`
- Konsenssignal: ≥3 Artefakte `support` dasselbe Ziel → `consensus_boost = true` in `metadata_json`
- **TKT-307**: Inkonsistenz-Flag + Konsenssignal

---

## 9. Entschiedene Fragen (v0.3)

1. **Symmetrie-Enforcement** → `contradicts` erzeugt beim Anlegen automatisch eine Rückkante (Default: ja). Option im Edge-Typ-Wechsler (TKT-158). Per Domainpack deaktivierbar via `symmetric: false` in `types.yaml`.
2. **Cluster-Granularität** → `artifact_clusters`-Objekt mit `cluster_id`, `center_artifact_id`, `member_artifact_ids[]`, `cluster_hash`. 2-Stage-Retrieval: Topology-first + Query-ranked (§4.2).
3. **Cluster bei kleinen Graphen** → Threshold: min. 4 Artefakte. Darunter: Fallback auf rohe Neighbor-Inhalte (bestehendes Verhalten).
4. **Edge-Typ-Erweiterung durch Nutzer** → Erst Phase 4. In v1 nur Domainpack-definierte Typen. Tenant-Admin definiert neue Typen mit `base_score`, `instruction`, `symmetric`, `transitive` in `types.yaml` — Scoring liest dann dynamisch.
5. **Konfidenz-Propagation** → `neighbor_confidence = artifact.confidence × edge.weight` (Multiplikator, nicht min()). Separiert von `neighbor_score` (Ranking). Bei mehreren Kanten: gewichteter Mittelwert. Kein Bayesianischer Overkill.
6. **`tradeoff_with`** → Phase A (§2.2) — direkt relevant für Entscheidungskontext beim Planen.
7. **Edge-Type Contract** → §2.4 ist kanonische Quelle für alle Scoring-, Rendering- und Validierungs-Eigenschaften. Domainpacks können Contract-Felder überschreiben.

## 10. Noch offene Fragen

1. **Freshness-TTL**: Braucht es zusätzlich zur change-triggered Invalidierung einen zeit-basierten TTL (z.B. 30 Tage) für inaktive Workspaces, in denen keine Artefakt-Änderungen auftreten?
2. **Call-Fusion mit Mikroplanung**: Wann wird `neighbor_context_source` im Execution-Plan standardmäßig von `raw_neighbors` auf `cluster_summary` umgestellt — erst nach TKT-306 oder schon vorher graduell?
