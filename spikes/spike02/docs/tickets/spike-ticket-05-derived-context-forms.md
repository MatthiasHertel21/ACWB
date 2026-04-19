# Spike Ticket 05: Derived Context Forms

Status: draft
Scope: workbench

## Purpose

Extend Project Items with derived operational forms so source, abstract, and chunk-level representations can coexist without replacing source truth.

## Related Spike Step

[step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)

## Related Sprint

[spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

## User Or Reviewer Outcome

Reviewers can inspect that a Project Item exposes more than one AI-usable form without losing provenance or user-facing identity.

## In Scope

- item metadata for abstract and chunk readiness
- vector-status placeholder field
- derived timestamp and status information

## Out Of Scope

- actual vector generation
- resolver ranking logic
- UI for web evidence

## Implementation Notes

- keep the source object authoritative
- keep derived metadata lightweight and explicit
- align field names with resolver usage rather than storage internals

## Technical Spec

### ProjectItem Field Additions (add to `src/types.ts`)

All fields optional to preserve backward compatibility with existing Spike01 state:

```typescript
// Additions to existing ProjectItem interface:
abstract?: string;              // LLM-generated task-neutral summary (~150 words)
chunks?: ContextChunk[];        // derived text segments
chunkCount?: number;            // convenience count; equals chunks.length when present
vectorStatus?: 'none' | 'pending' | 'ready';  // placeholder for future embedding state
lastDerivedAt?: string;         // ISO 8601 timestamp of last /context/derive call
```

### ContextChunk Interface (new, add to `src/types.ts`)

```typescript
export interface ContextChunk {
  id: string;
  itemId: string;
  index: number;
  text: string;
  tokenEstimate?: number;
}
```

All existing `ProjectItem` objects from Spike01 remain valid because all new fields are optional.

## Verification Path

- inspect representative item state
- confirm old items remain valid
- confirm derived metadata is optional and bounded

## Evidence To Capture

- item model example
- observed model clarity
- recommendation for keep, refine, or drop