# Spike Ticket 14: Embedding Generation

Status: draft
Scope: workbench

## Purpose

Replace the `vectorStatus: 'none'` placeholder with real embedding generation so that Project Items carry actual vectors alongside their existing chunk representations.

## Related Spike Step

[step-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-04-file-ingest-and-embeddings.md)

## Related Sprint

[spike-sprint-04-file-ingest-and-embeddings.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-04-file-ingest-and-embeddings.md)

## User Or Reviewer Outcome

After deriving context forms for an item, the item's `vectorStatus` transitions from `'none'` to `'ready'`. The embedding is stored in the spike-local vector store and linked to the item ID.

## In Scope

- embedding model: `text-embedding-3-small` (OpenAI) as primary; `models/text-embedding-004` (Gemini) as fallback if `OPENAI_API_KEY` is absent; if neither key is configured, `vectorStatus` is set to `'error'` with message `"No embedding API key configured"` and no exception propagates
- embed per chunk (not full source text) to match existing chunk boundaries from T06
- spike-local vector store: ChromaDB in-process, persisted to an absolute path derived at startup:
  `CHROMA_DIR = Path(__file__).parent / "data" / "chroma"` — this resolves relative to `main.py`, not the current working directory, so it is stable inside Docker regardless of `WORKDIR`
- add a named volume in `docker-compose.yml`: `server_chroma_data` mounted at the resolved path so data survives `docker compose down`
- `vectorStatus` field transitions: `none` → `pending` (during embed) → `ready`
- new server endpoint: `POST /context/embed` (accepts item ID and chunk list, stores vectors, returns updated status)

## Out Of Scope

- replacing or modifying the existing heuristic resolver (handled in T15)
- multi-tenant namespacing in the vector store
- batched background embedding

## Implementation Notes

- each chunk is stored in Chroma with metadata: `{ "item_id": str, "chunk_id": str, "index": int }`
- collection name: `spike02_chunks`
- if Chroma data directory does not exist, create it automatically on startup
- embedding errors must not break the derive flow; on error set `vectorStatus: 'error'` and log
- `embed_text(text: str) -> list[float]` is the shared helper used by both T14 (chunk embedding) and T15 (query embedding); define it once in `main.py`

## Technical Spec

### New requirements (add to `requirements.txt`)

```
chromadb
```

### New endpoint (add to `main.py`)

```python
class EmbedRequest(BaseModel):
    item_id: str
    chunks: list[dict]   # list of { id, index, text }

class EmbedResponse(BaseModel):
    item_id: str
    vector_status: str   # 'ready' | 'error'
    embedded_count: int

@app.post("/context/embed", response_model=EmbedResponse)
async def embed_chunks(req: EmbedRequest) -> EmbedResponse:
    ...
```

### Frontend

- after a successful `/context/derive` call that returns chunks, auto-trigger `/context/embed` in the background
- update the item's `vectorStatus` in local state on response

## Verification Path

- derive and embed an item
- inspect Chroma collection size
- confirm `vectorStatus` is `'ready'` in frontend state

## Evidence To Capture

- embedding latency per item size
- observed vector store behavior under multiple items
- recommendation for keep, refine, or drop
