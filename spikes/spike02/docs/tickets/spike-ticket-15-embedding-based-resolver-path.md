# Spike Ticket 15: Embedding-Based Resolver Path

Status: draft
Scope: workbench

## Purpose

Extend the existing heuristic resolver (T08) with an optional embedding-based candidate ranking path so that context selection can be compared against both strategies side by side.

## Related Spike Step

[step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)

## Related Sprint

[spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

## User Or Reviewer Outcome

When a Context Request arrives and at least one item has `vectorStatus: 'ready'`, the resolver uses cosine similarity ranking to select and order candidates instead of the text-budget heuristic. Items without embeddings fall back to the heuristic path, so both can coexist.

## In Scope

- query embedding: embed the incoming chat message using the same model as T14
- candidate ranking: cosine similarity query against the Chroma collection, top-k = 5
- mixed-mode: items with embeddings ranked by similarity; items without embeddings appended by existing heuristic, subject to remaining token budget
- rationale field updated to reflect which path was used per item: `"embedding"` or `"heuristic"`

## Out Of Scope

- replacing the heuristic path (must remain as fallback)
- cross-item graph fusion
- multi-query expansion

## Implementation Notes

- add a `resolution_mode` field to `ContextPackage`: `'heuristic' | 'embedding' | 'mixed'`
  (TypeScript interface updated in T07; Pydantic model extended here)
- if Chroma collection is empty, fall back silently to heuristic mode
- keep the resolver function signature unchanged; extend internally
- `embed_text()` helper is introduced in T14 — T15 depends on T14

## Technical Spec

### ContextPackage extension

```python
class ContextPackage(BaseModel):
    ...
    resolution_mode: str = "heuristic"  # 'heuristic' | 'embedding' | 'mixed'
```

### Resolver logic (extend `resolve_context` in `main.py`)

```python
# Pseudocode
# embed_text() is defined in T14
if chroma_collection.count() > 0:
    query_vec = embed_text(request.query_hint or "")  # query_hint field from ContextRequest
    results = chroma_collection.query(query_embeddings=[query_vec], n_results=5)
    # map chunk item_ids to ProjectItems
    # fill remaining budget with heuristic candidates
    resolution_mode = 'embedding' if all_from_chroma else 'mixed'
else:
    # existing heuristic path unchanged
    resolution_mode = 'heuristic'
```

## Verification Path

- send a chat message with multiple embedded items in context
- confirm rationale shows `"embedding"` or `"mixed"` mode
- compare selected items against heuristic baseline
- send a chat message with no embedded items and confirm heuristic fallback

## Evidence To Capture

- observed ranking differences between heuristic and embedding paths
- any cases where heuristic outperforms embeddings for short items
- recommendation for keep, refine, or drop
