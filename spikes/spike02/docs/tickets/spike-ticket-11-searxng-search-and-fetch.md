# Spike Ticket 11: SearXNG Search And Fetch

Status: draft
Scope: workbench

## Purpose

Add explicit web search and optional fetch through SearXNG as a separate, user-controlled evidence layer.

## Related Spike Step

[step-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-03-external-evidence-and-hardening.md)

## Related Sprint

[spike-sprint-03-external-evidence-and-hardening.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-03-external-evidence-and-hardening.md)

## User Or Reviewer Outcome

Users can explicitly search the web, inspect candidate results, and optionally fetch content without silently expanding exploration scope.

## In Scope

- SearXNG query adapter
- search result normalization
- optional page fetch and extraction for selected results

## Out Of Scope

- automatic background web retrieval
- automatic persistence into project context
- agent execution using fetched results

## Implementation Notes

- treat search and fetch as explicit user actions
- separate `search-only` and `search-and-fetch` modes
- retain URL, title, snippet, and fetch status metadata

## Technical Spec

### SearXNG Prerequisites

```bash
# Quickstart — local Docker
docker run -d -p 8888:8080 --name searxng searxng/searxng

# SearXNG must have JSON format enabled.
# In settings.yml (mount or edit inside container):
#   search:
#     formats: [html, json]

# Backend env var (add to app/server/.env):
SEARXNG_BASE_URL=http://localhost:8888
```

Backend reads `os.getenv("SEARXNG_BASE_URL", "http://localhost:8888")`. If the env var is absent or SearXNG is unreachable, `POST /search/web` returns `503` with `{"detail": "SearXNG not configured or unreachable"}`.

### SearXNG API Used

```
GET {SEARXNG_BASE_URL}/search?q={query}&format=json&categories=general
```

Response field mapping: `result.content` → `snippet`, `result.url` → `url`, `result.title` → `title`.

### TypeScript Types (add to `src/types.ts`)

```typescript
export interface WebResult {
  id: string;
  url: string;
  title: string;
  snippet: string;
  fetchStatus: 'not-fetched' | 'fetched' | 'failed';
  fetchedContent?: string;
  attachedAt?: string;
}

export interface WebSearchSession {
  id: string;
  query: string;
  createdAt: string;
  results: WebResult[];
  attachedResultIds: string[];
}
```

### API Signatures

```
POST /search/web
Request:  { "query": string, "max_results"?: number }  // max_results default: 5
Response: WebSearchSession

POST /search/web/{session_id}/fetch
Request:  { "result_ids": string[] }
Response: { "session_id": string, "fetched": WebResult[] }
// Uses httpx to GET each URL; extracts visible text; trims to first 2000 characters.

POST /search/web/{session_id}/attach
Request:  { "result_ids": string[] }
Response: { "session_id": string, "attached_count": number }
// Marks results as persistent. Only attached results may be passed to /context/resolve.
```

## Verification Path

- run a search query
- fetch one selected result
- inspect normalized result objects and failure handling

## Evidence To Capture

- result list example
- fetched-content example
- recommendation for keep, refine, or drop