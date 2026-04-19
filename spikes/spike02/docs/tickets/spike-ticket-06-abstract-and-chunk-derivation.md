# Spike Ticket 06: Abstract And Chunk Derivation

Status: draft
Scope: workbench

## Purpose

Generate the first useful derived forms for Project Items so the resolver can choose between overview and detail.

## Related Spike Step

[step-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/steps/step-02-context-forms-and-resolver.md)

## Related Sprint

[spike-sprint-02-context-forms-and-resolver.md](/home/ga/fb1/agentcenter/spikes/spike02/docs/sprints/spike-sprint-02-context-forms-and-resolver.md)

## User Or Reviewer Outcome

Large or complex items can provide a compact abstract and a set of chunks suitable for controlled inclusion in prompts.

## In Scope

- abstract derivation baseline
- chunk segmentation for larger items
- chunk provenance and ordering

## Out Of Scope

- full semantic chunk optimization
- final token-budget heuristics
- search or fetch of external web pages

## Implementation Notes

- prefer stable chunk boundaries over aggressive optimization
- keep abstracts task-neutral in wave one
- record enough metadata to link chunks back to the source item

## Technical Spec

### Chunking Strategy

Split on double newline (`\n\n`). If a resulting segment exceeds 300 tokens (estimated as `len(text) / 4`), split further at the last sentence boundary (`. `) before that limit. Minimum chunk size: 30 tokens. Assign sequential `index` starting at 0.

### Abstract Strategy

Prompt: `"Summarize the following text in 3–5 neutral sentences. Do not assume a specific task. Preserve key facts, decisions, and open questions."` Target: ≤ 150 words.

### POST /context/derive

```
Request:  {
  "item_id": string,
  "source_text": string,
  "target_forms": ("abstract" | "chunks")[]
}
Response: {
  "item_id": string,
  "abstract"?: string,
  "chunks"?: [{ "id": string, "index": number, "text": string, "token_estimate": number }]
}
```

Frontend triggers this on demand: when a `ProjectItem` has `vectorStatus: 'none'` and the user opens the item in the context panel, or explicitly via a "Derive" button.

## Verification Path

- derive abstract and chunks for a representative item
- inspect chunk order and source linkage
- confirm the resolver can later reference these forms

## Evidence To Capture

- sample abstract
- sample chunk list
- recommendation for keep, refine, or drop