# Spike Ticket C01: Multi-Stage Claim Extraction

Status: draft
Scope: workbench

## Purpose

Replace one-pass claim extraction with a staged pipeline that can select candidate evidence, split or rewrite ambiguous statements, and produce more standalone reviewable claims.

## Related Step

- [step-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-claim-generation-quality.md)

## Related Sprint

- [spike-sprint-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-claim-generation-quality.md)

## Depends On

- foundation work that provides durable source records and better provenance
- stable retrieval basis from [step-03-retrieval-vector-lifecycle-and-resolver-productization.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-03-retrieval-vector-lifecycle-and-resolver-productization.md)

## Baseline Gap

Current claim extraction is a one-pass endpoint in [main.py](/home/ga/fb1/agentcenter/spikes/spike01/app/server/main.py) with weak control over decomposition, ambiguity, and evidence quality.

## User Or Reviewer Outcome

Claim candidates become more self-contained, less rhetorical, and easier to review because extraction is split into explicit stages instead of relying on one monolithic generation step.

## In Scope

- staged extraction design
- candidate selection versus candidate wording separation
- decomposition of compound statements into reviewable claims
- handoff contract to later ambiguity and provenance tickets

## Out Of Scope

- contradiction handling
- durable relation inference
- artifact traceability

## Implementation Notes

- a simple first decomposition is enough; the important change is explicit stages and intermediate outputs
- claim generation should consume hardened source and evidence references, not ad hoc flattened input only
- preserve a path to inspect intermediate extraction output during the spike

## Technical Questions

1. Which stages are minimally necessary: selection, decomposition, rewrite, typing, evidence binding?
2. Which stage should reject candidates when ambiguity is too high?
3. How should later review tickets reuse the intermediate evidence basis from this pipeline?

## Verification Path

- run the same source corpus through one-pass and staged extraction
- compare number of rhetorical, compound, or non-standalone claims
- inspect whether reviewers can more quickly accept or dismiss staged outputs

## Evidence To Capture

- before/after examples of claim quality
- list of ambiguity cases the staged approach improves or still fails
- recommendation for keep, refine, or drop