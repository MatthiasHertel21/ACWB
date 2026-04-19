# Spike Ticket 03: Chat Contract V2

Status: draft
Scope: workbench

## Purpose

Evolve the chat request and response contracts so chat can become stream-aware and resolver-aware.

## Related Spike Step

[step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)

## Related Sprint

[spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

## User Or Reviewer Outcome

The server can accept chat requests that refer to a Thought Stream and later to a Context Package, with grounding that remains legible.

## In Scope

- request fields for `thought_stream_id`
- optional request fields for recent turns and rolling summary
- response fields for `used_context_package_id`

## Out Of Scope

- full resolver implementation
- search integration
- artifact endpoint redesign

## Implementation Notes

- keep the contract backward-aware during migration
- favor explicit fields over overloaded prompt text
- keep grounding references readable in the response

## Technical Spec

### POST /chat — Extended Request Fields (delta from Spike01)

```
New optional fields on ChatRequest body:
  thought_stream_id:        string | null  = null
  recent_turns:             [{id, role, text}] = []
  rolling_summary:          string | null  = null
  context_package_entries:  [{item_id, title, representation, text, reason}] = []

New optional fields on ChatResponse body:
  used_context_package_id:  string | null = null
```

Backend: add these four optional fields to the `ChatRequest` Pydantic model. Wave-1 behavior: use `context_package_entries` as the context block when non-empty; fall back to existing `context_items` otherwise.

### POST /thought-streams/{stream_id}/turns

```
Request:  { "role": "user" | "assistant", "text": string, "context_package_id"?: string }
Response: ThoughtTurn  (id: uuid, timestamp: ISO 8601)
```

Wave-1 simplification: turn persistence is handled in the frontend (`useProject.ts`); this endpoint may be stubbed as a no-op that returns the echoed turn.

## Verification Path

- contract test for request parsing
- contract test for response shape
- manual request example for reviewer inspection

## Evidence To Capture

- request and response example
- observed simplification or complexity
- recommendation for keep, refine, or drop