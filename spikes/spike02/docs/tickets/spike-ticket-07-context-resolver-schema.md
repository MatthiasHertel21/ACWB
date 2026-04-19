# Spike Ticket 07: Context Resolver Schema

Status: draft
Scope: workbench

## Purpose

Define explicit resolver contracts so context selection becomes inspectable, bounded, and reusable across chat and artifact work.

## Related Spike Step

[step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)

## Related Sprint

[spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

## User Or Reviewer Outcome

Reviewers can see exactly what a consumer asks for and exactly what the resolver selects and why.

## In Scope

- `ContextRequest` schema
- `ContextPackage` schema
- selection rationale fields

## Out Of Scope

- resolver ranking implementation
- UI polishing of rationale display
- external search adapters

## Implementation Notes

- encode consumer, scope, and budget explicitly
- prefer legible response structure over low-level retrieval details
- keep the schema narrow enough to drive deterministic behavior

## Technical Spec

### TypeScript Interfaces (add to `src/types.ts`)

```typescript
export interface ContextRequestItem {
  itemId: string;
  title: string;
  sourceText: string;
  abstract?: string;
  chunks?: ContextChunk[];
}

export interface ContextRequest {
  consumer: 'chat' | 'artifact';
  thoughtStreamId?: string;
  items: ContextRequestItem[];
  budgetTokens?: number;   // default 4000
  queryHint?: string;
}

export interface ContextPackageEntry {
  itemId: string;
  title: string;
  representation: 'source' | 'abstract' | 'chunk';
  text: string;
  reason: string;
}

export interface ContextPackage {
  id: string;
  consumer: 'chat' | 'artifact';
  thoughtStreamId?: string;
  entries: ContextPackageEntry[];
  rationale: string;
  totalTokenEstimate: number;
  resolutionMode: 'heuristic' | 'embedding' | 'mixed';  // added by T15
}
```

### Pydantic Models (add to `app/server/main.py`)

```python
class ContextRequestItem(BaseModel):
    item_id: str
    title: str
    source_text: str
    abstract: str | None = None
    chunks: list[str] = []   # plain text list for wave one

class ContextRequest(BaseModel):
    consumer: str            # 'chat' | 'artifact'
    thought_stream_id: str | None = None
    items: list[ContextRequestItem]
    budget_tokens: int = 4000
    query_hint: str | None = None

class ContextPackageEntry(BaseModel):
    item_id: str
    title: str
    representation: str      # 'source' | 'abstract' | 'chunk'
    text: str
    reason: str

class ContextPackage(BaseModel):
    id: str
    consumer: str
    thought_stream_id: str | None = None
    entries: list[ContextPackageEntry]
    rationale: str
    total_token_estimate: int
```

### API Signature

```
POST /context/resolve
Request:  ContextRequest
Response: ContextPackage
```

`api.ts` addition: `apiResolveContext(req: ContextRequest): Promise<ContextPackage>`

**Note (`queryHint` vs embedding query):** The `query_hint` / `queryHint` field is the consumer-provided text used by both the heuristic keyword matcher (T08) and the embedding query path (T15). T15 uses `request.query_hint` (Python) / `req.queryHint` (TypeScript) as the vector query text. There is no separate `query` field.

## Verification Path

- schema review against chat and artifact consumers
- example request and response payloads
- validation errors for malformed requests

## Evidence To Capture

- request sample
- response sample
- recommendation for keep, refine, or drop