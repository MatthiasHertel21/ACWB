# Step 01: Claim Generation Quality

Status: draft
Scope: workbench

## Purpose

This dependent claim step tests whether staged claim generation can improve candidate quality enough to support Wave 1 claim review and search once the ingest and retrieval backbone is trustworthy.

## Depends On

- [concept-add-claim-network.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-network.md)
- [concept-add-claim-processing.md](/home/ga/fb1/agentcenter/docs/concepts/concept-add-claim-processing.md)
- [step-02-multi-format-normalization-and-provenance.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-02-multi-format-normalization-and-provenance.md)
- [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)

## Questions To Answer

1. Does staged extraction reduce noisy or non-standalone claims?
2. Which ambiguity cases can be resolved reliably from local project context?
3. How much better does evidence review become when excerpts and provenance are improved?

## In Scope

- multi-stage extraction
- ambiguity handling
- standalone rewriting or decomposition
- better evidence excerpt capture

## Out Of Scope

- durable truth judgments
- relation inference beyond basic candidate references
- cross-project claim sharing

## Primary Sprints

- [spike-sprint-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-claim-generation-quality.md)