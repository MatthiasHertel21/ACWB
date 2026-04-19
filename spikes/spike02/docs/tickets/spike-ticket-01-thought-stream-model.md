# Spike Ticket 01: Thought Stream Model

Status: draft
Scope: workbench

## Purpose

Define the minimal Thought Stream domain model so Exploration Mode can persist working context without collapsing into disposable chat.

## Related Spike Step

[step-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-01-thought-stream-core.md)

## Related Sprint

[spike-sprint-01-thought-stream-core.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-01-thought-stream-core.md)

## User Or Reviewer Outcome

Reviewers can inspect a concrete state model for Thought Streams, Thought Turns, pinned fragments, unresolved questions, and rolling summary fields.

## In Scope

- `ThoughtStream` and `ThoughtTurn` structures
- `rollingSummary`, `currentFocus`, and `unresolvedQuestions` fields
- pinned fragment and pattern-hint references

## Out Of Scope

- UI affordances for fragment pinning
- resolver selection logic
- governance transfer behavior beyond field boundaries

## Implementation Notes

- keep the model additive to the current spike state first
- preserve a migration path from `chatHistory`
- avoid encoding governed transfer semantics into the base model

## Technical Spec

### TypeScript Interfaces (add to `src/types.ts`)

```typescript
export interface Fragment {
  id: string;
  turnId: string;
  text: string;
  pinnedAt: string; // ISO 8601
}

export interface PatternHint {
  id: string;
  label: string;
  confidence: number; // 0.0–1.0
  sourceFragmentIds: string[];
}

export interface ThoughtTurn {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  timestamp: string;
  contextPackageId?: string;
  grounding?: string[];
}

export interface ThoughtStream {
  id: string;
  label: string;
  createdAt: string;
  updatedAt: string;
  turns: ThoughtTurn[];
  rollingSummary: string;
  currentFocus: string;
  unresolvedQuestions: string[];
  pinnedFragments: Fragment[];
  patternHints: PatternHint[];
}
```

### localStorage Migration

- Old key: `spike01:project-state` → New key: `spike02:project-state`
- Migration logic in `useProject.ts` `loadState()`:
  1. Read `spike02:project-state`. If present, use it.
  2. If absent, check `spike01:project-state`. If found, map `chatHistory: ChatTurn[]` → one initial `ThoughtStream` (turns populated from ChatTurn, `rollingSummary: ''`, `currentFocus: ''`, empty lists for the rest). Write to new key immediately.
  3. Leave old key in place (do not delete).

### API Signature

```
POST /thought-streams
Request:  { "label": string }
Response: ThoughtStream  (turns: [], all list fields empty, rollingSummary: "")
```

## Verification Path

- inspect the state shape in local persistence
- validate migration from old chat-only state
- confirm reset behavior remains bounded

## Evidence To Capture

- state snapshot example
- observed model clarity
- recommendation for keep, refine, or drop