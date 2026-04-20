# Spike Ticket 07: Claim Candidate Extraction

Status: draft
Scope: workbench

## Purpose

Extract lightweight claim candidates from selected project items.

## Related Spike Step

[Step 02: Claim Function Probe](/home/ga/fb1/agentcenter/spikes/spike01/docs/steps/step-02-claim-function-probe.md)

## Related Sprint

[Spike Sprint 03: Claim Candidates And Review](/home/ga/fb1/agentcenter/spikes/spike01/docs/sprints/spike-sprint-03-claim-candidates-and-review.md)

## User Or Reviewer Outcome

A reviewer can generate a small set of claim candidates from project material and inspect their type and source basis.

## Related Strategy

- [spike-llm-strategy.md](/home/ga/fb1/agentcenter/spikes/spike01/docs/spike-llm-strategy.md)

## In Scope

- claim extraction from selected text items
- basic claim typing
- candidate state

## Out of Scope

- advanced relation inference
- cross-document truth merging
- high-automation review decisions

## Implementation Notes

- keep the first claim type set deliberately small
- keep extraction provider-agnostic through the LiteLLM spike path
- optimize for inspectable candidate quality
- expose extraction failure or low-quality output visibly enough for reviewer judgment
- avoid silent promotion of candidate claims

## Verification Path

- extract claims from realistic materials
- verify extraction works with the configured LiteLLM-backed path
- inspect claim type quality
- verify candidates remain linked to source excerpts even when extraction quality is mixed
- compare candidates against source excerpts

## Evidence To Capture

- screenshot or UI walkthrough
- observed strengths
- observed confusion or failure
- recommendation for keep, refine, or drop