# Spike Ticket C03: Evidence Excerpt Quality And Provenance

Status: draft
Scope: workbench

## Purpose

Improve the evidence excerpt and provenance model used in claim review so reviewers can see stronger, more legible support than today’s weak flat excerpts.

## Related Step

- [step-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/steps/step-01-claim-generation-quality.md)

## Related Sprint

- [spike-sprint-01-claim-generation-quality.md](/home/ga/fb1/agentcenter/spikes/spike03/docs/sprints/spike-sprint-01-claim-generation-quality.md)

## Depends On

- durable source ids and revisions from Sprint 1 foundation work
- stronger locators from Sprint 2 normalization work where available

## Baseline Gap

Current claim evidence references in [types.ts](/home/ga/fb1/agentcenter/spikes/spike01/app/web/src/types.ts) use only `itemId` and `excerpt`, which is not enough for durable provenance or precise explanation.

## User Or Reviewer Outcome

Claim reviewers can see not just a text excerpt, but also where it came from and whether that evidence is still current and trustworthy.

## In Scope

- richer evidence reference model
- support for source id, source revision, and locator metadata
- stronger excerpt selection heuristics
- groundwork for later answer and artifact explanation

## Out Of Scope

- contradiction reasoning
- final artifact traceability UI
- graph-wide evidence browsing

## Implementation Notes

- evolve `ClaimEvidenceRef` beyond `itemId` plus flat excerpt
- keep the model compact enough for the current review UI
- evidence refs should be stable across source refreshes when possible and explicitly stale when not

## Technical Questions

1. What is the minimum durable evidence reference schema for Wave 1?
2. Should evidence bind to source revision and locator now, or allow partial fallback for weakly normalized sources?
3. How should stale or superseded evidence be surfaced in claim review later?

## Verification Path

- inspect claim review entries before and after the richer evidence model
- confirm evidence refs survive reload and source refresh behavior as expected
- confirm excerpts remain legible after moving off flat item-index-based references

## Evidence To Capture

- proposed evidence reference schema
- examples of improved claim evidence presentation
- remaining gaps before explanation and artifact traceability work