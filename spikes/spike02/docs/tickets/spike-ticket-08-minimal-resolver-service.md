# Spike Ticket 08: Minimal Resolver Service

Status: draft
Scope: workbench

## Purpose

Implement the first bounded resolver that filters eligible material, ranks it within user-controlled scope, and chooses the right representation for each selection.

## Related Spike Step

[step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)

## Related Sprint

[spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

## User Or Reviewer Outcome

Chat receives a bounded, explainable Context Package selected from the user-controlled pool instead of a flat append of all context.

## In Scope

- eligible pool calculation
- policy-driven filtering
- representation choice between abstract, full text, and chunks

## Out Of Scope

- final vector ranking
- broad search over unrestricted data
- hidden retrieval heuristics

## Implementation Notes

- keep retrieval subordinate to scope and policy
- preserve readable rationale for every major selection
- start with deterministic defaults before similarity-heavy behavior

## Technical Spec

### Wave-1 Selection Algorithm

Input: `ContextRequest` with `items` list, `budget_tokens`, optional `query_hint`.

```
1. Eligible pool: all items in request.items
   (resolver never fetches outside the user-controlled list)

2. Priority ordering:
   a. Items whose id appears in recent grounding references (most-recently-referenced first)
   b. Items whose title contains a word from query_hint (case-insensitive keyword match)
   c. Remaining items: alphabetical by title (deterministic tiebreaker)

3. Representation selection per item:
   - source text estimated > 600 tokens AND abstract present  → use 'abstract'
   - source text estimated > 600 tokens AND chunks present    → use first 2 chunks concatenated
   - source text estimated > 300 tokens AND abstract present  → use 'abstract'
   - otherwise                                                → use 'source'

4. Budget enforcement:
   - Accumulate token estimates in priority order.
   - Stop adding items once budget_tokens is exceeded.
   - Partially-fitting items are dropped entirely (no partial-chunk inclusion in wave one).

5. Rationale:
   - One sentence per included item (e.g. "included as abstract: covers key decisions").
   - One summary sentence for the package (e.g. "3 of 5 eligible items within 4000-token budget").
```

Token estimation: `len(text) / 4` (characters to tokens approximation, consistent with T06).

## Verification Path

- run resolver on a small project context
- inspect selected items and chosen representations
- inspect rationale for omitted and included items where feasible

## Evidence To Capture

- example Context Package
- observed selection strengths or weaknesses
- recommendation for keep, refine, or drop